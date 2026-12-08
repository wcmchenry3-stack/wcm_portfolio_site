# Testing — Portfolio Component Cases

See [~/.claude/standards/testing.md](~/.claude/standards/testing.md) for universal conventions (coverage thresholds, accessible query priority, what not to test).

## Framework

- **Test runner:** Vitest (globals: true, environment: jsdom)
- **Setup file:** `src/test/setup.js` — imports `@testing-library/jest-dom`
- **Run:** `npm run test:run` (CI), `npm test` (watch), `npm run test:coverage`

## Component Test Cases

### Navbar

- Renders skip-to-content link as first focusable element with `href="#main-content"`
- Skip link has `sr-only` class by default
- Hamburger has `aria-expanded="false"` by default, `aria-controls="mobile-menu"`
- Clicking hamburger sets `aria-expanded="true"`
- Mobile menu closes on Escape key
- Mobile menu is exposed as a `<nav>` landmark, not a `div` with `role="navigation"`
- Clicking a mobile nav link closes the menu (`aria-expanded` returns to `false`)

- Translations flag: with `VITE_ENABLE_TRANSLATIONS` unset the language switcher is hidden; with it `'true'` (via `vi.stubEnv`) the switcher renders
- Resume flag: with `VITE_ENABLE_RESUME` unset the Resume link renders; with it `'false'` (via `vi.stubEnv`) it is gone from both menus. The same flag hides the resume buttons in `HeroSection` and `CareerSnapshotSection`, and `AppRoutes` (`src/App.test.jsx`) renders NotFound at `/resume`

### Footer

- LinkedIn link has `target="_blank"`, `rel="noopener noreferrer"`, descriptive `aria-label`

### HeroSection

- Headline renders ("I build product teams that own their outcomes.") and the eyebrow is "Product management leader", with no job title (no "Principal Product Manager", no "Director")
- Subhead opens with six years managing product managers; the "13+ years" framing appears in the focus line
- One `<li>` per proof point (`src/data/impact.js`), each with label, stat, and description; no "engineers supported"; never the retired `$6M`
- Credibility line names every employer from `experience.js`
- Headshot `<img>` has non-empty `alt`; "See how I lead" → `#how-i-lead`; "View resume" → `/resume`; LinkedIn opens in a new tab with `noopener`

### ScopeSection

- "What I own today" heading; five `dt`/`dd` pairs in order (Portfolio, Team, Engineering, Cadence, Executives); Team states hiring and review ownership

### PrinciplesSection

- Section heading; six `h3` principles, the first three in order ("My opinion is interesting, but irrelevant.", "Teams own outcomes, not tickets.", "Technical health is product work."); each followed by a proof paragraph

### LeadershipSection

- Section is the `#how-i-lead` anchor; heading "…accountable for all of it"
- Four pillar `h3`s in order: Hire, Manage, Develop, Organize; no mentoring language
- The four development steps in order (`h4`), and four track-record items (6 yrs first)

### StoriesSection

- Section heading; four teaser cards, each with an `h3` title and a stated outcome
- Exactly one link (the CTA), to `/contact`
- No proprietary specifics ($6M, influencers, Chairman/CEO)

### SelectedWorkSection

- Heading ("Products I build on my own time") and intro resolve from the `home` namespace
- Each featured project (`src/data/projects.js`) has a heading and a "Read the case study" link to `/work/<id>`
- Featured screenshots carry descriptive `alt` text
- Supporting projects open externally with `rel="noopener noreferrer"` and an sr-only "(opens in new tab)"; they get no case-study heading
- `headingLevel={1}` (the `/work` page) promotes every heading by one level

### CareerSnapshotSection

- Heading uses "13+ years in product, 6 managing product managers"
- One item per employer, newest first, with a year range (multi-role employers span earliest start to latest end; current role ends in "Present")
- Management roles show a scope line (`career.scope.<i18nKey>`); roles without one (project44) show none
- CTA links to `/resume`

### ContactBar

- Heading and CTA sentence render
- LinkedIn button opens in a new tab with `noopener`
- "Send a message" links to `/contact`; there is no `mailto:` link anywhere

### ContactForm / Contact page

- Falls back to a LinkedIn link when `VITE_TURNSTILE_SITE_KEY` is unset
- Every field is labelled; there is no file input
- Invalid submit marks fields `aria-invalid` with visible messages and sends nothing
- Valid submit POSTs name/email/message/honeypot/Turnstile token to `/api/contact` and shows a `status` message; a 429 shows an `alert` and resets Turnstile

### Contact Worker (`workers/contact/src/lib.js`)

- Validation, honeypot and token checks; CR/LF stripped from header fields
- MIME is single-part `text/plain`, From our domain, visitor only in Reply-To
- KV fixed-window rate limiting; IPs hashed

### No personal email (`src/test/noPersonalEmail.test.js`)

- No email address outside `example.com`/`example.org`/`billmchenry.org` in `src`, `public`, `workers`, `index.html` or `render.yaml`, and no `mailto:` in site source or locales

### LanguageSwitcher

- Root element carries `data-testid="language-switcher"` (the print stylesheet's target — see `src/index.css`)
- Trigger button shows the current locale, has `aria-haspopup="listbox"` and `aria-expanded`
- Opens a `listbox` of all `LOCALES` on click; exactly one option is `aria-selected`
- Closes on Escape and after selecting a locale; all options are keyboard-reachable

### ExperienceItem

- Renders company name, all role titles, bullets as `<li>` elements
- Handles both single-role and multi-role formats
- Single-role and multi-role entries each resolve translations under their own independent i18n key path (`experience.<key>` vs `experience.<key>.role_<n>`)

### UI primitives (`src/components/ui/`)

- `Button` — renders `Link`/`<a>`/`<button>` based on `to`/`href`/neither; external `http(s)` hrefs get `target="_blank" rel="noopener noreferrer"`; every variant/surface combo includes the focus-ring classes
- `Container` — `size` maps to the right max-width class; always includes the gutter padding
- `SectionHeading` — renders the heading with the given `id`; intro is optional; `tone="resume"` has no built-in margin (callers supply it via `className`)
- `PageMain` — `id="main-content"`, `tabIndex={-1}`, always includes `scroll-mt-20 flex-1`
- `LinkedInIcon` — `aria-hidden="true"`; default and custom sizing

### CaseStudy page (`/work/:slug`)

- For every entry in `src/data/caseStudies.js`: `<main id="main-content">`, product name as `h1`, every section renders a translated `h2` (no raw i18n keys), the on-page nav links to each section, the GitHub source link opens in a new tab, the breadcrumb links to `/work`, and "Next case study" links to the other study
- Unknown slug renders the not-found page
- Every study has a "Where evidence overruled me" section (`#evidence`, linked from the on-page nav), and its Architecture section names the other product (the architecture contrast)
- No stale or unsupported claims in either study: no "44" CI count, no "original games", no launch, founder, startup or revenue language
- BookshelfAI renders its architecture diagram (`figure`) and tradeoffs table, whose first row is the price plan and which names the US and Canada as first markets
- BC Arcade describes the games as independently built versions of familiar games, tells the Blackjack pivot in the evidence section, and renders screenshots with `alt` text

### Home / Resume / Work pages

- Renders without crash
- Contains `<main>` landmark with `id="main-content"`
- Home: leadership sections (scope, principles, how I lead, stories) come before the independent products, then career; no `$6M` anywhere
- Resume page renders the Professional Summary, Experience, Capabilities, and Education & Certifications sections
- Resume summary leads with six years directly managing product managers; eXp and Virbela show a scope line (`experience.<key>.scope`); no `$6M`

### Positioning and metadata (`src/test/positioning.test.js`)

- JSON-LD parses, keeps the factual `jobTitle`, and its `description` states six years directly managing product managers
- The JSON-LD block's sha256 hash appears in every CSP declaration (`index.html`, `public/_headers`, `render.yaml`). Re-hash after editing the block, and update the Render dashboard header too
- `<title>` is "Bill McHenry | Product Management Leader"; the meta description states six years managing product managers
- `public/llms.txt` states the management tenure and links the main pages
- No `$6M` or sensitive specifics (influencers, chairman, separations) in `index.html`, `llms.txt`, English locales or `src/data`

## Data File Tests

### experience.js

- Array with length > 0; each entry has `company` and `i18nKey`
- Single-role entries have `title`, `startDate`, `endDate` (or `null` for a current role), and a `bullets` array
- Multi-role entries have a `roles` array, each with the same shape
