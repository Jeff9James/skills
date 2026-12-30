# The sound of the film. Every time comes from the words, never from typed seconds.
#   MUSIC = [(start, end, 'file in sound/music', second inside the track, gain dB), ...]   gain 0 = normal bed level (17 dB under the voice)
#   SFX   = [(time, 'file in sound/sfx', gain dB, {'src': 0.0, 'dur': 0.8}), ...]           the last part is optional
import glob,importlib.util,os
from cuelib import ln,after,wt,DUR,S,E,at
SFX=[]
for p in sorted(glob.glob(os.path.dirname(os.path.abspath(__file__))+'/cues/ch*.py')):   # one list per chapter
    q=importlib.util.spec_from_file_location('c'+os.path.basename(p)[:-3],p); m=importlib.util.module_from_spec(q); q.loader.exec_module(m); SFX+=m.SFX
MUSIC=[
  # (S(1), E(3), 'light-jazz.mp3', 0, 0),        # the plan
  # (S(4), at('fifteen',5), 'sneaky.mp3', 0, 0), # trouble. Then silence before the number
]
