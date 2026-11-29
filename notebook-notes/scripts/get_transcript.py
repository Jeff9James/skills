#!/usr/bin/env python3
"""Get a clean transcript for a YouTube lecture.

Usage:
  get_transcript.py URL_OR_ID [--lang en,hi] [--timestamps] [--out transcript.txt]
  get_transcript.py --file captions.vtt|captions.srt [--timestamps] [--out transcript.txt]

Order of attempts for a URL: (1) youtube-transcript-api, (2) yt-dlp auto/manual subtitles.
`--file` parses a subtitle file the user uploaded (works offline, no dependencies).
Output: plain text, one block per ~20 seconds (with [mm:ss] if --timestamps).
Exit code 2 = could not get a transcript (network blocked, captions disabled, private video):
tell the user and ask them to paste the transcript (YouTube: ... > Show transcript) or upload a .vtt/.srt.
Install if missing:  pip install youtube-transcript-api yt-dlp   (needs network)
"""
import argparse
import glob
import html
import pathlib
import re
import subprocess
import sys
import tempfile

NOISE = re.compile(r'\[(?:music|applause|laughter|inaudible|silence)[^\]]*\]|♪+', re.I)


def video_id(s):
    m = re.search(r'(?:v=|youtu\.be/|embed/|shorts/|live/)([A-Za-z0-9_-]{11})', s)
    if m:
        return m.group(1)
    if re.fullmatch(r'[A-Za-z0-9_-]{11}', s):
        return s
    sys.exit('Could not find a YouTube video id in: ' + s)


def via_api(vid, langs):
    from youtube_transcript_api import YouTubeTranscriptApi  # may raise ImportError
    if hasattr(YouTubeTranscriptApi, 'get_transcript'):      # < 1.0
        data = YouTubeTranscriptApi.get_transcript(vid, languages=langs)
        return [(float(d['start']), d['text']) for d in data]
    data = YouTubeTranscriptApi().fetch(vid, languages=langs)  # >= 1.0
    return [(float(s.start), s.text) for s in data]


def ts_to_sec(t):
    t = t.replace(',', '.')
    parts = [float(x) for x in t.split(':')]
    while len(parts) < 3:
        parts.insert(0, 0.0)
    h, m, s = parts[-3:]
    return h * 3600 + m * 60 + s


def parse_subs(text):
    """Parse WebVTT or SRT into [(start_sec, text)]. Auto-captions "roll": each cue repeats the
    previous cue's last line, so keep only lines that were not in the previous cue."""
    cues, cur_t, buf = [], None, []
    for raw in text.replace('\r', '').split('\n') + ['']:
        line = raw.strip()
        if re.match(r'^(\d{1,2}:)?\d{1,2}:\d{2}[.,]\d{3}\s*-->', line):
            cur_t = ts_to_sec(line.split('-->')[0].strip())
            buf = []
        elif not line:
            if cur_t is not None and buf:
                cues.append((cur_t, buf))
            cur_t, buf = None, []
        elif cur_t is not None:
            buf.append(html.unescape(re.sub(r'<[^>]+>', '', line)))
    out, prev = [], []
    for t, lines in cues:
        lines = [re.sub(r'\s+', ' ', NOISE.sub('', l)).strip() for l in lines]
        lines = [l for l in lines if l]
        new = [l for l in lines if l not in prev]
        prev = lines
        if new:
            out.append((t, ' '.join(new)))
    return out


def via_ytdlp(vid, langs):
    tmp = tempfile.mkdtemp()
    cmd = ['yt-dlp', '--skip-download', '--write-subs', '--write-auto-subs',
           '--sub-langs', ','.join(l + '.*' for l in langs), '--sub-format', 'vtt',
           '-o', f'{tmp}/%(id)s', f'https://www.youtube.com/watch?v={vid}']
    subprocess.run(cmd, check=True, capture_output=True, text=True)
    files = sorted(glob.glob(f'{tmp}/{vid}*.vtt'))
    if not files:
        raise RuntimeError('yt-dlp found no subtitles')
    return parse_subs(pathlib.Path(files[0]).read_text(encoding='utf-8', errors='replace'))


def fmt(snips, stamps, window=20):
    blocks, start, cur = [], None, []
    for t, s in snips:
        s = NOISE.sub('', html.unescape(s)).replace('\n', ' ')
        s = re.sub(r'\s+', ' ', s).strip()
        if not s:
            continue
        if start is None:
            start = t
        if t - start >= window and cur:
            blocks.append((start, ' '.join(cur)))
            start, cur = t, []
        cur.append(s)
    if cur:
        blocks.append((start, ' '.join(cur)))
    def stamp(sec):
        sec = int(sec)
        return f'[{sec // 60:02d}:{sec % 60:02d}] ' if stamps else ''
    return '\n'.join(stamp(t) + b for t, b in blocks)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('url', nargs='?')
    ap.add_argument('--file', type=pathlib.Path, help='local .vtt/.srt subtitle file')
    ap.add_argument('--lang', default='en', help='comma-separated language preference, e.g. en,hi')
    ap.add_argument('--timestamps', action='store_true')
    ap.add_argument('--out', type=pathlib.Path)
    a = ap.parse_args()
    langs = [l.strip() for l in a.lang.split(',') if l.strip()]

    snips, errs = None, []
    if a.file:
        snips = parse_subs(a.file.read_text(encoding='utf-8', errors='replace'))
    elif a.url:
        vid = video_id(a.url)
        for name, fn in (('youtube-transcript-api', via_api), ('yt-dlp', via_ytdlp)):
            try:
                snips = fn(vid, langs)
                if snips:
                    break
            except Exception as e:  # noqa: BLE001 - report every failure to the caller
                errs.append(f'{name}: {type(e).__name__}: {str(e)[:200]}')
    else:
        ap.error('give a URL/ID or --file')

    if not snips:
        print('COULD NOT GET TRANSCRIPT\n' + '\n'.join(errs) +
              '\nAsk the user to paste the transcript or upload a .vtt/.srt, or enable network access.',
              file=sys.stderr)
        sys.exit(2)
    text = fmt(snips, a.timestamps)
    if a.out:
        a.out.write_text(text, encoding='utf-8')
        print(f'wrote {a.out} ({len(text.split())} words)')
    else:
        print(text)


if __name__ == '__main__':
    main()
