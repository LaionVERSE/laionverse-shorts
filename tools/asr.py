# asr.py: transcreve cada trecho de voz (seg.json) com o Whisper small, sem internet.
# Saída: asr.json e um rascunho legenda.txt (uma linha por trecho) para você corrigir.
import sherpa_onnx,json,numpy as np,os
M=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','models','sherpa-onnx-whisper-small')+'/'
r=sherpa_onnx.OfflineRecognizer.from_whisper(encoder=M+'small-encoder.int8.onnx',decoder=M+'small-decoder.int8.onnx',tokens=M+'small-tokens.txt',language='pt',task='transcribe',num_threads=max(1,min(4,os.cpu_count() or 2)))
v=np.load('voice.npy').astype('float32')
import subprocess
import scipy.signal as ss
x=ss.resample_poly(v,1,3).astype('float32')
seg=json.load(open('seg.json'));out=[]
for a,b in seg:
    c=x[max(0,int((a-.15)*16000)):int((b+.15)*16000)]
    s=r.create_stream();s.accept_waveform(16000,c);r.decode_stream(s);out.append([a,b,s.result.text.strip()])
    print(round(a,2),round(b,2),out[-1][2])
json.dump(out,open('asr.json','w'),ensure_ascii=False)
if not os.path.exists('legenda.txt'):
    open('legenda.txt','w').write('\n'.join(t for a,b,t in out)+'\n')
    print('legenda.txt criado: corrija o texto de cada linha (mesmo número de linhas) e marque as palavras de destaque com *asteriscos*')
