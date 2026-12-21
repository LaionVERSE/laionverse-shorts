# junta as fotos de teste out/s-*.png numa folha out/sheet.jpg
import sys,glob,os
from PIL import Image
d=sys.argv[1];c=int(sys.argv[2]) if len(sys.argv)>2 else 6
fs=sorted(glob.glob(os.path.join(d,'s-*.png')),key=lambda f:float(os.path.basename(f)[2:-4].rstrip('s')))
if not fs:sys.exit('sem fotos (veja o erro acima)')
ims=[Image.open(f).convert('RGB') for f in fs];w,h=ims[0].size;k=270/w;ims=[i.resize((270,int(h*k))) for i in ims];W,H=ims[0].size
r=(len(ims)+c-1)//c;o=Image.new('RGB',(W*c,H*r))
for i,im in enumerate(ims):o.paste(im,((i%c)*W,(i//c)*H))
o.save(os.path.join(d,'sheet.jpg'),quality=88);[os.remove(f) for f in fs];print('out/sheet.jpg')
