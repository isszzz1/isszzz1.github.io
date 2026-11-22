/* ==========================================================================
   PORTFOLIO APP — vanilla JavaScript, no build step required.
   Content lives in data.js. This file handles rendering + interactions.
   ========================================================================== */
(() => {
  'use strict';

  const DATA = window.PORTFOLIO_DATA || {};
  const PROFILE = DATA.profile || {};
  const HERO = DATA.hero || {};
  const ABOUT = DATA.about || {};
  const SKILLS = DATA.skills || {};
  const JOURNEY = DATA.journey || {};
  const PROCESS = DATA.process || {};
  const MANIFESTO = DATA.manifesto || {};
  const CONTACT = DATA.contact || {};

  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const arr = (value) => (Array.isArray(value) ? value : []);
  const pad = (value, length = 2) => String(value).padStart(length, '0');
  const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

  const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  const hoverQuery = window.matchMedia('(hover: hover) and (pointer: fine)');
  const prefersReduced = () => motionQuery.matches;

  const STORAGE = {
    customProjects: 'portfolio.vault.projects.v1',
    theme: 'portfolio.theme',
    preloader: 'portfolio.preloader.seen'
  };
  const PROJECT_THEMES = ['lime', 'violet', 'coral', 'sky', 'amber', 'rose'];
  const BUILT_IN_COVERS = ['planner', 'orbit', 'algo', 'library', 'campus'];
  const CATEGORY_ORDER = ['Web', 'Python', 'Java', 'C / C++', 'Other'];
  const CURRENT_YEAR = new Date().getFullYear();

  const storage = {
    get(key, fallback = null) {
      try {
        const value = localStorage.getItem(key);
        return value === null ? fallback : value;
      } catch (error) {
        return fallback;
      }
    },
    set(key, value) {
      try {
        localStorage.setItem(key, value);
        return true;
      } catch (error) {
        return false;
      }
    }
  };

  const escapeHTML = (value = '') => String(value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[char]));

  const icon = (name, className = '') =>
    `<svg class="icon${className ? ' ' + className : ''}" aria-hidden="true"><use href="#icon-${name}"></use></svg>`;

  const splitLines = (value) => {
    const list = Array.isArray(value) ? value : String(value || '').split(/\r?\n/);
    return list.map((line) => String(line).trim()).filter(Boolean);
  };

  const splitTags = (value) => {
    const list = Array.isArray(value) ? value : String(value || '').split(',');
    const seen = new Set();
    const result = [];
    list.forEach((raw) => {
      const tag = String(raw).replace(/\s+/g, ' ').trim().slice(0, 24);
      const key = tag.toLowerCase();
      if (tag && !seen.has(key)) {
        seen.add(key);
        result.push(tag);
      }
    });
    return result;
  };

  const safeUrl = (value) => {
    const raw = String(value || '').trim();
    if (!raw) return '';
    try {
      const url = new URL(raw);
      if (url.protocol === 'http:' || url.protocol === 'https:') return url.href;
    } catch (error) { /* not a valid absolute URL */ }
    return '';
  };

  /* ==========================================================================
     SCROLL BUS — a single scroll/resize listener feeds every scroll effect.
     ========================================================================== */
  const scrollBus = { subs: [], ticking: false, lastY: 0, velocity: 0, started: false };

  function onScrollFrame(fn) {
    if (typeof fn === 'function') scrollBus.subs.push(fn);
  }

  function requestScrollTick() {
    if (scrollBus.ticking) return;
    scrollBus.ticking = true;
    window.requestAnimationFrame(() => {
      scrollBus.ticking = false;
      const y = window.scrollY || window.pageYOffset || 0;
      scrollBus.velocity = y - scrollBus.lastY;
      scrollBus.lastY = y;
      const vh = window.innerHeight || 1;
      scrollBus.subs.forEach((fn) => fn(y, vh));
    });
  }

  function startScrollBus() {
    if (scrollBus.started) return;
    scrollBus.started = true;
    scrollBus.lastY = window.scrollY || window.pageYOffset || 0;
    window.addEventListener('scroll', requestScrollTick, { passive: true });
    window.addEventListener('resize', requestScrollTick);
    window.addEventListener('load', requestScrollTick, { once: true });
  }

  /* ==========================================================================
     GENERIC UI: TOASTS, THEME, DIALOG HELPERS
     ========================================================================== */
  function toast(message, type = 'success') {
    const region = $('#toast-region');
    if (!region) return;
    while (region.children.length >= 3) region.firstElementChild.remove();
    const el = document.createElement('div');
    el.className = `toast${type === 'error' ? ' toast--error' : ''}`;
    el.setAttribute('role', 'status');
    el.innerHTML = `<span class="toast-icon">${icon(type === 'error' ? 'close' : 'check')}</span><span class="toast-text"></span>`;
    $('.toast-text', el).textContent = String(message);
    region.appendChild(el);
    const lifetime = type === 'error' ? 4600 : 3200;
    window.setTimeout(() => {
      el.classList.add('is-leaving');
      window.setTimeout(() => el.remove(), 280);
    }, lifetime);
  }

  function applyTheme(theme, persist = false) {
    const next = theme === 'light' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    const meta = $('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', next === 'light' ? '#f3f0e8' : '#07090d');
    const toggle = $('#theme-toggle');
    if (toggle) {
      const label = next === 'light' ? 'Switch to dark theme' : 'Switch to light theme';
      toggle.setAttribute('aria-label', label);
      toggle.setAttribute('title', label);
      toggle.setAttribute('aria-pressed', next === 'light' ? 'true' : 'false');
    }
    if (persist && !storage.set(STORAGE.theme, next)) {
      toast('Theme changed, but the preference could not be saved in this browser.', 'error');
    }
    if (canvasState.ctx) readCanvasColors();
  }

  function initTheme() {
    applyTheme(document.documentElement.getAttribute('data-theme') || 'dark', false);
    const toggle = $('#theme-toggle');
    if (!toggle) return;
    toggle.addEventListener('click', () => {
      const current = document.documentElement.getAttribute('data-theme') === 'light' ? 'light' : 'dark';
      applyTheme(current === 'light' ? 'dark' : 'light', true);
    });
  }

  function syncModalState() {
    const anyOpen = $$('dialog.modal[open]').length > 0;
    document.documentElement.classList.toggle('modal-open', anyOpen);
  }

  const modalTimers = new WeakMap();

  function finishCloseDialog(dialog) {
    if (!dialog) return;
    const timer = modalTimers.get(dialog);
    if (timer) {
      window.clearTimeout(timer);
      modalTimers.delete(dialog);
    }
    dialog.classList.remove('is-closing');
    if (dialog.open) dialog.close();
    syncModalState();
  }

  function closeDialog(dialog) {
    if (!dialog || !dialog.open) return;
    if (prefersReduced()) {
      finishCloseDialog(dialog);
      return;
    }
    if (dialog.classList.contains('is-closing')) return;
    dialog.classList.add('is-closing');
    const timer = window.setTimeout(() => finishCloseDialog(dialog), 185);
    modalTimers.set(dialog, timer);
  }

  function openDialog(dialog, focusTarget) {
    if (!dialog) return;
    $$('dialog.modal[open]').forEach((openDialogEl) => {
      if (openDialogEl !== dialog) finishCloseDialog(openDialogEl);
    });
    if (dialog.open) {
      dialog.classList.remove('is-closing');
    } else {
      dialog.classList.remove('is-closing');
      dialog.showModal();
    }
    syncModalState();
    window.requestAnimationFrame(() => {
      const target = focusTarget || $('.modal-close', dialog);
      if (target && typeof target.focus === 'function') target.focus({ preventScroll: true });
    });
  }

  function initDialogs() {
    $$('dialog.modal').forEach((dialog) => {
      dialog.addEventListener('click', (event) => {
        if (event.target === dialog) closeDialog(dialog);
      });
      dialog.addEventListener('cancel', (event) => {
        event.preventDefault();
        closeDialog(dialog);
      });
      dialog.addEventListener('close', () => {
        dialog.classList.remove('is-closing');
        const timer = modalTimers.get(dialog);
        if (timer) {
          window.clearTimeout(timer);
          modalTimers.delete(dialog);
        }
        syncModalState();
        if (dialog.id === 'confirm-modal') pendingDeleteId = null;
        if (dialog.id === 'project-form-modal') editingProjectId = null;
      });
    });

    $$('[data-close-modal]').forEach((button) => {
      button.addEventListener('click', () => {
        const dialog = button.closest('dialog.modal');
        closeDialog(dialog);
      });
    });
  }

  /* ==========================================================================
     MOBILE MENU
     ========================================================================== */
  function setMobileMenu(open, restoreFocus = false) {
    const toggle = $('#menu-toggle');
    const menu = $('#mobile-menu');
    if (!toggle || !menu) return;
    document.body.classList.toggle('menu-open', open);
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    menu.setAttribute('aria-hidden', String(!open));
    if (open) {
      const firstLink = $('.mobile-nav a', menu);
      if (firstLink) window.setTimeout(() => firstLink.focus({ preventScroll: true }), 90);
    } else if (restoreFocus) {
      toggle.focus({ preventScroll: true });
    }
  }

  function initMobileMenu() {
    const toggle = $('#menu-toggle');
    const menu = $('#mobile-menu');
    if (!toggle || !menu) return;

    toggle.addEventListener('click', () => {
      const isOpen = document.body.classList.contains('menu-open');
      setMobileMenu(!isOpen);
    });

    $$('.mobile-nav a, .mobile-menu-foot a', menu).forEach((link) => {
      link.addEventListener('click', () => setMobileMenu(false));
    });

    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape') return;
      if (!document.body.classList.contains('menu-open')) return;
      if ($('dialog.modal[open]')) return;
      event.preventDefault();
      setMobileMenu(false, true);
    });

    window.addEventListener('resize', () => {
      if (window.innerWidth > 980 && document.body.classList.contains('menu-open')) setMobileMenu(false);
    });
  }

  /* ==========================================================================
     CUSTOM CURSOR
     ========================================================================== */
  function initCursor() {
    if (!hoverQuery.matches || prefersReduced()) return;
    const dot = $('#cursor-dot');
    const ring = $('#cursor-ring');
    if (!dot || !ring) return;

    const interactiveSelector = 'a, button, [role="button"], .project-card, .swatch-label, .filter-pill, .bento-card, .tool-chip, .social-link, .bio-photo, .process-card';
    let mouseX = -200;
    let mouseY = -200;
    let ringX = -200;
    let ringY = -200;
    let rafId = 0;
    let active = false;

    const animateRing = () => {
      ringX += (mouseX - ringX) * 0.2;
      ringY += (mouseY - ringY) * 0.2;
      ring.style.transform = `translate3d(${ringX.toFixed(2)}px, ${ringY.toFixed(2)}px, 0)`;
      if (Math.abs(mouseX - ringX) > 0.15 || Math.abs(mouseY - ringY) > 0.15) {
        rafId = window.requestAnimationFrame(animateRing);
      } else {
        rafId = 0;
        ring.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      }
    };

    window.addEventListener('pointermove', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      if (!active) {
        active = true;
        ringX = event.clientX;
        ringY = event.clientY;
        document.body.classList.add('has-cursor');
      }
      mouseX = event.clientX;
      mouseY = event.clientY;
      dot.style.transform = `translate3d(${mouseX}px, ${mouseY}px, 0)`;
      if (!rafId) rafId = window.requestAnimationFrame(animateRing);
    }, { passive: true });

    document.addEventListener('pointerover', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse' && event.pointerType !== 'pen') return;
      const target = event.target instanceof Element ? event.target.closest(interactiveSelector) : null;
      document.body.classList.toggle('cursor-hover', Boolean(target));
    });
    document.addEventListener('pointerout', (event) => {
      if (!event.relatedTarget) document.body.classList.remove('cursor-hover');
    });
    document.addEventListener('pointerdown', () => document.body.classList.add('cursor-down'));
    document.addEventListener('pointerup', () => document.body.classList.remove('cursor-down'));
    document.documentElement.addEventListener('mouseleave', () => {
      active = false;
      document.body.classList.remove('has-cursor', 'cursor-hover', 'cursor-down');
    });
  }

  /* ==========================================================================
     SCROLL EFFECTS: HEADER, PROGRESS, ACTIVE NAV, CHAPTER RAIL, TIMELINE
     ========================================================================== */
  function initScrollFx() {
    const header = $('#site-header');
    const progressBar = $('#scroll-progress-bar');
    const toTop = $('#to-top');
    const timeline = $('#timeline');
    const timelineBar = $('#timeline-progress');
    const navLinks = $$('.nav-link');
    const timelineItems = $$('#timeline-items .timeline-item');
    const sectionIds = ['home', 'about', 'skills', 'projects', 'journey', 'contact'];
    const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);
    const rail = $('#chapter-rail');
    const railPct = $('#rail-pct');
    const railDots = $$('.rail-dot', rail || document);
    const railTargets = railDots.map((dot) => document.getElementById(dot.dataset.target || ''));
    const doc = document.documentElement;
    let lastPct = -1;
    let lastRailId = '';

    startScrollBus();

    onScrollFrame((scrollY, viewport) => {
      const maxScroll = Math.max(1, doc.scrollHeight - viewport);

      if (header) header.classList.toggle('is-scrolled', scrollY > 12);
      if (progressBar) progressBar.style.transform = `scaleX(${clamp(scrollY / maxScroll, 0, 1).toFixed(4)})`;
      if (toTop) toTop.classList.toggle('is-visible', scrollY > Math.max(520, viewport * 0.72));

      // Active navigation link
      const probe = scrollY + viewport * 0.34;
      let activeId = '';
      sections.forEach((section) => {
        const top = section.getBoundingClientRect().top + scrollY;
        if (probe >= top) activeId = section.id;
      });
      if (scrollY + viewport >= doc.scrollHeight - 4) activeId = 'contact';
      navLinks.forEach((link) => {
        const isActive = Boolean(activeId) && link.dataset.nav === activeId;
        link.classList.toggle('is-active', isActive);
        if (isActive) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
      });

      // Fixed chapter rail
      if (rail) {
        rail.classList.toggle('is-visible', scrollY > viewport * 0.55);
        const pct = Math.round(clamp(scrollY / maxScroll, 0, 1) * 100);
        if (pct !== lastPct) {
          lastPct = pct;
          if (railPct) railPct.textContent = `${pad(pct)}%`;
        }
        const railProbe = scrollY + viewport * 0.42;
        let railActive = 'home';
        railDots.forEach((dot, index) => {
          const target = railTargets[index];
          if (!target) return;
          const top = target.getBoundingClientRect().top + scrollY;
          if (railProbe >= top) railActive = dot.dataset.target || '';
        });
        if (scrollY + viewport >= doc.scrollHeight - 4) railActive = 'contact';
        if (railActive !== lastRailId) {
          lastRailId = railActive;
          railDots.forEach((dot) => {
            const on = (dot.dataset.target || '') === railActive;
            dot.classList.toggle('is-active', on);
            if (on) dot.setAttribute('aria-current', 'location');
            else dot.removeAttribute('aria-current');
          });
        }
      }

      // Timeline progress
      if (timeline && timelineBar) {
        const rect = timeline.getBoundingClientRect();
        const anchor = viewport * 0.58;
        const progress = clamp((anchor - rect.top) / Math.max(1, rect.height), 0, 1);
        timelineBar.style.transform = `scaleY(${progress.toFixed(4)})`;
        timelineItems.forEach((item) => {
          const itemRect = item.getBoundingClientRect();
          const passed = itemRect.top + Math.min(itemRect.height * 0.3, 30) <= anchor;
          item.classList.toggle('is-passed', passed);
        });
      }
    });

    if (toTop) {
      toTop.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: prefersReduced() ? 'auto' : 'smooth' });
      });
    }
  }

  /* ==========================================================================
     BOOT
     ========================================================================== */
  function init() {
    initTheme();
    initDialogs();
    initMobileMenu();
    initCursor();
    initScrollFx();
    requestScrollTick();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
