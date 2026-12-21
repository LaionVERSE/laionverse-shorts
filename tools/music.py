import numpy as np,json,wave,re
SR=48000;DUR=json.load(open('dur.json'))+.1;N=int(SR*DUR);voice=np.load('voice.npy');voice=np.pad(voice,(0,max(0,N-len(voice))))[:N]
caps=json.load(open('caps2.json'));A=lambda i:caps[i]['a']
import os,sys
TOOLS=os.environ.get('TOOLS') or os.path.join(os.environ.get('SK','..'),'tools')
exec(open(os.path.join(TOOLS,'sfxbase.py')).read())
x_=lambda d:np.arange(int(SR*d))/SR
def sweep(f0,f1,d,v=1,decay=6):
    x=x_(d);ph=2*np.pi*np.cumsum(f0*(f1/f0)**(x/d))/SR;return np.sin(ph)*np.exp(-x*decay)*np.minimum(1,x/.004)*np.minimum(1,(d-x)/.02)*v
def noise(d,k,decay,v):
    x=x_(d);return np.convolve(rng.standard_normal(len(x)),np.ones(k)/k,'same')*np.exp(-x*decay)*v
EV=[]
def ev(t,name,sig,g=1):add(fx,t,sig,g);EV.append((round(float(t),2),name))
amb=np.zeros(N)
def am(t,sig,g=1):add(amb,t,sig,g)
pop=lambda:sweep(300,900,.12,.16,14)
def hit():return sweep(140,45,.45,.5,7)+noise(.45,40,12,.35)
def step():return noise(.09,60,40,.45)
def sparkle():
    out=np.zeros(int(SR*.9))
    for j,m in enumerate((88,91,95,100,96,103)):
        s=sweep(f(m),f(m),.4,.05,8);i=int(j*.07*SR);out[i:i+len(s)]+=s
    return out
def boing():return sweep(220,520,.28,.18,7)+sweep(440,1040,.28,.06,9)
def click():return noise(.05,3,90,.12)+sweep(1500,900,.05,.12,40)
def down():return np.concatenate([sweep(660,620,.18,.12,3),sweep(440,300,.45,.14,4)])
def swish():
    x=x_(.22);return np.convolve(rng.standard_normal(len(x)),np.ones(10)/10,'same')*np.sin(np.pi*x/.22)**2*.09
def beep(f0,d=.07,v=.1):return np.sign(np.sin(2*np.pi*f0*x_(d)))*v*.5*np.exp(-x_(d)*8)
def dig():return np.concatenate([noise(.12,30,18,.5),noise(.2,90,10,.35)])
def drip():return sweep(2200,1300,.09,.12,30)
def crack():
    a=noise(.5,6,9,.5);b=sweep(900,90,.35,.3,9);a[:len(b)]+=b;return a
def plop():return sweep(500,160,.12,.3,22)
def snore():
    x=x_(1.1);return np.convolve(rng.standard_normal(len(x)),np.ones(60)/60,'same')*np.sin(np.pi*x/1.1)**2*.35
def chirp():return np.concatenate([sweep(2600,3400,.07,.07,12),sweep(3400,2400,.08,.05,12)])
def waves(d,v=.1):
    x=x_(d);return np.convolve(rng.standard_normal(len(x)),np.ones(70)/70,'same')*(.55+.45*np.sin(x*1.3))*np.minimum(1,x/.6)*np.minimum(1,(d-x)/.6)*v
def rumble(d,v=.12):
    x=x_(d);return (np.convolve(rng.standard_normal(len(x)),np.ones(200)/200,'same')*1.6+np.sin(2*np.pi*38*x)*.12)*np.minimum(1,x/.6)*np.minimum(1,(d-x)/.6)*v
def fireN(d,v=.1):
    x=x_(d);return np.convolve(rng.standard_normal(len(x)),np.ones(12)/12,'same')*(.7+.3*np.sin(x*9))*np.minimum(1,x/.4)*np.minimum(1,(d-x)/.4)*v
# ======== EDITE AQUI: efeitos do SEU vídeo ========
# CUTS: segundos em que a cena troca (ganham um "swish" baixinho)
CUTS=[3.0,6.5]
for t in CUTS:ev(t-.12,'troca',swish(),.32)
# ev(t, nome, som, ganho)  -> efeito curto      am(t, som, ganho) -> ambiente longo
ev(1.0,'pop',pop(),.3)
am(0.0,waves(3.0,.1))
# sons prontos: pop() hit() boing() click() sparkle() swish() beep(freq,dur,vol) plop() chirp() waves(d) rumble(d) fireN(d) sweep(f0,f1,d,vol,decay) noise(d,k,decay,vol)
exec(open(os.path.join(TOOLS,'musiclib.py')).read())
# música de fundo: style(nome, início, fim, key, bpm, seed). Estilos: festa chip lofi musette pizz jazz suspense country marimba
# Regra do canal: um estilo diferente do vídeo anterior (veja ../music_log.txt)
style('marimba',0,DUR,key=60,bpm=120,seed=1)
def verb(x):
    t=np.arange(int(SR*1.2))/SR;ir=rng.standard_normal(len(t))*np.exp(-t*4);ir[:900]=0;ir/=np.sqrt((ir**2).sum())
    n=1<<int(np.ceil(np.log2(len(x)+len(ir))));return x+.15*np.fft.irfft(np.fft.rfft(x,n)*np.fft.rfft(ir,n),n)[:len(x)]
rms=lambda x:np.sqrt((x**2).mean())
sp=np.sqrt(np.convolve(voice**2,np.ones(4800)/4800,'same'));vr=rms(voice[sp>.012]) if (sp>.012).any() else .1
vr=.1 if not np.isfinite(vr) else vr
fxs=verb(fx);fxs*=vr*10**(-19/20)/rms(fxs[np.abs(fxs)>1e-3])
ambs=amb*vr*10**(-32/20)/rms(amb[np.abs(amb)>1e-4]) if (np.abs(amb)>1e-4).any() else amb
mus_=mus*vr*10**(-23/20)/rms(mus[np.abs(mus)>1e-4]);bed=fxs+ambs+mus_
edge=np.ones(N);n=int(SR*.3);edge[:n]=np.linspace(0,1,n);edge[-n:]=np.linspace(1,0,n);bed*=edge
duck=1-.35*np.convolve((sp>.012).astype(float),np.ones(9600)/9600,'same');bed*=duck
mix=voice+bed;mix/=max(1,np.abs(mix).max()/.98)
w=wave.open('mix.wav','wb');w.setnchannels(1);w.setsampwidth(2);w.setframerate(SR);w.writeframes((mix*32767).astype('<i2').tobytes());w.close()
print('eventos',len(EV),'voz rms',round(vr,3),'bed rms',round(rms(bed),3))
