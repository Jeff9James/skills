# Notes: where this skill departs from its SKILL.md

SKILL.md is the author's text and is kept byte for byte. This file records the one place where
the code that ships here does not do what that text says, so nobody later "fixes" it by installing
something.

## shoot.py does not use playwright

SKILL.md section 5 says: *"It needs Python with `playwright`, Chrome and ffmpeg."*

The Chrome half is true. The playwright half is not: `scripts/shoot.py` drives Chrome headless
directly, using `--screenshot`, `--dump-dom` and `--virtual-time-budget`, and serves the page over
`http://127.0.0.1` on a free port so ES modules, textures and `fetch()` behave the way they will in
a browser. It needs Python 3, Chrome or Chromium, and Pillow (only for the contact sheet). ffmpeg is
used by the export step, not by shoot.py.

**If playwright is not installed, do not install it to satisfy that sentence.** Run the script as it
is. Installing it means downloading a browser into a machine that already has one, for no gain.

What this costs: no `page.evaluate` from Python. Anything that needs to run inside the page is done
by the page itself, which is why `assets/stage.html` answers `?probe_all=1` by walking its own clock
and writing the probe JSON into the DOM. That is also the stronger test: it proves `probe(t)` is a
pure function of `t`, not something that reads state left behind by `seek`.

## What was authored, and what was only referenced

SKILL.md refers to eight files that were not part of the original paste. All eight exist here:
`references/brief.md`, `references/repos.md`, `references/fake-list.md`, `references/motion.md`,
`references/sound-export.md`, `assets/stage.html`, `scripts/shoot.py`, `scripts/motion.py`.

Where the SKILL is silent, the choice made here is written at the top of the file it lives in:

- `assets/stage.html` has no dependencies at all: a plain WebGL2 cube on a floor. It is a template to
  replace, not a scene to build on. The contract above it is the part that must survive.
- `scripts/shoot.py` writes `stills.json` next to the stills, so a later run knows the camera and the
  duration without opening the page again.
- `scripts/motion.py` measures "a jump" as one frame that breaks from the ten around it, and scales its
  floor to how fast the fastest probe point moves. Steady acceleration (free fall) is not a jump.
- Contact slide is measured horizontally only. A planted object may settle or squash vertically.

## The eighteen briefs

`examples/briefs.md` holds all eighteen worked briefs, verbatim. They are the examples the skill is
judged on, so they sit in the repo even though SKILL.md's own text points only at `references/brief.md`.
