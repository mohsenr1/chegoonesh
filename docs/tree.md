# درخت دانایی · Knowledge tree

Proposed design inspired by the social tree and venue-credit experience the founder described at [Ekeepa](https://tree.ekeepa.co/). This is an original design brief. Public reference inspected on 2026-12-16: rotating ornaments, a miniature railway, gift previews and wallet gifting. A separate signed-in shop was not verified. No reference assets reused.

## First visit

A learner arrives at a camera lesson from search. They watch, read or explore a diagram. At the end they see «فکر می‌کنی اگه دریچه رو کوچک‌تر کنیم، عکس چه تغییری می‌کنه؟» They predict, experiment and explain. Their first leaf appears on the technology branch. Tapping the leaf recalls their discovery and offers a related question about the eye. A list view offers the same actions without a spatial tree.

| State | Evidence | Recognition |
|---|---|---|
| Unseen | No interaction | Optional question on a branch |
| Explored | Learner marks an explanation explored by any medium | Bud, «کشفش کردم» |
| Practiced | Attempts a short challenge | Bud opens, feedback and retry |
| Understood | Correctly applies the concept in a different example | Permanent leaf, «بلدم توضیحش بدم» |
| Connected | Solves a challenge linking two learned concepts | Fruit or a printable achievement card |

Use one stable leaf per topic, cross-links for multiple concepts. Treat this as a proposed progression model. Avoid tracking viewing duration. Offer one prediction and one application question with explanations for every choice. A wrong answer points to a specific experiment. Offer hints, unlimited retries and an equivalent keyboard/text path. No timers, streak loss, public rankings or pressure to invite friends. Older learners can challenge directly. Skip animations with reduced motion.

Local records store topic ID, objective version and highest achieved state. Merge repeated events monotonically. Revisits never duplicate leaves. A changed objective offers a refresh while preserving prior recognition. Clearly explain that clearing browser storage loses local progress. Provide reset with confirmation and optional export/import of validated nonfinancial progress. If storage fails, continue in memory with a visible notice. A local certificate is a souvenir of learning, with topic and skill, no legal name or accreditation claim.

## From private to social

1. Start with a private device tree. Export an anonymous image of selected achievements, with no child identifiers, school, location, balance or contact link. Explain that downloaded copies cannot be recalled.
2. Use one account per person. Guardian permissions, if needed later, must use separate identities. Define restore, deletion, retention, recovery and guardian controls before collecting data. Imported progress cannot create spendable rewards.
3. A guardian can create a revocable, expiring, read-only snapshot of selected leaves. Default to private, exclude from indexing and keep out of sitemaps. Require server-side access checks. Recipients can send preset decorations such as a lantern or bird. No open messaging, contact uploads, public profiles or searchable children. Include blocking, reporting and gift limits.
4. Ask «دوست داری بعدش چی یاد بگیری؟» Offer curated suggestions and a moderated private request queue. Filter personal information, merge duplicates and show aggregate interest. Adults can sponsor a topic without influencing scientific conclusions.
5. Offer giftable lesson passes or family credit only after the economy review. Show the recipient a neutral gift notification. Never require reciprocation.

## Three different kinds of value

| Label | Source | Use |
|---|---|---|
| برگ دانایی | Demonstrated understanding | Personal growth and achievement cards, never spent |
| سکه | Initially proposed as earned promotional points, including capped adult referrals | Decorations or approved lesson rewards under published rules |
| اعتبار کیف پول | Adult purchases, gifts or funded promotions | Eligible lessons and potentially partner experiences |

The founder also wants coin packs. Decide before sale whether purchased coins are a display unit for paid credit or a separate restricted product. Show exact price, unit, eligibility and remaining amount before confirmation. Keep funded, promotional and earned balances distinct even if displayed together. No automatic exchange from quiz results to purchasing power. A sponsor may fund a capped family voucher for completing a learning path. Never make a child recruit peers to unlock core learning.

Referral proposal — an adult shares a code. After an eligible new household meets a defined milestone, award a capped promotional grant once. Disclose eligibility, review abuse, support reversals and appeals. Avoid contact harvesting, multi-level rewards and child-targeted sales prompts.

## A day out with چگونش

Real-world redemption is a first-class long-term option. Imagine completing a lesson on gears and receiving a family invitation to a mechanical puzzle room. Other possibilities include cafés, gaming cafés (گیم‌نت), science museums, workshops, planetariums and bookshops. Offer a remote equivalent where possible. Clearly distinguish earned recognition from an advertisement.

**Gaming café example** — «۳۰ دقیقه بازی در گیم‌نت» gives a family a fixed session at a participating venue. Show eligible games, age limits and booking times before redemption. End the session without automatically charging for extra time.

**Pilot proposal** — one city, one contracted venue, a small funded pool and fixed-value vouchers. Compare this with an open partner wallet after measuring support load, redemption rate, accessibility and settlement cost. A voucher pilot is easier to reconcile. The longer-term goal includes spending only part of a balance across multiple partners.

**Example only** — A family receives ۲۰۰٬۰۰۰ تومان of gift credit. A guardian selects an eligible café offer for ۸۰٬۰۰۰ تومان. The confirmation shows the venue, restrictions, validity and projected remaining balance of ۱۲۰٬۰۰۰ تومان. The venue receives no child's name or learning history.

1. The adult checks age suitability, supervision, booking requirements, cost, cancellation policy and eligible items. Display partners by manually selected area without collecting a child’s precise location.
2. The service reserves the eligible amount and issues a short-lived single-use code or QR. Available credit decreases while the hold is active. The code contains no personal or balance information.
3. An authenticated venue operator checks eligibility online and confirms the amount. The service atomically consumes the reservation once and issues matching receipts. On timeout, check the existing receipt before retrying. No offline acceptance in the pilot.
4. Unused holds release automatically. Failed scans leave a clear recovery path. For a cancellation after redemption, record a linked reversal under the offer terms, restore the right balance type and adjust partner payment.
5. Reconcile confirmed redemptions less refunds and agreed fees against the venue statement. Pay the venue on the contracted cycle, record settlement references and investigate mismatches. Track which party funds each discount and who handles complaints.

Before a pilot, define partner onboarding, staff roles, venue suitability, support, capacity, liability, unused funds, fraud limits and shutdown/refund procedures. Review applicable child privacy, consumer, payment, accounting and local requirements with qualified advisers for intended jurisdictions. No live funds, unrestricted transfers or cash-out are assumed. Test duplicate scans, concurrent purchases, expired holds, refunds after settlement, partner outages and lost devices using fictional households.

## Evaluation

Measure successful transfer, voluntary revisits, ability to explain a leaf, equitable access and frustration during retries. Track unwanted gifts, disputed charges, overspend attempts and failed redemptions as reasons to pause expansion. Prefer moderated tests and aggregate measures. Never optimize solely for time online, invites or spending.
## Local contributor recognition

Default trial — each approved suggestion earns 10 non-spendable contribution points. Each 30 points advances one contribution level from level 1. Pending and rejected records earn zero. Count each approved record once. Editing or viewing a submission never grants extra points. Count is derived from approved records, so deleting them removes their points. Keep this separate from mastery, coins and money. Reject duplicate submissions during review.

A random browser key links contributions on the loopback preview. Only its hash is stored with submissions. Guest browser profiles share points. Clearing local storage breaks the guest link. Each signed-in user has a separate opaque contribution key in the local account database. If storage is unavailable, the form explains that points cannot be earned. Refresh on page load or return to the tab. Before production, design consent, user separation, protection against duplicate awards, retention and recovery.
## Homepage prototype

Local activities (2026-12-16): [two teams](http://127.0.0.1:4173/#duel) answer the same three prompts, one at a time. Both answers are collected before revealing feedback. First comes a sensor question, then two other topics without replacement. Reload clears scores. Replay resets the round. Match answers never change the tree. [Gift cards](http://127.0.0.1:4173/#gift) print a preset message without identity, progress or balance. The homepage invitation opens the existing reviewed suggestion flow. The camera invitation preselects the family portrait experiment and an observation.

[Families and schools](http://127.0.0.1:4173/#families) can try a paired prediction, team game or three workshop stations. The adult exercise previews a fictional top-up, workshop purchase or gift, with cancellation, balance checks and last-action undo. It is a disposable UI rehearsal, without payment infrastructure, entitlements or a real recipient. Run node verify-home.mjs to check handoff, replay, card printing layout, confirmation, insufficient credit, undo and unchanged mastery.

The local homepage uses ten stable topic IDs in catalog.mjs. Each transfer question earns a single leaf. The count shown in the shared header and the tree is independent of contribution points. site/growth.js counts either the legacy motion.v1 or current focus.v1 camera record once. Earned ornaments glow and their branches blossom. The full text list works without rotation. Local storage is scoped to the current browser and origin. File URL storage may be isolated between pages. Guests in one browser share one tree. In the local preview each user registers individually. Each login opens only that person’s tree. On a shared device, sign out before another person signs in. Guest leaves are never imported. No cloud sync, password recovery, public profiles or spending rights. Define deletion, retention and guardian controls before a real pilot. See [local accounts](architecture.md#individual-accounts).

Test filtered search, discovery, retry, duplicate completion, all leaves and mobile overflow using node verify-home.mjs. The featured illustration and four-machine atlas are original generated illustrations (site/sky.png and site/machines.png). The build encodes WebP for local delivery. The original short demonstrations use schematic SVG models. See [cycle workshops](workshops.md) for the newer lessons and their open source checks. The train assumes a fixed deceleration of 1 m/s². The wind animation illustrates relative rotation only. Full specialist and learner review remain open.

## Garden and play shop

On [the garden](http://127.0.0.1:4173/index.html#tree), drag the tree or use the rotation buttons. Each ornament opens a lesson. The latest new leaf faces the learner on return. The train and fireflies support pause and reduced motion. The static lesson list remains available. Original artwork: garden.png, generated for this project, delivered as garden.webp (313300 bytes); original Three.js models in site/canopy.js and site/railway.js, composed by site/orchard.js. The engine and carriages follow the same circular rails in world space. Without WebGL 2 the lesson links remain usable. Check front, side and rear with motion paused, then watch the train pass behind the trunk. Shop artwork lives in site/garden.js.

The local shop gives everyone the same 100 fictional coins to try six decorations. Preview before choosing. Return any item for its full cost. The remaining allowance is derived from unique equipped items; there are no transfers, real funds or conversions from leaves. Guest selections stay in the browser and each signed-in user has a separate SQLite selection. Run node verify-home.mjs and node verify-account.mjs with the preview running to check rotation, purchases, returns and user separation.
