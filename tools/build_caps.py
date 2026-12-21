# build_caps.py : legendas palavra por palavra a partir de legenda.txt (uma linha por trecho de seg.json).
# Palavras entre *asteriscos* ficam em destaque (amarelo). Números podem ir em algarismos ("12 dias").
# Saída: caps2.json (frases) e caps_words.json (blocos de 1-2 palavras com tempo)
import json,re
seg=json.load(open('seg.json'));L=[l.strip() for l in open('legenda.txt',encoding='utf-8') if l.strip()]
assert len(L)==len(seg),f'legenda.txt tem {len(L)} linhas, mas a voz tem {len(seg)} trechos (veja asr.json)'
T=[l.replace('*','') for l in L]
json.dump([{'a':a,'b':b,'text':t} for (a,b),t in zip(seg,T)],open('caps2.json','w'),ensure_ascii=False)
def syl(w):return max(1,len(re.findall(r'[aeiouáéíóúâêôãõàüy]+',w.lower()))+(2 if re.match(r'^\d',w) else 0))
wc=[]
for (a,b),line in zip(seg,L):
    raw=line.split();ws=[w.replace('*','') for w in raw];key=[1 if '*' in w else 0 for w in raw]
    sy=[syl(re.sub(r'[^\wÀ-ÿ]','',w) or 'a') for w in ws];tot=sum(sy);x=a;tm=[]
    for s in sy:d=(b-a)*s/tot;tm.append((x,x+d));x+=d
    i=0
    while i<len(ws):
        j=i+1
        if j<len(ws) and not re.search(r'[,.:!?…"]$',ws[i]) and len(ws[i])+len(ws[j])<=14:j+=1
        wc.append({'a':round(tm[i][0],3),'b':round(tm[j-1][1],3),'w':[q.replace('"','') for q in ws[i:j]],'k':key[i:j]});i=j
json.dump(wc,open('caps_words.json','w'),ensure_ascii=False)
print(len(wc),'blocos de legenda')
