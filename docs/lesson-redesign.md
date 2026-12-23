# Visual lesson revision · local review

Scope includes the nine registered lessons other than flight. Retain the current progress IDs, history art, contribution anchors and discovery routes. All new teaching diagrams are original local SVG and procedural geometry. Record observations separately from external validation. Shared method in [.agents](../.agents/skills/chegoonesh-lesson/SKILL.md).

## Evidence and storyboard

- Camera. The original rider blur and fixed 3D iris and shutter did not share an exposure model. Distinguish focus error from motion. Follow a family photograph from pupil to moving curtains, one sensor row and the image. Compare a moving subject at the same aperture, then halve the pupil diameter at fixed duration. Predict what happens to light during a shorter exposure. [Nikon motion and aperture](https://www.nikonusa.com/learn-and-explore/c/tips-and-techniques/capturing-or-freezing-motion-in-photos), [Nikon shutter history](https://imaging.nikon.com/imaging/information/chronicle/cousins13-e/). Assume constant illumination, magnification and sensitivity. Curtain travel and image velocity are chosen examples, independent of the illustrated camera brand.
- Lens. A ray crossing beyond the sensor is not evidence that the photograph is sharp. Compare the size of the ray bundle where it actually hits the sensor. Predict which way to move the sensor with the lens fixed. [OpenStax on focal length](https://openstax.org/books/astronomy/pages/6-1-telescopes). Use parallel input rays in a thin-lens approximation.
- Diesel. Two downward strokes have different causes. Compare piston travel with open valves, chamber volume and fuel timing. Predict which stroke produces work. [DOE engine basics](https://www.energy.gov/cmei/vehicles/articles/internal-combustion-engine-basics). Slider-crank dimensions and timing are illustrative.
- Refrigerator. The old tracer alone did not reveal the electrical work or distinguish it from heat. Compare heat removed plus work with room heat in a full cycle. Predict the closed-room effect. [Danfoss refrigeration handbook](https://assets.danfoss.com/documents/latest/89440/AB137786416217en-000501.pdf). Use example energy units, neglect storage over a full cycle.
- Watch. The original mechanism had no visible latch. Compare locked and released states, count alternating beats and distinguish them from rotations. [Grand Seiko mechanical movements](https://www.grand-seiko.com/us-en/collections/movement/mechanical). Show timing schematically without claiming production tooth counts or seconds.
- Wind, gear, train and light. Compare connected versus disconnected generators, driven gear tooth counts, braking under different decelerations and breaks in a single loop. Use respective topic references plus [DOE wind](https://www.energy.gov/cmei/systems/windexchange/what-wind-energy) and [Physics Classroom braking](https://www.physicsclassroom.com/mmedia/energy/cs.cfm). Separate energy conversion from a visible turning blade, rotation count from direction, stopping distance from braking time, switch position from continuity. Keep the existing transfer challenges and family experiments.

## Review and reproduction

Run `npm test` with Edge. With preview running, `node tests/verify-redesign.mjs` exercises both handset and desktop layouts, the seven comparison panels and all nine script-free pages. To inspect motion, use [the sampling procedure](../.agents/skills/chegoonesh-lesson/references/motion.md). Play each case and stop at intermediate positions. A passing endpoint assertion alone cannot verify direction or continuity.

- Camera and lens. Check the three openings in the isolated model. With 4 ms travel and 1 ms exposure, the moving gap spans one quarter of the sensor height at mid-scan. In the lens exercise, distances 200 and 300 produce equal blur at focal length 250. Check the two sides of focus and the out-of-range hint. The spot has a minimum display size. The grinder removes edge thickness while the crown stays at the same height.
- Diesel, watch and refrigerator. Follow two crank revolutions and compare intake with expansion at the same piston position. Check a locked interval between releases. Trace the refrigerant back to its starting point and count heat and work over a whole cycle. The watch linkage and energy blocks are schematic.
- Gear, train, wind and light. Check opposite rotation at 24 to 16 teeth, then the two stopping distances at 20 m/s. Disconnect the turbine shaft while the blades turn. Trace conventional current through the filament and then break either the filament or return wire.
- The new inline art lives in content/camera/article.html, content/lens/article.html and experiments.mjs. The comparisons link gear and watch to each other, train to gear, wind and light to each other, and diesel and refrigerator to each other. The model labels and expandable explanations introduce the terms in context. No new progress keys or external assets.

Open review includes comprehension with children, technical review of the schematic mechanisms, and final editorial and rights checks. No independent learner results are claimed.

### Lens visual pass

Nika and her sister follow a point of light from glass to a photograph. Predict what a bubble, rough surface, reflection or alignment error changes. Compare a clear center and blurry corner before blaming the glass. Use the existing Lens references on glassmaking, polishing, coatings and contrast. The inline SVG cutaways are original schematics. Ray widths, surface grooves, layer thicknesses and test patterns illustrate differences without calibrated measurements. Test every expanded subheading and challenge as well as the section previews.

The final Lens challenge illustration is in content/lens/topic.mjs. The question component accepts optional trusted article markup for the visual. Keep this field restricted to reviewed repository content. The article explains rays, focus, reflection, curvature and contrast in context and links to Camera for the sensor and diaphragm. No new routes or progress IDs. Test coverage includes 31 diagrams plus the existing optical bench and factory scene.

### Coverage beyond Lens

Scope includes the Wing workshop, Flight, Camera and all seven shorter lessons. The earlier review missed whole groups of text-only boxes. The main risks were confusing a navigation cue with an explanation, accepting a nearby 3D model as coverage for multiple parts and missing the quiz generated during the build.

All 129 new figure placements are original inline SVG in [the teaching diagrams](../components/lesson-art.mjs). Some reuse a view of the same object. The exported diagrams are schematic, including sizes, angles, load arrows, packet counts, heat and air particles. Retain the technical sources in the articles and the [flight review](flight-review/README.md). These are teaching aids based on the existing mechanisms, without a new real-world performance claim.

| Page | Figures | Observation for the learner |
| --- | ---: | --- |
| Wing | 7 | Identify both spars, then the ribs and skins. Compare pressure near the table edge with pressure far from it. |
| Flight | 48 | Trace forces, weather signals, engine and control movement, then match the aircraft part with a close-up of its job. |
| Camera | 34 | Follow light to the sensor and a signal through the electronics. Compare blur, aperture and color. |
| Diesel, refrigerator and watch | 9 each | Follow four individual states before trying the family activity and transfer challenge. |
| Gears, train and wind | 3 each | Compare rotations, distances and the effect of disconnecting the shaft. |
| Flashlight | 4 | Trace the circuit. Distinguish voltage across the battery from current around the complete loop. |

Reader links connect Camera to Lens for glass, Camera to Flashlight for voltage and turboprop to Gears for speed reduction. Inline definitions also cover charge, pixel, focus, shaft, generator, compressor, lift, drag and wing root. Keep the existing discovery and mastery IDs.

The Wing model had its sheet offsets reversed. During assembly the sheets passed through each other. The skin and ribs now share the same curved profile. Check the sequence at 41%, 43%, 48%, 53%, 58%, 71% and 100%. The root stays at the left, while the upper and lower skins approach the correct sides and the tip bends upward under the schematic load. The wing remains a simplified cutaway with exaggerated movement.

Run `node tests/verify-art.mjs` against the live preview. The check opens nested sections, measures diagrams in the actual page, verifies all five stage buttons and checks narrow and desktop layouts with and without scripts. Lens has its own check in tests/verify-lessons.mjs. Human review still needs to judge whether each illustration teaches the intended idea and whether children understand the terms.
