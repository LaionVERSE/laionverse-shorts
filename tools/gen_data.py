# gen_data.py : escreve data.js (lista de imagens que o vídeo usa, métricas das poses e a duração).
# Pega todo arquivo art/<personagem>_<pose>_<expressão>.png cuja pose E expressão aparecem entre aspas em shots.js.
import re,json,os,glob
P='.';s=open('shots.js').read()+open('giant.js').read()+(open('aviao.js').read() if os.path.exists('aviao.js') else '')
cast=dict(re.findall(r"(\w+):'(\w+)'",open('cast.js').read()))
pm=json.load(open('posemet.json')) if os.path.exists('posemet.json') else {}
ex=lambda slot,n:os.path.exists(f"art/{cast[slot]+n[len(slot):]}.png")
pairs=set(re.findall(r"'(\w+)'\s*,\s*'(\w+)'",s))          # 'pose','expressão' escritos juntos (TP('celular','feliz'), [t,'celular','feliz'] ...)
full=set(re.findall(r"'(\w+)'",s))                          # nomes completos entre aspas ('theo_celular_feliz')
want=set()
for slot in cast:
    want.add(slot+'_feliz')
    for a,b in pairs:
        want.add(f'{slot}_{a}_{b}');want.add(f'{slot}_{b}')     # pose+expressão, ou ch('vaga','expressão')
        if a==slot:want.add(f'{slot}_{b}')
want|=full   # dica: para a boca em "O" de quem fala, escreva também 'pose','surpreso' em shots.js
out=set()
for n in want:
    slot=max([k for k in cast if n==k or n.startswith(k+'_')],key=len,default='')
    if not slot:continue
    if ex(slot,n):
        out.add(n)
        for x in ('_fa','_fb'):
            if ex(slot,n+x):out.add(n+x)
# imagens base dos atores de pose deitada/correndo (vagas theoL/kevinL do motor)
for n in ('theo_correndo_feliz','kevin_andando_feliz'):
    if ex(n.split('_')[0],n):out.add(n)
dur=json.load(open('dur.json'))+.1
open('data.js','w').write('export const LW=[],KW=[],TW=[],MW=[],VW=[];\nexport const DUR='+str(round(dur,2))+';\nexport const ARTS='+json.dumps(sorted(out))+';\nexport const POSEM='+json.dumps(pm)+';\n')
print(len(out),'imagens, duração',round(dur,2),'s')
