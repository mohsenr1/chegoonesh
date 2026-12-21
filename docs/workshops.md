# Cycle workshops · local drafts · 2026-12-16

Three short Persian lessons for children to explore with a relative. These are noindex prototypes. No release or expert review has been recorded.

| Stable route · discovery phrase | Misconception and observable objective | Transfer and graph |
|---|---|---|
| diesel.html · موتور دیزلی چطور کار می‌کند؟ | A diesel requires a spark. Compare both downward strokes in a grandfather’s tractor, then identify which is powered by hot gas. | Explain a bus starting poorly with insufficient compression. Link to fridge via compression. |
| fridge.html · یخچال چطور خنک می‌کند؟ | A fridge creates cold. Follow a refrigerant sample past the Yalda watermelon and point to where heat enters and leaves. | Predict what an open fridge does in a closed kitchen. Link to diesel via compression. |
| watch.html · ساعت کوکی چطور کار می‌کند؟ | A spring alone keeps time. Count the steps on grandmother’s watch, contrasting the turning wheel with the oscillating balance. | Predict the effect of stopping the gear train despite stored energy. Link to gear via tooth ratios. |

## Mechanisms and vocabulary

- Diesel: پیستون (piston), میل‌لنگ (crankshaft), تراکم (compression). Trace intake → compression → power → exhaust. Two shaft turns per cycle; valve overlap, fuel timing and temperature colors are schematic.
- Fridge: مبرد (refrigerant), کمپرسور (compressor), تبخیر (evaporation). Trace heat absorption → compression → heat rejection → throttling. Arrows represent heat, the white dot represents fluid. No scale or measured temperatures.
- Watch: فنر اصلی (mainspring), چرخ تعادل (balance), چرخ‌دنگ (escapement). Each alternating swing releases a step. Gearing is conceptual, with exaggerated steps and no claim that one tick lasts a second.

## Source review queue

See [the revision notes](lesson-redesign.md) for sources consulted for the comparison experiments. The additional leads below still need review. Record edition or URL, section, access date and reviewer notes before making any public claims or linking to them as evidence.

- Compression ignition: U.S. Department of Energy, Alternative Fuels Data Center, diesel vehicle overview. Cross-check all four strokes and crank angles against a four-stroke engineering reference.
- Heat flow and phase changes: Danfoss refrigeration cycle explainer. Check the closed-room energy balance separately against a thermodynamics text.
- Stored energy, escapement and balance: Grand Seiko, mechanical movement overview; Seiko Museum educational collection. Check Persian technical vocabulary and the diagram with a watch specialist.

## Art and verification

Original generated story atlas: workshops.png, created for this project with image generation. No archival imagery or real family likenesses supplied. Keep the source; build.mjs crops and encodes diesel.webp (103566 B), fridge.webp (75194 B), watch.webp (81236 B) and household.webp (39138 B). Inline diagrams are original SVG in workshops.mjs. Confirm rights and cultural and learner review before publication.

A learner can play, pause, drag, reset or select a stage. The prediction exercise returns to that stage; only the separate transfer question earns a leaf. Static diagrams, ordered steps, family activity and answers remain in HTML. Run node verify-workshops.mjs with the preview running for stage selection, retry, watch orientation, piston return, reduced motion, narrow layouts and script-free reading. Retest the ten-topic tree with node verify-home.mjs.

## Diesel extension

See [Diesel workshop](diesel.md) for the history, evidence, current artwork and model review. The build reuses the workshop shell and extends Diesel in content/diesel/page.mjs. In an angle-driven model, derive every position from the same state, including comparison views. Check both upward strokes and both downward strokes at the same height before checking their different valve states. The motion regression is verify-diesel.mjs.
