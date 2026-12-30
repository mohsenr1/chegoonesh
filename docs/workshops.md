# Cycle workshops · local drafts · 2026-12-16

Three short Persian lessons for children to explore with a relative. These are noindex prototypes. No release or expert review has been recorded.

| Stable route · discovery phrase | Misconception and observable objective | Transfer and graph |
|---|---|---|
| diesel.html · موتور دیزلی چطور کار می‌کند؟ | A diesel requires a spark. Compare both downward strokes in a grandfather’s tractor, then identify which is powered by hot gas. | Explain a bus starting poorly with insufficient compression. Link to fridge via compression. |
| fridge.html · یخچال چطور خنک می‌کند؟ | A fridge creates cold. Follow a refrigerant sample past the Yalda watermelon and point to where heat enters and leaves. | Predict what an open fridge does in a closed kitchen. Link to diesel via compression. |
| watch.html · ساعت کوکی چطور کار می‌کند؟ | A spring alone keeps time. Count the steps on grandmother’s watch, contrasting the turning wheel with the oscillating balance. | Predict elapsed dial time at half the beat rate with unchanged gearing. Link to gear via tooth ratios. |

## Mechanisms and vocabulary

- Diesel: پیستون (piston), میل‌لنگ (crankshaft), تراکم (compression). Trace intake → compression → power → exhaust. Two shaft turns per cycle; valve overlap, fuel timing and temperature colors are schematic.
- Fridge: مبرد (refrigerant), کمپرسور (compressor), تبخیر (evaporation). Trace heat absorption → compression → heat rejection → throttling. Arrows represent heat, the white dot represents fluid. No scale or measured temperatures.
- Watch: فنر اصلی (mainspring), چرخ تعادل (balance), چرخ‌دنگ (escapement). Each alternating swing releases a step. [Watch models and sources](watch.md) use two alternating stops per pitch, eight beats per second and 16 escape turns per minute. Test with `node tests/verify-watch.mjs`.

## Source review queue

See [the revision notes](lesson-redesign.md) for sources consulted for the comparison experiments. The additional leads below still need review. Record edition or URL, section, access date and reviewer notes before making any public claims or linking to them as evidence.

- Compression ignition: U.S. Department of Energy, Alternative Fuels Data Center, diesel vehicle overview. Cross-check all four strokes and crank angles against a four-stroke engineering reference.
- Heat flow and phase changes: Danfoss refrigeration cycle explainer. Check the closed-room energy balance separately against a thermodynamics text.
- Stored energy, escapement and balance: Grand Seiko, mechanical movement overview; Seiko Museum educational collection. Check Persian technical vocabulary and the diagram with a watch specialist.

## Art and verification

Original generated story atlas: workshops.png, created for this project with image generation. No archival imagery or real family likenesses supplied. Keep the source; build.mjs crops and encodes diesel.webp (103566 B), fridge.webp (75194 B), watch.webp (81236 B) and household.webp (39138 B). Inline diagrams are original SVG in workshops.mjs. Confirm rights and cultural and learner review before publication.

Shared lesson timelines loop while at least 55% of the player is visible, unless reduced motion is enabled. Tap the illustration or press Space on the slider to pause, resume or replay. Dragging, pressing Home or choosing a chapter stops automatic playback until the learner resumes it. Scrolling away and back preserves manual pauses. During playback the timeline fades without shifting the diagram. Hover or keyboard focus reveals it. A tap pauses the model and keeps the timeline visible. On touch screens it stays visible briefly after resuming. Run `node tests/verify-playback.mjs` to check the built pages for playback controls and test looping, seeking and visibility. Keep chapter marks tied to the model, as in the compressor valve transitions in content/fridge/studies.mjs. Check the chapter text and bottom of the diagram at 320px after changing either. The prediction exercise returns to that stage; only the separate transfer question earns a leaf. Static diagrams, ordered steps, family activity and answers remain in HTML. Run node tests/verify-workshops.mjs with the preview running for stage selection, retry, watch orientation, piston return, reduced motion, narrow layouts and script-free reading. Retest the ten-topic tree with node tests/verify-home.mjs.

## Diesel extension

See [Diesel workshop](diesel.md) for the history, evidence, current artwork and model review. The build reuses the workshop shell and extends Diesel in content/diesel/page.mjs. In an angle-driven model, derive every position from the same state, including comparison views. Check both upward strokes and both downward strokes at the same height before checking their different valve states. The motion regression is tests/verify-diesel.mjs.

The shared controller in `site/timeline.js` also drives timed 3D scenes. Attach the Diesel canvas to the existing cycle controller so both views share one clock. Preserve direct manipulation on untimed models such as the globe. Check direct navigation, tap versus rotation and keyboard playback with `node tests/verify-flight.mjs`, `node tests/verify-scenes.mjs` and `node tests/verify-diesel.mjs`.
