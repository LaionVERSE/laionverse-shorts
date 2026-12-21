# anchors.py imagem.png : clique-free! mede um objeto em uma pose (ex.: o celular) pela cor e imprime o retângulo normalizado.
#   python3 anchors.py art/luna_celular_feliz.png "#1a1a22"     -> cole o resultado em anchors.js: "theo_celular":[u,v,w,h]
import sys,cv2,numpy as np
im=cv2.imread(sys.argv[1],cv2.IMREAD_UNCHANGED);H,W=im.shape[:2];h=sys.argv[2].lstrip('#') if len(sys.argv)>2 else '1a1a22'
c=np.array([int(h[4:6],16),int(h[2:4],16),int(h[0:2],16)]);m=(np.abs(im[...,:3].astype(int)-c).max(2)<40).astype(np.uint8)
n,lab,st,_=cv2.connectedComponentsWithStats(m,8);i=1+np.argmax(st[1:,4]);x,y,w,hh=st[i,:4]
print([round(x/W,4),round(y/H,4),round(w/W,4),round(hh/H,4)])
