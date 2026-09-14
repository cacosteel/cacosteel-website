# CACO Steel SEO deployment checklist

## Implemented in this package
- Explicit, stable 48x48 `/favicon.ico` declaration for Google Search and browsers.
- Centralized meta descriptions, canonical URLs, robots directives, Open Graph and Twitter metadata.
- Organization, WebSite and WebPage JSON-LD structured data, including the preferred logo, office address, sales contact and official LinkedIn profile.
- Unique SEO titles and descriptions for Home, About, Products, Services, Resources, Contact and Terms.
- 1200x630 social sharing image at `/public/images/caco-steel-social.jpg`.
- Google Maps link, directions action and lazy-loaded map on the Contact page.
- `/legal` mapped to `/terms` in Astro redirects.
- Sitemap integration configured to omit the legacy `/legal` route.
- `robots.txt` points to the canonical `www.cacosteel.com` sitemap.

## Hosting / DNS status and actions
1. `https://www.cacosteel.com` is the canonical host in site metadata.
2. `cacogroup.com` and `www.cacogroup.com` were verified on 2026-09-14 to return a Vercel 308 redirect to `https://www.cacosteel.com/`.
3. Confirm that path-preserving redirects work (for example, `/products` should redirect to the same path), not only the home page.
4. Confirm `https://cacosteel.com/*` redirects to the `www` host and that HTTP redirects to HTTPS.
5. Ensure `/legal` returns a real HTTP 301/308 to `/terms` at the host/CDN layer. Astro's static fallback can emit an HTML redirect, but the hosting-layer redirect is preferred for a migrated indexed URL.

## Google Search Console after deployment
1. Domain ownership was verified by the owner; the DNS TXT verification record was confirmed live on 2026-09-14.
2. `https://www.cacosteel.com/sitemap-index.xml` was submitted by the owner and returns HTTP 200.
3. Inspect and request indexing for `/`, `/about`, `/products`, `/services`, `/resources`, `/contact`, `/terms`.
4. Inspect `/legal` and confirm Google sees the permanent redirect to `/terms`.
5. Check Page indexing, Sitemaps and Core Web Vitals after the new build has been live.

## Google Business Profile / Maps
1. The owner-confirmed office location is `Meltem Mahallesi, Muratpaşa, Antalya, 07090, Türkiye` at `36.893134, 30.666729`.
2. The existing `CACO STEEL` Business Profile was claimed and the corrected location was submitted to Google; approval is pending as of 2026-09-14.
3. Use the business name and address exactly as they appear on signage and official company materials; avoid creating duplicate profiles.
4. Keep the service area empty because export markets are not local service areas; describe office visits as available by prior appointment only.
5. Until Google approves the corrected Business Profile, the website links directly to the owner-confirmed coordinates rather than the old listing.

## Build note
`npm run build` completed successfully on 2026-09-14. The missing homepage image references were replaced with existing project assets.
