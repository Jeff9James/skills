#!/usr/bin/env python3
"""Render Notebook-Markdown to a ruled-notebook page look (HTML, optional PDF / PNG).

Usage:
  python render_notebook.py notes.md -o notes.html [--pdf notes.pdf] [--png preview_dir]
                            [--font "Kalam"] [--ink "#1f3a9f"] [--no-web-fonts]

The HTML is self-contained except for an optional Google Fonts handwriting font
(skipped with --no-web-fonts). PDF/PNG export needs `playwright` + Chromium.
Syntax is documented in SKILL.md ("Notebook-Markdown") and demonstrated in
assets/example-notes.md.
"""
import argparse
import html
import math
import pathlib
import re
import sys

LH = 28          # ruled-line height in px (one notebook line)
PAGE_W = 794     # A4 width at 96 dpi
PAGE_LINES = 40  # lines per page, including the top blank strip
PAGE_H = LH * PAGE_LINES  # 1120 px

# --------------------------------------------------------------------------
# inline markup
# --------------------------------------------------------------------------

def inline(s: str) -> str:
    s = re.sub(r'<!--.*?-->', '', s)
    s = html.escape(s, quote=False)
    s = s.replace('&lt;-&gt;', '↔').replace('-&gt;', '→')
    s = re.sub(r'_\{([^}]*)\}', r'<sub>\1</sub>', s)
    s = re.sub(r'\^\{([^}]*)\}', lambda m: '<sup>' + m.group(1).replace('-', '−') + '</sup>', s)
    s = re.sub(r'==(.+?)==', r'<span class="u2">\1</span>', s)
    s = re.sub(r'__(.+?)__', r'<span class="u1">\1</span>', s)
    s = re.sub(r'\[\[(.+?)\]\]', r'<span class="box">\1</span>', s)
    s = re.sub(r'~~(.+?)~~', r'<s>\1</s>', s)
    s = re.sub(r'\{k\|(.+?)\}', r'<span class="ink-k">\1</span>', s)
    s = re.sub(r'\{p\|(.+?)\}', r'<span class="ink-p">\1</span>', s)
    return s


# --------------------------------------------------------------------------
# figure generators
# --------------------------------------------------------------------------

def fig_orbitals(lines):
    """Rows of electron-in-box diagrams.
    Row syntax:  Be* : 1s[↑↓] 2s[↑ ] 2p[↑ ][↑ ][ ] -> excited state
    The text before '[' in a group is the label drawn under that group."""
    rows = []
    for ln in lines:
        if not ln.strip():
            continue
        parts, pos = [], 0
        for m in re.finditer(r'(\S*?)((?:\[[^\]]*\])+)', ln):
            pre = ln[pos:m.start()].strip()
            if pre:
                parts.append(f'<span class="orb-text">{inline(pre)}</span>')
            boxes = ''.join(
                f'<span class="obox">{html.escape(b)}</span>'
                for b in re.findall(r'\[([^\]]*)\]', m.group(2)))
            parts.append(
                f'<span class="ogrp"><span class="oboxes">{boxes}</span>'
                f'<span class="olab">{inline(m.group(1))}</span></span>')
            pos = m.end()
        tail = ln[pos:].strip()
        if tail:
            parts.append(f'<span class="orb-text">{inline(tail)}</span>')
        rows.append(f'<div class="orb-row">{"".join(parts)}</div>')
    return f'<div class="fig">{"".join(rows)}</div>'


def _bohr_svg(shells, nuc):
    n = len(shells)
    radii = [30 + 16 * k for k in range(n)]
    r_out = radii[-1] if radii else 30
    size = 2 * (r_out + 8)
    c = size / 2
    out = [f'<svg class="bohr-svg" width="{size}" height="{size}" viewBox="0 0 {size} {size}">']
    out.append(f'<circle cx="{c}" cy="{c}" r="15" fill="none" stroke="currentColor" stroke-width="1.6"/>')
    out.append(f'<text x="{c}" y="{c + 4}" text-anchor="middle" font-size="12" fill="currentColor">{html.escape(nuc)}</text>')
    for k, (r, e) in enumerate(zip(radii, shells)):
        out.append(f'<circle cx="{c}" cy="{c}" r="{r}" fill="none" stroke="currentColor" stroke-width="1.2"/>')
        for j in range(e):
            a = math.radians(-90 + 360 * j / e + 17 * k)
            out.append(f'<circle cx="{c + r * math.cos(a):.1f}" cy="{c + r * math.sin(a):.1f}" r="2.8" fill="currentColor"/>')
    out.append('</svg>')
    return ''.join(out)


def fig_bohr(lines):
    """One diagram per line:  Mg^{2+} : 2,8 | 12p   (label : shell electrons | nucleus text)"""
    items = []
    for ln in lines:
        if not ln.strip():
            continue
        label, _, rest = ln.partition(':')
        shells_s, _, nuc = rest.partition('|')
        shells = [int(x) for x in re.findall(r'\d+', shells_s)]
        items.append(f'<div class="bohr">{_bohr_svg(shells, nuc.strip() or "+")}'
                     f'<div class="blab">{inline(label.strip())}</div></div>')
    return f'<div class="fig bohr-row">{"".join(items)}</div>'


def fig_mo(lines):
    """Molecular-orbital energy diagram. One energy row per line, top (highest) to bottom,
    three cells separated by '|':  left-AO | MO | right-AO.   Cell = label[box][box]...
    Optional override lines:  link 3: 1,2,4,5   (AO row 3 connects to MO rows 1,2,4,5; 1-based)."""
    ROW_H, TOP, W = 56, 18, 620
    cxs = (130, 310, 490)
    rows, links = [], {}
    for ln in lines:
        if not ln.strip():
            continue
        m = re.match(r'\s*link\s+(\d+)\s*:\s*([\d,\s]+)$', ln)
        if m:
            links[int(m.group(1)) - 1] = [int(x) - 1 for x in re.findall(r'\d+', m.group(2))]
            continue
        cells = [c.strip() for c in ln.split('|')]
        cells += [''] * (3 - len(cells))
        parsed = []
        for c in cells[:3]:
            g = re.match(r'^(.*?)\s*((?:\[[^\]]*\])+)$', c)
            parsed.append((g.group(1), re.findall(r'\[([^\]]*)\]', g.group(2))) if g else None)
        rows.append(parsed)
    n = len(rows)
    H = TOP + n * ROW_H + 8
    BW, BH = 24, 22
    svg = [f'<svg class="mo-svg" width="{W}" height="{H}" viewBox="0 0 {W} {H}">']
    # energy axis
    svg.append(f'<line x1="26" y1="{H - 10}" x2="26" y2="12" stroke="currentColor" stroke-width="1.6"/>')
    svg.append('<polygon points="20,20 26,6 32,20" fill="currentColor"/>')
    svg.append(f'<text transform="translate(12,{H / 2}) rotate(-90)" text-anchor="middle" font-size="13" fill="currentColor">increasing energy</text>')

    def geom(i, col):
        cell = rows[i][col]
        if not cell:
            return None
        label, boxes = cell
        w = BW * len(boxes)
        return dict(x0=cxs[col] - w / 2, x1=cxs[col] + w / 2, y=TOP + i * ROW_H, label=label, boxes=boxes)

    for i in range(n):
        for col in range(3):
            g = geom(i, col)
            if not g:
                continue
            for k, b in enumerate(g['boxes']):
                x = g['x0'] + k * BW
                svg.append(f'<rect x="{x:.1f}" y="{g["y"]}" width="{BW}" height="{BH}" fill="none" stroke="currentColor" stroke-width="1.6"/>')
                b = b.strip()
                if b:
                    svg.append(f'<text x="{x + BW / 2:.1f}" y="{g["y"] + 17}" text-anchor="middle" font-size="16" letter-spacing="-3" fill="currentColor">{html.escape(b)}</text>')
            svg.append(f'<text x="{(g["x0"] + g["x1"]) / 2:.1f}" y="{g["y"] + BH + 14}" text-anchor="middle" font-size="13" fill="currentColor">{html.escape(g["label"])}</text>')

    mo_rows = [i for i in range(n) if rows[i][1]]
    for i in range(n):
        for col in (0, 2):
            a = geom(i, col)
            if not a:
                continue
            if i in links:
                targets = links[i]
            else:
                above = [j for j in mo_rows if j < i]
                below = [j for j in mo_rows if j > i]
                targets = ([max(above)] if above else []) + ([min(below)] if below else [])
            for j in targets:
                t = geom(j, 1)
                if not t:
                    continue
                ax = a['x1'] if col == 0 else a['x0']
                tx = t['x0'] if col == 0 else t['x1']
                svg.append(f'<line x1="{ax:.1f}" y1="{a["y"] + BH / 2}" x2="{tx:.1f}" y2="{t["y"] + BH / 2}" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3"/>')
    svg.append('</svg>')
    return f'<div class="fig">{"".join(svg)}</div>'


def fig_ascii(lines):
    return '<div class="fig"><pre class="ascii">' + html.escape('\n'.join(lines)) + '</pre></div>'


def fig_svg(lines):
    return '<div class="fig svg-raw">' + '\n'.join(lines) + '</div>'


FIGS = {'orbitals': fig_orbitals, 'bohr': fig_bohr, 'mo': fig_mo,
        'ascii': fig_ascii, 'lewis': fig_ascii, 'svg': fig_svg}

# --------------------------------------------------------------------------
# tables
# --------------------------------------------------------------------------

def parse_table(rows):
    def cells(r):
        r = r.strip()
        if r.startswith('|'):
            r = r[1:]
        if r.endswith('|'):
            r = r[:-1]
        return [c.strip() for c in r.split('|')]
    head = cells(rows[0])
    body = [cells(r) for r in rows[2:]]
    out = ['<div class="fig"><table><thead><tr>']
    out += [f'<th>{inline(c)}</th>' for c in head]
    out.append('</tr></thead><tbody>')
    for r in body:
        r += [''] * (len(head) - len(r))
        out.append('<tr>' + ''.join(f'<td>{inline(c)}</td>' for c in r[:len(head)]) + '</tr>')
    out.append('</tbody></table></div>')
    return ''.join(out)


# --------------------------------------------------------------------------
# document
# --------------------------------------------------------------------------

def convert(md: str) -> str:
    lines = md.replace('\r\n', '\n').split('\n')
    blocks, i = [], 0
    while i < len(lines):
        ln = lines[i]
        if ln.startswith('```'):
            kind = ln[3:].strip().lower()
            j, buf = i + 1, []
            while j < len(lines) and not lines[j].startswith('```'):
                buf.append(lines[j])
                j += 1
            blocks.append(FIGS.get(kind, fig_ascii)(buf))
            i = j + 1
            continue
        if re.match(r'^\s*<!--.*-->\s*$', ln):
            i += 1
            continue
        if ln.strip() == '---':
            blocks.append('<div class="pagebreak"></div>')
            i += 1
            continue
        if ln.lstrip().startswith('|') and i + 1 < len(lines) and re.match(r'^\s*\|?\s*:?-{2,}', lines[i + 1]):
            j = i
            while j < len(lines) and lines[j].lstrip().startswith('|'):
                j += 1
            blocks.append(parse_table(lines[i:j]))
            i = j
            continue
        if not ln.strip():
            blocks.append('<div class="line blank"></div>')
            i += 1
            continue
        if ln.startswith('# '):
            blocks.append(f'<div class="line h1">{inline(ln[2:].strip())}</div>')
            i += 1
            continue
        m = re.match(r'^@L<(.*?)>\s*(.*)$', ln)
        if m:
            blocks.append(f'<div class="line"><span class="tag">{inline(m.group(1))}</span>{inline(m.group(2))}</div>')
        else:
            blocks.append(f'<div class="line">{inline(ln.strip())}</div>')
        i += 1
    return '\n'.join(blocks)


CSS = """
:root{--lh:%(LH)spx;--ink:%(ink)s;--paper:#fffefa;--rule:#b8c6df;--marg:#d98b8b;--hand:%(hand)s;
 color-scheme:light}
*{box-sizing:border-box}
html,body{margin:0;background:#d9dbe0}
body{padding:24px 0;font-family:var(--hand);color:var(--ink);font-size:19px}
#book{display:flex;flex-direction:column;align-items:center;gap:24px}
.page{position:relative;width:%(W)spx;height:%(H)spx;overflow:hidden;background-color:var(--paper);
 background-image:linear-gradient(to bottom,transparent calc(var(--lh) - 1px),var(--rule) calc(var(--lh) - 1px));
 background-size:100%% var(--lh);padding:var(--lh) 26px 0 86px;box-shadow:0 2px 10px rgba(0,0,0,.25)}
.page::before{content:"";position:absolute;left:74px;top:0;bottom:0;width:4px;border-left:1px solid var(--marg);border-right:1px solid var(--marg)}
.content{position:relative}
.line{position:relative;min-height:var(--lh);line-height:var(--lh);margin:0;overflow-wrap:anywhere;transform:translateY(3px)}
.line.blank{height:var(--lh)}
.h1{font-size:1.22em;text-decoration:underline;text-decoration-thickness:2px;text-underline-offset:4px}
.tag{position:absolute;left:-80px;top:3px;width:68px;font-size:12px;line-height:13px;text-align:left}
.u1{text-decoration:underline;text-decoration-thickness:1.5px;text-underline-offset:4px}
.u2{text-decoration:underline double;text-decoration-thickness:1.5px;text-underline-offset:4px}
.box{border:1.6px solid currentColor;padding:0 5px;border-radius:2px}
.ink-k{color:#151515}.ink-p{color:#7a7a7a}
sub,sup{line-height:0;font-size:.72em}
s{text-decoration-thickness:1.6px}
.fig{margin:0;color:inherit}
.fig svg{display:block}
.fig table{border-collapse:collapse;width:100%%;margin:0}
.fig th,.fig td{border:1.5px solid currentColor;padding:0 8px;height:var(--lh);line-height:calc(var(--lh) - 2px);font-weight:400;text-align:left}
.orb-row{display:flex;align-items:flex-start;flex-wrap:wrap;gap:6px 18px;min-height:calc(var(--lh)*2);padding-top:2px}
.ogrp{display:inline-flex;flex-direction:column;align-items:center}
.oboxes{display:flex}
.obox{display:inline-block;flex:0 0 27px;width:27px;height:27px;border:1.6px solid currentColor;margin-left:-1.6px;text-align:center;line-height:24px;font-size:16px;letter-spacing:-3px;white-space:pre}
.oboxes .obox:first-child{margin-left:0}
.olab{font-size:13px;line-height:15px;margin-top:1px}
.orb-text{align-self:flex-start;line-height:27px}
.bohr-row{display:flex;flex-wrap:wrap;gap:6px 34px;align-items:flex-start;padding-top:4px}
.bohr{display:flex;flex-direction:column;align-items:center}
.blab{font-size:15px;line-height:20px}
.mo-svg text,.bohr-svg text{font-family:var(--hand)}
.svg-raw svg{color:var(--ink);max-width:100%%;height:auto}
.svg-raw svg text{font-family:var(--hand);fill:currentColor}
pre.ascii{margin:0;font-family:"Courier New",ui-monospace,monospace;font-size:16px;line-height:var(--lh);white-space:pre;color:var(--ink)}
#flow{position:absolute;left:-99999px;top:0;width:%(CW)spx}
@page{size:%(W)spx %(H)spx;margin:0}
@media print{html,body{background:none;padding:0}body{padding:0}#book{display:block;gap:0}
 .page{box-shadow:none;break-after:page;page-break-after:always}}
"""

JS = """
(function(){
 var LH=%(LH)s, CAP=%(CAP)s;
 function go(){
  var flow=document.getElementById('flow'), book=document.getElementById('book');
  var items=Array.prototype.slice.call(flow.children), page=null, content=null, used=0;
  function np(){page=document.createElement('section');page.className='page';
    content=document.createElement('div');content.className='content';page.appendChild(content);book.appendChild(page);used=0;}
  np();
  items.forEach(function(el){
   if(el.classList.contains('pagebreak')){np();return;}
   content.appendChild(el);
   var h=el.getBoundingClientRect().height, n=Math.max(1,Math.ceil((h-2)/LH));
   if(used+n>CAP && used>0){ np(); content.appendChild(el);
      h=el.getBoundingClientRect().height; n=Math.max(1,Math.ceil((h-2)/LH)); }
   el.style.minHeight=(n*LH)+'px'; used+=n;
  });
  flow.parentNode.removeChild(flow);
  document.body.dataset.ready='1';
 }
 var started=false; function start(){ if(started)return; started=true; go(); }
 if(document.fonts&&document.fonts.ready){document.fonts.ready.then(start);setTimeout(start,4000);} else {window.addEventListener('load',start);}
})();
"""


def build_html(body, title, font, ink, web_fonts):
    hand = f'"{font}","Kalam","Caveat","Patrick Hand","Comic Relief","Segoe Print","Bradley Hand","Comic Sans MS",cursive'
    css = CSS % dict(LH=LH, W=PAGE_W, H=PAGE_H, ink=ink, hand=hand, CW=PAGE_W - 86 - 26)
    link = ''
    if web_fonts:
        fam = font.replace(' ', '+')
        link = ('<link rel="preconnect" href="https://fonts.googleapis.com">'
                f'<link href="https://fonts.googleapis.com/css2?family={fam}&family=Kalam:wght@300;400&display=swap" rel="stylesheet">')
    js = JS % dict(LH=LH, CAP=PAGE_LINES - 1)
    return (f'<!doctype html><html lang="en"><head><meta charset="utf-8">'
            f'<meta name="viewport" content="width=device-width,initial-scale=1">'
            f'<title>{html.escape(title)}</title>{link}<style>{css}</style></head>'
            f'<body><div id="book"></div><div id="flow">{body}</div><script>{js}</script></body></html>')


def export(html_path, pdf, png_dir):
    try:
        from playwright.sync_api import sync_playwright
    except ImportError:
        print('playwright not installed: skipping PDF/PNG export (HTML is still usable; '
              'open it in a browser and print to PDF, A4, margins none, background graphics on).', file=sys.stderr)
        return
    with sync_playwright() as p:
        b = p.chromium.launch()
        pg = b.new_page(viewport={'width': PAGE_W + 60, 'height': 1200})
        pg.set_default_timeout(30000)
        pg.goto(html_path.resolve().as_uri(), wait_until='domcontentloaded')
        pg.wait_for_function("document.body.dataset.ready==='1'")
        if pdf:
            pg.pdf(path=str(pdf), prefer_css_page_size=True, print_background=True)
            print('wrote', pdf)
        if png_dir:
            png_dir.mkdir(parents=True, exist_ok=True)
            for k, el in enumerate(pg.query_selector_all('.page'), 1):
                el.screenshot(path=str(png_dir / f'page-{k}.png'))
            print('wrote', len(pg.query_selector_all('.page')), 'page PNG(s) to', png_dir)
        b.close()


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument('src', type=pathlib.Path)
    ap.add_argument('-o', '--out', type=pathlib.Path)
    ap.add_argument('--pdf', type=pathlib.Path)
    ap.add_argument('--png', type=pathlib.Path, help='directory for per-page PNG previews')
    ap.add_argument('--font', default='Kalam', help='handwriting font family (Google Fonts name)')
    ap.add_argument('--ink', default='#1f3a9f', help='main ink colour (default blue ballpoint)')
    ap.add_argument('--no-web-fonts', action='store_true', help='do not load Google Fonts (offline)')
    a = ap.parse_args()
    out = a.out or a.src.with_suffix('.html')
    md = a.src.read_text(encoding='utf-8')
    title = next((l[2:].strip() for l in md.splitlines() if l.startswith('# ')), a.src.stem)
    out.write_text(build_html(convert(md), title, a.font, a.ink, not a.no_web_fonts), encoding='utf-8')
    print('wrote', out)
    if a.pdf or a.png:
        export(out, a.pdf, a.png)


if __name__ == '__main__':
    main()
