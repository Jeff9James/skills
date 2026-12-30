# Checks before anything is called finished

Do them all. Say in the report which ones you did and what you could not check.

**After every edit:** `python tools/gaps.py draw` says 0 frames without a shot, 0 with two shots, 0 problems.

**Pictures** (`shots.py sheet`, 3 per shot, opened and looked at, whole film)
- [ ] You can name the joke of every shot without hearing the line.
- [ ] Nobody has the hero's colour. The hero is found in half a second.
- [ ] No floating feet, cut heads, loose hands, arms through walls, text cut off or covered.
- [ ] No sentence of the voice is written on the screen.
- [ ] Numbers in the picture are the numbers in the voice, at the same moment.
- [ ] No two shots in a row with the same place and size.
- [ ] No real logos, no real people, no other channel's character.

**Movement** (`shots.py strip` at the busy places)
- [ ] The camera is always going somewhere and never bumps into an edge.
- [ ] Feet do not slide. Things have weight: they start slow, land, wobble.
- [ ] Something happens in every silence.

**Sound**
- [ ] Listen to the whole mix, or measure it: -16 LUFS, peak under -1.
- [ ] Every sound belongs to something you can see.
- [ ] No strange words, clicks or doubled breaths in the voice.

**The file**
```
python tools/final.py render 2           film in pieces, 2 at a time. Finished pieces are kept
python tools/mix.py
python tools/final.py join film.mp4      also makes film_phone.mp4. No sound yet: add --silent and skip mix.py
python tools/final.py check film.mp4     length, loudness, black, frozen, magenta, contact sheets in out/check
```
After you change a shot, delete the pieces it is in from `out/pieces` (each file name is its first frame, 960 frames = 40 s) or the old picture stays. Changed timing means delete all of them.
- [ ] Look at all contact sheets of the finished file, not only at the previews.
- [ ] Length is right, last word is not cut off, last picture stays about 1 s.
- [ ] Every number was compared once more with `SOURCES.md`.

**What goes with the video:** title (one plain question, under 60 letters), thumbnail (hero big, one object, 0 to 3 words, readable at phone size, drawn with `shots.py at` from a special shot), description (what is real, what is invented, sources), chapters that do not give the answer away.
