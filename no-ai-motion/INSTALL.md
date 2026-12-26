# Install the "no-ai-motion" skill (v3, same architecture as the original + depth/geometry)

For the AI agent reading this: this ZIP/folder holds the complete skill — instructions,
After Effects engine (`engine/mg.jsx`, `moves.jsx`, `stage.jsx`, `depth.jsx`), tools
(`tools/mo.py` harness with the strict AE stand-in, skia preview renderer, quality check
with depth gates, sound/voice/icon/3D/cutout asset tools), six finished templates plus
`templates/stage-demo` (the worked depth example), fonts, recorded sounds and music
instruments. **All folders are needed, not only `SKILL.md`.** `ARCHITECTURE.md` explains
how the harness works and what v3 added.

## 1. Unpack

Unzip the folder you were given. If your platform has a skills folder (for example
`~/.claude/skills/`), move the whole `no-ai-motion/` folder into it.

## 2. Set up once

```bash
pip install -r no-ai-motion/requirements.txt
```

Node.js is used for the check; if it is missing, the tool installs a private copy.
After Effects is not needed on your side.

## 3. Check

```bash
python3 no-ai-motion/tools/mo.py check no-ai-motion/templates/ribbon
python3 no-ai-motion/tools/mo.py check no-ai-motion/templates/stage-demo --fast
```

Both end with `CHECK OK`.

## 4. Use

Read `no-ai-motion/SKILL.md` completely and follow it for every motion design video.
For anything that must impress (promo, opening, launch), the film is a lit 3D set:
read `references/stage.md` + `references/geometry.md` and start from `templates/stage-demo`.
The result for the user is a ZIP with `BUILD.jsx`, which he runs in After Effects.
