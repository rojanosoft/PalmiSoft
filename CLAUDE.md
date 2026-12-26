# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Static corporate website for **PalmiSoft** (software company in Palmira, Colombia), served at `https://palmisoft.com.co/`. Plain HTML/CSS/vanilla JS: no build system, package manager, framework, linter, or tests. Keep it that way.

Preview locally with any static server (needed for consistent `localStorage` behavior):

```bash
python -m http.server 8000
```

## Architecture

- **Pages**: `index.html` (landing), `contacto.html` (contact form), `privacidad.html` (privacy policy, Colombian Ley 1581/2012; do not change legal sections unless asked), service pages `paginas-web.html` (i18n `webs.*`), `apps-android.html` (`androidApps.*`), `software-a-la-medida.html` (`customSoft.*`) and `chatbots.html` (`chatbots.*`). `aplicaciones.html` is the catalog of PalmiSoft's own apps and each app has a detail page (`mipos.html` with assets in `img/mipos/`; `mipantalla.html` with SVG illustrations in `img/mipantalla/`). A new app needs: an `.app-card` in `aplicaciones.html` (and the home page `#aplicaciones` section), a detail page, `apps.*`/`<app>.*` keys in both i18n languages, an entry in `PALMI_APPS` in `script.js`, and a sitemap entry.
- **One shared stylesheet and two shared scripts** serve every page: `css/styles.css`, `js/i18n.js`, `js/script.js`. Every page loads `i18n.js` **before** `script.js`. `contacto.html` also loads the EmailJS v4 SDK from CDN before both.
- **Cache busting**: every page loads those three files with `?v=YYYYMMDD`. Browsers and Cloudflare cache them for hours, so when you change any of them, bump the version in all pages (root and `blog/`), or returning visitors get new HTML with old styles.
- Each page has its own SEO `<head>`: meta/OG tags, `<link rel="canonical">`, and a JSON-LD `<script type="application/ld+json">` block. When you add a page, add it to `sitemap.xml` too, and update `<lastmod>` there when a page changes significantly.
- **Blog** (`blog/`): `blog/index.html` plus one page per article. Pages in `blog/` prefix every local `href`/`src` with `../`; the site's root pages link to the blog index as `blog/`. Article bodies are Spanish only (not in `i18n.js`); `.article-lang-note` uses `blog.langNote`, which is empty in `es` and so hidden, to warn English readers. Each article carries `BlogPosting` + `BreadcrumbList` JSON-LD and must be added to `blog/index.html`, the related-article grids, the `#guias` section of the service page it supports (or `#aprende` in `mipos.html` for POS articles), and `sitemap.xml`. Article CTAs use `blog.ctas.<web|app|custom|bot|screen>` (`blog.cta` is the miPOS one).
- **SEO**: `PalmiI18n.init()` keeps crawlers on Spanish (Googlebot reports `en-US`). Page titles set through `data-i18n-pagetitle` must match the `es` value in `i18n.js`, otherwise JS overwrites the HTML `<title>`.
- `robots.txt` and `app-ads.txt` (AdMob) are deployment files at the site root. Keep them there.

### Internationalization (ES/EN): the key cross-file mechanism

All user-facing text exists in two places: the Spanish default in the HTML markup, and the `translations.es` / `translations.en` dictionaries in `js/i18n.js`. `PalmiI18n.apply()` replaces DOM text at runtime using these attributes, each holding a dot-notation key such as `hero.title`:

- `data-i18n` sets textContent (also works on `<option>`), `data-i18n-html` sets innerHTML, and `data-i18n-placeholder`, `data-i18n-title`, `data-i18n-aria` set the placeholder, title and aria-label attributes
- `<html data-i18n-pagetitle="...">` sets `document.title`

When you add or change visible text, update the HTML **and both** language dictionaries. Otherwise the English view shows stale text, or the Spanish view gets overwritten with something different. The language choice is stored in `localStorage['palmisoft-lang']`. On the first visit the site uses Spanish unless the browser language starts with `en`. Switching is done by `.lang-btn[data-lang]` buttons in each page's nav.

In `script.js`, get runtime strings (validation errors, captcha text) through `_t('key')`, never as hardcoded Spanish. `apply()` calls `generateCaptcha()` on every language change. The privacy page uses a `#privacy-disclaimer` element that is shown only when `privacy.disclaimer` has a value for the current language.

### Contact form (`contacto.html` + `js/script.js`)

- Sends through EmailJS (`emailjs.send(serviceId, templateId, payload)`). The init and send calls only run when the `emailjs` global exists, so `script.js` works on pages without the SDK. Template variables: `from_name`, `from_email`, `phone`, `company`, `subject`, `message`, `to_email`.
- Field IDs: `nombre`, `email`, `telefono`, `empresa` (optional), `asunto` (select), `mensaje`, `privacidad` (checkbox), plus a math captcha (`captcha-text`, `captcha-input`).
- App pages link to `contacto.html?app=<key>&plan=<key>`. `PALMI_APPS` in `script.js` whitelists the keys; the form then preselects subject `aplicacion`, shows the `#app-interest` banner, prefills the message, and appends the app/plan (in Spanish) to the EmailJS `subject`. Service pages link to `contacto.html?servicio=<key>&plan=<key>`, whitelisted in `PALMI_SERVICES`, where each key also sets the preselected subject. `i18n.js` fires a `palmi:langchange` event after each language switch.
- Errors use the convention `<span id="{fieldId}-error" class="form-error">` plus class `error` on the input. A send failure injects a `.form-submit-error` div. `validateField()` validates on blur and input.

### script.js behaviors on every page

Mobile nav toggle, smooth anchor scrolling, navbar scroll state, `IntersectionObserver` reveal animations for `.service-card`, `.tech-category`, `.about-content` (to animate a new component, give it one of these classes or extend the selector), and stat counters. Each block is guarded by an element-existence check because the same script runs on every page.

### Analytics (Google Tag Manager)

Container `GTM-PVTMDZGB` is in every page: script in `<head>`, `<noscript>` right after `<body>`. Add both to new pages. `trackEvent()` in `script.js` pushes to `dataLayer`: `generate_lead` (after a successful EmailJS send; params `lead_subject`, `lead_plan`) and `whatsapp_click` (any `wa.me` link; param `click_location`). Renaming them breaks the triggers configured in Tag Manager. Never push personal data.

## Conventions

- All copy is in Colombian Spanish, with an English translation in `i18n.js`.
- Use the CSS custom properties in `:root` of `styles.css` (colors, `--spacing-*`, `--transition-*`, radii, shadows) instead of hardcoded values. Responsive breakpoints are `768px` (nav collapses) and `480px`.
- Section headers: `/* ============= NAME ============= */` in CSS and `// ============= NAME =============` in JS.
- Classes use component-scoped kebab-case (`.service-card`, `.nav-link`).
- Secondary pages link back with `index.html#servicios` etc. "Servicios" is a dropdown (`.nav-dropdown` > `.nav-submenu`) that lists the service pages; add new service pages there. The active nav item is set by hand in each page's HTML, not by JS. Nav, footer and the WhatsApp floating button (`.whatsapp-btn`) are duplicated in every page, so apply a change to one of them in all pages.
- Logos in `img/`: `Logo3.png` (icon + text: nav, and footer inverted with `filter: brightness(0) invert(1)`), `Logo2.png` (icon only: About section), `PalmiSoft.svg` for new scalable uses.
- Font Awesome 6.4 comes from CDN. No web fonts (system font stack).
