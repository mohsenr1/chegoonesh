# Camera · local prototype · 2026-12-15

## 2026-12-16 · Yalda family portrait

Local noindex draft. Search hypothesis «دوربین عکاسی چگونه کار می‌کند؟». Camera → focus (فوکوس: choosing the distance rendered sharply), framing (کادربندی: selecting what is included), lens, sensor and display. Objective focus.v1: distinguish changing focus from cropping and choose a face behind a birthday cake. Keep the camera ID and recognize motion.v1 as an existing leaf without claiming mastery of the new task.

Start with faces, focus on the nearer fruit, crop and restore the full family. The CSS mask approximates two depth planes, not lens physics. The aperture diagram holds exposure time fixed. The color workshop independently removes RGB channels from the rendered image; it does not simulate sensor readout. Keep the cyclist as an optional motion comparison at fixed displayed brightness. Static explanations accompany the controls. For the reference and comparison use independent SVG filter IDs; verify-home.mjs checks that changing one leaves the other unchanged.

Original generated project illustrations: yalda.png (three generations, exported as yalda.webp, 329,926 bytes), rider.png, park.png and guide.png. Original inline cake SVG in site/camera.html. No learner photos. Test the two selectable distances, crop, reset, channel removal and birthday retry in check.mjs. Independent review is still required for focus, framing, color and Persian terminology.

Evidence — Nikon, [Understanding Shutter Speed](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/understanding-shutter-speed), What is Shutter Speed, consulted 2026-12-15 for exposure duration, light and freezing motion. Verify remaining optics claims independently before release.

Assets — original procedural camera in model.js and original inline SVG in site/camera.html. Local Vazirmatn and Three.js licenses copied by build.mjs. No remote runtime dependencies. One leaf per signed-in user, or per browser storage context for guests. See [individual accounts](architecture.md#individual-accounts).

Edge checks passed at 1440, 900, 375 and 320 CSS pixels for page width, lens controls, shortest exposure blur, retry and persisted completion. Verified actual local Vazirmatn glyph rendering, aperture feedback, the portrait success path and script-disabled fallback. Still needed — human science and Persian review, learner tests, device performance, keyboard and screen-reader review, blocked storage tests and release SEO. For subsequent topics keep the fallback visible until the renderer has successfully drawn its first frame. Test with scripts disabled and WebGL unavailable.
The 3D viewer opens exploded with 11 selectable assemblies. Drag for pitch and yaw, select to isolate, adjust spacing to assemble. Offsets include sideways movement for legibility. The shutter and iris are static illustrations in 3D. Their effects are taught separately in the lab. Regression checks belong in inspect.mjs.
## Expanded draft, 2026-12-15

Camera links all 11 assemblies to material examples, sensor readout, history and production. The CCD exercise shifts one row of relative values only. Lens (site/lens.html) links back to the sensor. Objective — predict how stronger curvature shifts the focus for parallel rays. The original SVG uses an ideal thin lens with illustrative powers. It is not a prescription for manufacturing. Glossary additions include عدسی (element), لنز (assembly), بازپخت (annealing) and پرداخت (polishing).

Inline source links checked in research on 2026-12-15 include Nobel and Basler for charge readout, museum archives for history, Canon and Nikon for facilities, USGS for commodity context, SCHOTT for annealing and Edmund Optics for MTF. The generic material choices and manufacturing sequence still require specialist review and more part-specific citations before release. Both drafts remain noindex. Run node verify-lessons.mjs against the live preview to test anchors, material selection, charge order, focus and cross-page navigation.
## Visual workshops

scenes.js uses local Three.js geometry for CCD transfer (3 rows, 4 columns, relative packets), the camera obscura (cutaway, then an abbreviated representation of a light-sensitive plate), and the glass workshop (compressed process, separate stations combined). The globe projects Natural Earth country polygons from world-atlas via topojson-client with approximate teaching pins. Highlighted places illustrate production regions and factories, never a verified supplier relationship. Confirm pin locations and fully source regional examples before publishing. See [map source](https://github.com/topojson/world-atlas). License files are copied on build.

icons.png is an original generated 4×4 transparent sprite atlas for this project. Read left to right — front glass, focus, aperture, lens pair, body, flash, shutter, sensor, board, battery, display, antique camera, globe, furnace, polishing machine, award. Build embeds it in icons.css to support offline file previews. Optimize the atlas payload before production. Visuals are supplemental. Preserve diagrams and text with scripts off. Check 375px and desktop, reduced motion and keyboard controls.
## Illustrated history

The #stories timeline uses site/history.png, a project-generated 3×3 painting atlas (3,453,016 bytes, loaded lazily). In reading sequence by row from the top left, it depicts camera obscura, Niépce, Daguerre, Talbot, early Kodak, Leica, Bell Labs, Sasson and Japanese electronic cameras. CSS isolates each painting. These are artistic reconstructions, not archival references. Verify historical fidelity and optimize the atlas before publication. Test the direct link, image regions and Persian descriptions with node verify-lessons.mjs.
