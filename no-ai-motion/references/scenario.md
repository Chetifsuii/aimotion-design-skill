# Scenario: <film>

**For whom, where, how long:**
**After the film the viewer** thinks / feels / does:
**One sentence that only this film can say:**
**Three possible openings** (then mark the chosen one, and why the other two are weaker):
1.
2.
3.

**World:** background and light / 2-3 colours + 1 accent (hex) / typefaces and their job / the material (paper, neon, glass, flat colour) / the recurring object that leads
**Clock:** BPM, beat length, where the music drops, where it stops

**Voice or on-screen text**, numbered words (voice.json gives the time of each):

| # | time | said / read | seen (one picture) | what leads, what follows | camera: from > to, curve | how it leaves (carried by) | sound | AE tools |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.0-1.9 | | | | | | | |

**Stage plan (only for lit 3D films — write it before any code, see geometry.md):**
Rooms along z, one row per room. Fit distances from `ST.fitDist` at the film's zoom/comp size.

| room | z span | door (w×h at cx) | subject band (z, sizes) + the physical event | lamp (from → to) | focus at linger |
|---|---|---|---|---|---|
| 0 | | | | | |

Camera route: stops (t, pos, at, g/focus) — linger before each band, departures *above* the words' tops, monotone in z through every door. Camera y band: −1900…−130, never above −100.

**Contrast check:** biggest moment at __ s, quietest at __ s, fastest cut chain at __ s, longest hold at __ s.
**Cut test:** cross out every scene and element that the film survives without.

---
Example rows (template `hype`, 136 BPM):

| # | time | said | seen | leads / follows | camera | leaves by | sound | AE tools |
|---|---|---|---|---|---|---|---|---|
| 1 | 0.0-1.9 | You can copy our poster. | wall of posters, ours falls in front | poster lands, then tape shoots across | world 1.25 > 1, `out`, then drift and a push | push through the poster | whoosh, swipe | 3D-looking stack, drop shadow, matte, directional blur |
| 2 | 1.9-3.1 | Copy our colors. | neon pills switch on in a row | one pill on each word, its arrow turns after it | slides over the pills, slow creep | whoosh into the list (the wall comes back later as the picture of a post) | pop on words | stroke + blurred copy in Add mode |
| 3 | 3.1-5.2 | Copy our lineup. Go ahead. | tilted playlist in depth | the active line gets white | 3D camera flies along the list | whip | swipe | camera on a null, depth of field, text animator colour |
