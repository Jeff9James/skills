# doctor.py   checks that this computer has what the film needs
import importlib.util,shutil,subprocess,sys
ok=True
def say(n,good,fix='',must=True):
    global ok
    print(('ok      ' if good else 'MISSING ' if must else 'later   ')+n+('' if good else '   -> '+fix)); ok&=good or not must
say('python 3.10 or newer (%d.%d)'%sys.version_info[:2],sys.version_info>=(3,10),'install a newer Python')
for t in('ffmpeg','ffprobe'): say(t,bool(shutil.which(t)),'Mac: brew install ffmpeg | Windows: winget install ffmpeg | Linux: apt install ffmpeg')
for m,q in(('playwright','playwright'),('PIL','pillow'),('numpy','numpy'),('soundfile','soundfile'),('scipy','scipy')): say(q,bool(importlib.util.find_spec(m)),f'{sys.executable} -m pip install {q}')
say('faster-whisper (finds the time of every word in the real voice)',bool(importlib.util.find_spec('faster_whisper')),f'{sys.executable} -m pip install faster-whisper',False)
say('kokoro-onnx (free voice)',bool(importlib.util.find_spec('kokoro_onnx')),f'{sys.executable} -m pip install kokoro-onnx',False)
if importlib.util.find_spec('playwright'):
    try:
        from page import film,img
        with film(.25) as g: im=img(g,24); r=g.evaluate("(()=>{const x=document.createElement('canvas').getContext('webgl'),e=x&&x.getExtension('WEBGL_debug_renderer_info');return e?x.getParameter(e.UNMASKED_RENDERER_WEBGL):'no graphics card'})()"); bad=[x for x in g.log if x[0]=='E']
        say('the film page draws a frame ('+str(r)[:60]+')',not bad,bad[0] if bad else '')
    except Exception as e: say('the film page draws a frame',False,('run: '+sys.executable+' -m playwright install chromium') if 'install' in str(e) else str(e)[:300])
print('\nready' if ok else '\nfix the MISSING lines first'); sys.exit(not ok)
