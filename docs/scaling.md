# Growing Chegoonesh · architecture review

18 December 2026 · Original review against 42778d8. See the [implementation record](architecture.md#lesson-registry) for current behavior. The numbered proposals below are the original design, not a completion checklist. Extends the [architecture handbook](architecture.md) and [milestones 4 and 5](../ROADMAP.md).

Keep the static Persian encyclopedia, optional interactions and separate private services. Organize the code around the most frequent change: publishing one lesson. A contributor should be able to add a standard lesson inside one folder without editing the homepage, account server, sitemap or browser tests.

## Evidence

In an isolated Node process, append copies of the wind topic with unique IDs and a new category to the in-memory topics array. Call homepage() and count UTF-8 bytes and elements with linkedom before shell and SEO processing. No files generated. These are illustrative source sizes, not network measurements or phone timings.

| Topics | Homepage bytes | HTML elements |
|---:|---:|---:|
| 10 | 22,007 | 294 |
| 11 | 22,616 | 299 |
| 100 | 76,817 | 744 |
| 500 | 322,017 | 2,744 |
| 1,000 | 628,517 | 5,244 |

The eleventh card appeared but the new category had no filter. [Catalog](../catalog.mjs) repeats each topic in the shelf, garden and achievement list. [Canopy](../site/canopy.js) builds branches for every bud. [Shell](../shell.mjs) embeds all topic IDs even on individual lessons. Separate article count from visible tree complexity.

## Migration order

1. **Make publishing predictable.** Inventory the ten topic IDs, twelve public URLs, existing anchors and progress keys as a compatibility fixture. The homepage is a page without a topic; wing is a supporting page without an independent leaf. Model pages separately from achievements. Give each page a path, owner, renderer, review status, explicit release permission and asset list. Preserve previously released pages and their actual review state. Default new work to private preview. Derive filters, search, sitemap and valid account topics from the approved records. Keep editorial order explicit. Fail on duplicate paths, broken links, missing assets or unpublished dependencies.
2. **Build a clean release.** [Build](../build.mjs) copies into an existing directory and processes every HTML file found there. [Search](../search.mjs) limits indexing but cannot remove a leftover file. Render to a fresh staging directory from declared inputs. Verify exact output membership, licenses, links and private-file exclusions before replacing the previous export. Test a removed page and a failed build. Keep the previous successful artifact for rollback. Never use a production directory as staging.
3. **Move one lesson at a time.** Pilot wind under content/wind/ with metadata, Persian article, challenge, sources and assets. Keep shared renderers in tools/, shared browser behavior in site/, and the registry in knowledge/. Preserve existing CLI entry points. Migrate one workshop next, then flight with wing. Keep specialized 3D code beside its lesson. Replace file-name exceptions with renderer selection. Keep legacy adapters until output parity is verified.
4. **Bound the homepage.** Feature a small editorial selection and link to paginated static subject pages. Keep a complete crawlable directory. Load a compact Persian search index on demand, with local file and no-script fallbacks. Group the tree by subject and render only the active group; preserve direct access to every earned leaf. Test a learner with hundreds of leaves, mixed Persian spellings and the last page in a category. Measure layout and input delay on a basic phone.
5. **Separate accounts from editorial code.** [Accounts](../accounts.mjs) imports the catalog, which imports workshop rendering. Supply a generated topic-ID manifest to the server instead. Preserve the legacy camera keys and one leaf per person per topic. Package server dependencies alongside the matching static release. Smoke-test that package in isolation before switching imports; the hosted copy list is manual. Revisit shared session storage before running multiple server instances.

## First change to approve

Start with compatibility fixtures and a read-only registry adapter over existing data. Keep HTML and URLs unchanged. Replace literal totals in [home checks](../tests/verify-home.mjs) and [search checks](../tests/verify-search.mjs) with exact set comparisons against the release fixture, retaining independent assertions for critical URLs and leaf IDs. Test an eleventh topic in a new category, a supporting page and a private draft. An unexpected omission must still fail. Add a single local verification command and run the same checks on a clean checkout before merging.

Defer framework replacement, a CMS and service splitting. Reassess with evidence: time to publish a lesson, number of shared files edited, clean build time, initial transfer size, search latency and phone rendering cost. No traffic or server capacity conclusion follows from the synthetic test.
