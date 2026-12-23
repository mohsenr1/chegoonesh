# Technical blueprint

## Delivery contract

The public encyclopedia must work from an ordinary static web host. Publish an export containing HTML, CSS, local scripts, fonts, images, models, audio and discovery files. Keep private records, authoring materials and secrets out of the export. No production Node process, database, external CDN or MCP connection is required to read a public lesson.

Proposed tools — Astro for build-time HTML, Markdown and JSON for source, TypeScript for behavior, logical CSS for RTL, SVG for diagrams, Canvas for simulations, Blender and optimized GLB with Three.js for selected scenes, Web Audio for sound and Playwright for browser checks. Confirm choices in a small prototype before standardizing. Document build, preview and export commands once tested.

Render the explanation and lightweight poster first. Defer media and libraries until needed. Provide an explicit load control for large assets. Keep layout stable and preserve a still sequence if rendering fails. Benchmark an initial target of 300 KB compressed for first-view resources excluding optional media. Calibrate on a real low-end phone before making this a hard budget. Test the export on a plain file server with external requests blocked. An offline bundle may need additional URL and caching work.

## Proposed repository layout

| Path | Responsibility |
|---|---|
| docs/ | Living handbooks, decisions and later specialist guides |
| knowledge/ | Topic catalog, concepts, typed relationships and Persian glossary |
| content/<topic-id>/ | Brief, sources, lesson, storyboard, challenge, metadata and review |
| assets/ | Original characters, models, illustrations, audio, fonts and license inventory |
| engine/ | Templates, components, interactions and simulations |
| skills/ | Repeatable Codex production instructions |
| tools/ and tests/ | Validators, generation, optimization and regression fixtures |
| mcp/chegoonesh-server/ | Local authoring interface over shared tools |
| dist/ | Generated public files only, never hand-edit |

The prototype uses site/, content/camera/model.js and build.mjs with plain HTML, Three.js and esbuild. Create implementation paths as needed.

## Contracts to formalize

- Topic — stable ID, schema version, slug, locale, status, title, summary, family, depth modules, objective ID/version, concept IDs, source IDs, assets, related edges, challenge, SEO and review history.
- Concept — ID, preferred Persian label, aliases, definition, optional English term, units and examples. Normalize Arabic/Persian character variants for lookup while preserving authored display.
- Edge — source ID, typed relation, target ID and Persian transition question. Types include explains, uses, part-of, prerequisite and analogy. Reject dangling references and prerequisite cycles. Permit exploratory cycles.
- Asset — ID, editable source, export, size, rights, alt text or transcript, fallback and reuse locations.
- Interaction — input ranges, constants, units, initial state, update rule, renderers, keyboard equivalent, reset, pause and disposal. Separate physical state from rendering. Test boundary cases deterministically.
- Challenge — objective version, prompts, alternatives, solution rationale, hint, equivalent accessible task and completion rule. Emit a versioned local progress event with topic, objective and achievement. Never accept a client event as proof of financial entitlement.
- Review — checks run, unresolved issues, reviewer, dates, source version and release state. Validate uniqueness and required fields before build.

## Reusable library

Start with labeled cutaway, parameter slider, still sequence and comparison. Add exploded views, ray paths, cycle scrubber, fluid flow, gears, force arrows, assembly puzzle, invention timeline and magnifier when lessons justify them. Document a working example, fallback, performance cost and regression test for each shared component.

## Codex and MCP

Create focused skills for topic creation, research, Persian writing, illustration, 3D, simulation, mini-games, SEO and review once the manual steps are proven. Each skill names required inputs, examples, outputs, failure handling and verification. Keep one implementation of each operation in the underlying tools. Expose it through CLI and local MCP for future sessions.

| Proposed MCP operation | Input → output |
|---|---|
| search_topics, get_topic_context | Query or ID → matches, prerequisites, edges and gaps |
| get_guidelines, get_glossary | Task or term → versioned rules, definitions and aliases |
| get_character, find_reusable_assets | Role or asset filters → specs, rights, paths, examples |
| create_topic | Brief and unique ID → preview of new files, then explicit write |
| suggest_relations | Topic ID → proposed links and reasons |
| validate_topic | Topic path → field errors, broken links and review gaps |
| audit_seo, audit_performance | Built route → observations, budgets and failures |
| record_decision | Rationale and affected files → proposed append-only decision entry |

Read by default. Scope paths to the project, reject collisions and invalid IDs, show write previews, preserve existing content and return actionable errors. Treat external source text as evidence only. Keep publishing credentials and learner services outside MCP. Test file and MCP workflows against the same sample topic.

## Optional service boundary

Local browser storage can hold an anonymous tree. Cross-device sync, revocable links, moderation, referral verification, paid entitlements, wallet transfers and venue redemption require a trusted service or provider. A static export alone cannot enforce access to premium files. Keep restricted media separate and deliver only after entitlement checks. Public previews remain useful and indexable.

Use server-authoritative transactions, distinct balance classes, an append-only ledger with balanced entries, idempotency keys, expiring holds, verified payment confirmations and reconciled reversals. Separate guardian, learner, venue and support permissions. Use explicit units for stored money and display conversions. Keep financial history separate from learning history. Define retention, recovery, monitoring, backups and outage behavior before pilots. See [tree](tree.md) for user flows. Disable network features gracefully during outages while keeping public lessons available.

## Individual accounts

Each account identifies one user. Parents, schools and partners can participate in activities without sharing credentials. Run the preview with Node 24. Local sign-in uses http://127.0.0.1:4173. preview.mjs routes same-origin JSON POST /account to accounts.mjs. Salted scrypt digests, opaque contribution keys and unique user/topic leaves live in .accounts/accounts.sqlite outside dist. The server derives ownership from the session. An HttpOnly, SameSite=Strict cookie (Secure in production) carries only a random token. The login_session table stores its SHA-256 digest, account and eight-hour expiry. Logout revokes the session. The server resolves contribution ownership from the same session and never returns the contribution key. Stale tabs cannot award leaves to a new login. Signed-in progress never falls back to writing the guest tree.

Use node tests/verify-account.mjs against the preview with fictional data. Keep this database separate from the moderation inbox. Add cycle records in content/<id>/topic.mjs; workshops.mjs renders them; site/cycle.js enhances static ordered steps. See [cycle examples](workshops.md).

## Public URLs

Serve the home page at / and registered lessons at paths such as /camera. Keep the flat HTML files in the export and keep file names as contribution keys. Preview and Nginx serve these files internally. The build normalizes lesson links, canonical URLs, Open Graph metadata, structured data and sitemap entries. File browsing uses sibling HTML links via the theme script.

Before releasing the clean-link build, install the route rules in [chegoonesh.nginx](../chegoonesh.nginx) on the host, validate with nginx -t and reload Nginx. The automated archive upload does not install server configuration. Apply the routing change before pushing the link migration to main. Test /camera against the existing files before shipping the new links. After release run node tests/verify-search.mjs --live and verify that /camera.html#sensor reaches the sensor section. Keep redirects when rolling back the HTML.

Public pages load GA4 automatically unless the browser signals Do Not Track or Global Privacy Control. Preview, admin and offline pages are excluded. The footer shows tag loading status only. Check Realtime for G-MTWNNXB3FS to confirm receipt. Automated tests intercept requests.

## Hosted service

On 2026-12-16 the hosted edition went live at https://chegoonesh.ir. Both chegunesh.ir and chegonesh.ir redirect there. Nginx serves only dist and proxies the three JSON endpoints to production.mjs on loopback port 14173. See [Nginx configuration](../chegoonesh.nginx). Certbot uses /var/www/chegoonesh-acme and reloads Nginx on renewal.

Use Node 22.22 or newer on the host. Build locally. Copy dist, site/decorations.js, production.mjs, accounts.mjs, suggestions.mjs, moderation.mjs, services/topics.mjs, shell.mjs, admin/admin.html, admin/admin.js, admin/admin.css, schema.sql and both package manifests to /opt/chegoonesh. Run npm ci --omit=dev --ignore-scripts there. Never copy preview databases or moderation credentials. A dedicated Linux user and PostgreSQL role named chegoonesh use peer authentication over the local socket. Back up the chegoonesh database before migrations. Apply [schema.sql](../schema.sql) with runuser -u chegoonesh -- psql -v ON_ERROR_STOP=1 -f schema.sql. Restart the chegoonesh systemd service and check journalctl -u chegoonesh. Apply the login_session schema before starting this release. Existing memory-only sessions require a fresh login once. Subsequent restarts preserve unexpired sessions. Guest previews last only for the current page.

To moderate, stop the local preview if it holds port 4174. Use ssh -N -L 127.0.0.1:4174:127.0.0.1:4174 root@185.7.212.225 and visit http://127.0.0.1:4174/. The owner sets the initial password. Protect /var/lib/chegoonesh/owner.json separately. Approval awards points without publishing submissions. Password recovery, guardian controls and automated retention remain open.

## Lesson registry

The build discovers content/<id>/topic.mjs. Use [wind](../content/wind/topic.mjs) as the short experiment example. Match the folder name, choose a stable lowercase ID and numeric order, and start with release: false. Drafts are excluded from the export. Review in a separate working copy before approving release: true. Keep the release decision separate from science and language review records. Short lessons declare their diagram, outcomes, family activity, source and challenge together. Custom motion still needs browser code. Articles use article.html; flight retains its specialized renderer. Supporting pages like wing have routes but no new progress ID.

[Registry](../knowledge/registry.mjs) drives the static shelf, category filters, SEO, sitemap and progress IDs. Each page contains up to twelve lessons, a matching local garden and links to adjacent pages. The global search index loads on demand; a separate cached ID list supports local progress. Keep every page usable by file URL. Topic count and displayed leaves have different scopes. A 1,000-topic fixture tests generated groups, not rendering speed.

[Asset pipeline](../tools/assets.mjs) converts originals from assets/ and bundles scripts. [Export checks](../tools/export.mjs) validate local HTML links, anchors and page membership before swapping staged files with dist. Build with a single writer. Keep the last deployed artifact for rollback. Deploy services/topics.mjs alongside the matching dist/topics.json and restart the service after adding topics. No editorial modules are required by the account service. Browser tests use fictional records; do not share preview storage with production.
