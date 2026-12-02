# Digitora AG — Final SEO & Launch Checklist

Updated: 1 December 2026

## Completed in this source package

- Preserved unique page titles, meta descriptions, canonical URLs, robots directives and Open Graph descriptions across all 11 public HTML pages.
- Added a consistent 1200 × 630 social-share image and Twitter image metadata.
- Added the business-enquiry contact point to the homepage Organization JSON-LD; no unconfirmed street address was added.
- Kept the existing service-page Service structured data and verified its JSON syntax.
- Updated sitemap `lastmod` values to 2026-12-01.
- Consolidated iframe lazy-loading to one observer and restored pointer/touch interaction for the Design Feather live preview.
- Improved primary CTA contrast, button shape, hover/active states and keyboard focus visibility.
- Replaced generic “scroll to explore” filler labels in the live HTML with meaningful navigation/action labels.
- Corrected the swapped Brand Identity and CGI service-page visual assets.

## Required after deployment (owner / hosting access needed)

1. Upload the complete package contents to the domain document root, preserving the `assets/` folder structure.
2. Confirm that `https://digitoraag.com/` is the chosen canonical host. Redirect HTTP to HTTPS and redirect the alternate `www` host to the canonical host at the hosting/CDN layer. Do not add a redirect rule until the host configuration is confirmed.
3. Open these URLs directly and confirm HTTP 200: `/`, `/about.html`, `/services.html`, `/process.html`, `/projects.html`, `/pricing.html`, `/contact.html`, and all four `pricing-*.html` pages.
4. Open `https://digitoraag.com/robots.txt` and `https://digitoraag.com/sitemap.xml` in a browser. Confirm the deployed files match this package.
5. Verify the domain in Google Search Console (DNS Domain property is preferable). This requires access to the domain DNS. No verification token was fabricated or inserted.
6. Submit `https://digitoraag.com/sitemap.xml` in Search Console. Use URL Inspection for the homepage, Services, Projects and each service detail page; request indexing where appropriate.
7. Check the Page indexing report for blocked pages, duplicate canonicals, crawled-not-indexed pages and server errors. Check Core Web Vitals after sufficient real-user data is available.
8. Confirm mobile layout, form submission handoff, WhatsApp links and all live previews on an actual phone and desktop. Third-party sites can independently block iframe embedding; if they do, retain the “Open Full Site” link.
9. Add GA4 or another analytics tool only with the correct property ID and any required privacy/consent setup. The package does not invent a tracking ID.
10. Publish genuinely useful, original articles and verified case studies over time. Ask clients for permission before publishing project details, logos or backlinks.

## Ranking reality

This package improves technical foundations and on-page clarity. It cannot guarantee a ranking, a position, traffic or an indexing date. Search visibility also depends on Google's crawling and indexing, the live server, competing pages, original content, site reputation, relevant links and continued updates. Google Search Console submission is a discovery aid, not a guarantee of inclusion.
