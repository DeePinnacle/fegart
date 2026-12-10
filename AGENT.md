# AGENT.md — FEGART Development Specification

Central source of truth for all development sessions on the FEGART artist portfolio website.
Read this file fully at the start of every session. Supporting summary: `docs/PRD.md`.
Last updated: 2026-11-30.

## 0. How to use this file

- Sections 1–20 are requirements. Section 21 is the phased workflow. Section 22 is acceptance. Section 23 is the approval checklist.
- Items labelled **CONFIRMED** come from the artist and must not change without asking. Items labelled **PENDING** are not decided: build the structure, keep the content unpublished.
- **Working agreement:** make ordinary technical and design decisions independently. Ask before changing brand identity, visual direction, page structure, commission functionality, contact workflows, business policies or approved content. Do not re-ask anything answered here.
- If this file and a later instruction conflict, ask the owner. Do not silently pick one.
- Note for Claude Code: it auto-loads `CLAUDE.md`, not `AGENT.md`. Recommended: add a root `CLAUDE.md` containing only `@AGENT.md` so this file is loaded each session (not yet created; see section 24).

## 1. Repository state at time of writing (reconciliation)

Inspected 2026-11-30:

- No Next.js project, `package.json`, git repository, Tailwind/shadcn config, `.env*`, existing `AGENT.md`/`CLAUDE.md`, or FEGART asset folder was present in the working environment.
- Node v22.23.5 and npm 10.9.9 were available in the environment.
- Consequence: all version, structure and asset facts below are **unverified** and must be checked in Phase 1 against the real repository. Never assume versions; read `package.json` and config files.
- If a real repository is later attached, Phase 1 must re-run and this section must be updated with actual findings.

## 2. Brand identity (CONFIRMED)

- Brand: **FEGART**. Professional artist name: **Oghenefegor Harmony Akporero**. Location: Abuja, FCT, Nigeria.
- FEGART derives from the artist's name and is both her personal identity and her art brand.
- Brand should communicate: artistic originality, emotional depth, identity, creativity, sophistication, contemporary expression, professionalism.
- Central message: **Art, identity and emotion.**
- Personality: **Bold. Emotional. Sophisticated.** The site must feel like a contemporary art gallery, not a business website.
- Taglines: **PENDING.** Produce 3–5 original options for approval (`content/drafts/`). None is final until approved.

## 3. Website objectives and audience (CONFIRMED)

Functions: professional portfolio; online gallery; commission inquiry platform; personal branding; exhibition/gallery profile; contact point for collaboration, press and media.

Audience: collectors, art enthusiasts, commission prospects, individuals and families seeking portraits, corporate clients, galleries, exhibition organisers, creative collaborators, press. Primary location Abuja; nationwide and international inquiries supported.

## 4. Design system

### 4.1 Direction (CONFIRMED)
Contemporary editorial design, experimental art direction, minimalist gallery presentation, expressive typography, immersive artwork photography, sophisticated transitions, controlled motion. Entering a curated exhibition.

Avoid: generic portfolio templates, SaaS/dashboard look, excessive rounded cards, unnecessary gradients, excess decoration, repetitive layouts, overused animation, clutter. Every decision must serve the artist's identity and the work.

### 4.2 Colour (CONFIRMED: red, white, black)
- Choose sophisticated shades of red, white and black only. No unrelated brand colours. Artwork backgrounds vary per artwork.
- Centralise as design tokens / CSS variables with roles: primary red, secondary red/accent, light background, dark background, primary text, secondary text, borders, interactive states, focus indicators.
- Use the supplied logo as the reference when available. Final shades are a design decision to present for review, not an artist-confirmed value.

### 4.3 Typography (CONFIRMED direction)
Editorial and experimental pairing. Oversized display type, refined headings, readable body, responsive type scale, controlled letter spacing, strong hierarchy. FEGART and the artist's name get prominence. Readability is never sacrificed. Use `next/font`; limit families and weights.

### 4.4 Themes (CONFIRMED)
Light and dark. Toggle; respect system preference on first visit; remember the choice; accessible contrast in both; dark theme deliberately designed (not an inversion) with theme-specific backgrounds and type treatments. Avoid flash of wrong theme on load.

### 4.5 Decoration (CONFIRMED)
Subtle: sketch lines, brush-stroke details, minimal paint textures, editorial separators, graphic accents, experimental type treatments. Decoration never competes with artwork.

## 5. Technical stack (CONFIRMED)

Next.js (App Router), TypeScript strict, Tailwind CSS, shadcn/ui (Radix), Motion, GSAP, CSS animation, npm. Hosting Vercel; new GitHub repository. Domain purchase out of scope.

Rules:
- **Inspect before changing.** Read installed versions and existing config. Do not assume a Tailwind config format (v3 JS config vs v4 CSS-first) and do not reinstall working dependencies without justification.
- Server Components by default; Client Components only for interactivity. Static generation wherever possible.
- shadcn/ui is the functional foundation (dialogs, form controls, inputs, selects, dropdowns, tooltips, navigation primitives, buttons, tabs, accordions, toasts, accessible interactives), customised to FEGART. It is not the visual identity: the site must never look like a default shadcn dashboard. Avoid duplicate component libraries. Follow shadcn conventions for placement.
- Custom-built: asymmetric masonry gallery, animated hero type, editorial navigation, artwork presentation layouts, custom cursor, immersive viewer, artist profile sections, page transitions.
- Tailwind: mobile-first, tokens over arbitrary values, theme-aware, accessible interactive states.
- Quality: ESLint, Prettier, strict TS, clear naming, separation of concerns, no needless dependencies or overengineering.
- **Animation ownership (recommended):** CSS for hovers and simple transitions; Motion for React-state-driven layout, presence and gallery filtering; GSAP only for scroll-driven hero and parallax sequences. One system per effect; do not duplicate.
- **Images:** `next/image`, responsive sizes, AVIF/WebP, lazy below the fold, optimised thumbnails, high-quality lightbox sources, explicit dimensions or aspect ratios, sensible priority. Preserve artwork quality; do not over-compress; never upscale low-resolution files to fake zoom.

## 6. Pages and structure (CONFIRMED)

Pages: Home; About; Works (gallery); Artwork detail; Commissions; Exhibitions; Contact; Privacy Policy; Terms and Conditions; Commission Policy; Copyright and Artwork Usage; Cancellation and Refund Policy.
Do not create a Press page or a downloads page.

**Navigation:** Home, About, Works, Commissions, Exhibitions, Contact. Transparent at top, sticky, changes with scroll, editorial, accessible. Mobile: full-screen overlay (focus trap, Escape closes, scroll lock).

**Footer:** FEGART logo, short brand statement, navigation, social links, contact details, copyright, legal links.

## 7. Homepage (CONFIRMED)

Order: Hero; Selected artwork; Artist introduction; Featured artwork/categories; Commission services; Exhibition highlights; Closing CTA; Footer.

Hero: oversized animated typography, artwork imagery, strong identity, editorial composition, controlled animation. Primary button text: **Discover FEGART**. Headline: **PENDING** (3–5 options for approval; never publish an unapproved headline).

CTAs supported: Explore Artwork, Commission an Artwork, Meet the Artist, View Exhibitions, Contact FEGART.

Featured artwork: rotating selection auto-populated from published records; show whatever is available; never empty cards or missing-image placeholders. Implement without hydration mismatch (deterministic server selection or client shuffle after hydration).

## 8. About the artist

Include: introduction, identity and philosophy, statement, creative process, techniques and mediums, interests and influences, photographs, location, verified education and exhibitions (when supplied), portfolio CTA, commission CTA.

**Confirmed facts only:**
- Artist has been creating art for approximately 5–10 years. Never convert to an exact number.
- Explores African culture, colour theory and emotional depth; combines precision with creativity to bring powerful stories and identities to life.
- Her art explores and communicates emotions and ideas; interests include identity and human experience.

Biography, statement and creative-process text are **drafts marked for approval** and stay unpublished until approved. Never present imagined techniques as fact. Hide sections that lack approved content.

## 9. Artwork gallery (CONFIRMED)

- Asymmetric masonry layout; responsive arrangements; category filtering; subtle zoom; title reveal (titles also visible without hover); considered spacing; elegant transitions; high-quality imagery.
- **Launch categories, exactly:** All Works, Pencil Drawing, Portraits, Painting, Charcoal Drawing, Watercolour. No Digital Artwork category; no Mixed Media filter without approval. Digital art stays an accepted commission medium.
- Interactions: working filters, descriptive alt text, subtle hover, touch-friendly, keyboard accessible, smooth transitions.

### 9.1 Catalogue
Centralised typed content file (recommended: TypeScript in `content/artworks.ts` with a Zod schema, so non-developers get build-time errors with clear messages; JSON is an acceptable alternative. Document the choice).
Fields: slug/ID, title, image path, medium, categories, year, dimensions, description/context, availability, price (only if explicitly supplied), Instagram post URL (if supplied), featured, optional collection/series, related artworks, optional close-up images.
**Recommendation (flag to artist):** one `medium` plus one or more `categories`, so a pencil portrait can appear under both Pencil Drawing and Portraits.
Essential to publish: image, title, medium, year, dimensions. **Incomplete records stay unpublished** (enforced in code, not by convention). Expected 1–20 works; design for growth.

### 9.2 Availability
Statuses: Available, Sold, Not for sale. Editable in the content file. Show only artist-supplied prices. Never invent prices or valuations.

### 9.3 Detail pages
One per published artwork: large image, title, medium/category, year, dimensions, context, availability, price (if supplied), Instagram link (if supplied), related works, "Request a similar artwork", commission CTA. Both CTAs obey the commission-closed rules (section 10.1). No social-share buttons.

### 9.4 Lightbox
Full-screen, zoom and navigation, gallery-style, dark viewing mode, distraction-free mode, optional info panel, keyboard navigation, Escape to close, managed focus (trap and restore). Zoom only where source resolution supports it.

## 10. Commission system (CONFIRMED unless marked)

### 10.1 Availability
Initial status **CLOSED**, with a clear Open/Closed indicator driven by one central settings file. When closed: say so clearly, do not suggest work can begin immediately, still allow inquiries about future availability, and give a way to contact the artist. Reopening must be a one-line change.
**Recommendation (flag):** while closed, the form operates as a "register interest / ask about future availability" inquiry; copy changes with status, behaviour does not.

### 10.2 Services, mediums, options
Services: individual, couple, family and corporate portraits; custom paintings; abstract artwork; digital artwork; other custom artwork.
Mediums: pencil, charcoal, watercolour, painting, digital art, mixed media.
Options: multiple sizes, custom concepts outside the portfolio, individual quotations, physical delivery, digital delivery where applicable.

### 10.3 Form (multi-step, guided; separate from the contact form)
Fields: full name, email, WhatsApp/phone, commission type, preferred medium, description/concept, preferred size, budget range, desired completion timeframe, one reference image, additional notes.
Budget bands (inquiry bands, not prices): Below ₦50,000; ₦50,000–₦100,000; ₦100,000–₦250,000; ₦250,000–₦500,000; ₦500,000+; Not sure yet.
Timeframe: configurable options, never an exact calendar date, never an automatic completion promise.

### 10.4 Reference image
One image per inquiry via Cloudinary. Validate type, size, missing file, invalid file, upload success and failure, on the client and the server. Privileged credentials server-side only.

### 10.5 Process and mandatory message
Journey: inquiry → visitor confirmation → FEGART email notification → artist review → artist contacts prospect → quotation and estimated timeline → client accepts → client pays required deposit → work begins → agreed milestone updates → final balance → delivery.
Display exactly: **"Submitting an inquiry does not mean a commission has been accepted. Work begins only after the quotation is accepted and the required deposit is paid."**

### 10.6 Policies
- Deposit required before work begins. **Percentage PENDING:** configurable, unpublished, no figure invented.
- Quotations are individual, based on medium, size, complexity, concept, time, delivery and workload. No published or estimated service prices.
- One revision included; further revisions only by separate agreement; no invented charges.
- Delivery: Abuja physical, nationwide, international, digital where applicable; costs included in the quotation; no invented delivery prices.
- Timelines depend on medium, complexity, size, workload and agreed requirements; no fixed promises without approval.
- Restrictions draft: artist may decline requests outside her skills, artistic direction, ethical boundaries or schedule. Needs approval.
- Cancellation/refund draft is stage-based (before work begins; after work starts; after first preview or progress update; after final approval or delivery). No invented percentages, deductions or legal commitments. Mark unapproved financial terms for review.

## 11. Contact (CONFIRMED)

Contact page: general form, WhatsApp, email, telephone, Instagram, other socials when supplied, location (Abuja, FCT, Nigeria), commission shortcut, and routes for exhibition invitations, collaboration, gallery representation, press and media.
- Phone/WhatsApp: `+2348105690080`, display as **+234 810 569 0080**.
- Official email: **PENDING**. Instagram URL: **PENDING**. Never invent either. Keep all contact data in one config file.
- General form: single form with inquiry-type selector (General inquiry, Commission request, Exhibition invitation, Collaboration, Gallery representation, Press and media). The dedicated commission form stays separate.
- Floating WhatsApp button on every page, with separate prefilled messages for general and commission contexts, reflecting visitor context and never implying a commission is accepted.
- Hide any contact method that lacks a value rather than rendering a dead link.

## 12. Backend and integrations (CONFIRMED)

No database, no CMS, no admin dashboard in v1. **Forms must really work; no fake forms.**
- **Email:** Resend via secure Route Handlers. Commission and contact notifications, automatic visitor confirmations, delivery-failure and submission-error handling, configurable recipient, keys never client-side. Never claim delivery succeeded when Resend reports failure.
- **Uploads:** Cloudinary, secrets server-side, secure validation.
- **Spam:** Cloudflare Turnstile, honeypot, Upstash Redis rate limiting, server-side validation.
- **Validation:** Zod on the server; sanitise and safely handle user content; set request and upload limits.
- Keep each integration behind a thin module in `lib/server/` so it is replaceable.
- **Known constraint:** Resend can only send visitor confirmations from a verified domain. No domain exists yet, so end-to-end confirmation delivery cannot be proven until one does. Develop against the test sender and record this as a launch dependency.

## 13. Exhibitions (CONFIRMED)

Dedicated page with upcoming and past events: title, date and duration, venue, location, description, photographs, featured artworks, organiser/collaborator, external link. Central data file. Do not invent details. If no verified records exist, hide the empty public sections and keep the structure ready.

## 14. Content management (CONFIRMED)

Typed JSON/TypeScript files, simplest maintainable architecture. Centralise: artworks, exhibitions, commission availability, commission form options, contact details, social links, brand settings, site metadata, policy content. Content is separate from components. Validate with TypeScript and Zod. Document how to update every content type. No admin dashboard.

## 15. Animation and interaction (CONFIRMED)

Style: smooth, slow, cinematic. Implement scroll reveals, image masking, subtle parallax, staggered gallery animation, fade page transitions, animated hero type, artwork hover effects, animated FEGART logo preloader.
- **Cursor:** subtle circle following the mouse on desktop only; smooth, unobtrusive, never blocks clicks or text selection, never the sole indicator of interaction; native cursor on touch devices.
- **Loading:** branded preloader plus lightweight placeholders, optimised and progressive images. Visitors never wait through needless animation. **Recommendation:** preloader is short, once per session, skippable, never delays LCP content, off under reduced motion.
- **No sound** of any kind.
- **Reduced motion:** honour `prefers-reduced-motion`; simplify or disable non-essential animation; full functionality retained.

## 16. Responsive design (CONFIRMED)

Mobile-first; phones, tablets, laptops, desktops; brand preserved. Responsive masonry, scalable type, full-screen mobile nav, touch-friendly forms and lightbox, appropriate touch targets, simplified mobile animation, efficient image loading, no horizontal overflow, all major modern browsers.

## 17. SEO (CONFIRMED)

Strategy: personal artist branding; artist and portrait commissions in Abuja; contemporary and experimental visual art. Research and recommend keywords (record in `docs/seo-keywords.md` with sources; do not fabricate search-volume data).
Implement: unique titles and descriptions, Open Graph, social graphics, canonical URLs, sitemap, robots.txt, structured data (artist, website), alt text, clean URLs, internal links, Search Console verification instructions.
- No domain exists. Use a single `NEXT_PUBLIC_SITE_URL`; **do not publish placeholder canonical URLs**; omit host-dependent output until it is set.
- GA4 and Search Console. **GA4 loads only after consent.**

## 18. Accessibility, performance, security, privacy

**Accessibility (WCAG 2.2 AA):** semantic HTML, keyboard navigation, visible focus, accessible forms with screen-reader-announced errors, accessible lightbox, correct heading hierarchy, descriptive alt, accessible contrast in both themes, reduced motion, proper labels, touch-friendly controls. Usable without animation.

**Performance:** LCP ≤ 2.5 s, INP ≤ 200 ms, CLS ≤ 0.1. Optimised responsive images, minimal client JS, server components, lazy loading, efficient fonts, no layout shift, efficient animation, Lighthouse. Never sacrifice artwork quality merely to raise a score.

**Security:** Zod, Turnstile, honeypot, rate limiting, security headers (CSP, etc.), environment-variable protection, secure upload validation, safe input handling. Create `.env.example` (names only, no secrets) and document every variable. Never log or expose secrets or raw errors.

**Legal pages:** Privacy, Terms, Commission Policy, Copyright and Artwork Usage, Cancellation and Refund. Drafts are marked "Draft — pending artist approval and legal review". Never present them as legally reviewed. Forms collect personal data and an image, so the privacy draft must cover them and the consent mechanism.

## 19. Error handling (CONFIRMED)

Branded states for: unexpected errors (`error.tsx`, `not-found.tsx`, `global-error.tsx`), form submission failure, form success, email failure, missing artwork image, unavailable image, upload failure, invalid submission, rate limiting. No raw technical errors shown. Never claim email success on failure.

## 20. Future expansion (seams only, nothing built)

Admin dashboard, online payments, commission deposits, blog/journal, newsletter, full CMS. Keep content access behind a small data layer and integrations behind modules so these can be added without rewrites. Do not overengineer.

### 20.1 Project organisation (recommended; verify against the real repo first)
```
app/                 routes, layouts, route handlers (app/api/*)
components/ui/       shadcn/ui components
components/          custom UI (gallery, nav, hero, lightbox, cursor, etc.)
features/            commission/, contact/, gallery/ (components, hooks, schemas per feature)
content/             artworks, exhibitions, policies, drafts (typed)
config/              site, contact, social, commissions, theme tokens
lib/                 utils, seo, validation (zod), server/ (resend, cloudinary, turnstile, ratelimit)
emails/              email templates
hooks/  types/
styles/              global CSS and design tokens
public/              logo, artwork, artist photos
tests/               unit/ and e2e/
docs/                PRD, technical, content guide, testing report, maintenance
```
Do not overwrite working files; adapt to what exists.

## 21. Development workflow (work in phases; stop at each gate for review)

1. **Repository and asset inspection.** Inspect directory, framework, `package.json`, Next config, Tailwind version/config, shadcn config/version, app structure, existing docs and env config; locate the FEGART folder; inspect logo formats, artwork images and artist photos (dimensions, formats, resolution vs. zoom suitability); find conflicts and missing dependencies. Do not assume an empty repo; do not replace working dependencies.
2. **Assessment and plan.** Concise assessment: strengths, required changes, missing assets/config, risks, folder structure, sequence. Present the draft options (taglines, headlines) for approval.
3. **Design system.** Colour tokens, typography, spacing, widths, breakpoints, Tailwind and shadcn theme, component variants (buttons, form controls, navigation, gallery), theme system, motion rules.
4. **Core website.** Layout, navigation, footer, Home, About, Works, Artwork detail, Commissions, Exhibitions, Contact, legal pages (with approved-or-hidden logic).
5. **Integrations.** Resend, Cloudinary, Turnstile, Upstash, Route Handlers, analytics consent, SEO infrastructure.
6. **Motion and refinement.** Hero animation, scroll reveals, gallery transitions, lightbox, zoom, page transitions, cursor, preloader, theme interactions. Check accessibility and performance continuously.
7. **Testing.** Run required checks; fix critical issues; never ignore TS errors, failing tests or broken links.
8. **Deployment preparation.** GitHub repo, Vercel config, environment guide, deployment and domain-connection instructions, analytics and Search Console setup, launch checklist.
9. **Documentation and handover.**

Do not start a phase's work until the previous gate is accepted unless told otherwise.

## 22. Testing, documentation and acceptance

### 22.1 Tooling
Playwright, Vitest, ESLint, TypeScript checks, Prettier, Lighthouse.

### 22.2 Coverage
Functionality: navigation, theme switching, filtering, detail pages, lightbox, zoom, gallery navigation, both forms, uploads, notification and confirmation emails, WhatsApp links, social links, availability status, error states.
Responsive: small mobile, large mobile, tablet, laptop, desktop.
Accessibility: keyboard, screen reader, focus management, contrast, reduced motion, form labels and errors.
SEO: metadata, canonicals, sitemap, robots, structured data, alt text.
Security: server validation, rate limiting, upload validation, env protection, spam protection.
Performance: Core Web Vitals, Lighthouse, image optimisation, layout stability.

**Never claim a test passed unless it was actually executed.** Tests needing live credentials or a domain stay "not run" until they truly are.

### 22.3 Required documentation (`docs/`)
- Technical: architecture, folder structure, technologies, setup, build, env variables, third-party services, email handling, uploads, security, testing, deployment, maintenance.
- Non-technical content guide (readable by a non-developer): add/replace artwork images, titles, mediums and categories, years and dimensions, availability, approved prices, Instagram URLs, feature on homepage, add/update exhibitions, replace logo and artist photos, update contact and social links, change commission availability, update form options.
- Testing report: executed, passed, failed, fixed, remaining, accessibility, performance, browser and mobile results. Never fabricate.
- Maintenance guide: install, run, update dependencies, add content, check email delivery, manage env variables, troubleshoot, deploy.

### 22.4 Launch is NOT declared until
Production build succeeds; TypeScript, ESLint and formatting are clean; unit and Playwright tests pass; navigation, published links and buttons work; forms deliver; notification and confirmation emails work; reference uploads work; spam protection works; filtering, detail pages, lightbox and zoom work; theme switching works; mobile layouts work; major browsers checked; accessibility checks complete; SEO metadata present; sitemap and robots correct; secrets protected; no fabricated content; missing information documented; Vercel, technical, content-update and maintenance docs complete; pre-launch checklist lists all outstanding approvals.
Do not claim production readiness while integrations, tests or content remain incomplete.

## 23. Factual accuracy safeguards and approval checklist

**Never invent:** credentials, qualifications, exhibitions, awards, clients, prices, dates, email addresses, social URLs, domain names, deposit percentages, refund amounts, achievements, personal history. No lorem ipsum, fake testimonials, fake artwork, fake exhibitions. No non-functional buttons; every interactive element performs its action.

**When information is missing:** build the structure; prepare internal drafts under `content/drafts/`; mark them "UNAPPROVED"; keep them unpublished; hide incomplete public sections; add the item below.

Mechanism: every content item that needs approval carries `approved: boolean` (default `false`); the site renders only approved items. Keep a list of unapproved items in `docs/approvals.md`.

### Outstanding items (all open)
- [ ] Official email
- [ ] Instagram URL (and other socials)
- [ ] Domain (needed for verified Resend sender, canonicals, sitemap, OG URLs)
- [ ] Formal art education: institution, qualification, dates
- [ ] Verified exhibition history
- [ ] Artwork images and complete records (image, title, medium, year, dimensions required)
- [ ] Artist photographs
- [ ] Logo files
- [ ] Approved biography
- [ ] Approved artist statement
- [ ] Approved creative-process description
- [ ] Approved tagline
- [ ] Approved homepage headline
- [ ] Deposit percentage
- [ ] Final refund amounts and deductions
- [ ] Final commission restrictions
- [ ] Final delivery policy details
- [ ] Final legal policy wording (qualified legal review recommended)
- [ ] Confirm recommendations in section 24

The artist supplies logo, artwork and photographs in one folder; Phase 1 locates it.

## 24. Recommendations and open design questions for the artist

1. Closed-state form behaviour ("register interest", section 10.1).
2. One `medium` plus multiple `categories` per artwork (section 9.1).
3. Animation ownership split (section 5).
4. Preloader constraints (section 15).
5. Add root `CLAUDE.md` containing `@AGENT.md`.
6. A domain is a hard dependency for verified email sending, canonicals and sitemap; consider securing one soon even though purchase is out of scope.
7. Third-party accounts to create before Phase 5: Resend, Cloudinary, Cloudflare Turnstile, Upstash, Google Analytics 4 and Search Console, Vercel, GitHub.
8. Request artwork files at the highest available resolution, plus close-ups, so zoom is honest.

## 25. Environment variables (names only; document each in `docs/`)

`NEXT_PUBLIC_SITE_URL`, `RESEND_API_KEY`, `CONTACT_RECIPIENT_EMAIL`, `EMAIL_FROM`, `CLOUDINARY_CLOUD_NAME`, `CLOUDINARY_API_KEY`, `CLOUDINARY_API_SECRET`, `NEXT_PUBLIC_TURNSTILE_SITE_KEY`, `TURNSTILE_SECRET_KEY`, `UPSTASH_REDIS_REST_URL`, `UPSTASH_REDIS_REST_TOKEN`, `NEXT_PUBLIC_GA_MEASUREMENT_ID`. Only `NEXT_PUBLIC_*` values may reach the client. Commit `.env.example`, never `.env*.local`.
