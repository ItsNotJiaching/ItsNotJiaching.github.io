/**
 * Jiaxing Wang - Portfolio Interactive Script
 * Handles real-time category filtering, keyword searching, and empty state management.
 */

document.addEventListener('DOMContentLoaded', () => {
    const filterTabs = document.querySelectorAll('.filter-tab');
    const projectCards = document.querySelectorAll('.project-card');
    const searchInput = document.getElementById('projectSearch');
    const noResults = document.getElementById('noResults');
    const resetFiltersBtn = document.getElementById('resetFilters');

    let currentCategory = 'all';
    let currentSearchTerm = '';

    /**
     * Updates visibility of project cards based on active category and search query.
     */
    function updateProjectVisibility() {
        let visibleCount = 0;

        projectCards.forEach(card => {
            const cardCategory = card.dataset.category || '';
            const cardKeywords = (card.dataset.keywords || '').toLowerCase();
            const cardTitle = (card.querySelector('.card-title')?.textContent || '').toLowerCase();
            const cardDesc = (card.querySelector('.card-desc')?.textContent || '').toLowerCase();
            const cardBullets = (card.querySelector('.card-bullets')?.textContent || '').toLowerCase();
            const techTags = Array.from(card.querySelectorAll('.tech-tag'))
                .map(tag => tag.textContent.toLowerCase())
                .join(' ');

            const fullTextContent = `${cardTitle} ${cardDesc} ${cardBullets} ${techTags} ${cardKeywords}`;

            // Check category match
            const matchesCategory = (currentCategory === 'all' || cardCategory === currentCategory);

            // Check search match
            const matchesSearch = !currentSearchTerm || fullTextContent.includes(currentSearchTerm);

            if (matchesCategory && matchesSearch) {
                card.style.display = 'flex';
                visibleCount++;
            } else {
                card.style.display = 'none';
            }
        });

        // Show/hide empty state
        if (noResults) {
            noResults.style.display = visibleCount === 0 ? 'block' : 'none';
        }
    }

    /**
     * Category Tab Click Event
     */
    filterTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            filterTabs.forEach(t => {
                t.classList.remove('active');
                t.setAttribute('aria-selected', 'false');
            });

            tab.classList.add('active');
            tab.setAttribute('aria-selected', 'true');

            currentCategory = tab.dataset.category || 'all';
            updateProjectVisibility();
        });
    });

    /**
     * Search Input Event
     */
    if (searchInput) {
        searchInput.addEventListener('input', (e) => {
            currentSearchTerm = e.target.value.trim().toLowerCase();
            updateProjectVisibility();
        });
    }

    /**
     * Reset Filters Button
     */
    if (resetFiltersBtn) {
        resetFiltersBtn.addEventListener('click', () => {
            currentCategory = 'all';
            currentSearchTerm = '';

            if (searchInput) {
                searchInput.value = '';
            }

            filterTabs.forEach(t => {
                const isAll = t.dataset.category === 'all';
                t.classList.toggle('active', isAll);
                t.setAttribute('aria-selected', isAll ? 'true' : 'false');
            });

            updateProjectVisibility();
        });
    }

    // Initial check
    updateProjectVisibility();
});
