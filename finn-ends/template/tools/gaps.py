# gaps.py [draw]   every frame of the film must have exactly one shot. With "draw" it also draws 1 frame a second and reports errors and magenta
import sys
from page import film,img
bad=[]
with film(.25) as g:
    S=g.evaluate('S.map(q=>[q[0],q[1]])'); D=g.evaluate('DUR'); N=int(D*24+.999)
    miss=[f for f in range(N) if not any(a<=f/24<z for a,z in S)]; twice=[f for f in range(N) if sum(a<=f/24<z for a,z in S)>1]
    short=[(round(a,2),round(z-a,2)) for a,z in S if z-a<.8]; long=[(round(a,2),round(z-a,2)) for a,z in S if z-a>6]
    if len(sys.argv)>1:
        for f in range(0,N,24):
            try: im=img(g,f).resize((32,18))
            except Exception as e: bad.append('%.2f s %s'%(f/24,str(e)[:200])); continue
            px=im.load()
            if sum(px[x,y][0]>200 and px[x,y][1]<60 and px[x,y][2]>200 for x in range(32) for y in range(18))>40: bad.append('%.2f s magenta'%(f/24))
    bad+=g.log
print(f'{len(S)} shots, {D:.1f} s, {N} frames, {len(S)/D*60:.1f} pictures a minute'); print('frames without a shot:',len(miss),[round(f/24,2) for f in miss[:10]],'| frames with two shots:',len(twice),[round(f/24,2) for f in twice[:10]])
print('under 0.8 s:',short,'| over 6 s:',long); print('problems:',len(set(bad)),*sorted(set(bad))[:20],sep='\n')
sys.exit(1 if miss or twice or bad else 0)
