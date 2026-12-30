# opens the film page in a headless browser. Used by shots.py, render.py and gaps.py
import base64,functools,http.server,io,os,sys,threading
from contextlib import contextmanager
from PIL import Image
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); B=D+'/world'
class Q(http.server.SimpleHTTPRequestHandler):
    def log_message(s,*a): pass
def args():
    if os.environ.get('CPU'): return ['--disable-gpu']                       # CPU=1 if the graphics card makes trouble
    return {'darwin':['--use-angle=metal','--enable-gpu','--ignore-gpu-blocklist'],'win32':['--use-angle=d3d11','--enable-gpu','--ignore-gpu-blocklist']}.get(sys.platform,['--ignore-gpu-blocklist'])
@contextmanager
def film(ss=1,html=None):
    from playwright.sync_api import sync_playwright
    sv=http.server.ThreadingHTTPServer(('127.0.0.1',0),functools.partial(Q,directory=B)); threading.Thread(target=sv.serve_forever,daemon=True).start(); log=[]
    def say(m):
        if m not in log: log.append(m); print(m[:700],flush=True)
    with sync_playwright() as p:
        b=p.chromium.launch(args=args()); g=b.new_page(); g.log=log
        g.on('console',lambda m:say('C '+m.text)); g.on('pageerror',lambda e:say('E '+str(e)))
        g.goto(f'http://127.0.0.1:{sv.server_port}/{html or os.environ.get("HT","index.html")}?ss={ss}'); g.wait_for_function('window.READY',timeout=20000)
        try: yield g
        finally: b.close(); sv.shutdown()
def jpg(g,f): return base64.b64decode(g.evaluate(f'window.frame({int(f)})').split(',')[1])
def img(g,f): return Image.open(io.BytesIO(jpg(g,f))).convert('RGB')
