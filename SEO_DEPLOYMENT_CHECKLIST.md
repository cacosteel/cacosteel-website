# CACO Steel SEO deployment checklist

## Implemented in this package
- Explicit, stable 48x48 `/favicon.ico` declaration for Google Search and browsers.
- Centralized meta descriptions, canonical URLs, robots directives, Open Graph and Twitter metadata.
- Organization, WebSite and WebPage JSON-LD structured data, including the preferred logo, office address, sales contact and official LinkedIn profile.
- Unique SEO titles and descriptions for Home, About, Products, Services, Resources, Contact and Terms.
- 1200x630 social sharing image at `/public/images/caco-steel-social.jpg`.
- Google Maps link, directions action and lazy-loaded map on the Contact page.
- Canonical trailing-slash URLs are enforced consistently in Astro, internal links and Vercel.
- Vercel HTTP 301 redirects cover `/aboutus` to `/about/`, `/legal` to `/terms/`, and `/sitemap.xml` to `/sitemap-index.xml`.
- Sitemap integration configured to omit the legacy `/legal` route.
- `robots.txt` points to the canonical `www.cacosteel.com` sitemap.

## Hosting / DNS status and actions
1. `https://www.cacosteel.com` is the canonical host in site metadata.
2. `cacogroup.com` and `www.cacogroup.com` were verified on 2026-09-14 to return a Vercel 308 redirect to `https://www.cacosteel.com/`.
3. Path-preserving redirects were verified (including `/products`).
4. `https://cacosteel.com/*` redirects to the `www` host, and HTTP redirects to HTTPS.
5. After deploying `vercel.json`, verify `/aboutus`, `/legal`, and `/sitemap.xml` return HTTP 301 responses to their canonical destinations.

## Google Search Console after deployment
1. Domain ownership was verified by the owner; the DNS TXT verification record was confirmed live on 2026-09-14.
2. `https://www.cacosteel.com/sitemap-index.xml` is successful and Google discovered all 9 submitted pages on 2026-09-14.
3. The Page indexing report last updated 2026-09-04 and showed 6 indexed URLs. Historical exclusions included the previously missing `/products`, obsolete `/aboutus`, intentional host redirects, and slash-variant duplicates.
4. After the canonical-routing deployment, inspect and request fresh indexing for `/`, `/products/`, `/contact/`, `/about/`, and `/services/`.
5. Remove the obsolete zero-page `https://www.cacosteel.com/sitemap.xml` submission after confirming its replacement remains successful.
6. Start validation for the 404 and canonical issues only after the HTTP redirects are live; do not validate intentional HTTP/apex-host redirects.

## Google Business Profile / Maps
1. The owner-confirmed office location is `Meltem Mahallesi, Muratpaşa, Antalya, 07090, Türkiye` at `36.893134, 30.666729`.
2. The existing `CACO STEEL` Business Profile was claimed and the corrected location was submitted to Google; approval is pending as of 2026-09-14.
3. Use the business name and address exactly as they appear on signage and official company materials; avoid creating duplicate profiles.
4. Keep the service area empty because export markets are not local service areas; describe office visits as available by prior appointment only.
5. Until Google approves the corrected Business Profile, the website links directly to the owner-confirmed coordinates rather than the old listing.

## Build note
`npm run build` completed successfully on 2026-09-14. The missing homepage image references were replaced with existing project assets.
