/**
 * Jiaxing Wang - Portfolio Interactive Script
 * Reads centralized registry metadata from window.PORTFOLIO_DATA (data/portfolio.js),
 * keeps shared header & footer synchronized across pages, manages URL-synced skill
 * filtering, builds project reader navigation, and powers the multi-figure lightbox.
 */

const PORTFOLIO_DATA = window.PORTFOLIO_DATA || {};
const SITE_CONFIG = PORTFOLIO_DATA.site || {};
const SKILL_GROUPS = (PORTFOLIO_DATA.skills?.groups || []).map(group => ({
    label: group.label,
    items: (group.items || []).map(item => ({ ...item }))
}));
const SUBJECT_TAG_CLASSES = PORTFOLIO_DATA.skills?.subjectTagClasses || {};
const PROJECT_LIST = PORTFOLIO_DATA.projects || [];
const PROJECTS = Object.fromEntries(PROJECT_LIST.map(project => [project.slug, project]));
const EXPERIENCE_LIST = PORTFOLIO_DATA.experience || [];
const EXPERIENCES = Object.fromEntries(EXPERIENCE_LIST.map(exp => [exp.id, exp]));

function normalizeSkillKey(value) {
    return String(value || '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
}

function slugifySkill(value) {
    return normalizeSkillKey(value)
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'skill';
}

const SKILL_BY_ID = new Map();
const SKILL_LOOKUP = new Map();

SKILL_GROUPS.forEach(group => {
    group.items.forEach(item => {
        item.group = group.label;
        SKILL_BY_ID.set(item.id, item);
        SKILL_LOOKUP.set(normalizeSkillKey(item.id), item.id);
        SKILL_LOOKUP.set(normalizeSkillKey(item.label), item.id);
    });
});

function resolveSkillId(rawValue) {
    const normalized = normalizeSkillKey(rawValue);
    return normalized ? (SKILL_LOOKUP.get(normalized) || null) : null;
}

function ensureSkillRegistered(rawLabel, defaultGroupLabel) {
    const existingId = resolveSkillId(rawLabel);
    if (existingId) return existingId;

    const cleanLabel = String(rawLabel || '').replace(/\s+/g, ' ').trim();
    if (!cleanLabel) return null;

    const baseId = slugifySkill(cleanLabel);
    let id = baseId;
    let suffix = 2;
    while (SKILL_BY_ID.has(id)) {
        id = `${baseId}-${suffix++}`;
    }

    const group = SKILL_GROUPS.find(g => g.label === defaultGroupLabel) || SKILL_GROUPS[0];
    if (!group) return null;

    const entry = { id, label: cleanLabel, group: group.label };
    group.items.push(entry);
    SKILL_BY_ID.set(id, entry);
    SKILL_LOOKUP.set(normalizeSkillKey(id), id);
    SKILL_LOOKUP.set(normalizeSkillKey(cleanLabel), id);
    return id;
}

function splitSkillAttribute(rawAttr) {
    return String(rawAttr || '')
        .split(',')
        .map(token => token.replace(/\s+/g, ' ').trim())
        .filter(Boolean);
}

function sortIdsByLabel(ids) {
    return [...ids].sort((a, b) => {
        const labelA = SKILL_BY_ID.get(a)?.label || a;
        const labelB = SKILL_BY_ID.get(b)?.label || b;
        return labelA.localeCompare(labelB, 'en', { sensitivity: 'base' });
    });
}

function escapeHtml(value) {
    return String(value ?? '')
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;');
}

function getRootPrefix() {
    const styleLink = document.querySelector('link[href*="style.css"]');
    const href = styleLink ? styleLink.getAttribute('href') : '';
    const match = href.match(/^((?:\.\.\/)+)/);
    return match ? match[1] : '';
}

function resolveSiteUrl(rawUrl, root) {
    if (!rawUrl || /^(?:[a-z]+:|#|mailto:|tel:)/i.test(rawUrl)) return rawUrl || '';
    const cleaned = rawUrl.replace(/^\.\//, '');
    return `${root}${cleaned}`;
}

/* ==========================================================================
   Shared Header & Footer Chrome
   ========================================================================== */

function getActiveNavSection() {
    if (document.body.classList.contains('home-page')) return 'home';
    if (document.body.classList.contains('experience-page')) return 'experience';
    if (
        document.body.classList.contains('project-detail-body') ||
        document.getElementById('projectsGrid') ||
        document.getElementById('featuredProjectsGrid')
    ) {
        return 'projects';
    }
    return '';
}

function renderSiteChrome() {
    if (!SITE_CONFIG.brandName) return;

    const root = getRootPrefix();
    const activeNav = getActiveNavSection();
    const resumeHref = resolveSiteUrl(SITE_CONFIG.resumePath, root);

    const headerEl = document.querySelector('.site-header');
    if (headerEl) {
        headerEl.innerHTML = `
            <div class="container header-container">
                <div class="brand-group">
                    <a href="${root || './'}" class="brand-name">${escapeHtml(SITE_CONFIG.brandName)}</a>
                    <span class="brand-badge">${escapeHtml(SITE_CONFIG.brandBadge)}</span>
                </div>
                <nav class="nav-links" aria-label="Main Navigation">
                    <a href="${root || './'}" class="nav-link${activeNav === 'home' ? ' active-nav' : ''}">
                        <span>Home</span>
                    </a>
                    <a href="${root}projects/" class="nav-link${activeNav === 'projects' ? ' active-nav' : ''}">
                        <span>Projects</span>
                    </a>
                    <a href="${root}experience/" class="nav-link${activeNav === 'experience' ? ' active-nav' : ''}">
                        <span>Experience</span>
                    </a>
                    <a href="${escapeHtml(resumeHref)}" target="_blank" rel="noopener noreferrer" class="nav-link btn-resume" title="View Resume PDF">
                        <svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="18" height="18" aria-hidden="true">
                            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path>
                            <polyline points="14 2 14 8 20 8"></polyline>
                            <line x1="16" y1="13" x2="8" y2="13"></line>
                            <line x1="16" y1="17" x2="8" y2="17"></line>
                        </svg>
                        <span>Resume</span>
                    </a>
                    <a href="mailto:${escapeHtml(SITE_CONFIG.email)}" class="nav-link btn-contact" title="Send Email">
                        <span>Contact</span>
                    </a>
                </nav>
            </div>
        `;
    }

    const footerEl = document.querySelector('.site-footer');
    if (footerEl) {
        footerEl.innerHTML = `
            <div class="container footer-container">
                <div class="footer-left">
                    <p class="footer-name"><strong>${escapeHtml(SITE_CONFIG.footerTitle)}</strong> &bull; ${escapeHtml(SITE_CONFIG.footerSubtitle)}</p>
                    <p class="footer-meta">${escapeHtml(SITE_CONFIG.footerMeta)}</p>
                </div>
                <div class="footer-right">
                    <div class="footer-socials">
                        <a href="${escapeHtml(resumeHref)}" target="_blank" rel="noopener noreferrer" class="footer-link">Resume</a>
                        <span class="footer-sep">&bull;</span>
                        <a href="${escapeHtml(SITE_CONFIG.githubUrl)}" target="_blank" rel="noopener noreferrer" class="footer-link">GitHub</a>
                        <span class="footer-sep">&bull;</span>
                        <a href="${escapeHtml(SITE_CONFIG.linkedinUrl)}" target="_blank" rel="noopener noreferrer" class="footer-link">LinkedIn</a>
                        <span class="footer-sep">&bull;</span>
                        <a href="mailto:${escapeHtml(SITE_CONFIG.email)}" class="footer-link">${escapeHtml(SITE_CONFIG.email)}</a>
                    </div>
                    <p class="footer-updated">Last updated ${escapeHtml(SITE_CONFIG.lastUpdated)}</p>
                </div>
            </div>
        `;
    }
}

/* ==========================================================================
   Project Registry Hydration, Tagging & Tier Ordering
   ========================================================================== */

function populateCategoryTags(container, subjectIds, beforeEl = null) {
    if (!container) return;
    container.querySelectorAll('.category-tag').forEach(el => el.remove());
    sortIdsByLabel(subjectIds).forEach(id => {
        const entry = SKILL_BY_ID.get(id);
        if (!entry) return;
        const span = document.createElement('span');
        span.className = `category-tag ${SUBJECT_TAG_CLASSES[id] || 'tag-default'}`;
        span.textContent = entry.label;
        if (beforeEl) {
            container.insertBefore(span, beforeEl);
        } else {
            container.appendChild(span);
        }
    });
}

function populateToolTags(techTagsEl, toolIds) {
    if (!techTagsEl) return;
    const sortedTools = sortIdsByLabel(toolIds);
    techTagsEl.innerHTML = '';
    techTagsEl.classList.toggle('is-hidden', sortedTools.length === 0);
    if (sortedTools.length === 0) return;

    const labelEl = document.createElement('span');
    labelEl.className = 'tech-tags-label';
    labelEl.textContent = 'Tools';
    techTagsEl.appendChild(labelEl);

    sortedTools.forEach(id => {
        const entry = SKILL_BY_ID.get(id);
        if (!entry) return;
        const tagEl = document.createElement('span');
        tagEl.className = 'tech-tag';
        tagEl.textContent = entry.label;
        techTagsEl.appendChild(tagEl);
    });
}

function renderProjectCardTags(card, subjectIds, toolIds, dateText) {
    const metaLeft = card.querySelector('.card-meta-left');
    if (metaLeft) {
        populateCategoryTags(metaLeft, subjectIds, metaLeft.querySelector('.context-label'));
    }

    if (dateText) {
        const datePill = card.querySelector('.card-date-pill');
        if (datePill) {
            datePill.textContent = dateText;
        }
    }

    populateToolTags(card.querySelector('.tech-tags'), toolIds);
}

function resolveProjectMetadata(rawSubjects, rawTools) {
    const seen = new Set();
    const subjectIds = [];
    const toolIds = [];

    const addResolvedId = id => {
        if (!id || seen.has(id)) return;
        seen.add(id);
        const entry = SKILL_BY_ID.get(id);
        if (entry && entry.group === 'Subjects') {
            subjectIds.push(id);
        } else {
            toolIds.push(id);
        }
    };

    rawSubjects.forEach(raw => addResolvedId(ensureSkillRegistered(raw, 'Subjects')));
    rawTools.forEach(raw => addResolvedId(ensureSkillRegistered(raw, 'Tools')));

    return { subjectIds, toolIds, allIds: [...subjectIds, ...toolIds] };
}

function getActionIconSvg(iconName) {
    if (iconName === 'github') {
        return `<svg class="btn-icon" viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true"><path fill-rule="evenodd" clip-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>`;
    }
    if (iconName === 'youtube') {
        return `<svg class="btn-icon text-red" viewBox="0 0 24 24" fill="currentColor" width="15" height="15" aria-hidden="true"><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>`;
    }
    return '';
}

function buildProjectCardElement(project, root, { compact = false } = {}) {
    const article = document.createElement('article');
    article.className = `project-card${project.featured ? ' project-card-featured' : ''}`;
    if (!compact) article.id = project.slug;
    article.dataset.project = project.slug;

    const thumbSrc = resolveSiteUrl(project.thumbnail, root);
    const detailHref = project.publishDetailLink && project.detailPage
        ? resolveSiteUrl(project.detailPage, root)
        : null;
    const dimsAttr = project.thumbnailWidth && project.thumbnailHeight
        ? ` width="${project.thumbnailWidth}" height="${project.thumbnailHeight}"`
        : '';

    const mediaInner = thumbSrc
        ? `<img src="${escapeHtml(thumbSrc)}" alt="${escapeHtml(project.thumbnailAlt || project.title)}"${dimsAttr} loading="lazy" decoding="async">`
        : `<div class="illus-badge">${project.illustrationBadge || escapeHtml(project.title)}</div>`;

    const mediaHtml = detailHref
        ? `<a href="${escapeHtml(detailHref)}" class="card-media" title="${escapeHtml(project.detailTitleAttr || project.title)}">${mediaInner}</a>`
        : `<div class="card-media${thumbSrc ? '' : ' card-media-illus'}">${mediaInner}</div>`;

    const headingTag = compact ? 'h3' : 'h2';
    const titleHtml = detailHref
        ? `<a href="${escapeHtml(detailHref)}">${escapeHtml(project.title)}</a>`
        : escapeHtml(project.title);

    const bulletsHtml = !compact && project.bullets?.length
        ? `<ul class="card-bullets">${project.bullets.map(b => `<li>${b}</li>`).join('')}</ul>`
        : '';

    const sourceLinks = compact
        ? (project.links || []).filter(link => !link.external)
        : (project.links || []);

    const actionItems = sourceLinks.map(link => {
        const href = resolveSiteUrl(link.url, root);
        const externalAttrs = link.external ? ' target="_blank" rel="noopener noreferrer"' : '';
        return `<a href="${escapeHtml(href)}"${externalAttrs} class="btn btn-${escapeHtml(link.variant || 'outline')}">${getActionIconSvg(link.icon)}<span>${link.label}</span></a>`;
    });
    if (!compact && project.statusPill) {
        actionItems.push(`<span class="badge-status-pill"><span class="status-pulse"></span><span>${project.statusPill}</span></span>`);
    }
    const actionsHtml = actionItems.length > 0 ? `<div class="card-actions">${actionItems.join('')}</div>` : '';

    article.innerHTML = `
        ${mediaHtml}
        <div class="card-content">
            <div class="card-meta">
                <div class="card-meta-left"></div>
                <span class="card-date-pill">${escapeHtml(project.date)}</span>
            </div>
            <${headingTag} class="card-title">${titleHtml}</${headingTag}>
            <p class="card-desc">${project.summary || ''}</p>
            ${bulletsHtml}
            <div class="tech-tags"></div>
            ${actionsHtml}
        </div>
    `;

    return article;
}

function renderHomeFeaturedProjects() {
    const homeGrid = document.getElementById('homeFeaturedGrid');
    if (!homeGrid || PROJECT_LIST.length === 0) return;

    const root = getRootPrefix();
    const featuredProjects = PROJECT_LIST
        .filter(p => Boolean(p.featured))
        .sort((a, b) => {
            const rankA = typeof a.featured === 'number' ? a.featured : Number.MAX_SAFE_INTEGER;
            const rankB = typeof b.featured === 'number' ? b.featured : Number.MAX_SAFE_INTEGER;
            return rankA - rankB;
        });

    if (featuredProjects.length === 0) return;

    homeGrid.innerHTML = '';
    featuredProjects.forEach(project => {
        const card = buildProjectCardElement(project, root, { compact: true });
        syncFeaturedBadge(card, true);
        const { subjectIds, toolIds } = resolveProjectMetadata(project.subjects || [], project.tools || []);
        renderProjectCardTags(card, subjectIds, toolIds, project.date);
        homeGrid.appendChild(card);
    });
}

function syncMissingRegistryProjectCards() {
    const featuredGrid = document.getElementById('featuredProjectsGrid');
    const moreGrid = document.getElementById('moreProjectsGrid');
    if (!featuredGrid || !moreGrid || PROJECT_LIST.length === 0) return;

    const root = getRootPrefix();
    const existingBySlug = new Map();
    document.querySelectorAll('.project-card').forEach(card => {
        const slug = getProjectSlugFromCard(card);
        if (slug) existingBySlug.set(slug, card);
    });

    PROJECT_LIST.forEach(project => {
        if (!existingBySlug.has(project.slug)) {
            const targetGrid = project.featured ? featuredGrid : moreGrid;
            targetGrid.appendChild(buildProjectCardElement(project, root));
            return;
        }

        const existingCard = existingBySlug.get(project.slug);
        if (project.thumbnail) {
            const img = existingCard.querySelector('.card-media img');
            const expectedSrc = resolveSiteUrl(project.thumbnail, root);
            if (img && img.getAttribute('src') !== `./${project.thumbnail}` && img.getAttribute('src') !== expectedSrc) {
                img.src = expectedSrc;
            }
        }
    });
}

function getProjectSlugFromCard(card) {
    if (card.dataset.project) return card.dataset.project;
    const link = card.querySelector('.card-media[href], .card-title a[href], .card-actions a[href]');
    const rawHref = link ? (link.getAttribute('href') || '') : '';
    if (rawHref && !/^[a-z]+:/i.test(rawHref)) {
        const cleanHref = rawHref.split('#')[0].split('?')[0];
        const match = cleanHref.match(/(?:^|\/)(?:projects\/)?([^/.]+)(?:\/(?:index\.html)?|\.html)?$/);
        if (match && match[1] !== 'projects' && match[1] !== 'index') {
            return match[1];
        }
    }
    return card.id || null;
}

function getCurrentProjectSlug() {
    if (document.body.dataset.project) return document.body.dataset.project;
    const cleanPath = window.location.pathname.replace(/\/index\.html$/i, '/');
    const match = cleanPath.match(/\/projects\/([^/]+?)(?:\.html)?\/?$/);
    return match ? match[1] : null;
}

function syncProjectDetailHeader() {
    const header = document.querySelector('.project-detail-header');
    if (!header) return;

    const slug = getCurrentProjectSlug();
    const project = slug ? PROJECTS[slug] : null;
    if (!project) return;

    const { subjectIds, toolIds } = resolveProjectMetadata(project.subjects || [], project.tools || []);

    const metaRow = header.querySelector('.project-page-meta');
    if (metaRow) {
        let metaLeft = metaRow.querySelector('.project-page-meta-left');
        if (!metaLeft) {
            metaLeft = document.createElement('div');
            metaLeft.className = 'project-page-meta-left';
            const contextLabel = metaRow.querySelector('.context-label');
            if (contextLabel) metaLeft.appendChild(contextLabel);
            metaRow.prepend(metaLeft);
        }

        populateCategoryTags(metaLeft, subjectIds, metaLeft.querySelector('.context-label'));

        if (project.date) {
            let datePill = metaRow.querySelector('.card-date-pill');
            if (!datePill) {
                datePill = document.createElement('span');
                datePill.className = 'card-date-pill';
                metaRow.appendChild(datePill);
            }
            datePill.textContent = project.date;
        }
    }

    const headerContainer = header.querySelector('.container');
    if (headerContainer) {
        let toolsRow = headerContainer.querySelector('.project-header-tools');
        if (!toolsRow) {
            toolsRow = document.createElement('div');
            toolsRow.className = 'tech-tags project-header-tools';
            headerContainer.appendChild(toolsRow);
        }
        populateToolTags(toolsRow, toolIds);
    }
}

/* ==========================================================================
   Project Detail Reader UX (Section Jump Nav & Prev/Next Pagination)
   ========================================================================== */

function slugifySectionId(text, index) {
    const clean = String(text || '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '');
    return clean ? `sec-${index + 1}-${clean}` : `sec-${index + 1}`;
}

function initProjectDetailReaderUx() {
    if (!document.body.classList.contains('project-detail-body')) return;

    const headerContainer = document.querySelector('.project-detail-header .container');
    const detailContainer = document.querySelector('.project-detail-section .container');
    const mainCol = document.querySelector('.project-main-col');
    const sidebarCol = document.querySelector('.project-sidebar-col');

    if (headerContainer && mainCol) {
        const tocEntries = [];
        const sectionBlocks = Array.from(mainCol.querySelectorAll('.project-section-block'));

        sectionBlocks.forEach((block, idx) => {
            const headingEl = block.querySelector('.project-section-heading');
            if (!headingEl) return;

            const badge = headingEl.querySelector('.section-number-badge');
            const badgeText = badge ? badge.textContent.trim() : '';
            const clone = headingEl.cloneNode(true);
            clone.querySelectorAll('.section-number-badge').forEach(b => b.remove());
            const titleText = clone.textContent.replace(/\s+/g, ' ').trim();
            if (!titleText) return;

            if (!block.id) {
                block.id = slugifySectionId(titleText, idx);
            }
            tocEntries.push({
                id: block.id,
                label: badgeText ? `${badgeText}. ${titleText}` : titleText,
                targetEl: block
            });
        });

        const figureCount = sidebarCol ? sidebarCol.querySelectorAll('.sidebar-image-container img').length : 0;
        if (figureCount > 0 && sidebarCol) {
            if (!sidebarCol.id) sidebarCol.id = 'project-figures';
            tocEntries.push({
                id: sidebarCol.id,
                label: figureCount === 1 ? 'Figure' : `Figures (${figureCount})`,
                targetEl: sidebarCol
            });
        }

        const refsEl = document.getElementById('references');
        if (refsEl) {
            tocEntries.push({
                id: 'references',
                label: 'References',
                targetEl: refsEl
            });
        }

        if (tocEntries.length > 0) {
            const tocNav = document.createElement('nav');
            tocNav.className = 'detail-toc';
            tocNav.setAttribute('aria-label', 'On this page');

            const labelEl = document.createElement('span');
            labelEl.className = 'detail-toc-label';
            labelEl.textContent = 'Jump to';
            tocNav.appendChild(labelEl);

            const linksWrap = document.createElement('div');
            linksWrap.className = 'detail-toc-links';

            tocEntries.forEach((entry, index) => {
                const a = document.createElement('a');
                a.href = `#${entry.id}`;
                a.className = `detail-toc-link${index === 0 ? ' is-active' : ''}`;
                a.textContent = entry.label;
                linksWrap.appendChild(a);
            });

            tocNav.appendChild(linksWrap);
            headerContainer.appendChild(tocNav);

            if (typeof IntersectionObserver === 'function') {
                const tocLinks = tocNav.querySelectorAll('.detail-toc-link');
                const sectionMap = new Map(tocEntries.map(e => [e.id, e]));
                const observer = new IntersectionObserver((entries) => {
                    entries.forEach(ioEntry => {
                        if (!ioEntry.isIntersecting) return;
                        const activeId = ioEntry.target.id;
                        if (!sectionMap.has(activeId)) return;
                        tocLinks.forEach(link => {
                            link.classList.toggle('is-active', link.getAttribute('href') === `#${activeId}`);
                        });
                    });
                }, { rootMargin: '-95px 0px -65% 0px', threshold: 0 });

                tocEntries.forEach(entry => {
                    if (entry.targetEl && entry.targetEl !== sidebarCol) {
                        observer.observe(entry.targetEl);
                    }
                });
            }
        }
    }

    if (detailContainer && PROJECT_LIST.length > 0) {
        const currentSlug = getCurrentProjectSlug();
        const published = PROJECT_LIST.filter(p => p.publishDetailLink && p.detailPage);
        const currentIdx = published.findIndex(p => p.slug === currentSlug);
        const root = getRootPrefix();

        if (currentIdx !== -1) {
            const prevProj = currentIdx > 0 ? published[currentIdx - 1] : null;
            const nextProj = currentIdx < published.length - 1 ? published[currentIdx + 1] : null;

            const nav = document.createElement('nav');
            nav.className = 'detail-pagination';
            nav.setAttribute('aria-label', 'Project Write-Up Navigation');

            const leftHtml = prevProj
                ? `<a href="${escapeHtml(resolveSiteUrl(prevProj.detailPage, root))}" class="detail-page-link detail-page-prev"><span class="detail-page-kicker">&larr; Previous Project</span><span class="detail-page-name">${escapeHtml(prevProj.title)}</span></a>`
                : `<a href="${root}projects/" class="detail-page-link detail-page-prev"><span class="detail-page-kicker">&larr; Portfolio Grid</span><span class="detail-page-name">Browse All ${PROJECT_LIST.length} Projects</span></a>`;

            const rightHtml = nextProj
                ? `<a href="${escapeHtml(resolveSiteUrl(nextProj.detailPage, root))}" class="detail-page-link detail-page-next"><span class="detail-page-kicker">Next Project &rarr;</span><span class="detail-page-name">${escapeHtml(nextProj.title)}</span></a>`
                : `<a href="${root}projects/" class="detail-page-link detail-page-next"><span class="detail-page-kicker">Explore More &rarr;</span><span class="detail-page-name">View All ${PROJECT_LIST.length} Projects</span></a>`;

            nav.innerHTML = `${leftHtml}${rightHtml}`;
            detailContainer.appendChild(nav);
        }
    }
}

/* ==========================================================================
   Chronological Sorting & Tier Organization
   ========================================================================== */

const MONTH_INDEX = {
    jan: 0, feb: 1, mar: 2, apr: 3, may: 4, jun: 5,
    jul: 6, aug: 7, sep: 8, oct: 9, nov: 10, dec: 11
};

function parseMonthYearScore(token) {
    const clean = String(token || '').trim().toLowerCase();
    if (!clean) return -1;
    if (clean === 'present') return 9999 * 12 + 11;
    const match = clean.match(/([a-z]{3})[a-z]*\s+(\d{4})/);
    if (!match) return -1;
    const month = MONTH_INDEX[match[1]];
    if (month === undefined) return -1;
    return Number(match[2]) * 12 + month;
}

function parseProjectDateRange(dateStr) {
    const parts = String(dateStr || '').split(/\s*(?:\u2013|\u2014|-)\s*/);
    const start = parseMonthYearScore(parts[0]);
    const end = parts.length > 1 ? parseMonthYearScore(parts[1]) : start;
    return { start, end };
}

function syncFeaturedBadge(card, isFeatured) {
    card.classList.toggle('project-card-featured', isFeatured);
    const mediaEl = card.querySelector('.card-media');
    if (!mediaEl) return;

    let badge = mediaEl.querySelector('.featured-badge');
    if (isFeatured && !badge) {
        badge = document.createElement('span');
        badge.className = 'featured-badge';
        badge.textContent = '\u2605 Featured';
        mediaEl.prepend(badge);
    } else if (!isFeatured && badge) {
        badge.remove();
    }
}

function organizeProjectTiers() {
    const featuredGrid = document.getElementById('featuredProjectsGrid');
    const moreGrid = document.getElementById('moreProjectsGrid');
    if (!featuredGrid || !moreGrid) return;

    const allCards = Array.from(document.querySelectorAll('.project-card')).map((card, index) => {
        const slug = getProjectSlugFromCard(card);
        const project = slug ? PROJECTS[slug] : null;
        const dateText = project?.date || card.querySelector('.card-date-pill')?.textContent || '';
        const range = parseProjectDateRange(dateText);
        const featured = project?.featured ?? card.classList.contains('project-card-featured');
        return { card, index, featured, range };
    });

    const compareByDateDesc = (a, b) => {
        if (b.range.end !== a.range.end) return b.range.end - a.range.end;
        if (b.range.start !== a.range.start) return b.range.start - a.range.start;
        return a.index - b.index;
    };

    const featuredItems = allCards
        .filter(item => Boolean(item.featured))
        .sort((a, b) => {
            const rankA = typeof a.featured === 'number' ? a.featured : Number.MAX_SAFE_INTEGER;
            const rankB = typeof b.featured === 'number' ? b.featured : Number.MAX_SAFE_INTEGER;
            if (rankA !== rankB) return rankA - rankB;
            return compareByDateDesc(a, b);
        });

    const regularItems = allCards
        .filter(item => !item.featured)
        .sort(compareByDateDesc);

    featuredItems.forEach(item => {
        syncFeaturedBadge(item.card, true);
        featuredGrid.appendChild(item.card);
    });

    regularItems.forEach(item => {
        syncFeaturedBadge(item.card, false);
        moreGrid.appendChild(item.card);
    });
}

function getExperienceIdFromCard(card) {
    if (card.dataset.exp) return card.dataset.exp;
    return card.id || null;
}

function resolveExperienceMetadata(exp) {
    const linked = exp.linkedProject ? PROJECTS[exp.linkedProject] : null;
    const rawSubjects = linked ? (linked.subjects || []) : (exp.subjects || exp.tags || []);
    const rawTools = linked ? (linked.tools || []) : (exp.tools || []);
    return resolveProjectMetadata(rawSubjects, rawTools);
}

function extractCardSkills(card) {
    const expId = card.classList.contains('exp-card') ? getExperienceIdFromCard(card) : null;
    const exp = expId ? EXPERIENCES[expId] : null;
    if (exp) {
        const { subjectIds, toolIds, allIds } = resolveExperienceMetadata(exp);
        renderProjectCardTags(card, subjectIds, toolIds, exp.date);
        return allIds;
    }

    const slug = getProjectSlugFromCard(card);
    const project = slug ? PROJECTS[slug] : null;
    if (project) {
        const { subjectIds, toolIds, allIds } = resolveProjectMetadata(
            project.subjects || [],
            project.tools || []
        );
        renderProjectCardTags(card, subjectIds, toolIds, project.date);
        return allIds;
    }

    const hasDeclarativeAttrs = card.hasAttribute('data-subjects') || card.hasAttribute('data-skills');
    if (hasDeclarativeAttrs) {
        const { subjectIds, toolIds, allIds } = resolveProjectMetadata(
            splitSkillAttribute(card.getAttribute('data-subjects')),
            splitSkillAttribute(card.getAttribute('data-skills'))
        );
        renderProjectCardTags(card, subjectIds, toolIds);
        return allIds;
    }

    const domSubjects = Array.from(card.querySelectorAll('.category-tag')).map(el => el.textContent);
    const domTools = Array.from(card.querySelectorAll('.tech-tags .tech-tag')).map(el => el.textContent);
    return resolveProjectMetadata(domSubjects, domTools).allIds;
}

/* ==========================================================================
   Skill-Pill Filter with Active Status Bar & URL Query Sync
   ========================================================================== */

function createPillButton(skillId, labelText, isActive) {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = isActive ? 'skill-pill active' : 'skill-pill';
    button.dataset.skill = skillId;
    button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    button.textContent = labelText;
    return button;
}

function renderFilterPills(filterContainer, usedSkillIds) {
    filterContainer.innerHTML = '';

    const allBar = document.createElement('div');
    allBar.className = 'skill-filter-bar';
    allBar.appendChild(createPillButton('all', 'All', true));
    filterContainer.appendChild(allBar);

    SKILL_GROUPS.forEach(group => {
        const activeItems = group.items
            .filter(item => usedSkillIds.has(item.id))
            .sort((a, b) => a.label.localeCompare(b.label, 'en', { sensitivity: 'base' }));
        if (activeItems.length === 0) return;

        const row = document.createElement('div');
        row.className = 'skill-filter-row';

        const label = document.createElement('span');
        label.className = 'skill-group-label';
        label.textContent = group.label;

        const bar = document.createElement('div');
        bar.className = 'skill-filter-bar';
        activeItems.forEach(item => {
            bar.appendChild(createPillButton(item.id, item.label, false));
        });

        row.appendChild(label);
        row.appendChild(bar);
        filterContainer.appendChild(row);
    });

    const statusBar = document.createElement('div');
    statusBar.className = 'filter-status-bar is-hidden';
    statusBar.innerHTML = `
        <span class="filter-status-text"></span>
        <button type="button" class="filter-clear-btn">Clear filter &times;</button>
    `;
    filterContainer.appendChild(statusBar);

    return statusBar;
}

function syncSkillQueryParam(skill) {
    if (!window.history || typeof window.history.replaceState !== 'function') return;
    try {
        const url = new URL(window.location.href);
        if (!skill || skill === 'all') {
            url.searchParams.delete('skill');
        } else {
            url.searchParams.set('skill', skill);
        }
        window.history.replaceState(null, '', `${url.pathname}${url.search}${url.hash}`);
    } catch {
        // Skip URL sync on unsupported schemes cleanly
    }
}

function initSkillFilter({ filterContainerId, cardSelector, groupSelector, noResultsId, resetBtnId, crossLinkId, crossPageHref, crossPageLabel, itemNoun }) {
    const filterContainer = document.getElementById(filterContainerId);
    const cards = Array.from(document.querySelectorAll(cardSelector));
    if (!filterContainer || cards.length === 0) return;

    const cardSkillsMap = new Map();
    const usedSkillIds = new Set();

    cards.forEach(card => {
        const skills = extractCardSkills(card);
        cardSkillsMap.set(card, skills);
        skills.forEach(id => usedSkillIds.add(id));
    });

    const statusBar = renderFilterPills(filterContainer, usedSkillIds);
    const statusTextEl = statusBar.querySelector('.filter-status-text');
    const clearBtnEl = statusBar.querySelector('.filter-clear-btn');

    const pills = filterContainer.querySelectorAll('.skill-pill');
    const groups = groupSelector ? document.querySelectorAll(groupSelector) : [];
    const noResults = noResultsId ? document.getElementById(noResultsId) : null;
    const resetBtn = resetBtnId ? document.getElementById(resetBtnId) : null;
    const crossLink = crossLinkId ? document.getElementById(crossLinkId) : null;

    if (noResults) {
        noResults.style.display = '';
    }

    let currentSkill = 'all';
    const urlParams = new URLSearchParams(window.location.search);
    const initialParam = resolveSkillId(urlParams.get('skill'));
    if (initialParam && usedSkillIds.has(initialParam)) {
        currentSkill = initialParam;
    }

    function applyFilter({ animate = false } = {}) {
        let visibleCount = 0;

        cards.forEach(card => {
            const skills = cardSkillsMap.get(card) || [];
            const isMatch = currentSkill === 'all' || skills.includes(currentSkill);
            card.classList.toggle('is-hidden', !isMatch);
            if (isMatch) {
                visibleCount++;
                if (animate) {
                    card.classList.remove('is-filtering-in');
                    void card.offsetWidth;
                    card.classList.add('is-filtering-in');
                }
            }
        });

        if (groups.length > 0) {
            groups.forEach(group => {
                const groupCards = group.querySelectorAll(cardSelector);
                const hasVisibleCard = Array.from(groupCards).some(c => !c.classList.contains('is-hidden'));
                group.classList.toggle('is-hidden', !hasVisibleCard);
            });
        }

        if (statusTextEl) {
            const isFiltered = currentSkill !== 'all';
            statusBar.classList.toggle('is-hidden', !isFiltered);
            if (isFiltered) {
                const activeLabel = SKILL_BY_ID.get(currentSkill)?.label || currentSkill;
                statusTextEl.innerHTML = `Showing <strong>${visibleCount} of ${cards.length}</strong> ${escapeHtml(itemNoun)} for <strong>${escapeHtml(activeLabel)}</strong>`;
            } else {
                statusTextEl.textContent = '';
            }
        }

        if (noResults) {
            noResults.classList.toggle('is-hidden', visibleCount !== 0);
            if (visibleCount === 0 && crossLink && crossPageHref) {
                const activeLabel = SKILL_BY_ID.get(currentSkill)?.label || currentSkill;
                crossLink.href = `${crossPageHref}?skill=${encodeURIComponent(currentSkill)}`;
                crossLink.textContent = `View ${activeLabel} in ${crossPageLabel} \u2192`;
            }
        }
    }

    function setActiveSkill(skill, { syncUrl = true, animate = true } = {}) {
        currentSkill = skill;
        pills.forEach(pill => {
            const isActive = (pill.dataset.skill || 'all') === skill;
            pill.classList.toggle('active', isActive);
            pill.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        applyFilter({ animate });
        if (syncUrl) {
            syncSkillQueryParam(skill);
        }
    }

    pills.forEach(pill => {
        pill.addEventListener('click', () => {
            const clickedSkill = pill.dataset.skill || 'all';
            setActiveSkill(clickedSkill !== 'all' && clickedSkill === currentSkill ? 'all' : clickedSkill);
        });
    });

    if (clearBtnEl) {
        clearBtnEl.addEventListener('click', () => setActiveSkill('all'));
    }

    if (resetBtn) {
        resetBtn.addEventListener('click', () => setActiveSkill('all'));
    }

    setActiveSkill(currentSkill, { syncUrl: false, animate: false });
}

/* ==========================================================================
   Accessible Multi-Figure Lightbox Modal
   ========================================================================== */

function initImageLightbox() {
    const zoomableImages = Array.from(document.querySelectorAll('.sidebar-image-container img'));
    if (zoomableImages.length === 0) return;

    const total = zoomableImages.length;
    const hasMultiple = total > 1;
    let currentIdx = 0;
    let lastFocusedEl = null;

    const lightbox = document.createElement('div');
    lightbox.className = 'image-lightbox';
    lightbox.setAttribute('role', 'dialog');
    lightbox.setAttribute('aria-modal', 'true');
    lightbox.setAttribute('aria-label', 'Zoomed Figure View');
    lightbox.innerHTML = `
        <button type="button" class="lightbox-close" aria-label="Close zoomed image">&times;</button>
        ${hasMultiple ? '<button type="button" class="lightbox-nav lightbox-prev" aria-label="Previous figure">&#8249;</button>' : ''}
        <div class="lightbox-content">
            <img class="lightbox-img" src="" alt="">
            <div class="lightbox-meta">
                ${hasMultiple ? '<span class="lightbox-counter"></span>' : ''}
                <div class="lightbox-caption"></div>
            </div>
        </div>
        ${hasMultiple ? '<button type="button" class="lightbox-nav lightbox-next" aria-label="Next figure">&#8250;</button>' : ''}
    `;
    document.body.appendChild(lightbox);

    const lightboxImg = lightbox.querySelector('.lightbox-img');
    const lightboxCaption = lightbox.querySelector('.lightbox-caption');
    const lightboxCounter = lightbox.querySelector('.lightbox-counter');
    const closeBtn = lightbox.querySelector('.lightbox-close');
    const prevBtn = lightbox.querySelector('.lightbox-prev');
    const nextBtn = lightbox.querySelector('.lightbox-next');

    function showSlide(index) {
        currentIdx = (index + total) % total;
        const img = zoomableImages[currentIdx];
        lightboxImg.src = img.src;
        lightboxImg.alt = img.alt;
        const card = img.closest('.sidebar-card');
        const captionEl = card ? card.querySelector('.sidebar-caption') : null;
        lightboxCaption.innerHTML = captionEl ? captionEl.innerHTML : escapeHtml(img.alt);
        if (lightboxCounter) {
            lightboxCounter.textContent = `Figure ${currentIdx + 1} / ${total}`;
        }
    }

    function closeLightbox() {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
        if (lastFocusedEl && typeof lastFocusedEl.focus === 'function') {
            lastFocusedEl.focus();
            lastFocusedEl = null;
        }
    }

    zoomableImages.forEach((img, index) => {
        img.classList.add('zoomable');
        img.setAttribute('tabindex', '0');
        img.setAttribute('title', 'Click to zoom');

        const openHandler = () => {
            lastFocusedEl = document.activeElement;
            showSlide(index);
            lightbox.classList.add('active');
            document.body.style.overflow = 'hidden';
            closeBtn.focus();
        };

        img.addEventListener('click', openHandler);
        img.addEventListener('keydown', (event) => {
            if (event.key === 'Enter' || event.key === ' ') {
                event.preventDefault();
                openHandler();
            }
        });
    });

    if (prevBtn) prevBtn.addEventListener('click', () => showSlide(currentIdx - 1));
    if (nextBtn) nextBtn.addEventListener('click', () => showSlide(currentIdx + 1));

    closeBtn.addEventListener('click', closeLightbox);
    lightbox.addEventListener('click', (event) => {
        if (event.target === lightbox || event.target === lightbox.querySelector('.lightbox-content')) {
            closeLightbox();
        }
    });
    document.addEventListener('keydown', (event) => {
        if (!lightbox.classList.contains('active')) return;
        if (event.key === 'Escape') {
            closeLightbox();
        } else if (hasMultiple && event.key === 'ArrowLeft') {
            showSlide(currentIdx - 1);
        } else if (hasMultiple && event.key === 'ArrowRight') {
            showSlide(currentIdx + 1);
        }
    });
}

document.addEventListener('DOMContentLoaded', () => {
    const rootPrefix = getRootPrefix();

    renderSiteChrome();
    renderHomeFeaturedProjects();
    syncProjectDetailHeader();
    syncMissingRegistryProjectCards();
    organizeProjectTiers();
    initProjectDetailReaderUx();

    initSkillFilter({
        filterContainerId: 'projectSkillFilters',
        cardSelector: '.project-card',
        groupSelector: '.projects-tier',
        noResultsId: 'noResults',
        resetBtnId: 'resetFilters',
        crossLinkId: 'projectsCrossLink',
        crossPageHref: `${rootPrefix}experience/`,
        crossPageLabel: 'Experience',
        itemNoun: 'projects'
    });

    initSkillFilter({
        filterContainerId: 'expSkillFilters',
        cardSelector: '.exp-card',
        groupSelector: '.exp-group',
        noResultsId: 'expNoResults',
        resetBtnId: 'expResetFilters',
        crossLinkId: 'expCrossLink',
        crossPageHref: `${rootPrefix}projects/`,
        crossPageLabel: 'Projects',
        itemNoun: 'roles & clubs'
    });

    initImageLightbox();
});
