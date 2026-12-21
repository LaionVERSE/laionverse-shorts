# facemeta.py <project_dir>: for every image in data.js ARTS, find eyes and mouth inside the blank face
# writes <project>/facemeta.js : export const FM={name:{e:[[x,y,w,h],..],m:[x,y,w,h],s:[r,g,b],c:closed}} (normalized 0..1)
import sys,os,re,json,cv2,numpy as np
sys.path.insert(0,os.path.dirname(os.path.abspath(__file__)))
from face import face_mask,skin
P=sys.argv[1];d=open(P+'/data.js').read()
ARTS=json.loads(re.search(r'ARTS=(\[.*?\]);',d,re.S).group(1))
FM={}
cast=dict(re.findall(r"(\w+):'(\w+)'",open(P+'/cast.js').read())) if os.path.exists(P+'/cast.js') else {}
def artfile(n):
    best=max([k for k in cast if n==k or n.startswith(k+'_')],key=len,default='')
    return cast[best]+n[len(best):] if best else n
for n in ARTS:
    f=f'{P}/art/{artfile(n)}.png'
    if not os.path.exists(f):continue
    im=cv2.imread(f,cv2.IMREAD_UNCHANGED)
    if im is None or im.shape[2]<4:continue
    H,W=im.shape[:2]
    try:fm,c,rgb,a=face_mask(im)
    except Exception:continue
    x,y,w,h=cv2.boundingRect(c)
    if w<40 or h<40:continue
    fe=cv2.erode(fm,np.ones((13,13),np.uint8))>0
    lum=rgb.astype(int).sum(2)/3
    dark=(fe&(lum<110)).astype(np.uint8)
    nc,lab,st,cen=cv2.connectedComponentsWithStats(dark,8)
    eyes=[];mouthp=[]
    for i in range(1,nc):
        bx,by,bw,bh,ar=st[i]
        if ar<40:continue
        cy=(cen[i][1]-y)/h
        if cy<.62 and bh<h*.35 and bw<w*.4:eyes.append((ar,bx,by,bw,bh,cen[i][0]))
    eyes=sorted(eyes,reverse=True)[:4]
    # keep the pair that sits side by side at similar height (eyes, not brows)
    best=None
    for i in range(len(eyes)):
        for j in range(i+1,len(eyes)):
            A,B=eyes[i],eyes[j]
            if abs((A[2]+A[4]/2)-(B[2]+B[4]/2))<h*.12 and abs(A[5]-B[5])>w*.18:
                sc=A[0]+B[0]+ (A[2]+B[2])*.5   # prefer lower (eyes under brows)
                if best is None or sc>best[0]:best=(sc,A,B)
    # mouth: non-skin pixels in the lower part of the face
    nonskin=fe&~skin(rgb,a)
    yy=np.arange(H)[:,None]
    low=nonskin&(yy>y+h*.58)
    m=None
    if low.sum()>30:
        ys,xs=np.where(low);
        # largest component only
        n2,l2,s2,c2=cv2.connectedComponentsWithStats(low.astype(np.uint8),8)
        if n2>1:
            k=1+np.argmax(s2[1:,4]);bx,by,bw,bh,_=s2[k]
            if bw>w*.06:m=[bx/W,by/H,bw/W,bh/H]
    sk=np.median(rgb[fe&skin(rgb,a)],axis=0) if (fe&skin(rgb,a)).sum()>50 else np.array([254,251,238])
    e=[]
    closed=True
    if best:
        for A in best[1:]:
            ar,bx,by,bw,bh,_c=A;e.append([bx/W,by/H,bw/W,bh/H])
            if bh>bw*.6 and ar/(bw*bh)>.55:closed=False
    FM[n]=dict(e=e,m=m,s=[int(v) for v in sk],c=closed or not e,f=[x/W,y/H,w/W,h/H])
open(P+'/facemeta.js','w').write('export const FM='+json.dumps(FM)+';\n')
print(len(FM),'faces;',sum(1 for v in FM.values() if v['e'] and not v['c']),'with open eyes;',sum(1 for v in FM.values() if v['m']),'with mouth')
