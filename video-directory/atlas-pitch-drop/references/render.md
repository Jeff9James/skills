# Build and export

Extract the ZIP and open a terminal inside atlas-pitch-drop. Edit assets/scene.js and run the commands from this folder. Use python3 instead of python where needed.

## Offline player

With Python 3.9 or newer, run `python scripts/build.py`. Open PitchDrop.html in a WebGL 2 browser and press Play. The file embeds the scene and audio. Pass another filename to build.py for a new edit. The script never overwrites a previous file.

For another soundtrack replace assets/narrated.mp3 before building. To make a silent preview without a recording, create a silent track of the correct duration with FFmpeg. Use a new copy of the project. For example, `ffmpeg -f lavfi -i anullsrc=r=48000:cl=stereo -t 29.8 -c:a libmp3lame silent.mp3`. Set assets/duration.txt to the project length in seconds and adjust the scene timing and lines array to match. The sound track drives the preview clock.

## MP4

Use Node.js 22+, Chrome or Chromium and FFmpeg with libx264. Install the renderer dependency in this folder with `npm install --no-save puppeteer-core@24`. If needed, set CHROME_PATH and FFMPEG_PATH to the respective executables.

Build the HTML first. Start with a short test of the tea scene.

```sh
node scripts/render.mjs sample.mp4 540 30 2 16 PitchDrop.html
```

For the complete pitch drop short use `node scripts/render.mjs` for a 720 × 1280 MP4 at 30 fps, or `node scripts/render.mjs final.mp4 1080 60 29.8 0 PitchDrop.html` for a larger export.

Arguments are output, width, fps, duration, start time and HTML filename. The renderer reads the MP3 in assets, so use the same source folder that built the HTML. Choose a new output file for each run. The supplied HTML and compressed assets reproduce the edit at a smaller file size. Encoding can differ from the original master.

If Chrome cannot run here, deliver the offline HTML and source folder with this guide. Don't disable browser protections to force a render.
