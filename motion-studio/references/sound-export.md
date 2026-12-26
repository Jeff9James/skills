# Sound and export

Sound is half of the feeling and the last thing anyone plans. Plan it from the hit list: every hit in
`studio.hits` is a sound, and every sound has a frame.

## The four layers

Build in this order. Each one is quieter than you think it should be, except the hits.

1. **Bed** — the room, the air, the sea, the wind. Constant, low, wide. This is what makes the silence
   after it land. Fade it in over the first 0.3 s, never start it at full level.
2. **The thing itself** — the object you are looking at: tyre hiss, rope creak, engine, paper, ice. Tied
   to the picture: pitch rises with speed, level rises with proximity.
3. **Hits** — the impacts from `studio.hits`. Sharp, short, and *on the frame*. These carry the weight.
4. **Music** — last, under everything, or absent. If the film works without it, leave it out.

## Rules that make it sound designed rather than added

- Land a hit within 1-2 frames of the picture. Later than 3 frames and it reads as a mistake.
- Vary repeated sounds: same sample three times in a row is a machine gun. Change pitch by 3-8%, level
  by 1-3 dB, and start time by 1-3 frames.
- Give every hit a tail: the room answers. A dry click in a wet alley is wrong.
- Cut the bed 0.2-0.4 s before a big hit, then bring it back under the tail. That gap is the cheapest
  drama there is.
- Leave 1-2 dB of headroom on the mix bus before loudness normalisation, and check the true peak.

## Making the sound in code

Three routes, in order of how reproducible they are:

**1. numpy, offline, sample-accurate (the default for synthetic sound).** Write a mono float32 array at
48 kHz for the exact film length, sum your layers, write a WAV with the `wave` module. A rumble is
filtered noise; a hit is a short exponential envelope on a filtered noise burst plus a sine thump.

```python
import numpy as np, wave
sr, dur = 48000, 10.0
n = int(sr * dur); t = np.arange(n) / sr
rng = np.random.default_rng(7)
# rumble: brown-ish noise, low-passed twice, slow swell
x = np.cumsum(rng.normal(0, 1, n)); x -= np.convolve(x, np.ones(480)/480, "same")
bed = x / (np.abs(x).max() + 1e-9) * 0.18 * (0.6 + 0.4*np.sin(2*np.pi*t/dur - np.pi/2))
# hit at 6.2 s: noise burst + 55 Hz thump, 180 ms
i = int(6.2*sr); m = int(0.18*sr); e = np.exp(-np.linspace(0, 9, m))
hit = (rng.normal(0, 1, m)*0.5 + np.sin(2*np.pi*55*np.arange(m)/sr)*0.7) * e
mix = bed.copy(); mix[i:i+m] += hit * 0.6
mix = np.tanh(mix * 1.2) * 0.9
with wave.open("sound.wav", "wb") as w:
    w.setnchannels(1); w.setsampwidth(2); w.setframerate(sr)
    w.writeframes((mix * 32767).astype("<i2").tobytes())
```

**2. Tone.js, offline.** `Tone.Offline(cb, duration)` renders with a virtual clock, so the WAV is the same
every run. Schedule every note at an absolute time; never use realtime `Tone.Transport` for a render.

**3. A real recording.** Fastest to sound real, slowest to be reproducible: put the file in the project,
note where it came from and its licence, and cut it to the film length.

## Measure it, because you cannot hear it

```bash
# loudness and true peak, the same numbers a streaming platform will compute
ffmpeg -nostdin -hide_banner -i sound.wav -af loudnorm=I=-14:TP=-1:LRA=11:print_format=json -f null - 2>&1 | tail -20
```

Aim for integrated -14 LUFS, true peak at or below -1 dBTP. Then look at the waveform against the hit
list:

```bash
ffmpeg -nostdin -y -i sound.wav -filter_complex "showwavespic=s=1600x300:colors=white" wave.png
```

You are checking that the picture and the waveform agree: a spike at each hit, a dip before it, a tail
after it. If the waveform is a solid block, the bed is too loud. If there is nothing between the hits,
the film sounds like a slideshow of foley.

Then tell the user, in plain words, that you cannot hear it and they should listen once before the final
render. That is not a disclaimer, it is the only honest thing to say about audio you generated.

## Export

Frames first (`shoot.py --frames`), then mux. The filter chain below is not decoration: it is what makes
the file look the same on a phone as it did in your browser.

```bash
ffmpeg -nostdin -y -framerate 60 -i out/frames/f_%05d.png -i sound.wav \
  -vf "scale=trunc(iw/2)*2:trunc(ih/2)*2:out_color_matrix=bt709:out_range=tv,format=yuv420p" \
  -c:v libx264 -preset slow -crf 16 -profile:v high \
  -colorspace bt709 -color_primaries bt709 -color_trc bt709 -color_range tv \
  -c:a aac -b:a 192k -ar 48000 -t 10 -movflags +faststart film.mp4
```

- `-framerate` and `-t` are your fps and length. Get them wrong and the film plays at the wrong speed.
- `-nostdin` or ffmpeg can hang waiting on stdin when an agent runs it.
- `-crf 16` is visually lossless for most content; `18` if the file must be small.
- Frames already on disk are skipped by `shoot.py`, so a stopped render resumes. If you change the scene,
  delete the frames folder first or you will mux two versions together.
- `-movflags +faststart` puts the index at the front so it plays before it finishes downloading.

## Check the file, not the frames

```bash
ffprobe -v error -show_entries stream=codec_name,width,height,r_frame_rate,nb_frames,sample_rate \
        -show_entries format=duration,size,bit_rate -of default=noprint_wrappers=1 film.mp4
```

Then open the first, middle and last frame **of the MP4**, not of the frames folder:

```bash
ffmpeg -nostdin -y -i film.mp4 -vf "select='eq(n\,0)+eq(n\,300)+eq(n\,599)',tile=3x1" -frames:v 1 check.png
```

This is the only check that catches a colour shift, a one-frame offset, a black first frame caused by the
encoder, or audio that is 200 ms out. Look at the picture.
