# poses.py : coloca as expressões do personagem em cada pose sem rosto e mede as poses.
#
#   python3 poses.py --pre luna --slot theo --faces rostos/ --raw poses_sem_rosto/ --out ../meu_video/art
#
# rostos/  : luna_feliz.png, luna_triste.png, luna_bravo.png ... (um por expressão, personagem de frente)
#            e, para falar, luna_feliz_fa.png (boca meio aberta) e luna_feliz_fb.png (boca aberta)
# poses_sem_rosto/ : raw_andando.png, raw_celular.png, raw_sentado.png ... (a pose com o rosto em branco/creme)
# Saída: art/luna_<pose>_<expressão>[_fa|_fb].png  +  posemet.json (na pasta de saída/..) com as medidas de cada pose.
# Ajuste fino por pose (opcional): --ajuste ajuste.json  {"celular":{"dx":0.02,"dy":-0.03,"kx":1.05,"ky":1.0,"rot":-4}}
import argparse,os,glob,json,cv2,numpy as np,sys
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from face import features,apply,face_mask
ap=argparse.ArgumentParser();ap.add_argument('--pre',required=True);ap.add_argument('--slot');ap.add_argument('--faces',required=True);ap.add_argument('--raw',required=True)
ap.add_argument('--out',required=True);ap.add_argument('--ajuste');ap.add_argument('--posemet')
a=ap.parse_args();slot=a.slot or a.pre;os.makedirs(a.out,exist_ok=True)
aj=json.load(open(a.ajuste)) if a.ajuste else {}
pmf=a.posemet or os.path.join(os.path.dirname(os.path.abspath(a.out)),'posemet.json');pm=json.load(open(pmf)) if os.path.exists(pmf) else {}
def rgba(path):
    im=cv2.imread(path,cv2.IMREAD_UNCHANGED)
    if im.shape[2]==4 and (im[...,3]<250).mean()>.05:return im
    bgr=im[...,:3];bg=((bgr.min(2)>226)&((bgr.max(2).astype(int)-bgr.min(2))<10)).astype(np.uint8)   # fundo branco -> transparente (só o que toca a borda)
    n,lab=cv2.connectedComponents(bg,4);edge=set(lab[0])|set(lab[-1])|set(lab[:,0])|set(lab[:,-1]);edge.discard(0)
    m=np.isin(lab,list(edge));al=np.where(m,0,255).astype(np.uint8);al=cv2.GaussianBlur(al,(3,3),.8)
    return np.dstack([bgr,al])
def metrics(im):
    H,W=im.shape[:2];al=im[...,3]>20;rows=np.where(al.any(1))[0]
    f,c,_,_=face_mask(im);x,y,w,h=cv2.boundingRect(c)
    return {'fh':h/H,'bot':(H-1-rows.max())/H,'top':rows.min()/H,'fcx':(x+w/2)/W,'W':W,'H':H}
faces=sorted(glob.glob(os.path.join(a.faces,a.pre+'_*.png')))
base=[f for f in faces if not f.endswith(('_fa.png','_fb.png'))]
if not base:sys.exit('nenhum rosto em '+a.faces+' (esperado '+a.pre+'_feliz.png etc.)')
for f in faces:   # os rostos de frente também vão para art/ (são as imagens base)
    cv2.imwrite(os.path.join(a.out,os.path.basename(f)),rgba(f))
ref=[f for f in base if f.endswith('_feliz.png')] or base;pm[slot]=metrics(rgba(ref[0]))
feat={os.path.basename(f)[len(a.pre)+1:-4]:features(os.path.join(a.out,os.path.basename(f))) for f in faces}   # lê a versão já sem fundo
for rp in sorted(glob.glob(os.path.join(a.raw,'raw_*.png'))):
    pose=os.path.basename(rp)[4:-4];im=rgba(rp)
    try:pm[slot+'_'+pose]=metrics(im)
    except Exception as e:print('  rosto não encontrado na pose',pose,'-> o rosto precisa ser uma área clara (creme)');continue
    for k,ft in feat.items():
        cv2.imwrite(os.path.join(a.out,f'{a.pre}_{pose}_{k}.png'),apply(im,ft,aj.get(pose,{})))
    print('pose',pose,'ok:',len(feat),'imagens')
json.dump(pm,open(pmf,'w'),indent=0);print('medidas em',pmf)
