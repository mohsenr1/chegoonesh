# Scientific and motion review

## Establish what a picture can prove

Use primary sources for material claims. Cite the section or figure, identify the variant and keep a record of unresolved disagreements. Compare the same mechanism, orientation and operating condition. Inspect actual footage when the task depends on motion. Record the inspected time windows and whether the evidence is continuous playback or sampled frames. Distinguish exterior observations from internal construction determined through cutaways or manuals. Camera blur and aliasing can reverse apparent rotation. Keep third-party references outside the exported artwork unless licensed and approved.

For example, the Airplane demonstration uses a free power turbine and two external reduction gears. A single-shaft turboprop is also valid. A reference showing the outside of an engine cannot establish its gear ratio. The teaching ratio of 3:1 applies only to the illustrated gear pair. Preserve the difference between explanatory motion, prescribed kinematics and a validated physical simulation.

## Choose a useful representation

- Use fixed, matched views for scale, visibility and before/after comparisons. Keep the same objects even if an observer cannot see all of them.
- Use cutaways for hidden paths. Color-code moving groups consistently and distinguish fixed supports. Use section insets or ghost outlines for small motion. Identify time compression, exaggerated displacement, symbolic particles and units in Persian.
- Use an exploded view for assembly only when the return motion shows how the parts connect. Keep hinges on their axes, define parent transforms and prevent unintended intersections. Avoid clipping the part under discussion.
- Derive all moving parts from one timeline or shared physical state. Avoid frame-dependent increments. Keep controls, captions, stills, arrows and numbers synchronized. Pause offscreen animation. Use continuous loops only for genuinely cyclic states whose endpoints match. Let a one-way process finish and offer replay.
- Add a comparison a child can point to, count or predict. If motion merely decorates the page, replace it with a still or a more informative action.

## Build a failure test for each claim

| Mechanism | Inspect in rendered frames | Assert in code |
|---|---|---|
| Rotation and transmission | Mark one tooth or blade, follow a full cycle, watch joints from a second angle | World-space axis, constant radius, signed ratio, phase, bearings, clearances and fixed housing |
| Reciprocation | Check top, bottom and intermediate positions | Rod length and coincidence of both endpoints at sampled phases |
| Force, flow or heat | Check arrow direction, scale, baseline, source, destination and boundaries | Units, energy or mass accounting where modeled, expected trend, zero and limiting cases |
| Sensing and maps | Separate what exists from what is observed | Unchanged target coordinates, visibility, time delay, orientation and legend |
| Sequence and prediction | Compare the first frame, transition, last frame, replay and direct links | Ordered stages, no skipped event, consistent reset and no duplicate completion |

Use tolerances appropriate to the model. A passing change-of-pixels assertion proves neither correct geometry nor correct meaning. A hidden canvas, console error, broken still, impossible motion or unsupported scientific claim needs investigation before sign-off.

## Inspect real playback

Run from the repository root with the built local preview running on port 4173. The included script uses the project's playwright-core, Edge and sharp. It expects one visible visual, a play button and a timeline input that supports Home. Supply the route, study scope, visual selector, play selector, timeline selector, viewport width, sample count and optional page-level study selector. The three child selectors are relative to the scope.

```powershell
node .agents/skills/chegoonesh-lesson/scripts/sample-motion.mjs 'flight.html#turboprop' '#power .flightDeck' 'canvas' '.flightBar button:first-child' 'input[type=range]' 375 12 '#power [role=group] button:nth-child(2)'
```

The sampler starts with reduced motion, rewinds, explicitly plays, and captures by observed timeline position. Inspect sequence.png left to right and open the full-size frames in the printed temporary directory. review.json gives normalized positions before and after each screenshot. Fast motion can outrun capture. Retry with fewer samples or slower playback. Use a separate deterministic scrubber test for exact positions, endpoint and loop continuity. For scenes without a suitable timeline, use their actual controls and capture the resulting states directly.

Test direct entry before clicking a mode. A setup click can mask an initialization failure. On a fresh load, verify the fragment opens its path, selects the requested mode and shows the intended canvas or accessible alternative. Then test switching, returning and resetting. Check normal playback as well as reduced motion. Sampled frames do not establish smoothness or continuous observation.

Review at 320 and 375 CSS pixels and desktop, both themes, keyboard and touch, no WebGL, and scripts disabled. Inspect focus, RTL labels, output announcements, physical directions, overlays, clipping, page errors and asset requests. Compare load cost and responsiveness to the prior article. Check each illustrated history entry and run the publishing handbook’s full matrix.

Record a verdict for each scene with the observed issue, evidence, change, regression check and remaining limitation. Re-run the failing case on the final export.
