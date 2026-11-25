/**
 * Jiaxing Wang - Portfolio Interactive Script
 * Maintains the unified Tools & Subjects pill catalog, renders page-scoped
 * filter pills from card tags, handles filtering, and powers the figure lightbox.
 */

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
            { id: 'logic-design', label: 'Logic Design' },
            { id: 'computer-architecture', label: 'Computer Architecture' },
            { id: 'software', label: 'Software' },
            { id: 'teaching-education', label: 'Teaching & Education' }
        ]
    }
];

function normalizeSkillKey(value) {
    return String(value || '')
        .replace(/\s+/g, ' ')
        .trim()
        .toLowerCase();
}

const SKILL_LOOKUP = (() => {
    const byKey = new Map();
    SKILL_GROUPS.forEach(group => {
        group.items.forEach(item => {
            byKey.set(normalizeSkillKey(item.id), item.id);
            byKey.set(normalizeSkillKey(item.label), item.id);
        });
    });
    return byKey;
})();

function resolveSkillId(rawValue) {
    const normalized = normalizeSkillKey(rawValue);
    return normalized ? (SKILL_LOOKUP.get(normalized) || null) : null;
}

/**
 * Derives canonical skill IDs for a card. Uses visible .tech-tags when present
 * (and keeps dataset.skills in sync), falling back to data-skills for tagless cards.
 */
function extractCardSkills(card) {
    const tagContainer = card.querySelector('.tech-tags');
    const seen = new Set();
    const skills = [];

    if (tagContainer) {
        tagContainer.querySelectorAll('.tech-tag').forEach(tagEl => {
            const id = resolveSkillId(tagEl.textContent);
            if (id && !seen.has(id)) {
                seen.add(id);
                skills.push(id);
            }
        });
        card.dataset.skills = skills.join(',');
        return skills;
    }

    (card.dataset.skills || '').split(',').forEach(token => {
        const id = resolveSkillId(token);
        if (id && !seen.has(id)) {
            seen.add(id);
            skills.push(id);
        }
    });
    return skills;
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
        const activeItems = group.items.filter(item => usedSkillIds.has(item.id));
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

document.addEventListener('DOMContentLoaded', () => {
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
