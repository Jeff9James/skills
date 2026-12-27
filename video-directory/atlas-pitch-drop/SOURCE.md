# Where this came from

Downloaded free on 27 December 2026 from https://atlasscales.app/pitch-drop, the page behind Atlas's post https://x.com/atlastwts/status/2136768319734575227.

- The page asks for the link to that post and then serves `atlas-pitch-drop.zip`, 5.8 MB, and `film.mp4`. No payment, no account, no email, no comment.
- Everything in this folder is the ZIP's contents, unmodified. The only added file is this note.
- The bundle is the finished film "The Drop He Never Saw" (29.8 s, vertical) as an editable three.js project: `assets/scene.js` (the timeline, camera, rig poses, captions), `assets/engine.js`, `assets/player.html`, the rigged character and room assets, the narration and mix, `references/direction.md` (how to direct a remix, with the shot list timed), `references/render.md` (build and MP4 export), `references/sources.md` (the film's citations and what is dramatised), and `scripts/build.py` plus `scripts/render.mjs`.
- Licences as shipped in `assets/`: HumanForge runtime MIT, MakeHuman and MPFB character assets CC0, three.js and fflate MIT, Montserrat SIL OFL. The skill text itself states no licence. Keep those files with the skill if you move it.
- Run it: `python3 scripts/build.py` inside this folder, then open the built HTML in a WebGL 2 browser. MP4 export needs Node 22, Chrome and FFmpeg, per `references/render.md`.
