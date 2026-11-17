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
     BOOT
     ========================================================================== */
  function init() {
    requestScrollTick();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
