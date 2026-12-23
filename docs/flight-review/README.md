# Airplane review · 18 December 2026

Milestone 5 · Implemented locally, pending independent review. The [first plan](../flight-plan.md) retains the source register for the original lesson. The images and critique below document the pre-redesign baseline.

## Reference comparison · exterior footage and internal mechanisms

Sampled the public streams in Edge. No third-party footage or stills are in the lesson. The observations concern visible exterior features only. Apparent blade motion in recorded video cannot reliably establish rotation direction or speed.

| Evidence | Observation and design consequence |
|---|---|
| [DVIDS KC-130J start](https://www.dvidshub.net/video/857336/start-your-engines-all-4-them-kc-130j-hercules), about 0:01, 0:10 and 0:19 | The six blades are individually visible at rest and blur into a disc at speed. The lesson keeps the hub centered and slows the motion for counting. |
| [DVIDS C-17 taxi](https://www.dvidshub.net/video/842153/b-roll-ten-pittsburgh-c-17-globemaster-iii-clips-aircraft-taxiing-apron-before-takeoff), about 0:58 and 1:51 | The intake is enclosed in a fixed nacelle. Wide views cannot resolve internal stages. The cutaway retains a fixed lip and clearance outside the fan tips. |
| [NASA power turbine](https://www.grc.nasa.gov/WWW/k-12/VirtualAero/BottleRocket/airplane/powturb.html), [turboprop](https://www.grc.nasa.gov/www/k-12/airplane/aturbp.html) and [turbofan](https://www.grc.nasa.gov/www/k-12/airplane/aturbf.html) | Guide vanes attach to the casing. The first turbine drives the compressor through a hollow outer shaft. The aft turbine drives the inner shaft and either the propeller reduction gear or the fan. In the straight-through free-turbine example, only the power shaft and propeller have a mechanically fixed speed ratio. |
| [Pratt & Whitney PT6A](https://www.rtx.com/prattwhitney/products/general-aviation-engines/pt6a) and [Honeywell TPE331](https://aerospace.honeywell.com/content/dam/aerobt/en/documents/learn/products/engines/infographics/honeywell-aero-tpe331-turboprop-engine-en.pdf) | The PT6A uses reverse flow and a concentric planetary gearbox. The TPE331 uses a single shaft. Neither is the exact configuration illustrated here. The selected straight-through layout and two external gears are a generic teaching model. |
| [NASA turns](https://www1.grc.nasa.gov/beginners-guide-to-aeronautics/aircraft-motion-turns/) | In the constant-speed, level, coordinated example, integrate heading with a rate proportional to the tangent of bank. Path curvature now starts at zero as the wings begin rolling. |
| [FAA surveillance](https://www.faa.gov/air_traffic/publications/atpubs/aim_html/chap4_section_5.html) and [NWS radar limitations, p. 5](https://www.weather.gov/media/zse/newsletter/WeatherWatchNov2014.pdf#page=5) | ADS-B spreads from the aircraft. Keep the second rain area in the scene but conceal its outline in radar shadow. Hatching indicates missing information. |

The initial single-shaft animation and its check were replaced together. Regression coverage in [tests/verify-flight.mjs](../../tests/verify-flight.mjs) tests two drive paths, fixed stators, blade-tip clearance and radar visibility. The studies still prescribe motion and do not simulate start-up, compressible flow, load response, governor action or individual engine performance.

## Second review · playback

The review used timed sequences from local Edge playback of all six opening modes and 26 animated study states, with a second pass after the motion edits. The eight weather comparisons are still illustrations. The wing tunnel, force controls, globe destinations, 1902 glider and linked wing assembly were also checked. Frame sequences reveal timing and continuity problems that a single paused view can hide.

[The twelve sampled turboprop frames](turboprop-cycle.png) run left to right, then top to bottom. Follow the gold blade and the two white gear marks. The counts at the end should read one propeller turn and three shaft turns. This is a local capture of project artwork, outside the lesson export.

- Engine cutaways show twisted blade sections, the two gear marks, live revolution counts and a separate fan drive. Inlet tracers start behind the turboprop gears. They illustrate direction only. The simplified offset shaft, tooth shapes, fan speed ratio and time scale are teaching choices. The model does not calculate torque, thrust or the flow field.
- The [1902 glider](../../components/scenes.js) was absent because its fabric mesh received the geometry and material arguments in reverse order. The earlier test could capture the surrounding text without detecting this. The browser check now requires an actual canvas, selects the bank stage and compares the rendered image with the starting frame.
- [Motion checks](../../tests/verify-flight.mjs) also verify both endpoints of all four connecting rods through 49 positions, fan and turbine shaft relationships, contiguous gliding stages and the turboprop stopping at full travel. The fleet ruler, lift reference, radar direction cues and control indicators still need human review for readability. No shared framework change.

## Local redesign record

- [Airplane](http://127.0.0.1:4173/flight.html), [wing experiment](http://127.0.0.1:4173/flight.html#tunnel), [weather](http://127.0.0.1:4173/flight.html#weather) and [turboprop](http://127.0.0.1:4173/flight.html#turboprop). The same flight ID, wing route, contribution headings and existing mastery event remain in use. The cargo question is practice. Five expandable paths keep extra studies and reference material accessible. Static HTML starts with all paths open.
- [Wing and force logic](../../site/flight-lab.js) uses a normalized illustrative lift coefficient, constant area and density, initially horizontal motion, balanced horizontal forces and unchanged weight. The trajectory is an explanatory sketch. Airspeed at 80% with the starting angle gives 0.8² = 0.64 of starting lift. The 12° peak belongs only to this chosen curve. See [NASA lift equation](https://www.grc.nasa.gov/www/k-12/airplane/lifteq.html).
- [Weather illustrations](../../content/flight/flight-weather.mjs) compare two fictional routes at one scale, then show storm structure, runway visibility, relative motion and wet contact. The two legs of the detour each measure √(105² + 63²) km with 86 km between them. The rounded difference from 296 km is 35 km. Weather uses paired drawings throughout. The six other [studies](../../content/flight/flight-studies.mjs) add [rotatable views](../../content/flight/flight-3d.js). The 34 static states and original inline illustrations with Persian captions are project-authored code. Existing history and icon artwork is unchanged. No external artwork was added.
- [NASA turboprop](https://www.grc.nasa.gov/www/k-12/airplane/aturbp.html) supports the turbine, shaft, reduction gearbox and propeller sequence. [NASA turbofan](https://www.grc.nasa.gov/www/k-12/airplane/aturbf.html) supports separate core and bypass flows. The simplified power shaft and 10-tooth pinion driving a 30-tooth gear illustrate speed reduction. These are invented teaching dimensions, unrelated to a specific fleet aircraft. The small wheel and free power turbine rotate three times per one opposite propeller turn. کاهنده means a reduction gear, محور a shaft, and هسته the inner gas turbine flow path. The fleet propellers have a separate bearing to cancel nonuniform scaling.
- [Flight regression checks](../../tests/verify-flight.mjs) cover shaft alignment, gear ratio and phase, propeller radius, paired radar positions, route endpoints and length, linked lift, transfer feedback, five paths, fallback and prior progress behavior. Local Edge runs passed at 1280 and 375 px, 320 px without WebGL and with scripts off. Direct links and phone views were also checked manually. The full repository suite passed during development. Independent aviation, Persian, screen reader and family reviews remain open. No deployment.


## Pre-redesign findings

The page asks how airplanes fly. Its opening model mostly rewards finding parts, its middle rewards switching scenes, and its final question rewards remembering one equality. A child can finish without ever using the wing experiment to explain a change in flight.

I inspected the local export in Edge at 375 and 1280 CSS pixels with reduced motion, including fog, storm, yaw and turbofan. The phone document measured 18,305 CSS pixels at an 820 px viewport. The four captures below are local review evidence, outside the site. Other findings come from source inspection. No learner testing or live-site comparison.

| Fog | Storm |
|---|---|
| ![مه بدنه را پوشانده و باند پیداست](375weather3.jpg) | ![بارش بالای باند بدون نمایش مسیر](375weather5.jpg) |

**Weather fails even if the clouds become photorealistic.** In [makeScene](../../content/flight/flight-3d.js) fog and storm both use eighteen opaque, overlapping ellipsoids. Fog hides the subject while distant runway markings stay sharp. Storm moves the airplane up and down over a runway. The closing story credits a detour, yet the learner never sees either route. The [flat view](../../content/flight/flight-studies.mjs) substitutes streaks or lightning. Neither view supplies the evidence Nika needs.

![نمای گردش دماغه با دم بریده در لبهٔ بالا](1280controls3.jpg)

**The control demonstration crops the control.** The top of the tail is cut off in the default yaw frame at both widths. An oblique camera and a line across the fuselage give little reference for heading. Worse, roll and level turn use the same bank and aileron animation (modes 1 and 5). There is no curved track in that 3D view. The explanation of inward force lives in the caption.

![پره‌های موتور و ردیف‌های داخلی بدون راهنمای مسیر هوا](375power2.jpg)

**The engine is detailed in the wrong places.** Nine rows of spinning parts suggest precision. The particles travel straight at a single radius in every engine mode. They cannot trace the two paths around and through the turbofan core. The heading asks how many engines there are, while the camera isolates one rotor and removes the airplane needed to count installations.

**Two pictures risk teaching false rules.** The [tunnel](../../site/flight-lab.js) changes its curve and switches the upper flow display at a hard-coded 12°. A crisp threshold looks like a universal aircraft limit. The iced wing in the 3D temperature study scales the entire lift arrow to zero. The caption discusses reduced maximum lift. Removing the arrow makes “unknown here” look like “none.”

**The old plan already asked for better evidence.** It specified two tracks of reasoning for turns and three locations for weather. The [browser checks](../../tests/verify-flight.mjs) exercise real controls, dimensions and rendering, but a changing canvas and matching caption cannot establish that the scene explains the caption. Keep the mechanical tests and add checks for the actual teaching claim.

## Original redesign brief

One observable goal per visit. Given a slower airplane in initially steady level flight, the learner can predict the initial change in vertical motion and explain it using airspeed, lift and weight. Keep the same orange airplane, one wing highlight and a consistent force legend. Use a family question to open.

> نیکا از خاله‌اش پرسید «موتور هواپیما رو جلو می‌بره. پس چی نمی‌ذاره بیفته؟»

1. **Start on the airplane.** Show an annotated side view in steady flight. Touch «بال رو از نزدیک ببین» to follow one wing into its cross-section. Touch «ملخ چه کار می‌کنه؟» to see air pushed back and thrust forward. Keep free rotation, assembly and the twelve part groups behind «داخل هواپیما». A static pair shows the same whole and detail.
2. **Change one thing.** «اگه هوا از کنار همین بال آروم‌تر بگذره، پیکان بَرا چی می‌شه؟» Hold angle, shape and density fixed. Ask for a prediction, then change relative speed from 100% to 80%. Pin the previous arrow as an outline. Under the existing fixed-coefficient assumption, the new arrow measures 64% of baseline. Show the difference in words before offering the arithmetic. Put angle and separation in a second experiment with an explicit illustrative curve and a marked chord and incoming flow.
3. **Return to the same airplane.** Carry that result to the force view. Keep weight unchanged. With horizontal forces balanced in this simplified instant, show the net downward arrow and a short sequence starting horizontal, then bending down. Distinguish acceleration from instant downward speed. Reset restores the original state in both views. Keep independent force selectors as optional practice.
4. **Ask before branching.** «حالا هواپیما یه بستهٔ دیگه هم داره. اگه بَرا همون‌قدر بمونه و وزن بیشتر بشه، مسیر از حالت افقی به کدوم طرف خم می‌شه؟ چرا؟» Offer down, straight, up. For straight, overlay old and new weight. For up, highlight the longer arrow and ask its direction. For down, require an explanation choice distinguishing increased weight from reduced lift. Give a retry and expandable static solution. Keep this formative until reviewed. Preserve the existing completion event once per flight ID and all earned leaves.

Put the first prediction before any parts inventory. Place the existing check immediately after the core. Below it offer three optional paths, each with a question and a return link. Keep existing headings and fragment targets available for contributions, deep links, search and script-free reading.

## Optional paths and model specifications

### Why was my aunt late?

Build a two-frame illustrated route first. Keep origin, mountain landmark, destination and scale fixed. Label «مبدأ»، «در راه»، «مقصد». Start with sunshine at the destination and an unknown middle. Ask «از این پنجره می‌شه فهمید تمام راه آفتابی بوده؟» Reveal the same fictional trip on a map. Toggle «مسیر معمول» and «مسیر امروز» with a dotted reference line and solid detour around a shaded storm area. Keep the arrival sky unchanged. At equal illustrative ground speed show which trip covers more distance and takes longer. Reveal the aunt’s account only after the comparison. Avoid implying every delay has this cause.

| State | Required visual evidence | Remove or defer |
|---|---|---|
| Storm | Original towering cloud silhouette with anvil, darker rain shaft and a footprint linked to the map. Optional vertical slice with labelled rising and descending air. Both routes remain readable. | Bouncing plane over runway, decorative rain loop |
| Fog | Matched fixed view down a runway. Near markings remain legible as distant lights lose contrast with distance. Ask which landmark disappeared first. | Floating white solids, combining dust and fog into one physical process |
| Radar | Separate optional top view of precipitation. Keep both rain areas in the underlying scene when shifting viewpoint. Distinguish weak or missing return from known clear air with hatching and a legend. | Current mode 4 omits the far cluster that mode 5 adds. Move secondary radar and broadcasts into deeper reading. |
| Wind and rain | Use paired ground tracks for crosswind, a fixed airspeed and a moving ground reference for headwind. Give wet braking its own wheel close-up if retained. | Defer shear and turbulence animation until each has a distinct observable outcome. Keep concise reviewed text. |

### How does it turn?

Lock the rear camera for roll. Label aircraft right and left regardless of RTL. Show hinges and contrasting trailing edges in a magnified inset. Scrub neutral → differential deflection → bank → near-neutral ailerons in the illustrated established turn. Freeze the bank, tilt the lift vector, mark vertical and inward components and show the synchronized top-view curved trail. Compare unchanged total lift with the larger lift needed to maintain altitude. Use true plan view for yaw with a ghost heading, side view for pitch, and a separate paired close-up for flaps. Fit the full swept bounds at every scrub position. Free orbit is secondary.

### What is inside?

Keep the fleet scale comparison and mark whole engines on the airframe before zooming into one. For a turbofan, cut away half the casing, label fan, bypass duct, core and exhaust. Trace distinct paths using line style and direction as well as color. Pause on the shaft connecting turbine and fan. For a piston engine trace piston → crankshaft → propeller. For turboprop show the gearbox. Remove unlabelled rows if they obscure the connection. Keep a diagram as the initial view until the moving version explains as much.

Move the paper glider beside the propulsion question as a counterexample. Compare release and later height on one fixed still with forward motion. A preset descent alone cannot explain gliding. Put temperature beside the wing experiment with aligned before/after arrows and a shared scale. For ice show roughness and separation qualitatively, explicitly mark lift as unquantified, and remove numerical comparison in that state. Keep construction, materials, individual illustrated history entries and the wing article as expandable reference material.

## Delivery order and acceptance

1. **First milestone** — draft Persian copy and original paired stills for the speed/weight sequence and the route reveal only. Review at 375 px before investing in meshes. Without captions, a reviewer should be able to point to what changed, what stayed fixed and which route is longer. Reject stills that require animation to answer. Check assumptions against the first plan’s sources and obtain science and Persian review.
2. **Core implementation** — update [page structure](../../content/flight/flight-pages.mjs), [lab](../../site/flight-lab.js) and [studies](../../content/flight/flight-studies.mjs). Keep one set of values for stills, arrows, accessible text and reset. Preserve [topic identity](../../content/flight/topic.mjs), wing route and contribution anchors. Match page title and summary to the revised first read. Keep optional visuals lazy. Record original art, rights, Persian alternatives and a distinct illustrated icon for each new box.
3. **Model work** — correct misleading ice, radar and controls states before adding surface detail. Build the camera presets, hinge insets and cutaway. Compare fixed frames at start, midpoint and end. Require wing tips and tail inside the viewport, distinct roll and turn tracks, two visible engine paths, unchanged radar targets and identical route endpoints. Verify that swapping tabs and resetting also restores framing.
4. **Release review** — build locally and run the [existing regression sequence](../flight-plan.md#implementation-order-and-acceptance). Add 320 px alongside 375 and 1280, both themes, keyboard, reduced motion, WebGL unavailable and scripts off. Check Persian focus order, no controls over the subject, distinct history crops and correct static answers. Compare initial bytes and time to first usable experiment against baseline. Record untested cases. Family comprehension review and publication remain separate decisions.

No new shared component or reward rule is proposed. The existing [publishing checklist](../publishing.md#visual-storytelling-checklist) already covers the general principles.
