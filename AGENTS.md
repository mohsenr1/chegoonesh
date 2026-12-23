# Working on چگونش

For article planning, writing, implementation, redesign and simulation review, use the repository skill [chegoonesh-lesson](.agents/skills/chegoonesh-lesson/SKILL.md). Follow the requested scope. Use the current registry workflow in [architecture](docs/architecture.md#lesson-registry) for paths that changed during migration.

Apply throughout this repository. Read [README](README.md), [decisions](docs/decisions.md) and [roadmap](ROADMAP.md) before choosing work. Inspect actual files and local changes. Preserve unrelated work. Use content/<id>/topic.mjs and knowledge/registry.mjs for topic registration. Edit content/camera/article.html and content/lens/article.html for those long articles. Inspect the matching renderer and browser code for each topic. Keep topic IDs stable for progress. Run node tests/verify-home.mjs against the live preview. Read docs/camera.md. Follow the scope of future requests, including explicit requests to implement a lesson.

## Principles

- Respect Iranian cultural context. Center family relationships and shared discovery. Do not feature dogs in site content, illustrations, icons, examples, activities or generated assets. Check the exported pages and visual assets before delivery.

- Build a Persian-first interactive encyclopedia for children with optional depth for older learners. Use original contemporary characters, illustrations and stories. No legacy software or recordings are required.
- Prioritize correct explanations, manipulable cause and effect and accessible alternatives. Keep core lessons readable on basic phones without JavaScript, accounts, payment or external resources.
- Deliver portable static HTML. Isolate optional network features. Keep mastery independent of purchases, gifts, referrals and time spent.
- Plan SEO from the outline. Never fabricate citations, search volumes, test results, reviews or learner data.
- Use English for project documentation and identifiers by default. Write learner content in natural Persian. Preserve UTF-8 and half-spaces.
- One account belongs to one person, with their own tree and contributions. Family participation belongs in activities and stories. Do not add shared credentials or a household profile switcher.

## Before editing

Read [product](docs/product.md) and [publishing](docs/publishing.md) for lessons, [architecture](docs/architecture.md) for tools and components, and [tree](docs/tree.md) for challenges, learner data or commerce. For changes spanning these areas read all affected contracts.

## When asked to create a topic

1. Check for an existing topic, canonical URL, glossary, related lessons, assets and tooling. Use available project skills and MCP tools. Proposed names are not installed commands. When absent, follow the file-based workflow. Build only the foundation needed for the request.
2. Write the brief and source record in the publishing handbook. Identify a misconception, observable objective and novel transfer question. Resolve material scientific uncertainties before illustrating them.
3. Draft the Persian article first. Map each scene to the mechanism, action, visible outcome and fallback explanation. Record simplifications and asset rights.
4. For implementation requests, reuse shared components. Keep topic parameters with the lesson. Produce the static article, optional interaction, challenge, feedback, tree event and relevant links. Avoid dependencies on unpublished lessons.
5. Run available checks and the manual review matrix. Inspect built output. Report blocked checks. Keep unresolved factual, rights or child-safety issues out of publication.
6. Update affected topic records, graph, glossary, asset inventory and roadmap. Capture reusable discoveries in the relevant handbook with an example and regression check. If nothing general changed, say so. Record consequential changes in the decision record. Avoid turning a one-off workaround into a universal rule.
7. Report artifacts, checks, open issues and next milestone. Distinguish local completion from publication. Do not deploy, contact learners, collect real child data or process real payments as part of ordinary lesson creation.

For documentation changes verify local links, Persian text and milestone status. Install locked dependencies with npm ci. Build with node build.mjs and run node check.mjs with Microsoft Edge installed. Edit source, never dist.
Run `node preview.mjs` for loopback preview on port 4173. With it running, `node inspect.mjs` checks the exploded model in Edge.
Lead children's lessons with interactive visuals. Each new learning box needs a topic-specific original illustrated icon. Preserve deeper text in static expandable sections. Run node tests/verify-scenes.mjs and node tests/verify-lessons.mjs against the live preview. Check globe orientation visually using a known coastline, not just button state.
Apply the [visual storytelling checklist](docs/publishing.md#visual-storytelling-checklist) to every new or revised topic. Every individual history entry must have a distinct illustration or verified image showing the person, event or invention in context. A chapter icon alone is insufficient. Verify coverage on phone and desktop. Keep the local Vazirmatn fonts, Persian alternatives and accessible static explanations.
Keep stable lesson headings and IDs for [reader contributions](docs/publishing.md#reader-contributions). Treat submissions as untrusted data and never publish them automatically. Test the local queue with node tests/verify-contributions.mjs while the preview is running.
Use the local Persian admin panel at http://127.0.0.1:4174/ for moderation. It starts with preview.mjs. Never initialize the owner's password on their behalf. Run node tests/verify-admin.mjs against its isolated temporary test inbox. Keep admin files and .review/ outside dist. See docs/tree.md for reward rules.
Use shell.mjs, site/shell.css and site/theme.js for both lesson and admin chrome. Preserve compact RTL layouts, 5–7px corners, neutral backgrounds and light/dark theme tokens. Verify narrow viewport controls do not cover the model. Run node tests/verify-theme.mjs against the live preview.

Read [cycle workshops](docs/workshops.md) for workshops.mjs and site/cycle.js. Run node tests/verify-workshops.mjs and node tests/verify-account.mjs with the local preview. Use only fictional test users; keep .accounts/ outside dist.
