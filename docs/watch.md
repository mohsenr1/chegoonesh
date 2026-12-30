# Mechanical watch • watch.html

Keep the workshop and tree ID watch. Ages 8–12. Search focus ساعت مکانیکی چگونه کار می‌کند؟ ساعت آبی، آفتابی، کوارتز و اتمی. A wound spring supplies energy but cannot count seconds on its own. Follow grandmother’s watch, predict the third stop, then decide what happens with half as many beats and unchanged gearing. Compare a repeatable event, its counter and the display across cultures. Original inline SVG diagrams and reconstructions, no archival likeness claims. Specialist, family and Persian editorial review pending.

## Reading order

Start with رها listening to her grandmother’s watch. Winding explains the source of energy. The spring raises the next question of why the hands do not race. The moving stops show how release works, the two springs explain the rhythm and the stuck comparison tests the causal link. Count eight steps on the same watch before considering a slower watch. The model uses eight steps per second as one example.

Keep the eleven related studies in seven independent, illustrated paths after the challenge. Readers can open them in any order. The pendulum belongs with the history of the clock. Quartz belongs with the battery watch. Do not require either to explain a mechanical second. Preserve existing fragment IDs, including links inside closed paths.

## Evidence and bounds

The [Science Museum catalogue](https://collection.sciencemuseumgroup.org.uk/objects/co454/egyptian-water-clock) identifies the Karnak vessel. The [US Naval Observatory](https://aa.usno.navy.mil/faq/eqtime) distinguishes apparent and mean solar time. The [BIPM resolution](https://www.bipm.org/en/cgpm-2026/resolution-4) describes a proposal for 2030. Recheck its status before changing the cesium definition.

- [Horopedia, Swiss lever, figures 1–8](https://horopedia.org/distribution-mechanism-swiss-lever-escapement/) and [Grand Seiko](https://www.grand-seiko.com/uk-en/special/9f9s9stories/vol6/2). Diagram separates two pallet contacts from balance and impulse. Illustrative symmetric 15-tooth wheel, two beats per pitch, four full oscillations per second. No tooth design or dynamic force claim. Fixed centers and opposite pitch speeds in a separate gear pair.
- [NIST early clocks](https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-early-clocks), [Iranica on clocks](https://www.iranicaonline.org/articles/clocks-pers/), [Mehrajan](https://www.iranicaonline.org/articles/mehrajan-oasis/), [qanat practice](https://ichcourier.unesco-ichcap.org/board.es?act=view&b_list=12&bid=A102&list_no=257&mid=a10100000000), [elephant clock](https://muslimheritage.com/al-jazaris-elephant-clock-sharjah-museum-uae/). Local water shares vary. Bowl diagram shows counted intervals, not a reconstruction of flow.
- [NASA seasons](https://science.nasa.gov/svs/the-four-seasons/), [Montana sundials](https://solar.physics.montana.edu/YPOP/Classroom/Lessons/Sundials/dialprint.html). Geometric horizon, solar centre, approximate latitudes, no refraction. Local apparent noon differs from civil noon.
- [Met watches](https://www.metmuseum.org/essays/seventeenth-century-european-watches), [NIST mechanical chronology](https://www.nist.gov/pml/time-and-frequency-division/popular-links/walk-through-time/walk-through-time-revolution), [H4](https://www.rmg.co.uk/collections/objects/rmgc-object-79142), [Jura](https://ich.unesco.org/en/RL/craftsmanship-of-mechanical-watchmaking-and-art-mechanics-01560).
- [Seiko](https://museum.seiko.co.jp/en/knowledge/Quartz01/), [Hamilton](https://www.hamiltonwatch.com/en-us/iconic-products.html), [motor](https://patentimages.storage.googleapis.com/28/24/ce/3f74d0506500a1/US4912832.pdf), [NIST FAQ](https://www.nist.gov/pml/time-and-frequency-division/timekeeping-and-clocks-faqs), [optical standards](https://www.nist.gov/si-redefinition/second/second-future), [BIPM](https://www.bipm.org/en/redefinition-second). Separate proposed optical standards from current SI.


## Interaction and static evidence

Each manual study has a reset and renders a second state in static HTML. The shared timeline supports pause by tapping the drawing or pressing Space on its range, Home to rewind and step buttons for a locked position. Keep the two timed controls below their illustrations.

| Study | Change and prediction | Regression |
| --- | --- | --- |
| Escapement and stuck comparison | Change the beat phase or block release. The balance swings between releases. | Sample 30 beats, check slight recoil before each impulse, opposite locks and 360 degrees in total. The stones share one pivot. |
| One second | Advance one beat at a time. Compare the hand with its enlarged track. | Four steps reach the midpoint and eight steps reach one second. A static pair shows both ends. |
| Gear and counter | Turn the 20-tooth driver. The 40-tooth wheel turns backwards at half speed. | Eight beats produce six degrees of hand movement. The illustration uses a separate gear pair. |
| Dial and bench | Advance from 3 o’clock or halve the rate at fixed gearing. | At 3:30 the hour hand reaches 105 degrees. At four beats per second the watch gains only 30 seconds in a real minute. |
| Pendulums | Compare 25 cm and 100 cm at a fixed small release angle. | The ideal periods differ by a factor of two. |
| Sun and daylight | Move solar time at fixed latitude, then compare the same date across latitudes. | Shadow points north at apparent noon in Tehran. Check both polar limits and the equator. Sky path is a schematic equinox view. |
| Irrigation | Advance three illustrative 12-minute shares. | The bowl resets and one stone remains per completed share. |
| Quartz and motor | Halve the signal 15 times, then advance one-second command snapshots. | Check 1 Hz and the carry to 10:00:00. The rotor and winding show end states only. |
| Atomic reference | Switch the drive frequency on either side of resonance. | The middle response is strongest. Dot counts and wave spacing are illustrative. |

Run node tests/verify-watch.mjs against the live preview. Review both watch timelines with the skill frame sampler and inspect solar times on a Persian phone layout. Preserve left-to-right digit groups inside right-to-left captions. The pictures and tests verify the prescribed motion and counting relationships. They do not measure forces, watch accuracy or atomic uncertainties.

## Motion audit

- Sampled [side-by-side watch footage on Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Mechanical_and_quartz_watches.webm) at about 7.35 seconds and during 12.23–13.29 seconds. Small successive mechanical advances contrast with the quartz hand holding and jumping. The footage establishes the qualitative difference. Eight beats per second is a chosen teaching example. It is not a measured rate for the watch in the clip.
- Sampled the [balance close-up](https://commons.wikimedia.org/wiki/File:Watch_Balance_Wheel.gif) over a loop of roughly 2.7 seconds. The rim moves around a fixed center. Pallet contact and impulse timing depend on the technical reference above. See Horopedia figures 1–6, especially the small recoil at unlocking. The illustration uses 0.2 degrees of recoil, a 10-degree lever swing and 240 degrees of balance amplitude. The circular arcs, stone profiles, spring shape and timing are schematic. The jammed case shows a settled orientation at one stop.
- Compared 12 timed frames of the main model, six of the comparison, close-ups at unlocking and the locked comparison. Inspected three or more states of every manual experiment. For the floating bowl, a constant wall section gives matching increases in immersion and internal water depth, with the inside surface below the outside surface until the rim floods.
