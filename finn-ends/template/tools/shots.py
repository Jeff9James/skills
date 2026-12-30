# look at the film without rendering it
#   shots.py list                               all shots with start, end and length
#   shots.py sheet A B out.jpg [cols] [n]       n stills (1 to 4) of every shot that starts between second A and B
#   shots.py at 12.1,12.3,12.5 out.jpg [cols]   exact seconds
#   shots.py strip A B step out.jpg [cols]      one picture every step seconds, to judge movement
import sys
from PIL import Image,ImageDraw
from page import film,img
a=sys.argv[1:]
with film(.5) as g:
    S=g.evaluate('S.map(q=>[q[0],q[1]])')
    if a[0]=='list':
        print(len(S),'shots'); [print(i,round(x,2),round(z,2),round(z-x,2)) for i,(x,z) in enumerate(S)]; sys.exit()
    if a[0]=='at': ts=[float(x) for x in a[1].split(',')]; out=a[2]; c=int(a[3]) if len(a)>3 else 3
    elif a[0]=='strip': A,Z,st=map(float,a[1:4]); ts=[A+i*st for i in range(int((Z-A)/st))]; out=a[4]; c=int(a[5]) if len(a)>5 else 4
    else:
        A,Z=float(a[1]),float(a[2]); out=a[3]; c=int(a[4]) if len(a)>4 else 4; n=int(a[5]) if len(a)>5 else 2
        ts=[x+(z-x)*u for x,z in S if A-.01<=x<Z for u in ({1:[.6],2:[.3,.85],3:[.08,.5,.92],4:[.05,.35,.65,.95]}[n])]
    w=1920//c; h=w*9//16; im=Image.new('RGB',(w*c,h*((len(ts)+c-1)//c))); d=ImageDraw.Draw(im)
    for k,t in enumerate(ts):
        try: s=img(g,t*24).resize((w,h),Image.LANCZOS)
        except Exception as e: print('ERROR AT %.2f '%t+str(e)[:500]); continue
        x,y=(k%c)*w,(k//c)*h; im.paste(s,(x,y)); d.rectangle([x,y,x+58,y+14],fill='black'); d.text((x+3,y+1),'%.2f'%t,fill='white')
    im.save(out,quality=88); print(len(ts),'pictures ->',out)
