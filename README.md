# Justin Musick — Portfolio

A modern, interactive portfolio and resume site built with React and Vite, live at [justinmusick.com](https://justinmusick.com). Features a professional design, complete work history, project showcase, and contact form.

## Features

- **Interactive Experience Timeline** — Accordion-style expandable work history with full role descriptions and achievements
- **Project Showcase** — Featured personal applications first, followed by enterprise project rows and a compact website gallery, with live-site and repository links where available
- **Skill Categorization** — Plain lists grouped into Front End, Back End, Platforms & Tools, and Business, merged automatically from the project stacks
- **Contact Form** — Cloudflare Pages Function with Turnstile spam protection and Cloudflare Email Sending; no email address is published on the site
- **Theme** — White content surfaces, a navy hero, blue links, and a JM monogram
- **Responsive Design** — Adapts to mobile, tablet, and desktop viewports
- **Accessibility** — Skip link, visible keyboard focus, 44px minimum link targets, higher-contrast form borders, and reduced-motion support
- **Security Headers** — Enforced Content Security Policy and HSTS via `public/_headers`
- **SEO** — Open Graph and Twitter tags, JSON-LD, sitemap, and robots.txt

## Tech Stack

- **Frontend:** React 19, Vite 8
- **Icons:** react-icons (Feather set)
- **Contact form:** Cloudflare Pages Functions, Turnstile, Email Sending
- **Fonts:** Sora for headings and Source Sans 3 for body text (Google Fonts)
- **Deployment:** Cloudflare Pages

## Getting Started

### Prerequisites

- Node.js 20.19+ (20.x), 22.13+ (22.x), or 24+, and npm, to satisfy both Vite 8 and ESLint 10

### Installation

```bash
git clone https://github.com/jmusick/jm.git
cd jm
npm install
```

### Development

Start the local dev server at http://localhost:5173:

```bash
npm run dev
```

Lint the project:

```bash
npm run lint
```

There is no automated test suite. Run `npm run lint` and `npm run build` before finishing a change; check layout changes at desktop and mobile widths.

GitHub Actions runs the same lint and build on every pull request and push to `main`, through the shared [jmusick/ci](https://github.com/jmusick/ci) workflows (baseline checks plus web-app). The **CI gate** job passes only when all of them do. Dependabot proposes monthly npm and GitHub Actions updates, including new jmusick/ci releases.

The Vite dev server does not run the contact form's `/api/contact` Function, so submitting fails under `npm run dev`. To test the form end to end locally:

1. Copy `.dev.vars.example` to `.dev.vars` and fill in the values (the file is git-ignored).
2. Build and serve the site with its Functions at http://localhost:8788:

   ```bash
   npm run build
   npx wrangler pages dev dist
   ```

On `localhost` and `127.0.0.1` the page uses Cloudflare's always-pass Turnstile test key, which pairs with the test secret in `.dev.vars.example`. With a real `CF_EMAIL_API_TOKEN` in `.dev.vars`, local submissions send real email.

### Building

Build for production:

```bash
npm run build
```

Output is in the `dist/` directory. Preview the build locally (static files only, no Functions):

```bash
npm run preview
```

## Deployment

The site is deployed on Cloudflare Pages (project `jm`) and auto-deploys on push to the `main` branch.

Build settings:

- **Build command:** `npm run build`
- **Build output directory:** `dist`

`wrangler.toml` is the Pages config: project name, Functions compatibility date, and plaintext `[vars]`. Because the file is present, Pages treats it as the source of truth for plaintext variables, so change them there rather than in the dashboard. `public/_headers` sets cache and security headers for static responses, including a Content Security Policy that allows only the site itself, Turnstile, Google Fonts, and the Cloudflare Web Analytics beacon. Pages Function responses need their own applicable headers. If you add a third-party script, font, or API, add its origin to the policy too. The Vite dev server ignores `_headers`; `npx wrangler pages dev dist` applies it to static responses.

### Contact form configuration

The contact form Function (`functions/api/contact.js`) reads these plaintext variables from `wrangler.toml`:

| Variable | Purpose |
|---|---|
| `CF_ACCOUNT_ID` | Cloudflare account that sends the email |
| `EMAIL_FROM_CONTACT` | Sender address, on a domain onboarded to Email Sending |
| `TURNSTILE_HOSTNAMES` | Comma-separated hostnames Turnstile tokens must come from |

And these secrets, set in the Pages dashboard under **Settings → Variables and secrets** (or with `npx wrangler pages secret put NAME --project-name jm`):

| Secret | Purpose |
|---|---|
| `CF_EMAIL_API_TOKEN` | Cloudflare API token with **Email Sending: Edit** |
| `TURNSTILE_SECRET_KEY` | Turnstile widget secret key |
| `CONTACT_TO_EMAIL` | Inbox that receives form messages |

The repository is public, so secrets and the destination inbox are never committed. If the site gets a new domain, add it to both the Turnstile widget's hostnames and `TURNSTILE_HOSTNAMES`.

## Project Structure

```
functions/
└── api/contact.js      # Contact form endpoint (Pages Function)

src/
├── App.jsx             # Page layout and markup
├── components/
│   └── ContactForm.jsx # Contact form and Turnstile widget
├── data/
│   └── portfolio.js    # Projects, experience, skills and derived groupings
├── App.css             # Component styling
├── index.css           # Global styles and theme variables
├── entry-server.jsx    # Build-time render entry for prerendering
└── main.jsx            # React entry point (hydrates the prerendered page)

public/
├── 404.html            # Not-found page; makes unknown paths return HTTP 404
├── 404.css             # Stylesheet for 404.html
├── _headers            # Cloudflare cache & security headers (CSP, HSTS)
├── share.jpg           # Social share image (og:image, twitter:image)
├── favicon.svg         # Active browser favicon
├── jm-keystone-*.webp  # JM logo in the navigation (208/312px)
├── resume.pdf          # Downloadable resume (no phone or email)
├── projects/           # Project screenshots (16:10 WebP at 400/800/1400px)
├── robots.txt
└── sitemap.xml

scripts/
└── prerender.js        # Writes the rendered page into dist/index.html at build time

index.html              # Page shell with SEO metadata and JSON-LD
wrangler.toml           # Cloudflare Pages config
.dev.vars.example       # Template for local Function secrets
AGENTS.md               # Guidance for AI coding agents
CLAUDE.md               # Imports AGENTS.md for Claude
```

## Customization

### Local assets and project materials

Original artwork and supporting materials live outside this repository, in a separate local asset workspace. Copy only approved deployment assets into `public/`, and keep private materials and raw audit evidence out of this public repository. Track audit findings, priorities, and status in [GitHub issues](https://github.com/jmusick/jm/issues). See [Local assets and documentation](AGENTS.md#local-assets-and-documentation) in AGENTS.md for the folder layout and naming rules.

### Theme

Edit CSS variables in `src/index.css` under `:root`:

```css
--bg: #edf2f6;
--paper: #ffffff;
--ink: #203447;
--brand: #245fcc;
--hero: #18354b;
--control-line: #738698;
```

Keep the `theme-color` meta tag in `index.html` in sync with `--paper`, the color at the top of the page. Use `--control-line` for form-field boundaries and `--line` for decorative dividers.

### Content

Portfolio data (projects, experience, and skills) lives in `src/data/portfolio.js`; the introduction, About text, section descriptions, and contact copy are in the `src/App.jsx` markup. Project stacks feed the skills list automatically. See [Editing content](AGENTS.md#editing-content) in AGENTS.md for the data fields, featured projects, screenshot exports, and skill categories.

If you change the title or role, also update the metadata and JSON-LD in `index.html`. Content releases bump the version with `npm version <patch|minor> --no-git-tag-version`, which the footer shows. Update `public/sitemap.xml` when page content changes. The downloadable resume, `public/resume.pdf`, carries no phone number or email address; do not publish either anywhere on the site.

## License

Personal portfolio — all rights reserved.

## Contact

For inquiries, use the contact form at [justinmusick.com](https://justinmusick.com/#contact) or reach out via GitHub.
