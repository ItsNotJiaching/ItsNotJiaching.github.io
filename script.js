/**
 * Jiaxing Wang - Portfolio Interactive Script
 * Maintains the unified Tools & Subjects pill catalog, renders page-scoped
 * filter pills from card tags, handles filtering, and powers the figure lightbox.
 */

/**
 * Centralized site header & footer configuration (synced across every page).
 */
const SITE_CONFIG = {
    brandName: 'Jiaxing Wang',
    brandBadge: "ECE '27 @ BU",
    footerTitle: 'Jiaxing Wang',
    footerSubtitle: 'Computer Engineering',
    footerMeta: 'Boston University \u2022 Class of 2027',
    lastUpdated: 'Nov 27, 2026',
    email: 'jwang2351@gmail.com',
    githubUrl: 'https://github.com/ItsNotJiaching',
    linkedinUrl: 'https://www.linkedin.com/in/jiaxingwang1',
    resumePath: 'resumes/resume.pdf'
};

/**
 * Centralized project metadata (single source of truth for both projects.html
 * cards/filter pills and each project's detail page header).
 */
const PROJECTS = {
    'cam-sram': {
        featured: 1,
        date: 'Apr 2026',
        subjects: ['Computer Architecture & Logic Design'],
        tools: ['Cadence Virtuoso']
    },
    'fri-sampling': {
        featured: 2,
        date: 'Feb 2026 \u2013 Present',
        subjects: ['Signal Processing'],
        tools: ['MATLAB', 'Python/PyTorch']
    },
    'ac-power-flow': {
        date: 'Oct 2026',
        subjects: ['Energy & Power Systems', 'Software'],
        tools: ['MATLAB']
    },
    'dense-solver': {
        date: 'Apr 2026',
        subjects: ['HPC & AI', 'Software'],
        tools: ['C/C++', 'CUDA']
    },
    'audio-denoising': {
        date: 'Mar 2026 \u2013 Apr 2026',
        subjects: ['HPC & AI', 'Signal Processing', 'Software'],
        tools: ['Python/PyTorch']
    },
    'fpga-pong': {
        date: 'Nov 2024 \u2013 Dec 2024',
        subjects: ['Computer Architecture & Logic Design'],
        tools: ['Verilog']
    },
    'pixelshop': {
        date: 'Nov 2024 \u2013 Dec 2024',
        subjects: ['Software'],
        tools: ['JS/HTML/CSS']
    },
    'retro-doorbell': {
        date: 'Sep 2024 \u2013 Dec 2024',
        subjects: ['Embedded Systems', 'Hardware & Circuits'],
        tools: ['Arduino', 'C/C++']
    },
    'electric-car-latches': {
        date: 'Sep 2023 \u2013 Dec 2024',
        subjects: ['Hardware & Circuits'],
        tools: ['KiCAD']
    },
    'truss-analysis': {
        date: 'Apr 2024',
        subjects: ['Software'],
        tools: ['MATLAB']
    }
};

const SKILL_GROUPS = [
    {
        label: 'Tools',
        items: [
            { id: 'c-cpp', label: 'C/C++' },
            { id: 'cadence-virtuoso', label: 'Cadence Virtuoso' },
            { id: 'arduino', label: 'Arduino' },
            { id: 'cuda', label: 'CUDA' },
            { id: 'verilog', label: 'Verilog' },
            { id: 'kicad', label: 'KiCAD' },
            { id: 'js-html-css', label: 'JS/HTML/CSS' },
            { id: 'matlab', label: 'MATLAB' },
            { id: 'python-pytorch', label: 'Python/PyTorch' },
            { id: 'excel', label: 'Excel' }
        ]
    },
    {
        label: 'Subjects',
        items: [
            { id: 'signal-processing', label: 'Signal Processing' },
            { id: 'hpc-ai', label: 'HPC & AI' },
            { id: 'energy-power-systems', label: 'Energy & Power Systems' },
            { id: 'hardware', label: 'Hardware' },
            { id: 'embedded-systems', label: 'Embedded Systems' },
            { id: 'computer-architecture-logic-design', label: 'Computer Architecture & Logic Design' },
            { id: 'software', label: 'Software' },
            { id: 'teaching-education', label: 'Teaching & Education' },
            { id: 'project-management', label: 'Project Management' }
        ]
    }
];

const SUBJECT_TAG_CLASSES = {
    'hardware': 'tag-hardware',
    'hpc-ai': 'tag-ai-hpc',
    'software': 'tag-software',
    'signal-processing': 'tag-signal-proc',
    'computer-architecture-logic-design': 'tag-arch',
    'embedded-systems': 'tag-embedded',
    'energy-power-systems': 'tag-power'
};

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
    if (sortedTools.length === 0) {
        techTagsEl.style.display = 'none';
        return;
    }

    techTagsEl.style.display = '';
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

function getProjectSlugFromCard(card) {
    if (card.dataset.project) return card.dataset.project;
    const link = card.querySelector('a[href*="projects/"]');
    const match = link ? link.getAttribute('href').match(/projects\/([^/.?#]+)\.html/) : null;
    return match ? match[1] : null;
}

function getCurrentProjectSlug() {
    if (document.body.dataset.project) return document.body.dataset.project;
    const match = window.location.pathname.match(/\/([^/]+)\.html$/);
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
        const featured = project?.featured ?? (card.classList.contains('project-card-featured') ? true : false);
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

/**
 * Derives canonical skill IDs for a card. Uses centralized PROJECTS metadata
 * when available, falling back to data-subjects/data-skills or DOM tags.
 */
function extractCardSkills(card) {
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
    const styleLink = document.querySelector('link[href$="style.css"]');
    const href = styleLink ? styleLink.getAttribute('href') : '';
    return href.startsWith('../') ? '../' : '';
}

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
    const root = getRootPrefix();
    const activeNav = getActiveNavSection();
    const resumeHref = `${root}${SITE_CONFIG.resumePath}`;

    const headerEl = document.querySelector('.site-header');
    if (headerEl) {
        headerEl.innerHTML = `
            <div class="container header-container">
                <div class="brand-group">
                    <a href="${root}index.html" class="brand-name">${escapeHtml(SITE_CONFIG.brandName)}</a>
                    <span class="brand-badge">${escapeHtml(SITE_CONFIG.brandBadge)}</span>
                </div>
                <nav class="nav-links" aria-label="Main Navigation">
                    <a href="${root}index.html" class="nav-link${activeNav === 'home' ? ' active-nav' : ''}">
                        <span>Home</span>
                    </a>
                    <a href="${root}projects.html" class="nav-link${activeNav === 'projects' ? ' active-nav' : ''}">
                        <span>Projects</span>
                    </a>
                    <a href="${root}experience.html" class="nav-link${activeNav === 'experience' ? ' active-nav' : ''}">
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
                    <p class="footer-updated">Last updated: ${escapeHtml(SITE_CONFIG.lastUpdated)}</p>
                </div>
            </div>
        `;
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderSiteChrome();
    syncProjectDetailHeader();
    organizeProjectTiers();

    /**
     * Reusable Skill-Pill Filter Setup
     */
    function initSkillFilter({ filterContainerId, cardSelector, groupSelector, noResultsId, resetBtnId, crossLinkId, crossPageHref, crossPageLabel, displayMode = 'flex' }) {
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

        renderFilterPills(filterContainer, usedSkillIds);

        const pills = filterContainer.querySelectorAll('.skill-pill');
        const groups = groupSelector ? document.querySelectorAll(groupSelector) : [];
        const noResults = noResultsId ? document.getElementById(noResultsId) : null;
        const resetBtn = resetBtnId ? document.getElementById(resetBtnId) : null;
        const crossLink = crossLinkId ? document.getElementById(crossLinkId) : null;

        let currentSkill = 'all';
        const urlParams = new URLSearchParams(window.location.search);
        const initialParam = resolveSkillId(urlParams.get('skill'));
        if (initialParam && usedSkillIds.has(initialParam)) {
            currentSkill = initialParam;
        }

        function applyFilter() {
            let visibleCount = 0;

            cards.forEach(card => {
                const skills = cardSkillsMap.get(card) || [];
                const isMatch = (currentSkill === 'all' || skills.includes(currentSkill));
                if (isMatch) {
                    card.style.display = displayMode;
                    visibleCount++;
                } else {
                    card.style.display = 'none';
                }
            });

            if (groups.length > 0) {
                groups.forEach(group => {
                    const groupCards = group.querySelectorAll(cardSelector);
                    const hasVisibleCard = Array.from(groupCards).some(c => c.style.display !== 'none');
                    group.style.display = hasVisibleCard ? 'flex' : 'none';
                });
            }

            if (noResults) {
                noResults.style.display = visibleCount === 0 ? 'block' : 'none';
                if (visibleCount === 0 && crossLink && crossPageHref) {
                    const activePill = Array.from(pills).find(p => (p.dataset.skill || 'all') === currentSkill);
                    const label = activePill ? activePill.textContent.trim() : currentSkill;
                    crossLink.href = `${crossPageHref}?skill=${encodeURIComponent(currentSkill)}`;
                    crossLink.textContent = `View ${label} in ${crossPageLabel} \u2192`;
                }
            }
        }

        function setActiveSkill(skill) {
            currentSkill = skill;
            pills.forEach(p => {
                const isActive = (p.dataset.skill || 'all') === skill;
                p.classList.toggle('active', isActive);
                p.setAttribute('aria-pressed', isActive ? 'true' : 'false');
            });
            applyFilter();
        }

        pills.forEach(pill => {
            pill.addEventListener('click', () => {
                const clickedSkill = pill.dataset.skill || 'all';
                if (clickedSkill !== 'all' && clickedSkill === currentSkill) {
                    setActiveSkill('all');
                } else {
                    setActiveSkill(clickedSkill);
                }
            });
        });

        if (resetBtn) {
            resetBtn.addEventListener('click', () => setActiveSkill('all'));
        }

        setActiveSkill(currentSkill);
    }

    // 1. Projects Page Skill Filter
    initSkillFilter({
        filterContainerId: 'projectSkillFilters',
        cardSelector: '.project-card',
        groupSelector: '.projects-tier',
        noResultsId: 'noResults',
        resetBtnId: 'resetFilters',
        crossLinkId: 'projectsCrossLink',
        crossPageHref: 'experience.html',
        crossPageLabel: 'Experience',
        displayMode: 'flex'
    });

    // 2. Experience Page Skill Filter
    initSkillFilter({
        filterContainerId: 'expSkillFilters',
        cardSelector: '.exp-card',
        groupSelector: '.exp-group',
        noResultsId: 'expNoResults',
        resetBtnId: 'expResetFilters',
        crossLinkId: 'expCrossLink',
        crossPageHref: 'projects.html',
        crossPageLabel: 'Projects',
        displayMode: 'block'
    });

    /**
     * Figure Image Lightbox / Zoom Modal
     */
    const zoomableImages = document.querySelectorAll('.sidebar-image-container img');
    if (zoomableImages.length > 0) {
        const lightbox = document.createElement('div');
        lightbox.className = 'image-lightbox';
        lightbox.setAttribute('role', 'dialog');
        lightbox.setAttribute('aria-modal', 'true');
        lightbox.setAttribute('aria-label', 'Zoomed Figure View');
        lightbox.innerHTML = `
            <button class="lightbox-close" aria-label="Close zoomed image">&times;</button>
            <div class="lightbox-content">
                <img class="lightbox-img" src="" alt="">
                <div class="lightbox-caption"></div>
            </div>
        `;
        document.body.appendChild(lightbox);

        const lightboxImg = lightbox.querySelector('.lightbox-img');
        const lightboxCaption = lightbox.querySelector('.lightbox-caption');
        const closeBtn = lightbox.querySelector('.lightbox-close');

        function closeLightbox() {
            lightbox.classList.remove('active');
            document.body.style.overflow = '';
        }

        zoomableImages.forEach(img => {
            img.classList.add('zoomable');
            img.setAttribute('tabindex', '0');
            img.setAttribute('title', 'Click to zoom');

            const openHandler = () => {
                lightboxImg.src = img.src;
                lightboxImg.alt = img.alt;
                const card = img.closest('.sidebar-card');
                const captionEl = card ? card.querySelector('.sidebar-caption') : null;
                lightboxCaption.innerHTML = captionEl ? captionEl.innerHTML : img.alt;
                lightbox.classList.add('active');
                document.body.style.overflow = 'hidden';
            };

            img.addEventListener('click', openHandler);
            img.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openHandler();
                }
            });
        });

        closeBtn.addEventListener('click', closeLightbox);
        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox || e.target === lightbox.querySelector('.lightbox-content')) {
                closeLightbox();
            }
        });
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.classList.contains('active')) {
                closeLightbox();
            }
        });
    }
});
