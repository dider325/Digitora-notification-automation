# Digitora AG — SEO Implementation & Growth Plan

Prepared: 29 November 2026  
Canonical host used in this build: `https://digitoraag.com` (confirm the live preferred host before deployment).

## Implemented in the source

- Rebuilt `pricing.html` as a four-service editorial index with the supplied laptop visuals; the wall of package-price cards is no longer shown on the index page.
- Added four crawlable service/package pages: website design & development, brand identity, CGI image/video ads, and AI/business automation.
- Preserved the supplied package names, descriptions, inclusions and enquiry links. Public prices remain only on the CGI page; website, brand identity and automation setup/retainer prices are hidden.
- Added unique page titles and descriptions, canonical URLs, Open Graph/Twitter metadata and index/follow directives to all public HTML pages.
- Added Organization, WebSite and WebPage structured data on the homepage and Service structured data on the four dedicated service pages.
- Added `robots.txt` and `sitemap.xml` for the eleven public pages.
- Added contextual internal links between the Services page, pricing index and individual service/package pages.
- Converted the four laptop visuals to transparent WebP assets and updated alt text/markup.

## Keyword map

These are target phrases to use naturally in the relevant title, H1, opening copy, internal links and supporting content. They are a strategic map, **not verified search-volume or difficulty figures**; Search Console and a paid keyword platform were not connected.

| Page | Primary target | Supporting phrases |
|---|---|---|
| Home | digital agency in Dhaka, Bangladesh | digital studio Bangladesh; website, CGI and automation agency |
| Website solutions | website design and development in Dhaka | website development company Bangladesh; landing page design Bangladesh; e-commerce website development Bangladesh; corporate website design Dhaka |
| CGI solutions | CGI product ads Bangladesh | CGI video ads Bangladesh; 3D product advertising; product image ads Bangladesh |
| Brand identity | brand identity design Bangladesh | visual identity design Dhaka; logo and brand system; brand guidelines |
| Automation | business automation Bangladesh | AI chatbot development Bangladesh; AI receptionist; workflow automation for business |
| Services | digital services in Dhaka | web design, CGI advertising, brand identity, AI automation |
| Portfolio | website design portfolio Bangladesh | business website projects; e-commerce website examples |
| Contact | digital agency Dhaka contact | website development consultation Bangladesh |

Do not force every phrase onto the homepage. Each dedicated service page should own its subject, while the homepage and Services page summarize the full offer.

## Content plan

Publish helpful, original resources that answer buyer questions and link to the matching service page. Suggested first topics:

1. **Landing Page or Full Website: Which Does a Bangladesh Business Need?** Link to the website solutions page.
2. **What Makes an E-commerce Website Ready for Real Orders?** Cover product information, mobile usability, enquiry/order paths and operational needs without inventing performance claims.
3. **How CGI Product Ads Help Show a Product Before a Customer Holds It.** Explain the creative process and when CGI visuals are appropriate; link to CGI packages.
4. **Brand Identity Beyond a Logo: Building a Consistent Visual System.** Link to Brand Identity.
5. **AI Chatbot, AI Receptionist or Workflow Automation: Where Should a Business Start?** Explain use cases and limitations; link to automation.

For each article: use a descriptive title and one clear H1; answer the query directly near the top; include original examples/screenshots where approved; link to a relevant project and service page; add an author/editorial review line; update the article when information changes. Do not fabricate client results, testimonials, awards, credentials or statistics.

## Backlink acquisition plan

Backlinks cannot be truthfully created by editing the website ZIP. They require real, relevant third-party references. Prioritize:

1. Ask completed clients for permission to add a small “Website by Digitora AG” credit linking to the relevant project/service page. Do not add it without approval.
2. Publish genuine portfolio/case-study pages and invite clients to link to the project story from their own sites or social profiles.
3. Create accurate company profiles on relevant agency directories and professional platforms. Check editorial rules, costs and listing quality before paying. Potential starting points include Clutch, GoodFirms and DesignRush directory categories for Dhaka/Bangladesh.
4. Offer useful design/development/commerce articles to relevant Bangladeshi business, e-commerce and entrepreneur publications; request an editorial link only where it genuinely supports readers.
5. Build partner references with real complementary businesses (photographers, branding specialists, hosting providers, business consultants) where there is an actual working relationship.

Avoid bulk directory blasts, paid link farms, PBNs, automated comment links, irrelevant guest-post packages and promises of a fixed backlink count. Relevance, editorial control and genuine referral value matter more than raw link count.

## Technical / deployment checks still required

- Confirm the canonical host and redirect policy: this build assumes `https://digitoraag.com` and non-www URLs. If the live site uses `www` or another primary domain, update canonical tags, JSON-LD URLs, `robots.txt` and `sitemap.xml` together.
- Deploy all files to the domain document root so `index.html`, all CSS/JS, `assets/`, `robots.txt` and `sitemap.xml` are publicly reachable.
- Confirm HTTPS, HTTP 200 responses for all eleven canonical pages, HTTP-to-HTTPS redirects and a redirect from the alternate host to the chosen canonical host.
- Confirm no hosting-level `X-Robots-Tag: noindex`, password wall, firewall or CDN rule blocks Googlebot.
- After deployment, submit `https://digitoraag.com/sitemap.xml` in Search Console and inspect the homepage plus each service page. Search Console connection/submission was not performed because account and DNS access are not available in this source-editing task.
- Check mobile Core Web Vitals and real-device behavior. This code-only environment cannot verify actual LCP/INP/CLS, server response times, caching, CDN compression or browser/device rendering.
- The four laptop images were converted to WebP. Review visual quality on the deployed site and keep the PNG sources as fallback/reference assets.

## Search research snapshot

Current third-party search-result directories show Dhaka/Bangladesh provider discovery around website design/development and brand identity. These are useful for category language and profile opportunities, but directory rankings are not Google keyword-volume measurements. Examples checked 29 November 2026:

- Clutch — Dhaka web design companies: https://clutch.co/bd/web-designers/dhaka
- GoodFirms — Dhaka web design companies: https://www.goodfirms.co/directory/city/top-web-design-companies/dhaka
- DesignRush — Dhaka website design & development agencies: https://www.designrush.com/agency/website-design-development/bd/dhaka
- Google Search Central — Search Essentials: https://developers.google.com/search/docs/essentials
- Google Search Central — title links: https://developers.google.com/search/docs/appearance/title-link
- Google Search Central — snippets/meta descriptions: https://developers.google.com/search/docs/appearance/snippet
- Google Search Central — canonical URLs: https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
- Google Search Central — image SEO: https://developers.google.com/search/docs/appearance/google-images

## Expected outcome

This work improves crawl paths, page relevance, metadata and the service-to-package journey. It does **not** guarantee a Google position or immediate traffic. Rankings depend on the live domain, competition, original content, reputation, relevant backlinks, technical delivery and ongoing improvements.


## 1 December 2026 — final source audit update

The final source package was rechecked before delivery. All eleven public pages have a unique title, a meta description, a canonical URL, an index/follow robots directive, Open Graph title/description and one H1. The existing robots.txt and XML sitemap are present; sitemap lastmod values were refreshed to 2026-12-01. A 1200 × 630 Digitora social-share image and matching Open Graph/Twitter image metadata were added. The homepage Organization data includes the public business-enquiry contact point; no unconfirmed public address was added. The Brand Identity and CGI detail-page visual assets were corrected.

The Design Feather iframe was not scrollable because it inherited `pointer-events: none` from the shared preview CSS. The iframe loader in pages.js duplicated the loader in script.js. The final source uses one lazy-loader, makes the Design Feather iframe interactive on desktop and touch devices, and retains a direct external link as fallback. Primary CTAs now have clearer contrast, rounded styling, hover/active states and keyboard focus outlines. Generic scroll prompt filler copy was removed from the live page text.

The source package itself cannot verify the deployed host, redirect behavior, HTTP status, iframe headers, Search Console property, actual crawl/index state, real-user Core Web Vitals or ranking positions. Complete the owner-side actions in `DEPLOYMENT-SEO-CHECKLIST.md` after upload. No Google Search Console verification token, analytics measurement ID, client review, search volume or backlink has been invented.
