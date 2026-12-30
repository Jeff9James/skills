# script.txt -> world/timing.js.  One beat per line. End a line with |0.9 for 0.9 s of silence after it (default 0.38). '#' lines are chapter notes.
#   timing.py est                      estimated times, no voice needed
#   timing.py voice part1.mp3 [...]    real times: aligns the recording(s) to the script, sets the silences, writes voice/voice.wav
import sys,re,json,os,subprocess,difflib
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.makedirs(D+'/voice',exist_ok=True)
nz=lambda w:re.sub(r'[^a-z0-9]','',w.lower())
L=[]
for z in open(D+'/script.txt',encoding='utf-8'):
    z=z.strip()
    if not z or z[0]=='#': continue
    m=re.match(r'(.*?)\s*\|\s*([\d.]+)$',z); L.append((m.group(1),float(m.group(2))) if m else (z,.38))
words=[(i,nz(w)) for i,(s,_) in enumerate(L) for w in re.split(r'[\s\-]+',s) if nz(w)]
def out(WD,LN,dur,src):
    open(D+'/world/timing.js','w',encoding='utf-8').write('// %s\nconst DUR=%.3f,LN=%s,WD=%s;\n'%(src,dur,json.dumps(LN),json.dumps(WD)))
    n=len(words); print(src,'| words',n,'| lines',len(L),'| %.1f s = %d:%02d'%(dur,dur//60,dur%60),'| %.0f words a minute'%(n/dur*60),'| characters',sum(len(s)+1 for s,_ in L))
if sys.argv[1]=='est':
    t=.1; WD=[]; LN=[]
    for i,(s,g) in enumerate(L):
        a=t
        for w in re.split(r'[\s\-]+',s):
            if not nz(w): continue
            WD.append([nz(w),round(t,3)]); t+=.115+.042*len(nz(w))+(.16 if re.search(r'[,.;:?!]$',w) else 0)
        LN.append([round(a,3),round(t-.1,3)]); t+=g
    out(WD,LN,t+1.0,'ESTIMATE'); sys.exit()
import numpy as np,soundfile as sf
from faster_whisper import WhisperModel
M=WhisperModel('small.en',device='cpu',compute_type='int8',cpu_threads=4); R=48000; ys=[]; W=[]; off=0.
HC=D+'/voice/_heard.json'; HAVE=os.path.exists(HC) and os.path.getmtime(HC)>max(map(os.path.getmtime,sys.argv[2:]))
for p in sys.argv[2:]:
    for r,o in ((16000,'/voice/_16.wav'),(R,'/voice/_48.wav')): subprocess.run(['ffmpeg','-v','error','-y','-i',p,'-ac','1','-ar',str(r),D+o],check=True)
    a=sf.read(D+'/voice/_16.wav',dtype='float32')[0]; y=sf.read(D+'/voice/_48.wav')[0]
    for q in ([] if HAVE else M.transcribe(a,word_timestamps=True,beam_size=5)[0]):
        for x in q.words:
            for k in re.split(r'[\s\-]+',x.word):
                if nz(k): W.append([nz(k),x.start+off,x.end+off])
    ys.append(y); off+=len(y)/R
y=np.concatenate(ys); A=[w for _,w in words]
if HAVE: W=json.load(open(HC))
json.dump(W,open(D+'/voice/_heard.json','w'))
sf.write(D+'/voice/_all.wav',y,R); subprocess.run(['ffmpeg','-v','error','-y','-i',D+'/voice/_all.wav','-ar','16000',D+'/voice/_all16.wav'],check=True); a16=sf.read(D+'/voice/_all16.wav',dtype='float32')[0]
NUM=set('zero oh one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen twenty thirty forty fifty sixty seventy eighty ninety hundred thousand million billion a and point half percent dollar dollars cents pm am second third fourth fifth seventh tons'.split())
for go in range(3):   # where words went missing, listen again to just that stretch
    G=[(j1,j2,i1,i2) for t,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,[w[0] for w in W],autojunk=False).get_opcodes() if t!='equal' and (i2-i1)-(j2-j1)>=2 and not set(A[i1:i2])<=NUM]
    if not G: break
    for j1,j2,i1,i2 in reversed(G):
        p0,p1=max(0,j1-10),min(len(W),j2+10); s0=max(0,W[p0][1]-.25); s1=W[p1-1][2]+.25
        N=[[nz(k),x.start+s0,x.end+s0] for q in M.transcribe(a16[int(s0*16000):int(s1*16000)],word_timestamps=True,beam_size=5,condition_on_previous_text=False)[0] for x in q.words for k in re.split(r'[\s\-]+',x.word) if nz(k)]
        print('LISTENED AGAIN %.1f to %.1f s for:'%(s0,s1),' '.join(A[i1:i2]),'| now',len(N),'words, before',p1-p0); W[p0:p1]=N if len(N)>=p1-p0 else W[p0:p1]
json.dump(W,open(D+'/voice/_heard.json','w')); B=[w[0] for w in W]; T=[None]*len(A)
for tag,i1,i2,j1,j2 in difflib.SequenceMatcher(None,A,B,autojunk=False).get_opcodes():
    if tag=='equal':
        for k in range(i2-i1): T[i1+k]=(W[j1+k][1],W[j1+k][2])
    elif i2>i1:
        a=W[j1][1] if j2>j1 else (W[j1-1][2] if j1 else 0); b=W[j2-1][2] if j2>j1 else (W[j1][1] if j1<len(W) else off); c=np.cumsum([0]+[len(A[k])+2 for k in range(i1,i2)]); c=c/c[-1]
        for k in range(i2-i1): T[i1+k]=(a+(b-a)*c[k],a+(b-a)*c[k+1])
        print('HEARD DIFFERENTLY  script:',' '.join(A[i1:i2]),'| voice:',' '.join(B[j1:j2]),'| at %.1f s'%a)
    else: print('EXTRA IN VOICE:',' '.join(B[j1:j2]),'at %.1f s'%W[j1][1])
h=R//100; e=np.array([np.sqrt((y[i:i+3*h]**2).mean()) for i in range(0,len(y)-3*h,h)]); th=max(.0025,np.percentile(e,95)*.035)
idx=[[k for k,(i,_) in enumerate(words) if i==n] for n in range(len(L))]; cuts=[0.]
ends=[];starts=[]
for n in range(len(L)):
    if n==len(L)-1: ends.append(len(y)/R); break
    a=T[idx[n][-1]]; b=T[idx[n+1][0]]; i0=int(max(0,(a[0]+a[1])/2)*100); i1=int((b[0]+.25)*100); seg=e[i0:i1]
    c=i0+int(np.argmin(seg)) if len(seg) else i1; p=c; q=c
    while p>i0 and e[p-1]<th: p-=1
    while q<i1 and q<len(e)-1 and e[q+1]<th: q+=1
    ends.append(p/100+.06); starts.append(max(p/100+.06,q/100-.03))
starts=[0.]+starts; f=int(.01*R); o=[]; t=0.; LN=[]; WD=[]
for n,(a,b) in enumerate(zip(starts,ends)):
    s=y[int(a*R):int(b*R)].copy(); s[:f]*=np.linspace(0,1,f); s[-f:]*=np.linspace(1,0,f); o.append(s); LN.append([round(t+.03,3),round(t+len(s)/R-.05,3)])
    for k in idx[n]: WD.append([A[k],round(t+min(max(0,T[k][0]-a),b-a)+.03,3)])
    t+=len(s)/R; g=max(0,L[n][1]-.09); o.append(np.zeros(int(g*R))); t+=g
o.append(np.zeros(R)); v=np.concatenate(o); sf.write(D+'/voice/voice.wav',v,R); out(WD,LN,len(v)/R,'REAL VOICE')
