# mix.py [out.wav]   voice + sound/cues.py (SFX, MUSIC) -> -16 LUFS. Without voice/voice.wav it mixes sounds and music only (for checking).
import sys,os,subprocess,importlib.util,json,re,numpy as np,soundfile as sf
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,D+'/tools'); R=48000
import cuelib; q=importlib.util.spec_from_file_location('cues',D+'/sound/cues.py'); cues=importlib.util.module_from_spec(q); q.loader.exec_module(cues)
N=int((cuelib.DUR)*R); C={}
def load(p):
    if p not in C:
        b=subprocess.run(['ffmpeg','-v','error','-i',p,'-ac','2','-ar',str(R),'-f','f32le','-'],capture_output=True).stdout; C[p]=np.frombuffer(b,np.float32).reshape(-1,2).astype(np.float64)
    return C[p]
def lufs(y):
    p=D+'/sound/_m.wav'; sf.write(p,y,R); s=subprocess.run(['ffmpeg','-v','info','-i',p,'-af','ebur128=framelog=quiet:peak=true','-f','null','-'],capture_output=True,text=True).stderr; os.remove(p)
    return float(re.findall(r'I:\s+(-?[\d.]+|-inf|nan)',s)[-1].replace('nan','-70').replace('-inf','-70')),float((re.findall(r'Peak:\s+(-?[\d.]+)',s) or ['-99'])[-1])
db=lambda g:10**(g/20); have=os.path.exists(D+'/voice/voice.wav'); voice=np.zeros((N,2))
if have:
    v=sf.read(D+'/voice/voice.wav')[0][:N]; voice[:len(v)]=v[:,None]; voice*=db(-17-lufs(voice)[0]); voice=np.tanh(voice*1.05/.8)*.8
# music sits 17 dB under the voice while he talks and comes up 5 dB in pauses longer than 0.9 s
g=np.zeros(N//480+1)
sp=cuelib.LN; ps=[(sp[i][1],sp[i+1][0]) for i in range(len(sp)-1)]+[(sp[-1][1],cuelib.DUR)]
for a,b in ps:
    if b-a>.9: g[int((a+.1)*100):int((b-.15)*100)]=5
k=np.hanning(45); k/=k.sum(); g=np.convolve(g,k,'same'); g=np.interp(np.arange(N)/480,np.arange(len(g)),g); bed=np.zeros((N,2)); LV={}
def find(f,*ds):
    for d in ds:
        if os.path.exists(d+'/'+f): return d+'/'+f
    sys.exit('MISSING SOUND '+f)
for a,b,f,o,gn in cues.MUSIC:
    p=find(f,D+'/sound/music'); y=load(p)
    if f not in LV: LV[f]=lufs(y)[0]
    n=int((min(b,cuelib.DUR)-a)*R); out=np.zeros((n,2)); i=0; s=int(o*R); X=int(1.5*R)
    while i<n:
        m=min(n-i,len(y)-s); z=y[s:s+m].copy()
        if i: j=min(X,m); z[:j]*=np.linspace(0,1,j)[:,None]
        if i+m<n: z[-X:]*=np.linspace(1,0,X)[:,None]
        out[i:i+m]+=z; i+=m if i+m>=n else m-X; s=0
    fi=min(int(.35*R),n//3); fo=min(int(.5*R),n//3); out[:fi]*=np.linspace(0,1,fi)[:,None]; out[-fo:]*=np.linspace(1,0,fo)[:,None]
    i=int(a*R); m=min(n,N-i); bed[i:i+m]+=out[:m]*db(-31-LV[f]+gn)
bed*=db(g)[:,None]; fx=np.zeros((N,2)); late=0
for t,f,gn,*o in cues.SFX:
    o=o[0] if o else {}; y=load(find(f,D+'/sound/sfx')); y=y[int(o.get('src',0)*R):]
    if 'dur' in o: y=y[:int(o['dur']*R)]
    y=y.copy(); e=np.abs(y).max() or 1; on=int(np.argmax(np.abs(y).max(1)>e*.12)); y=y[max(0,on-int(.012*R)):] if o.get('snap',1) else y  # starts where the sound starts
    j=min(int(.004*R),len(y)); y[:j]*=np.linspace(0,1,j)[:,None]; j=min(int(o.get('fo',.12)*R),len(y)); y[-j:]*=np.linspace(1,0,j)[:,None]; i=int(t*R)
    if i<0 or i>=N: late+=1; print('SOUND OUTSIDE THE FILM',f,round(t,2)); continue
    m=min(len(y),N-i); fx[i:i+m]+=y[:m]*db(-15+gn)/e
mix=voice+bed+fx; I,P=lufs(mix)
if I<=-70: sys.exit('nothing to hear yet: no voice, no music, no sounds')
mix*=db(-16-I); lim=db(-1.6); pk=np.abs(mix).max(1); w=int(.004*R)
need=np.minimum(1,lim/np.maximum(pk,1e-9))
from scipy.ndimage import minimum_filter1d,uniform_filter1d
mix*=uniform_filter1d(minimum_filter1d(need,2*w),w)[:,None]; OUT=sys.argv[1] if len(sys.argv)>1 else D+'/sound/mix.wav'; sf.write(OUT,mix,R,subtype='PCM_16'); I,P=lufs(mix)
sm=np.zeros(N,bool)
for a,b in sp: sm[int(a*R):int(b*R)]=1
r=lambda y:20*np.log10(np.sqrt((y[sm]**2).mean())+1e-9)
print(f'{OUT}: {N/R:.1f} s, {I:.1f} LUFS, peak {P:.1f}, sounds {len(cues.SFX)}, music parts {len(cues.MUSIC)}'+(f', voice over music {r(voice)-r(bed):.1f} dB, over music and sounds {r(voice)-r(bed+fx):.1f} dB' if have else ', NO VOICE YET'))
