# base de som: buffers, mixagem e efeitos sintetizados (usado por music.py)
mus=np.zeros(N);fx=np.zeros(N);rng=np.random.default_rng(5);f=lambda m:440*2**((m-69)/12)
def add(b,t,x,g=1):
    i=int(t*SR)
    if i<0 or i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=x*g
def piano(m,d,v=1):
    t=np.arange(int(SR*d))/SR;x=sum(a*np.sin(2*np.pi*f(m)*h*t)*np.exp(-t*(1.4+h*.9)) for h,a in((1,1),(2,.45),(3,.2),(4,.08)))
    return x*np.minimum(1,t/.006)*np.minimum(1,(d-t)/.15)*v*.2
def pad(m,d,v=1):
    t=np.arange(int(SR*d))/SR;x=sum(sum(np.sin(2*np.pi*f(m+q)*h*t)/h**1.8 for h in(1,2,3)) for q in(-.08,0,.08))
    return x*np.minimum(1,t/.7)*np.minimum(1,np.maximum(0,d-t)/.8)*v*.03
def section(a,b,chords,beat,vp,mode):
    t=a;k=0
    while t<b-.2:
        ch=chords[k%len(chords)];d=min(beat*4,b-t)
        for m in ch:add(mus,t,pad(m,d+.9))
        add(mus,t,pad(ch[0]-12,d+.9,1.1));add(mus,t,piano(ch[0]-12,2.5,vp))
        step=beat/2
        for j in range(int(d/step)):
            if mode=='arp':add(mus,t+j*step,piano(ch[[0,1,2,1][j%4]]+12,1.4,vp*.55))
            elif mode=='tense':add(mus,t+j*step,piano(ch[j%2],.8,vp*.55))
            elif j%3==0:add(mus,t+j*step,piano(ch[(j//3)%3]+12,2.6,vp*.6))
        t+=beat*4;k+=1

def chime(t,m=88,v=1):
    x=np.arange(int(SR*1.5))/SR;add(fx,t,sum(np.sin(2*np.pi*f(m+s)*x)*np.exp(-x*4)*a for s,a in((0,1),(7,.5),(12,.3)))*.07*v*np.minimum(1,x/.004))
def whoosh(t,v=1):
    x=np.arange(int(SR*.4))/SR;add(fx,t,np.convolve(rng.standard_normal(len(x)),np.ones(24)/24,'same')*np.sin(np.pi*x/.4)**2*.17*v)
def tick(t,v=1):
    x=np.arange(int(SR*.06))/SR;add(fx,t,(rng.standard_normal(len(x))*np.exp(-x*140)*.09+np.sin(2*np.pi*2100*x)*np.exp(-x*90)*.06)*v)
