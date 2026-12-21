# mkvow.py: from caps_words.json -> appends `export const VOW=[...]` (100 Hz; 1 = rounded vowel o/u, 2 = open vowel a/e/i) to env.js
import json,unicodedata
W=json.load(open('caps_words.json'));DUR=json.load(open('dur.json'));N=int(DUR*100)+1;V=[0]*N
NUM={'100':'cem','1':'um','10':'dez','2':'dois','3':'tres','4':'quatro','5':'cinco','12':'doze','600':'seiscentos','1000':'mil'}
def vowels(w):
    w=NUM.get(w.strip('.,!?…"'),w).lower();w=unicodedata.normalize('NFD',w);w=''.join(c for c in w if unicodedata.category(c)!='Mn')
    return [c for c in w if c in 'aeiou']
for e in W:
    vs=[v for w in e['w'] for v in vowels(w)]
    if not vs:continue
    a,b=e['a'],e['b'];d=(b-a)/len(vs)
    for i,v in enumerate(vs):
        for k in range(int((a+i*d)*100),int((a+(i+1)*d)*100)):
            if 0<=k<N:V[k]=1 if v in 'ou' else 2
open('env.js','a').write('export const VOW='+json.dumps(V)+';\n')
print('vow frames',sum(1 for v in V if v==1),'rounded,',sum(1 for v in V if v==2),'open')
