# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: recruiters and engineering managers hiring a senior Java / full-stack software engineer. They are usually screening several candidates, arrive from LinkedIn, GitHub, a resume or a search, and need to decide quickly whether Justin is worth a conversation. The page also shows that Justin is working toward technical leadership and engineering management, but that path supports the senior-engineer pitch rather than replacing it.

Secondary: people who already know Justin's name and want his projects, resume or a way to reach him.

## Product Purpose

justinmusick.com is Justin Musick's portfolio and resume site. In one page it presents his projects, work history, skills and a way to contact him.

Success means a hiring contact **sends a message through the contact form** about a role. Resume downloads, LinkedIn connections and clicks through to live projects and repositories help, but they are steps toward that message, not the goal.

## Positioning

The site tells one story made of three strands. A neighboring senior-engineer portfolio could rarely claim all three truthfully:

1. **Regulated healthcare depth.** Justin modernizes HIPAA-regulated enterprise healthcare systems (WebExchange, IWS) used by thousands of people and dozens of departments, and he develops and supports 20+ configurable portals that serve millions of users.
2. **Real products shipped alone.** His personal applications are live, with real users. He built each end to end: database, interface, auth, browser extension, payments, scheduled jobs, and integrations with outside platforms (Tagstash, Firelands Current, The Hidden Lodge).
3. **A 25-year path from support and IT management.** He went from internet support technician (1999) to IT manager to developer to engineer. Along the way he built IT service divisions, managed technical staff and worked directly with company leadership, so he understands the business as well as the code.

Keep all three together. Leaving one out makes Justin an ordinary candidate.

## Operating Context

- Visitors read the site in a browser, on desktop during a hiring workflow or on mobile from a LinkedIn link. They typically skim projects and experience before deciding to make contact.
- The PDF resume (`public/resume.pdf`) is a separate document that enters hiring pipelines. The site and the resume should agree.
- Contact goes only through the form (Cloudflare Pages Function with Turnstile and Cloudflare Email Sending). LinkedIn is the fallback when JavaScript is off.
- The site deploys on push to `main` (Cloudflare Pages), so content edits go live right away.

## Capabilities and Constraints

- One prerendered React 19 + Vite page with sections for Projects, About, Experience, Skills and Contact. Technical rules (prerender/hydration, CSP without `'unsafe-inline'`, security headers, versioning) live in `AGENTS.md`. Follow them there instead of copying them here.
- Content comes from `src/data/portfolio.js`. The skills list is derived from project stacks, so it stays consistent with the projects automatically.
- Projects are shown in this order: featured personal applications (Firelands Current, Tagstash, The Hidden Lodge), then UnitedHealthcare work projects, then the smaller websites.
- Work projects at UnitedHealthcare/Optum are confidential. They have no screenshots, links or repositories, and must not get any.
- **Title accuracy:** the headline positions Justin as a *Senior* Java & Full-Stack Software Engineer, based on his experience. His current job title is **Associate Software Engineer at Optum**. Copy must never claim "Senior" as his title at Optum.
- Location: Sandusky, Ohio. He prefers remote work and is open to roles within about an hour of Sandusky.
- **Privacy:** no personal email address or phone number appears anywhere except inside `public/resume.pdf`. The repository is public.
- **Undecided:** the site doesn't say how Justin relates to the subjects of the supporting websites (Simon Rook, Dorian Black, JD Musick, Pneumaris). Do not describe them as client work or commissions unless Justin confirms it.

## Brand Commitments

- Name: Justin Musick. Monogram: the JM keystone mark (`public/jm-keystone.webp`, `public/favicon.svg`).
- Voice, as seen in the shipped copy: first person, plain, direct and factual. Sentences are short, claims are concrete, and there is no hype or buzzword stacking.
- Profiles: GitHub `jmusick`, LinkedIn `jdmusick`.

## Evidence on Hand

- Live, linked personal projects, with 16:10 screenshots in `public/projects/` (400/800/1400 WebP): Firelands Current, Tagstash, The Hidden Lodge, Simon Rook, Dorian Black, JD Musick, Pneumaris. Each has a public repository except where noted in `portfolio.js`.
- Work-history facts in `src/data/portfolio.js`: "thousands" of WebExchange users, "dozens of departments" on IWS, 20+ portals serving "millions" across UMR, NYC, GEHA and other clients, about 20% annual online-sales growth at MDLabTests.com, and an IT services client base grown "from zero to dozens of customers".
- Downloadable resume: `public/resume.pdf`. Social share image: `public/share.jpg`.
- **Absent, so do not invent:** testimonials, recommendations or quotes; named references; employer or client logos; user counts, revenue or growth figures for the personal apps beyond "active users"; case studies; certifications; awards; a headshot or portrait.

## Product Principles

1. **Proof before claims.** Every assertion points to something checkable: a live site, a repository, a concrete scope or number already in the record.
2. **Keep all three strands.** Healthcare depth, products shipped alone and the long career arc work as one story. No change should drop or bury one of them.
3. **Respect the screener's time.** A hiring visitor should be able to judge fit in a quick skim and reach the contact form without hunting for it.
4. **Accurate over impressive.** Titles, scope and numbers match the resume and the record exactly, and there is no inflation, even by implication.
5. **Contact is the destination.** The rest of the page builds toward a hiring contact sending a message.

## Accessibility & Inclusion

The site holds an established accessibility baseline, kept in `AGENTS.md`: a skip link, visible keyboard focus, link targets at least 44px, supporting text at least 16px, reduced-motion support, one `<h1>` with no skipped heading levels, real labels on form fields, and decorative icons hidden from assistive technology. Future work keeps or improves this baseline. Hiring visitors include people who rely on keyboards, screen readers and zoom.
