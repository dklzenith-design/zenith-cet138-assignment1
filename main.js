/* ==========================================================================
   CET138 ePortfolio — Core Application Controller
   Author: Zenith Dhakal
   Handles: Splash screen lifecycle, sticky header, scroll-spy, mobile drawer,
   Hero layer preview, copy buttons, reference filters, and contact validation.
   ========================================================================== */

(function () {
  /* ------------------------------------------------------------------------
     Toast Notification Helper
     ------------------------------------------------------------------------ */
  let toastTimer = null;

  function showToast(title, message) {
    const toast = document.getElementById('zd-toast');
    const titleEl = document.getElementById('zd-toast-title');
    const bodyEl = document.getElementById('zd-toast-body');
    if (!toast || !titleEl || !bodyEl) return;

    titleEl.textContent = title;
    bodyEl.textContent = message;
    toast.classList.add('is-shown');

    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove('is-shown');
    }, 4200);
  }

  function initToastClose() {
    const closeBtn = document.getElementById('zd-toast-close');
    const toast = document.getElementById('zd-toast');
    if (closeBtn && toast) {
      closeBtn.addEventListener('click', () => toast.classList.remove('is-shown'));
    }
  }

  /* ------------------------------------------------------------------------
     Splash Screen Controller
     ------------------------------------------------------------------------ */
  function initSplashScreen() {
    const splash = document.getElementById('splash-screen');
    const bar = document.getElementById('splash-bar');
    const status = document.getElementById('splash-status');
    const skipBtn = document.getElementById('splash-skip');
    const replayBtn = document.getElementById('replay-splash-btn');

    if (!splash) return;

    const stages = [
      { pct: 22, text: '01 / 05 · Loading Full-Stack Architecture...' },
      { pct: 46, text: '02 / 05 · Parsing Semantic HTML5 DOM...' },
      { pct: 68, text: '03 / 05 · Applying CSS3 Grid & Design Tokens...' },
      { pct: 86, text: '04 / 05 · Initializing Bootstrap 5 Breakpoints...' },
      { pct: 100, text: '05 / 05 · Hydrating ES6+ Interactive Labs...' }
    ];

    let activeTimers = [];

    function clearSplashTimers() {
      activeTimers.forEach((id) => clearTimeout(id));
      activeTimers = [];
    }

    function hideSplash() {
      clearSplashTimers();
      splash.classList.add('is-hidden');
      document.body.classList.remove('splash-active');
    }

    function playSplash() {
      clearSplashTimers();
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (reducedMotion) {
        hideSplash();
        return;
      }

      document.body.classList.add('splash-active');
      splash.classList.remove('is-hidden');
      if (bar) bar.style.width = '8%';

      stages.forEach((stage, idx) => {
        const t = setTimeout(() => {
          if (bar) bar.style.width = `${stage.pct}%`;
          if (status) status.textContent = stage.text;
        }, idx * 280);
        activeTimers.push(t);
      });

      activeTimers.push(setTimeout(hideSplash, 1650));
    }

    if (skipBtn) skipBtn.addEventListener('click', hideSplash);
    if (replayBtn) {
      replayBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        playSplash();
      });
    }

    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape' && !splash.classList.contains('is-hidden')) {
        hideSplash();
      }
    });

    playSplash();
  }

  /* ------------------------------------------------------------------------
     Sticky Header, Progress Bar & Mobile Navigation Drawer
     ------------------------------------------------------------------------ */
  function initNavigation() {
    const header = document.getElementById('site-header');
    const progress = document.getElementById('scroll-progress');
    const toggle = document.getElementById('nav-toggle');
    const drawer = document.getElementById('mobile-nav');
    const navLinks = document.querySelectorAll('.zd-nav-link, .zd-mobile-drawer__link');

    function closeDrawer() {
      if (!drawer || !toggle) return;
      drawer.classList.remove('is-open');
      drawer.hidden = true;
      toggle.setAttribute('aria-expanded', 'false');
    }

    if (toggle && drawer) {
      toggle.addEventListener('click', () => {
        const isOpen = drawer.classList.toggle('is-open');
        drawer.hidden = !isOpen;
        toggle.setAttribute('aria-expanded', String(isOpen));
      });

      drawer.querySelectorAll('a').forEach((link) => {
        link.addEventListener('click', closeDrawer);
      });

      document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
          closeDrawer();
          toggle.focus();
        }
      });
    }

    function updateScrollEffects() {
      const scrollY = window.scrollY;
      if (header) header.classList.toggle('is-scrolled', scrollY > 18);

      if (progress) {
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const pct = docHeight > 0 ? Math.min(100, (scrollY / docHeight) * 100) : 0;
        progress.style.width = `${pct}%`;
      }
    }

    window.addEventListener('scroll', updateScrollEffects, { passive: true });
    updateScrollEffects();

    // Scroll-spy for section highlights
    const sectionIds = ['home', 'about', 'fullstack', 'html', 'css', 'bootstrap', 'javascript', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

    if ('IntersectionObserver' in window && sections.length) {
      const spyObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const activeHref = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle('is-active', link.getAttribute('href') === activeHref);
            });
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
      );

      sections.forEach((sec) => spyObserver.observe(sec));
    }
  }

  /* ------------------------------------------------------------------------
     Hero Interactive Layer Preview
     ------------------------------------------------------------------------ */
  function initHeroLayerExplorer() {
    const layerBtns = document.querySelectorAll('#hero-layer-list .zd-stack-layer');
    const preview = document.getElementById('hero-layer-preview');
    const layersData = window.PortfolioData.heroLayers;

    if (!layerBtns.length || !preview) return;

    function selectLayer(key) {
      const item = layersData[key];
      if (!item) return;

      layerBtns.forEach((btn) => {
        const active = btn.dataset.layer === key;
        btn.classList.toggle('is-active', active);
        btn.setAttribute('aria-selected', String(active));
      });

      const titleEl = document.createElement('div');
      titleEl.className = 'zd-stack-preview__title';
      titleEl.textContent = item.title;

      const codeEl = document.createElement('code');
      codeEl.textContent = item.code;

      preview.replaceChildren(titleEl, codeEl);
    }

    layerBtns.forEach((btn) => {
      btn.addEventListener('click', () => selectLayer(btn.dataset.layer));
    });
  }

  /* ------------------------------------------------------------------------
     Scroll Reveal Animation
     ------------------------------------------------------------------------ */
  function initScrollReveal() {
    const targets = document.querySelectorAll('.zd-reveal');
    if (!targets.length) return;

    if (!('IntersectionObserver' in window)) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries, obs) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            obs.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -30px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
  }

  /* ------------------------------------------------------------------------
     Copy Code Snippet Buttons
     ------------------------------------------------------------------------ */
  function initCopyButtons() {
    document.querySelectorAll('.zd-copy-btn[data-copy-target]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const target = document.getElementById(btn.dataset.copyTarget);
        if (!target) return;
        const text = target.dataset.rawCode || target.textContent;

        try {
          if (navigator.clipboard && navigator.clipboard.writeText) {
            await navigator.clipboard.writeText(text);
          } else {
            const ta = document.createElement('textarea');
            ta.value = text;
            ta.style.position = 'fixed';
            ta.style.opacity = '0';
            document.body.appendChild(ta);
            ta.select();
            document.execCommand('copy');
            document.body.removeChild(ta);
          }
          btn.textContent = 'Copied!';
          btn.classList.add('is-copied');
          setTimeout(() => {
            btn.textContent = 'Copy';
            btn.classList.remove('is-copied');
          }, 1800);
        } catch (_) {
          showToast('Copy Unavailable', 'Please select and copy the code snippet manually.');
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     Academic References Category Filter
     ------------------------------------------------------------------------ */
  function initReferenceFilter() {
    const filterBtns = document.querySelectorAll('[data-ref-filter]');
    const refItems = document.querySelectorAll('.zd-ref-item[data-ref-cat]');
    if (!filterBtns.length) return;

    filterBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const filter = btn.dataset.refFilter;
        filterBtns.forEach((b) => b.classList.toggle('is-active', b === btn));
        refItems.forEach((item) => {
          const match = filter === 'all' || item.dataset.refCat === filter;
          item.classList.toggle('is-hidden', !match);
        });
      });
    });
  }

  /* ------------------------------------------------------------------------
     Contact Form Validation (Client-Side JS Demonstration)
     ------------------------------------------------------------------------ */
  function initContactForm() {
    const form = document.getElementById('contact-form');
    const feedback = document.getElementById('contact-feedback');
    if (!form) return;

    const fields = {
      name: {
        input: document.getElementById('contact-name'),
        err: document.getElementById('err-name'),
        validate: (v) => (v.trim().length >= 2 ? '' : 'Please enter your name (at least 2 characters).')
      },
      email: {
        input: document.getElementById('contact-email'),
        err: document.getElementById('err-email'),
        validate: (v) =>
          /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()) ? '' : 'Please enter a valid email address.'
      },
      topic: {
        input: document.getElementById('contact-topic'),
        err: document.getElementById('err-topic'),
        validate: (v) => (v.trim() !== '' ? '' : 'Please select a subject area.')
      },
      message: {
        input: document.getElementById('contact-message'),
        err: document.getElementById('err-message'),
        validate: (v) =>
          v.trim().length >= 12 ? '' : 'Please provide a message of at least 12 characters.'
      }
    };

    function validateField(key) {
      const f = fields[key];
      const msg = f.validate(f.input.value);
      f.err.textContent = msg;
      f.input.classList.toggle('is-invalid', Boolean(msg));
      return !msg;
    }

    Object.keys(fields).forEach((key) => {
      fields[key].input.addEventListener('input', () => validateField(key));
      fields[key].input.addEventListener('blur', () => validateField(key));
    });

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const allValid = Object.keys(fields).map(validateField).every(Boolean);
      if (!allValid) {
        feedback.classList.remove('is-visible');
        return;
      }

      const senderName = fields.name.input.value.trim();
      const topic = fields.topic.input.value;

      feedback.textContent =
        `Validation passed! Thank you, ${senderName}. Your message regarding "${topic}" was validated locally on the client side (static demonstration mode; no external email server connected).`;
      feedback.classList.add('is-visible');

      showToast('Contact Form Validated', `Preview recorded locally for ${senderName}.`);
      form.reset();
    });

    form.addEventListener('reset', () => {
      Object.keys(fields).forEach((key) => {
        fields[key].err.textContent = '';
        fields[key].input.classList.remove('is-invalid');
      });
      feedback.classList.remove('is-visible');
    });
  }

  window.PortfolioApp = {
    showToast
  };

  document.addEventListener('DOMContentLoaded', () => {
    initToastClose();
    initSplashScreen();
    initNavigation();
    initHeroLayerExplorer();
    initScrollReveal();
    if (window.PortfolioHighlighter) window.PortfolioHighlighter.init();
    if (window.PortfolioDemos) window.PortfolioDemos.init();
    initCopyButtons();
    initReferenceFilter();
    initContactForm();
  });
})();
