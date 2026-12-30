# render.py A B out.mp4   frames A to B (24 a second) without sound. SS=.5 renders half size for a quick look
import os,subprocess,sys,time
from page import film,jpg
a,z,o=int(sys.argv[1]),int(sys.argv[2]),sys.argv[3]; t0=time.time()
with film(os.environ.get('SS','1')) as g:
    f=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-r','24','-c:v','mjpeg','-i','-','-c:v','libx264','-crf','14','-preset','fast','-pix_fmt','yuv420p','-r','24',o],stdin=subprocess.PIPE)
    for i in range(a,z): f.stdin.write(jpg(g,i))
    f.stdin.close(); f.wait()
print('done',round(time.time()-t0,1)); sys.exit(f.returncode)
