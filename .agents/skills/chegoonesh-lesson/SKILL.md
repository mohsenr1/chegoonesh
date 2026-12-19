---
name: chegoonesh-lesson
description: Plan, write, build, redesign or audit Persian interactive encyclopedia articles in Chegoonesh (چگونش). Apply the Airplane lesson’s visual experiments, scientific sourcing, motion review and transfer challenges to new and existing topics. Skip unrelated infrastructure, deployment, account and general translation tasks.
---

# Chegoonesh lessons

Use this repository’s Airplane lesson as a worked example. Adapt its teaching sequence to the topic. The success criterion is a child predicting a new outcome and explaining the mechanism, including with scripts disabled.

## Editorial background

Keep these preferences in the background when choosing stories, imagery, activities and examples. Let Persian culture come through naturally in Iranian places, names, crafts, celebrations and everyday life. Favor family discovery, friendship, kindness, mutual respect and cooperation. Give children agency and a hopeful view of what they can learn, build and contribute. Avoid lectures about these preferences in learner-facing material.

Exclude dogs from all lesson text and visuals, including incidental imagery. Never depict or encourage petting, handling, feeding or approaching wild animals. Show respectful observation from a distance. Avoid introducing LGBTQ+ themes in optional stories, examples and illustrations. Keep factual material accurate and language respectful toward everyone. Review the rendered pages, asset crops and static alternatives for these choices.

## Choose the requested scope

- **Plan** — deliver the Persian outline, evidence, scene specifications and review plan. Leave implementation alone.
- **Create or redesign** — follow the full workflow through implementation and local verification. Preserve useful existing depth, links, IDs, contributions and earned progress.
- **Review** — inspect the source and rendered article. Play each relevant simulation and report evidence by severity. If fixes are requested, implement them and repeat the failing checks. For a narrow edit, limit changes and verification to the affected surfaces and dependencies.

Start at the repository root. Read AGENTS.md, its required handbooks and relevant topic records. Inspect Git status and actual build paths. Use content/<id>/topic.mjs and knowledge/registry.mjs for current routing. Inspect content/wind for a short lesson and content/camera for a long article. Airplane uses a special renderer. Avoid adding another renderer when the existing article or short lesson format works. Use the repository draft review workflow for new topics. Keep release, deployment and independent review separate.

## Design the lesson

Read [Lesson design and worked examples](references/design.md) for a new article or substantial revision. Write the brief and source record before building scenes. Draft learner text in conversational Persian, with local numerals and half-spaces. Respect Iranian family life and the project’s no-dog rule in every asset and example.

1. Open on an original, legible visual and a family question. Give a child an obvious first action on a basic phone. Explain the visible parts before presenting technical vocabulary.
2. Follow the relevant part into a close-up. Ask for a prediction, vary one thing, keep a visible baseline and return the result to the whole system. Explain why the effect happened. Offer pause, replay and reset where motion matters.
3. Put a new-situation challenge after the main explanation. Distinguish a correct guess from a correct reason. Give actionable hints, a retry and a static answer. Keep optional practice separate from mastery.
4. Offer deeper paths by question. Choose relevant comparisons, construction, history, environment, exceptions or mathematical reasoning. Preserve stable anchors and direct links into collapsed paths. Give every learning box a topic-specific illustrated icon and every history entry a distinct contextual illustration.
5. Keep essential evidence and explanations in portable HTML. Preserve the shared RTL shell, local Vazirmatn, light and dark themes, keyboard use and reduced motion. Provide explicit alternatives when WebGL or scripts are unavailable.

## Build and review

For moving models, data graphics or technical audits read [Scientific and motion checks](references/motion.md). Use primary technical references and real footage where motion or appearance is uncertain. Distinguish visible evidence, inferred mechanism and illustrative choices. Correct misleading motion before adding detail.

- Make a scene inventory. For each scene identify the claim, action, constants, predicted change, visible evidence, reset, static alternative and failure test. Include secondary views and linked workshops affected by the work.
- Use one source of truth for measurements, stages, captions, stills and moving views. Reuse shared components, keeping topic-specific parameters with the lesson. Edit source and inspect the built export.
- Install locked dependencies with npm ci when needed. Use Node 24, Edge, node build.mjs and node preview.mjs. Avoid concurrent builds. Run the required repository checks and applicable topic checks. npm test runs the standard suite in tools/test.mjs. Register new durable topic checks where needed. A passing general suite does not establish a scene’s scientific accuracy.
- Review actual playback and the manual matrix in the publishing handbook. Use the bundled [frame sampler](scripts/sample-motion.mjs) for timed studies. Inspect its output visually. A screenshot of a container can pass with a missing model. Report exactly what was played, sampled, measured, skipped or blocked.
- Update topic records, source notes, asset rights, graph, glossary, roadmap and relevant tests. Record consequential changes and reusable lessons according to AGENTS.md. Keep unresolved issues explicit. Provide local links, checks, remaining review needs and the next milestone. Never claim publication based on a local build.
