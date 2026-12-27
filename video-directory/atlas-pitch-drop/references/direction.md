# Directing the shot

The same experiment gets harder to watch each time. At first the viewer waits with the character. After the first miss the viewer knows what will happen when he leaves. Keep that head start short.

## Where to edit in assets/scene.js

- Search for “let lines=” for the caption cue list. Each entry has seconds, words, and an optional 1 for gold. The last cue clears the text. Keep a high contrast outline and avoid eyes and working hands.
- The act function computes facial weights and poses in seconds. The arms function solves elbow position from a wrist target and a pole direction. The local at helper moves a target with the head. Use it for the cheek and the cup. A table contact should stay fixed in world coordinates.
- Use actorCam for shots with the professor. In aim the first two vectors are camera and target, then vertical field of view, aperture, roll and optional focus. Move focus from the old subject to the new subject just as attention shifts. Test the foreground pole across the entire camera path.
- shot controls the clock, date, pitch, lamp and camera fallback. viscous changes the shape of the black drop. Match its lower edge to the surface at contact. This is a visual reconstruction, not a fluid simulation.
- E(a,b) is smooth progress, F(a,b) is linear progress. Both clamp to the interval. Keep cuts in ascending order to prevent motion samples from crossing edits. Use seconds independent of frame rate. The assets/human directory contains the selected outfit and rig only.
- Keep engine.js intact. Edit scene.js or player.html instead. The player expects window.draw(time,capture) and an output canvas named out. The audio clock drives preview playback.

## Timing in this example

0–2.10  Start close on the pitch and cut to a racing clock. Let scale communicate the wait.
2.10–4.71  Shift focus as the hand rises. Let the elbow settle before the cheek rests on the fingers.
4.71–8.70  Follow the funnel down. Return to tired eyes with the drop between camera and face. Change the light as time passes.
8.70–14.48  Use a calendar for the time jump. Plant the hands, lift the torso, then let the eyes glance back as the shoulders turn away. Pull focus back to the hanging drop. Monday pays off the setup.
14.48–18.89  Recoil, then cut to the tea. The fingers follow the handle. The cup rim reaches the mouth before the head tips back. Cut away as he looks elsewhere.
18.89–22.23  His fingers adjust the camera. Shift focus to the lens. Leave the darkness long enough to register the loss of power.
22.23–29.80  Let the drop touch the previous one. Repeat the desk framing with the chair empty. Hold on the glasses and nameplate.

## A fresh experiment

Write a question, a visible test, an expected result, a surprise and the consequence. For example, a copper pipe and a falling magnet need a second, nonmagnetic object for a fair visual comparison. Show both releases from a fixed angle before cutting inside the pipe. Label diagrammatic fields as illustrations. Match scale and timing to the demonstration or disclose time compression.

For a different duration change assets/duration.txt, the final cuts boundary, fade timings, caption list, camera intervals, act intervals and the audio length together. Remove unrelated desk labels, dates and props. Time captions to the final spoken take. Keep factual narration separate from imagined reactions.
