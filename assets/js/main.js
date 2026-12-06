/* ============================================================
   Portfolio interactions. Loaded with `defer`, so the DOM is
   parsed before this runs. The page is fully readable without it.
   Each feature lives in its own init function, called in order
   at the bottom of the file.
   ============================================================ */
(() => {
    'use strict';

    const NAV_OFFSET = 110;
    const NAV_SCROLLED_AT = 40;
    const BACK_TO_TOP_AT = 380;
    const MOBILE_BREAKPOINT = 900;

    const TYPE_MS = 65;
    const DELETE_MS = 30;
    const HOLD_MS = 2200;
    const COUNT_MS = 1200;

    const root = document.documentElement;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hasIntersectionObserver = 'IntersectionObserver' in window;

    /* ---------- Scroll-driven UI: progress bar, navbar, back-to-top, active link ---------- */
    function initScrollUi() {
        const progressBar = document.getElementById('scrollProgress');
        const navbar = document.getElementById('navbar');
        const backToTop = document.getElementById('backToTop');
        const navLinks = document.querySelectorAll('.nav-link');
        const sections = Array.from(document.querySelectorAll('main section[id]'));

        const setActiveLink = (sectionId) => {
            navLinks.forEach((link) => {
                const isCurrent = link.getAttribute('href') === `#${sectionId}`;
                link.classList.toggle('active', isCurrent);
                if (isCurrent) link.setAttribute('aria-current', 'location');
                else link.removeAttribute('aria-current');
            });
        };

        const findCurrentSection = (scrollY, isAtBottom) => {
            if (isAtBottom) return sections[sections.length - 1];
            const marker = scrollY + NAV_OFFSET;
            return sections.find((sec) => marker >= sec.offsetTop && marker < sec.offsetTop + sec.offsetHeight);
        };

        const updateOnScroll = () => {
            const scrollY = window.scrollY;
            const scrollable = root.scrollHeight - window.innerHeight;
            const progress = scrollable > 0 ? Math.min(scrollY / scrollable, 1) : 0;

            if (progressBar) progressBar.style.transform = `scaleX(${progress})`;
            if (navbar) navbar.classList.toggle('scrolled', scrollY > NAV_SCROLLED_AT);
            if (backToTop) backToTop.classList.toggle('visible', scrollY > BACK_TO_TOP_AT);

            const current = findCurrentSection(scrollY, scrollable > 0 && scrollY >= scrollable - 2);
            if (current) setActiveLink(current.id);
        };

        // One rAF-throttled handler for both scroll and resize
        let isTicking = false;
        const requestScrollUpdate = () => {
            if (isTicking) return;
            isTicking = true;
            window.requestAnimationFrame(() => {
                updateOnScroll();
                isTicking = false;
            });
        };

        window.addEventListener('scroll', requestScrollUpdate, { passive: true });
        window.addEventListener('resize', requestScrollUpdate, { passive: true });
        updateOnScroll();

        if (backToTop) {
            backToTop.addEventListener('click', () => {
                window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
            });
        }
    }

    /* ---------- Mobile menu: open/close, focus trap, Escape ---------- */
    function trapFocusWithin(container, event) {
        const focusable = container.querySelectorAll('a[href], button:not([disabled])');
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last.focus();
        } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first.focus();
        }
    }

    function initMobileMenu() {
        const hamburger = document.getElementById('hamburger');
        const mobileMenu = document.getElementById('mobileMenu');
        const overlay = document.getElementById('mobileOverlay');
        const closeBtn = document.getElementById('closeBtn');
        if (!hamburger || !mobileMenu || !overlay || !closeBtn) return;

        const isMenuOpen = () => mobileMenu.classList.contains('active');

        const setMenuOpen = (isOpen) => {
            hamburger.classList.toggle('open', isOpen);
            mobileMenu.classList.toggle('active', isOpen);
            overlay.classList.toggle('active', isOpen);
            hamburger.setAttribute('aria-expanded', String(isOpen));
            hamburger.setAttribute('aria-label', isOpen ? 'Close navigation menu' : 'Open navigation menu');
            mobileMenu.setAttribute('aria-hidden', String(!isOpen));
            mobileMenu.inert = !isOpen;
            document.body.classList.toggle('menu-open', isOpen);
        };

        const closeMenu = ({ restoreFocus = true } = {}) => {
            if (!isMenuOpen()) return;
            setMenuOpen(false);
            if (restoreFocus) hamburger.focus();
        };

        hamburger.addEventListener('click', () => {
            setMenuOpen(true);
            closeBtn.focus();
        });
        closeBtn.addEventListener('click', () => closeMenu());
        overlay.addEventListener('click', () => closeMenu());
        mobileMenu.querySelectorAll('.mobile-link').forEach((link) => {
            link.addEventListener('click', () => closeMenu({ restoreFocus: false }));
        });
        document.addEventListener('keydown', (event) => {
            if (!isMenuOpen()) return;
            if (event.key === 'Escape') closeMenu();
            if (event.key === 'Tab') trapFocusWithin(mobileMenu, event);
        });
        window.matchMedia(`(min-width: ${MOBILE_BREAKPOINT + 1}px)`).addEventListener('change', (event) => {
            if (event.matches) closeMenu({ restoreFocus: false });
        });
    }

    /* ---------- Scroll reveal ---------- */
    function initReveal() {
        const revealEls = document.querySelectorAll('.reveal');

        if (prefersReducedMotion || !hasIntersectionObserver) {
            revealEls.forEach((el) => el.classList.add('visible'));
            return;
        }

        const revealObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                const delay = Number.parseInt(entry.target.dataset.delay || '0', 10);
                window.setTimeout(() => entry.target.classList.add('visible'), delay);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });

        revealEls.forEach((el) => revealObserver.observe(el));
    }

    /* ---------- Hero: typed stack line (decorative, hidden from screen readers) ---------- */
    function initTypedLine() {
        const typed = document.getElementById('typed');
        if (!typed || prefersReducedMotion) return;

        const phrases = (typed.dataset.phrases || '').split('|').filter(Boolean);
        if (phrases.length < 2) return;

        // Start fully typed on the first phrase, then delete it
        let phraseIndex = 0;
        let charCount = phrases[0].length;
        let isDeleting = true;

        const tick = () => {
            const phrase = phrases[phraseIndex];
            charCount += isDeleting ? -1 : 1;
            typed.textContent = phrase.slice(0, charCount);

            let delay = isDeleting ? DELETE_MS : TYPE_MS;
            if (isDeleting && charCount === 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
            } else if (!isDeleting && charCount === phrase.length) {
                isDeleting = true;
                delay = HOLD_MS;
            }
            window.setTimeout(tick, delay);
        };
        window.setTimeout(tick, HOLD_MS);
    }

    /* ---------- About: count-up stats ---------- */
    function animateCounter(el) {
        const target = Number.parseFloat(el.dataset.target);
        const decimals = Number.parseInt(el.dataset.decimals || '0', 10);
        if (Number.isNaN(target)) return;
        const start = performance.now();

        const step = (now) => {
            const t = Math.min((now - start) / COUNT_MS, 1);
            const eased = 1 - Math.pow(1 - t, 3);
            el.textContent = (target * eased).toFixed(decimals);
            if (t < 1) window.requestAnimationFrame(step);
        };
        window.requestAnimationFrame(step);
    }

    function initCounters() {
        // Without animation the static values in the HTML are already correct
        if (prefersReducedMotion || !hasIntersectionObserver) return;

        const counterObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach((entry) => {
                if (!entry.isIntersecting) return;
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            });
        }, { threshold: 0.6 });
        document.querySelectorAll('.counter[data-target]').forEach((el) => counterObserver.observe(el));
    }

    /* ---------- Cards: spotlight follows the cursor ---------- */
    function initCardSpotlight() {
        if (!window.matchMedia('(hover: hover) and (pointer: fine)').matches) return;

        document.querySelectorAll('.exp-card, .proj-card').forEach((card) => {
            card.addEventListener('pointermove', (event) => {
                const rect = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${event.clientX - rect.left}px`);
                card.style.setProperty('--my', `${event.clientY - rect.top}px`);
            }, { passive: true });
        });
    }

    /* ---------- Demo clips: play while on screen, with a pause control ----------
       Never autoplays under reduced motion; the button still lets people start it. */
    function initDemoVideos() {
        document.querySelectorAll('.demo-video').forEach((video) => {
            const toggle = video.parentElement.querySelector('.media-toggle');
            let pausedByUser = prefersReducedMotion;

            const syncLabel = () => {
                if (toggle) toggle.textContent = video.paused ? 'Play clip' : 'Pause clip';
            };
            const tryPlay = () => {
                video.play().catch(() => syncLabel());
            };

            video.addEventListener('play', syncLabel);
            video.addEventListener('pause', syncLabel);

            if (toggle) {
                // Native controls are the no-JS fallback; the custom button replaces them
                video.controls = false;
                toggle.hidden = false;
                syncLabel();
                toggle.addEventListener('click', () => {
                    pausedByUser = !video.paused;
                    if (pausedByUser) video.pause();
                    else tryPlay();
                });
            }

            if (!hasIntersectionObserver) {
                if (!pausedByUser) tryPlay();
                return;
            }
            new IntersectionObserver((entries) => {
                entries.forEach((entry) => {
                    // Under reduced motion only the button starts the clip; it never resumes by itself
                    if (entry.isIntersecting && !pausedByUser && !prefersReducedMotion) tryPlay();
                    else if (!entry.isIntersecting) video.pause();
                });
            }, { threshold: 0.4 }).observe(video);
        });
    }

    /* ---------- Footer year ---------- */
    function initFooterYear() {
        const year = document.getElementById('year');
        if (year) year.textContent = String(new Date().getFullYear());
    }

    // Reveal styles only apply once this flag is set (see .js .reveal in assets/css/components.css)
    root.classList.add('js');

    initScrollUi();
    initMobileMenu();
    initReveal();
    initTypedLine();
    initCounters();
    initCardSpotlight();
    initDemoVideos();
    initFooterYear();
})();
