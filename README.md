# چگونش · Chegoonesh

**دنیا چطوری کار می‌کنه؟** · Proposed tagline for chegoonesh.ir

A Persian interactive encyclopedia where children look inside machines, change how they work and explain what they discover. A child who arrives wondering how a camera works might leave wondering why the pupil of an eye changes size.

**[Live site](https://chegoonesh.ir/) · [Deployment](docs/architecture.md#hosted-service).** Run `npm ci`, `node build.mjs` and `node preview.mjs` for the [homepage](http://127.0.0.1:4173/) and [camera lesson](http://127.0.0.1:4173/camera). Use Node 24 for the local SQLite preview. Try ورود → ثبت‌نام with a fictional username and password. Each person has their own account and tree on this computer. Guest progress stays in the browser. Start with [AGENTS.md](AGENTS.md) and [the roadmap](ROADMAP.md).

| Handbook | Purpose |
|---|---|
| [Product](docs/product.md) | Audience, learning experience, subject map, art and sound |
| [Knowledge tree](docs/tree.md) | Challenges, certificates, sharing, requests and proposed economy |
| [Cycle workshops](docs/workshops.md) | Diesel, refrigerator and watch drafts, assets and open reviews |
| [Ships](docs/ships.md) | Lesson brief, evidence, assets and open reviews |
| [Publishing](docs/publishing.md) | Persian editorial workflow, evidence, discovery, SEO and review |
| [Architecture](docs/architecture.md) | Portable delivery, content contracts, reusable tools and MCP |
| [Decisions](docs/decisions.md) | Commitments, hypotheses and unresolved questions |

The central test is whether a learner can predict what will happen in a new situation and explain why. Search brings learners in. A growing tree helps them remember what they learned and choose their next question.
[Open the local Persian admin panel](http://127.0.0.1:4174/) while the preview is running. Set an owner password on first use. [Review workflow](docs/publishing.md#reader-contributions). Standalone pages only offer offline export.

After building, run `node tests/verify-search.mjs` with the preview running. After deploying, run `node tests/verify-search.mjs --live` to compare public files with dist. The registry derives release routes and verification counts from approved lesson records. See [search and analytics](docs/decisions.md#2026-12-16--search-discovery-and-optional-analytics).

## Adding lessons and testing

Use Node 24 and Microsoft Edge. Run `npm ci`, then `npm test` for a staged build, architecture checks and the browser suite. Close an older preview before testing server changes. Use `npm run preview` after building for manual checks. See [the registry workflow](docs/architecture.md#lesson-registry) and [scaling review](docs/scaling.md).
