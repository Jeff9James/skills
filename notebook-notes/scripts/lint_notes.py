#!/usr/bin/env python3
"""Mechanical style lint for Notebook-Markdown notes (checks the parts of
references/style-guide.md section 13 that a script can check).

Usage: python lint_notes.py notes.md        exit 1 if any ERROR, 0 otherwise.
ERROR = breaks a hard rule. WARN = probably drifting from the student's style; fix or justify.
It cannot judge voice or accuracy: still read the draft against the checklist.
"""
import math
import re
import sys

EMOJI = re.compile('[\U0001F300-\U0001FAFF\u2600-\u26FF\u2700-\u27BF\u2B50\u2705\u274C]')
FORMAL = re.compile(
    r"\b(in this (lecture|chapter|section|video|lesson)|in conclusion|to summari[sz]e|in summary|"
    r"it is important to note|it should be noted|let'?s|welcome|as we (saw|discussed)|overall,|"
    r"this section (covers|explains)|key takeaways?)\b", re.I)


def pages(md):
    cur, out, fence = [], [], False
    for n, ln in enumerate(md.splitlines(), 1):
        if ln.startswith('```'):
            fence = not fence
            continue
        if not fence and ln.strip() == '---':
            out.append(cur)
            cur = []
            continue
        cur.append((n, ln, fence))
    out.append(cur)
    return out


def main(path):
    md = open(path, encoding='utf-8').read()
    errs, warns = [], []
    fence = False
    for n, ln in enumerate(md.splitlines(), 1):          # line-level rules (outside fences)
        if ln.startswith('```'):
            fence = not fence
            continue
        if fence or re.match(r'^\s*<!--', ln):
            continue
        if re.match(r'^\s*([-*•]|\d+\))\s+\S', ln) and not re.match(r'^\s*[-*]{3,}$', ln):
            if re.match(r'^\s*[-*•]\s+\S', ln):
                errs.append(f'L{n}: bullet point. Use run-in headings / ①②③ / 1. instead')
        if re.match(r'^#{2,}\s', ln):
            errs.append(f'L{n}: "##" header. Only "# Ch.N Title" allowed; use a run-in __Term:__')
        if '**' in ln:
            errs.append(f'L{n}: **bold**. Emphasis = underline (__x__ / ==x==), CAPS, box, !!')
        if EMOJI.search(ln):
            errs.append(f'L{n}: emoji')
        m = FORMAL.search(ln)
        if m:
            errs.append(f'L{n}: intro/outro/formal register ("{m.group(0)}")')
        if re.search(r'\bbecause\b', ln, re.I) and 'cuz' not in ln.lower():
            warns.append(f'L{n}: "because": student writes "cuz"')
        if re.search(r'\btherefore\b', ln, re.I):
            warns.append(f'L{n}: "therefore": use ∴')
        if re.search(r'\b(however|moreover|furthermore|additionally|thus)\b', ln, re.I):
            warns.append(f'L{n}: formal connective: use BUT / & / ∴ / →')
        if re.search(r'[₀-₉⁰-⁹⁻⁺]', ln):
            warns.append(f'L{n}: Unicode sub/superscript: prefer _{{2}} / ^{{-}} so the handwriting font renders cleanly')
        if re.search(r'"[^"]{2,40}"', ln) and "'" not in ln:
            warns.append(f'L{n}: double quotes: student uses single quotes around named terms')
    blanks = re.findall(r'\n\s*\n\s*\n\s*\n\s*\n', md)
    if blanks:
        warns.append('4+ consecutive blank lines: use at most 3')

    all_pages = pages(md)
    for i, pg in enumerate(all_pages, 1):
        text = [l for _, l, f in pg if not f and not l.startswith('<!--')]
        body = '\n'.join(text)
        words = len(re.findall(r'\w+', re.sub(r'[_=\[\]{}|~]', ' ', body)))
        tag = f'page {i}'
        has_fig = any(f for _, _, f in pg)
        # estimated ruled lines used: text wraps at ~65 chars/line at the default font;
        # each fence line, blank line and table row costs about one line, plus ~2 per figure block
        est = 0
        prev_fence = False
        for _, l, f in pg:
            if l.startswith('<!--'):
                continue
            if f:
                est += 1
                if not prev_fence:
                    est += 2
            elif not l.strip():
                est += 1
            else:
                est += max(1, math.ceil(len(l) / 65))
            prev_fence = f
        if words and words < 200 and not has_fig:
            warns.append(f'{tag}: only {words} words (sparse; real pages = 350-450 incl. formulas unless diagram-heavy)')
        if est < 26 and i < len(all_pages):
            warns.append(f'{tag}: fills only ~{est} of 40 ruled lines before a page break; the student inks 34-38 lines/page. Pull the next concept in, add examples/exceptions, do not break early')
        if words > 650:
            warns.append(f'{tag}: {words} words: will overflow into extra pages, check density/copying')
        if words >= 60:
            if '∴' not in body:
                warns.append(f'{tag}: no ∴ (worked examples should end with a ∴ verdict)')
            if not re.search(r'\bcuz\b', body):
                warns.append(f'{tag}: no "cuz" (the student explains why)')
            if not re.search(r'\bBUT\b', body):
                warns.append(f'{tag}: no BUT-contrast')
            if not re.search(r'\bEx[.)]|\bex[.)]|Exception Ex', body):
                warns.append(f'{tag}: no "Ex." example')
            if not re.search(r'__[^_]+:__', body):
                warns.append(f'{tag}: no run-in underlined heading (__Term:__)')
            if len(re.findall(r'!!', body)) > 2:
                warns.append(f'{tag}: more than two "!!"')

    first = next((l for l in md.splitlines() if l.strip() and not l.startswith('<!--')), '')
    if not first.startswith('# '):
        warns.append('first line is not a "# Ch.N Title" chapter header')

    for e in errs:
        print('ERROR', e)
    for w in warns:
        print('WARN ', w)
    print(f'\n{len(errs)} error(s), {len(warns)} warning(s)')
    sys.exit(1 if errs else 0)


if __name__ == '__main__':
    if len(sys.argv) != 2:
        sys.exit(__doc__)
    main(sys.argv[1])
