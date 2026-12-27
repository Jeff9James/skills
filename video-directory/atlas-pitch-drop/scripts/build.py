"""Bundle this skill's editable scene into one portable offline HTML file."""
import base64,json,re,sys
from pathlib import Path
base=Path(__file__).resolve().parents[1]
a=base/'assets'
def read(n):return (a/n).read_text(encoding='utf-8-sig')
def url(p):
 mime={'.webp':'image/webp','.png':'image/png','.ttf':'font/ttf','.mp3':'audio/mpeg','.jpg':'image/jpeg','.hdr':'application/octet-stream','.gz':'application/octet-stream','.json':'application/json'}[p.suffix.lower()]
 return 'data:'+mime+';base64,'+base64.b64encode(p.read_bytes()).decode('ascii')
def js(n):return read(n).replace('</script',r'<\/script')
def pack(out):
 pics={p.relative_to(a).as_posix():url(p) for p in sorted(a.rglob('*')) if p.suffix in ('.png','.jpg','.webp','.json','.gz','.hdr')}
 data=dict(IMAGES=json.dumps(pics),AUDIO=url(a/'narrated.mp3'),FONT=url(a/'font.ttf'),SCENE=js('scene.js'),ENGINE=js('engine.js'),SECONDS=read('duration.txt').strip())
 html=re.sub(r'@([A-Z]+)@',lambda m:data[m[1]],read('player.html'))
 with out.open('x',encoding='utf8') as f:f.write(html)
 print(out.resolve())
if __name__=='__main__':pack(Path(sys.argv[1] if len(sys.argv)>1 else 'PitchDrop.html'))
