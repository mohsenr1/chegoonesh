# Search discovery review · 2027-01-01

Local implementation complete; publication and Google's next crawl remain separate.

## Search Console evidence

Reviewed the owner's [URL-prefix property](https://search.google.com/search-console?resource_id=https%3A%2F%2Fchegoonesh.ir%2F). The domain property is not verified for this account; use the URL-prefix property for this site.

- Page indexing, last updated December 28, 2026: 18 indexed URLs and four excluded URLs, all “Page with redirect.” The examples were `/index.html`, `/fridge.html`, `/train.html` and `/wind.html`.
- Direct public requests verified a single 308 redirect from each example to `/`, `/fridge`, `/train` and `/wind`. Retain these deliberate migration redirects. They are expected exclusions, not four missing articles. Do not request removal or change them back to duplicate 200 pages.
- Sitemap: Success, last read December 29, 2026, 13 discovered pages and zero videos. The public XML contains only the 13 canonical clean URLs.
- Overview: 11 HTTPS URLs, zero non-HTTPS URLs; no Core Web Vitals data. No measured performance improvement is claimed.
- Performance, default three-month window: 4 clicks, 106 impressions, 3.8% CTR and average position 6.8. Visible queries included «چگونه از باد برق تولید می شود کلاس دوم» (2 impressions), «ساخت دوربین با عدسی» (2) and «بال هواپیما» (1), each with zero clicks. This is too little evidence for a broad keyword rewrite. Do not treat these counts as search volume or learner research.
- The public `/favicon.ico` returned 404 before this change. Security/manual-action reports and individual URL inspection were not reviewed.

Google explains [expected indexing exclusions](https://support.google.com/webmasters/answer/7440203) and [favicon requirements](https://developers.google.com/search/docs/appearance/favicon-in-search). Favicon eligibility and valid markup do not guarantee a search appearance or ranking.

## Implementation and asset record

`assets/favicon.svg` is an original vector adaptation of the existing six-part mark in `shell.mjs`, with a teal background and cream mark for small-size contrast. It introduces no third-party imagery, characters or animals. The project retains the existing mark's ownership; no external asset license is introduced. `tools/assets.mjs` generates `favicon.png` (96×96), `favicon.ico` (48×48 PNG frame) and `apple-touch-icon.png` (180×180). The SVG is the editable source and is not a new learner illustration.

Every public page declares the icons with stable URLs. Icon URLs deliberately bypass query-based asset versioning; other assets retain their existing hashes. Preview serves PNG/ICO with image MIME types. The export validator admits these generated formats.

The homepage has a clearer Persian description and introductory paragraph. Shared discovery metadata adds Twitter cards, image alternatives, publisher/site relationships, free learning-resource metadata, and visible two-step Persian breadcrumbs with matching `BreadcrumbList` markup on articles. Social previews use the existing sky image for the homepage, train and wind; machines for gear and circuits. Existing detailed article titles, explanations, section IDs, sources and topic IDs remain intact. No review dates, authors, ratings or claims of rich-result eligibility were invented. No knowledge-graph or glossary update is needed because scientific content and relationships did not change.

## Verification and next milestone

The regression check is `node tests/verify-search.mjs` against the local preview. It verifies canonical membership, redirects, unique titles/descriptions, Persian language/direction, stable icon links, decoded PNG dimensions, ICO framing, matching breadcrumbs and social descriptions, and existing versioned assets. Run the normal homepage, theme and lesson checks for the shared breadcrumb and introduction layout.

Passed locally on January 1: `node build.mjs`, `node check.mjs`, `node tests/architecture.mjs`, and `verify-search`, `verify-home`, `verify-theme`, `verify-lessons`, `verify-scenes` under `tests/`. The browser checks used Microsoft Edge and the live loopback preview. `check.mjs` covered 1440, 900, 375 and 320 CSS pixels plus its script-disabled fallback; theme checks included 1280, 375 and 320. Visually inspected the generated favicon and the rendered camera breadcrumb in the separate browser. Verified Markdown file links, UTF-8 and `git diff --check`. The four live redirect destinations returned 200 with self-canonicals. The full test suite and post-deployment comparison were not run; no simulations or scientific claims changed.

After an approved release, run `node tests/verify-search.mjs --live`, inspect `/`, `/camera` and `/lens` in URL Inspection, and request a homepage recrawl if needed. Keep the successful sitemap submission. Recheck clean-URL indexing, queries and favicon appearance after Google processes the release. Do not press “Validate fix” for redirects that intentionally remain in place.
