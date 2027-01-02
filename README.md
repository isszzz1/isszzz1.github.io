# isz.dev — Professional Development Portfolio

A polished, responsive, animation-rich **Professional Development Portfolio** for **Muhammad Iskandar Zulkarnain** ("isz") — a first-year Bachelor of Computer Science (Computer Networks and Security) with Honours student at Universiti Teknologi Malaysia. It is built for **SECP1513 Technology and Information System** with plain HTML, CSS and JavaScript: no build step, no frameworks, no external requests. It ships with the original **dark-first lime** look (plus a light theme toggle) and includes a **Project Vault** where you can add, edit and delete your own projects right in the browser.

> **Editable sample content:** the six built-in projects are real coursework and workshop work — this live portfolio itself, Assignment 1 (a video for New Academia Learning Innovation (NALI) 2026), Assignment 2 (an infographic based on SECP1513 Industry Talk 1 with AR Mechatronics PLT), the PC Assembly Workshop (a hands-on hardware session on 3 November 2026), Assignment 3 (an academic report on TIS Webinar – Industry Talk 3.0, “IoT in Action: Connecting Technology to Real-World Solutions”, with AeroGreen Asia Sdn. Bhd.) and Assignment 4 (a newsletter based on the SECP1513 talk by Ts. Nor Faiz Bin Muhammad Noor, Bintara Solutions Sdn Bhd). The skill percentages, the practice-hours and topic stats, the timeline milestones and the "Beyond the classroom" interests are illustrative sample content to replace with your real coursework and reflections. The background card shows the built-in monogram portrait until you add a real photo. Update these in `data.js` before submitting or publishing.

---

## Quick start

1. Open **`index.html`** in any modern browser (double-click it — no server needed).
2. To publish, upload the whole folder to GitHub Pages, Netlify, Vercel, Cloudflare Pages or any static host. There is nothing to compile.

Optional local server (only if you prefer `http://`):

```powershell
# from this folder, if you have Python installed
python -m http.server 8000
# then visit http://localhost:8000
```

---

## Make it yours

Almost all content lives in **`data.js`** inside `window.PORTFOLIO_DATA`:

| Section | What to edit |
| --- | --- |
| `profile` | Full name, `shortName` ("isz"), brand, `portfolioTitle` ("Professional Development Portfolio" — used in the browser tab title), role, availability, email, typing `roles`, social links, hero stats (`value`, `pad`, `suffix`, `label`). The `projects` stat updates automatically. |
| `hero` | Headline lines, accent word, intro lead, and the syntax-highlighted code card lines. |
| `about` | Lead paragraph, body, quote, `background` card (kicker, title, accent, lead, body, photo, `photoAlt`, `photoCaption`, facts), proof facts, "Currently" card, focus list, Explore/Design/Build/Reflect steps, "Beyond the classroom" interests. |
| `skills` | Core skill bars (`level` is 0–100), toolbox groups, coursework chips, "Learning now" items (`level` is 0–100). |
| `projects` | The built-in showcase projects. Each needs `id`, `title`, `category`, `year`, `cover`, `featured`, `tagline`, `short`, `overview`, `problem`, `built`, `learned`, `tags`, `github`, `demo`. Optional extras: `badge` (cover label override), `meta` (modal context line), `builtTitle` / `learnedTitle` (section headings), `demoLabel` (button label for the `demo` link, default "Open live demo"), and `image`, `imageAlt`, `imageCaption` to showcase a deliverable — the image is used for the `poster`, `newsletter` and `iot` cover art and shown in the case-study modal with an "Open full size" link. `thumb` supplies the video still for the `video` cover art (it falls back to `image`), and `coverImage` supplies the image for the `iot` and `hardware` cover art (it falls back to `image`). `gallery` is an optional array of `{ src, alt, caption }` photos shown as a clickable gallery in the case-study modal (with an optional `galleryTitle`); each photo opens full size in a new tab. |
| `process` | The "My development cycle" section: kicker, title, accent word, intro, scroll hint, and the five steps (`no`, `title`, `kicker`, `tone`, `visual`, `text`, `tag`). Built-in visuals: `wonder`, `sketch`, `build`, `break`, `ship`. |
| `manifesto` | Eyebrow label ("Professional statement"), scroll hint, the statement text (wrap words in `*asterisks*` for the italic accent phrase) and the signoff (full name + `@isz`). |
| `journey` | Orbit card text, "On the desk" list and timeline milestones (`current: true` highlights the active one). |
| `contact` | Title, accent phrase, paragraph, form note. The email address itself comes from `profile.email`. |

Built-in cover art options for `projects[].cover`: `planner`, `orbit`, `algo`, `library`, `campus`, `poster`, `newsletter`, `video`, `iot`, `hardware` (the cover art labels are themed for the portfolio, phishing awareness, subnetting practice, secure notes, campus networking, the Assignment 2 infographic poster, the Assignment 4 newsletter, the Assignment 1 NALI 2026 video, the Assignment 3 IoT in Action report and the PC Assembly Workshop respectively). Custom project categories are `Web`, `Networking`, `Security`, `Systems` and `Other`. Set `github` or `demo` to a full `https://` URL to show its button; leave `""` to hide it, and set `demoLabel` when the demo link is not a live demo (for example, a PDF). Timeline milestones accept an optional `link: { label, projectId }` that opens that project's case-study modal.

### Adding your photo

The background card (`#background`) uses the built-in dark/lime monogram poster at `assets/images/isz-portrait.svg` by default. To use your own picture:

1. Save your photo as `assets/images/isz-portrait.jpg` (a portrait crop, roughly 4:5, works best).
2. In `data.js`, set `about.background.photo` to `"assets/images/isz-portrait.jpg"`.
3. Update `photoAlt` and `photoCaption` if you like. If the image fails to load, the monogram poster is shown automatically.

**Colours, fonts and spacing** are CSS custom properties at the top of `styles.css` (`:root` for the dark theme, `html[data-theme="light"]` for the light theme). Fonts are bundled locally in `assets/fonts/` — Syne (display), DM Sans (body), JetBrains Mono (labels) and Instrument Serif italic (accents) — with no Google Fonts or CDN calls.

---

## The Project Vault

- **Built-in projects** come from `data.js` and are shown to every visitor. They cannot be edited or deleted from the page — edit `data.js` to change them.
- **Your projects** are added with the **Add project** button. They are saved in this browser under the localStorage key:

  ```text
  portfolio.vault.projects.v1
  ```

  Added projects appear instantly, update the project count, stat and category filters, and survive page reloads and browser restarts. Each custom project gets an auto-generated cover (initials, rings, a colour theme you choose) and its own case-study modal.
- **Edit** or **Delete** buttons appear on your own cards (and inside their detail view). Deleting asks for confirmation first.
- **Surprise me** opens a random project from whatever is currently visible (after search and filters).
- Storage is **local to this browser and device** — it is not synced or sent anywhere. Clearing site data, using private/incognito mode, or switching browsers will hide your custom projects. To make a project permanent for all visitors, copy it into the `projects` array in `data.js`.
- Each custom project stores its **theme** (cover colour), while `featured` is reserved for built-in projects.

---

## What's included

- **Dark-first lime theme** with a working light theme toggle. The choice is saved as `portfolio.theme` and applied before first paint; the browser `theme-color` meta follows the active theme.
- **Background section** with a tilting portrait card, floating code/year/spark stickers, full name intro, quick facts and an "ID · ISZ-01" badge.
- Animated preloader, scroll progress bar, custom cursor (fine pointers), magnetic buttons, spotlight cards, 3D-tilt hero code window, typed role switcher, animated particle-network canvas, and auto-rotating "approach" steps.
- Scroll-reveal sections, animated counters and skill bars, marquee ticker, orbiting "first year" card and a scroll-linked journey timeline.
- **Fixed chapter rail** (wide screens, 1360px+) with live scroll percentage and jump-to-section dots.
- **"My development cycle" process section**: a pinned horizontal track driven by vertical scroll on desktop (1024px+ wide, 640px+ tall), with progress bar, step HUD, clickable step dots and active-card highlighting. On tablets and phones it becomes a native swipe track with snap scrolling.
- **Scroll-reactive marquee** whose rows drift at different speeds and directions as you scroll.
- **Scroll-linked professional statement** where words illuminate one by one as you scroll through the pinned panel, ending with the full-name signoff.
- Project Vault with live search (matches titles, descriptions, overviews, categories and tags), category filter pills with counts, friendly empty state, detail modals, and validated add/edit/delete flows.
- Fully responsive layouts for desktop, tablet and phone, plus a mobile slide-down menu.
- Accessible details: skip link, semantic headings, native `<dialog>` modals with focus handling, labelled icon buttons, inline form errors with `aria-invalid`, visible focus styles, and full `prefers-reduced-motion` support (pinned/scroll-jacked sections fall back to static layouts, the rail is hidden, and all content shows immediately).
- Works straight from the file system (`file://`) with no network connection. Contact form opens the visitor's email app via `mailto:` with a pre-filled subject and body — there is no backend. The copy-email button uses the Clipboard API with a fallback.

### Keyboard shortcuts

| Key | Action |
| --- | --- |
| `/` | Jump to the project search box |
| `Esc` | Close an open dialog or mobile menu; clear project search while focused |
| `Tab` / `Shift+Tab` | Move through links, filters and dialogs |

---

## Files

```text
index.html          Page markup, SVG icon sprite, dialogs, forms
styles.css          Theme tokens, layouts, components, animations, responsive + reduced-motion rules
data.js             All editable portfolio content (profile, sections, built-in projects)
app.js              Rendering, vault, forms, modals, theme, motion and interaction logic
favicon.svg         Site icon
assets/fonts/       Locally hosted variable fonts (Syne, DM Sans, JetBrains Mono, Instrument Serif)
assets/images/      Background portrait (isz-portrait.svg, the built-in monogram poster), the Assignment 1 video still and group photo (assignment-1-video-thumb.jpg, assignment-1-group-photo.jpg), the Assignment 2 infographic (assignment-2-infographic.jpg), the PC Assembly Workshop photos (pc-assembly-group.jpg, pc-assembly-build.jpg, pc-assembly-inside.jpg, pc-assembly-motherboard.jpg, pc-assembly-hdd.jpg, pc-assembly-hdd-pcb.jpg), the Assignment 3 report cover and three-page preview (assignment-3-report-cover.jpg, assignment-3-report-preview.jpg) and the Assignment 4 newsletter preview (assignment-4-newsletter.jpg)
README.md           This guide
```

## Notes

- The contact form validates input and then opens the visitor's default mail client; it does not send email by itself. The email is set to `zulkarnain07@graduate.utm.my`, and the GitHub and LinkedIn links point to your profiles.
- Content is framed around the Bachelor of Computer Science (Computer Networks and Security) with Honours and SECP1513 Technology and Information System; review every claim, skill level and project description so it accurately reflects your own work.
- Analytics, comments, blog posts and a real backend are intentionally not included — this is a static site you can host anywhere for free.
- Tested in current Chromium-based browsers; uses widely supported APIs (`<dialog>`, `IntersectionObserver`, CSS custom properties, `overflow: clip`).
