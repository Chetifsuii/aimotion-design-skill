# Assets

Prepare everything before you animate. A film with one excellent picture beats one with eight average ones.

## Order of choice
1. The user's own photos, logo, fonts, recordings.
2. Pictures you generate with your image tool, one object or scene per picture, all in one look (light, grain, colour).
3. Free photos you are sure about (Unsplash, Pexels). Note the source.
4. Type and colour alone. That is a strong choice, not a lack.

Say which one you used. Do not present generated people as real people from the user's event.

## Cut-outs
Ask for: `one <object>, whole object visible, centred, studio photo, hard side light, on a flat plain <colour> background, no shadow on the ground, no text`. The background colour must not occur in the object: green for people and metal, white only for dark things. 1500 px or more.
```
python3 S/tools/cutout.py raw.png film/assets/object.png --check c.png [--holes] [--tol 10]
```
Open `c.png` (dark, light and coloured ground). Pale parts gone: lower `--tol`. Halo: raise it. Enclosed areas still filled: `--holes`.
Give every cut-out a job: something points, opens, turns, throws light, or stands on something. Put `shadow` on it when it lies on paper.

## 3D objects
```
python3 S/tools/solid3d.py film star --material chrome --move sway
python3 S/tools/solid3d.py film logo=logo.svg --style block --material gloss --color '#ff3b1f'
python3 S/tools/solid3d.py film letter=text:R --font film/fonts/X.ttf --material gold --move turn
```
Forms: star flower heart pill ring sphere cube drop bolt check play plus, any SVG, any icon name, any letter. Looping transparent sequence; use with `s.image('3d/star_000.png', {seq:true, w:700})`. About 60 pictures at 700 px take 2 to 4 minutes; test with `--frames 6`. One 3D object per film as the hero, large (40-80% of the width). `sway` for logos and letters, `turn` for symmetrical forms.
If the user has a real model, ask for a rendered PNG sequence with alpha.

## Icons and logos
```
python3 S/tools/svg.py add film cart=lucide:shopping-cart play=phosphor-fill:play brand=simple:spotify own=logo.svg
```
Sets: `lucide`, `tabler` (thin), `phosphor`, `phosphor-bold`, `phosphor-fill` (solid). One set per film. Solid icons survive small sizes and motion better.
Never draw a figure, animal, hand or face from basic shapes. Brand logos only when the film is about them.

## Fonts
`mo.py font film "Family:700"` gets Google fonts and prints the PostScript name. A local `.ttf` or `.otf` works too. Two families are enough. Avoid the default look (Poppins, Montserrat, Roboto, Open Sans, Lato). Good starting points: Host Grotesk, Inter Tight, Bricolage Grotesque, Archivo (wide), Anton, Instrument Serif, Bodoni Moda, Outfit, Work Sans, Rubik Mono One; Arabic: IBM Plex Sans Arabic, Alexandria, Readex Pro, Rakkas, Lalezar.
Arabic: check the `sheet` for joined letters and use `by:'word'` reveals only. Letter-by-letter breaks the joins. Tell the user to choose the Middle Eastern text engine once (Preferences > Type) if letters look separated in his After Effects.

## Music and effects
`sound.py music out.wav --style S --bpm N --dur D [--key A --minor] [--drop t] [--end t]`

| style | character | BPM |
|---|---|---|
| bright | warm, plucked, brand story | 110-120 |
| drive | bass and drums, promo | 126-140 |
| doc | piano-like, tension, documentary | 85-95 |
| essay | low pulse, much space | 85-95 |
| air | light, digital, product | 115-125 |
| house | flat four, short identity | 120-126 |

`--drop` = where it becomes full; put it on the biggest picture. `--end` = last hit; the final picture lands there. Beat length = 60 / BPM: put cuts on beats or half beats.
Effects (`sound.py fx dir names`) are real recordings, not tones. Choose by *what is touched*:
- under a finger: `click` `tap` `tick` `button` `key` `type` `pop` (soft mouth pop) `bubble` (soft wood tap, for a message) `snap` `switch`
- paper, camera, pen: `paper` `flip` `rip` `pen` `stamp` `shutter` `glitch` (tape pulled off)
- weight: `drop` (book on a table) `domino` `hit` `thud` `slam` `clunk` (big lamp or lever) `boom`
- air: `swish` `swipe` `whip` `whoosh` `whoosh_long` `down` `riser` `shimmer`
- `chime`: two soft notes on marimba, for "done". Once per film.
Never add electronic beeps, sine blips or alert tones. A bigger object gets a lower sound; a thing that lands gets its sound on the landing frame, not at the start of the fall.
 Six to twelve moments per 10 s, -8 to -16 dB, only where something visible happens. With a voice, music at -13 to -18 dB.
The user's own track: put the WAV in `assets/sound/`, find its BPM, use `f.music`. Remind him about rights.

## Voice
`voice.py say film "text" [--voice af_heart] [--lang en|fr|es|it|pt|ar] [--speed 1.05]` writes the sound and the time of every word. English voices: `af_heart` warm, `am_michael` calm, `bm_george` British narrator, `am_puck` fast and bright. Arabic uses an online voice.
Write for the ear: sentences of 3 to 9 words, about 2.6 words per second, numbers as words. Read the times in `voice.json` before you decide scene lengths.
A real recording is better: `voice.py time film recording.wav` gives its word times. Generated voices sound generated; say so to the user.
