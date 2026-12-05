/*!
 * Macau Fablab — AI Home Service Robot Research Group
 * Shared macOS UI Chrome, Bilingual (EN / 繁體中文) Switcher, Filters & Quick Look Lightbox
 */
(function () {
    'use strict';

    const UI_STRINGS = {
        en: {
            brandTitle: 'Macau Fablab · AI Robotics',
            brandSub: 'Pui Ching Middle School Macau · Home Service Robot Research Group',
            navHome: 'Home',
            navTeams: 'Teams',
            navAchievements: 'Achievements',
            navVideos: 'Videos',
            navRnD: 'R&D',
            navTdp: 'TDP & Poster ↗',
            navContact: 'Contact',
            teamsHeaderOpl: 'RoboCup@Home & Recent',
            teamsHeaderHistory: '@Home Edu / Playground / Bridge',
            themeToLight: 'Switch to Light Mode',
            themeToDark: 'Switch to Dark Mode',
            menuToggle: 'Toggle navigation menu',
            footerCopy: '© 2019–2026 Macau Fablab — AI Home Service Robot Research Group · Pui Ching Middle School Macau',
            qlClose: 'Close Quick Look (Esc)',
            qlPrev: 'Previous photo',
            qlNext: 'Next photo'
        },
        zh: {
            brandTitle: '澳門創客空間 · 人工智能機械人',
            brandSub: '澳門培正中學 · 家居服務機械人研究組',
            navHome: '首頁',
            navTeams: '歷屆隊伍',
            navAchievements: '參賽成就',
            navVideos: '競賽影片',
            navRnD: '研發實踐',
            navTdp: '論文及海報 ↗',
            navContact: '聯絡我們',
            teamsHeaderOpl: 'RoboCup@Home 及近期隊伍',
            teamsHeaderHistory: '@Home 教育組 / Playground / Bridge',
            themeToLight: '切換至淺色模式',
            themeToDark: '切換至深色模式',
            menuToggle: '展開或收起導航選單',
            footerCopy: '© 2019–2026 澳門創客空間 — 人工智能家居服務機械人研究組 · 澳門培正中學',
            qlClose: '關閉快速查看 (Esc)',
            qlPrev: '上一張相片',
            qlNext: '下一張相片'
        }
    };

    const TEAMS_OPL = [
        { year: '2026', name: 'FAMBOT', anchor: 'g2026' },
        { year: '2026', name: 'GeoForce / Power Cube', anchor: 'j2026' },
        { year: '2025', name: 'FAMBOT', anchor: 'g2025' },
        { year: '2025', name: 'Japan Open Teams', anchor: 'j2025' }
    ];

    const TEAMS_HISTORY = [
        { year: '2024', name: 'FAMBOT & Nexus', anchor: 'g2024' },
        { year: '2023', name: 'Try Forever & FAMBOT', anchor: 'g2023' },
        { year: '2023', name: 'MechaTech', anchor: 'j2023' },
        { year: '2022', name: 'Try Forever / FAMBOT / FaithBot', anchor: 'g2022' },
        { year: '2021', name: 'Essence of the Grey Region', anchor: 'g2021' },
        { year: '2021', name: 'Try Forever & PC FBot', anchor: 'g2021' },
        { year: '2020', name: 'The Grey Area', anchor: 'g2020' },
        { year: '2019', name: 'The Journey of Deep Thinking', anchor: 'g2019' }
    ];

    const SUN_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"></circle><path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41"></path></svg>';
    const MOON_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path></svg>';
    const MENU_SVG = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="4" y1="7" x2="20" y2="7"></line><line x1="4" y1="12" x2="20" y2="12"></line><line x1="4" y1="17" x2="20" y2="17"></line></svg>';

    function getBasePaths() {
        const page = document.body.getAttribute('data-page') || 'home';
        const isRoot = page === 'home';
        return {
            page,
            rootPrefix: isRoot ? './' : '../',
            pagesPrefix: isRoot ? './pages/' : './'
        };
    }

    function getSavedLang() {
        const stored = localStorage.getItem('site_lang');
        if (stored === 'en' || stored === 'zh') return stored;
        return 'en';
    }

    function renderHeader() {
        const mount = document.getElementById('site-header');
        if (!mount) return;

        const { page, rootPrefix, pagesPrefix } = getBasePaths();
        const achievementsHref = pagesPrefix + 'Participation_and_Achievements.html';

        const buildTeamItems = (items) => items.map(item =>
            `<li><a class="dropdown-item" href="${achievementsHref}#${item.anchor}"><span>${item.name}</span><span class="team-year">${item.year}</span></a></li>`
        ).join('');

        mount.className = 'mac-topbar-wrap';
        mount.innerHTML = `
            <nav class="mac-navbar" aria-label="Primary Navigation">
                <a href="${rootPrefix}index.html" class="mac-brand">
                    <img src="${rootPrefix}assets/brand/favicon.svg" alt="" class="mac-brand-icon" width="34" height="34">
                    <span class="mac-brand-text">
                        <span class="mac-brand-title" data-ui="brandTitle">Macau Fablab · AI Robotics</span>
                        <span class="mac-brand-sub" data-ui="brandSub">Pui Ching Middle School Macau · Home Service Robot Research Group</span>
                    </span>
                </a>

                <div class="mac-nav-collapse" id="macNavCollapse">
                    <ul class="mac-nav-links">
                        <li class="mac-nav-item">
                            <a class="mac-nav-link ${page === 'home' ? 'active' : ''}" ${page === 'home' ? 'aria-current="page"' : ''} href="${rootPrefix}index.html" data-ui="navHome">Home</a>
                        </li>
                        <li class="mac-nav-item dropdown">
                            <a class="mac-nav-link dropdown-toggle" href="#" role="button" data-bs-toggle="dropdown" aria-expanded="false" data-ui="navTeams">Teams</a>
                            <ul class="dropdown-menu">
                                <li><h6 class="dropdown-header" data-ui="teamsHeaderOpl">RoboCup@Home &amp; Recent</h6></li>
                                ${buildTeamItems(TEAMS_OPL)}
                                <li><hr class="dropdown-divider"></li>
                                <li><h6 class="dropdown-header" data-ui="teamsHeaderHistory">@Home Edu / Playground / Bridge</h6></li>
                                ${buildTeamItems(TEAMS_HISTORY)}
                            </ul>
                        </li>
                        <li class="mac-nav-item">
                            <a class="mac-nav-link ${page === 'achievements' ? 'active' : ''}" ${page === 'achievements' ? 'aria-current="page"' : ''} href="${achievementsHref}" data-ui="navAchievements">Achievements</a>
                        </li>
                        <li class="mac-nav-item">
                            <a class="mac-nav-link ${page === 'videos' ? 'active' : ''}" ${page === 'videos' ? 'aria-current="page"' : ''} href="${pagesPrefix}competition_video.html" data-ui="navVideos">Videos</a>
                        </li>
                        <li class="mac-nav-item">
                            <a class="mac-nav-link ${page === 'rnd' ? 'active' : ''}" ${page === 'rnd' ? 'aria-current="page"' : ''} href="${pagesPrefix}research_n_development.html" data-ui="navRnD">R&amp;D</a>
                        </li>
                        <li class="mac-nav-item">
                            <a class="mac-nav-link" href="https://drive.google.com/drive/folders/1j5GpHIUKD3MqcJroxStwMxdlLeByaXpS?usp=sharing" target="_blank" rel="noopener" data-ui="navTdp">TDP &amp; Poster ↗</a>
                        </li>
                        <li class="mac-nav-item">
                            <a class="mac-nav-link ${page === 'contact' ? 'active' : ''}" ${page === 'contact' ? 'aria-current="page"' : ''} href="${pagesPrefix}contact.html" data-ui="navContact">Contact</a>
                        </li>
                    </ul>
                </div>

                <div class="mac-controls">
                    <div class="mac-segmented" role="group" aria-label="Language Switcher">
                        <button type="button" class="mac-seg-btn" data-lang-btn="en">EN</button>
                        <button type="button" class="mac-seg-btn" data-lang-btn="zh">繁</button>
                    </div>
                    <button type="button" class="mac-icon-btn" id="themeToggle" aria-label="Toggle color theme">
                        ${MOON_SVG}
                    </button>
                    <button type="button" class="mac-icon-btn mac-mobile-toggle" id="mobileMenuBtn" aria-expanded="false" aria-controls="macNavCollapse" aria-label="Toggle navigation menu">
                        ${MENU_SVG}
                    </button>
                </div>
            </nav>
        `;
    }

    function renderFooter() {
        const mount = document.getElementById('site-footer');
        if (!mount) return;
        const { rootPrefix, pagesPrefix } = getBasePaths();

        mount.className = 'mac-footer';
        mount.innerHTML = `
            <div data-ui="footerCopy">© 2019–2026 Macau Fablab — AI Home Service Robot Research Group · Pui Ching Middle School Macau</div>
            <div class="mac-footer-links">
                <a href="${rootPrefix}index.html" data-ui="navHome">Home</a>
                <a href="${pagesPrefix}Participation_and_Achievements.html" data-ui="navAchievements">Achievements</a>
                <a href="${pagesPrefix}competition_video.html" data-ui="navVideos">Videos</a>
                <a href="https://github.com/FablabHome" target="_blank" rel="noopener">GitHub ↗</a>
                <a href="${pagesPrefix}contact.html" data-ui="navContact">Contact</a>
            </div>
        `;
    }

    function applyLanguage(lang) {
        const dict = UI_STRINGS[lang] || UI_STRINGS.en;
        document.documentElement.setAttribute('lang', lang === 'zh' ? 'zh-Hant' : 'en');

        document.querySelectorAll('[data-ui]').forEach(el => {
            const key = el.getAttribute('data-ui');
            if (dict[key]) el.textContent = dict[key];
        });

        document.querySelectorAll('[data-zh]').forEach(el => {
            if (!el.hasAttribute('data-en')) {
                el.setAttribute('data-en', el.innerHTML);
            }
            el.innerHTML = lang === 'zh' ? el.getAttribute('data-zh') : el.getAttribute('data-en');
        });

        document.querySelectorAll('[data-lang-btn]').forEach(btn => {
            const active = btn.getAttribute('data-lang-btn') === lang;
            btn.classList.toggle('active', active);
            btn.setAttribute('aria-pressed', active ? 'true' : 'false');
        });

        updateThemeButtonUI(lang);
    }

    function updateThemeButtonUI(langOverride) {
        const btn = document.getElementById('themeToggle');
        if (!btn) return;
        const lang = langOverride || getSavedLang();
        const dict = UI_STRINGS[lang] || UI_STRINGS.en;
        const isDark = document.documentElement.getAttribute('data-bs-theme') === 'dark';
        btn.innerHTML = isDark ? SUN_SVG : MOON_SVG;
        const label = isDark ? dict.themeToLight : dict.themeToDark;
        btn.setAttribute('aria-label', label);
        btn.setAttribute('title', label);
    }

    function initThemeAndNav() {
        const root = document.documentElement;
        const savedTheme = localStorage.getItem('theme');
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        root.setAttribute('data-bs-theme', savedTheme || (prefersDark ? 'dark' : 'light'));

        const themeBtn = document.getElementById('themeToggle');
        if (themeBtn) {
            themeBtn.addEventListener('click', () => {
                const next = root.getAttribute('data-bs-theme') === 'dark' ? 'light' : 'dark';
                root.setAttribute('data-bs-theme', next);
                localStorage.setItem('theme', next);
                updateThemeButtonUI();
            });
        }

        document.querySelectorAll('[data-lang-btn]').forEach(btn => {
            btn.addEventListener('click', () => {
                const nextLang = btn.getAttribute('data-lang-btn');
                localStorage.setItem('site_lang', nextLang);
                applyLanguage(nextLang);
            });
        });

        const mobileBtn = document.getElementById('mobileMenuBtn');
        const collapse = document.getElementById('macNavCollapse');
        if (mobileBtn && collapse) {
            mobileBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                const isOpen = collapse.classList.toggle('show');
                mobileBtn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
            });

            document.addEventListener('click', (e) => {
                if (collapse.classList.contains('show') && !collapse.contains(e.target) && e.target !== mobileBtn) {
                    collapse.classList.remove('show');
                    mobileBtn.setAttribute('aria-expanded', 'false');
                }
            });

            collapse.querySelectorAll('a:not(.dropdown-toggle)').forEach(link => {
                link.addEventListener('click', () => {
                    collapse.classList.remove('show');
                    mobileBtn.setAttribute('aria-expanded', 'false');
                });
            });
        }
    }

    function initFilters() {
        document.querySelectorAll('[data-filter-group]').forEach(bar => {
            const targetSelector = bar.getAttribute('data-filter-target');
            const buttons = bar.querySelectorAll('[data-filter]');
            buttons.forEach(btn => {
                btn.addEventListener('click', () => {
                    const filterVal = btn.getAttribute('data-filter');
                    buttons.forEach(b => {
                        const active = b === btn;
                        b.classList.toggle('active', active);
                        b.setAttribute('aria-pressed', active ? 'true' : 'false');
                    });
                    document.querySelectorAll(targetSelector).forEach(item => {
                        const cat = item.getAttribute('data-category') || '';
                        const match = filterVal === 'all' || cat.split(' ').includes(filterVal);
                        item.hidden = !match;
                    });
                });
            });
        });
    }

    function initQuickLook() {
        const thumbs = Array.from(document.querySelectorAll('.mac-photo-thumb'));
        if (!thumbs.length) return;

        const backdrop = document.createElement('div');
        backdrop.className = 'mac-quicklook-backdrop';
        backdrop.setAttribute('role', 'dialog');
        backdrop.setAttribute('aria-modal', 'true');
        backdrop.setAttribute('aria-label', 'Quick Look Image Preview');
        backdrop.innerHTML = `
            <div class="mac-quicklook-window">
                <div class="mac-titlebar">
                    <div class="mac-traffic-lights">
                        <button type="button" class="mac-dot red ql-close-dot" id="qlCloseBtn" aria-label="Close"></button>
                        <span class="mac-dot yellow"></span>
                        <span class="mac-dot green"></span>
                    </div>
                    <div class="mac-window-title" id="qlTitle">Quick Look</div>
                    <div class="mac-window-meta" id="qlCounter">1 / 1</div>
                </div>
                <div class="mac-quicklook-stage">
                    <button type="button" class="ql-nav-btn ql-prev" id="qlPrevBtn" aria-label="Previous">&#10094;</button>
                    <img src="" alt="" id="qlImage">
                    <button type="button" class="ql-nav-btn ql-next" id="qlNextBtn" aria-label="Next">&#10095;</button>
                </div>
            </div>
        `;
        document.body.appendChild(backdrop);

        const imgEl = document.getElementById('qlImage');
        const titleEl = document.getElementById('qlTitle');
        const counterEl = document.getElementById('qlCounter');
        const closeBtn = document.getElementById('qlCloseBtn');
        const prevBtn = document.getElementById('qlPrevBtn');
        const nextBtn = document.getElementById('qlNextBtn');

        let activeGroup = thumbs;
        let currentIndex = 0;

        function showAt(idx) {
            if (!activeGroup.length) return;
            currentIndex = (idx + activeGroup.length) % activeGroup.length;
            const thumb = activeGroup[currentIndex];
            const innerImg = thumb.querySelector('img');
            const src = thumb.getAttribute('href') && thumb.getAttribute('href') !== '#'
                ? thumb.getAttribute('href')
                : (innerImg ? innerImg.getAttribute('src') : '');
            const card = thumb.closest('.achievement-card');
            const heading = card ? card.querySelector('h3') : null;
            const caption = (innerImg && innerImg.getAttribute('alt')) || (heading ? heading.textContent : 'Photo');

            imgEl.setAttribute('src', src);
            imgEl.setAttribute('alt', caption);
            titleEl.textContent = heading ? heading.textContent : caption;
            counterEl.textContent = `${currentIndex + 1} / ${activeGroup.length}`;
            const showArrows = activeGroup.length > 1;
            prevBtn.hidden = !showArrows;
            nextBtn.hidden = !showArrows;
        }

        function openLightbox(clickedThumb) {
            const parentGrid = clickedThumb.closest('.mac-photo-grid');
            activeGroup = parentGrid
                ? Array.from(parentGrid.querySelectorAll('.mac-photo-thumb'))
                : thumbs;
            const idx = activeGroup.indexOf(clickedThumb);
            showAt(idx >= 0 ? idx : 0);
            backdrop.classList.add('open');
            document.body.style.overflow = 'hidden';
        }

        function closeLightbox() {
            backdrop.classList.remove('open');
            document.body.style.overflow = '';
        }

        thumbs.forEach(thumb => {
            thumb.addEventListener('click', (e) => {
                e.preventDefault();
                openLightbox(thumb);
            });
        });

        closeBtn.addEventListener('click', closeLightbox);
        prevBtn.addEventListener('click', (e) => { e.stopPropagation(); showAt(currentIndex - 1); });
        nextBtn.addEventListener('click', (e) => { e.stopPropagation(); showAt(currentIndex + 1); });
        backdrop.addEventListener('click', (e) => {
            if (e.target === backdrop) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (!backdrop.classList.contains('open')) return;
            if (e.key === 'Escape' || e.key === ' ') {
                e.preventDefault();
                closeLightbox();
            } else if (e.key === 'ArrowLeft') {
                showAt(currentIndex - 1);
            } else if (e.key === 'ArrowRight') {
                showAt(currentIndex + 1);
            }
        });
    }

    document.addEventListener('DOMContentLoaded', () => {
        renderHeader();
        renderFooter();
        initThemeAndNav();
        initFilters();
        initQuickLook();
        applyLanguage(getSavedLang());
    });
})();

/* Apple-style carousel */
(function () {
    document.addEventListener('DOMContentLoaded', function () {
        var track = document.getElementById('appleTrack');
        if (!track) return;
        var cards = track.querySelectorAll('.apple-card');
        var dotsWrap = document.getElementById('appleDots');
        var playBtn = document.getElementById('applePlay');
        var idx = 0, playing = true, DURATION = 5000, start = performance.now();
        cards.forEach(function (_, i) {
            var d = document.createElement('button');
            d.type = 'button'; d.className = 'apple-dot'; d.setAttribute('aria-label', 'Slide ' + (i + 1));
            d.addEventListener('click', function () { go(i); });
            dotsWrap.appendChild(d);
        });
        var dots = dotsWrap.querySelectorAll('.apple-dot');
        function perView() { return Math.max(1, Math.round(track.clientWidth / cards[0].offsetWidth)); }
        function go(i) {
            idx = Math.max(0, Math.min(i, cards.length - 1));
            track.scrollTo({ left: cards[idx].offsetLeft - track.offsetLeft, behavior: 'smooth' });
            mark(); start = performance.now();
        }
        function mark() { dots.forEach(function (d, i) { d.classList.toggle('active', i === idx); d.style.setProperty('--prog', '0%'); }); }
        track.addEventListener('scroll', function () {
            var best = 0, min = 1e9;
            cards.forEach(function (c, i) { var dist = Math.abs(c.offsetLeft - track.offsetLeft - track.scrollLeft); if (dist < min) { min = dist; best = i; } });
            if (track.scrollLeft + track.clientWidth >= track.scrollWidth - 2) best = cards.length - 1;
            if (best !== idx) { idx = best; mark(); start = performance.now(); }
        }, { passive: true });
        playBtn.addEventListener('click', function () {
            playing = !playing; playBtn.textContent = playing ? '\u275A\u275A' : '\u25B6';
            playBtn.setAttribute('aria-label', playing ? 'Pause autoplay' : 'Play autoplay'); start = performance.now();
        });
        function tick(now) {
            if (playing && !document.hidden) {
                var p = Math.min((now - start) / DURATION, 1);
                dots[idx].style.setProperty('--prog', (p * 100) + '%');
                if (p >= 1) { go(idx >= cards.length - 1 ? 0 : idx + 1); }
            }
            requestAnimationFrame(tick);
        }
        mark(); requestAnimationFrame(tick);
    });
})();