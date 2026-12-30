# From the script to the pictures

## 1. Plan on paper first
Write `PLAN.md`, a table for the whole film: line | what we see | the joke in the picture | how it changes to the next one | size (wide, middle, close, above, inside).
Check the table before drawing:
- 8 or more pictures a minute, 14 or more in the first minute (a 20 second film: about 6). Break long lines at a word: `sh(4, say(4, 'because'), ...)`.
- never two neighbours with the same size and place;
- nobody just stands and talks;
- in every silence (`|0.9`) something happens;
- the running thing (bill, clerk, pillow) is marked wherever it shows up;
- the first 5 seconds have a big movement, and frame 1 is already a good picture.
Show the user the plan of the first minute.

## 2. Draw in this order
One chapter file at a time, one shot at a time: camera, place, big things, people, hands, small things, light, foreground. Then look at it, then the next shot.
```
python tools/shots.py sheet 0 20 a.jpg 3 3      3 pictures of every shot that starts in the first 20 s. Not more than 20 s at once, or you see too little
python tools/shots.py strip 4.0 6.0 .125 b.jpg 4   judge a movement
python tools/shots.py at 5.2 c.jpg 1             one picture, big
python tools/gaps.py draw                        errors, holes, overlaps
```
**Open every picture yourself and be hard on it.** Things that go wrong, all seen in real use:
| Looks wrong | Do |
|---|---|
| the hero is missing | `act()` after `x:` put them at 0. Spread act first |
| floating person, cup or bed | feet at the floor line, `shadow()`, put the cup on the table's y |
| hand next to the thing | set `L` / `R` to the point where the thing is held, then `refinger` |
| arm grows out of the face or a wall | start point off the page or behind something drawn later |
| the hero stands on the bed | a lower y and draw the blanket after the hero |
| foreground blobs that read as nothing | make them recognizable or delete them |
| ticket sits on a face | other side, or move the camera |
| empty wall above, all action in a strip | zoom in, or give the wall a job |
| two things are the same colour and melt together | change one of them, or a lighter wall |

## 3. Shots that always work
- **The clock**: one place, the camera stays, day and night flicker, things pile up.
- **Through the wall**: one long move from the problem to its cause, the walls cut open like a doll house.
- **The tower**: a sum becomes real things and the camera has to travel to see the end.
- **From above**: the hero small in a big plan, sleep, lost, alone.
- **The other side**: we are inside the fridge, the drawer, the cupboard, and it opens.
- **Two rooms at once**: a wall in the middle, the hero on one side, trouble on the other.
- **Phone or letter**: big hands of the hero at the bottom, the words on the object.
- **The face in the silence**: after a number, 1 second on a face that understands it. Very small moves.
- **Daydream**: the warm perfect version, then a hard cut to how it is.
- **The crowd that does not care**: 8 `folk`, each with their own business, the hero in the middle.
Good changes: a door swings over the lens, a box is put on the camera, zoom into something dark and out of another dark thing, somebody walks past close by, the shape of one thing becomes the next (moon to lamp).

## 4. Long films
Split the script in chapters of about 90 seconds, one file each. Shared props go into `props.js` first. If you give chapters to subagents, each one gets: this folder of references, its own lines, the plan, the list of shared props, the last frame of the chapter before, and the order to touch only its own file. Then look at all the joins yourself.
