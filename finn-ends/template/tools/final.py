# final.py render [workers]      whole film in 40 s pieces -> out/pieces, finished pieces are kept (delete out/pieces after changing shots)
# final.py join name.mp4         pieces + sound/mix.wav -> finished file, plus a small copy for the phone. Add --silent for a film without sound
# final.py check name.mp4        length, sound, magenta, frozen and black frames, contact sheets in out/check/
import sys,os,subprocess,json,re,glob,numpy as np
from concurrent.futures import ThreadPoolExecutor
D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0,D+'/tools'); import cuelib
P=D+'/out/pieces'; os.makedirs(P,exist_ok=True); N=int(round(cuelib.DUR*24)); S=960; run=lambda c:subprocess.run(c,capture_output=True,text=True)
def info(p):
    r=run(['ffprobe','-v','error','-select_streams','v','-count_packets','-show_entries','stream=nb_read_packets,width,height','-of','csv=p=0',p]).stdout.strip().split(','); return int(r[2]) if len(r)>2 and r[2].isdigit() else 0
if sys.argv[1]=='render':
    def one(a):
        z=min(N,a+S); p=f'{P}/{a:06d}.mp4'
        if os.path.exists(p) and info(p)==z-a: return 'kept '+str(a)
        for k in (1,2):
            r=run([sys.executable,D+'/tools/render.py',str(a),str(z),p]); bad=[l for l in r.stdout.splitlines() if l[:2] in('C ','E ')]
            if info(p)==z-a: return f'{a}: {r.stdout.split()[-1]} s '+' '.join(bad[:3])
        return f'FAILED {a} '+r.stdout[-300:]+r.stderr[-300:]
    with ThreadPoolExecutor(int(sys.argv[2]) if len(sys.argv)>2 else 2) as e:
        for m in e.map(one,range(0,N,S)): print(m,flush=True)
elif sys.argv[1]=='join':
    f=sorted(glob.glob(P+'/*.mp4')); n=sum(map(info,f)); 
    if n!=N: sys.exit(f'the pieces have {n} frames and the film needs {N}. Run: final.py render. If times or shots changed, delete out/pieces first')
    mute='--silent' in sys.argv; snd=['-f','lavfi','-t','%.3f'%(N/24),'-i','anullsrc=r=48000:cl=stereo'] if mute else ['-i',D+'/sound/mix.wav']
    open(P+'/l.txt','w',encoding='utf-8').write(''.join(f"file '{x}'\n" for x in f)); o=D+'/'+sys.argv[2]
    if not mute and not os.path.exists(D+'/sound/mix.wav'): sys.exit('make the sound first: tools/mix.py (or add --silent)')
    r=run(['ffmpeg','-v','error','-y','-f','concat','-safe','0','-i',P+'/l.txt',*snd,'-c:v','libx264','-crf','17','-preset','medium','-pix_fmt','yuv420p','-color_primaries','bt709','-color_trc','bt709','-colorspace','bt709','-c:a','aac','-b:a','256k','-ar','48000','-shortest','-movflags','+faststart',o]); print(r.stderr)
    if r.returncode: sys.exit('join failed')
    s=o[:-4]+'_phone.mp4'; kb=min(1200,int(27*8192/(N/24))-72)
    run(['ffmpeg','-v','error','-y','-i',o,'-vf','scale=854:-2','-c:v','libx264','-b:v',f'{kb}k','-maxrate',f'{kb*2}k','-bufsize',f'{kb*4}k','-preset','medium','-c:a','aac','-b:a','64k','-movflags','+faststart',s]); print(o,os.path.getsize(o)>>20,'MB |',s,os.path.getsize(s)>>20,'MB')
else:
    o=D+'/'+sys.argv[2]; c=D+'/out/check'; os.makedirs(c,exist_ok=True); [os.remove(x) for x in glob.glob(c+'/sheet*.jpg')]
    print(run(['ffprobe','-v','error','-show_entries','stream=codec_name,width,height,r_frame_rate,duration','-of','csv=p=0',o]).stdout,'film should be %.2f s'%(N/24))
    s=run(['ffmpeg','-v','info','-i',o,'-vn','-af','ebur128=framelog=quiet:peak=true,silencedetect=n=-50dB:d=2.5','-f','null','-']).stderr; print('LUFS',re.findall(r'I:\s+(-?[\d.]+)',s)[-1],'peak',re.findall(r'Peak:\s+(-?[\d.]+)',s)[-1],'silences over 2.5 s at',re.findall(r'silence_start: ([\d.]+)',s))
    b=subprocess.run(['ffmpeg','-v','error','-i',o,'-an','-vf','scale=96:54','-pix_fmt','rgb24','-f','rawvideo','-'],capture_output=True).stdout; a=np.frombuffer(b,np.uint8).reshape(-1,54,96,3).astype(np.int16)
    m=((a[...,0]>200)&(a[...,1]<60)&(a[...,2]>200)).mean((1,2)); lum=a.mean((1,2,3)); d=np.abs(np.diff(a,axis=0)).mean((1,2,3)); t=lambda i:'%d:%05.2f'%(i/24//60,i/24%60)
    def runs(x,k):
        r=[]; i=0
        while i<len(x):
            if x[i]:
                j=i
                while j<len(x) and x[j]: j+=1
                if j-i>=k: r.append(f'{t(i)} ({(j-i)/24:.1f} s)')
                i=j
            else: i+=1
        return r
    cut=np.where(d>28)[0]; print('frames',len(a),'| magenta',runs(m>.2,1),'| black',runs(lum<6,6),'| nothing moves for 1.5 s',runs(d<.12,36)); g=np.diff(np.r_[0,cut,len(a)])/24; print('big picture changes',len(cut),'| longest stretch without one %.1f s at %s'%(g.max(),t(np.r_[0,cut][g.argmax()])),'| per minute:',[int(((cut>=k*1440)&(cut<(k+1)*1440)).sum()) for k in range(len(a)//1440+1)])
    run(['ffmpeg','-v','error','-y','-i',o,'-an','-vf',"fps=1/2:start_time=0,scale=384:-2,drawtext=text='%{pts\\:hms}':fontsize=20:x=6:y=6:fontcolor=white:box=1:boxcolor=black@0.6,tile=5x8",c+'/sheet%02d.jpg'])
    if not glob.glob(c+'/sheet*.jpg'): run(['ffmpeg','-v','error','-y','-i',o,'-an','-vf','fps=1/2,scale=384:-2,tile=5x8',c+'/sheet%02d.jpg'])
    print('sheets',len(glob.glob(c+'/sheet*.jpg')),'(each 80 s, 5 across, 2 s apart)')
