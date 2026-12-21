# voice envelope at 100 Hz for lip sync -> env.js
import numpy as np,json
v=np.load('voice.npy');sr=48000;hop=480;n=len(v)//hop
e=np.array([np.sqrt(np.mean(v[i*hop:(i+1)*hop+480]**2)) for i in range(n)])
p=np.percentile(e[e>1e-4],95) if (e>1e-4).any() else 1
x=np.clip(e/p,0,1.2)
# attack fast, release a bit slower (natural mouth)
y=np.zeros_like(x);s=0
for i,val in enumerate(x):s=s+(.75 if val>s else .35)*(val-s);y[i]=s
open('env.js','w').write('export const ENV='+json.dumps([int(min(99,q*99)) for q in y])+';\n')
print('env frames',len(y))
