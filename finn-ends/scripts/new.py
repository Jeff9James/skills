# new.py FOLDER [--blank]   makes a new film from the template. --blank: empty script and one card per line instead of the sample film
import os,shutil,subprocess,sys
a=[x for x in sys.argv[1:] if x[:2]!='--']; blank='--blank' in sys.argv
if not a: sys.exit('usage: new.py FOLDER [--blank]')
D=os.path.abspath(os.path.expanduser(a[0])); T=os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))),'template')
if os.path.exists(D) and os.listdir(D): sys.exit(D+' is not empty. Choose another folder')
shutil.copytree(T,D,dirs_exist_ok=True,ignore=shutil.ignore_patterns('out','__pycache__','*.pyc','.DS_Store'))
for d in('sound/sfx','sound/music','voice','out'): os.makedirs(os.path.join(D,d),exist_ok=True)
if blank:
    w=lambda p,s:open(os.path.join(D,p),'w',encoding='utf-8').write(s)
    w('script.txt','# One beat per line. |0.9 at the end = 0.9 s of silence. Lines with # are notes.\n# 1 The start\nWrite the first line of your story here, and make it about the person watching. |0.9\nThen write what happens next, and why that is a problem.\n')
    w('world/ch01.js',"""// CHAPTER 1. Every line shows a card until you draw it. Replace the loop with real shots: sh(1, 2, (t, tt, a, b) => {...}); the sample film shows how
'use strict';
for (let n = 1; n <= LN.length; n++) sh(n, n + 1, (t, tt, a, b) => { X.fillStyle = C.cream; X.fillRect(0, 0, W, H); const w = WD.filter(q => q[1] >= ln(n)[0] - .02 && q[1] < ln(n)[1]).map(q => q[0]); text('LINE ' + n, 960, 150, 70, C.coral); for (let i = 0; i * 6 < w.length; i++) text(w.slice(i * 6, i * 6 + 6).join(' '), 960, 330 + i * 110, 84, C.ink, { font: 'Pen' }); yo(act([[a, { m: 'flat' }, .01], [a + .4, { m: 'smirk', h: .2, by: 6 }, .3]], tt, { x: 960, y: 1090, s: .8 }), tt); });
""")
    w('sound/cues/ch01.py','from cuelib import ln,after,wt,DUR,S,E,at\nSFX=[\n]\n')
subprocess.run([sys.executable,os.path.join(D,'tools','timing.py'),'est'],check=True)
print('film folder:',D,'\nnext: cd into it and run  python tools/doctor.py')
