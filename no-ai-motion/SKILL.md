---
name: no-ai-motion
description: Makes motion design videos in Adobe After Effects by script. The result is a ZIP - the user unzips it, runs BUILD.jsx in After Effects, and the whole project is built (layers, keyframes, camera, text animators, effects, sound) ready to render. Use for motion graphics, kinetic typography, animated posters, promos, reels, explainers, title sequences, logo endings, product or event videos. Comes with 6 finished templates and tools for sound, voiceover, 3D objects, icons and cut-outs.
---

# No AI motion

You write one file, `film.jsx`. The tools turn it into an After Effects project made of native, editable parts, and show you the frames before the user opens anything. You are the director: the engine gives correct curves and code, but only you can make it worth watching.

## What makes motion look AI-made (never do this)

1. **Movement without real speed curves.** Every move goes through `.anim`, `.shape`, `MG.keys`, `MG.flow`, `s.world`, `cam.move` or `cam.fly`. They set influence and speed on every key. Never write `setValueAtTime` for movement.
2. **Everything fades in, stops, fades out.** Things must *come from* somewhere and *go* somewhere. After the fast part a layer keeps creeping slowly; a dead stop is only for a deliberate hit.
3. **Slides.** Heading, centred, cut, heading, centred, cut. Each scene needs its own scale, place and camera, and each change is carried by an object, the camera or a colour.
4. **Flat layers that fade.** Text on a plain colour that fades or blurs in looks like it was made with a video command, not in After Effects. Give words a place, a light, a thickness, a weight: they stand, fall, turn, get lit, get covered, get flown through. At least one physical thing happens in every scene. For a promo, opening, launch or anything that must impress, flat is a failure: build the lit set (`references/stage.md` + `references/geometry.md`, start from `templates/hype` or `templates/stage-demo`). The flat rigs (`s.world`, `s.camera`) are only for subjects that are themselves flat — paper, screens, flat-colour type — never as a shortcut around a set.
5. **Extras.** No lines, dots, dashes, frames, corner marks, particles, grids, badges, "01" or emojis that carry no meaning. An element stays only if removing it loses information or movement.
6. **Too much, too small.** One idea per scene, one to six words at a time. On a phone, main text is at least 8% of the short side, never under 3.6%.
7. **Weak shapes.** Do not improvise illustrations from circles and rectangles. Use an icon from a set, a cut-out photo, a rendered 3D object, or type alone.
8. **Weak contrast, grey on grey, five accents.** Two or three colours and one accent. Pure, strong colour.
9. **Camera that stops and starts, or moves for no reason.** One path, curved, never fully at rest until the end. It moves to show the next thing. It arrives before the viewer must read.
10. **Sound added later, or beeps.** Hits, words and cuts share one clock. Use the recorded sounds, never tones.
11. **The first idea.** Write three ways to open the film, choose the one that could not belong to any other subject.

## Setup, once

```
pip install numpy pillow skia-python uharfbuzz fonttools imageio-ffmpeg svgelements opencv-python-headless
```
Node.js is needed for the check (`mo.py` installs a private copy if there is none). Voiceover installs its own packages at first use. After Effects is not needed on your side.

`S` = the folder of this skill.

## Work order

**1. Understand.** Subject, audience, where it is shown (size), length, one feeling, one action at the end. Missing facts (date, name, place, price): ask once, in one message. Never invent them. Default 1080x1920, 12 to 25 s.

**2. Choose the way.** Open the sheets in `S/templates/previews/` and read `references/templates.md`.
- The user picked a template: keep its world, camera grammar, transitions and type. Change words, pictures, colours and length.
- He wants changes: change them, or take a scene from another template. Both use the same engine, so scenes copy over whole.
- Nothing fits: make a new film with the same standard. Read `references/direction.md` first.

**3. Write the scenario before any code.** This is where the film is decided. Copy `references/scenario.md` into `<film>/scenario.md` and fill it: the line of thought, the voice text, one row per scene with *what is said, what is seen, what leads, camera from-to, how it leaves, sound, After Effects tools*. For a stage film the scenario also carries the **room plan** (references/geometry.md): rooms with z spans and doors, the subject band in each, camera stops at fit distances, lamp per room, focus targets. Show it to the user if he asked to be involved; otherwise continue.

**4. Start the film and prepare assets.** Good assets take more time than code. See `references/assets.md`.
```
python3 S/tools/mo.py new myfilm --from hype          # or without --from
python3 S/tools/mo.py font myfilm "Inter Tight:700" "Instrument Serif:400i"
python3 S/tools/voice.py say myfilm "Every word of the script."           # optional; gives the time of every word
python3 S/tools/sound.py music myfilm/assets/sound/music.wav --style drive --bpm 128 --dur 18 --end 16.5
python3 S/tools/sound.py fx myfilm/assets/sound whoosh thud clunk click
python3 S/tools/svg.py add myfilm ticket=lucide:ticket
python3 S/tools/solid3d.py myfilm star --material chrome
python3 S/tools/cutout.py raw.png myfilm/assets/singer.png --check c.png
```
Music and voice come **before** animation: they give the times.

**5. Write `film.jsx`**, scene by scene. For promos, openings, events, launches and anything that must impress, build it as a lit 3D set: read `references/stage.md` and `references/geometry.md`, start from `hype` or `templates/stage-demo`, write the room plan first, and use `ST.room`/`ST.flight` so doors, bands and lamps are computed, not guessed. Flat scenes stay right for app films, paper and pure graphic films. `references/engine.md` has every call, `references/ae-tools.md` tells which After Effects tool gives which look. After each scene:
```
python3 S/tools/mo.py check myfilm --fast
python3 S/tools/mo.py sheet myfilm --t0 2 --t1 5 --n 24
```
Open the sheet and look. For stage films also run `python3 S/tools/mo.py depth myfilm` (layers coloured by distance + camera/focus audit) and look at that. Then correct. Do not write the whole film first.

**6. Look like a director.** `sheet` for the whole film, then narrow sheets (0.5 s, 12 frames) on **every transition**, then `frame <film> <t> --k 1` on the frames where the viewer reads. Ask for each frame: would I stop scrolling? What is the first thing I see? Is the space around the text generous and equal? Is anything cut, touching, empty or unexplained? Fix and look again. Two rounds at least.

**7. Check.** `python3 S/tools/mo.py check myfilm`. ERROR must be fixed. WARN: look at that second and decide. A deliberate exception gets `// ok: part of the message` in `film.jsx`. Stage films also fail the depth gates (references/geometry.md, last section): camera under the floor or no depth of field is an ERROR; a flat set, a parked camera, focus that never moves, shadow lamps with no ambient, flat words in a lit set, or a flight through a wall are WARNs to fix or consciously keep.

**8. Pack.** `python3 S/tools/mo.py pack myfilm` checks, renders `preview.mp4`, writes the ZIP and runs the packed script once more. Give the user the ZIP, and:

> Unzip the folder. In After Effects turn on Preferences > Scripting & Expressions > "Allow Scripts to Write Files and Access Network" (once). File > Scripts > Run Script File > `BUILD.jsx`. Then press Render in the Render Queue.

Say honestly: the script was tested in a strict stand-in for After Effects, not in After Effects itself. `preview.mp4` is a close simulation: light strength, glow, grain and blur can look slightly different. If the message at the end shows notes, ask the user to send them.

## The film must hold these

- **0.0 s is not empty.** First frame already has scale and movement; it is also the thumbnail. The promise is clear by 2 s.
- **Rhythm changes.** Fast, fast, hold. Never the same scene length three times. One moment is much bigger, one much quieter.
- **One leader per scene.** One thing moves first, the rest follows 2 to 6 frames later.
- **Curves.** Arrive with `out`, travel with `io`, leave with `in`, change scene with `whip`, creep with `drift`. Arrivals 0.4 to 0.9 s; exits 0.15 to 0.4 s.
- **Stagger.** Letters 0.02 to 0.035 s, words 0.07 to 0.12 s, objects 0.04 to 0.1 s. With a voice, words come when they are spoken.
- **The ending rests.** Name or action alone, readable for at least 1.5 s, almost still.

## Files

`references/`: `direction.md` how good motion works - `scenario.md` the sheet to fill - `templates.md` the six templates - `engine.md` all calls - `stage.md` lit 3D sets, camera flight, thick type - `geometry.md` framing mathematics, room plans, flight/lamp/focus geometry, depth gates - `ae-tools.md` After Effects tools and script traps - `assets.md` pictures, 3D, icons, fonts, sound, voice.
`engine/`: code that goes into every BUILD.jsx (`mg.jsx` core, `moves.jsx` signature moves, `stage.jsx` lit sets, `depth.jsx` room/flight/box geometry). `tools/`: commands. `templates/`: six complete films, plus `stage-demo`, the worked depth example.
