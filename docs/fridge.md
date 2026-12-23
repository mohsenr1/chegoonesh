# Refrigerator · local redesign · 2026-12-22

fridge.html · fridge · ages 8–12 with family. Search: یخچال چگونه کار می‌کند؟ H1: گرمای هندوانه کجا می‌ره؟ Follow Yalda fruit → cold coil → vapor pump → room. Replace “makes cold” with predicting the sign of net room heat and explaining why. Keep the existing open-door leaf; practice moving the outdoor coil across the room boundary separately. Glossary: مبرد (circulating fluid), تبخیر, میعان, فشار, شیر یک‌طرفه. Graph: wind → mill; diesel ↔ piston; gear → transmission.

Evidence and editorial boundaries (links with the corresponding scenes):
- Danfoss, refrigeration cycle and throttling; ASHRAE Handbook Refrigeration, Refrigerant Compressors, reciprocating section. Illustrative steady cycle, no real refrigerant properties. One ideal slider crank, positive clearance, ideal check valves, polytropic exponent 1.2 and absolute pressure ratio 3 chosen for visibility. No measured timing, leakage, springs or motor dynamics.
- Encyclopaedia Iranica, YAḴČĀL, ARJOMAND and MILL i.: seasonal storage and vertical-axis wind power. Compare with al-Jazari's water-driven pump (1206 treatise) and Taqi al-Din's six-cylinder design (16th century). No inventor priority, religious attribution to anonymous builders or transmission to Perkins inferred. ASME landmark 274, Perkins refrigerator.
- Original project vector cutaways, not documentary portraits. Editable topic files plus shared lesson-art and experiments → inline SVG with Persian labels. No external art.

Storyboard: follow the white sample around four connected pipes, check return and arrow direction; scrub one crank revolution, compare valve states against the same head and fixed shaft, check rod length and clearance; count three plus one at the room boundary, compare open and closed, check net one. Reset each at zero. Switch winter layers → storage → summer under the same dome (illustrative 5 × 10 cm, no prediction of melt time). Static phase cards, paired stills, captions and answers carry the same reasoning. Independent Persian, engineering and historical review pending.

## Thermodynamics · #thermo
Predict the direction of heat transfer at a single contact. Hold cabinet air at 4 °C, change pipe surface from 1 to 4 to 8 °C; verify arrow reversal and zero net exchange at equality. Three static SVG stills, first button resets. Illustrative snapshots, not a cooling rate model. Connect to existing 3 + 1 comparison over a complete cycle. Sources: [MIT heat and work](https://web.mit.edu/16.unified/www/SPRING/thermodynamics/notes/node11.html), [second law](https://web.mit.edu/16.unified/OldFiles/www/FALL/thermodynamics/notes/node37.html), [refrigeration](https://ocw.mit.edu/ans7870/16/16.unified/thermoF03/chapter_5.htm).

## Open door · #openDoor
Apply the MIT cycle balance above to an insulated room after mixing. Compare equal times with power on/off. Assumed 100 W input, 300 W absorbed and 400 W returned, 360 kJ/K effective capacity, no other loads or initial cold contents. Check zero, midpoint, end, off and rewind against the fixed 24 °C baseline. Original inline SVG and static one-hour result.

## Matched rooms and refrigerants
The open refrigerator and air conditioner share the same clock, load, starting temperature and capacity. Only the destination of 400 W changes. Test 25 vs 21 °C after one hour, both 24 off. Ignore wall gain and fan loads. Original SVG diagrams and captions; symbolic UV rays, no measured ozone density. Sources linked on cards: EPA Refrigerant Safety (commercial R-12), NASA ozone history and Antarctic observations (chlorine, 1987 agreement), EPA domestic refrigeration fact sheet (HFC transition, isobutane). Distinguish ozone loss from climate forcing.

## Door experiment

The door setting applies to the whole hour. With the door closed, assume 50% compressor duty and a steady cabinet temperature. The average heat absorbed from the room through the cabinet is 150 W and the condenser releases 200 W. The 50 W difference raises the model room to 24.5 °C. With the door open, continuous operation adds 100 W, reaching 25 °C. These illustrative values exclude initial cooling from stored food and local air currents. The first law accounts for the energy balance. The second explains why moving heat from cold to hot in a cycle requires work in this appliance. See [OpenStax Physics](https://openstax.org/books/physics/pages/12-key-equations).

### Playback review and controlled comparison

The room study treats stored energy in the cabinet as constant. The separate counting activity starts with a warm watermelon, so some heat comes from food instead of the room. Keep those starting conditions explicit. For the equal-power test the closed cabinet admits twice the usual model heat leak (300 W), allowing continuous running at steady cabinet temperature. Open and closed cases then add the same 100 W. This is a hypothetical comparison, not a way to operate a real appliance. The off case omits warming of cold contents. The yellow trace is temperature, arrows indicate heat flow, and the text gives average rates in watts. See [MIT's second law notes](https://web.mit.edu/16.unified/OldFiles/www/FALL/thermodynamics/notes/node37.html) and the [US Department of Energy cooling diagram](https://www.energy.gov/sites/prod/files/2016/11/f34/Energy%20Saver%20101%20Infographic%20Home%20Cooling_0.pdf).

Run `node tests/verify-fridge.mjs` with the preview running. It checks every minute of the energy balance and the equal-power control. Inspect the cycle with normal motion as well as reduced motion. Reduced motion holds one sample per phase and can repeat a frame at higher sampling rates.
