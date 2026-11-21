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
     BOOT
     ========================================================================== */
  function init() {
    initTheme();
    initDialogs();
    initMobileMenu();
    requestScrollTick();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
