// Navigation and UI functionality

// Current language state
let currentLang = 'it'; // Default language is Italian

/**
 * Initialize navigation functionality
 */
function initializeNavigation() {
    const links = document.querySelectorAll('.sidebar-link');
    const pages = document.querySelectorAll('.page-content');
    
    // Mobile menu controls
    const mobileMenuButton = document.getElementById('mobile-menu-button');
    const sidebarCloseButton = document.getElementById('sidebar-close-button');
    const mobileOverlay = document.getElementById('mobile-overlay');
    const sidebar = document.getElementById('sidebar');
    const mobilePageTitle = document.getElementById('mobile-page-title');

    // Open/Close sidebar functions
    function openSidebar() {
        sidebar.classList.remove('translate-x-full');
        mobileOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    function closeSidebar() {
        sidebar.classList.add('translate-x-full');
        mobileOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // Event listeners for mobile menu
    if (mobileMenuButton) mobileMenuButton.addEventListener('click', openSidebar);
    if (sidebarCloseButton) sidebarCloseButton.addEventListener('click', closeSidebar);
    if (mobileOverlay) mobileOverlay.addEventListener('click', closeSidebar);

    // Page navigation
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            // Check if link has data-page attribute (internal navigation)
            const targetPageId = this.getAttribute('data-page');
            
            // If no data-page, it's an external link - let it work normally
            if (!targetPageId) {
                return; // Don't prevent default, allow normal navigation
            }
            
            e.preventDefault();
            
            // Switch pages
            pages.forEach(page => page.classList.remove('active'));
            const targetPage = document.getElementById('page-' + targetPageId);
            if (targetPage) {
                targetPage.classList.add('active');
            }
            
            // Update active link
            links.forEach(l => l.classList.remove('active'));
            this.classList.add('active');

            // Update mobile header title
            if (mobilePageTitle) {
                let titleKey = 'nav-' + targetPageId;
                if (targetPageId === 'schedule') titleKey = 'nav-schedule';
                mobilePageTitle.textContent = translations[currentLang][titleKey] || "MO01";
            }

            // Close sidebar on mobile after click
            if (window.innerWidth < 768) {
                closeSidebar();
            }
        });
    });
}

/**
 * Initialize language switcher
 */
function initializeLanguageSwitcher() {
    const langSwitcher = document.getElementById('lang-switcher');
    
    const allElementsToTranslate = [
        'lang-label', 'nav-title', 'nav-title-desktop', 'nav-schedule', 'nav-subjects', 'nav-italiano', 'nav-math', 'nav-science',
        'nav-geography', 'nav-english', 'nav-tech', 'nav-other', 'nav-sources', 'nav-archive',
        'page-schedule-title', 'page-schedule-subtitle', 'page-schedule-th-time', 'page-schedule-th-mon',
        'page-schedule-th-tue', 'page-schedule-th-wed', 'page-schedule-th-thu', 'page-schedule-contacts-title',
        'page-italiano-title', 'page-italiano-desc', 'gemini-italiano-title', 'gemini-italiano-desc', 'gemini-italiano-btn',
        'page-math-title', 'page-math-desc', 'page-science-title', 'page-science-desc', 'gemini-science-title',
        'gemini-science-desc', 'gemini-science-btn', 'page-geography-title', 'page-geography-desc',
        'page-english-title', 'page-english-desc', 'page-tech-title', 'page-tech-desc',
        'page-sources-title', 'page-sources-desc', 'page-sources-link1', 'page-sources-link2',
        'page-sources-books-title', 'gemini-sources-title', 'gemini-sources-desc', 'gemini-sources-btn',
        'page-archive-title', 'page-archive-desc',
        'math-topic1-title', 'math-cardinali-title', 'math-cardinali-func', 'math-cardinali-q', 
        'math-examples', 'math-example-sentence', 'math-cardinali-ex-trans',
        'math-ordinali-title', 'math-ordinali-func', 'math-ordinali-q', 
        'math-examples-ord', 'math-example-sentence-ord', 'math-ordinali-ex-trans',
        'math-topic2-title', 'math-romani-intro', 'math-romani-symbols-title', 'math-romani-rules-title',
        'math-romani-rule1-title', 'math-romani-rule1-desc', 'math-romani-rule2-title', 'math-romani-rule2-desc',
        'math-romani-note-title', 'math-romani-note-desc',
        'math-symbols-th-symbol', 'math-symbols-th-value', 'math-additive-th-example', 'math-additive-th-result',
        'math-subtractive-th-example', 'math-subtractive-th-result',
        'math-topic3-title', 'math-topic3-intro', 'math-topic3-rule1-title', 'math-topic3-rule1-ex1',
        'math-topic3-rule1-ex2', 'math-topic3-rule2-title', 'math-topic3-rule2-ex1', 'math-topic3-rule2-ex2',
        'math-topic3-rule3-title', 'math-topic3-rule3-ex', 'math-ex-title', 'math-sol-title', 'math-ex-toggle-text',
        'math-topic1-exercises-title', 'math-topic1-ex-desc', 'math-q1-topic1', 'math-q2-topic1', 
        'math-q2-t1-opt-a', 'math-q2-t1-opt-b', 'check-answers',
        'math-topic2-exercises-title', 'math-q1-topic2', 'math-q2-topic2', 'check-answers-topic2', 'result-topic2',
        'math-topic3-exercises-title', 'math-topic3-ex-desc', 'latest-articles-title',
        'announcements-section-title', 'latest-articles-section-title',
        'page-files-title', 'files-empty-title', 'files-empty-desc', 'files-no-results-title', 'files-no-results-desc',
        'math-exercises-link-title', 'math-exercises-link-desc'
    ];

    const placeholderElements = {
        'italiano-prompt': 'gemini-italiano-placeholder',
        'science-prompt': 'gemini-science-placeholder',
        'sources-prompt': 'gemini-sources-placeholder',
        'search-input': 'files-search-placeholder'
    };

    function setLanguage(lang) {
        currentLang = lang;
        const t = translations[lang];

        // Update page direction
        document.documentElement.lang = lang;
        document.documentElement.dir = t.dir;

        // Update text content
        allElementsToTranslate.forEach(id => {
            const el = document.getElementById(id);
            if (el) {
                el.textContent = t[id];
            }
        });

        // Update placeholders
        for (const [id, key] of Object.entries(placeholderElements)) {
            const el = document.getElementById(id);
            if (el) {
                el.placeholder = t[key];
            }
        }

        // Update solutions toggle button text
        const mathExToggle = document.getElementById('math-ex-toggle');
        if (mathExToggle) {
            const mathExToggleText = document.getElementById('math-ex-toggle-text');
            const currentState = mathExToggle.getAttribute('data-state') || 'hidden';
            if (currentState === 'hidden') {
                mathExToggleText.textContent = t['math-ex-toggle-show'];
            } else {
                mathExToggleText.textContent = t['math-ex-toggle-hide'];
            }
        }

        // Update mobile header title
        const mobilePageTitle = document.getElementById('mobile-page-title');
        const activeLink = document.querySelector('.sidebar-link.active');
        const activePageId = activeLink ? activeLink.getAttribute('data-page') : 'schedule';
        let titleKey = 'nav-' + activePageId;
        if (activePageId === 'schedule') titleKey = 'nav-schedule';
        
        if (mobilePageTitle) {
            mobilePageTitle.textContent = t[titleKey] || "MO01";
        }
        
        // Update language selector value
        langSwitcher.value = lang;
    }

    if (langSwitcher) {
        langSwitcher.addEventListener('change', (e) => {
            setLanguage(e.target.value);
        });
    }

    // Set default language
    setLanguage('it');
}

// Initialize when DOM is ready
document.addEventListener('DOMContentLoaded', function() {
    initializeNavigation();
    initializeLanguageSwitcher();
});
