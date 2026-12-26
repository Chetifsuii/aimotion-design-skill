# Grunge — scenario

Reference: new09 (valuable826 — extracts of a TV title sequence: black-and-white newspaper texture,
torn black bars wiping across, huge condensed type, one red word, slammed end lockup).
Landscape 1920x1080, 30 fps, 12 s, flat layers + slow world push. One texture (news.jpg, generated:
fake columns/headline bars/halftone), no photography.

Story: PRINTED (bar wipe) -> IN INK (red bar) -> blackout -> HEADLINES / MADE / LOUD stack slams.

## Layout (screen px, frame 1920x1080, short side 1080)
- Ghost outline word PRINT (Anton, outline only, op 45) drifts behind everything.
- Three news panels (image layers, cover crops) drift horizontally at different rates/opacities.
- Bar 1 black 1920x150 at y150 slides in from left carrying PRINTED (Anton 150, parented to bar).
- Bar 2 red 1920x170 at y470 slides in from right carrying IN INK (Anton 160), exits up + fades.
- Credits (SpecialElite 36, bottom-left x120 y1010, align left) swap twice.
- Black overlay fades in 3.8-4.2 (op 88, panels ghost through); stack slams on it:
  HEADLINES (230, y330), MADE (200, red, y575), LOUD (320, y860) — centres spaced so measured
  boxes keep >= 25 px air; verify with `mo.py measure`.
- Red rule (720x14) under LOUD at 7.6 s + world punch; stack rests to 12.

## Sound
Music: drive, E minor, 124 BPM, drop 1.2, end 10.8. SFX: whoosh+slam on bar wipes, rip on the
red bar exit, hit per stacked word, paper under the blackout.
