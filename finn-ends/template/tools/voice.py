# voice.py  script.txt -> voice/part1.mp3 ...  Three ways to get a voice:
#   1. read it yourself and save it as voice/part1.wav (or .mp3). Then you do not need this file
#   2. voice.py kokoro [--voice am_michael] [--speed 1.0]              free, runs on this computer. Needs kokoro-onnx and its 2 model files in ~/.cache/kokoro
#   3. voice.py elevenlabs --voice VOICE_ID [--model eleven_v4] --yes   paid, best result. Needs ELEVENLABS_API_KEY in the environment. Without --yes it only prints what it would send
# --lines 1-12 records only some lines (a test before you pay for all of it)
import argparse,json,os,re,sys,urllib.request
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(D+'/voice',exist_ok=True)
p=argparse.ArgumentParser(); p.add_argument('how',choices=['kokoro','elevenlabs']); p.add_argument('--voice'); p.add_argument('--model',default='eleven_v4'); p.add_argument('--speed',type=float,default=1.0); p.add_argument('--lines'); p.add_argument('--yes',action='store_true'); p.add_argument('--stability',type=float,default=.5); a=p.parse_args()
L=[re.sub(r'\s*\|\s*[\d.]+$','',z.strip()) for z in open(D+'/script.txt',encoding='utf-8') if z.strip() and z.strip()[0]!='#']
name='part'
if a.lines: x=[int(q) for q in a.lines.split('-')]; L=L[x[0]-1:x[-1]]; name='test'
P=[[]]
for l in L:
    if sum(len(q)+1 for q in P[-1])+len(l)>2800: P.append([])       # parts of under 2,800 characters, cut between lines
    P[-1].append(l)
n=sum(len(l)+1 for l in L); print(len(L),'lines,',n,'characters,',len(P),'part(s)')
if a.how=='elevenlabs':
    if not a.voice: sys.exit('give --voice VOICE_ID (copy it from your ElevenLabs voice page)')
    if not a.yes: sys.exit(f'nothing sent. This would use up to {n} credits. Tell the user the cost, and add --yes when they agree')
    key=os.environ.get('ELEVENLABS_API_KEY') or sys.exit('ELEVENLABS_API_KEY is not set')
    for i,q in enumerate(P,1):
        r=urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{a.voice}?output_format=mp3_44100_128',data=json.dumps({'text':'\n'.join(q),'model_id':a.model,'voice_settings':{'stability':a.stability}}).encode(),headers={'xi-api-key':key,'Content-Type':'application/json'})
        try: b=urllib.request.urlopen(r,timeout=600).read()
        except urllib.error.HTTPError as e: sys.exit(f'ElevenLabs said {e.code}: '+e.read().decode()[:400])
        open(f'{D}/voice/{name}{i}.mp3','wb').write(b); print(f'voice/{name}{i}.mp3',len(b)>>10,'KB')
else:
    import numpy as np,soundfile as sf
    from kokoro_onnx import Kokoro
    C=os.environ.get('KOKORO_DIR',os.path.expanduser('~/.cache/kokoro')); m=[C+'/kokoro-v1.0.onnx',C+'/voices-v1.0.bin']
    if not all(map(os.path.exists,m)): sys.exit('model files missing. Ask the user, then download both into '+C+':\n  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/kokoro-v1.0.onnx (about 310 MB)\n  https://github.com/thewh1teagle/kokoro-onnx/releases/download/model-files-v1.0/voices-v1.0.bin (about 27 MB)')
    k=Kokoro(*m)
    for i,q in enumerate(P,1):
        o=[]
        for l in q: s,r=k.create(l,voice=a.voice or 'am_michael',speed=a.speed,lang='en-us'); o+=[s,np.zeros(int(r*.35),np.float32)]
        sf.write(f'{D}/voice/{name}{i}.wav',np.concatenate(o),r); print(f'voice/{name}{i}.wav %.1f s'%(sum(map(len,o))/r))
