# word times for sound cues, same names as in the pictures: ln(n) = (start, end) of script line n; after(word, t); wt(word, n)
import re,json,os
_D=os.path.dirname(os.path.dirname(os.path.abspath(__file__))); _s=open(_D+'/world/timing.js',encoding='utf-8').read()
DUR=float(re.search(r'DUR=([\d.]+)',_s).group(1)); LN=json.loads(re.search(r'LN=(\[\[.*?\]\]),WD',_s).group(1)); WD=json.loads(re.search(r'WD=(\[\[.*?\]\]);',_s).group(1))
def ln(i): return tuple(LN[i-1])
def after(w,t):
    for x in WD:
        if x[0]==w and x[1]>=t-.02: return x[1]
    print('NO WORD AFTER',w,t); return t
def wt(w,n=0):
    a=[x[1] for x in WD if x[0]==w]
    if n>=len(a): print('NO WORD',w,n); return 0.
    return a[n]
# short names for cue lists: S(line, d) = start of a line, E(line, d) = its end, at('word', line, d, k) = the k-th time a word comes in that line
def S(n,d=0): return ln(n)[0]+d
def E(n,d=0): return ln(n)[1]+d
def at(word,n,d=0,k=1):
    a,z=ln(n)
    for w in WD:
        if a-.02<=w[1]<z+.3 and w[0].startswith(word):
            k-=1
            if not k: return w[1]+d
    print('NO WORD',word,'ON LINE',n); return a+d
