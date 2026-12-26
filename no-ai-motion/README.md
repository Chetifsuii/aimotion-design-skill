# no-ai-motion

A skill for AI agents: motion design in Adobe After Effects by script. Start with `SKILL.md`. Every folder is needed. `ARCHITECTURE.md` explains the harness; `references/geometry.md` is the depth/geometry system (engine/depth.jsx, `mo.py depth`, check depth gates, templates/stage-demo).

Test after installing:
```
pip install numpy pillow skia-python uharfbuzz fonttools imageio-ffmpeg svgelements opencv-python-headless
python3 tools/mo.py check templates/ribbon        # ends with CHECK OK
```
Fonts: SIL Open Font License (Google Fonts). Sounds: Creative Commons 0 recordings, music instruments: GeneralUser GS (`tools/sounds/SOURCES.md`). Pictures in the templates: generated for this skill. `tools/vendor/acorn.js`: MIT.
