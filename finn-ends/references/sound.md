# Voice, sounds, mix

## Voice
The voice carries the film: one calm, dry, friendly person at 156 to 166 words a minute who never shouts and never sells. Options, best first:
1. **The user reads it.** Quiet room, phone close to the mouth, save as `voice/part1.wav`.
2. **ElevenLabs** with the user's own account and a voice they are allowed to use:
   `python tools/voice.py elevenlabs --voice VOICE_ID` prints the size first and sends nothing. Tell the user what it will use, wait for a yes, then add `--yes`. The key is read from `ELEVENLABS_API_KEY`. Never print it, never write it in a file. Do `--lines 1-6` first and let the user listen.
3. **Kokoro**, free and on this computer: `python tools/voice.py kokoro`. Fine for a draft or a test, flatter than the other two.
Never clone the voice of somebody who did not agree.

Then find the time of every word:
```
python tools/timing.py voice voice/part1.wav          all parts in order, if there are several
```
It cuts the silence between lines to what the script says, writes `voice/voice.wav` and `world/timing.js`, and prints lines it could not hear well. Everything in the film moves to the new times by itself. Listen to the lines it complains about.
Before there is a voice, `python tools/timing.py est` guesses the times so that you can already draw.

## Sounds
Real recordings only. No synthetic beeps for real things: a mug on a table is a mug on a table. The user downloads them, or gives permission for you to, from a library whose licence covers their use. Note the source of each file in `sound/SOURCES.txt`. The skill ships none, because most libraries do not allow passing files on.
Put them in `sound/sfx` and `sound/music` and list them in `sound/cues/ch01.py`, `ch02.py`, ... with times from words:
```python
from cuelib import ln,after,wt,DUR,S,E,at
SFX=[
  (at('monday',1,.1), 'alarm-bell.mp3', -4, {'dur':.9}),   # the word "monday" in line 1, 0.1 s later
  (E(3,.35), 'mug-on-desk.mp3', -6),                       # 0.35 s after the end of line 3
]
```
- 10 to 16 sounds a minute. Only for what we **see** touching, landing, opening. Not for every movement, and no whoosh on every cut.
- Each place gets a quiet room tone at about -20: fridge, street, crowd, rain.
- Three takes of a sound that repeats, so that it does not sound like a machine gun.

## Music
2 to 4 tracks in 10 minutes, light and a bit silly: pizzicato, upright bass, clarinet, soft jazz. In `sound/cues.py`:
`MUSIC=[(S(1), E(12), 'light-jazz.mp3', 0, 0), ...]` = start, end, file, second inside the track, gain.
**Stop the music dead before the bad news**, 0.3 s before the word, and let the silence work. Start the next track when a new plan starts. The last question or the ending gets its own few seconds.

## Mix
`python tools/mix.py` writes `sound/mix.wav`: -16 LUFS, voice on top, music 17 dB under the voice and 5 dB up in long pauses. The last line it prints should say voice over music **15 to 19 dB** and over music and sounds **9 to 12 dB**. If a joke dies, a sound is on top of the word: move it into the gap.
