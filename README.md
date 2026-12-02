# Digitora AG — Digital Portfolio

A static HTML/CSS/vanilla JavaScript portfolio with GSAP, ScrollTrigger, Lenis and a Three.js particle hero.

## Run locally

Open `index.html` directly in a modern browser, or serve this folder with any static HTTP server. No build step is required.

## Recent responsive and portfolio updates

- Moved the five circular client/partner logo placeholders directly below the hero.
- Replaced the early “The Studio” intro label/content with an agency-focused “Our Point of View” section.
- Renamed the lower studio profile to “About Digitora”.
- Added live website preview cards for Moiré Studio, FAÉ Haus Studio, AKCO Real Estate, EcoSafe Bangladesh and Furniture Zone (ongoing), while retaining the next-project card and the existing experiments archive.
- Enabled iframe previews on mobile and desktop. Iframes are lazy-loaded shortly before entering the viewport to reduce initial network work.
- Reworked mobile project cards and the Ideas in Progress gallery to use the available viewport width and avoid fixed multi-column overflow.

## Important iframe note

A destination website can independently block embedding through its own `X-Frame-Options` or Content-Security-Policy headers. The portfolio cannot override another site's security policy. When a live preview is blocked by its owner, the project card remains linked to open that website directly.

## Deployment

Upload the contents of this folder to the document root of a static hosting service or web server. Ensure `index.html`, `styles.css` and `script.js` remain in the same directory. External libraries and fonts are loaded from CDNs.

## Before publishing

- Replace the five circular logo placeholders with approved client/partner marks.
- Confirm that all five project websites permit iframe embedding if inline live previews are required.
- Confirm the displayed service, pricing and contact information.
- Test the final build on physical iOS and Android devices, including iframe permissions and scroll performance.


## Dedicated About page

- Added `about.html` as a separate editorial studio story, using the existing Manrope / DM Mono typography, monochrome palette, header, footer, GSAP, ScrollTrigger and Lenis setup.
- Added responsive, reduced-motion-aware About-specific reveals, abstract CSS artwork, interactive principle panels and a scroll-progress process sequence.
- Updated the homepage Studio navigation, point-of-view About CTA and footer Studio link to open `about.html`.
- The About page links back to the existing homepage sections for Work, Capabilities, Approach, Pricing and Contact.
- No homepage sections, portfolio previews, particle hero, services, pricing or contact behavior were redesigned.

## About page refinement — November 2026

- Reordered the About hero so the editorial label, headline, supporting copy and scroll cue lead the experience on every viewport. The former hero information card has been removed from the first-screen layout.
- Added the four capability categories as editorial rows: Digital Experiences, Creative Direction, CGI & Creative Visuals, and AI-Powered Systems.
- Replaced the About-page orbit, principle and collaboration artwork with meaningful text-led layouts. The original four principle descriptions remain intact, with the requested supporting points added.
- Reworked the collaboration process into Listen, Align, Create and Deliver, with concise explanations of the shared workflow.
- Rebuilt the monochrome wave as a layered Canvas 2D liquid horizon with desktop-only cursor distortion, mobile layer/resolution/FPS reductions, viewport pausing and reduced-motion handling.
- Kept About-specific styling and wave behavior scoped to `.about-page` / `.ab-wave-canvas`. The homepage markup and its existing experience were not edited.

### Validation performed

- `about.html` parsed successfully with Python's HTML parser.
- `styles.css` passed a CSS stylesheet parse check (zero top-level parse errors).
- `script.js` passed `node --check`.
- The 375px, 390px, 430px, 768px, 1024px and 1440px responsive layouts are addressed by scoped media queries, but were not visually browser-tested in this environment. Please verify on physical devices before production deployment.

The project remains static HTML/CSS/vanilla JavaScript and continues to load Lenis and GSAP/ScrollTrigger from the existing CDN references.


## Dedicated Services page — November 2026

- Added `services.html` as a dedicated, nine-part editorial Services experience using the existing Manrope / DM Mono typography, monochrome visual system, shared header/footer, GSAP, ScrollTrigger and Lenis setup.
- Added an editorial capability index, four service detail chapters, process timeline, connected-capabilities composition, three existing portfolio links, free initial consultation CTA and project CTA.
- Added a pinned, scroll-controlled four-laptop showcase using the four supplied PNG images. The sequence uses three visible spatial positions, eight finite transitions (two full cycles), synchronized service copy, reverse-scroll scrubbing, responsive sizing and a reduced-motion fallback.
- Added page-scoped `services.css` and `services.js`; existing homepage styles, homepage hero/particle implementation, portfolio cards/iframes and existing animation libraries were not rewritten.
- Updated the existing homepage and About-page navigation/footer capability links to open `services.html`.
- The Free Consultation CTA points to the existing homepage contact section; no booking backend or automatic scheduling is claimed.

### Validation notes

- HTML parsing, JavaScript syntax and CSS parsing are checked as part of the build. A full interactive browser/device pass is not available in this environment; test the pinned sequence, touch behavior and final visual layout in your target browsers before production deployment.


## Services showcase update (v2)
- Showcase order is Digital Experiences → CGI Ads → Brand & Identity → AI & Automation.
- The product-collage laptop is assigned to CGI Ads; the dashboard laptop is assigned to Brand & Identity.
- The showcase is pinned for one finite four-slide sequence. Directional scroll snapping advances to the next centered laptop; it does not loop.
- On mobile, the laptop stays centered with side previews removed and the caption area tightened to eliminate the oversized empty gap.
- The pinned section releases after the fourth laptop so the next page section follows naturally.


## Seven-page Digitora AG website integration — November 2026

### Pages
- `index.html` — Home (existing homepage retained)
- `about.html` — About (existing studio story retained)
- `services.html` — Services (existing service page and four-laptop showcase retained)
- `process.html` — Process (new editorial process narrative and four-stage progress treatment)
- `projects.html` — Projects (new live-preview client gallery, separate studio-work area, and genuine-evidence asset slots)
- `pricing.html` — Pricing (new package and policy page using the published website starting prices)
- `contact.html` — Contact Us (new inquiry form and free initial consultation section)

### Shared navigation and footer
All seven pages use the same seven-item navigation and shared footer. Active-page styling is set in each page's navigation markup. The logo links to `index.html`. On tablet and mobile widths, the navigation collapses into the existing menu control; selecting a link closes the menu.

### Animation and dependencies
The existing GSAP, ScrollTrigger, Lenis, and `script.js` setup remains in place. `pages.js` adds restrained ScrollTrigger reveals, a progress indicator for the four process stages, lazy iframe loading, and contact-form email-app handoff behavior. The original Home, About and Services page scripts and the four laptop assets are retained. `prefers-reduced-motion` is respected on the new editorial pages.

### Project previews and asset organization
Client website previews use the URLs supplied for Moiré Studio, FAÉ Haus Studio, AKCO Real Estate, EcoSafe Bangladesh, and Furniture Zone. Iframe embedding is controlled by each destination website; the Projects page keeps an external Visit Website link because frame restrictions cannot be overridden. Digitora's own website is shown separately from client projects. Additional concept, document, credential, and collaboration-photo positions are explicitly marked as editable asset slots; no unsupported proof assets have been fabricated.

### Contact form integration
The Contact Us form validates required fields in the browser and prepares an email to `hello@digitora.ag` through the visitor's configured email application. It does not submit to or store data on a server. To enable server-side delivery, connect the form submit handler in `pages.js` to an approved form endpoint or CRM, then display server-confirmed success and error responses. Do not remove the email-handoff disclosure unless a real backend is configured.

### Business information to confirm before publication
The existing homepage states website starting prices of ৳8,000 for a landing page and ৳10,000 for a business website, and describes custom experiences as scoped. It also states that domain, hosting, paid subscriptions, third-party services and additional content production are separate unless the proposal says otherwise, and that projects begin with an agreed advance payment with the balance tied to milestones. CGI, AI and growth projects are custom-scoped.
The supplied project information does not establish fixed delivery times, revision counts, warranty durations, or support windows. These remain clearly identified as proposal-confirmation items rather than invented commercial terms. Add approved details to the relevant package proposals before publishing fixed commitments.

### Run locally
Serve this directory using any static web server, for example:
`python -m http.server 8000`
Then open `http://localhost:8000/`. No build step is required. External fonts and animation libraries are loaded from CDNs.

## Global brand and contact refresh — November 2026
- Added the supplied white Digitora A/D monogram to the shared navigation, all page footers and the browser favicon.
- Converted the shared navigation to a fixed, translucent, blurred header so it remains visible while scrolling on desktop and mobile.
- Rebuilt the footer consistently across all seven pages with the supplied email, WhatsApp number, Facebook and Instagram links, and Baridhara DOHS address.
- Added a floating WhatsApp quick-contact pill on every page, linked to +880 1354-427130 with a prefilled project enquiry.
- Updated homepage and contact-form email handoffs to contact@digitoraag.com.


## November 2026 pricing and CTA update
- Pricing page now separates five landing-page packages from three business-website packages.
- Added custom Brand & Identity, four Creative & CGI tiers, and three AI & Automation offers.
- Package enquiry buttons and project-start CTAs open WhatsApp at +880 1354-427130.
- Process page states that revision rounds depend on the selected package.
- Removed temporary pricing/process warning notices and section-title numbering.


## Service-led pricing and SEO implementation — 29 November 2026
- Rebuilt `pricing.html` as a four-service editorial index with laptop imagery and links to dedicated package pages.
- Added `pricing-websites.html`, `pricing-brand-identity.html`, `pricing-cgi-ads.html` and `pricing-automation.html`. Original package titles, descriptions, inclusions and enquiry links are preserved; visible prices remain only on the CGI page.
- Added `pricing-services.css`, optimized transparent WebP copies of the four laptop visuals, and connected the existing Services chapters to their dedicated package pages.
- Added unique SEO titles/descriptions, canonical and social metadata, homepage Organization/WebSite JSON-LD, Service JSON-LD, `robots.txt` and `sitemap.xml`.
- Added `SEO-IMPLEMENTATION-PLAN.md` with a keyword map, content plan, backlink acquisition guidance and deployment checks.
- Canonical URL assumption: `https://digitoraag.com` (confirm the live preferred host before deployment). Search Console submission, Google Business Profile work, external backlinks and live-device testing remain out of scope / require account or deployment access.


## Pricing experience refinement — 29 November 2026
- Reworked the four-service pricing directory into alternating image/copy rows, beginning with the laptop on the left and the text on the right.
- Moved package sections directly below the hero on each service subpage to reduce the number of scrolls required to reach the available options.
- Added direct category shortcuts for the two website package groups.
- Package card copy, inclusion lists and WhatsApp enquiry links were preserved.
