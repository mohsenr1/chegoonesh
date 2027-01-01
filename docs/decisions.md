# Decision record · 2026-12-15

## Founder direction

- Chegoonesh is a long-lived Persian educational ecosystem. Present-day children are the primary audience. The earlier CD is personal inspiration only. Do not schedule recovery, recreation or analysis of it.
- Public delivery must remain portable static HTML. SEO, interactive explanation and repeatable production with guidelines and MCP are core priorities.
- Document now. Build later. Favor a lasting process over a fast launch. Establish traffic before committing to monetization.
- Explore knowledge trees, mini-exams, certificates, sharing, lesson requests, gifts, premium lessons, purchased coins, referral rewards and credit usable at physical venues.

## Proposed defaults, open to revision

| Proposal | Reason | Revisit when |
|---|---|---|
| Camera first, diesel second | Tests both optics and synchronized mechanics | Learner research identifies a better pair |
| Three depths, optional characters | Serve children and adults in one lesson | Comprehension tests show confusion |
| Static generator with local assets | Portability and search visibility | Export or performance tests fail |
| File-based workflow before MCP | Keep instructions usable without a server | Repeated work reveals stable tool contracts |
| Private local tree before sync | Immediate progress without registration | Families need recovery or device switching |
| Separate mastery, points and money | Preserve meaningful achievement and clear spending | Before setting any conversion or sale rules |
| Guardian-managed partner voucher pilot | Test real-world value with bounded exposure | Venue interviews and settlement tests support broader use |

## Open questions by decision deadline

- Before creative production — which age and reading range comes first, which Persian variants should be supported, and what devices represent the minimum experience?
- Before publication — who reviews science and Persian, what is the canonical host, what measurement is appropriate and what is the correction process?
- Before social features — what data is necessary, how will guardians manage siblings, and who moderates requests and handles abuse?
- Before commerce — which jurisdictions, currencies, payment providers and partner arrangements are viable? Are coins purchased or earned or both? Who funds redeemed value, handles refunds and covers unused balances?
- Before venue expansion — can a family spend a partial balance at different venues, how are age restrictions verified, and how are remote families served?

Append dated decisions with status, context, choice, rationale, impacted guides, migration needs and review trigger. Mark superseded entries explicitly. Do not treat proposals as approvals to launch services or spend funds.

## 2026-12-16 · Shared play before accounts — local experiment

The homepage offered individual lessons and a tree but no activity for a pair or class. Try a three-round handoff on one device, a printable preset gift, and separate family and workshop activities. The adult credit rehearsal handles fictional units in memory only. No roster, account, remote recipient or stored balance. See [tree](tree.md) and [camera](camera.md). No progress migration. Revisit after supervised comprehension and shared-device tests, before considering accounts, real gifts or payments.

## 2026-12-16 · Family-centered examples — adopted for local lessons

Use Iranian family experiences as a starting point and exclude dog imagery and examples from the site. The camera lesson now teaches focus in a Yalda scene, with motion optional. Preserve existing leaves when introducing the focus challenge. See [product](product.md) and [camera](camera.md). Revisit the teaching sequence after family review.

## 2026-12-16 · Optional household progress — superseded

A shared browser tree mixed siblings’ results. Add optional adult-assisted sign-in and preset profiles on loopback; leave guest storage separate without migration. This supersedes the account-free assumption for local progress only. Shared games and simulated credits remain independent. See [tree](tree.md) and [architecture](architecture.md#individual-accounts). Revisit privacy, recovery, deletion and guardianship before any real account pilot.

## 2026-12-16 · One account per person — adopted

The owner clarified that family participation describes the experience, not the login. This supersedes the household prototype. Sign-in identifies one person with their own tree and contribution identity. Signing out is required before another person signs in through the UI. The local household database was empty; no records required migration. Keep family and school activities independent of login. See [architecture](architecture.md#individual-accounts) and [tree](tree.md). Revisit guardian permissions before a real pilot.

## 2026-12-16 · Personal learning garden — local prototype

Replace the miniature progress graphic with a rotating tree, a static lesson list and a shop for reversible decorations. Keep the same topic IDs. Store selections separately per user and derive the play allowance independently of leaves and contributions. This does not authorize payments. See [tree](tree.md#garden-and-play-shop). Revisit after observing whether learners discover the ornaments, recognize earned leaves and understand the play budget.

## 2026-12-16 · Hosted persistence

Owner requested a live deployment. Keep static delivery and isolated local preview data. Use PostgreSQL for hosted accounts, leaves, gardens and moderated contributions. Keep sessions in memory and administration on loopback. See [hosted service](architecture.md#hosted-service). This does not resolve the privacy and pilot review items.

## 2026-12-16 · Search discovery and optional analytics

The owner requested search visibility for the deployed collection. The 12 public URLs in [search.mjs](../search.mjs) supersede earlier noindex prototype notes for those pages. This change does not constitute independent editorial or scientific review. Keep new drafts out of the release list. Google Search Console accepted the [sitemap](https://chegoonesh.ir/sitemap.xml) with 12 discovered pages. Discovery does not guarantee indexing.

GA4 property 570286789 under iSupportive.com uses stream 16565530207 (G-MTWNNXB3FS). Enhanced measurement is disabled. The footer offers an adult opt-in for this tab, with no tag on preview, admin or offline pages. No advertising signals, account identifiers, query strings or referrers are configured for reporting. Expect partial traffic counts and limited attribution. This self-declaration is not verified parental consent. Revisit privacy and guardian review before expanding measurement.

## 2026-12-18 · Registry and staged static releases — local implementation

Use per-topic records and explicit release flags instead of maintaining a second URL list. Preserve the ten original leaf IDs, twelve URLs and legacy progress keys. Cap homepage groups at twelve to bound tree complexity, with global search and static pagination. Revisit grouping and index size after phone measurements. The service requires the generated ID manifest from the same release. See [architecture](architecture.md#lesson-registry). No database migration.

## 2026-12-23 · Clean lesson paths and player settings

Use stable topic IDs in public paths, retain the HTML export and redirect old URLs permanently. Keep experiment parameters available through labeled choices and preserve direct manipulation, timeline chapters and challenge answers. Keep GA4 consent scoped to the current tab and display loading failures separately from opt-in. These changes are local until released.

## Automatic public page views

The owner requested removal of the per-tab checkbox. Public pages now load GA4 automatically with session cookies, browser privacy opt-outs, canonical paths and advertising features disabled. Keep the footer disclosure and review child privacy obligations separately.

## Account persistence across devices

Keep sessions, leaves, garden selections and contribution ownership on the server. Count approved contributions for the authenticated user. Guests can practice and submit anonymous feedback. Do not import legacy browser records automatically because different people may have shared a browser. Test with node tests/verify-account.mjs against the preview.

## 2027-01-01 · Stable search identity — local implementation

Reuse the existing six-part brand mark for generated PNG, ICO and Apple icons at stable URLs. Keep hashed versions for ordinary assets. Add matching visible and structured article breadcrumbs and strengthen shared social/discovery metadata without changing lesson URLs or progress IDs. Search Console's four redirect exclusions are intentional `.html` migration aliases; preserve them. See the [evidence, asset record and release follow-up](search-review.md). No deployment or indexing guarantee is implied. Revisit after the approved release and Google's recrawl.
