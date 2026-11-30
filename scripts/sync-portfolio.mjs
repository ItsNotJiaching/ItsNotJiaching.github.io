#!/usr/bin/env node
/**
 * Validates data/portfolio.json against schema constraints and HTML files,
 * and keeps data/portfolio.js synchronized cleanly without external build dependencies.
 *
 * Usage:
 *   node scripts/sync-portfolio.mjs          # validate + regenerate data/portfolio.js
 *   node scripts/sync-portfolio.mjs --check  # validate + fail if derived file is stale
 */

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT = path.resolve(__dirname, '..');
const CHECK_ONLY = process.argv.includes('--check');

function resolveTargetFile(absPath) {
    if (!fs.existsSync(absPath)) return null;
    const stat = fs.statSync(absPath);
    if (stat.isDirectory()) {
        const indexPath = path.join(absPath, 'index.html');
        return fs.existsSync(indexPath) ? indexPath : null;
    }
    return absPath;
}

function readJson(relPath) {
    return JSON.parse(fs.readFileSync(path.join(ROOT, relPath), 'utf8'));
}

function normalizeText(value) {
    return String(value || '').replace(/\s+/g, ' ').trim().toLowerCase();
}

function validateRegistry(data, schema) {
    const errors = [];

    for (const key of schema.required || []) {
        if (!(key in data)) errors.push(`Missing top-level field: ${key}`);
    }

    const site = data.site || {};
    for (const field of schema.properties.site.required) {
        if (!site[field] || typeof site[field] !== 'string') {
            errors.push(`site.${field} must be a non-empty string`);
        }
    }

    const skillLookup = new Map();
    const skillIds = new Set();
    for (const group of data.skills?.groups || []) {
        if (!group.label || !Array.isArray(group.items)) {
            errors.push('Invalid skills.groups entry');
            continue;
        }
        for (const item of group.items) {
            if (!/^[a-z0-9-]+$/.test(item.id || '')) {
                errors.push(`Invalid skill id: ${item.id}`);
            }
            if (skillIds.has(item.id)) {
                errors.push(`Duplicate skill id: ${item.id}`);
            }
            skillIds.add(item.id);
            skillLookup.set(normalizeText(item.id), item.id);
            skillLookup.set(normalizeText(item.label), item.id);
        }
    }

    const projectSlugs = new Set();
    for (const proj of data.projects || []) {
        if (!/^[a-z0-9-]+$/.test(proj.slug || '')) {
            errors.push(`Invalid project slug: ${proj.slug}`);
        } else if (projectSlugs.has(proj.slug)) {
            errors.push(`Duplicate project slug: ${proj.slug}`);
        }
        projectSlugs.add(proj.slug);

        for (const field of ['title', 'date', 'summary']) {
            if (!proj[field]) errors.push(`Project ${proj.slug} missing ${field}`);
        }
        if (!Array.isArray(proj.subjects) || proj.subjects.length === 0) {
            errors.push(`Project ${proj.slug} must specify at least one subject`);
        }
        if (!Array.isArray(proj.bullets) || proj.bullets.length === 0) {
            errors.push(`Project ${proj.slug} must have at least one bullet`);
        }

        for (const s of proj.subjects || []) {
            if (!skillLookup.has(normalizeText(s))) {
                errors.push(`Project ${proj.slug} references unregistered subject "${s}"`);
            }
        }
        for (const t of proj.tools || []) {
            if (!skillLookup.has(normalizeText(t))) {
                errors.push(`Project ${proj.slug} references unregistered tool "${t}"`);
            }
        }

        for (const fileField of ['thumbnail', 'fullImage', 'detailPage']) {
            if (proj[fileField] && !resolveTargetFile(path.join(ROOT, proj[fileField]))) {
                errors.push(`Project ${proj.slug} missing referenced file ${fileField}: ${proj[fileField]}`);
            }
        }
    }

    const projectBySlug = new Map((data.projects || []).map(p => [p.slug, p]));
    const expIds = new Set();
    for (const exp of data.experience || []) {
        if (!exp.id || expIds.has(exp.id)) {
            errors.push(`Invalid or duplicate experience id: ${exp.id}`);
        }
        expIds.add(exp.id);

        let effectiveSubjects = exp.subjects || [];
        let effectiveTools = exp.tools || [];
        if (exp.linkedProject) {
            const linked = projectBySlug.get(exp.linkedProject);
            if (!linked) {
                errors.push(`Experience ${exp.id} linkedProject "${exp.linkedProject}" does not exist in projects`);
            } else {
                effectiveSubjects = linked.subjects || [];
                effectiveTools = linked.tools || [];
            }
        }
        if (!Array.isArray(effectiveSubjects) || effectiveSubjects.length === 0) {
            errors.push(`Experience ${exp.id} must resolve at least one subject`);
        }
        for (const subj of effectiveSubjects) {
            if (!skillLookup.has(normalizeText(subj))) {
                errors.push(`Experience ${exp.id} references unregistered subject "${subj}"`);
            }
        }
        for (const tool of effectiveTools) {
            if (!skillLookup.has(normalizeText(tool))) {
                errors.push(`Experience ${exp.id} references unregistered tool "${tool}"`);
            }
        }
        for (const link of exp.links || []) {
            if (!link.external && link.url && !link.url.startsWith('#')) {
                const targetFile = link.url.split('#')[0].split('?')[0];
                if (!resolveTargetFile(path.join(ROOT, targetFile))) {
                    errors.push(`Experience ${exp.id} broken internal link: ${link.url}`);
                }
            }
        }
    }

    if (!Array.isArray(data.education?.clusters) || data.education.clusters.length === 0) {
        errors.push('education.clusters must be non-empty');
    }

    if (site.resumePath && !fs.existsSync(path.join(ROOT, site.resumePath))) {
        errors.push(`site.resumePath does not exist: ${site.resumePath}`);
    }

    return errors;
}

function collectHtmlFiles() {
    const ignoredDirs = new Set(['.git', '.github', 'data', 'images', 'resumes', 'schema', 'scripts', 'node_modules']);
    const results = [];
    function walk(dir) {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
            const fullPath = path.join(dir, entry.name);
            if (entry.isDirectory()) {
                if (!ignoredDirs.has(entry.name) && !entry.name.startsWith('.')) {
                    walk(fullPath);
                }
            } else if (entry.isFile() && entry.name.endsWith('.html')) {
                results.push(fullPath);
            }
        }
    }
    walk(ROOT);
    return results.sort();
}

function validateHtmlFiles(data) {
    const errors = [];
    const htmlFiles = collectHtmlFiles();
    const expectedVersion = data.site.assetVersion;
    const idCache = new Map();

    function getIdsForFile(filePath) {
        if (idCache.has(filePath)) return idCache.get(filePath);
        const content = fs.readFileSync(filePath, 'utf8');
        const ids = new Set();
        for (const match of content.matchAll(/\bid\s*=\s*"([^"]+)"/g)) {
            ids.add(match[1]);
        }
        idCache.set(filePath, ids);
        return ids;
    }

    for (const filePath of htmlFiles) {
        const relFile = path.relative(ROOT, filePath).replace(/\\/g, '/');
        const content = fs.readFileSync(filePath, 'utf8');
        const dir = path.dirname(filePath);

        if (!content.includes('<meta name="robots" content="noindex, nofollow, noarchive, nosnippet, noimageindex">')) {
            errors.push(`${relFile} is missing noindex/nofollow robots directive`);
        }
        if (!content.includes(`style.css?v=${expectedVersion}`)) {
            errors.push(`${relFile} is missing cache-busted style.css?v=${expectedVersion}`);
        }
        if (!content.includes(`portfolio.js?v=${expectedVersion}`)) {
            errors.push(`${relFile} is missing cache-busted data/portfolio.js?v=${expectedVersion}`);
        }
        if (!content.includes(`script.js?v=${expectedVersion}`)) {
            errors.push(`${relFile} is missing cache-busted script.js?v=${expectedVersion}`);
        }

        // Validate local href and src attributes
        for (const attrMatch of content.matchAll(/\b(?:src|href)\s*=\s*"([^"]+)"/g)) {
            const rawTarget = attrMatch[1].trim();
            if (
                !rawTarget ||
                rawTarget.startsWith('http://') ||
                rawTarget.startsWith('https://') ||
                rawTarget.startsWith('mailto:') ||
                rawTarget.startsWith('tel:') ||
                rawTarget.startsWith('data:')
            ) {
                continue;
            }
            if (rawTarget.startsWith('#')) {
                const anchorId = rawTarget.slice(1);
                if (anchorId && !getIdsForFile(filePath).has(anchorId)) {
                    errors.push(`${relFile} has broken same-page anchor: ${rawTarget}`);
                }
                continue;
            }
            const [pathPart, hashPart] = rawTarget.split('#');
            const cleanRel = pathPart.split('?')[0];
            if (!cleanRel) continue;
            const resolved = path.resolve(dir, cleanRel);
            const targetFile = resolved.startsWith(ROOT) ? resolveTargetFile(resolved) : null;
            if (!targetFile) {
                errors.push(`${relFile} has broken local reference: ${rawTarget}`);
                continue;
            }
            if (hashPart && targetFile.endsWith('.html')) {
                if (!getIdsForFile(targetFile).has(hashPart)) {
                    errors.push(`${relFile} has broken target anchor #${hashPart} in ${cleanRel}`);
                }
            }
        }
    }

    return errors;
}

function generatePortfolioJs(data) {
    const cleanData = { ...data };
    delete cleanData.$schema;
    return [
        '// AUTO-GENERATED FILE — DO NOT EDIT DIRECTLY.',
        '// Edit data/portfolio.json and run `node scripts/sync-portfolio.mjs` instead.',
        `window.PORTFOLIO_DATA = ${JSON.stringify(cleanData, null, 2)};`,
        ''
    ].join('\n');
}

function writeOrCheckFile(relPath, content, driftErrors) {
    const fullPath = path.join(ROOT, relPath);
    const existing = fs.existsSync(fullPath) ? fs.readFileSync(fullPath, 'utf8') : null;
    if (existing === content) return false;
    if (CHECK_ONLY) {
        driftErrors.push(`${relPath} is out of sync with data/portfolio.json (run \`node scripts/sync-portfolio.mjs\`)`);
        return false;
    }
    fs.mkdirSync(path.dirname(fullPath), { recursive: true });
    fs.writeFileSync(fullPath, content, 'utf8');
    return true;
}

const data = readJson('data/portfolio.json');
const schema = readJson('schema/portfolio.schema.json');

const validationErrors = validateRegistry(data, schema);
if (!fs.existsSync(path.join(ROOT, 'data/portfolio.js')) && CHECK_ONLY) {
    validationErrors.push('data/portfolio.js does not exist');
}

const driftErrors = [];
const written = [];
if (writeOrCheckFile('data/portfolio.js', generatePortfolioJs(data), driftErrors)) written.push('data/portfolio.js');

const htmlErrors = validateHtmlFiles(data);

const allErrors = [...validationErrors, ...htmlErrors, ...driftErrors];
if (allErrors.length > 0) {
    console.error('Portfolio sync/validation failed:');
    for (const err of allErrors) {
        console.error(`  - ${err}`);
    }
    process.exit(1);
}

console.log(
    CHECK_ONLY
        ? `OK: verified data/portfolio.json (${data.projects.length} projects, ${data.experience.length} experience items, ${collectHtmlFiles().length} HTML pages).`
        : `Synced successfully (${written.length ? 'updated: ' + written.join(', ') : 'already up to date'}).`
);
