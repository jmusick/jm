---
name: Justin Musick
description: Portfolio and resume of a senior Java and full-stack software engineer, presented as an engineer's dossier.
colors:
  harbor-navy: "#18354b"
  working-blue: "#245fcc"
  working-blue-wash: "#e7eefb"
  slate-ink: "#203447"
  weathered-slate: "#536779"
  paper: "#ffffff"
  cool-mist: "#edf2f6"
  fog-rule: "#cdd8e1"
  steel-control: "#738698"
  harbor-foam: "#f4f8fc"
  harbor-haze: "#c1d3e1"
  harbor-rule: "#7b96aa"
  success-green: "#21623d"
  success-wash: "#edf7f0"
  error-red: "#9b2836"
  error-wash: "#fdf0f1"
typography:
  display:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(2.65rem, 5.5vw, 5rem)"
    fontWeight: 600
    lineHeight: 1.08
    letterSpacing: "-0.045em"
  headline:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(1.8rem, 2.5vw, 2.25rem)"
    fontWeight: 500
    lineHeight: 1.25
    letterSpacing: "-0.045em"
  subhead:
    fontFamily: "Sora, sans-serif"
    fontSize: "clamp(1.35rem, 2.3vw, 2rem)"
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: "-0.025em"
  title:
    fontFamily: "Sora, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 500
  title-small:
    fontFamily: "Sora, sans-serif"
    fontSize: "1.15rem"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.03em"
  body-large:
    fontFamily: "'Source Sans 3', sans-serif"
    fontSize: "1.2rem"
    fontWeight: 400
    lineHeight: 1.6
  body:
    fontFamily: "'Source Sans 3', sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "'Source Sans 3', sans-serif"
    fontSize: "1rem"
    fontWeight: 600
rounded:
  sm: "5px"
  md: "6px"
  lg: "8px"
spacing:
  xs: "0.45rem"
  sm: "0.8rem"
  md: "1.25rem"
  lg: "2rem"
  xl: "3rem"
  section: "3.75rem"
  gutter: "clamp(1.25rem, 5vw, 5rem)"
components:
  button-primary:
    backgroundColor: "{colors.harbor-foam}"
    textColor: "{colors.harbor-navy}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-primary-hover:
    backgroundColor: "{colors.harbor-haze}"
  button-secondary:
    textColor: "{colors.harbor-foam}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.7rem 1.35rem"
    height: "48px"
  button-secondary-hover:
    backgroundColor: "{colors.harbor-haze}"
    textColor: "{colors.harbor-navy}"
  button-submit:
    backgroundColor: "{colors.working-blue}"
    textColor: "{colors.paper}"
    typography: "{typography.label}"
    rounded: "{rounded.md}"
    padding: "0.8rem 1.5rem"
  button-submit-hover:
    backgroundColor: "{colors.harbor-navy}"
  link-live:
    backgroundColor: "{colors.working-blue-wash}"
    textColor: "{colors.working-blue}"
    typography: "{typography.label}"
    rounded: "{rounded.sm}"
    padding: "0.4rem 0.8rem"
    height: "44px"
  link-live-hover:
    backgroundColor: "{colors.working-blue}"
    textColor: "{colors.paper}"
  link-text:
    textColor: "{colors.working-blue}"
    typography: "{typography.label}"
    height: "44px"
  nav-link:
    textColor: "{colors.slate-ink}"
    typography: "{typography.label}"
    height: "44px"
  nav-link-hover:
    textColor: "{colors.working-blue}"
  input:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.slate-ink}"
    typography: "{typography.body}"
    rounded: "{rounded.sm}"
    padding: "0.8rem 1rem"
  project-preview:
    backgroundColor: "{colors.cool-mist}"
    rounded: "{rounded.lg}"
  status-info:
    backgroundColor: "{colors.working-blue-wash}"
    textColor: "{colors.slate-ink}"
    rounded: "{rounded.sm}"
    padding: "1rem"
  status-success:
    backgroundColor: "{colors.success-wash}"
    textColor: "{colors.success-green}"
    rounded: "{rounded.sm}"
    padding: "1rem"
  status-error:
    backgroundColor: "{colors.error-wash}"
    textColor: "{colors.error-red}"
    rounded: "{rounded.sm}"
    padding: "1rem"
---

# Design System: Justin Musick

## Overview

**Creative North Star: "The Engineer's Dossier"**

The site reads like a well-kept file of evidence. Sections are ruled off from one another, entries carry labels, facts come in order, and nothing is staged for show. One deep Harbor Navy band at the top carries the name and the role. Below it the page turns to white paper, where projects, history, skills and the contact form follow as ruled entries. Hierarchy comes from type, rules and placement, not from color or depth.

The density is calm but not sparse. Each section puts its heading in a narrow label column and its content in a wide column beside it, the way a dossier labels each tab. Screenshots of shipped work are the only imagery, and they act as exhibits: cropped to 16:10 from the top, framed by a thin border and small corners, and linked to the live site. The only accent is Working Blue, and it marks what you can act on: links, the live-site buttons, chevrons, list markers, category icons and the focus ring.

The system is flat and light-only. There are no shadows, gradients, glass effects or dark mode (`color-scheme: light`). Motion is limited to short color changes and a chevron that rotates. Every animation is cut to a near-instant duration under `prefers-reduced-motion`.

**Key Characteristics:**
- A single navy hero band over white paper sections inside a centered 1440px sheet.
- 1px rules separate sections, entries and rows. They do the work that cards and shadows do elsewhere.
- Two type voices: Sora for names and headings, set with tight negative tracking, and Source Sans 3 for everything people read.
- One accent hue, Working Blue, reserved for interactive and marker roles.
- Small corners (5–8px) and thin borders. No pills, no lift.
- Accessibility built into the look: 44px targets, a visible 3px focus outline, and text no smaller than 16px.

## Colors

A cool, low-chroma slate-and-navy family on white paper, with one saturated working blue.

The CSS custom properties in `src/index.css` are the implementation: `--hero` is Harbor Navy, `--brand` Working Blue, `--brand-soft` the Working Blue Wash, `--ink` Slate Ink, `--muted` Weathered Slate, `--paper` Paper, `--bg` Cool Mist, `--line` Fog Rule, `--control-line` Steel Control, `--hero-ink` / `--hero-muted` / `--hero-line` the three Harbor tints, and `--success*` / `--error*` the status pairs.

### Primary
- **Harbor Navy** (`harbor-navy`): the background of the hero band, and the hover and active fill of the submit button. It is the system's one large block of color, and the dark text color on the hero's primary button.
- **Working Blue** (`working-blue`): links, the outlined "View website" buttons, the submit button, the experience chevrons, list-item markers, skill-category icons, link and preview hover states, the text caret and the global focus outline.
- **Working Blue Wash** (`working-blue-wash`): the rest fill of the live-site buttons, the info status message and text selection.

### Neutral
- **Paper** (`paper`): the surface of the whole content sheet and of form fields, and text on Working Blue fills.
- **Cool Mist** (`cool-mist`): the page backdrop outside the 1440px sheet, the frame fill behind screenshots, and the `theme-color` meta value. Keep it in sync with `index.html`.
- **Slate Ink** (`slate-ink`): body text, headings, nav links and the skip-link fill.
- **Weathered Slate** (`weathered-slate`): secondary text such as section descriptions, stack lists, date ranges, company names, snapshot labels, the footer version and placeholders.
- **Fog Rule** (`fog-rule`): decorative 1px dividers between sections, entries and timeline rows, and the borders of screenshot frames.
- **Steel Control** (`steel-control`): borders of form fields only, dark enough to pass non-text contrast.
- **Harbor Foam** (`harbor-foam`): text on the navy hero, the primary hero button's fill, and the focus outline inside the hero.
- **Harbor Haze** (`harbor-haze`): the hero lede and profile links, and the hover fill of the hero buttons.
- **Harbor Rule** (`harbor-rule`): the 1px border of the secondary hero button.

### Status
- **Success Green / Success Wash** (`success-green`, `success-wash`): the confirmation message after a contact form is sent.
- **Error Red / Error Wash** (`error-red`, `error-wash`): field errors, the invalid-field border and its inset line, and the form error message.

### Named Rules
**The One Blue Rule.** Working Blue is the only accent hue, and it always means "you can act on this" or "this is a marker". It never fills a decorative surface, a section background or a heading.

**The Single Band Rule.** Harbor Navy appears as one band, the hero. Content sections stay on Paper. A second navy block would break the dossier into a brochure.

**The Rule-Line Split.** Fog Rule is for decoration and Steel Control is for form boundaries. Never swap them: a field border in Fog Rule fails contrast.

## Typography

**Display Font:** Sora (with sans-serif)
**Body Font:** Source Sans 3 (with sans-serif)

**Character:** Sora's geometric, slightly technical shapes carry the name and the section labels with tight tracking, like typed tab labels. Source Sans 3 is a calm, highly legible reading face for descriptions, history and form text. Both load from Google Fonts at weights 400–700.

### Hierarchy
- **Display** (`display`): the name "Justin Musick" in the hero, and only there. On narrow screens it drops to `clamp(2.5rem, 9vw, 3.75rem)`.
- **Headline** (`headline`): section titles such as Projects, About, Experience, Skills and Contact.
- **Subhead** (`subhead`): the role line under the name (the page's single `<h1>`), at most 26ch wide. "Full-Stack" never breaks across lines.
- **Title** (`title`): project group titles such as "Personal applications", "UnitedHealthcare" and "More websites".
- **Title Small** (`title-small`): project names. Featured projects step up to 1.35rem.
- **Body Large** (`body-large`): the About paragraph (70ch maximum). The hero lede uses 1.15rem in Harbor Haze (54ch maximum), and featured project descriptions use 1.1rem.
- **Body** (`body`): all other reading text. Timeline bullets are capped at 75ch and enterprise descriptions at 65ch.
- **Label** (`label`): nav links, buttons, project links, form labels, the experience role titles (1.1rem) and minor headings such as "At a glance" and the skill-category titles (1.1rem). These are body-font headings, not Sora.

Headings use `text-wrap: balance` and paragraphs `text-wrap: pretty`. Date ranges use tabular numbers.

### Named Rules
**The Two Voices Rule.** Sora is for names and section-level labels. Source Sans 3 is for everything someone reads or clicks. Minor headings inside a section use the body font at weight 600 so Sora stays reserved.

**The 16px Floor Rule.** No text, including stack lists, metadata, footer and placeholder text, is set below 1rem.

## Layout

The whole page sits on a centered Paper sheet with a 1440px maximum width over the Cool Mist backdrop. Horizontal padding on the nav, hero, main and footer is a single fluid gutter (`spacing.gutter`). Sections (`.panel`) are padded `spacing.section` top and bottom (2.5rem under 700px), each one separated from the last by a 1px Fog Rule.

- **Hero:** a two-column grid (1.4fr / 1fr) with the name and role on the left and the lede, buttons and profile links on the right. It stacks to one column under 700px.
- **Label-column sections:** About, Experience, Skills and Contact use a 1fr / 3fr grid, with the heading and a short muted description on the left and the content on the right. They stack under 700px.
- **Projects:** a full-width heading row with the description aligned to the right. Featured personal applications are full-width rows with the screenshot on the left (1.2fr) and the copy on the right (1fr), divided by rules. UnitedHealthcare work projects are text-only rows: the name in a 1fr column, description and stack in 2fr, divided by rules. Supporting websites form a two-column grid of compact entries with a 10rem thumbnail beside the name (7rem under 700px, one column under 480px).
- **Skills:** a two-column grid of categories, each one a two-column list. One column under 480px.
- **Contact:** a two-column form grid. The message, Turnstile widget and status span both columns. One column under 480px.
- **Breakpoints:** 1000px (the hero and timeline tighten, About stacks), 700px (most layouts stack and the nav wraps under the mark) and 480px (single-column grids).

Spacing in use runs 0.45 / 0.8 / 1.25 / 2 / 3 / 3.75rem (`spacing.xs`–`spacing.section`), with 2.5rem common between blocks.

### Named Rules
**The Label-Left Rule.** A section's title and its one-line description sit in the narrow left column, and its evidence fills the wide right column. Don't center section headings.

## Elevation & Depth

The system is flat. No `box-shadow` creates depth anywhere. Separation comes from three tools: the navy hero band against Paper, 1px Fog Rule dividers, and 1px borders around screenshots and the outlined buttons. The only inset shadow (`inset 0 0 0 1px` Error Red) doubles an invalid field's border so the error state doesn't rely on color alone.

### Named Rules
**The Flat Paper Rule.** Surfaces never lift. State shows through a border-color, fill or text-color change, never through elevation.

## Shapes

Corners are small and consistent: 5px (`rounded.sm`) for inputs, live-site buttons, status messages and the skip link; 6px (`rounded.md`) for the hero buttons and submit; and 8px (`rounded.lg`) for screenshot frames. Borders are always 1px, except the 3px focus outline. Screenshots are clipped to 16:10, anchored to the top of the page they show. The JM keystone monogram (`public/jm-keystone.webp`, shown at 104×52px) is the one non-rectangular mark.

### Named Rules
**The Small Corners Rule.** Nothing is rounded beyond 8px. No pills, circles or capsule chips.

## Components

Components are quiet and exact: thin borders, small corners, color changes on hover, no lift and no gloss. Hover styles live only inside `@media (hover: hover)`. Links and summaries dim to 0.8 opacity when pressed.

### Buttons
- **Shape:** gently squared (`rounded.md`), at least 48px tall in the hero, with a 1px border.
- **Primary (hero):** Harbor Foam fill with Harbor Navy text. Hover fills it with Harbor Haze.
- **Secondary (hero):** transparent, with a 1px Harbor Rule border and Harbor Foam text. Hover fills it with Harbor Haze and turns the text Harbor Navy.
- **Submit (contact):** solid Working Blue with Paper text. Hover and active change to Harbor Navy. When disabled it drops to 0.7 opacity with a not-allowed cursor.
- **Focus:** a 3px Working Blue outline offset 4px. Inside the hero the outline is Harbor Foam.
- **Transition:** background, 0.15s ease.

### Links
- **Live-site button ("View website"):** a 1px Working Blue border, Working Blue Wash fill, Working Blue label weight 600 with a Feather external-link icon, `rounded.sm`, at least 44px tall. Hover inverts it to a Working Blue fill with Paper text and underlines the label.
- **Text links (repos, LinkedIn):** Working Blue, weight 600, a leading Feather icon, no underline at rest, underline on hover, at least 44px tall.
- **Footer links:** Weathered Slate. Hover turns them Working Blue with an underline.

### Cards / Containers
There are no boxed cards. Project entries are ruled rows: content on Paper, separated by 1px Fog Rule lines, with no background, border or shadow of their own.
- **Screenshot frame:** a 1px Fog Rule border, `rounded.lg`, a Cool Mist fill behind the image, and overflow clipped. Hover changes the border to Working Blue. It is a link to the live site.
- **Stack list:** a plain wrapped list in Weathered Slate at body size, sorted alphabetically. There are no chips or tags.
- **Snapshot aside ("At a glance"):** set off by a left Fog Rule border at desktop widths and a top rule when stacked, with a muted label above each value.

### Inputs / Fields
- **Style:** Paper fill, a 1px Steel Control border, `rounded.sm`, padding 0.8rem 1rem, Slate Ink text and Weathered Slate placeholder text at full opacity. Each field has a visible weight-600 label above it.
- **Focus:** a 3px Working Blue outline offset 3px. The border color stays the same, so focus never relies on color alone.
- **Error:** an Error Red border plus a 1px inset Error Red line, and a weight-600 Error Red message below the field.
- **Message textarea:** at least 160px tall, resizable vertically only.
- **Status message:** a 1px `currentColor` border, `rounded.sm`, 1rem padding, using the info, success or error pair. While empty it stays in the accessibility tree but is visually hidden.

### Navigation
The JM keystone mark sits on the left and links to the top. Four text links (Projects, Experience, Skills, Contact) sit on the right in Slate Ink, label weight, with no underline, at least 44×44px, and Working Blue on hover. Under 700px the links wrap below the mark and spread across the full width. A skip link (Slate Ink fill, Paper text, `rounded.sm`) slides in from above when focused.

### Experience Timeline (signature)
An accordion of native `<details>` rows divided by Fog Rule lines (with one at the top as well), where only one row is open at a time and the most recent role starts open. Each summary is a grid: the role title (label weight, 1.1rem) and company (Weathered Slate) on the left, the date range with tabular numbers in the middle, and a Working Blue Feather chevron that rotates 180° (0.15s) when open. Under 1000px the range moves below the title. Hovering the summary turns the role title Working Blue. Bullets use Working Blue markers and are capped at 75ch.

## Do's and Don'ts

### Do:
- **Do** use the CSS custom properties in `src/index.css` for every color. Never hard-code a hex value in component CSS.
- **Do** separate content with 1px Fog Rule lines and space, following the Flat Paper Rule.
- **Do** keep every link and button target at least 44×44px, and supporting text at least 1rem.
- **Do** show focus with the 3px Working Blue outline (Harbor Foam inside the hero), offset 3–4px.
- **Do** crop new project screenshots to 16:10 from the top and frame them with a 1px Fog Rule border and an 8px corner.
- **Do** use Feather icons (`react-icons/fi`) only, at text size, beside a text label, with `aria-hidden="true"`.
- **Do** put hover styles inside `@media (hover: hover)`, and let the global reduced-motion block cover any new transition.

### Don't:
- **Don't** add box-shadows, gradients, glassmorphism or other elevation effects. The system is flat.
- **Don't** introduce a second accent hue, or use Working Blue on decorative fills, section backgrounds or headings.
- **Don't** add a second navy band or a dark section. Harbor Navy belongs to the hero.
- **Don't** round anything beyond 8px, or turn stack items into pill chips.
- **Don't** use Fog Rule for form-field borders. Fields use Steel Control.
- **Don't** set Sora on body text or minor in-section headings. It is reserved for names, section titles, group titles and project names.
- **Don't** add inline `<style>` blocks or `on*` attributes, because the CSP forbids `'unsafe-inline'`.
- **Don't** add screenshots, logos or imagery to the UnitedHealthcare work projects. Those rows stay text-only.
