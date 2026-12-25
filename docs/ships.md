# Ships · local lesson · 2026-12-25

[Article](../content/ships/article.html) · [experiments](../content/ships/model.mjs) · [diagrams](../content/ships/art.mjs) · topic ID `ships`, route /ships. Ages 8–12 with family, with optional depth. H1: کشتی به این سنگینی چطور روی آب می‌مونه؟ Search hypotheses, unmeasured: چرا کشتی غرق نمی‌شود، اصل ارشمیدس، تاریخ دریانوردی ایران.

Misconception: heavy things sink and light things float. Objective: predict floating from the weight of displaced water. Transfer: the same loaded ship moves from salt water into a river. The lesson gives the density of each water but leaves the change in draft to the learner.

## Experiments

All five labs draw from model.mjs in both the static export and the browser.

| Lab | Held constant | Predicted change | Simplification |
|---|---|---|---|
| Load a boat | 600 kg box hull, 4.5 m² waterline, 80 cm deep, fresh water | Draft follows total mass. Sinks above 3600 kg | Vertical sides, level load. Solid steel 7800 kg/m³ |
| Sail | Wind direction, straight-line distance | Upwind route is √2 times longer at 45° | No current, leeway or speed prediction |
| Flood | 16 equal compartments, bulkhead height | Overflow from the fifth compartment | Trim chosen for visibility, inspired by Titanic. Not a stability calculation |
| Speed | One hour | 1 knot = 1.852 km/h | Walker 5 km/h and bicycle 15 km/h are examples |
| Routes | Natural Earth coastline | Monsoon reverses between winter and summer | Approximate routes and schematic winds |

## Evidence and editorial boundaries

Links are in the article. Points needing care:

- Vitruvius tells the crown story about two centuries later. Silver is less dense than gold, so an adulterated crown of equal weight displaces more water.
- UNESCO listed lenj skills in 2011 on the List of Intangible Cultural Heritage in Need of Urgent Safeguarding.
- Abhara comes from the Wonders of India, a story collection whose authorship is debated. Presented as a story.
- Mir Mohanna took the Dutch fort on Kharg on 1 January 1766 (Iranica). Hero and pirate are both reported views.
- The Dena and Makran distance is the Iranian navy's own figure, attributed in the text.
- Kilwa: the chronicle, the 2023 DNA study and the archaeology of African-built towns are kept separate. The study does not prove Prince Ali existed.
- Titanic: accounts differ on whether five or six compartments were opened, so the text says at least five.
- Prelude is longer than Seawise Giant but is a moored production facility.
- Exxon Valdez did not sink.

Checked by search summary only, not by reading the full source: Abhara, Kharg, the Dena voyage, Istakhri's maps, Mwaka Kogwa, kamal, the Icon class and GPS. Written from general knowledge and still needing a cited source: Nader's fleet, Darius' canal text, the 1507–1622 Hormuz dates, Siraf's earthquake, engine height and speed, SS Great Britain, Selandia, Arktika, ship lengths other than the Icon class, and stopping distance.

## Assets

Five original generated illustrations, 2026-12-25, made with the GapGPT image tool for this project: assets/ships-hero.png and the 3 × 3 sheets ships-kinds, ships-history, ships-people and ships-modern. They are imaginative reconstructions and labelled so. The Great Britain picture does not show the documented number of masts, and the pyramids beside the canal are artistic. tools/assets.mjs crops 36 scenes. The coastline is Natural Earth 50m through world-atlas. All other diagrams are original SVG. The figure-eight knot computes its crossings and alternates over and under.

## Review

`node tests/verify-ships.mjs` with the preview running checks the physics, controls, reset, direct links, static alternatives, distinct history art and label clipping at 320, 375 and 1280 px. Open: Persian, naval, historical and family comprehension review.
