# From a question to a useful experiment

Use the current repository as the reference. Read docs/flight-review/README.md for the critique and fixes. Check the current implementation before adopting an older plan.

| Need | Airplane example | Principle to transfer |
|---|---|---|
| First view | content/flight/flight-pages.mjs and content/flight/aircraft.js | One familiar whole object with a meaningful starting view, part selection and a path to the causal experiment |
| Linked experiments | site/flight-lab.js | A change near the part affects the whole. At fixed coefficient, density and area, 80% airspeed gives 64% lift. Weight stays fixed. |
| Comparisons | content/flight/flight-weather.mjs and content/flight/flight-fleet.mjs | Share scale, location and viewpoint between states. An unchanged landmark or ruler makes differences visible. |
| Optional depth | content/flight/flight-studies.mjs, site/flight-studies.js and site/flight.css | Group by learner questions. Direct navigation opens the correct section and selects the right state. |
| Motion | content/flight/flight-3d.js and components/scenes.js | Fit the whole motion in frame. Teach in a fixed view first. Offer free inspection when spatial relationships matter. |
| Review | tests/verify-flight.mjs | Test the physical relationship behind a picture. Preserve a static path and meaningful answers. |

## Brief to record alongside the lesson

- Learner question in Persian, intended reading range, likely wrong explanation and one observable prediction.
- A family situation where the question matters. A simple, optional shared activity with no required login or purchase.
- Search intent, stable topic ID, canonical route, title, H1, summary, existing glossary entries and useful links to released topics. Research demand only when requested. Never invent volumes.
- Evidence per claim, including source, relevant section, units, conditions, uncertainty and what the illustration omits. Track creator, rights, editable source, export and Persian alternative per asset.
- A first-read route and optional questions. Include only scenes that change what the learner can infer. On short lessons a single well-chosen experiment can carry the whole explanation.
- A new transfer problem with plausible distractors, hints tied to the experiment, evidence for the answer and how mastery is recorded.

## Example storyboard for a bicycle topic

This is an illustrative draft. Verify subject details and existing routes before using it.

**Question** — «نیکا و باباش دوچرخه‌ها رو کنار هم گذاشتن. چرا با یه دور رکاب، چرخ یکی بیشتر می‌چرخه؟»

**Action** — «اول حدس بزن. اگه چرخ‌دندهٔ عقب بزرگ‌تر بشه، با یه دور رکاب چرخ عقب بیشتر می‌چرخه یا کمتر؟»

**Scene** — Show a side view with the crank, chain and rear wheel. Follow one marked chain link. Keep the front sprocket at ۳۶ teeth and compare ۱۲ and ۱۸ teeth at the rear. Assume engaged drive, a single gear pair and no skipping. Compare equal crank turns. Show the start mark and count wheel turns. Both sprockets turn in the same sense for an open chain. Meshing external gears in the airplane example turn oppositely.

**Visible result** — «با هر دور رکاب، ۳۶ دندانه از جلوی زنجیر می‌گذره. چرخ‌دندهٔ ۱۲ دندانه‌ای سه دور می‌چرخه و چرخ‌دندهٔ ۱۸ دندانه‌ای دو دور.» Show the same two counts in static labelled stills. Avoid claims about road speed without specifying cadence and wheel size.

**Transfer** — «اگه چرخ‌دندهٔ جلو ۳۰ دندانه و عقبی ۱۵ دندانه داشته باشه، با دو دور رکاب چرخ عقب چند دور می‌چرخه؟» A learner who answers two may have counted only one crank turn. Offer «اول یک دور رکاب رو بشمار، بعد یک دور دیگه ادامه بده.» The answer is four under the same assumptions.

## Adapt the form to the evidence

For a shadow lesson, use a lamp, object, screen and ray diagram with the object movable. Hold the lamp and screen fixed. Mark the old shadow width and ask for the new one. State the point-source approximation. A child should be able to reconstruct the comparison from still pictures.

For history, compare evidence from two periods, label dates and places, and distinguish documented facts from artistic reconstruction. Let learners infer why a design changed. Avoid animated mechanisms, measurements or causal claims unsupported by the sources.

For a map, verify a known coastline, direction, labels, scale and location. Show only documented routes. For an invisible phenomenon, explain what colors, particles, arrows and time compression represent. Use text or shape in addition to color.
