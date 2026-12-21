# seg.py voz.mp3 : prepara a voz do ElevenLabs.
# Gera voice.npy (48 kHz mono), dur.json (duração em segundos) e seg.json (trechos de fala separados por pausas >= 0,18 s)
import sys,subprocess,json,numpy as np
src=sys.argv[1] if len(sys.argv)>1 else 'voz.mp3'
raw=subprocess.run(['ffmpeg','-v','error','-i',src,'-ac','1','-ar','48000','-f','f32le','-'],capture_output=True,check=True).stdout
v=np.frombuffer(raw,dtype='<f4').copy();np.save('voice.npy',v);dur=len(v)/48000;json.dump(round(dur,3),open('dur.json','w'))
hop=480;e=np.array([np.sqrt(np.mean(v[i*hop:(i+1)*hop]**2)) for i in range(len(v)//hop)])
on=e>max(e.max()*.02,1e-3);seg=[];i=0;n=len(on)
while i<n:
    if not on[i]:i+=1;continue
    j=i
    while j<n:
        k=j
        while k<n and not on[k]:k+=1
        if k>=n:j=n;break
        if k-j>=18 and j>i:break
        j=k+1 if k>j else j+1
        while j<n and on[j]:j+=1
    seg.append([round(i/100,2),round(j/100,2)]);i=j
seg=[s for s in seg if s[1]-s[0]>.12]
json.dump(seg,open('seg.json','w'))
print(f'voz: {dur:.2f} s, {len(seg)} trechos')
