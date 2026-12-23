# Airplane · research and revision plan

See the [visual audit and redesign record](flight-review/README.md) for the current local revision. The earlier implementation record and evidence register below describe the first expansion.

18 December 2026 · Milestone 5 · Local implementation, not deployed. Independent review pending.

## First expansion · historical implementation record

The seven studies now use original procedural Three.js scenes in [content/flight/flight-3d.js](../content/flight/flight-3d.js), bundled with content/flight/aircraft.js. The 33 SVG states remain available as diagrams. Motion is illustrative, not a performance simulation. The flight check covers rotation, switching views, playback and the single wing experiment navigation label. Independent science and Persian review remain open.

[Study source](../content/flight/flight-studies.mjs) includes seven original inline SVG badges and 33 illustrated states authored for this project. No manufacturer artwork was copied. The existing model and four historical illustrations remain. The [enhancement](../site/flight-studies.js) selects stills instead of simulating flight; the first button restores each starting view. All frames remain visible without JS. The temperature question is practice only. The existing flight leaf, wing link and contribution anchors stay intact. New graph connection: flight → airflow → wind. Glossary and source notes follow below.

The [flight verification](../tests/verify-flight.mjs) passed locally at 1280 and 375 px and without scripts. Reviewed the fleet and radar phone captures, distinct historical images on both layouts and the globe against Europe and North Africa. The optional continuous simulations, interactive route map and individual part shortcuts remain storyboard ideas. Next: independent aviation and Persian review, screen reader testing and supervised family comprehension review. No shared handbook rule changed.

## The question that holds the page together

«اگه موتور هواپیما رو جلو می‌بره، چی اونو توی هوا نگه می‌داره؟»

At the terminal, Nika and her grandfather are waiting for her aunt. They see a small plane with a propeller and a much bigger one with no visible propellers. Grandfather unfolds a paper plane from his bag. Nika asks which one has the most engines. He asks a better question: «این یکی که اصلاً موتور نداره، پس چطور تا اون صندلی پرواز کرد؟» Let the reader glide the paper plane across an illustrated room before introducing vocabulary. Later, the arrival board changes. The sky outside looks clear. Could weather somewhere else matter?

Proposed first answer: «وقتی هواپیما جلو می‌ره، هوا دور بال‌ها جریان پیدا می‌کنه. بال مسیر هوا رو به پایین خم می‌کنه و هوا هم به بال نیرویی رو به بالا وارد می‌کنه. به این نیرو می‌گیم بَرا. موتور کمک می‌کنه هواپیما در برابر مقاومت هوا سرعتش رو حفظ کنه. هواپیمای کاغذی هم می‌تونه بدون موتور پرواز کنه، ولی توی هوای آروم کم‌کم ارتفاع از دست می‌ده.»

Use that answer for a near-horizontal example. In the deeper view connect the pressure distribution over both surfaces to the same turning of airflow. Never add those as two separate lifts or claim air parcels must reunite. Show lift perpendicular to relative flow in the glide. [G, P below]

**Success:** given two unfamiliar drawings, a child identifies what supplies thrust, predicts what changes when air gets less dense, and uses an arrow or sentence to explain why. Additional checks: distinguish a bank from yaw and explain one thing a weather display cannot tell us. No prerequisite beyond comparing lengths and following arrows. Introduce speed relative to air before discussing wind.

## Fit the actual lesson

[Build](../build.mjs) writes flight.html and wing.html from [content/flight/flight-pages.mjs](../content/flight/flight-pages.mjs), bypassing the generic flight quiz template. Keep the flight topic in [catalog](../catalog.mjs), the orange homepage hotspot, both canonical routes and the existing leaf. Inspect [search metadata](../search.mjs) and the rendered heading before editing. No new landing pages.

- Keep the 12-part inspection model and its motion controls in [content/flight/aircraft.js](../content/flight/aircraft.js). Let the opening paper plane lead straight to the assembled aircraft. Do not load a separate 3D fleet.
- Keep #tunnel and #balance as the explanation of lift and forces. Link back here from the weather comparisons. Preserve #materials and #part-0 through #part-11; connect the selected engine, wing and tail to the relevant new panels. Check actual part indices at implementation.
- Keep #glider for historical wing warping. Give the new paper experiment its own ID, #paper-flight. Keep #production, #world, #stories and #next reachable without completing a quiz. Leave detailed wing construction in wing.html with a return link.
- Offer a short route: glide → compare two aircraft → turn → change temperature → explain. Offer jump links to radar, weather, parts, manufacturing and history from the start. Every stop has a one-sentence answer, then «بیشتر بدونم» for mechanism and «دقیق‌تر بررسی کنیم» for assumptions. Preserve the current scene when depth changes.

## 1 · Which airplane is bigger? #fleet

«از نوک یک بال تا نوک بال دیگه رو اندازه بگیر. حالا از دماغه تا انتهای دم. جواب هر دو سؤال یکی شد؟»

Draw original top views, nose up, over a shared metre grid. Start with the Skyhawk inside the outline of the A380. Let readers align noses, then wingtips. A ruler changes direction, never scale, when switching length and span. Use an independent enlargement marked «نمای نزدیک» for counting engines. On phones show two at once with a common scale bar; repeat all values in a semantic table. Persian labels: طول، دهانهٔ بال، تعداد موتور، کاربرد. Round for speech only.

| Example | Length (m) | Span (m) | Propulsion engines | What to look for |
|---|---:|---:|---:|---|
| Paper glider [G] | Measure your own | Measure your own | 0 | Initial push, then a descending glide; separate tabletop scale |
| Cessna Skyhawk [C] | 8.3 | 11.00 | 1 | Training airplane; piston engine and nose propeller |
| Dassault Falcon 900LX [D] | 20.21 | 21.38 | 3 | Business jet; find the central intake as well as the side pair |
| ATR 72-600 [A] | 27.17 | 27.05 | 2 | Regional turboprop; one propeller installation on each wing |
| Airbus A380 [B] | about 73 | 79.8 | 4 | Double-deck passenger jet; two engines under each wing |

Reveal the Falcon and ATR last. Ask which is longer before exposing counts. The ATR is 6.96 m longer but has one fewer engine. This single counterexample defeats the idea that engine count is a ruler. Then compare the ATR's nearly equal dimensions with the Skyhawk's wider span than length. For a family activity, represent 1 m by 1 cm of string and compare spans on a table. The paper glider itself is not drawn at that scale.

Sort the same cards three ways: job (training, business travel, carrying passengers or freight), propulsion (unpowered glide, piston propeller, turboprop, jet), and geometry (length or span). Show the ATR 72-600F as a separate cargo sibling [A], with a freight door and cargo instead of passenger rows. Do not transfer passenger specifications to it. Explain that a regional passenger airplane can also be a twin turboprop. Helicopters and balloons belong to the broader aircraft family; leave them outside this fixed-wing comparison.

## 2 · What exactly are we counting? #power

Trace three energy paths with the same backward air arrows. In the piston example combustion moves pistons, the crankshaft turns and the propeller accelerates air. In the turboprop, a turbine drives the propeller through gearing. In the turbofan, a turbine turns a fan; much of the air in a high-bypass design goes around the hot core. Both streams contribute to thrust. Use cutaways of generic mechanisms, not claimed internal drawings of the models. [P, F]

Start with the propeller stopped. Step through «موتور»، «محور»، «ملخ»، «هوای رو به عقب». Switch to the jet and reveal the fan inside the casing. Ask «هر پره یه موتوره؟» Count propulsion units, not blades, exhaust openings or an auxiliary power unit. The number depends on the required thrust, available engines, installation weight, drag, maintenance and design requirements. Count alone cannot rank speed, safety or fuel use. Never suggest losing one of two engines simply halves climb performance; asymmetric thrust and available excess power matter [F]. Keep emergencies out of the game.

Return to the paper plane: a steady glide trades altitude for energy lost to drag. Draw three positions at equal time intervals in calm air, no continuing hand force. An optional rising-air overlay can carry a glider upward relative to the ground while it descends relative to the air. Label this as a separate case. Static alternative: three numbered stills and a sentence about where the energy came from.

## 3 · Who turns the airplane? #controls

«وقتی هواپیما می‌پیچه، اول به خط افق نگاه کن. کدوم بال پایین‌تره؟» Reuse the motion scrubber. Lock the camera behind the airplane with a fixed horizon and explicit aircraft-left and aircraft-right labels. Avoid mirroring physical directions in RTL. First isolate one initial response at a time, then combine them. [P, F]

| Input on a conventional airplane | Visible movement | What the child should infer |
|---|---|---|
| Roll right | Right aileron up, left down; right wing starts down | Differential lift rolls the aircraft around its nose-to-tail axis |
| Pitch up | Elevator up on this conventional tail; tail force changes, nose starts up | Rotation about the wing-to-wing axis; attitude alone does not promise a climb |
| Yaw right | Rudder right, tail pushed left, nose starts right | Rotation about the vertical body axis; this alone is not a coordinated turn |
| Extend flaps symmetrically | Both inner trailing edges lower together | Increased lift capability and usually more drag; compare with opposite aileron motion |

Freeze the bank. Tilt the lift arrow with the wings and split it into vertical and inward components. At unchanged total lift the vertical component shrinks. In a steady level turn the airplane needs more total lift; the inward component curves the path. Rudder helps coordinate the motion. Show a top-view trail next to the rear view. Distinguish the brief roll input from holding an established bank. Avoid treating a frozen deflection as a permanent bank-angle setting.

Optional depth: follow a command from pilot to linkage or electronic control system to actuator and surface. Compare an autopilot maintaining a selected target with a human monitoring it, then a controller communicating spacing instructions. Do not show the tower moving aircraft controls. Static path: annotated neutral and changed views, plus a sentence naming the axis for each. Reset restores neutral surfaces, level horizon and original camera.

## 4 · What does radar actually see? #radar

«روی صفحه یه نقطه می‌بینی و یه لکهٔ بزرگ. از کجا بفهمیم هر کدوم چه چیزی رو نشون می‌ده؟» Start with a fictional coastline, one aircraft and two rain cells. Keep these fixed while switching instruments. Use separate labelled displays so a child never has to infer the sensor from its colors. [R, S, W]

1. **Primary radar:** send a radio pulse and show a faint reflection returning from the airplane. Move the airplane twice as far away; the delay doubles. Optional math: distance = wave speed × round-trip time ÷ 2. Direction comes from the beam. Slow the pulse for visibility and label the time distortion.
2. **Secondary surveillance:** draw an interrogation and a deliberately different reply from the aircraft transponder. A compatible reply can provide a code and pressure altitude. Hide the reply and keep a possible primary echo. A radio reflection alone does not spell out a flight number.
3. **ADS-B:** switch off the interrogation animation. An equipped aircraft broadcasts its own position and other data periodically. This is surveillance by broadcast, not a third kind of reflected radar. Explain why a controller can combine sources on one display.
4. **Weather radar:** move to the nose of an equipped airliner. Illuminate precipitation ahead; compare with a ground weather radar looking from the side. Strong rain can weaken the beam so much that another cell behind it is hard to see. Hatch the uncertain area and label «اطلاعات کافی نداریم». Ordinary precipitation returns do not map all clouds or clear-air turbulence. Some systems add specific wind or turbulence functions; avoid universal claims.

Static sequence: four diagrams captioned «بازتاب»، «پرسش و پاسخ»، «پخش موقعیت»، «بازتاب از بارش». A second pair shows the same storm from two directions. Reset to primary radar at the shorter range. The question is what the evidence supports, never which gap to fly through.

## 5 · Same airplane, different afternoon #temperature

«صبح و ظهر، همون هواپیما با همون بار روی همون باند آمادهٔ پروازه. ظهر هوا گرم‌تره. فکر می‌کنی برای بلند شدن چه فرقی می‌کنه؟»

Start with a clean dry wing, calm air, fixed pressure and dry air. Compare 15 °C with 35 °C. Show equal volumes with fewer air molecules on the hot side. Keep molecule size unchanged. At the same true airspeed, wing area and lift coefficient the warm side produces less lift. Then switch the question: hold required lift fixed and let true airspeed increase. Do not change both speed and density without telling the reader. [P, W]

**Worked illustration for older readers:** dry-air density is proportional to 1/T at fixed pressure, using kelvin. Lift = ½ ρ V² S Cₗ. Warm/cool density = 288.15/308.15 ≈ 0.935. The first panel shows about 6.5% less lift; the second needs about 3.4% more true airspeed, from √(308.15/288.15). These are calculated ratios under stated assumptions, not measured aircraft data or percentages of extra runway. Indicated speed reflects dynamic pressure at low speeds; do not tell children that the indicated target rises by 3.4%.

On the runway, higher true speed in still air means higher ground speed. Engine output and propeller performance can also suffer, depending on design. A longer takeoff run and weaker climb are common. Lower pressure at a high airport compounds heat; explain density altitude as the altitude in a standard atmosphere with that density. A performance review may lead to less load or a later departure. Use qualitative runway markers only. Never invent a universal maximum temperature, distance or cancellation rule.

**Winter is two experiments.** First cool the dry air with the wing still clean: density increases. Next keep cold air fixed and change only the wing surface. Frost or ice can disturb airflow, reduce maximum lift and increase drag. Show a rough leading edge and earlier separation, not merely a heavier airplane. In cloud, supercooled liquid droplets can freeze on impact; cold alone does not supply those droplets. Contrast removing existing contamination with temporarily preventing new accumulation. Separately show snow or ice on the runway reducing braking grip. Reset to the clean 15 °C case. Static fallback: three labelled pairs with the fixed variables written below each.

## 6 · Why is the arrival delayed? #weather

Give Nika three windows: departure airport, route and destination. Each starts clear. Change one window at a time; reveal a possible consequence and the missing information. All scenes are fictional. No live flight tracking or claim about a particular Iranian airport. [W, R, S, P]

| Scene | Show the mechanism | Ask the reader |
|---|---|---|
| Steady headwind or tailwind | At 200 km/h through air, a 30 km/h wind along the route gives 170 or 230 km/h over ground. Move the landscape, keep airflow over the wing fixed. | Which trip takes longer over the same distance? |
| Crosswind | With heading fixed, a sideways air motion shifts the ground track. Overlay heading and path. | Why can the nose point differently from the path? |
| Gust or wind shear | Contrast one steady arrow with rapidly changing wind over a short distance. Airspeed and lift can change before the aircraft adjusts. | Why is a sudden change different from a steady wind? |
| Fog, dust or low cloud | Fade landmarks or lower the cloud base separately. Visibility and ceiling affect available approaches and airport capacity. | Is the engine weaker just because we cannot see the runway? |
| Heavy rain or standing water | Split reduced visibility from reduced tire contact and braking. | Which effect remains after rain stops if water stays on the runway? |
| Thunderstorm | Show rising and descending air, hail, lightning and possible strong outflow beyond rain. A detour can add time. | Why might a plane arrive late under a sunny sky? |
| Clear-air turbulence | Use uneven air motion without raindrops. A plain precipitation display can look empty. | Does an empty display prove a smooth ride? |
| Frost, freezing rain or snow | Select wing, airborne droplets or runway to reveal three different mechanisms. | Which changes airflow and which changes grip? |

End with an explicit fictional answer: «خاله گفت توی مسیرشون رعدوبرق بوده و برای دور زدن ابرهای طوفانی راه طولانی‌تری رفتن.» Before revealing it, accept several explanations. The reader could not know the cause from the terminal window alone.

## 7 · Transfer, language and review

**Prediction:** «دو هواپیما کنار همن. یکی سه موتور داره و اون یکی دو تا. کدوم بلندتره؟» Accept «باید اندازه بگیریم». For either numeric guess uncover the Falcon and ATR rulers and explain why a count cannot determine length.

**Transfer:** «توی دو آزمایش، بال یکسانه، هوا خشکه و فشار هوا هم فرقی نداره. زاویهٔ بال با جریان هوا ثابته. توی هوای گرم‌تر برای همون مقدار بَرا، هوا باید با چه سرعتی از کنار بال بگذره؟» Use the simplified fixed-coefficient model. Faster: «آفرین، هوای گرم‌تر در این آزمایش چگالی کمتری داره. سرعت بیشتر این تفاوت رو جبران می‌کنه.» Same: «به تعداد نقطه‌ها توی دو قاب هم‌اندازه نگاه کن.» Slower: «سرعت رو کم کن و ببین پیکان بَرا کوتاه‌تر می‌شه یا بلندتر.» Offer unlimited retry and a static answer under details. Keep the current flight completion trigger until the new assessment is reviewed; never duplicate or revoke an earned leaf.

**Family handoff:** one person draws a weather map, another explains what is unknown behind the strongest rain. Swap roles and draw a wing with frost. Test whether the learner distinguishes cold air from a changed surface without prompting.

**Persian copy desk:** introduce چگالی هوا as «جرم هوا در یک حجم مشخص», دهانهٔ بال as «فاصلهٔ دو سر بال», شهپر for aileron, سکان افقی متحرک for elevator on this model, سکان عمودی متحرک for rudder, and برش باد for wind shear. Review terminology with a Persian-speaking aviation educator. Pair every technical term with an action. Use Persian digits, decimal separators and units, isolate Latin model names. No narration required; if added, match captions and provide transcripts.

**Discovery hypotheses:** «هواپیما چگونه پرواز می‌کند؟»، «چرا هواپیما دو موتور دارد؟»، «رادار هواپیما چطور کار می‌کند؟»، «چرا گرما روی پرواز اثر دارد؟». Suggested title: «هواپیما چگونه پرواز می‌کند؟ از بال و موتور تا رادار و هواشناسی | چگونش». Description: «بال‌ها رو حرکت بده، اندازهٔ هواپیماها رو مقایسه کن و ببین گرما، باد و یخ چه اثری روی پرواز دارن.» Keep existing headings for contributions. Link wing construction to wing.html, propulsion to the existing piston cycle only as an analogy, and airflow to the wind topic after checking its route.

## Evidence register

Consulted 18 December 2026. Manufacturer values apply to named variants. Use the following as evidence, not permission to copy artwork. Confirm diagrams, terms and edition-specific details with independent reviewers before release.

- C · [Textron Aviation, Cessna Skyhawk](https://cessna.txtav.com/en/piston/cessna-skyhawk), Specifications → Dimensions and Powerplant. Retain metric rounding.
- D · [Dassault Aviation, Falcon 900LX backgrounder](https://www.dassaultfalcon.com/app/uploads/2023/01/Falcon-900LX-Backgrounder.pdf), June 2020, p. 7, Engines & Avionics and External Dimensions. Check the central intake in the rear view.
- A · [ATR, regional aircraft](https://www.atr-aircraft.com/regional-mobility/regional-aircraft/), metric dimensions and freighter columns; [ATR delivery note](https://www.atr-aircraft.com/presspost/myanmar-national-airlines-takes-delivery-of-its-first-atr-72-600/), both engines. Use only for configuration, not promotional comparisons.
- B · [Airbus, A380](https://www.airbus.com/en/products-services/commercial-aircraft/passenger-aircraft/a380), size and engine FAQs; [Facts and Figures](https://www.airbus.com/sites/default/files/2025-01/airbus-a380-facts-and-figures-february-2022.pdf), p. 3. Use 72.7 m for scale and about 73 m in prose.
- P · [FAA, Pilot’s Handbook of Aeronautical Knowledge](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation/phak), chapters 4–7, 11 and 12: aerodynamics, controls, systems, performance and weather theory. Check conventional-tail assumptions and true versus indicated speed.
- F and G · [FAA aviation handbooks](https://www.faa.gov/regulations_policies/handbooks_manuals/aviation), Airplane Flying Handbook, chapters on multiengine, turboprop and jet transitions; Glider Flying Handbook, Aerodynamics of Flight. Use the unpowered example only. Check the glide force diagram separately.
- R · [FAA Aeronautical Information Manual, Surveillance Systems](https://www.faa.gov/air_traffic/publications/atpubs/AIM/aim0405.html), radar capabilities, beacon system and ADS-B. Use physical principles, not local US procedures.
- S · [Airbus Safety First, Optimum Use of Weather Radar](https://safetyfirst.airbus.com/optimum-use-of-weather-radar/), attenuation and detection limits. Confirm equipment-specific features before adding any cockpit detail.
- W · [FAA Aviation Weather Handbook, FAA-H-8083-28B](https://www.faa.gov/sites/faa.gov/files/FAA-H-8083-28B.pdf), density, visibility, turbulence, icing, thunderstorms and radar; [FAA weather and delays](https://www.faa.gov/holiday-travel/weather). Recheck any proposed operational example against aircraft-specific evidence.

## Implementation order and acceptance

1. **Baseline first.** Follow [roadmap milestone 5](../ROADMAP.md). Reproduce the outstanding flight verification item before changing code; record the actual result. Inventory every existing control, anchor, story image and fallback. Draft and review the Persian article and stills before animation.
2. **Build a paper prototype.** Print the scale comparison and clean/cold/iced panels. Ask a reviewer to identify what stayed constant without reading the answer. Revise ambiguous frames. Prioritize the fleet and temperature pairs for the first interactive pass.
3. **Integrate progressively.** Render static content from content/flight/flight-pages.mjs. Enhance with [flight lab](../site/flight-lab.js) and [flight styles](../site/flight.css). Keep one source for dimensions and labels. Add controls and radar only after the static sequence works. Keep the site shell and local Vazirmatn. Defer below-fold assets and record transfer sizes.
4. **Art review.** Commission original paper plane, ruler, cutaway fan, tilted horizon, echo, thermometer, frosted wing, weather windows and challenge icons. Give every additional card its own illustrated cue. Inventory flight-icons.png and flight-history.png, check each story against a distinct crop on mobile and desktop. Record creator, editable source, permission, export and Persian alt text. No new historical claims planned. Check all scenes for family context and excluded imagery.
5. **Regression checks.** After implementation run npm ci, node build.mjs, node check.mjs and node preview.mjs. Against loopback run node tests/verify-flight.mjs, then the home, scenes, lessons, contributions, theme, workshops, account and search verification scripts. Run inspect.mjs and isolated tests/verify-admin.mjs as applicable. Extend [flight checks](../tests/verify-flight.mjs) for scale, engine markers, surface direction, temperature ratios, radar shadow, reset and duplicate completion. Verify actual frames, not only selected buttons.
6. **Manual sign-off.** Check 320, 375 and 1280 px, zoom, keyboard, touch, both themes, reduced motion, no JS, missing WebGL, offline export, blocked storage and screen-reader order. Check globe orientation against a coastline. Inspect generated headings, direct links, canonical, sitemap and contribution targets. Record science, language, accessibility, rights and supervised comprehension findings per [publishing](publishing.md). Do not mark the milestone complete on the strength of this plan.

Review focus: compare the ATR with the Falcon and dry cold with a frosted wing. Ask learners to explain each difference without revealing the captions first.
