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
  const BUILT_IN_COVERS = ['planner', 'orbit', 'algo', 'library', 'campus', 'poster', 'newsletter', 'video', 'iot', 'hardware'];
  const CATEGORY_ORDER = ['Web', 'Networking', 'Security', 'Systems', 'Other'];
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

  const safeImage = (value) => {
    const raw = String(value || '').trim();
    if (!raw) return '';
    if (/^(https?:)?\/\//i.test(raw)) return safeUrl(raw);
    if (/^[a-z][a-z0-9+.-]*:/i.test(raw)) return '';
    if (raw.startsWith('/') || raw.startsWith('..')) return '';
    return raw;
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
    const titleParts = [displayName, PROFILE.portfolioTitle || PROFILE.role || null].filter(Boolean);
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
          const link = item && item.link && typeof item.link === 'object' ? item.link : null;
          const linkLabel = link ? String(link.label || '').trim() : '';
          const linkProjectId = link ? String(link.projectId || '').trim() : '';
          const linkHTML = linkLabel && linkProjectId
            ? `<button class="timeline-link" type="button" data-action="open" data-id="${escapeHTML(linkProjectId)}"><span>${escapeHTML(linkLabel)}</span>${icon('arrow-up-right')}</button>`
            : '';
          return `<article class="timeline-item${isCurrent ? ' is-current' : ''}">` +
            `<div class="timeline-dot" aria-hidden="true"></div>` +
            `<div class="timeline-card">` +
            `<div class="timeline-meta"><span class="timeline-period">${escapeHTML(item && item.period || '')}</span>` +
            `<span class="timeline-tag">${escapeHTML(item && item.tag || '')}</span></div>` +
            `<h3>${icon(iconName)}${escapeHTML(item && item.title || '')}</h3>` +
            `<p>${escapeHTML(item && item.text || '')}</p>${linkHTML}</div></article>`;
        }).join('');
      }
    }

    const year = $('#year');
    if (year) year.textContent = String(CURRENT_YEAR);
  }

  /* ==========================================================================
     PROCESS — RENDERING (pinned horizontal track)
     ========================================================================== */
  const PROCESS_TONES = ['violet', 'lime', 'sky', 'coral', 'amber'];

  const PROCESS_VISUALS = {
    wonder: () => `<div class="pv pv-wonder">
        <span class="pv-orbit o1"></span>
        <span class="pv-orbit o2"></span>
        <span class="pv-orbit o3"></span>
        <span class="pv-node n1"></span>
        <span class="pv-node n2"></span>
        <span class="pv-qmark">?</span>
        <div class="pv-core">${icon('spark')}</div>
        <span class="pv-q q1">how?</span>
        <span class="pv-q q2">what if?</span>
        <span class="pv-q q3">why not?</span>
      </div>`,
    sketch: () => `<div class="pv pv-sketch">
        <div class="pv-paper">
          <span class="pv-paper-tag">idea_v1.sketch</span>
          <svg class="pv-sketch-svg" viewBox="0 0 300 150" aria-hidden="true">
            <rect x="16" y="30" width="92" height="58" rx="9" class="sk-box"/>
            <rect x="128" y="30" width="72" height="26" rx="7" class="sk-box"/>
            <rect x="128" y="62" width="72" height="26" rx="7" class="sk-box sk-dash"/>
            <rect x="220" y="30" width="64" height="58" rx="9" class="sk-box sk-accent"/>
            <path d="M108 59h20" class="sk-arrow"/>
            <path d="M200 44c8 0 12-1 20-1M200 74c8 0 12 1 20 11" class="sk-arrow"/>
            <path d="M22 108h58M22 122h96M22 136h44" class="sk-line"/>
            <path d="M244 104l16 16m0-16-16 16" class="sk-x"/>
          </svg>
        </div>
        <span class="pv-pencil"><i></i></span>
      </div>`,
    build: () => `<div class="pv pv-build">
        <div class="pv-editor">
          <div class="pv-editor-bar"><span class="pv-dots"><i></i><i></i><i></i></span><span class="pv-editor-file">app.js</span></div>
          <div class="pv-editor-body">
            <span class="pv-line" style="--w:46%;--c:#67d8f7"></span>
            <span class="pv-line" style="--w:72%;--c:#c9f75b;--indent:14px"></span>
            <span class="pv-line" style="--w:54%;--c:#a78bfa;--indent:14px"></span>
            <span class="pv-line" style="--w:64%;--c:#f4f1e9;--indent:28px"></span>
            <span class="pv-line" style="--w:36%;--c:#ff8a65;--indent:14px"></span>
            <span class="pv-line pv-caret" style="--w:24%;--c:#67d8f7"></span>
          </div>
        </div>
        <div class="pv-blocks">
          <span class="pv-block is-done">idea</span>
          <span class="pv-block is-done">code</span>
          <span class="pv-block is-on">fix</span>
          <span class="pv-block">ship</span>
        </div>
      </div>`,
    break: () => `<div class="pv pv-break">
        <span class="pv-glitch g1"></span>
        <span class="pv-glitch g2"></span>
        <div class="pv-error">
          <div class="pv-error-bar"><span class="pv-dots pv-dots-coral"><i></i><i></i><i></i></span><span>error.log</span></div>
          <div class="pv-error-body">
            <span class="pv-err-line is-err"><b>✕</b> TypeError: undefined is not a function</span>
            <span class="pv-err-line is-dim">at build (app.js:42)</span>
            <span class="pv-err-line is-dim">at tryAgain (habit.js:01)</span>
            <span class="pv-err-line is-ok"><b>✓</b> found it. fixed it. learned it.</span>
          </div>
        </div>
        <span class="pv-warn">!</span>
      </div>`,
    ship: () => `<div class="pv pv-ship">
        <span class="pv-launch l1"></span>
        <span class="pv-launch l2"></span>
        <span class="pv-launch l3"></span>
        <span class="pv-trail"><i></i><i></i><i></i></span>
        <span class="pv-plane">${icon('send')}</span>
        <span class="pv-ship-pill"><b></b>v1.0 shipped</span>
        <span class="pv-conf c1"></span><span class="pv-conf c2"></span>
        <span class="pv-conf c3"></span><span class="pv-conf c4"></span>
      </div>`
  };

  function processCardHTML(step, index) {
    const tone = PROCESS_TONES.includes(step && step.tone) ? step.tone : PROCESS_TONES[index % PROCESS_TONES.length];
    const key = step && typeof step.visual === 'string' && Object.prototype.hasOwnProperty.call(PROCESS_VISUALS, step.visual)
      ? step.visual
      : 'wonder';
    return `<article class="process-card" data-tone="${tone}" data-step="${index}">
        <span class="process-card-no" aria-hidden="true">${escapeHTML(step && step.no || pad(index + 1))}</span>
        <div class="process-card-top">
          <span class="process-card-kicker">${escapeHTML(step && step.kicker || '')}</span>
          <span class="process-card-dot" aria-hidden="true"></span>
        </div>
        <div class="process-visual" aria-hidden="true">${PROCESS_VISUALS[key]()}</div>
        <h3 class="process-card-title">${escapeHTML(step && step.title || '')}</h3>
        <p class="process-card-text">${escapeHTML(step && step.text || '')}</p>
        <span class="process-card-tag">${icon('spark')}${escapeHTML(step && step.tag || '')}</span>
      </article>`;
  }

  function processCtaHTML() {
    return `<article class="process-card process-card--cta" data-tone="lime">
        <span class="process-card-no" aria-hidden="true">✦</span>
        <div class="process-card-top">
          <span class="process-card-kicker">Let's connect</span>
          <span class="process-card-dot" aria-hidden="true"></span>
        </div>
        <div class="process-cta-art" aria-hidden="true">
          <span class="process-cta-ring r1"></span>
          <span class="process-cta-ring r2"></span>
          <span class="process-cta-ring r3"></span>
          ${icon('spark')}
        </div>
        <h3 class="process-card-title">Open to feedback</h3>
        <p class="process-card-text">I'm always up for a conversation about networks, security or this portfolio — feedback, peer learning and student collaborations are welcome.</p>
        <a href="#contact" class="btn btn-primary btn-sm process-cta-btn"><span>Get in touch</span>${icon('arrow-up-right')}</a>
      </article>`;
  }

  function renderProcess() {
    const track = $('#process-track');
    const section = $('#process');
    if (!track || !section) return;
    const steps = arr(PROCESS.steps).filter((step) => step && typeof step === 'object');
    if (!steps.length) {
      section.hidden = true;
      return;
    }
    track.innerHTML = steps.map(processCardHTML).join('') + processCtaHTML();
    const dots = $('#process-dots');
    if (dots) {
      dots.innerHTML = steps.map((step, index) =>
        `<button class="process-dot" type="button" data-step="${index}" aria-label="Go to step ${pad(index + 1)}: ${escapeHTML(step.title || '')}">` +
        `<span class="process-dot-no">${escapeHTML(step.no || pad(index + 1))}</span>` +
        `<span class="process-dot-label">${escapeHTML(step.title || '')}</span></button>`
      ).join('');
    }
    const total = $('#process-total');
    if (total) total.textContent = pad(steps.length);
  }

  /* ==========================================================================
     MANIFESTO — RENDERING (word-by-word illumination)
     ========================================================================== */
  const manifestoState = { section: null, words: [] };

  function renderManifesto() {
    const container = $('#manifesto-text');
    const section = $('#manifesto');
    if (!container || !section) return;
    manifestoState.section = section;
    const raw = String(MANIFESTO.text || '').trim();
    if (!raw) {
      manifestoState.words = [];
      return;
    }
    const words = [];
    // Text between *asterisks* becomes the italic accent phrase.
    raw.split('*').forEach((segment, index) => {
      const accent = index % 2 === 1;
      segment.split(/\s+/).filter(Boolean).forEach((word) => words.push({ word, accent }));
    });
    if (!words.length) return;
    container.innerHTML = words.map((item) =>
      `<span class="mw${item.accent ? ' mw--accent' : ''}">${escapeHTML(item.word)}</span>`
    ).join(' ');
    manifestoState.words = $$('.mw', container);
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
     PROJECT VAULT — DATA
     ========================================================================== */
  let customProjects = [];
  let activeFilter = 'All';
  let searchQuery = '';
  let editingProjectId = null;
  let pendingDeleteId = null;

  function normalizeBuiltInProject(raw, index) {
    if (!raw || typeof raw !== 'object') return null;
    const title = String(raw.title || 'Untitled project').trim();
    const id = String(raw.id || `project-${index + 1}`).trim();
    const short = String(raw.short || raw.tagline || '').trim();
    const category = String(raw.category || 'Other').trim() || 'Other';
    const rawYear = Number(raw.year);
    const year = Number.isInteger(rawYear) && rawYear > 0 ? String(rawYear) : String(CURRENT_YEAR);
    return {
      id,
      title,
      category,
      year,
      cover: BUILT_IN_COVERS.includes(raw.cover) ? raw.cover : (BUILT_IN_COVERS[index] || 'planner'),
      theme: '',
      featured: Boolean(raw.featured),
      badge: String(raw.badge || '').trim(),
      meta: String(raw.meta || '').trim(),
      custom: false,
      tagline: String(raw.tagline || '').trim(),
      short: short || 'A project from my first year.',
      overview: String(raw.overview || short || '').trim(),
      problem: String(raw.problem || '').trim(),
      builtTitle: String(raw.builtTitle || '').trim(),
      built: splitLines(raw.built).slice(0, 10),
      learnedTitle: String(raw.learnedTitle || '').trim(),
      learned: splitLines(raw.learned).slice(0, 10),
      tags: splitTags(raw.tags).slice(0, 8),
      image: safeImage(raw.image),
      thumb: safeImage(raw.thumb),
      coverImage: safeImage(raw.coverImage),
      imageAlt: String(raw.imageAlt || '').trim(),
      imageCaption: String(raw.imageCaption || '').trim(),
      galleryTitle: String(raw.galleryTitle || '').trim(),
      gallery: arr(raw.gallery).map((item) => {
        if (!item || typeof item !== 'object') return null;
        const src = safeImage(item.src || item.image);
        if (!src) return null;
        const alt = String(item.alt || '').trim().slice(0, 180);
        const caption = String(item.caption || alt).trim().slice(0, 180);
        return { src, alt, caption };
      }).filter(Boolean).slice(0, 12),
      github: safeUrl(raw.github),
      demo: safeUrl(raw.demo),
      demoLabel: String(raw.demoLabel || '').trim()
    };
  }

  function normalizeCustomProject(raw) {
    if (!raw || typeof raw !== 'object') return null;
    const title = String(raw.title || '').trim().slice(0, 48);
    if (!title) return null;
    const rawYear = Number(raw.year);
    const year = Number.isInteger(rawYear) && rawYear >= 2000 && rawYear <= 2100 ? String(rawYear) : String(CURRENT_YEAR);
    const short = String(raw.short || '').trim().slice(0, 160) || 'A project added from my vault.';
    const overview = String(raw.overview || '').trim().slice(0, 1600);
    const rawId = typeof raw.id === 'string' ? raw.id.trim().slice(0, 80) : '';
    return {
      id: rawId,
      title,
      category: CATEGORY_ORDER.includes(raw.category) ? raw.category : 'Other',
      year,
      cover: 'custom',
      theme: PROJECT_THEMES.includes(raw.theme) ? raw.theme : 'lime',
      featured: false,
      custom: true,
      tagline: String(raw.tagline || '').trim(),
      short,
      overview,
      problem: '',
      built: splitLines(raw.built).slice(0, 10),
      learned: splitLines(raw.learned).slice(0, 10),
      tags: splitTags(raw.tags).slice(0, 8),
      github: safeUrl(raw.github),
      demo: safeUrl(raw.demo)
    };
  }

  const builtInProjects = arr(DATA.projects).map(normalizeBuiltInProject).filter(Boolean);

  function makeProjectId() {
    const taken = new Set([...builtInProjects.map((item) => item.id), ...customProjects.map((item) => item.id)]);
    let id = '';
    do {
      id = `custom-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
    } while (taken.has(id));
    return id;
  }

  function loadCustomProjects() {
    const stored = storage.get(STORAGE.customProjects, null);
    if (!stored) return [];
    let parsed;
    try {
      parsed = JSON.parse(stored);
    } catch (error) {
      return [];
    }
    if (!Array.isArray(parsed)) return [];
    const seen = new Set(builtInProjects.map((item) => item.id));
    const result = [];
    parsed.forEach((item) => {
      const project = normalizeCustomProject(item);
      if (!project) return;
      let id = project.id;
      if (!id || seen.has(id)) {
        do {
          id = makeProjectId();
        } while (seen.has(id));
      }
      project.id = id;
      seen.add(id);
      result.push(project);
    });
    return result;
  }

  customProjects = loadCustomProjects();

  function allProjects() {
    return [...builtInProjects, ...customProjects];
  }

  function findProject(id) {
    return allProjects().find((project) => project.id === id) || null;
  }

  function persistCustomProjects() {
    return storage.set(STORAGE.customProjects, JSON.stringify(customProjects));
  }

  /* ==========================================================================
     PROJECT VAULT — COVER ART
     ========================================================================== */
  const coverKey = (project) => (project.custom ? 'custom' : (BUILT_IN_COVERS.includes(project.cover) ? project.cover : 'planner'));

  function coverThemeClass(project) {
    if (!project.custom) return `cover-${coverKey(project)}`;
    return `cover-custom theme-${PROJECT_THEMES.includes(project.theme) ? project.theme : 'lime'}`;
  }

  function coverArtClass(project) {
    return project.custom ? 'art-custom' : `art-${coverKey(project)}`;
  }

  function getInitials(title) {
    const words = String(title || '').trim().split(/\s+/).filter(Boolean);
    const firstLetters = words.slice(0, 2).map((word) => {
      const chars = Array.from(word);
      return chars.find((char) => (char.toUpperCase() !== char.toLowerCase()) || /[0-9]/.test(char)) || '';
    }).join('');
    if (firstLetters) return Array.from(firstLetters.toUpperCase()).slice(0, 2).join('');
    const compact = Array.from(String(title || 'P').replace(/[^A-Za-z0-9]/g, ''));
    return (compact.slice(0, 2).join('') || 'P').toUpperCase();
  }

  function coverArtPlanner() {
    return `<div class="cover-art art-planner">
      <div class="mini-window">
        <div class="mini-bar"><span class="mini-dots"><i></i><i></i><i></i></span><span class="mini-title">portfolio / secp1513</span></div>
        <div class="mini-body">
          <div class="mini-heading"><span>Portfolio build</span><span class="mini-pill">live</span></div>
          <div class="mini-task done"><span class="mini-check">✓</span><span>Research SECP1513 topics</span><em>2h</em></div>
          <div class="mini-task done"><span class="mini-check">✓</span><span>Build Project Vault</span><em>3h</em></div>
          <div class="mini-task active"><span class="mini-check"></span><span>Keep adding projects</span><em>now</em></div>
        </div>
      </div>
      <div class="mini-ring" aria-hidden="true"><span>92%</span></div>
    </div>`;
  }

  function coverArtOrbit() {
    return `<div class="cover-art art-orbit">
      <div class="orbit-wrap" aria-hidden="true">
        <span class="o-ring o-r1"></span><span class="o-ring o-r2"></span><span class="o-ring o-r3"></span>
        <div class="o-core"><small>Red flags</small><strong>4</strong></div>
        <span class="o-planet o-p1">!</span><span class="o-planet o-p2">?</span><span class="o-planet o-p3">@</span>
      </div>
      <div class="orbit-stats" aria-hidden="true">
        <div class="orbit-stat"><small>Sender</small><i style="--w:84%"></i></div>
        <div class="orbit-stat"><small>Link</small><i style="--w:56%"></i></div>
        <div class="orbit-stat"><small>Urgency</small><i style="--w:38%"></i></div>
      </div>
    </div>`;
  }

  function coverArtAlgo() {
    const heights = [38, 56, 44, 72, 62, 88, 52, 78, 94, 64];
    const highlighted = new Set([4, 5]);
    const sorted = new Set([7, 8, 9]);
    const bars = heights.map((height, index) => {
      const cls = sorted.has(index) ? 'sorted' : (highlighted.has(index) ? 'hl' : '');
      return `<i${cls ? ` class="${cls}"` : ''} style="--h:${height}%"></i>`;
    }).join('');
    return `<div class="cover-art art-algo">
      <div class="algo-window">
        <div class="algo-head"><span><i class="algo-dot"></i>subnet-lab</span><code>IPv4 /26</code></div>
        <div class="algo-bars" aria-hidden="true">${bars}</div>
        <div class="algo-foot" aria-hidden="true"><span><b></b>network</span><span><b></b>host</span><span class="algo-count">62 usable hosts</span></div>
      </div>
    </div>`;
  }

  function coverArtLibrary() {
    return `<div class="cover-art art-library">
      <div class="book-stack" aria-hidden="true">
        <span class="book b1"></span><span class="book b2"></span><span class="book b3"></span>
        <span class="book b4"></span><span class="book b5"></span>
        <span class="book-label">notes · locked</span>
      </div>
      <div class="art-terminal" aria-hidden="true">
        <span class="term-line"><b>&gt;</b>vault list</span>
        <span class="term-line dim">note-01 · locked</span>
        <span class="term-line dim">note-02 · hashed</span>
        <span class="term-line ok">✓ 3 notes locked</span>
      </div>
    </div>`;
  }

  function coverArtCampus() {
    return `<div class="cover-art art-campus">
      <svg class="campus-map" viewBox="0 0 320 172" aria-hidden="true">
        <g class="map-grid">
          <line x1="40" y1="0" x2="40" y2="172"/><line x1="100" y1="0" x2="100" y2="172"/><line x1="160" y1="0" x2="160" y2="172"/><line x1="220" y1="0" x2="220" y2="172"/><line x1="280" y1="0" x2="280" y2="172"/>
          <line x1="0" y1="36" x2="320" y2="36"/><line x1="0" y1="86" x2="320" y2="86"/><line x1="0" y1="136" x2="320" y2="136"/>
        </g>
        <path class="map-street" d="M8 118 C 70 100, 96 58, 170 72 S 262 122, 312 96"/>
        <path class="map-street" d="M42 14 C 64 60, 110 86, 128 168"/>
        <path class="map-street" d="M190 8 C 180 64, 220 110, 228 168"/>
        <path class="map-route" d="M46 134 C 78 112, 82 76, 122 86 S 186 116, 214 84 S 248 40, 274 38"/>
        <circle class="map-node" cx="46" cy="134" r="5"/>
        <circle class="map-node-end" cx="274" cy="38" r="6"/>
        <circle class="map-pulse" cx="274" cy="38" r="7"/>
        <text class="map-label" x="18" y="160">Core router</text>
        <text class="map-label" x="230" y="68">Student VLAN</text>
      </svg>
      <span class="campus-chip"><b></b>3 VLANs · 4 subnets</span>
    </div>`;
  }

  function coverArtPoster(project) {
    const image = safeImage(project.image);
    return `<div class="cover-art art-poster">
      <div class="poster-copy">
        <span class="poster-kicker"><i></i>SECP1513 · Talk 1</span>
        <strong class="poster-headline">From developer<br>to <em>CEO.</em></strong>
        <span class="poster-tag">Tech × Business</span>
      </div>
      ${image ? `<figure class="poster-sheet"><img src="${escapeHTML(image)}" alt="" decoding="async"></figure>` : ''}
    </div>`;
  }

  function coverArtNewsletter(project) {
    const image = safeImage(project.image);
    return `<div class="cover-art art-newsletter">
      <div class="newsletter-copy">
        <span class="newsletter-kicker"><i></i>SECP1513 · 9 Dec 2026</span>
        <strong class="newsletter-headline">Future career<br>for <em>CS/IT.</em></strong>
        <span class="newsletter-tag">Newsletter · AI × Career</span>
      </div>
      ${image ? `<figure class="newsletter-sheet"><img src="${escapeHTML(image)}" alt="" decoding="async"></figure>` : ''}
    </div>`;
  }

  function coverArtIot(project) {
    const image = safeImage(project.coverImage) || safeImage(project.image);
    return `<div class="cover-art art-iot">
      <div class="iot-copy">
        <span class="iot-kicker"><i></i>SECP1513 · Talk 3.0</span>
        <strong class="iot-headline">IoT in<br><em>action.</em></strong>
        <span class="iot-tag">Report · IoT · AeroPod</span>
      </div>
      ${image ? `<figure class="iot-sheet"><img src="${escapeHTML(image)}" alt="" decoding="async"></figure>` : ''}
    </div>`;
  }

  function coverArtHardware(project) {
    const image = safeImage(project.coverImage) || safeImage(project.image);
    return `<div class="cover-art art-hardware">
      <div class="hardware-copy">
        <span class="hardware-kicker"><i></i>SECP1513 · Workshop</span>
        <strong class="hardware-headline">Hands-on<br><em>hardware.</em></strong>
        <span class="hardware-tag">PC Assembly · 3 Nov 2026</span>
      </div>
      ${image ? `<figure class="hardware-frame">
        <img src="${escapeHTML(image)}" alt="" decoding="async">
        <span class="hardware-status">BIOS ✓</span>
      </figure>` : ''}
    </div>`;
  }

  function coverArtVideo(project) {
    const thumb = safeImage(project.thumb) || safeImage(project.image);
    return `<div class="cover-art art-video">
      <div class="video-copy">
        <span class="video-kicker"><i></i>SECP1513 · NALI 2026</span>
        <strong class="video-headline">Human–AI synergy in <em>pedagogy.</em></strong>
        <span class="video-tag">Video · Group 7</span>
      </div>
      ${thumb ? `<figure class="video-frame">
        <img src="${escapeHTML(thumb)}" alt="" decoding="async">
        <span class="video-play" aria-hidden="true"><i></i></span>
        <span class="video-bar" aria-hidden="true"><i></i></span>
      </figure>` : ''}
    </div>`;
  }

  function coverArtCustom(project) {
    const initials = escapeHTML(getInitials(project.title));
    const note = `${project.year ? `${escapeHTML(String(project.year))} · ` : ''}added by you`;
    return `<div class="cover-art art-custom">
      <span class="custom-ring cr1"></span><span class="custom-ring cr2"></span>
      <span class="custom-code">&lt;/built&gt;</span>
      <span class="custom-initials">${initials}</span>
      <span class="custom-note">${note}</span>
    </div>`;
  }

  function coverArtMarkup(project) {
    switch (coverKey(project)) {
      case 'orbit': return coverArtOrbit();
      case 'algo': return coverArtAlgo();
      case 'library': return coverArtLibrary();
      case 'campus': return coverArtCampus();
      case 'poster': return coverArtPoster(project);
      case 'newsletter': return coverArtNewsletter(project);
      case 'iot': return coverArtIot(project);
      case 'hardware': return coverArtHardware(project);
      case 'video': return coverArtVideo(project);
      case 'custom': return coverArtCustom(project);
      default: return coverArtPlanner();
    }
  }

  /* ==========================================================================
     PROJECT VAULT — RENDERING + FILTERS
     ========================================================================== */
  function renderTags(tags, limit = 8) {
    return arr(tags).slice(0, limit).map((tag) => `<span class="project-tag">${escapeHTML(tag)}</span>`).join('');
  }

  function projectCardHTML(project, index, wide) {
    const title = escapeHTML(project.title);
    const cover = coverThemeClass(project);
    const artClass = coverArtClass(project);
    const safeId = escapeHTML(project.id);
    const github = safeUrl(project.github);
    const demo = safeUrl(project.demo);
    const demoLabel = project.demoLabel || 'Open live demo';
    const demoAria = project.demoLabel ? `${demoLabel}: ${title}` : `Open live demo of ${title}`;
    const badge = project.badge || (project.featured ? 'Featured' : project.category);
    const tags = renderTags(project.tags, 4);
    const externalLinks = [
      github ? `<a class="icon-btn" href="${escapeHTML(github)}" target="_blank" rel="noopener noreferrer" aria-label="${title} on GitHub (opens in a new tab)" title="View on GitHub">${icon('github')}</a>` : '',
      demo ? `<a class="icon-btn" href="${escapeHTML(demo)}" target="_blank" rel="noopener noreferrer" aria-label="${escapeHTML(demoAria)} (opens in a new tab)" title="${escapeHTML(demoLabel)}">${icon('external')}</a>` : ''
    ].join('');
    const ownerActions = project.custom
      ? `<button class="icon-btn" type="button" data-action="edit" data-id="${safeId}" aria-label="Edit ${title}" title="Edit project">${icon('edit')}</button>` +
        `<button class="icon-btn icon-btn--danger" type="button" data-action="delete" data-id="${safeId}" aria-label="Delete ${title}" title="Delete project">${icon('trash')}</button>`
      : '';
    const metaRight = project.custom
      ? '<span class="project-owned">Yours</span>'
      : `<span>${escapeHTML(project.year)}</span>`;

    return `<article class="project-card${wide ? ' project-card--wide' : ''}" style="--i:${index}" data-project-id="${safeId}">
      <button class="project-cover ${cover}" type="button" data-action="open" data-id="${safeId}" aria-label="View the ${title} case study">
        <span class="cover-badge">${escapeHTML(badge)}</span>
        <span class="cover-year">${escapeHTML(project.year)}</span>
        ${coverArtMarkup(project)}
        <span class="cover-arrow" aria-hidden="true">${icon('arrow-up-right')}</span>
      </button>
      <div class="project-body">
        <div class="project-meta">
          <span class="project-meta-left"><span class="project-cat-dot" aria-hidden="true"></span>${escapeHTML(project.category)}${project.featured ? ' · Featured' : ''}</span>
          ${metaRight}
        </div>
        <button class="project-title-btn" type="button" data-action="open" data-id="${safeId}">
          <span>${title}</span>${icon('arrow-up-right')}
        </button>
        <p class="project-desc">${escapeHTML(project.short)}</p>
        <div class="project-tags">${tags}</div>
        <div class="project-footer">
          <button class="project-link" type="button" data-action="open" data-id="${safeId}">
            <span>View case study</span>${icon('arrow-right')}
          </button>
          <div class="project-actions">${externalLinks}${ownerActions}</div>
        </div>
      </div>
    </article>`;
  }

  function emptyStateHTML() {
    const query = searchQuery.trim();
    const filterText = activeFilter !== 'All' ? activeFilter : '';
    let detail = 'Nothing matches your current filters. Try another keyword or clear the filters to see the whole vault.';
    if (query && filterText) detail = `No projects in ${filterText} match “${query}”. Try another keyword or clear the filters.`;
    else if (query) detail = `No projects match “${query}”. Try a different keyword or clear the search.`;
    else if (filterText) detail = `There are no projects in ${filterText} yet. Clear the filter to see the rest of the vault.`;
    return `<div class="projects-empty">
      <div class="empty-art" aria-hidden="true">${icon('search')}</div>
      <h3>No projects found</h3>
      <p>${escapeHTML(detail)}</p>
      <button class="btn btn-primary btn-sm" type="button" data-action="clear-filters">
        ${icon('close')}<span>Clear filters</span>
      </button>
    </div>`;
  }

  function getVisibleProjects() {
    const query = searchQuery.trim().toLowerCase();
    const terms = query ? query.split(/\s+/).filter(Boolean) : [];
    return allProjects().filter((project) => {
      if (activeFilter !== 'All' && project.category !== activeFilter) return false;
      if (!terms.length) return true;
      const haystack = [project.title, project.short, project.overview, project.tagline, project.category, ...arr(project.tags)]
        .join(' ').toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });
  }

  function rebuildFilters() {
    const container = $('#project-filters');
    if (!container) return;
    const all = allProjects();
    const counts = new Map();
    all.forEach((project) => counts.set(project.category, (counts.get(project.category) || 0) + 1));

    const categories = CATEGORY_ORDER.filter((category) => counts.has(category));
    counts.forEach((count, category) => {
      if (!CATEGORY_ORDER.includes(category)) categories.push(category);
    });
    if (activeFilter !== 'All' && !counts.has(activeFilter)) activeFilter = 'All';

    const pills = [{ name: 'All', count: all.length }, ...categories.map((category) => ({ name: category, count: counts.get(category) || 0 }))];
    container.innerHTML = pills.map((pill) => {
      const isActive = pill.name === activeFilter;
      return `<button class="filter-pill${isActive ? ' is-active' : ''}" type="button" data-filter="${escapeHTML(pill.name)}" aria-pressed="${isActive ? 'true' : 'false'}">` +
        `${escapeHTML(pill.name)}<span class="pill-count">${pill.count}</span></button>`;
    }).join('');
  }

  function updateFilterStates() {
    $$('#project-filters .filter-pill').forEach((button) => {
      const isActive = button.dataset.filter === activeFilter;
      button.classList.toggle('is-active', isActive);
      button.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });
  }

  function updateProjectCountLabels(shown) {
    const total = totalProjectCount();
    const label = $('#project-count');
    if (label) label.textContent = `Showing ${shown} of ${total} project${total === 1 ? '' : 's'}`;
  }

  function renderProjects() {
    const grid = $('#projects-grid');
    if (!grid) return;
    const isFiltered = activeFilter !== 'All' || searchQuery.trim() !== '';
    const visible = getVisibleProjects();
    grid.classList.toggle('is-filtered', isFiltered);
    if (!visible.length) {
      grid.innerHTML = emptyStateHTML();
    } else {
      grid.innerHTML = visible.map((project, index) => projectCardHTML(project, index, Boolean(project.featured) && !isFiltered)).join('');
    }
    updateProjectCountLabels(visible.length);
  }

  function animateProjectStat() {
    const target = totalProjectCount();
    $$('[data-stat="projects"]').forEach((el) => {
      const padLength = Number(el.dataset.pad) || 0;
      const previous = Number(el.dataset.current !== undefined ? el.dataset.current : el.dataset.count) || 0;
      el.dataset.count = String(target);
      if (el.dataset.counted === '1' && !prefersReduced()) {
        animateNumber(el, previous, target, 520, 0, padLength);
        const wrapper = el.closest('.stat-value');
        if (wrapper) {
          wrapper.classList.remove('is-bumping');
          void wrapper.offsetWidth;
          wrapper.classList.add('is-bumping');
        }
      } else {
        el.textContent = formatNumber(target, padLength);
        el.dataset.current = String(target);
      }
    });
  }

  function refreshVault() {
    rebuildFilters();
    renderProjects();
    animateProjectStat();
  }

  function clearFilters(moveFocus = false) {
    activeFilter = 'All';
    searchQuery = '';
    const search = $('#project-search');
    if (search) search.value = '';
    updateFilterStates();
    renderProjects();
    if (moveFocus) {
      const activePill = $('#project-filters .filter-pill.is-active');
      if (activePill) activePill.focus({ preventScroll: true });
    }
  }

  /* ==========================================================================
     PROJECT DETAIL MODAL
     ========================================================================== */
  function projectModalHTML(project) {
    const title = escapeHTML(project.title);
    const cover = coverThemeClass(project);
    const safeId = escapeHTML(project.id);
    const github = safeUrl(project.github);
    const demo = safeUrl(project.demo);
    const demoLabel = project.demoLabel || 'Open live demo';
    const built = arr(project.built);
    const learned = arr(project.learned);
    const tags = arr(project.tags);
    const image = safeImage(project.image);
    const imageAlt = project.imageAlt || project.title || '';
    const gallery = arr(project.gallery).filter((item) => item && item.src);
    const gallerySection = gallery.length > 1
      ? `<figure class="pm-gallery">
          <div class="pm-gallery-grid">
            ${gallery.map((item) => `<a class="pm-gallery-item" href="${escapeHTML(item.src)}" target="_blank" rel="noopener noreferrer" aria-label="Open full-size photo: ${escapeHTML(item.caption || item.alt || project.title)}">
              <span class="pm-gallery-thumb"><img src="${escapeHTML(item.src)}" alt="${escapeHTML(item.alt || item.caption || project.title)}" decoding="async"></span>
              <span class="pm-gallery-copy"><span>${escapeHTML(item.caption || item.alt || 'Workshop photo')}</span>${icon('arrow-up-right')}</span>
            </a>`).join('')}
          </div>
          <figcaption class="pm-gallery-cap">
            <span>${escapeHTML(project.galleryTitle || 'Photo gallery')} · ${gallery.length} photos</span>
            <span>Select a photo to open full size</span>
          </figcaption>
        </figure>`
      : '';
    const imageFigure = image
      ? `<figure class="pm-figure">
          <a class="pm-figure-frame" href="${escapeHTML(image)}" target="_blank" rel="noopener noreferrer" aria-label="Open the full-resolution image in a new tab">
            <img src="${escapeHTML(image)}" alt="${escapeHTML(imageAlt)}" decoding="async">
          </a>
          <figcaption class="pm-figure-caption">
            <span>${escapeHTML(project.imageCaption || imageAlt)}</span>
            <a href="${escapeHTML(image)}" target="_blank" rel="noopener noreferrer">Open full size${icon('arrow-up-right')}</a>
          </figcaption>
        </figure>`
      : '';
    const figureSection = gallerySection || imageFigure;

    const problemSection = project.problem
      ? `<div class="pm-section pm-section--wide"><h3>The problem</h3><p>${escapeHTML(project.problem)}</p></div>`
      : '';
    const builtSection = built.length
      ? `<div class="pm-section"><h3>${escapeHTML(project.builtTitle || 'What I built')}</h3><ul class="pm-list">${built.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul></div>`
      : '';
    const learnedSection = learned.length
      ? `<div class="pm-section"><h3>${escapeHTML(project.learnedTitle || 'What I learned')}</h3><ul class="pm-list">${learned.map((item) => `<li>${escapeHTML(item)}</li>`).join('')}</ul></div>`
      : '';
    const tagsSection = tags.length
      ? `<div class="pm-section pm-section--wide"><h3>Tech &amp; tags</h3><div class="project-tags">${renderTags(tags, 12)}</div></div>`
      : '';

    const links = [
      github ? `<a class="btn btn-primary btn-sm" href="${escapeHTML(github)}" target="_blank" rel="noopener noreferrer">${icon('github')}<span>View on GitHub</span>${icon('arrow-up-right')}</a>` : '',
      demo ? `<a class="btn btn-ghost btn-sm" href="${escapeHTML(demo)}" target="_blank" rel="noopener noreferrer">${icon('external')}<span>${escapeHTML(demoLabel)}</span>${icon('arrow-up-right')}</a>` : ''
    ].join('');
    const fallbackNote = project.custom
      ? '<span class="pm-note">No links yet — edit this project anytime to add a repo or live demo.</span>'
      : '<span class="pm-note">Coursework &amp; side project — source and live link coming soon.</span>';
    const ownerButtons = project.custom
      ? `<div class="pm-footer-right">
          <button class="btn btn-ghost btn-sm" type="button" data-action="edit-project" data-id="${safeId}">${icon('edit')}<span>Edit</span></button>
          <button class="btn btn-ghost btn-sm" type="button" data-action="delete-project" data-id="${safeId}">${icon('trash')}<span>Delete</span></button>
        </div>`
      : '';

    const badge = project.badge || (project.custom ? 'Your project' : (project.featured ? 'Featured project' : project.category));
    const metaContext = project.meta || (project.custom ? 'Added by you' : (project.featured ? 'SECP1513 portfolio' : 'Learning project'));

    return `<div class="pm-cover ${cover}">
        <span class="cover-badge">${escapeHTML(badge)}</span>
        <span class="cover-year">${escapeHTML(project.year)}</span>
        ${coverArtMarkup(project)}
      </div>
      <div class="pm-body">
        <div class="pm-meta">
          <span>${escapeHTML(project.category)}</span><span class="dot"></span>
          <span>${escapeHTML(project.year)}</span><span class="dot"></span>
          <span>${escapeHTML(metaContext)}</span>
          ${project.custom ? '<span class="owned">In your vault</span>' : ''}
        </div>
        <h2 class="pm-title" id="project-modal-title">${title}</h2>
        ${project.tagline ? `<p class="pm-tagline">${escapeHTML(project.tagline)}</p>` : ''}
        <p class="pm-overview">${escapeHTML(project.overview || project.short)}</p>
        ${figureSection}
        <div class="pm-grid">${problemSection}${builtSection}${learnedSection}${tagsSection}</div>
        <div class="pm-footer">
          <div class="pm-footer-left">${links || fallbackNote}</div>
          ${ownerButtons}
        </div>
      </div>`;
  }

  function openProjectModal(id) {
    const project = findProject(id);
    if (!project) {
      toast('That project could not be found. It may have been deleted.', 'error');
      return;
    }
    const dialog = $('#project-modal');
    const content = $('#project-modal-content');
    if (!dialog || !content) return;
    content.innerHTML = projectModalHTML(project);
    openDialog(dialog, $('.modal-close', dialog));
  }

  /* ==========================================================================
     FORM VALIDATION HELPERS
     ========================================================================== */
  function setFieldError(input, errorEl, message) {
    if (!input) return;
    const field = input.closest('.field');
    if (!field) return;
    const error = errorEl || field.querySelector('.field-error');
    if (message) {
      field.classList.add('has-error');
      if (error) error.textContent = message;
      input.setAttribute('aria-invalid', 'true');
    } else {
      field.classList.remove('has-error');
      if (error) error.textContent = '';
      input.removeAttribute('aria-invalid');
    }
  }

  function clearFormErrors(form) {
    if (!form) return;
    $$('.field.has-error', form).forEach((field) => {
      field.classList.remove('has-error');
      const error = field.querySelector('.field-error');
      if (error) error.textContent = '';
      $$('input, textarea, select', field).forEach((input) => input.removeAttribute('aria-invalid'));
    });
  }

  function clearEditedFieldError(event) {
    const target = event.target;
    if (!(target instanceof Element)) return;
    const field = target.closest('.field.has-error');
    if (field) setFieldError(target, field.querySelector('.field-error'), '');
  }

  /* ==========================================================================
     PROJECT FORM (ADD / EDIT)
     ========================================================================== */
  function setSubmitButton(button, iconName, label) {
    if (!button) return;
    button.innerHTML = `${icon(iconName)}<span>${escapeHTML(label)}</span>`;
  }

  function openProjectForm(project = null) {
    const dialog = $('#project-form-modal');
    const form = $('#project-form');
    if (!dialog || !form) return;
    const editing = Boolean(project && project.custom);
    editingProjectId = editing ? project.id : null;

    form.reset();
    clearFormErrors(form);

    const heading = $('#project-form-title');
    const eyebrow = $('#project-form-eyebrow');
    const submit = $('#project-submit');
    const setValue = (selector, value) => {
      const field = $(selector);
      if (field) field.value = value;
    };

    if (editing) {
      if (eyebrow) eyebrow.textContent = 'Project vault · editing';
      if (heading) heading.textContent = 'Edit project';
      setSubmitButton(submit, 'check', 'Save changes');
      setValue('#pf-id', project.id);
      setValue('#pf-title', project.title);
      const category = $('#pf-category');
      if (category) category.value = CATEGORY_ORDER.includes(project.category) ? project.category : 'Other';
      setValue('#pf-year', project.year);
      setValue('#pf-short', project.short);
      setValue('#pf-overview', project.overview);
      setValue('#pf-built', arr(project.built).join('\n'));
      setValue('#pf-learned', arr(project.learned).join('\n'));
      setValue('#pf-tags', arr(project.tags).join(', '));
      setValue('#pf-github', project.github || '');
      setValue('#pf-demo', project.demo || '');
      const radios = $$('input[name="theme"]', form);
      const chosen = radios.find((radio) => radio.value === project.theme) || radios[0];
      if (chosen) chosen.checked = true;
    } else {
      if (eyebrow) eyebrow.textContent = 'Project vault';
      if (heading) heading.textContent = 'Add a project';
      setSubmitButton(submit, 'plus', 'Add to vault');
      setValue('#pf-id', '');
      setValue('#pf-year', String(CURRENT_YEAR));
      const category = $('#pf-category');
      if (category) category.value = 'Web';
      const radios = $$('input[name="theme"]', form);
      radios.forEach((radio) => { radio.checked = radio.value === 'lime'; });
    }

    openDialog(dialog, $('#pf-title'));
  }

  function validateProjectForm() {
    const form = $('#project-form');
    if (!form) return null;
    clearFormErrors(form);

    const titleInput = $('#pf-title');
    const categoryInput = $('#pf-category');
    const yearInput = $('#pf-year');
    const shortInput = $('#pf-short');
    const overviewInput = $('#pf-overview');
    const builtInput = $('#pf-built');
    const learnedInput = $('#pf-learned');
    const tagsInput = $('#pf-tags');
    const githubInput = $('#pf-github');
    const demoInput = $('#pf-demo');
    const invalid = [];

    const fail = (input, message) => {
      setFieldError(input, null, message);
      invalid.push(input);
    };

    const title = titleInput ? titleInput.value.trim() : '';
    if (!title) fail(titleInput, 'Add a project title.');
    else if (title.length < 2) fail(titleInput, 'The title needs at least 2 characters.');

    const categoryValue = categoryInput ? categoryInput.value : 'Other';
    const category = CATEGORY_ORDER.includes(categoryValue) ? categoryValue : 'Other';

    let year = String(CURRENT_YEAR);
    const yearRaw = yearInput ? yearInput.value.trim() : '';
    if (yearRaw) {
      const yearNumber = Number(yearRaw);
      if (!/^\d{4}$/.test(yearRaw) || !Number.isInteger(yearNumber) || yearNumber < 2000 || yearNumber > 2100) {
        fail(yearInput, 'Enter a year between 2000 and 2100.');
      } else {
        year = String(yearNumber);
      }
    }

    const short = shortInput ? shortInput.value.trim().slice(0, 160) : '';
    if (!short) fail(shortInput, 'Add a short description.');
    else if (short.length < 10) fail(shortInput, 'Write at least 10 characters so it is clear what the project does.');

    const tags = splitTags(tagsInput ? tagsInput.value : '').slice(0, 8);
    if (!tags.length) fail(tagsInput, 'Add at least one tag, separated by commas (e.g. Python, CSS).');

    const githubRaw = githubInput ? githubInput.value.trim() : '';
    let github = '';
    if (githubRaw) {
      github = safeUrl(githubRaw);
      if (!github) fail(githubInput, 'Use a full URL starting with http:// or https://.');
    }

    const demoRaw = demoInput ? demoInput.value.trim() : '';
    let demo = '';
    if (demoRaw) {
      demo = safeUrl(demoRaw);
      if (!demo) fail(demoInput, 'Use a full URL starting with http:// or https://.');
    }

    if (invalid.length) {
      invalid[0].focus({ preventScroll: false });
      return null;
    }

    const checkedTheme = $$('input[name="theme"]', form).find((radio) => radio.checked);
    const theme = checkedTheme && PROJECT_THEMES.includes(checkedTheme.value) ? checkedTheme.value : 'lime';

    return {
      title: title.slice(0, 48),
      category,
      year,
      short,
      overview: overviewInput ? overviewInput.value.trim().slice(0, 1600) : '',
      built: splitLines(builtInput ? builtInput.value : '').slice(0, 10).map((line) => line.slice(0, 240)),
      learned: splitLines(learnedInput ? learnedInput.value : '').slice(0, 10).map((line) => line.slice(0, 240)),
      tags,
      github,
      demo,
      theme
    };
  }

  function handleProjectSubmit(event) {
    event.preventDefault();
    const data = validateProjectForm();
    if (!data) return;

    const existing = editingProjectId ? customProjects.find((project) => project.id === editingProjectId) : null;
    const project = {
      id: existing ? existing.id : makeProjectId(),
      title: data.title,
      category: data.category,
      year: data.year,
      cover: 'custom',
      theme: data.theme,
      featured: false,
      custom: true,
      tagline: existing ? existing.tagline || '' : '',
      short: data.short,
      overview: data.overview,
      problem: existing ? existing.problem || '' : '',
      built: data.built,
      learned: data.learned,
      tags: data.tags,
      github: data.github,
      demo: data.demo
    };

    if (existing) {
      customProjects = customProjects.map((item) => (item.id === existing.id ? project : item));
    } else {
      customProjects.unshift(project);
    }
    const saved = persistCustomProjects();

    editingProjectId = null;
    activeFilter = 'All';
    searchQuery = '';
    const search = $('#project-search');
    if (search) search.value = '';
    finishCloseDialog($('#project-form-modal'));
    refreshVault();

    if (saved) {
      toast(existing ? `Changes saved to “${project.title}”.` : `Added “${project.title}” to your vault.`);
    } else {
      toast(existing
        ? `Changes kept for this session, but browser storage is unavailable.`
        : `“${project.title}” is in your vault for this session only — browser storage is unavailable.`, 'error');
    }
  }

  /* ==========================================================================
     DELETE CONFIRMATION
     ========================================================================== */
  function openDeleteConfirm(id) {
    const project = findProject(id);
    if (!project || !project.custom) {
      toast('Only projects you added can be removed from this browser.', 'error');
      return;
    }
    pendingDeleteId = project.id;
    const text = $('#confirm-text');
    if (text) text.textContent = `“${project.title}” will be removed from your local vault. This can't be undone.`;
    openDialog($('#confirm-modal'), $('#confirm-cancel'));
  }

  function handleConfirmDelete() {
    const project = customProjects.find((item) => item.id === pendingDeleteId);
    if (!project) {
      finishCloseDialog($('#confirm-modal'));
      pendingDeleteId = null;
      return;
    }
    customProjects = customProjects.filter((item) => item.id !== project.id);
    const saved = persistCustomProjects();
    finishCloseDialog($('#confirm-modal'));
    pendingDeleteId = null;
    refreshVault();
    toast(saved
      ? `Deleted “${project.title}” from your vault.`
      : `“${project.title}” was removed for this session, but browser storage could not be updated.`, saved ? 'success' : 'error');
    const addButton = $('#add-project-btn');
    if (addButton) addButton.focus({ preventScroll: true });
  }

  /* ==========================================================================
     VAULT EVENT WIRING
     ========================================================================== */
  function initVault() {
    rebuildFilters();
    renderProjects();

    const filters = $('#project-filters');
    if (filters) {
      filters.addEventListener('click', (event) => {
        const pill = event.target instanceof Element ? event.target.closest('.filter-pill') : null;
        if (!pill) return;
        const next = pill.dataset.filter || 'All';
        if (next === activeFilter) return;
        activeFilter = next;
        updateFilterStates();
        renderProjects();
      });
    }

    const search = $('#project-search');
    if (search) {
      search.addEventListener('input', () => {
        searchQuery = search.value;
        renderProjects();
      });
    }

    const addButton = $('#add-project-btn');
    if (addButton) addButton.addEventListener('click', () => openProjectForm(null));

    const grid = $('#projects-grid');
    if (grid) {
      grid.addEventListener('click', (event) => {
        const trigger = event.target instanceof Element ? event.target.closest('[data-action]') : null;
        if (!trigger || !grid.contains(trigger)) return;
        const action = trigger.dataset.action;
        const id = trigger.dataset.id;
        if (action === 'open') openProjectModal(id);
        else if (action === 'edit') {
          const project = findProject(id);
          if (project && project.custom) openProjectForm(project);
        } else if (action === 'delete') openDeleteConfirm(id);
        else if (action === 'clear-filters') clearFilters(true);
      });
    }

    const timelineItems = $('#timeline-items');
    if (timelineItems) {
      timelineItems.addEventListener('click', (event) => {
        const trigger = event.target instanceof Element ? event.target.closest('[data-action="open"][data-id]') : null;
        if (!trigger || !timelineItems.contains(trigger)) return;
        openProjectModal(trigger.dataset.id);
      });
    }

    const modalContent = $('#project-modal-content');
    if (modalContent) {
      modalContent.addEventListener('click', (event) => {
        const trigger = event.target instanceof Element ? event.target.closest('[data-action]') : null;
        if (!trigger) return;
        const action = trigger.dataset.action;
        const id = trigger.dataset.id;
        if (action === 'edit-project') {
          const project = findProject(id);
          finishCloseDialog($('#project-modal'));
          if (project && project.custom) openProjectForm(project);
        } else if (action === 'delete-project') {
          finishCloseDialog($('#project-modal'));
          openDeleteConfirm(id);
        }
      });
    }

    const form = $('#project-form');
    if (form) {
      form.addEventListener('submit', handleProjectSubmit);
      form.addEventListener('input', clearEditedFieldError);
      form.addEventListener('change', clearEditedFieldError);
    }
    // Handle the submit button directly as well: some sandboxed previews block
    // native form submission, which would otherwise swallow the submit event.
    const projectSubmit = $('#project-submit');
    if (projectSubmit) {
      projectSubmit.addEventListener('click', (event) => {
        event.preventDefault();
        handleProjectSubmit(event);
      });
    }

    const confirmDelete = $('#confirm-delete');
    if (confirmDelete) confirmDelete.addEventListener('click', handleConfirmDelete);
    const confirmCancel = $('#confirm-cancel');
    if (confirmCancel) confirmCancel.addEventListener('click', () => closeDialog($('#confirm-modal')));

    initSurprise();
  }

  /* ==========================================================================
     SURPRISE ME — open a random project from the vault
     ========================================================================== */
  let surpriseBusy = false;
  let lastSurpriseId = '';

  function initSurprise() {
    const button = $('#surprise-btn');
    if (!button) return;
    button.addEventListener('click', () => {
      if (surpriseBusy) return;
      const visible = getVisibleProjects();
      if (!visible.length) {
        toast('No projects match your filters — clear them, then try Surprise me.', 'error');
        return;
      }
      let pool = visible;
      if (pool.length > 1) {
        const withoutLast = pool.filter((project) => project.id !== lastSurpriseId);
        if (withoutLast.length) pool = withoutLast;
      }
      const pick = pool[Math.floor(Math.random() * pool.length)];
      if (!pick) return;
      lastSurpriseId = pick.id;
      surpriseBusy = true;
      button.classList.add('is-shuffling');
      button.setAttribute('aria-busy', 'true');
      window.setTimeout(() => {
        button.classList.remove('is-shuffling');
        button.removeAttribute('aria-busy');
        surpriseBusy = false;
        openProjectModal(pick.id);
      }, prefersReduced() ? 0 : 380);
    });
  }

  /* ==========================================================================
     CONTACT FORM + COPY EMAIL
     ========================================================================== */
  function validateContactForm() {
    const form = $('#contact-form');
    if (!form) return null;
    clearFormErrors(form);

    const nameInput = $('#contact-name');
    const emailInput = $('#contact-email');
    const messageInput = $('#contact-message');
    const invalid = [];
    const fail = (input, errorSelector, message) => {
      setFieldError(input, $(errorSelector), message);
      invalid.push(input);
    };

    const name = nameInput ? nameInput.value.trim() : '';
    if (!name) fail(nameInput, '#err-name', 'Please enter your name.');
    else if (name.length < 2) fail(nameInput, '#err-name', 'Your name needs at least 2 characters.');

    const email = emailInput ? emailInput.value.trim() : '';
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
    if (!email) fail(emailInput, '#err-email', 'Please enter your email address.');
    else if (!emailPattern.test(email)) fail(emailInput, '#err-email', 'That email does not look right — try name@example.com.');

    const message = messageInput ? messageInput.value.trim() : '';
    if (!message) fail(messageInput, '#err-message', 'Please write a short message.');
    else if (message.length < 10) fail(messageInput, '#err-message', 'Tell me a little more — at least 10 characters.');

    if (invalid.length) {
      invalid[0].focus();
      return null;
    }
    return { name, email, message };
  }

  function handleContactSubmit(event) {
    event.preventDefault();
    const feedback = $('#contact-feedback');
    const data = validateContactForm();
    if (!data) {
      if (feedback) {
        feedback.hidden = true;
        feedback.textContent = '';
      }
      return;
    }

    const email = String(PROFILE.email || '').trim();
    const brand = PROFILE.brand || 'portfolio';
    const subject = `Hello from ${data.name} — via ${brand}`;
    const body = `${data.message}\n\n— ${data.name}\n${data.email}`;
    const mailto = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    if (feedback) {
      feedback.hidden = false;
      feedback.textContent = `Thanks, ${data.name}! Your email app should open with the message ready to send. If nothing happens, email ${email} directly.`;
    }

    const link = document.createElement('a');
    link.href = mailto;
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    link.remove();
    toast('Opening your email app with the message ready to send…');
  }

  function initContact() {
    const form = $('#contact-form');
    if (form) {
      form.addEventListener('submit', handleContactSubmit);
      form.addEventListener('input', clearEditedFieldError);
    }
    // Direct click handling keeps the form usable in sandboxed previews that
    // block native form submission before the submit event can fire.
    const contactSubmit = $('#contact-submit');
    if (contactSubmit) {
      contactSubmit.addEventListener('click', (event) => {
        event.preventDefault();
        handleContactSubmit(event);
      });
    }

    $$('[data-copy-email]').forEach((button) => {
      button.addEventListener('click', async () => {
        const email = String(PROFILE.email || '').trim();
        if (!email) return;
        let copied = false;
        try {
          if (navigator.clipboard && window.isSecureContext) {
            await navigator.clipboard.writeText(email);
            copied = true;
          }
        } catch (error) {
          copied = false;
        }
        if (!copied) {
          try {
            const helper = document.createElement('textarea');
            helper.value = email;
            helper.setAttribute('readonly', '');
            helper.style.position = 'fixed';
            helper.style.top = '-1000px';
            helper.style.opacity = '0';
            document.body.appendChild(helper);
            helper.select();
            copied = document.execCommand('copy');
            helper.remove();
          } catch (error) {
            copied = false;
          }
        }
        if (!copied) {
          toast(`Could not copy automatically — the email is ${email}`, 'error');
          return;
        }
        button.classList.add('is-copied');
        button.setAttribute('aria-label', 'Email address copied');
        button.setAttribute('title', 'Email address copied');
        window.setTimeout(() => {
          button.classList.remove('is-copied');
          button.setAttribute('aria-label', 'Copy email address');
          button.setAttribute('title', 'Copy email address');
        }, 1900);
        toast('Email address copied to your clipboard.');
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
     PROCESS — PINNED HORIZONTAL SCROLL + NATIVE SWIPE FALLBACK
     ========================================================================== */
  const processState = {
    pinned: false,
    distance: 0,
    cards: [],
    stepCards: [],
    centers: [],
    active: -1,
    activeCard: -1
  };

  function setProcessStep(index) {
    const label = $('#process-step');
    if (label) label.textContent = pad(index + 1);
    $$('#process-dots .process-dot').forEach((dot, i) => {
      const on = i === index;
      dot.classList.toggle('is-active', on);
      if (on) dot.setAttribute('aria-current', 'step');
      else dot.removeAttribute('aria-current');
    });
    processState.active = index;
  }

  // Card centres in the horizontal coordinate space of #process-track-wrap.
  // In pinned mode scrollLeft is 0, so this equals track coordinates.
  function measureProcessCenters(cards) {
    const wrap = $('#process-track-wrap');
    if (!wrap || !cards.length) return [];
    const wrapRect = wrap.getBoundingClientRect();
    const scrollLeft = wrap.scrollLeft || 0;
    return cards.map((card) => {
      const rect = card.getBoundingClientRect();
      return rect.left - wrapRect.left + scrollLeft + rect.width / 2;
    });
  }

  function updateProcessProgressUi(progress) {
    const fill = $('#process-progress-fill');
    if (fill) fill.style.transform = `scaleX(${progress.toFixed(4)})`;
    const progressEl = $('#process-progress');
    if (progressEl) progressEl.setAttribute('aria-valuenow', String(Math.round(progress * 100)));
  }

  function highlightProcessCard(index) {
    if (index === processState.activeCard) return;
    processState.activeCard = index;
    processState.cards.forEach((card, i) => card.classList.toggle('is-active', i === index));
  }

  function nearestProcessStep(reading) {
    let active = 0;
    let best = Infinity;
    processState.stepCards.forEach((card, index) => {
      const center = processState.centers[index] || 0;
      const delta = Math.abs(center - reading);
      if (delta < best) {
        best = delta;
        active = index;
      }
    });
    return active;
  }

  function updateProcessOnScroll(y, vh) {
    if (!processState.pinned) return;
    const section = $('#process');
    const track = $('#process-track');
    const wrap = $('#process-track-wrap');
    if (!section || !track || !wrap) return;
    const cards = processState.cards;
    if (!cards.length) return;

    const rect = section.getBoundingClientRect();
    const range = Math.max(1, section.offsetHeight - vh);
    const progress = clamp(-rect.top / range, 0, 1);
    const offset = processState.distance * progress;
    track.style.transform = `translate3d(${(-offset).toFixed(2)}px, 0px, 0px)`;

    const wrapWidth = Math.max(1, wrap.clientWidth || window.innerWidth || 1);
    const halfWidth = wrapWidth / 2;
    const reading = offset + wrapWidth * 0.42;

    let activeCard = 0;
    let bestCard = Infinity;
    cards.forEach((card, index) => {
      const center = processState.centers[index] || 0;
      const delta = Math.abs(center - reading);
      if (delta < bestCard) {
        bestCard = delta;
        activeCard = index;
      }
      const relative = clamp((center - offset - halfWidth) / halfWidth, -1, 1);
      card.style.setProperty('--shift', relative.toFixed(3));
    });
    highlightProcessCard(activeCard);

    // Active step = the step card nearest the reading line.
    const active = nearestProcessStep(reading);
    if (active !== processState.active) setProcessStep(active);

    updateProcessProgressUi(progress);
  }

  // Horizontal swipe/scroll fallback (tablets, phones, reduced motion).
  function updateProcessOnWrapScroll() {
    if (processState.pinned) return;
    const wrap = $('#process-track-wrap');
    if (!wrap || !processState.stepCards.length) return;
    const wrapWidth = Math.max(1, wrap.clientWidth || 1);
    const reading = wrap.scrollLeft + wrapWidth * 0.42;

    let activeCard = 0;
    let bestCard = Infinity;
    processState.cards.forEach((card, index) => {
      const center = processState.centers[index] || 0;
      const delta = Math.abs(center - reading);
      if (delta < bestCard) {
        bestCard = delta;
        activeCard = index;
      }
    });
    highlightProcessCard(activeCard);

    const active = nearestProcessStep(reading);
    if (active !== processState.active) setProcessStep(active);

    const max = Math.max(1, wrap.scrollWidth - wrapWidth);
    updateProcessProgressUi(clamp(wrap.scrollLeft / max, 0, 1));
  }

  function setProcessStaticUi(hint) {
    const label = $('#process-hint');
    if (label) label.textContent = hint;
    const section = $('#process');
    const track = $('#process-track');
    const wrap = $('#process-track-wrap');
    if (section) section.style.height = '';
    if (track) track.style.transform = '';
    processState.pinned = false;
    processState.distance = 0;
    processState.active = -1;
    processState.activeCard = -1;
    if (wrap) wrap.scrollLeft = 0;
    processState.cards.forEach((card) => {
      card.classList.remove('is-active');
      card.style.removeProperty('--shift');
    });
    processState.centers = measureProcessCenters(processState.cards);
    setProcessStep(0);
    processState.stepCards.forEach((card, index) => card.classList.toggle('is-active', index === 0));
    updateProcessProgressUi(0);
  }

  function setupProcessPin() {
    const section = $('#process');
    const track = $('#process-track');
    const wrap = $('#process-track-wrap');
    if (!section || !track || section.hidden) return;
    const cards = $$('.process-card', track);
    const stepCards = cards.filter((card) => !card.classList.contains('process-card--cta'));
    processState.cards = cards;
    processState.stepCards = stepCards;
    if (!cards.length) return;

    const canPin = !prefersReduced()
      && window.innerWidth >= 1024
      && window.innerHeight >= 640;
    if (!canPin) {
      section.classList.remove('is-pinned');
      setProcessStaticUi('Swipe through the steps');
      requestScrollTick();
      return;
    }

    section.classList.add('is-pinned');
    track.style.transform = 'translate3d(0px, 0px, 0px)';
    if (wrap) wrap.scrollLeft = 0;

    const wrapWidth = Math.max(1, (wrap && wrap.clientWidth) || window.innerWidth);
    const trackWidth = track.scrollWidth;
    const distance = Math.max(0, trackWidth - wrapWidth);
    if (distance < 120) {
      section.classList.remove('is-pinned');
      setProcessStaticUi('Swipe through the steps');
      requestScrollTick();
      return;
    }

    const vh = window.innerHeight;
    const factor = 0.92;
    const height = Math.round(vh + distance * factor);
    section.style.height = `${height}px`;
    processState.pinned = true;
    processState.distance = distance;
    processState.active = -1;
    processState.activeCard = -1;
    processState.centers = measureProcessCenters(cards);
    const hint = $('#process-hint');
    if (hint) hint.textContent = String(PROCESS.hint || 'Keep scrolling to move the track');
    updateProcessOnScroll(window.scrollY || window.pageYOffset || 0, vh);
    requestScrollTick();
  }

  function initProcess() {
    const section = $('#process');
    const dots = $('#process-dots');
    if (!section) return;

    onScrollFrame((y, vh) => updateProcessOnScroll(y, vh));
    const wrap = $('#process-track-wrap');
    if (wrap) wrap.addEventListener('scroll', updateProcessOnWrapScroll, { passive: true });

    if (dots) {
      dots.addEventListener('click', (event) => {
        const button = event.target instanceof Element ? event.target.closest('.process-dot') : null;
        if (!button) return;
        const index = Number(button.dataset.step);
        if (!Number.isFinite(index)) return;
        const wrapWidth = Math.max(1, (wrap && wrap.clientWidth) || window.innerWidth);

        if (processState.pinned) {
          if (!processState.centers[index]) return;
          const scrollY = window.scrollY || window.pageYOffset || 0;
          const sectionTop = section.getBoundingClientRect().top + scrollY;
          const targetOffset = clamp(processState.centers[index] - wrapWidth * 0.42, 0, processState.distance);
          const p = processState.distance > 0 ? targetOffset / processState.distance : 0;
          const range = Math.max(1, section.offsetHeight - window.innerHeight);
          window.scrollTo({ top: sectionTop + p * range, behavior: prefersReduced() ? 'auto' : 'smooth' });
        } else if (wrap) {
          if (!processState.centers.length) processState.centers = measureProcessCenters(processState.cards);
          const center = processState.centers[index];
          if (center == null) return;
          const left = clamp(center - wrapWidth * 0.42, 0, Math.max(0, wrap.scrollWidth - wrapWidth));
          wrap.scrollTo({ left, behavior: prefersReduced() ? 'auto' : 'smooth' });
        }
      });
    }

    let resizeRaf = 0;
    const scheduleSetup = () => {
      if (resizeRaf) window.cancelAnimationFrame(resizeRaf);
      resizeRaf = window.requestAnimationFrame(() => {
        resizeRaf = 0;
        setupProcessPin();
      });
    };
    window.addEventListener('resize', scheduleSetup);
    if (window.matchMedia) {
      const pinQuery = window.matchMedia('(min-width: 1024px)');
      if (typeof pinQuery.addEventListener === 'function') pinQuery.addEventListener('change', scheduleSetup);
    }
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(scheduleSetup).catch(() => {});
    }
    setupProcessPin();
  }

  /* ==========================================================================
     MANIFESTO — SCROLL-LINKED WORD ILLUMINATION
     ========================================================================== */
  function updateManifestoOnScroll() {
    const section = manifestoState.section;
    const words = manifestoState.words;
    if (!section || !words.length || !section.classList.contains('is-scrolly')) return;
    const rect = section.getBoundingClientRect();
    const vh = window.innerHeight || 1;
    const range = Math.max(1, rect.height - vh);
    const progress = clamp(-rect.top / range, 0, 1);
    const total = words.length;
    const spread = 3.4;
    const pos = Math.min(1, progress / 0.86) * Math.max(0, total - 1 + spread);
    for (let i = 0; i < total; i += 1) {
      const value = clamp((pos - i) / spread, 0, 1);
      words[i].style.setProperty('--w', value.toFixed(3));
    }
    section.classList.toggle('is-started', progress > 0.02);
    section.classList.toggle('is-complete', progress > 0.9);
  }

  function setupManifesto() {
    const section = manifestoState.section;
    if (!section) return;
    const words = manifestoState.words;
    const enabled = !prefersReduced() && words.length > 0;
    section.classList.toggle('is-scrolly', enabled);
    section.classList.remove('is-started', 'is-complete');
    if (!enabled) words.forEach((word) => word.style.setProperty('--w', '1'));
    requestScrollTick();
  }

  function initManifesto() {
    if (!manifestoState.section) return;
    onScrollFrame(updateManifestoOnScroll);
    setupManifesto();
  }

  /* ==========================================================================
     SCROLL-REACTIVE MARQUEE
     ========================================================================== */
  let marqueeController = null;

  function initScrollMarquee() {
    const wrap = $('#scroll-marquee');
    if (!wrap) return;
    const rows = $$('.scroll-marquee-row', wrap).map((row, index) => {
      const inner = $('.scroll-marquee-inner', row);
      const group = $('.scroll-marquee-group', inner);
      if (!inner || !group) return null;
      // Two extra copies keep the loop seamless in both directions.
      while (inner.children.length < 3) {
        const clone = group.cloneNode(true);
        clone.setAttribute('aria-hidden', 'true');
        inner.appendChild(clone);
      }
      return {
        inner,
        group,
        dir: Number(row.dataset.dir) === 1 ? 1 : -1,
        speed: Number(row.dataset.speed) || 0.65,
        width: 1,
        offset: index * 160
      };
    }).filter(Boolean);
    if (!rows.length) return;

    const measure = () => {
      rows.forEach((row) => {
        row.width = Math.max(1, row.group.getBoundingClientRect().width || row.width);
      });
    };
    measure();
    if (document.fonts && document.fonts.ready && typeof document.fonts.ready.then === 'function') {
      document.fonts.ready.then(measure).catch(() => {});
    }
    window.addEventListener('resize', measure);

    let visible = false;
    let rafId = 0;
    let last = 0;
    let boost = 0;

    const apply = () => {
      const skew = clamp(boost * -0.085, -2.4, 2.4).toFixed(2);
      rows.forEach((row) => {
        const x = ((row.offset % row.width) + row.width) % row.width;
        row.inner.style.transform = `translate3d(${(-x).toFixed(2)}px, 0, 0) skewX(${skew}deg)`;
      });
    };

    const frame = (now) => {
      rafId = 0;
      if (!visible || prefersReduced() || document.hidden) return;
      const dt = Math.min(50, Math.max(8, now - last)) / 16.667;
      last = now;
      const target = clamp(scrollBus.velocity * 0.55, -34, 34);
      boost += (target - boost) * 0.16;
      scrollBus.velocity *= 0.72;
      rows.forEach((row) => {
        row.offset += (row.dir * row.speed + boost * 0.9) * dt;
      });
      apply();
      rafId = window.requestAnimationFrame(frame);
    };

    const start = () => {
      if (rafId || prefersReduced() || !visible) return;
      last = performance.now();
      rafId = window.requestAnimationFrame(frame);
    };
    const stop = () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      rafId = 0;
    };

    apply();

    if ('IntersectionObserver' in window) {
      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          visible = entry.isIntersecting;
          if (visible) start();
          else stop();
        });
      }, { rootMargin: '12% 0px' });
      observer.observe(wrap);
    } else {
      visible = true;
      start();
    }

    marqueeController = { start, stop, measure };
  }

  /* ==========================================================================
     KEYBOARD SHORTCUTS
     ========================================================================== */
  function initShortcuts() {
    const search = $('#project-search');
    document.addEventListener('keydown', (event) => {
      if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
      const target = event.target;
      const typing = target instanceof Element && (target.matches('input, textarea, select') || target.isContentEditable);
      const dialogOpen = Boolean($('dialog.modal[open]'));

      if (event.key === '/' && !typing && !dialogOpen) {
        event.preventDefault();
        if (document.body.classList.contains('menu-open')) setMobileMenu(false);
        if (search) {
          if (document.activeElement !== search) {
            search.scrollIntoView({ block: 'center', behavior: prefersReduced() ? 'auto' : 'smooth' });
          }
          search.focus({ preventScroll: true });
          search.select();
        }
      } else if (event.key === 'Escape' && search && document.activeElement === search && search.value) {
        search.value = '';
        searchQuery = '';
        renderProjects();
      }
    });
  }

  /* ==========================================================================
     MOTION PREFERENCE CHANGES
     ========================================================================== */
  function initMotionPreference() {
    if (typeof motionQuery.addEventListener !== 'function') return;
    motionQuery.addEventListener('change', () => {
      const reduced = prefersReduced();
      if (reduced) {
        revealAll();
        if (document.body.classList.contains('menu-open')) setMobileMenu(false);
      }
      setupProcessPin();
      setupManifesto();
      if (marqueeController) {
        if (reduced) marqueeController.stop();
        else marqueeController.start();
      }
      requestScrollTick();
    });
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
    renderProcess();
    renderManifesto();

    initVault();
    initTheme();
    initDialogs();
    initContact();
    initMobileMenu();
    initReveals();
    initSkillAnimations();
    initCursor();
    initPointerEffects();
    initTilt();
    initPhotoTilt();
    initScrollFx();
    initProcess();
    initManifesto();
    initScrollMarquee();
    initApproachCycle();
    initCanvas();
    initShortcuts();
    initMotionPreference();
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
