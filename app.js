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
     STATIC CONTENT BINDING
     ========================================================================== */
  const TEXT_BINDINGS = {
    brand: () => PROFILE.brand,
    name: () => PROFILE.name,
    availability: () => PROFILE.availability,
    heroTitle1: () => HERO.titleLine1,
    heroTitle2: () => HERO.titleLine2,
    heroTitle3: () => HERO.titleLine3,
    heroAccent: () => HERO.titleAccent,
    heroLead: () => {
      if (typeof HERO.lead !== 'string') return undefined;
      return HERO.lead.replace(/\{shortName\}/g, PROFILE.shortName || '');
    },
    aboutLead: () => ABOUT.lead,
    aboutBody: () => ABOUT.body,
    aboutQuote: () => ABOUT.quote,
    bioKicker: () => ABOUT.background && ABOUT.background.kicker,
    bioTitle: () => ABOUT.background && ABOUT.background.title,
    bioAccent: () => ABOUT.background && ABOUT.background.accent,
    bioLead: () => ABOUT.background && ABOUT.background.lead,
    bioBody: () => ABOUT.background && ABOUT.background.body,
    bioPhotoCaption: () => ABOUT.background && ABOUT.background.photoCaption,
    nowLabel: () => ABOUT.now && ABOUT.now.label,
    nowTitle: () => ABOUT.now && ABOUT.now.title,
    nowText: () => ABOUT.now && ABOUT.now.text,
    nowBadge: () => ABOUT.now && ABOUT.now.badge,
    beyondTitle: () => ABOUT.beyond && ABOUT.beyond.title,
    beyondText: () => ABOUT.beyond && ABOUT.beyond.text,
    skillsIntro: () => SKILLS.intro,
    processKicker: () => PROCESS.kicker,
    processTitle: () => PROCESS.title,
    processAccent: () => PROCESS.accent,
    processIntro: () => PROCESS.intro,
    processHint: () => PROCESS.hint,
    manifestoLabel: () => MANIFESTO.label,
    manifestoHint: () => MANIFESTO.hint,
    manifestoSignoff: () => MANIFESTO.signoff,
    manifestoHandle: () => MANIFESTO.handle,
    asideTitle: () => JOURNEY.asideTitle,
    asideAccent: () => JOURNEY.asideAccent,
    asideText: () => JOURNEY.asideText,
    contactTitle: () => CONTACT.title,
    contactAccent: () => CONTACT.accent,
    contactText: () => CONTACT.text,
    formNote: () => CONTACT.formNote
  };

  function applyBindings() {
    $$('[data-bind]').forEach((el) => {
      const resolver = TEXT_BINDINGS[el.dataset.bind];
      if (typeof resolver !== 'function') return;
      const value = resolver();
      if (value !== undefined && value !== null) el.textContent = String(value);
    });

    const email = String(PROFILE.email || '').trim();
    $$('[data-bind-email]').forEach((el) => {
      if (!email) return;
      el.textContent = email;
      el.setAttribute('href', `mailto:${email}`);
    });

    const displayName = PROFILE.shortName ? `${PROFILE.name} (${PROFILE.shortName})` : PROFILE.name;
    const titleParts = [displayName, PROFILE.role ? `${PROFILE.role} & Builder` : null].filter(Boolean);
    if (titleParts.length) {
      const nextTitle = titleParts.join(' - ');
      document.title = nextTitle;
      const ogTitle = $('meta[property="og:title"]');
      if (ogTitle) ogTitle.setAttribute('content', nextTitle);
    }
  }

  function renderSocials() {
    const socials = arr(PROFILE.socials).map((item) => ({
      label: String(item && item.label || '').trim(),
      iconName: String(item && item.icon || 'external').trim().replace(/[^a-z0-9-]/gi, ''),
      url: safeUrl(item && item.url)
    })).filter((item) => item.label && item.url);

    $$('[data-socials]').forEach((container) => {
      container.innerHTML = socials.map((item) =>
        `<a class="social-link" href="${escapeHTML(item.url)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(item.label)} (opens in a new tab)">` +
        `${icon(item.iconName)}<span class="social-label">${escapeHTML(item.label)}</span></a>`
      ).join('');
    });
  }

  function renderHeroCode() {
    const container = $('#hero-code');
    if (!container) return;
    const lines = arr(HERO.code);
    container.innerHTML = lines.map((line, index) =>
      `<div class="code-line" style="--i:${index}"><span class="ln">${pad(index + 1)}</span><span class="lc">${line && line.html ? line.html : ' '}</span></div>`
    ).join('');
  }

  function formatNumber(value, padLength = 0) {
    const rounded = Math.max(0, Math.round(Number(value) || 0));
    return padLength > 0 ? pad(rounded, padLength) : String(rounded);
  }

  function totalProjectCount() {
    return builtInProjects.length + customProjects.length;
  }

  function renderStats() {
    const container = $('.hero-stats');
    if (!container) return;
    const stats = arr(PROFILE.stats);
    if (!stats.length) return;
    container.innerHTML = stats.map((stat) => {
      const key = stat && stat.key ? String(stat.key) : '';
      const isProjects = key === 'projects';
      const value = isProjects ? totalProjectCount() : Math.max(0, Number(stat && stat.value) || 0);
      const padLength = Math.max(0, Number(stat && stat.pad) || 0);
      const suffix = stat && stat.suffix ? String(stat.suffix) : '';
      const label = stat && stat.label ? String(stat.label) : '';
      return `<div class="stat">` +
        `<div class="stat-value"><span data-count="${value}" data-pad="${padLength}"${key ? ` data-stat="${escapeHTML(key)}"` : ''} data-current="${value}">${formatNumber(value, padLength)}</span><span class="stat-suffix">${escapeHTML(suffix)}</span></div>` +
        `<div class="stat-label">${escapeHTML(label)}</div></div>`;
    }).join('');
  }

  function renderAbout() {
    const proof = $('#about-proof');
    if (proof) {
      const items = arr(ABOUT.proof);
      if (items.length) {
        proof.innerHTML = items.map((item) =>
          `<div><dt>${escapeHTML(item && item.label || '')}</dt><dd>${escapeHTML(item && item.value || '')}</dd></div>`
        ).join('');
      }
    }

    const focus = $('#focus-list');
    if (focus) {
      const items = arr(ABOUT.focus);
      const count = $('.bento-focus .bento-count');
      if (count) count.textContent = pad(items.length || 4, 2);
      if (items.length) {
        focus.innerHTML = items.map((item, index) =>
          `<li><span class="focus-no">${escapeHTML(item && item.no || pad(index + 1))}</span>` +
          `<div><strong>${escapeHTML(item && item.title || '')}</strong><small>${escapeHTML(item && item.note || '')}</small></div></li>`
        ).join('');
      }
    }

    const approach = $('#approach-steps');
    if (approach) {
      const items = arr(ABOUT.approach);
      if (items.length) {
        approach.innerHTML = items.map((item, index) =>
          `<div class="approach-step${index === 0 ? ' is-active' : ''}">` +
          `<span class="approach-step-no">${pad(index + 1)}</span>` +
          `<strong>${escapeHTML(item && item.step || '')}</strong>` +
          `<small>${escapeHTML(item && item.detail || '')}</small></div>`
        ).join('');
      }
    }

    const chips = $('#beyond-chips');
    if (chips) {
      const interests = arr(ABOUT.beyond && ABOUT.beyond.interests);
      if (interests.length) {
        chips.innerHTML = interests.map((item) =>
          `<span class="beyond-chip">${icon(String(item && item.icon || 'spark').replace(/[^a-z0-9-]/gi, ''))}${escapeHTML(item && item.label || '')}</span>`
        ).join('');
      }
    }
  }

  /* ==========================================================================
     PERSONAL BACKGROUND + PORTRAIT
     ========================================================================== */
  const PORTRAIT_FALLBACK = 'assets/images/isz-portrait.svg';

  function renderBackground() {
    const bg = ABOUT.background || {};
    const media = $('#bio-photo-media');
    if (media) {
      const source = String(bg.photo || '').trim() || PORTRAIT_FALLBACK;
      const alt = String(bg.photoAlt || `Portrait of ${PROFILE.name || 'the site owner'}`).trim();
      const image = document.createElement('img');
      image.alt = alt;
      image.width = 720;
      image.height = 840;
      image.loading = 'lazy';
      image.decoding = 'async';
      image.src = source;
      // If a custom photo path is broken, fall back to the built-in poster.
      image.addEventListener('error', () => {
        if (image.getAttribute('src') !== PORTRAIT_FALLBACK) image.src = PORTRAIT_FALLBACK;
      });
      media.replaceChildren(image);
    }

    const facts = $('#bio-facts');
    if (facts) {
      const items = arr(bg.facts).filter((item) => item && (item.label || item.value));
      if (items.length) {
        facts.innerHTML = items.map((item) =>
          `<div><dt>${escapeHTML(item.label || '')}</dt><dd>${escapeHTML(item.value || '')}</dd></div>`
        ).join('');
      }
    }
  }

  function initPhotoTilt() {
    const photo = $('#bio-photo');
    if (!photo || !hoverQuery.matches) return;
    const reset = () => {
      photo.classList.remove('is-tilting');
      photo.style.setProperty('--rx', '0deg');
      photo.style.setProperty('--ry', '0deg');
      photo.style.setProperty('--gx', '50%');
      photo.style.setProperty('--gy', '50%');
      photo.style.setProperty('--glare', '0');
    };
    reset();
    photo.addEventListener('pointermove', (event) => {
      if (event.pointerType !== 'mouse' || prefersReduced()) return;
      const rect = photo.getBoundingClientRect();
      const nx = clamp(((event.clientX - rect.left) / Math.max(1, rect.width)) * 2 - 1, -1, 1);
      const ny = clamp(((event.clientY - rect.top) / Math.max(1, rect.height)) * 2 - 1, -1, 1);
      photo.classList.add('is-tilting');
      photo.style.setProperty('--ry', `${(nx * 9).toFixed(2)}deg`);
      photo.style.setProperty('--rx', `${(-ny * 8).toFixed(2)}deg`);
      photo.style.setProperty('--gx', `${((nx * 0.5 + 0.5) * 100).toFixed(1)}%`);
      photo.style.setProperty('--gy', `${((ny * 0.5 + 0.5) * 100).toFixed(1)}%`);
      photo.style.setProperty('--glare', '1');
    });
    photo.addEventListener('pointerleave', reset);
  }

  function renderSkills() {
    const core = arr(SKILLS.core);
    const coreList = $('#skill-list');
    if (coreList && core.length) {
      coreList.innerHTML = core.map((skill, index) => {
        const level = Math.min(100, Math.max(0, Math.round(Number(skill && skill.level) || 0)));
        const name = String(skill && skill.name || '');
        return `<div class="skill-row" style="--level:${level};--bar-delay:${index * 90}ms">` +
          `<div class="skill-meta"><span class="skill-name">${escapeHTML(name)}</span>` +
          `<span class="skill-note">${escapeHTML(skill && skill.note || '')}</span>` +
          `<span class="skill-pct" data-skill-pct="${level}">${level}%</span></div>` +
          `<div class="skill-bar" role="progressbar" aria-label="${escapeHTML(name)} proficiency" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${level}">` +
          `<span style="--level:${level}%"></span></div></div>`;
      }).join('');
    }

    const toolbox = $('#toolbox-groups');
    if (toolbox) {
      const groups = arr(SKILLS.toolbox);
      if (groups.length) {
        toolbox.innerHTML = groups.map((group) =>
          `<div class="toolbox-group"><h3 class="toolbox-group-title">${escapeHTML(group && group.title || '')}</h3>` +
          `<div class="tools-chips">${arr(group && group.items).map((item) => `<span class="tool-chip">${escapeHTML(item)}</span>`).join('')}</div></div>`
        ).join('');
      }
    }

    const chips = $('#coursework-chips');
    if (chips) {
      const items = arr(SKILLS.coursework);
      if (items.length) {
        chips.innerHTML = items.map((item) => `<span class="chip">${escapeHTML(item)}</span>`).join('');
      }
    }

    const learning = $('#learning-list');
    if (learning) {
      const items = arr(SKILLS.learningNow);
      if (items.length) {
        learning.innerHTML = items.map((item, index) => {
          const level = Math.min(100, Math.max(0, Math.round(Number(item && item.level) || 0)));
          return `<div class="learning-item" style="--level:${(level / 100).toFixed(2)};--bar-delay:${index * 130}ms">` +
            `<div class="learning-item-head"><strong>${escapeHTML(item && item.title || '')}</strong>` +
            `<span class="learning-status">${escapeHTML(item && item.status || '')}</span></div>` +
            `<div class="learning-bar" aria-hidden="true"><span></span></div></div>`;
        }).join('');
      }
    }
  }

  function renderJourney() {
    const onDesk = $('#on-desk-list');
    if (onDesk) {
      const items = arr(JOURNEY.onDesk);
      if (items.length) onDesk.innerHTML = items.map((item) => `<li>${escapeHTML(item)}</li>`).join('');
    }

    const timeline = $('#timeline-items');
    if (timeline) {
      const milestones = arr(JOURNEY.milestones);
      if (milestones.length) {
        timeline.innerHTML = milestones.map((item) => {
          const isCurrent = Boolean(item && item.current);
          const iconName = String(item && item.icon || 'spark').replace(/[^a-z0-9-]/gi, '');
          return `<article class="timeline-item${isCurrent ? ' is-current' : ''}">` +
            `<div class="timeline-dot" aria-hidden="true"></div>` +
            `<div class="timeline-card">` +
            `<div class="timeline-meta"><span class="timeline-period">${escapeHTML(item && item.period || '')}</span>` +
            `<span class="timeline-tag">${escapeHTML(item && item.tag || '')}</span></div>` +
            `<h3>${icon(iconName)}${escapeHTML(item && item.title || '')}</h3>` +
            `<p>${escapeHTML(item && item.text || '')}</p></div></article>`;
        }).join('');
      }
    }

    const year = $('#year');
    if (year) year.textContent = String(CURRENT_YEAR);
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
     NUMBER COUNTERS
     ========================================================================== */
  const numberAnimations = new WeakMap();

  function animateNumber(el, from, to, duration = 1100, delay = 0, padLength = 0) {
    if (!el) return;
    const existing = numberAnimations.get(el);
    if (existing) {
      window.clearTimeout(existing.timer);
      window.cancelAnimationFrame(existing.raf);
    }
    const anim = { timer: 0, raf: 0 };
    numberAnimations.set(el, anim);

    const finish = () => {
      el.textContent = formatNumber(to, padLength);
      el.dataset.current = String(to);
      numberAnimations.delete(el);
    };

    const run = () => {
      const startTime = performance.now();
      const frame = (now) => {
        const progress = Math.min(1, Math.max(0, (now - startTime) / duration));
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = from + (to - from) * eased;
        el.textContent = formatNumber(value, padLength);
        el.dataset.current = String(progress >= 1 ? to : Math.round(value));
        if (progress < 1) anim.raf = window.requestAnimationFrame(frame);
        else finish();
      };
      anim.raf = window.requestAnimationFrame(frame);
    };

    if (prefersReduced() || duration <= 0) finish();
    else if (delay > 0) anim.timer = window.setTimeout(run, delay);
    else run();
  }

  function runCounters() {
    $$('.hero-stats [data-count]').forEach((el, index) => {
      const target = Math.max(0, Number(el.dataset.count) || 0);
      const padLength = Math.max(0, Number(el.dataset.pad) || 0);
      el.dataset.counted = '1';
      if (prefersReduced()) {
        el.textContent = formatNumber(target, padLength);
        el.dataset.current = String(target);
      } else {
        animateNumber(el, 0, target, 1250, 180 + index * 100, padLength);
      }
    });
  }

  /* ==========================================================================
     REVEAL OBSERVERS
     ========================================================================== */
  function revealAll() {
    $$('[data-reveal]').forEach((el) => el.classList.add('is-visible'));
    $$('.skill-row').forEach((el) => el.classList.add('is-active'));
    $$('.learning-item').forEach((el) => el.classList.add('is-active'));
  }

  function initReveals() {
    const items = $$('[data-reveal]');
    if (!items.length) return;
    if (prefersReduced() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -5% 0px' });
    items.forEach((el) => observer.observe(el));
  }

  function initSkillAnimations() {
    const skillList = $('#skill-list');
    const learningList = $('#learning-list');
    const skillRows = $$('.skill-row');
    const learningItems = $$('.learning-item');

    const activateSkills = () => {
      skillRows.forEach((row) => row.classList.add('is-active'));
      $$('.skill-pct', skillList || document).forEach((el) => {
        const target = Math.max(0, Number(el.dataset.skillPct) || 0);
        if (prefersReduced()) {
          el.textContent = `${target}%`;
          return;
        }
        const started = performance.now();
        const step = (now) => {
          const progress = Math.min(1, (now - started) / 1100);
          const eased = 1 - Math.pow(1 - progress, 3);
          el.textContent = `${Math.round(target * eased)}%`;
          if (progress < 1) window.requestAnimationFrame(step);
          else el.textContent = `${target}%`;
        };
        window.setTimeout(() => window.requestAnimationFrame(step), 120);
      });
    };
    const activateLearning = () => learningItems.forEach((item) => item.classList.add('is-active'));

    if (prefersReduced() || !('IntersectionObserver' in window)) {
      activateSkills();
      activateLearning();
      return;
    }

    if (skillList) {
      const skillObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activateSkills();
          skillObserver.disconnect();
        }
      }, { threshold: 0.2 });
      skillObserver.observe(skillList);
    } else {
      activateSkills();
    }

    if (learningList) {
      const learningObserver = new IntersectionObserver((entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          activateLearning();
          learningObserver.disconnect();
        }
      }, { threshold: 0.25 });
      learningObserver.observe(learningList);
    } else {
      activateLearning();
    }
  }

  /* ==========================================================================
     APPROACH STEP AUTO-CYCLE
     ========================================================================== */
  function initApproachCycle() {
    const wrap = $('#approach-steps');
    if (!wrap) return;
    const steps = $$('.approach-step', wrap);
    if (steps.length < 2 || prefersReduced()) return;
    let activeIndex = Math.max(0, steps.findIndex((step) => step.classList.contains('is-active')));
    let visible = true;
    let timer = 0;

    const tick = () => {
      if (prefersReduced() || document.hidden || !visible) return;
      activeIndex = (activeIndex + 1) % steps.length;
      steps.forEach((step, index) => step.classList.toggle('is-active', index === activeIndex));
    };
    const start = () => {
      if (timer) return;
      timer = window.setInterval(tick, 2500);
    };
    const stop = () => {
      if (!timer) return;
      window.clearInterval(timer);
      timer = 0;
    };

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        });
      }, { threshold: 0.25 });
      observer.observe(wrap);
    } else {
      start();
    }
  }

  /* ==========================================================================
     TYPEWRITER (HERO ROLES)
     ========================================================================== */
  let typewriterStarted = false;

  function startTypewriter() {
    if (typewriterStarted) return;
    typewriterStarted = true;
    const el = $('#type-role');
    if (!el) return;
    const roles = arr(PROFILE.roles).map((role) => String(role || '').trim()).filter(Boolean);
    if (!roles.length) return;
    const wrapper = el.closest('.hero-typing');
    if (wrapper) wrapper.setAttribute('aria-label', roles.join(' '));
    if (prefersReduced() || roles.length === 1) {
      el.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let deleting = false;
    const chars = (text) => Array.from(text);

    const tick = () => {
      if (prefersReduced()) {
        el.textContent = roles[0];
        return;
      }
      const current = chars(roles[roleIndex]);
      if (!deleting) {
        charIndex += 1;
        el.textContent = current.slice(0, charIndex).join('');
        if (charIndex >= current.length) {
          deleting = true;
          window.setTimeout(tick, 1750);
          return;
        }
        window.setTimeout(tick, 48 + Math.random() * 38);
      } else {
        charIndex -= 1;
        el.textContent = current.slice(0, Math.max(0, charIndex)).join('');
        if (charIndex <= 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          window.setTimeout(tick, 340);
          return;
        }
        window.setTimeout(tick, 26);
      }
    };

    el.textContent = '';
    window.setTimeout(tick, 340);
  }

  /* ==========================================================================
     HERO CODE LINE CYCLE
     ========================================================================== */
  let codeCycleTimer = 0;

  function startCodeCycle() {
    const code = $('#hero-code');
    if (!code || prefersReduced()) return;
    const lines = $$('.code-line', code).filter((line) => {
      const content = $('.lc', line);
      return content && content.textContent.trim().length > 0;
    });
    if (!lines.length) return;
    let activeIndex = -1;
    if (codeCycleTimer) window.clearInterval(codeCycleTimer);
    codeCycleTimer = window.setInterval(() => {
      if (document.hidden || prefersReduced() || !canvasState.heroVisible) return;
      lines.forEach((line) => line.classList.remove('is-active'));
      activeIndex = (activeIndex + 1) % lines.length;
      lines[activeIndex].classList.add('is-active');
    }, 1550);
  }

  /* ==========================================================================
     HERO CANVAS — PARTICLE NETWORK
     ========================================================================== */
  const canvasState = {
    ctx: null,
    started: false,
    visible: true,
    heroVisible: true,
    colors: { a: '201, 247, 91', b: '167, 139, 250' }
  };

  function readCanvasColors() {
    const styles = getComputedStyle(document.documentElement);
    canvasState.colors.a = (styles.getPropertyValue('--particle-a') || '').trim() || '201, 247, 91';
    canvasState.colors.b = (styles.getPropertyValue('--particle-b') || '').trim() || '167, 139, 250';
  }

  function initCanvas() {
    const canvas = $('#hero-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    canvasState.ctx = ctx;
    const hero = canvas.closest('.hero') || canvas.parentElement;
    let width = 0;
    let height = 0;
    let dpr = 1;
    let particles = [];
    let started = false;
    let rafId = 0;
    let resizeRaf = 0;
    let lastTime = 0;
    const mouse = { x: 0, y: 0, active: false };

    const seedParticles = () => {
      const count = Math.min(76, Math.max(22, Math.round((width * height) / 19000)));
      particles = Array.from({ length: count }, (_, index) => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.44,
        vy: (Math.random() - 0.5) * 0.44,
        r: 0.9 + Math.random() * 1.5,
        accent: index % 4 === 0
      }));
    };

    const resizeCanvas = () => {
      const rect = canvas.getBoundingClientRect();
      const nextW = Math.round(rect.width);
      const nextH = Math.round(rect.height);
      const nextDpr = Math.min(window.devicePixelRatio || 1, 2);
      if (nextW < 10 || nextH < 10) return;
      if (nextW === width && nextH === height && nextDpr === dpr) return;
      width = nextW;
      height = nextH;
      dpr = nextDpr;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedParticles();
    };

    const draw = (now) => {
      const dt = Math.min(2.4, Math.max(0.2, (now - lastTime) / 16.667));
      lastTime = now;
      ctx.clearRect(0, 0, width, height);

      const linkDistance = Math.min(138, Math.max(96, width * 0.1));
      const linkSq = linkDistance * linkDistance;

      for (const p of particles) {
        p.x += p.vx * dt;
        p.y += p.vy * dt;
        if (mouse.active) {
          const dx = p.x - mouse.x;
          const dy = p.y - mouse.y;
          const distSq = dx * dx + dy * dy;
          if (distSq > 0.01 && distSq < 115 * 115) {
            const dist = Math.sqrt(distSq);
            const push = (1 - dist / 115) * 0.9 * dt;
            p.x += (dx / dist) * push;
            p.y += (dy / dist) * push;
          }
        }
        if (p.x <= 0) { p.x = 0; p.vx = Math.abs(p.vx); }
        else if (p.x >= width) { p.x = width; p.vx = -Math.abs(p.vx); }
        if (p.y <= 0) { p.y = 0; p.vy = Math.abs(p.vy); }
        else if (p.y >= height) { p.y = height; p.vy = -Math.abs(p.vy); }
      }

      ctx.lineWidth = 1;
      for (let i = 0; i < particles.length; i += 1) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j += 1) {
          const b = particles[j];
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const distSq = dx * dx + dy * dy;
          if (distSq >= linkSq) continue;
          const alpha = (1 - Math.sqrt(distSq) / linkDistance) * 0.3;
          const rgb = b.accent ? canvasState.colors.b : canvasState.colors.a;
          ctx.strokeStyle = `rgba(${rgb}, ${alpha.toFixed(3)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      for (const p of particles) {
        const rgb = p.accent ? canvasState.colors.b : canvasState.colors.a;
        ctx.fillStyle = `rgba(${rgb}, ${p.accent ? 0.72 : 0.8})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const frame = (now) => {
      if (!started) return;
      if (!document.hidden && canvasState.visible && !prefersReduced()) draw(now);
      if (started) rafId = window.requestAnimationFrame(frame);
    };

    const start = () => {
      if (started || prefersReduced()) return;
      readCanvasColors();
      resizeCanvas();
      if (!width || !height) return;
      started = true;
      canvasState.started = true;
      lastTime = performance.now();
      rafId = window.requestAnimationFrame(frame);
    };
    canvasState.start = start;

    if (hero) {
      hero.addEventListener('pointermove', (event) => {
        if (event.pointerType && event.pointerType !== 'mouse') return;
        const rect = canvas.getBoundingClientRect();
        mouse.x = event.clientX - rect.left;
        mouse.y = event.clientY - rect.top;
        mouse.active = true;
      }, { passive: true });
      hero.addEventListener('pointerleave', () => { mouse.active = false; });
      if ('IntersectionObserver' in window) {
        const observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            canvasState.visible = entry.isIntersecting;
            canvasState.heroVisible = entry.isIntersecting;
          });
        }, { threshold: 0.02 });
        observer.observe(hero);
      }
    }

    const scheduleResize = () => {
      if (!started) return;
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        resizeCanvas();
      });
    };
    if ('ResizeObserver' in window) {
      const resizeObserver = new ResizeObserver(scheduleResize);
      resizeObserver.observe(canvas);
    } else {
      window.addEventListener('resize', scheduleResize);
    }
  }

  function startCanvas() {
    if (prefersReduced()) return;
    if (typeof canvasState.start === 'function') canvasState.start();
  }

  /* ==========================================================================
     PRELOADER
     ========================================================================== */
  let preloaderFinished = false;

  function setPreloaderProgress(percent) {
    const clamped = Math.min(100, Math.max(0, Math.round(percent)));
    const fill = $('#preloader-fill');
    const label = $('#preloader-pct');
    if (fill) fill.style.width = `${clamped}%`;
    if (label) label.textContent = `${clamped}%`;
  }

  function finishPreloader() {
    if (preloaderFinished) return;
    preloaderFinished = true;
    const preloader = $('#preloader');
    if (preloader) preloader.classList.add('is-done');
    document.body.classList.add('is-ready');
    try {
      sessionStorage.setItem(STORAGE.preloader, '1');
    } catch (error) { /* sessionStorage unavailable — loader will simply replay */ }
    runCounters();
    startTypewriter();
    startCodeCycle();
    startCanvas();
  }

  function initPreloader() {
    let seen = false;
    try {
      seen = sessionStorage.getItem(STORAGE.preloader) === '1';
    } catch (error) {
      seen = false;
    }
    if (prefersReduced() || seen) {
      setPreloaderProgress(100);
      finishPreloader();
      return;
    }

    const startedAt = performance.now();
    const duration = 820;
    let pageLoaded = document.readyState === 'complete';
    if (!pageLoaded) {
      window.addEventListener('load', () => { pageLoaded = true; }, { once: true });
    }
    const step = (now) => {
      if (preloaderFinished) return;
      const elapsed = now - startedAt;
      let progress = Math.min(1, elapsed / duration);
      if (progress > 0.9 && !pageLoaded && elapsed < 1550) {
        progress = Math.min(0.97, 0.9 + (progress - 0.9) * 0.35);
      }
      setPreloaderProgress(progress * 100);
      if (progress >= 1) {
        setPreloaderProgress(100);
        finishPreloader();
      } else {
        window.requestAnimationFrame(step);
      }
    };
    window.requestAnimationFrame(step);
    window.setTimeout(() => {
      if (!preloaderFinished) {
        setPreloaderProgress(100);
        finishPreloader();
      }
    }, 2800);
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
     MAGNETIC BUTTONS + SPOTLIGHT CARDS
     ========================================================================== */
  function initPointerEffects() {
    if (!hoverQuery.matches) return;

    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse' || prefersReduced()) return;
        const rect = el.getBoundingClientRect();
        const nx = (event.clientX - rect.left - rect.width / 2) / Math.max(1, rect.width / 2);
        const ny = (event.clientY - rect.top - rect.height / 2) / Math.max(1, rect.height / 2);
        el.style.setProperty('--mx', `${(nx * 5).toFixed(2)}px`);
        el.style.setProperty('--my', `${(ny * 4).toFixed(2)}px`);
      });
      el.addEventListener('pointerleave', () => {
        el.style.setProperty('--mx', '0px');
        el.style.setProperty('--my', '0px');
      });
    });

    $$('[data-spotlight]').forEach((el) => {
      el.addEventListener('pointermove', (event) => {
        if (event.pointerType !== 'mouse') return;
        const rect = el.getBoundingClientRect();
        const px = ((event.clientX - rect.left) / Math.max(1, rect.width)) * 100;
        const py = ((event.clientY - rect.top) / Math.max(1, rect.height)) * 100;
        el.style.setProperty('--mx', `${px.toFixed(1)}%`);
        el.style.setProperty('--my', `${py.toFixed(1)}%`);
      });
    });
  }

  function initTilt() {
    const visual = $('.hero-visual');
    const stage = $('#hero-stage');
    if (!visual || !stage || !hoverQuery.matches) return;

    visual.addEventListener('pointermove', (event) => {
      if (event.pointerType && event.pointerType !== 'mouse') return;
      if (prefersReduced()) return;
      const rect = stage.getBoundingClientRect();
      const nx = Math.max(-1, Math.min(1, (event.clientX - (rect.left + rect.width / 2)) / Math.max(1, rect.width / 2)));
      const ny = Math.max(-1, Math.min(1, (event.clientY - (rect.top + rect.height / 2)) / Math.max(1, rect.height / 2)));
      stage.style.transform = `perspective(1100px) rotateX(${(-ny * 6).toFixed(2)}deg) rotateY(${(nx * 8).toFixed(2)}deg)`;
    });
    visual.addEventListener('pointerleave', () => {
      stage.style.transform = '';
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
    applyBindings();
    renderSocials();
    renderHeroCode();
    renderStats();
    renderAbout();
    renderBackground();
    renderSkills();
    renderJourney();

    initTheme();
    initDialogs();
    initMobileMenu();
    initReveals();
    initSkillAnimations();
    initCursor();
    initPointerEffects();
    initTilt();
    initPhotoTilt();
    initScrollFx();
    initApproachCycle();
    initCanvas();
    initPreloader();
    requestScrollTick();

    window.addEventListener('beforeprint', revealAll);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    init();
  }
})();
