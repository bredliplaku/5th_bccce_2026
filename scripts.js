/* ============================================================
   scripts.js — 5th BCCCE 2027 Conference Website
   Injects shared HTML (top-bar, navbar, sponsors carousel,
   partners section, footer) and runs shared JS logic
   (mobile menu, scroll navbar, carousels, active nav, dates).
   ============================================================ */

(function () {
    'use strict';

    // ── Resolve base path from <meta name="base-path"> ──────
    const baseMeta = document.querySelector('meta[name="base-path"]');
    const BASE = baseMeta ? baseMeta.content : '.';

    // ── Determine current page path for active nav highlighting
    const currentPath = window.location.pathname;

    function normalizePath(path) {
        if (!path) return '';
        // Add trailing slash if missing and not a file
        let normalized = path;
        if (!normalized.endsWith('/') && !normalized.split('/').pop().includes('.')) {
            normalized += '/';
        }
        return normalized;
    }

    // ── Dynamic Favicon Injection ───────────────────────────
    // This ensures that all pages use the localized favicon.ico relative to the root
    let favicon = document.querySelector('link[rel="shortcut icon"], link[rel="icon"]');
    if (!favicon) {
        favicon = document.createElement('link');
        favicon.rel = 'shortcut icon';
        document.head.appendChild(favicon);
    }
    favicon.href = `${BASE}/favicon.png`;

    function isActive(href) {
        if (!href) return false;

        // Resolve absolute path for comparison
        const a = document.createElement('a');
        a.href = href;
        const targetPath = normalizePath(a.pathname);
        const navCurrent = normalizePath(currentPath);

        // Exact match
        if (navCurrent === targetPath) return true;

        // Match home variations
        if ((navCurrent === '/' || navCurrent.endsWith('/index.html')) && (targetPath === '/' || targetPath.endsWith('/index.html'))) {
            return true;
        }

        return false;
    }

    function isParentActive(childrenPaths) {
        return childrenPaths.some(path => {
            const a = document.createElement('a');
            a.href = path;
            const targetPath = normalizePath(a.pathname);
            const navCurrent = normalizePath(currentPath);
            return navCurrent.startsWith(targetPath) && targetPath !== '/';
        });
    }

    // ── INJECT TOP BAR ──────────────────────────────────────
    const headerEl = document.getElementById('site-header');
    if (headerEl) {
        // Paths for active checks
        const aboutPaths = [
            `${BASE}/topics/`, `${BASE}/partners/`,
            `${BASE}/speakers/`, `${BASE}/committee/`, `${BASE}/venue/`
        ];
        const authorsPaths = [`${BASE}/call/`, `${BASE}/register/`, `${BASE}/downloads/`];
        const sponsorsPath = `${BASE}/sponsors/`;
        const downloadsPath = `${BASE}/downloads/`;

        let headerHTML = `
    <!-- Top Bar -->
    <div class="top-bar">
        <div class="container">
            <a href="https://epoka.edu.al/" target="_blank" rel="noopener noreferrer" style="display: flex; align-items: center; height: 18px;">
                <img src="${BASE}/miscellaneous/EPOKA_Logo_horizontal_alt.png" alt="EPOKA University" style="height: 20px; filter: brightness(0) invert(1); opacity: 0.75;">
            </a>
            <div class="top-links">
                <a href="https://epoka.edu.al/" target="_blank" rel="noopener noreferrer"><i class="fa-solid fa-house"></i> Home</a><span style="opacity:0.3" aria-hidden="true">|</span>
                <a href="https://ce.epoka.edu.al/" target="_blank" rel="noopener noreferrer"><img class="top-mark" src="${BASE}/miscellaneous/epoka-mark.svg" alt="" width="11" height="15"> Our Department</a><span style="opacity:0.3" aria-hidden="true">|</span>
                <a href="https://akad.gov.al/en/" target="_blank" rel="noopener noreferrer"><img class="top-mark" src="${BASE}/miscellaneous/academy-mark.svg" alt="" width="15" height="15"> Academy of Sciences of Albania</a><span style="opacity:0.3" aria-hidden="true">|</span>
                <a href="${BASE}/contact/"><i class="fa-solid fa-envelope"></i> Contact</a><span style="opacity:0.3" aria-hidden="true">|</span>
                
                <div class="lang-switcher" id="lang-switcher">
                    <a href="javascript:void(0)" class="lang-btn" id="lang-btn" title="Translate Page">
                        <i class="fa-solid fa-language"></i> Language
                    </a>
                    <div class="lang-dropdown" id="lang-dropdown">
                        <div class="lang-search-wrapper">
                            <i class="fa-solid fa-magnifying-glass"></i>
                            <input type="text" class="lang-search" id="lang-search" placeholder="Search language...">
                        </div>
                        <div class="lang-list" id="lang-list">
                            <!-- Populated via JS -->
                        </div>
                    </div>
                </div>
                <div id="google_translate_element"></div>
            </div>
            <div class="top-search">
                <a href="javascript:void(0)" class="search-trigger" id="search-trigger" title="Search Site (Ctrl+K)" aria-label="Search site">
                    <i class="fa-solid fa-magnifying-glass"></i>
                </a>
            </div>
        </div>
    </div>

    <!-- Search Overlay -->
    <div class="search-overlay" id="search-overlay">
        <div class="search-container">
            <div class="search-header">
                <div class="search-input-wrapper">
                    <i class="fa-solid fa-magnifying-glass"></i>
                    <input type="text" id="site-search-input" placeholder="Search conference pages, topics, or authors...">
                    <button type="button" class="search-close" id="search-close" aria-label="Close search">&times;</button>
                </div>
            </div>
            <div class="search-results" id="site-search-results">
                <!-- Populated via JS -->
            </div>
            <div class="search-suggestions">
                <p>Try searching for: <a href="javascript:void(0)" class="suggest-link">Topics</a>, <a href="javascript:void(0)" class="suggest-link">Registration</a>, <a href="javascript:void(0)" class="suggest-link">Committee</a></p>
            </div>
        </div>
    </div>

    <!-- Navbar -->
    <nav class="navbar">
        <div class="container" style="display: flex; flex-wrap: wrap;">
            <a href="${BASE}/" class="logo">
                <img src="${BASE}/miscellaneous/logo.png" alt="BCCCE 2027" style="height: 40px; width: auto;">
                <div class="logo-text">
                    <span>5th International Conference</span>
                </div>
            </a>

            <button type="button" class="menu-toggle" id="mobile-menu-btn" aria-label="Open menu" aria-expanded="false" aria-controls="nav-menu">
                <i class="fas fa-bars"></i>
            </button>

            <ul class="nav-menu" id="nav-menu">
                <li class="nav-item"><a href="${BASE}/"${isActive(`${BASE}/`) ? ' class="active-page"' : ''}>Home</a></li>
                <li class="nav-item">
                    <a href="#"${isParentActive(aboutPaths) ? ' class="active-page"' : ''}>About <i class="fas fa-chevron-down" style="font-size:0.7rem;"></i></a>
                    <div class="dropdown-content">
                        <a href="${BASE}/topics/"${isActive(`${BASE}/topics/`) ? ' class="active-page"' : ''}><i class="fa-regular fa-lightbulb"></i> Topics</a>
                        <a href="${BASE}/partners/"${isActive(`${BASE}/partners/`) ? ' class="active-page"' : ''}><i class="fa-regular fa-building"></i> Hosts & Partners</a>
                        <a href="${BASE}/speakers/"${isActive(`${BASE}/speakers/`) ? ' class="active-page"' : ''}><i class="fa-regular fa-comment-dots"></i> Keynote Speakers</a>
                        <a href="${BASE}/committee/"${isActive(`${BASE}/committee/`) ? ' class="active-page"' : ''}><i class="fa-regular fa-address-book"></i> Committee</a>
                        <a href="${BASE}/venue/"${isActive(`${BASE}/venue/`) ? ' class="active-page"' : ''}><i class="fa-regular fa-map"></i> Conference Venue</a>
                    </div>
                </li>
                <li class="nav-item">
                    <a href="#"${isParentActive(authorsPaths) ? ' class="active-page"' : ''}>Authors <i class="fas fa-chevron-down" style="font-size:0.7rem;"></i></a>
                    <div class="dropdown-content">
                        <a href="${BASE}/call/"${isActive(`${BASE}/call/`) ? ' class="active-page"' : ''}><i class="fa-regular fa-file-lines"></i> Call for Papers</a>
                        <a href="${BASE}/register/"${isActive(`${BASE}/register/`) ? ' class="active-page"' : ''}><i class="fa-regular fa-id-card"></i> Register</a>
                        <a href="${downloadsPath}"${isActive(downloadsPath) ? ' class="active-page"' : ''}><i class="fa-regular fa-file-word"></i> Paper Templates</a>
                    </div>
                </li>
                <li class="nav-item"><a href="${sponsorsPath}" class="nav-sponsor-btn${isActive(sponsorsPath) ? ' active-page' : ''}">Sponsors</a></li>
                <li class="nav-item mobile-only"><a href="${BASE}/contact/"${isActive(`${BASE}/contact/`) ? ' class="active-page"' : ''}>Contact</a></li>
                <li class="nav-item mobile-only">
                    <div class="lang-switcher mobile-lang-switcher">
                        <a href="javascript:void(0)" class="lang-btn" title="Translate Page">
                            <i class="fa-solid fa-language"></i>
                        </a>
                        <div class="lang-dropdown">
                            <div class="lang-search-wrapper">
                                <i class="fa-solid fa-magnifying-glass"></i>
                                <input type="text" class="lang-search" placeholder="Search language...">
                            </div>
                            <div class="lang-list">
                                <!-- Populated via JS -->
                            </div>
                        </div>
                    </div>
                </li>
            </ul>
        </div>
    </nav>`;

        headerEl.outerHTML = headerHTML;
    }

    // ── INJECT SPONSORS CAROUSEL ────────────────────────────
    const sponsorsEl = document.getElementById('site-sponsors');
    if (sponsorsEl) {
        const showSponsors = sponsorsEl.dataset.sponsors !== 'false';

        if (showSponsors) {
            let sponsorsHTML = `
    <!-- Sponsors Carousel -->
    <section class="sponsors-carousel">
        <div class="carousel-track">
            <a href="https://ce.epoka.edu.al/" target="_blank" rel="noopener noreferrer" title="Department of Civil Engineering, EPOKA University – Organiser" class="sponsor-logo">
                <img src="${BASE}/miscellaneous/CE_Logo.png" alt="Department of Civil Engineering">
                <span>Department of Civil Engineering</span>
            </a>
            <a href="https://akad.gov.al/en/" target="_blank" rel="noopener noreferrer" title="Academy of Sciences of Albania – Co-organiser" class="sponsor-logo">
                <img src="${BASE}/miscellaneous/ASH_logo.png" alt="Academy of Sciences of Albania">
                <span>Academy of Sciences of Albania</span>
            </a>
            <a href="https://www.maccaferri.com/al/" target="_blank" rel="noopener noreferrer" title="Maccaferri Balkans – Conference Sponsor" class="sponsor-logo is-sponsor">
                <img src="${BASE}/miscellaneous/Maccaferri_logo.png" alt="Maccaferri">
                <span>Maccaferri Balkans</span>
                <em class="sponsor-tag"><i class="fa-solid fa-star"></i> Sponsor</em>
            </a>
        </div>
    </section>`;
            sponsorsEl.outerHTML = sponsorsHTML;
        }
    }

    // ── INJECT FOOTER (with optional partners) ──────────────
    const footerEl = document.getElementById('site-footer');
    if (footerEl) {
        const showPartners = footerEl.dataset.partners !== 'false';

        let footerHTML = '';

        // Optionally inject partners section
        if (showPartners) {
            footerHTML += `
    <!-- Partner Institutions -->
    <section class="partners-section">
        <div class="container">
            <h2 class="section-title">Partner Institutions</h2>
            <div class="partners-track">
                <a href="https://institutindertimit.gov.al/en/" target="_blank" rel="noopener noreferrer" class="partner" title="Construction Institute">
                    <img src="${BASE}/miscellaneous/IN_logo.png" alt="Construction Institute" loading="lazy">
                    <span>Construction Institute</span>
                </a>
                <a href="https://www.iziis.ukim.edu.mk/en/" target="_blank" rel="noopener noreferrer" class="partner" title="IZIIS">
                    <img src="${BASE}/miscellaneous/iziis.png" alt="IZIIS" loading="lazy">
                    <span>Institute of Earthquake Engineering &amp; Engineering Seismology</span>
                </a>
                <a href="https://www.poliba.it/en/" target="_blank" rel="noopener noreferrer" class="partner" title="Polytechnic University of Bari">
                    <img src="${BASE}/miscellaneous/logo_poliba_esteso_trasparente.png" alt="Polytechnic University of Bari" loading="lazy">
                    <span>Polytechnic University of Bari</span>
                </a>
            </div>
            <div style="text-align: center;">
                <a href="${BASE}/partners/" class="cta-subtle">Become a Partner</a>
            </div>
        </div>
    </section>`;
        }

        footerHTML += `
    <!-- Footer -->
    <footer class="footer">
        <div class="container">
            <div class="footer-grid">
                <div>
                    <div class="footer-logo">
                        <img src="${BASE}/miscellaneous/EPOKA_Logo_horizontal_alt.png" alt="EPOKA University" height="40" style="margin-bottom: 10px;" loading="lazy">
                    </div>
                    <p style="font-size: 0.9rem;">
                        Leading the regional academic standards in Civil Engineering through innovation, rigorous research, and cross-border collaboration.
                    </p>
                    <div class="footer-links">
                        <a href="https://conf.epoka.edu.al/" target="_blank" rel="noopener noreferrer">Other Conferences</a>
                        <a href="https://epoka.edu.al/content/ODY5/About-Us/Privacy-Policy" target="_blank" rel="noopener noreferrer">Privacy Policy</a>
                        <a href="mailto:info@epoka.edu.al">info@epoka.edu.al</a>
                    </div>
                </div>
                <div class="social-links">
                    <a href="https://www.facebook.com/UniEpoka" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="EPOKA University on Facebook"><i class="fab fa-facebook-f"></i></a>
                    <a href="https://www.instagram.com/epokauniversity" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="EPOKA University on Instagram"><i class="fab fa-instagram"></i></a>
                    <a href="https://www.linkedin.com/company/epoka-university" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="EPOKA University on LinkedIn"><i class="fab fa-linkedin-in"></i></a>
                    <a href="https://www.youtube.com/UniEpoka" target="_blank" rel="noopener noreferrer" class="social-link" aria-label="EPOKA University on YouTube"><i class="fab fa-youtube"></i></a>
                </div>
            </div>
            <div class="footer-bottom">
                <p>&copy; 2013–<span id="currentYear"></span> EPOKA University. All rights reserved.</p>
            </div>
        </div>
    </footer>`;

        footerEl.outerHTML = footerHTML;
    }

    // ── SHARED JS LOGIC ─────────────────────────────────────

    // Current year
    const yearEl = document.getElementById('currentYear');
    if (yearEl) yearEl.textContent = new Date().getFullYear();

    // Scroll-shrink navbar
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('scrolled', window.scrollY > 40);
        });
    }

    // Mobile menu toggle
    const menuBtn = document.getElementById('mobile-menu-btn');
    const navMenu = document.getElementById('nav-menu');

    if (menuBtn && navMenu) {
        menuBtn.addEventListener('click', () => {
            navMenu.classList.toggle('active');
            document.body.classList.toggle('nav-open');
            const isOpen = navMenu.classList.contains('active');
            menuBtn.setAttribute('aria-expanded', String(isOpen));
            menuBtn.setAttribute('aria-label', isOpen ? 'Close menu' : 'Open menu');
            const icon = menuBtn.querySelector('i');
            if (isOpen) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // Mobile sub-menu toggles
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            // Prevent '#' links from adding to URL or jumping page (Desktop & Mobile)
            const link = e.target.closest('a');
            if (link && link.getAttribute('href') === '#') {
                e.preventDefault();
            }

            if (window.innerWidth <= 768 && item.querySelector('.dropdown-content')) {
                navItems.forEach(sibling => {
                    if (sibling !== item && sibling.classList.contains('active')) {
                        sibling.classList.remove('active');
                        const siblingIcon = sibling.querySelector('.fa-chevron-down');
                        if (siblingIcon) {
                            siblingIcon.style.transform = 'rotate(0deg)';
                        }
                    }
                });

                item.classList.toggle('active');
                const icon = item.querySelector('.fa-chevron-down');
                if (icon) {
                    icon.style.transition = 'transform 0.3s';
                    icon.style.transform = item.classList.contains('active') ? 'rotate(180deg)' : 'rotate(0deg)';
                }
            }
        });
    });

    // Responsive carousel initialiser
    function initResponsiveCarousel(trackSelector, gapPx, durationSec) {
        const track = document.querySelector(trackSelector);
        if (!track) return;

        const container = track.parentElement;

        // Clear existing clones and animations
        track.querySelectorAll('.clone').forEach(el => el.remove());
        track.style.animation = 'none';

        if (track.scrollWidth > container.clientWidth) {
            const originalChildren = Array.from(track.children);
            originalChildren.forEach(child => {
                let clone = child.cloneNode(true);
                clone.classList.add('clone');
                // Duplicates exist only for the seamless scroll: hide them from
                // screen readers and keyboard focus
                clone.setAttribute('aria-hidden', 'true');
                clone.setAttribute('tabindex', '-1');
                track.appendChild(clone);
            });

            const animationName = 'scroll-' + trackSelector.replace(/[^a-zA-Z0-9]/g, '');
            let style = document.getElementById(animationName + '-style');
            if (!style) {
                style = document.createElement('style');
                style.id = animationName + '-style';
                document.head.appendChild(style);
            }
            const offset = gapPx / 2;
            style.textContent = `
                @keyframes ${animationName} {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(calc(-50% - ${offset}px)); }
                }
            `;

            track.style.animation = `${animationName} ${durationSec}s linear infinite`;
        } else {
            track.style.justifyContent = 'center';
        }
    }

    function setupAllCarousels() {
        initResponsiveCarousel('.carousel-track', 80, 25);
        initResponsiveCarousel('.partners-track', 40, 20);
    }

    setupAllCarousels();

    // Recalculate carousels if window width changes
    let lastWidth = window.innerWidth;
    window.addEventListener('resize', () => {
        if (window.innerWidth !== lastWidth) {
            lastWidth = window.innerWidth;
            setupAllCarousels();
        }
    });

    // ── Timeline date parsing ───────────────────────────────
    // Parses labels like "20 December 2026" or "13–15 May 2027" into local
    // dates. Done by hand because new Date("20 December 2026") is not
    // reliable across browsers (Safari returns Invalid Date for some forms).
    const MONTHS = ['january', 'february', 'march', 'april', 'may', 'june', 'july',
        'august', 'september', 'october', 'november', 'december'];

    function parseDateLabel(text) {
        const m = text.trim().match(/^(\d{1,2})(?:\s*[-–]\s*(\d{1,2}))?\s+([A-Za-z]+)\s+(\d{4})$/);
        if (!m) return null;
        const month = MONTHS.indexOf(m[3].toLowerCase());
        if (month === -1) return null;
        const year = Number(m[4]);
        const start = new Date(year, month, Number(m[1]));
        const end = new Date(year, month, Number(m[2] || m[1]));
        return { start, end, isRange: Boolean(m[2]) };
    }

    // Dynamic timeline dates (for pages that have a timeline)
    const dateElements = document.querySelectorAll('.timeline-item');
    if (dateElements.length > 0) {
        const now = new Date();
        const sevenDaysFromNow = new Date();
        sevenDaysFromNow.setDate(now.getDate() + 7);

        dateElements.forEach(item => {
            const label = item.querySelector('.date-label');
            const title = item.querySelector('.date-title');
            if (!label || !title) return;

            const parsed = parseDateLabel(label.textContent);
            if (!parsed) return;

            // A deadline stays "open" until the end of its (last) day
            const deadline = new Date(parsed.end);
            deadline.setHours(23, 59, 59, 999);

            if (deadline < now) {
                item.classList.add('item-past');
            } else if (parsed.start <= sevenDaysFromNow) {
                item.classList.add('item-upcoming');
            }
        });
    }

    // ── CALENDAR SYNC (.ics Generator) ───────────────────
    function downloadICS() {
        const events = [];
        const dateItems = document.querySelectorAll('.timeline-item');

        dateItems.forEach(item => {
            const label = item.querySelector('.date-label');
            const title = item.querySelector('.date-title');
            if (!label || !title) return;

            const parsed = parseDateLabel(label.textContent);
            if (!parsed) return;

            events.push({
                start: parsed.start,
                end: parsed.end,
                isConference: parsed.isRange,
                summary: 'BCCCE 2027: ' + title.textContent.trim(),
                description: 'Important date for the 5th International Balkans Conference on Challenges of Civil Engineering (BCCCE 2027). Details: https://bccce.epoka.edu.al/2027/'
            });
        });

        if (events.length === 0) return;

        let icsContent = [
            'BEGIN:VCALENDAR',
            'VERSION:2.0',
            'PRODID:-//EPOKA University//BCCCE 2027//EN',
            'CALSCALE:GREGORIAN',
            'METHOD:PUBLISH',
            'X-WR-CALNAME:BCCCE 2027'
        ];

        const pad = (n) => String(n).padStart(2, '0');
        // All-day events use plain local dates (YYYYMMDD), no time zone shift
        const formatDay = (date) => `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}`;
        const stamp = new Date().toISOString().replace(/[-:]/g, '').split('.')[0] + 'Z';
        // RFC 5545 text escaping
        const esc = (s) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\n/g, '\\n');

        events.forEach(event => {
            // DTEND is exclusive for all-day events: the day after the last day
            const endExclusive = new Date(event.end);
            endExclusive.setDate(endExclusive.getDate() + 1);
            const slug = event.summary.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

            icsContent.push('BEGIN:VEVENT');
            // Stable UID: re-importing updates the event instead of duplicating it
            icsContent.push(`UID:${formatDay(event.start)}-${slug}@bccce.epoka.edu.al`);
            icsContent.push(`DTSTAMP:${stamp}`);
            icsContent.push(`DTSTART;VALUE=DATE:${formatDay(event.start)}`);
            icsContent.push(`DTEND;VALUE=DATE:${formatDay(endExclusive)}`);
            icsContent.push(`SUMMARY:${esc(event.summary)}`);
            icsContent.push(`DESCRIPTION:${esc(event.description)}`);
            if (event.isConference) {
                icsContent.push(`LOCATION:${esc('EPOKA University, Tirana, Albania')}`);
            }
            icsContent.push('TRANSP:TRANSPARENT');
            icsContent.push('END:VEVENT');
        });

        icsContent.push('END:VCALENDAR');

        const icsString = icsContent.join('\r\n');
        const blob = new Blob([icsString], { type: 'text/calendar;charset=utf-8' });
        const url = URL.createObjectURL(blob);

        const link = document.createElement('a');
        link.href = url;
        link.setAttribute('download', 'BCCCE_2027_Dates.ics');
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    const syncBtn = document.getElementById('sync-calendar');
    if (syncBtn) {
        syncBtn.addEventListener('click', downloadICS);
    }

    // ── Language Switcher Logic ────────────────────────────
    function initLanguageSwitcher() {
        const rawLanguages = [
            { code: 'en', name: 'English', flag: '🇺🇸' },
            { code: 'sq', name: 'Albanian', flag: '🇦🇱' },
            { code: 'tr', name: 'Turkish', flag: '🇹🇷' },
            { code: 'it', name: 'Italian', flag: '🇮🇹' },
            { code: 'de', name: 'German', flag: '🇩🇪' },
            { code: 'fr', name: 'French', flag: '🇫🇷' },
            { code: 'es', name: 'Spanish', flag: '🇪🇸' },
            { code: 'el', name: 'Greek', flag: '🇬🇷' },
            { code: 'sr', name: 'Serbian', flag: '🇷🇸' },
            { code: 'mk', name: 'Macedonian', flag: '🇲🇰' },
            { code: 'hr', name: 'Croatian', flag: '🇭🇷' },
            { code: 'bg', name: 'Bulgarian', flag: '🇧🇬' },
            { code: 'ro', name: 'Romanian', flag: '🇷🇴' },
            { code: 'bs', name: 'Bosnian', flag: '🇧🇦' },
            { code: 'me', name: 'Montenegrin', flag: '🇲🇪' },
            { code: 'sl', name: 'Slovenian', flag: '🇸🇮' },
            { code: 'ar', name: 'Arabic', flag: '🇸🇦' },
            { code: 'ru', name: 'Russian', flag: '🇷🇺' },
            { code: 'zh-CN', name: 'Chinese', flag: '🇨🇳' },
            { code: 'ja', name: 'Japanese', flag: '🇯🇵' },
            { code: 'ko', name: 'Korean', flag: '🇰🇷' },
            { code: 'pt', name: 'Portuguese', flag: '🇵🇹' }
        ];

        // Sort: Albanian first, then Alphabetical
        const albanian = rawLanguages.find(l => l.code === 'sq');
        const others = rawLanguages.filter(l => l.code !== 'sq').sort((a, b) => a.name.localeCompare(b.name));
        const languages = [albanian, ...others];

        const switchers = document.querySelectorAll('.lang-switcher');
        if (switchers.length === 0) return;

        switchers.forEach(switcher => {
            const langBtn = switcher.querySelector('.lang-btn');
            const langDropdown = switcher.querySelector('.lang-dropdown');
            const langSearch = switcher.querySelector('.lang-search');
            const langList = switcher.querySelector('.lang-list');

            if (!langBtn || !langDropdown || !langList) return;

            // Function to render list
            function renderLanguages(filter = '') {
                langList.innerHTML = '';
                const filtered = languages.filter(l =>
                    l.name.toLowerCase().includes(filter.toLowerCase())
                );

                filtered.forEach(lang => {
                    const item = document.createElement('div');
                    item.className = 'lang-item';
                    const currentLang = document.cookie.split('; ').find(row => row.startsWith('googtrans='))?.split('=')[1] || '/en/en';
                    if (currentLang.endsWith('/' + lang.code) || (lang.code === 'en' && currentLang === '/en/en')) {
                        item.classList.add('active');
                    }

                    item.innerHTML = `<span>${lang.flag} ${lang.name}</span>`;
                    item.onclick = () => {
                        const cookieDomain = window.location.hostname;
                        document.cookie = `googtrans=/en/${lang.code}; path=/; domain=${cookieDomain}`;
                        document.cookie = `googtrans=/en/${lang.code}; path=/;`; // Fallback
                        location.reload();
                    };
                    langList.appendChild(item);
                });
            }

            // Initial render
            renderLanguages();

            // Toggle dropdown
            langBtn.onclick = (e) => {
                e.stopPropagation();
                // Close all other switchers first
                switchers.forEach(s => {
                    if (s !== switcher) s.querySelector('.lang-dropdown').classList.remove('active');
                });

                langDropdown.classList.toggle('active');
                if (langDropdown.classList.contains('active')) {
                    langSearch.focus();
                }
            };

            // Search filtering
            langSearch.oninput = (e) => {
                renderLanguages(e.target.value);
            };

            langDropdown.onclick = (e) => e.stopPropagation();
        });

        // Close on click outside
        document.addEventListener('click', () => {
            switchers.forEach(s => s.querySelector('.lang-dropdown').classList.remove('active'));
        });
    }

    // ── Global Search Overlay Logic ─────────────────────────
    function initGlobalSearch() {
        const searchTrigger = document.getElementById('search-trigger');
        const searchOverlay = document.getElementById('search-overlay');
        const searchInput = document.getElementById('site-search-input');
        const searchClose = document.getElementById('search-close');
        const searchResults = document.getElementById('site-search-results');
        const suggestLinks = document.querySelectorAll('.suggest-link');

        if (!searchTrigger || !searchOverlay || !searchInput) return;

        const siteIndex = [
            { title: 'Home', path: `${BASE}/`, tags: 'index welcome website conference' },
            { title: 'Topics & Tracks', path: `${BASE}/topics/`, tags: 'areas themes subjects technical' },
            { title: 'Hosts & Partners', path: `${BASE}/partners/`, tags: 'institutions epoka academy sciences albania akademia shkencave iziis construction institute polytechnic bari poliba collaboration' },
            { title: 'Keynote Speakers', path: `${BASE}/speakers/`, tags: 'guests plenary experts' },
            { title: 'Conference Committee', path: `${BASE}/committee/`, tags: 'organising scientific members people' },
            { title: 'Contact Information', path: `${BASE}/contact/`, tags: 'email address location map secretariat phone academy sciences' },
            { title: 'Call for Papers', path: `${BASE}/call/`, tags: 'submission authors guide manuscript publishing' },
            { title: 'Registration & Fees', path: `${BASE}/register/`, tags: 'signup payment attendance categories' },
            { title: 'Paper Templates', path: `${BASE}/downloads/`, tags: 'downloads template word docx latex tex format manuscript' },
            { title: 'Conference Venue', path: `${BASE}/venue/`, tags: 'location place campus tirana travel accommodation' },
            { title: 'Sponsorship Packages', path: `${BASE}/sponsors/`, tags: 'tiers partnership support platinum gold maccaferri' }
        ];

        function toggleSearch(show) {
            searchOverlay.classList.toggle('active', show);
            document.body.style.overflow = show ? 'hidden' : '';
            if (show) {
                setTimeout(() => searchInput.focus(), 100);
                renderResults('');
            }
        }

        function renderResults(query) {
            searchResults.innerHTML = '';
            const normalizedQuery = query.toLowerCase().trim();
            
            if (normalizedQuery.length === 0) {
                const recentHeader = document.createElement('div');
                recentHeader.className = 'search-section-header';
                recentHeader.textContent = 'Quick Access';
                searchResults.appendChild(recentHeader);
            }

            const filtered = siteIndex.filter(item => 
                item.title.toLowerCase().includes(normalizedQuery) || 
                item.tags.toLowerCase().includes(normalizedQuery)
            );

            if (filtered.length === 0) {
                const empty = document.createElement('div');
                empty.className = 'search-no-results';
                empty.textContent = `No pages found matching "${query}"`;
                searchResults.appendChild(empty);
                return;
            }

            filtered.forEach(item => {
                // Real links: keyboard-focusable, middle-click / open-in-new-tab work
                const link = document.createElement('a');
                link.className = 'search-result-item';
                link.href = item.path;
                // Show a clean path ("/topics") instead of the relative "../topics/"
                const displayPath = item.path.replace(/^\.{1,2}/, '').replace(/\/$/, '') || '/';
                link.innerHTML = `
                    <div class="result-icon"><i class="fa-solid fa-file-lines"></i></div>
                    <div class="result-info">
                        <div class="result-title"></div>
                        <div class="result-path"></div>
                    </div>
                `;
                link.querySelector('.result-title').textContent = item.title;
                link.querySelector('.result-path').textContent = displayPath;
                searchResults.appendChild(link);
            });
        }

        searchTrigger.onclick = () => toggleSearch(true);
        searchClose.onclick = () => toggleSearch(false);

        document.addEventListener('keydown', (e) => {
            const isOpen = searchOverlay.classList.contains('active');
            // Close on Esc
            if (e.key === 'Escape' && isOpen) {
                toggleSearch(false);
                return;
            }
            // Open with Ctrl/Cmd+K, or "/" when not typing in a field
            const typing = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '');
            if (!isOpen && ((e.key === 'k' && (e.ctrlKey || e.metaKey)) || (e.key === '/' && !typing))) {
                e.preventDefault();
                toggleSearch(true);
            }
        });

        // Enter opens the first result
        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                const first = searchResults.querySelector('a.search-result-item');
                if (first) window.location.href = first.href;
            }
        });

        // Close on background click
        searchOverlay.onclick = (e) => {
            if (e.target === searchOverlay) toggleSearch(false);
        };

        searchInput.oninput = (e) => renderResults(e.target.value);

        suggestLinks.forEach(link => {
            link.onclick = () => {
                const text = link.textContent;
                searchInput.value = text;
                renderResults(text);
                searchInput.focus();
            };
        });
    }

    // Run after potential header injection
    setTimeout(() => {
        initLanguageSwitcher();
        initGlobalSearch();
    }, 100);

    // ── Google Translate Initialization ─────────────────────
    window.googleTranslateElementInit = function () {
        new google.translate.TranslateElement({
            pageLanguage: 'en',
            layout: google.translate.TranslateElement.InlineLayout.SIMPLE,
            autoDisplay: false
        }, 'google_translate_element');
    };

    const gtScript = document.createElement('script');
    gtScript.type = 'text/javascript';
    gtScript.src = 'https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit';
    document.body.appendChild(gtScript);

})();
