# Scenario: Stage demo (the depth/geometry worked example)

**For whom, where, how long:** anyone learning the skill; 1080x1920 vertical; 9.5 s.
**After the film the viewer** thinks / feels / does: feels that the words are *things in a place* — built to be copied as a starting point for promo/opening films.
**One sentence that only this film can say:** the camera never leaves a room until it has flown through its doorway, and it lingers before each word band while the words happen.
**Three possible openings** (chosen first):
1. (chosen) THICK flips in on vermilion, WORDS falls and shakes the set — the mechanism (falling thick type) is the message.
2. A pillar row dolly — pretty, but says nothing.
3. The star first — a subject with no verb.

**World:** vermilion → cobalt → yellow rooms along +z / Anton only / lit matte colour, hard shadows.
**Clock:** 124 BPM drive, drop at 1.9 s; WORDS lands 1.35 s, FLY lands 6.9 s, sign switches on 8.04 s and holds to the end.
**Material:** lit 3D set (`ST`). Every word is an `ST.block`; the star and the sign board are `ST.extrude`; nothing floats.

## Room plan (written before code, distances from ST.fitDist at zoom 1500)

| room | z span | door | subject band (one physical event per word) | lamp | focus |
|---|---|---|---|---|---|
| 0 vermilion | 0–3400 | 1000×2300 at cx 0 | THICK (z 2250) flips; WORDS (z 2100, 1630px wide) falls 1500px, hits 1.35 s. Camera starts z −750: 2850px from the band, WORDS fills ~80% width | spot behind-left, warm | WORDS at 1.2 s |
| 1 cobalt | 3400–6800 | 1100×2300 at cx 0 | DEEP/ROOMS/REAL LIGHT in one band (z 5050–5500): DEEP opens like doors; ROOMS + REAL LIGHT topple toward the lens while the camera lingers at z 3250–3550 (~1900px from the band). Pillars behind at z 6000 | spot behind-left, cool | the band |
| 2 yellow | 6800–10400 | open (last room) | FLY (z 9200) falls at 6.9 s in front of steps (z 8900–10410) topped by a turning extruded star; neon sign on a dark board switches on at 7.9 s, high left | spot behind-left, warm + red point at sign | pull to star at 7.6 s, back to sign |

**Camera route:** one flight (`ST.flight`): linger stops (g 0.3–0.55) at 1.2 / 2.2 / 3.6 / 4.9 / 6.7 / 7.6 / 8.6 s, then the end. Doorway keys are inserted by the flight at z=3400 and z=6800 (x=0, y=62% of door height). Departures cross each word band *above* the words' tops. Camera y never above −750 (floor rule: never above −100). z is monotone through every door.

**Contrast check:** biggest moment at 6.9 s (FLY), quietest at 8.6–9.5 s (sign alone), fastest chain 4.15–4.77 s (two topples), longest hold 8.2–9.5 s.
**Cut test:** pillars survive (second depth behind the band); plinth survives (the print stands *on* something); steps survive (the star stands *on* them); sign board survives (neon needs a dark board on a yellow wall).
