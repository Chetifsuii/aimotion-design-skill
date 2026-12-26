# Architecture analysis: the original no-ai-motion skill, my v2 mistakes, and what v3 changes

Written 2026-12-25 after downloading the Drive folder `1eBuYG1gbrw2d9Cvh84TfPPPnZvpR3jmr`
(`no-ai-motion.zip` 191 files, `example-hype.zip`, previews) and reading every reference,
engine file, harness tool and template. This document is the record the user asked for:
how the skill that worked is built, where my rebuild diverged, and what was added on the
*original* architecture (nothing was replaced).

## 1. The original architecture (what actually made it good)

```
agent writes film.jsx (ExtendScript ES3, seconds, px, voice-word times)
  MG.film / f.scene('One take', ...)     one scene can hold the whole 3D film
        │
mo.py build()  =  engine/mg.jsx + engine/moves.jsx + engine/stage.jsx
                + measured data (MG.ART voice.json, MG.PEAK, MG.FONTW, MG.FONTFILES)
                + film.jsx wrapped in FILM_MAIN()
                + engine/foot.jsx        (font install, folder/AE-version checks,
                                          undo group, render-queue handoff)
        = BUILD.jsx  (the same file runs in the stand-in AND in real After Effects)
        │
tools/sim.js + tools/aemock.js           strict AE stand-in in Node
  - acorn ES3 parse + ExtendScript precedence traps (nested ?:, &&/||, ES6 methods)
  - aemock implements the AE object model the engine uses: match-name-only property
    lookup, setValue-on-keyed-property throws, stale references after addProperty,
    hidden properties (text-selector units), keyframe/ease/spatial-tangent storage
  - bakes the built project to project.json (comps, layers, keys, eases)
        │
tools/render.py (skia)                   draws project.json like AE compositing:
  real perspective (camera matrix), parent chains, world matrices, near-plane clip,
  painter order with wall-splitting, masks/mattes, text animators + on-path text,
  shape trim/morph keys, blend modes, effect subset — and for 3D sets: per-lamp
  lighting (spot cone/feather, colour, intensity keys), material options,
  cast shadows projected from caster layers, depth-of-field blur by focus distance
        │
mo.py sheet/frame/preview                the agent LOOKS at frames after every scene
tools/check.py                           quality gates on the baked project (below)
tools/mo.py pack                         check → preview → ZIP (only used assets/fonts)
                                         → unpacks the ZIP elsewhere and re-runs the
                                           packed BUILD.jsx in the stand-in (must run clean)
```

Why this works where a config-generator cannot: **there is one code path**. The film the
agent previews is, key for key, the film AE builds, because the identical JS executes in
aemock and in AE. The preview is a simulation of *that* project (real fonts via
uharfbuzz/skia shaping, measured per-glyph advances/kerns fed into the mock), not a second
renderer written from a JSON description. Judging choreography from it is honest.

### The engine's depth (mg.jsx / stage.jsx / moves.jsx)

- `MG.keys` converts cubic-bézier curves to AE temporal ease (speed+influence per key, the
  influence derived from the curve: `(1−x2)·100` on arrival, `x1·100` leaving), zeroes spatial
  tangents on straight moves, materialises overshoot as a real key on spatial paths, and —
  the anti-"dead stop" secret — gives *drift* segments the incoming velocity at the joint
  (`joint()`), so a creep inherits the arrival speed instead of stopping and restarting.
- `MG.flow` builds velocity-continuous splines through waypoints (weighted harmonic mean of
  segment velocities, per-key linger `g` 1/0.55/0, spatial tangents = velocity × segment/3):
  curved paths whose speed never drops to zero mid-flight. All camera flight goes through it.
- Flat world: `s.world` null (anchor-point pan/zoom/rotate — the "camera" owns the move).
  3D camera (`s.camera`): rig null at the look-at point, hand null (handheld/shake
  expressions), camera child at −zoom, `push` = true dolly, `fit()` framing math.
- `ST` lit sets: floor y=0 / up negative / z away; rooms as real geometry (scaled-solid
  planes, arched gate shapes); spot/point/parallel/ambient lamps with cone, feather, shadow
  darkness+diffusion, on/off key styles (clunk/flicker/fade), moving lamps; per-layer
  material options; **thick type** = 5–10 stacked native text copies darkening `(i/n)^1.4`
  into the depth + a shadow-only caster copy (`casts: 2`), animatable as one block
  (drop/topple/swing/letters); **per-character 3D** via text animators (`threeDPerChar`,
  Rotation X/Y, Position 3D, Blur — flip/dive/tumble/door, with fallback); two-node camera
  with hand+focus nulls, Focus Distance *expression* projecting the focus null onto the view
  axis, DOF on; `ST.card` objects built from layers at different depths; beams/motes/puffs;
  `ST.finish` bloom/levels/grain pass on adjustment layers.
- `MV` signature moves (ribbon, blocks, digits, leader, cursor, confetti…) are ordinary
  functions over the same engine — scenes copy between templates because the engine is shared.

### Templates, assets, sound — the harness around the engine

- Six templates are **finished films** (`film.jsx` + fonts + recorded sounds + pictures +
  `voice.json` + preview mp4/jpg): the agent copies one (`mo.py new --from hype`), edits
  words/colours/length. Each template is defined by a *world + mechanism + camera habit*
  (`references/templates.md`), not by a parameter file.
- Assets before animation, music/voice before animation: `voice.py` (Kokoro/edge-tts)
  writes word times → `MG.saidWords()` keys the whole film to speech; `sound.py` makes
  music from *recorded* instruments (GeneralUser bank) with bpm/drop/end, and copies real
  CC0 effect recordings (35 wavs) chosen by what is touched; `svg.py` (icon sets → shape
  layers), `solid3d.py` (rendered 3D-object sequences), `cutout.py` (keyed cut-outs with a
  three-ground check image), `mo.py font` (Google Fonts → PostScript names).
- `check.py` gates are *behavioural*, on the baked project at sampled times: linear
  (uneased) keys, constant-speed big moves, unnecessary lines, emoji/"01" numbering,
  >4 font families, unknown engine options (a JS typo is silent), then per-0.1s walks
  through the renderer's own matrices: text size % of short side on screen, rest-state
  completeness, edge margins, reading time vs word count, text-on-text overlap, >22 words;
  then rendered frames every 0.1s: dead frames (nothing moves), empty frames, first-frame
  empty, flash rate, pixel-measured contrast (ring vs glyph percentiles), audio clipping.
  WARNs can be consciously kept with `// ok: …`.
- Work order is enforced by the docs + tools: scenario first (with 3 openings, cut test),
  assets, music/voice times, then scene-by-scene with `check --fast` + `sheet` after each
  scene, narrow sheets on every transition, ≥2 director rounds, full check, pack.

## 2. My v2 mistakes (no-ai-motion-graphic-design, kept only as a negative example)

| # | Original (works) | My v2 (failed) |
|---|---|---|
| 1 | Agent writes `film.jsx` directly against a hand-built JS engine | Python JSON-config → JSX emitter (`build_jsx.py`, 1278 lines). The agent thinks in opcode rows, not scenes; the ceiling of every shot is an `op` enum |
| 2 | One code path: BUILD.jsx runs in aemock (Node) and in AE; skia renderer draws the baked project with real fonts | A separate PIL renderer approximating my ops; preview ≠ AE behaviour (font metrics, animators, masks, lighting all absent). I was judging a different film |
| 3 | Stage = rooms people fly through: floor/walls/gates, per-room lamps, thick stacked type, per-char 3D, focus-null expression, `MG.flow` flights | "stage3D" = flat layers given z-offsets on one layout plane (bg +420 oversized, shapes +180), one spotlight, dolly ±70px. No rooms, no doors, no lamp per room, no thick type, no per-char 3D, no focus pull to a subject |
| 4 | Motion = velocity-continuous curves (`MG.keys` joint velocities, `MG.flow` splines); creep inherits speed | Per-op eased tweens in/out; everything arrives, stops, next scene. The ffmpeg feel the user named |
| 5 | Templates = finished films to copy and edit | Templates = configs cloned from videos I measured; nothing to copy, no `film.jsx` to learn from |
| 6 | Sound = recorded CC0 effects + sampled-instrument music, placed by word/peak times (`MG.PEAK`, `saidWords`) | Procedural synth (first beeps, then "less beepy" synth) + a tonal-dominance metric I invented. No recorded library, no voice clock |
| 7 | Fonts bundled (ttf in template), measured with harfbuzz; PostScript names; foot.jsx installs missing fonts in AE | Font *stack names* only, DejaVu in preview; wide lines clipped in preview that fit in AE (and vice versa) |
| 8 | `check` samples the baked project through renderer matrices and pixels (sizes on screen, overlaps, dead frames, contrast) | Regex gates on JSX text (counts of `P3(`, flash rects, hex lists). Passed slop with green checks — syntactic, not behavioural |
| 9 | Asset tools: cutout check image, solid3d sequences, svg icons, font fetcher | None. Shapes improvised from rects/circles (the exact "weak shapes" sin) |
| 10 | Scenario + room/scale thinking in docs the agent must fill before code; sheets after every scene | Scenario mentioned, but scenes were pre-baked data; I rarely looked at frames and shipped the first render |

Root cause, one line: I rebuilt the *idea* of the skill from the reference videos instead of
studying the skill that already encoded them — its templates are those same six films,
already translated into AE mechanisms by an agent who tested in the harness.

## 3. What v3 adds (same architecture, depth/geometry made structural)

Everything below is *added to* the original files; mg/moves/stage, the six templates, and the
sound/voice/svg/solid3d/cutout tools are byte-identical to the original except where noted.

1. **`engine/depth.jsx`** (loaded after stage.jsx in `mo.py build`): `ST.fitDist/visibleAt/
   distFor` (framing mathematics), `ST.room` (a whole room + returned door geometry),
   `ST.flight` (stops → one `MG.flow` flight with doorway keys inserted at the door centre,
   62% up the opening, tagged `.door` for sound), `ST.lampForRoom` (spot placed from the
   room's dimensions), `ST.box`, `ST.steps`, `ST.colonnade`, `ST.stand` (plinth), `ST.extrude`
   (thick shapes like `ST.block`), `ST.focusAt`.
2. **`tools/mo.py depth`** — geometry audit sheet: frames with every 3D layer outlined and
   coloured by distance from the lens (near red → far blue), camera height/z and focus per
   frame, plus a printed audit (camera y range vs the floor rule, z travel, focus range).
3. **`tools/check.py` stage gates** (active when a film uses `ST`): ERROR camera under the
   floor, ERROR no depth of field; WARN parked camera, focus that never moves, flat set
   (<800px z-span), shadow lamps without ambient, flat words in a lit set (<3 side copies),
   camera crossing a doorway's z outside the opening. Two negative tests (camera at y=−40,
   DOF forced off) fail as designed; hype/stage-demo pass.
4. **`templates/stage-demo`** — a worked depth film (9.5s, 3 computed rooms, bands at fit
   distances, plinth print, side colonnades, steps + swaying extruded star, neon sign ending,
   `ST.flight` with focus pull), with its `scenario.md` room plan. Packed and preview-rendered
   through the harness; the packed BUILD.jsx re-ran clean in the stand-in.
5. **Docs**: new `references/geometry.md` (framing math with worked numbers, room planning,
   subject bands, doorway flight constraint, lamp/focus geometry, gate list); SKILL.md now
   makes the lit set mandatory for promos/openings (flat rigs only for flat subjects) and puts
   the room plan + depth sheet into the work order; `stage.md`/`engine.md`/`scenario.md`/
   `templates.md` updated to match.

## 4. Verification (what was actually run, 2026-12-25)

- `mo.py check templates/ribbon` → CHECK OK (original preserved).
- All six original templates `check --fast` under v3 → CHECK OK (hype: 6 pre-existing WARNs to look at, unchanged).
- `mo.py check templates/stage-demo` (full, with picture/audio gates) → CHECK OK (3 WARNs: WORDS/FLY completeness during flights, brief REAL LIGHT/ROOMS overlap — judged acceptable on sheets, same class as hype's).
- Negative tests: camera y=−40 → `ERROR stage camera under the floor … CHECK FAILED`; DOF forced 0 → `ERROR no depth of field … CHECK FAILED`.
- `mo.py pack templates/stage-demo` → preview rendered (228 frames, 8 sounds), ZIP written, packed BUILD.jsx re-ran clean in the stand-in.
- Three sheet rounds on stage-demo while building it (framing recomputed from measured Anton
  widths; fixes: extrude/box nulls needed explicit `nul.pos(x,y,z)` since `s.nul` is 2D —
  objects sat at z=0 behind the camera; pillars moved out of the flight corridor; FLY moved
  clear of the steps; sign given a dark board).

## 5. Honest limits (unchanged from the original, restated)

- The harness is a strict stand-in, not After Effects (the original skill says exactly this
  to the user). The skia renderer's lighting runs on a coarse grid, its shadows are projected
  silhouettes, DOF is a blur approximation, and some effects (zoomblur, sweep, bevel, lens,
  tile, move, fractal) are AE-only — `check` names them as blind spots. Judge geometry and
  choreography in preview; light strength/glow/grain will differ slightly in AE.
- Stage films render slowly (hype's own docs: ~an hour for a full-quality 18s set preview).
  `sheet`/`depth` at low scale are the working tools; full preview once, at the end.
- Foot.jsx installs bundled fonts when AE's scripting preference allows; otherwise the user
  installs from `fonts/` (README in every packed film says so).
