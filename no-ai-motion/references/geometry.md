# Geometry & depth: planning a lit set before you code it

`depth.jsx` extends `ST` (see `stage.md` for the set itself). This page is the mathematics the
helpers encode, so flights and rooms are *computed*, not guessed. `tools/mo.py depth <film>`
audits the result; `tools/mo.py check` enforces the hard rules (last section).

## Framing: how far is the camera from a word?

A camera of zoom `Z` in a comp of width `W` sees `W * dist / Z` px across at distance `dist`
from the lens. A subject of width `sw` fills fraction `fw` of the frame from

```
dist = Z * sw / (W * fw)          (same with height: dist = Z * sh / (H * fh); take the larger)
```

`ST.fitDist(sw, sh, zoom, W, H, fw, fh)` does exactly this. Worked numbers (1080 wide, zoom 1500,
so the frame at the subject is `0.72 * dist` px wide):

| subject | width | dist to fill 75% width | reading |
|---|---|---|---|
| WORDS at 620px Anton | 1630px | 3020px | a big word needs the camera ~3000px away — plan the room around it |
| ROOMS at 490px | 1302px | 2410px | |
| FLY at 680px | 824px | 1530px | short words can be approached closer safely |
| floor-to-top of a 620px word | 620px tall | 970px for 75% of frame *height* | width almost always binds first in portrait |

Rules that follow:
- **Room depth is set by the biggest word in it**, not by taste: front space (camera to subject
  band) + band + behind-band depth (pillars, wall) + door transit ≈ 2800–3600px. A 3000px room
  with a 1600px word whose linger stop is 900px away will crop it — that is arithmetic, not style.
- **Measure `.w`** on text (`s.text(...).w`), never estimate from character count.
- During a flight words *will* crop transiently (hype does); at the linger stop where they are
  read, the fit distance must hold. `check` warns "never complete in the frame at rest" otherwise.

## Rooms along z (`ST.room`)

One scene holds the whole film; rooms are slices of one long space: front edge of room *n+1* =
doorway of room *n*. `ST.room(s, {z, depth, w, h, color, door:{dw, dh, dx}, life})` builds floor,
side walls, gate wall (arched door by default), optional ceiling, and returns
`{doorZ, doorX, doorW, doorH, inner}`. Names are `floor`, `wall left`, `wall right`, `doorway` —
the preview and `check` find them by name, so do not rename them.

- Width 3600, height 3200, door 1000–1100 × 2300 is the proven module (hype, stage-demo).
- Always give the room a `life` window (visible from ~0.9s before entry to ~0.15s after exit):
  two rooms on stage at once is right; six is why renders crawl.
- The last room may be `open` (no back gate) — then it needs a back wall of its own
  (`ST.plane` at `z + depth`) or the set ends in black void.

## Subject bands and the flight (`ST.flight`)

Put a room's words in **one band** (a ~600px slice of z). The choreography that works:

1. camera lingers *before* the band at fit distance (`g` 0.3–0.55 in flight stops), letters/words happen there;
2. the event (fall, topple) completes while lingering;
3. departure crosses the band **above the words' tops** (camera y at least ~400px above the tallest top: tops are at `baseline - size`, camera working band is y −130…−1900, so crossing at y ≈ −1300 clears a 620px word whose top is −620 with 680px to spare);
4. z never decreases across a doorway (no flying backwards through a wall).

`ST.flight(cam, stops, rooms)` takes stops `{t, pos, at, roll, focus, blur, g}` and inserts the
doorway keys itself: between two stops that straddle a door, one key sits **at** the door —
x = door centre, y = 62% of door height clamped to −1850…−420, z = doorZ, looking at the next
stop's subject. That is the constraint hand-written flights get wrong (through the wall beside
the door, or over the lintel). Door keys are tagged `.door = 1`: use their times for whooshes.
A flight needs 0.5–0.8s per room crossing; under 0.4s is a jerk.

Letter/word order along z: lines that must be read in sequence stand back-to-front in the room
(first words farther, i.e. higher in the picture; last words nearer). `ST.block` words read
top-to-bottom in screen space, which is back-to-front in z for a camera looking down the room.

## Lamps by geometry (`ST.lampForRoom`)

`ST.lampForRoom(s, room, o)` places the spot from the room's own numbers: from
`[subjectX − 0.36*roomW, −0.74*roomH, roomZ − 0.22*depth]` (behind the camera side, high, to one
side) to the subject point (default `[0, −450, roomZ + 0.6*depth]`). Behind-and-side is not a
preference: a lamp straight above leaves vertical faces dark, a lamp behind the subject rims it
and blacks the front. Target the *band*, not the room centre. Add one ambient lamp for the whole
film (7–16 dark room, ~34 normal, keyed between rooms) or unlit sides go pure black.
One shadow-casting lamp per room; more shadows multiply render time and mush the picture.

## Focus

`ST.camera` keys a FOCUS null with `MG.flow`; the camera's Focus Distance is an expression that
projects the null onto the view axis (`dot(focus−pos, at−pos)/|at−pos|`) — real focus, not a
constant. Default: focus = `at` (the thing you look at is sharp). Pull focus away from `at` only
to move attention to a nearer/farther object while the look stays put (stage-demo pulls to the
star at 7.6s). Blur (aperture) 30–60: enough that near/far separates, not so much that the
subject smears. `check` warns if focus never moves while the camera travels — that means every
stop was left at the default and depth is doing half its job.

## Things with bodies: blocks, extrusions, boxes

- `ST.block` (thick type): 5–10 stacked native text copies, side colour darkened by
  `(i/n)^1.4` toward the back, front face lit, plus a shadow-only caster (`casts: 2`). Depth
  default 12% of font size. A word in a lit set is a block or it is a mistake (check warns).
- `ST.extrude`: the same idea for any shape/rect (star, sign board, card body). Returns
  `{nul, front, parts}` — animate `.nul`.
- `ST.box` / `ST.steps` / `ST.colonnade` / `ST.stand`: six-face boxes on a pivot null, steps up
  a z run, pillar rows, and a print/card standing on a plinth. **Trap:** `s.nul(x, y, o)` is 2D —
  always `nul.pos(x, y, z)` afterwards (ST.block does; depth.jsx does). Forgetting z puts the
  whole object at z=0 behind the camera. Nothing in a set floats: plinth tops meet card bottoms,
  star bottoms meet step tops, block baselines meet the floor (y=0) unless stacked on something.
- Pillars and props never cross the flight corridor: keep |x| of the camera path clear where it
  passes their z (side colonnades, not a row across the door).

## Judging depth: `mo.py depth` and the gates

```
python3 tools/mo.py depth <film>          # sheet: layers outlined, coloured near(red)→far(blue), cam/focus per frame
python3 tools/mo.py sheet <film>          # the frames themselves, lit
```
Look at both: `depth` proves the *geometry* (bands separated in colour, camera height, focus
travel), `sheet` proves the *picture* (light, shadow, readability). A room whose layers are all
one colour on the depth sheet is a flat card, however it is lit.

`check` stage gates (only when the film uses `ST`):
- ERROR camera under the floor (y > −100 while a floor exists) — the lens went through the set.
- ERROR no depth of field on the stage camera.
- WARN camera barely travels (<250px) — a poster, not a flight.
- WARN camera fully stopped >1.8s mid-film (linger or creep; the ending may rest).
- WARN focus never moves while z-travel >800px.
- WARN set layers span <800px in z at every sampled moment — flat set.
- WARN shadow lamps without an ambient lamp — black shadows.
- WARN a text block with <3 side copies — flat words in a lit set.
- WARN camera crosses a doorway's z outside the opening (x beyond the hole, above the lintel,
  or through the floor) — the flight goes through the wall.
A deliberate exception gets `// ok: <reason>` in film.jsx, like every other WARN.

## Spacing: measured, not guessed (flat and spatial alike)

Layout is measured on the baked project, in screen pixels, by `tools/mo.py measure` and enforced by
`check` — never eyeballed from code constants. The rules that `check` holds every film to:

- **Margins.** Resting text keeps its box inside the frame with air: under ~2.2% of the width from a
  side edge is a WARN ("too close to the edge"); under ~0.6% is an ERROR — on screen it touches the
  frame. Aim 3-5% (of the short side) inside every edge, top and bottom included.
- **Words never collide.** Two resting texts whose boxes actually overlap for half a second or more,
  by more than 30% of the smaller, are an ERROR ("words collide"): move one, shrink one, or let one
  leave before the other lands. Short grazes during a pass stay a WARN (text on text).
- **Stacked air.** Two single-line texts resting one above the other with x-overlap and under ~2% of
  the short side between their boxes are a WARN ("cramped spacing"). Side-by-side neighbours are
  measured the same way by `mo.py measure`.
- **Size carries the layout.** A main word is at least 8% of the short side (never under 3.6%); if two
  words must share a moment, shrink each so their boxes plus 2% air fit the frame — compute the width
  first (`fitDist` in depth, or the font metrics in `measure` output), then place.

Workflow: `mo.py measure templates/<film> --n 12` prints every visible text box as % of the frame and
the tightest gaps at sampled moments. Read it before the sheet; fix numbers, not vibes. In 3D sets the
same screen-space rules apply to whatever the camera sees — a word on a poster far down the room is
still measured where it lands on screen, so plan its band with `fitDist` and verify with `measure`.

Camera-film caveat (measured in `check`): in a lit set, projected overlap during a flight is often
staging behind a wall, not a visible pile — the checker cannot see occlusion. So while the camera
moves, sustained overlap is a WARN ("confirm on the sheet"); the ERROR tier applies when the camera
has settled on the words (rest-based), and at full strength in flat films, where projection is
reality. Either way: if the sheet shows a visible pile, it is a fail by director judgement, WARN or
not. `mo.py measure` prints the exact boxes so the judgement is made on numbers.
