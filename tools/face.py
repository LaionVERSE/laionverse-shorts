import cv2, numpy as np, sys
CREAM=np.array([254,251,238],np.float32)
def skin(rgb,a):
    r,g,b=[rgb[...,i].astype(int) for i in range(3)]
    return (a>200)&(r>205)&(g>175)&(b>135)&(r-b<95)&(r>=g)
def face_mask(img):
    rgb=img[...,:3][...,::-1] if False else img[...,[2,1,0]]
    a=img[...,3]
    s=skin(rgb,a).astype(np.uint8)
    n,lab,st,_=cv2.connectedComponentsWithStats(s,8)
    i=1+np.argmax(st[1:,4]); m=(lab==i).astype(np.uint8)*255
    # fill holes
    cs,_=cv2.findContours(m,cv2.RETR_EXTERNAL,cv2.CHAIN_APPROX_NONE)
    c=max(cs,key=cv2.contourArea); f=np.zeros_like(m); cv2.drawContours(f,[c],-1,255,-1)
    return f,c,rgb,a
def features(path):
    img=cv2.imread(path,cv2.IMREAD_UNCHANGED)
    f,c,rgb,a=face_mask(img)
    fe=cv2.erode(f,np.ones((9,9),np.uint8))
    px=rgb.astype(np.float32)
    d=np.linalg.norm(px-CREAM,axis=2)
    al=np.clip((d-25)/110,0,1)*(fe>0)
    al[skin(rgb,a)]=0
    col=np.where(al[...,None]>0.01,(px-(1-al[...,None])*CREAM)/np.maximum(al[...,None],.01),0)
    col=np.clip(col,0,255)
    x,y,w,h=cv2.boundingRect(c)
    return col,al,(x+w/2,y+h/2,w,h)
def apply(pose_img,feat,ov):
    col,al,(sx,sy,sw,sh)=feat
    f,c,rgb,a=face_mask(pose_img)
    x,y,w,h=cv2.boundingRect(c)
    tx,ty=x+w/2+ov.get('dx',0)*w,y+h/2+ov.get('dy',0)*h
    kx=w/sw*ov.get('kx',1); ky=h/sh*ov.get('ky',1); k=min(kx,ky) if ov.get('uni') else None
    ang=np.deg2rad(ov.get('rot',0))
    if k: kx=ky=k
    M=np.array([[kx*np.cos(ang),-ky*np.sin(ang),0],[kx*np.sin(ang),ky*np.cos(ang),0]])
    M[:,2]=[tx,ty]-M[:,:2]@[sx,sy]
    H,W=pose_img.shape[:2]
    ca=cv2.warpAffine(al.astype(np.float32),M,(W,H),flags=cv2.INTER_LINEAR)
    cc=cv2.warpAffine(col.astype(np.float32),M,(W,H),flags=cv2.INTER_LINEAR)
    ca*=cv2.erode(f,np.ones((7,7),np.uint8))/255.
    out=pose_img.copy().astype(np.float32)
    bgr=cc[...,::-1]
    out[...,:3]=out[...,:3]*(1-ca[...,None])+bgr*ca[...,None]
    return out.astype(np.uint8)
