# AGENTS.md

Guidance for AI coding agents working in this repository.

## Project

Personal portfolio and resume site for Justin Musick, served at https://justinmusick.com. It is a single-page React 19 + Vite 8 app deployed on Cloudflare Pages, which auto-deploys on push to `main`.

## Commands

```bash
npm install        # install dependencies
npm run dev        # dev server at http://localhost:5173
npm run build      # production build to dist/, with the page prerendered into dist/index.html
npm run preview    # serve the production build locally
npm run lint       # ESLint (flat config in eslint.config.js)
```

Requires Node 20.19+ (20.x), 22.13+ (22.x), or 24+ to satisfy Vite 8 and ESLint 10.

`npm run dev` does not serve the contact form's `/api/contact` endpoint. To exercise it locally, copy `.dev.vars.example` to `.dev.vars` (git-ignored), then run `npm run build && npx wrangler pages dev dist`. On `localhost`/`127.0.0.1` the page uses Cloudflare's always-pass Turnstile test site key, which pairs with the test secret in the example. A real `CF_EMAIL_API_TOKEN` in `.dev.vars` sends real email.

There is no test suite. Before you finish a change, run `npm run lint` and `npm run build`. Lint ignores `dist/`, `dist-ssr/` and Wrangler's generated `.wrangler/` folder.

CI (`.github/workflows/ci.yml`) calls the shared jmusick/ci `baseline` and `web-app` workflows, pinned by commit SHA with the release tag as a comment, and runs `npm run lint` and `npm run build`. Its `CI gate` job is the one check to require. `.github/dependabot.yml` keeps npm packages and those pins current; do not replace a SHA pin with a floating tag.

## Layout

```
index.html                # <head>: Google Fonts links, SEO title, meta description, Open Graph, Twitter, JSON-LD
src/App.jsx               # page layout and markup; composes the data and the contact form
src/data/portfolio.js     # portfolio content (projects, experience, skills) and derived groupings
src/components/ContactForm.jsx  # contact form state, submission and Turnstile widget lifecycle
src/App.css               # component styles
src/index.css             # global styles, theme tokens (CSS variables on :root)
src/main.jsx              # React entry point: hydrates the prerendered markup (createRoot under npm run dev)
src/entry-server.jsx      # build-time renderToString entry used by scripts/prerender.js
scripts/prerender.js      # writes the rendered App into dist/index.html after the client and SSR builds
functions/api/contact.js  # Pages Function: POST /api/contact (Turnstile check + Cloudflare Email Sending)
public/_headers           # Cloudflare security (CSP, HSTS) and cache headers
public/sitemap.xml        # sitemap (update <lastmod> when content changes)
public/robots.txt
public/404.html           # real 404 page; its presence makes Pages return 404 for unknown paths, not the SPA fallback
public/404.css            # external stylesheet for 404.html (CSP forbids inline styles)
public/projects/          # project screenshots: <name>-400/-800/-1400.webp, 16:10 top crops
vite.config.js            # injects __APP_VERSION__ from package.json
wrangler.toml             # Cloudflare Pages config: project name, compatibility date, plaintext [vars]
.dev.vars.example         # template for local Function secrets (.dev.vars is git-ignored)
```

## Local assets and documentation

- `C:\Users\JD\source\jm` owns website code, deployed assets, `README.md`, and `AGENTS.md`.
- `C:\Users\JD\projects\jm` owns local originals and supporting materials: `assets/`, `working/`, `resources/`, `exports/`, and `archive/`, plus private job-search records in `job-search/` that never belong in this repository. Its `README.md` describes placement and publication workflow.
- Use lowercase kebab-case for project-material folders and new curated asset filenames. Keep dates as `YYYY-MM-DD`; preserve recovered attachment names and historical provenance source paths.
- Copy only approved deployment assets into `public/`. Keep recovered exports, private correspondence, draft resumes, and raw audit evidence out of the public repository.
- Store audit reports and raw evidence under the asset workspace's `resources/audits/YYYY-MM-DD/`, outside this repository.
- Track findings, future work, priorities, and status in GitHub issues with category and priority labels. Separate observed findings from unverified dashboard controls.

## Editing content

Portfolio data lives in exported arrays in `src/data/portfolio.js`, which also derives the skills categories and display groups. The introduction, About text, section descriptions, and contact copy are in the `src/App.jsx` markup.

- `skills`: the base skills list.
- `projectGroups`: project groups (`UnitedHealthcare`, `Personal`). Each project takes `name`, `description` and `stack` (a comma-separated string), plus optional `liveLink`/`liveLinkText`, `link`/`linkText`, `secondaryLink`/`secondaryLinkText`, and `image` (a base path such as `/projects/tagstash`, without size or extension). Repository links require both URL and text; work projects omit those fields.
- `experience`: roles, each with `title`, `company`, `range` and `bullets`.

The skills section is derived from these arrays, so keep it consistent when you edit them:

- Every item in a project's `stack` is merged into the skills list automatically.
- `skillAliases` maps a stack name to its displayed skill name, for example `Cloudflare Pages` becomes `Cloudflare Pages & Workers`.
- `globalSkillExclusions` hides stack items that should not appear as skills.
- The `frontEndSkills`, `backEndSkills`, `softwareSkills` and `businessSkills` sets choose each skill's category. A skill that is in none of them falls into "Platforms & Tools", so add new skills to the right set.

To add a project, crop an approved screenshot to 16:10 from the top, export it as `public/projects/<name>-400.webp`, `-800.webp` and `-1400.webp` (keep the full-size original in the asset workspace, not `public/`), set `image` to `/projects/<name>`, add the entry to the right group, and check where new stack items land in the skills categories. Screenshot links use `liveLink`. The `<img>` uses `srcset` over `screenshotWidths` and stays lazy-loaded.

`displayProjectGroups` derives the page order from these arrays: featured personal applications, UnitedHealthcare projects, then supporting websites. Entries retain their array order within each displayed group. The `featuredProjectNames` set selects Firelands Current, Tagstash, and The Hidden Lodge for the larger layout; update that set if a featured project is renamed. Supporting sites use compact screenshot thumbnails. About and the location/current-role snapshot follow Projects.

If you change the headline, title or role, update `index.html` to match: `<title>`, meta description, OG and Twitter tags, and the JSON-LD block.

## Conventions

- The page is prerendered in Node at build time, so module-level code and render functions must not touch `window` or `document`. Put browser access in effects or event handlers, and keep the first client render identical to the server render so hydration matches.
- Plain JavaScript and JSX, not TypeScript. Match the existing style: 2-space indent, single quotes, no semicolons.
- Icons come from `react-icons/fi` (the Feather set) only.
- Theme colors are CSS variables in `src/index.css`. Reuse them instead of hard-coding colors.
- Keep the `theme-color` meta tag in `index.html` in sync with `--paper`, the color at the top of the page (`public/404.html` uses `--bg`, its page color). Headings use Sora; body text uses Source Sans 3.
- The contact form posts to `/api/contact`, a Pages Function that verifies Cloudflare Turnstile server-side and sends through the Cloudflare Email Sending REST API. The Turnstile site key in `src/components/ContactForm.jsx` is public; on localhost it switches to Cloudflare's always-pass test key. The widget script (about 2 MB with its challenge resources) loads only when the form comes within 800px of the viewport or a field gets focus.
- `/api/contact` accepts only `POST` (other methods get 405 with `Allow: POST`), requires `Content-Type: application/json` (415), caps the body at 32 KiB of streamed bytes (413), and gives the email send a 10-second deadline. Every response carries nosniff, HSTS, a restrictive CSP, `no-store` and `Referrer-Policy: no-referrer` from the Function itself, since `_headers` does not reach Function responses. Turnstile test-key results (`result_with_testing_key`) are accepted only when the request URL host is `localhost`, `127.0.0.1` or `[::1]`; elsewhere they fail closed, and real tokens must match the action and `TURNSTILE_HOSTNAMES`. Request-rate limiting is not enforced in code. It comes from the zone's Cloudflare WAF rate-limiting rule "Contact API rate limit" (Free plan, the zone's one allowed rule): `POST /api/contact` per IP, 3 requests per 10 seconds, then Block with 429 for 10 seconds. It is dashboard config, not in this repo; verified 2026-11-15.
- Plaintext Function config (`CF_ACCOUNT_ID`, `EMAIL_FROM_CONTACT`, `TURNSTILE_HOSTNAMES`) goes in `wrangler.toml` `[vars]`, which Pages treats as the source of truth. Secrets (`CF_EMAIL_API_TOKEN`, `TURNSTILE_SECRET_KEY`, `CONTACT_TO_EMAIL`) live only in the Pages dashboard or a local `.dev.vars`. Never commit them. After input validation, non-honeypot submissions return 503 if any of the six is missing.
- `name` in `wrangler.toml` must stay `jm`, matching the Pages project. If the site gets a new domain, add it to `TURNSTILE_HOSTNAMES` and to the Turnstile widget's hostnames in the Cloudflare dashboard.
- Functions code in `functions/` follows the same JS style and is linted with the rest of the repo.
- Do not publish a personal email address or phone number anywhere: page, `index.html` meta or JSON-LD, committed config, or `public/resume.pdf` (the repo is public). All contact goes through the form.
- `public/resume.pdf` is the downloadable resume. It is a copy of `job-search/resume/justin-musick-resume-public.pdf` in the asset workspace, built with `build-resume-docx.py --public`, which leaves out the phone and email. The full version beside it is for job applications only; never copy it here.

## Security headers

`public/_headers` sets an enforced `Content-Security-Policy`, HSTS and the usual hardening headers for static responses. Cloudflare does not apply this file to Pages Function responses; add applicable API response headers in the Function or middleware. The static CSP allows only:

- `'self'` for scripts, styles, images, `fetch` (`/api/contact`) and form posts.
- `data:` is also allowed in `img-src`.
- `https://challenges.cloudflare.com` in `script-src` and `frame-src`, for the Turnstile widget.
- `https://fonts.googleapis.com` in `style-src` and `https://fonts.gstatic.com` in `font-src`, for the Google Fonts stylesheet linked in `index.html`.
- `https://static.cloudflareinsights.com` in `script-src` and `https://cloudflareinsights.com` in `connect-src`, for the Cloudflare Web Analytics beacon that Cloudflare injects into production HTML.

It has no `'unsafe-inline'`, so:

- Do not add inline `<script>` or `<style>` blocks, `on*` attributes or `javascript:` URLs. The JSON-LD `<script type="application/ld+json">` in `index.html` is data, so CSP does not block it.
- Any new third-party script, font, iframe, image or API origin must be added to the matching directive in the same change, or it fails silently in production. Check the browser console for CSP violations.
- Cloudflare Web Analytics is on. If it is turned off in the dashboard, remove its two origins from the CSP.

`npm run dev` does not apply `_headers`. To test headers locally, use `npm run build && npx wrangler pages dev dist`.

## Accessibility

Keep these in place when editing markup or styles:

- The first rendered element is a `.skip-link` to `<main id="main">`. Keep the `id` if you restructure `<main>`.
- Form fields show a visible `:focus-visible` outline, not just a border color change. Do not remove outlines without a replacement that does not rely on color alone.
- Keep link targets at least 44px in both dimensions and supporting text at least 16px. Form borders use `--control-line`; `--line` is for decorative dividers. Put hover feedback inside `@media (hover: hover)`.
- A global `@media (prefers-reduced-motion: reduce)` block in `src/App.css` cuts animations, transitions and smooth scrolling. New animations are covered automatically.
- There is exactly one `<h1>`, and heading levels do not skip. Decorative icons get `aria-hidden="true"`, and every form field has a real `<label>`.

## Versioning and commits

- The footer shows the `package.json` version through `__APP_VERSION__`. Content releases bump the version in both `package.json` and `package-lock.json` (`npm version <patch|minor> --no-git-tag-version`).
- Commit messages use Conventional Commit style, for example `release: add <project> for v1.7.0`, `fix: ...` or `chore(release): ...`.
- Work goes straight to `main`, which deploys to production. Do not push unless asked.
