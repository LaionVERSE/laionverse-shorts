// ===== rua (RX=2100): mercado, padaria, casas, trampolins, fachada do tribunal =====
const RX=2100;
{const at=tex(1024,256,(g,w,h)=>{g.fillStyle='#4a4a56';g.fillRect(0,0,w,h);brush(g,w,h,'#55555f',200,30,.2);for(let x=0;x<w;x+=160)g.fillStyle='#f4f4f4',g.fillRect(x,h*.48,90,12)},[1,1]);at.wrapS=THREE.RepeatWrapping;at.repeat.set(12,1);
 add(new THREE.PlaneGeometry(60,6),paint({map:at}),[RX+12,0,2.5],[-Math.PI/2,0,0],false).name='asfalto';
 const sw=tex(512,256,(g,w,h)=>{g.fillStyle='#d8cdb8';g.fillRect(0,0,w,h);brush(g,w,h,'#e4dac6',200,30,.25);for(let x=0;x<=w;x+=64)line(g,x,0,x,h,4,'#a89a84');for(let y=0;y<=h;y+=64)line(g,0,y,w,y,4,'#a89a84')});sw.wrapS=sw.wrapT=THREE.RepeatWrapping;sw.repeat.set(30,1.4);
 add(new THREE.PlaneGeometry(60,3.0),paint({map:sw}),[RX+12,.06,-1.6],[-Math.PI/2,0,0],false).name='calcada';box(60,.06,.12,PM('#9a8e7a'),[RX+12,.03,-.08]);
 add(new THREE.PlaneGeometry(60,30),paint({color:'#8ad0ff'}),[RX+12,10,-12],[0,0,0],false);
}
const SKY=new THREE.Mesh(new THREE.SphereGeometry(300,24,16),new THREE.MeshBasicMaterial({color:'#8ad0ff',side:THREE.BackSide,fog:false}));SKY.position.set(RX+12,0,0);scene.add(SKY);SKY.visible=false;
const facadeT=(col,sign,sc,win=true,w=3.6,h=5)=>tex(512,Math.round(512*h/w),(g,W,H)=>{g.fillStyle=col;g.fillRect(0,0,W,H);brush(g,W,H,'rgba(255,255,255,.25)',120,30,.15);
 if(win){const rows=Math.floor(H/170);for(let r=0;r<rows-1;r++)for(let c=0;c<2;c++){const x=70+c*230,y=40+r*170;g.fillStyle='#fff';g.fillRect(x-8,y-8,156,126);g.fillStyle='#7ac0ee';g.fillRect(x,y,140,110);g.fillStyle='rgba(255,255,255,.45)';g.fillRect(x+10,y+8,30,90);line(g,x+70,y,x+70,y+110,6,'#fff')}}
 g.fillStyle='#5a3a2a';g.fillRect(0,H-210,W,210);
 if(sign){g.fillStyle=sc;rr(g,30,H-330,W-60,100,18);g.fill();g.lineWidth=8;g.strokeStyle='#fff';g.stroke();g.fillStyle='#fff';g.font='400 76px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText(sign,W/2,H-278)}
 g.fillStyle='#2a1a12';g.fillRect(W/2-70,H-190,140,190);g.fillStyle='#9ad4f4';g.fillRect(40,H-170,120,110);g.fillRect(W-160,H-170,120,110)});
const BLD=[];const bld=(x,w,h,col,sign,sc)=>{const m=box(w,h,1.2,PM(col),[RX+x,h/2,-3.7]);m.name='predio';const f=add(new THREE.PlaneGeometry(w,h),paint({map:facadeT(col,sign,sc,true,w,h)}),[RX+x,h/2,-3.09],[0,0,0],false);
 if(sign){const aw=box(w*.9,.08,.7,PM(sc),[RX+x,2.35,-2.75]);aw.rotation.x=.25;aw.name='toldo'}BLD.push(m);return m};
bld(-6,3.6,5.5,'#f0a860');bld(-2.2,3.8,4.6,'#7ac08a');bld(1.8,4.0,5.0,'#f4e4c4','MERCADO','#2a8a3a');bld(6.2,4.2,4.8,'#f8d8e0','PADARIA','#c05a2a');bld(10.4,3.6,6.0,'#a8c8f0');
bld(13.8,2.6,4.2,'#f0c860');bld(16.7,2.6,5.2,'#e88a7a');bld(19.6,2.6,4.6,'#a0d0b0');bld(22.5,2.6,5.6,'#c8a8e8');bld(25.1,2.2,4.4,'#f4b8a0');
// bread + fruit stands
{const s=grpAt(RX+1.4,0,-2.55);P3(s,_B,PM('#8a5030'),[0,.4,0],[1.6,.8,.5]);['#e84a5f','#ffd24a','#43d17a','#ff8a2a'].forEach((c,i)=>{for(let j=0;j<5;j++)P3(s,_S,PM(c),[-.6+i*.4+(j%2)*.08,.88+Math.floor(j/2)*.05,-.1+(j%3)*.1],[.07,.07,.07])});nm(s,'banca frutas')}
{const s=grpAt(RX+6.8,0,-2.6);P3(s,_B,PM('#c08a50'),[0,.45,0],[1.3,.9,.45]);for(let i=0;i<4;i++)P3(s,_S,PM('#e0a050'),[-.45+i*.3,.98,0],[.13,.07,.08],[0,0,.3]);nm(s,'banca paes')}
// lamp posts, trees, bench
for(const x of[-4,4.2,18.2,24]){cyl(.06,.08,3.2,PM('#2a2a3a'),[RX+x,1.6,-.45],10).name='poste';const b=add(new THREE.SphereGeometry(.18,14,10),new THREE.MeshStandardMaterial({color:'#fff6d8',emissive:'#ffe8a0',emissiveIntensity:.6}),[RX+x,3.25,-.45]);b.name='poste luz'}
for(const x of[-7.8,8.4,35.6]){cyl(.1,.14,1.6,PM('#7a4a28'),[RX+x,.8,-2.4],10).name='arvore';for(let i=0;i<5;i++)add(new THREE.SphereGeometry(.55,14,10),PM(['#43a860','#3a9a50','#52b86a'][i%3]),[RX+x+Math.cos(i*1.3)*.4,1.9+(i%2)*.35,-2.4+Math.sin(i*1.3)*.3]).name='arvore'}
{const b=grpAt(RX-4.6,0,-2.7);P3(b,_B,PM('#c0784a'),[0,.42,0],[1.4,.06,.4]);P3(b,_B,PM('#c0784a'),[0,.7,-.18],[1.4,.4,.05]);for(const x of[-.6,.6])P3(b,_B,PM('#2a2a3a'),[x,.2,0],[.06,.4,.36]);nm(b,'banco praca')}
// ===== tribunal facade (door at RX+30) =====
const TFX=RX+30.5;
{nm(box(8,6.6,1.4,PM('#efe4d0'),[TFX,3.3,-3.9]),'tribunal predio');add(new THREE.PlaneGeometry(8,6.6),paint({color:'#efe4d0'}),[TFX,3.3,-3.19],[0,0,0],false);
 for(let i=0;i<3;i++)nm(box(5.2-i*.0,.2,.6,PM(['#ddd0b8','#e6dac4','#efe4d0'][i]),[TFX,.1+i*.2,-2.75-i*.12]),'degrau');
 for(const dx of[-2.1,-1.25,1.25,2.1]){nm(cyl(.2,.22,3.8,PM('#f8f2e4'),[TFX+dx,2.5,-2.85],20),'coluna');box(.55,.2,.55,PM('#ddd0b8'),[TFX+dx,4.45,-2.85])}
 const pt=tex(1024,256,(g,w,h)=>{g.fillStyle='#e6dac4';g.fillRect(0,0,w,h);g.fillStyle='#1e3a5a';g.font='400 150px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('TRIBUNAL',w/2,h/2+8)});
 nm(box(5.4,.9,.5,PM('#e6dac4'),[TFX,5.0,-2.9]),'frontao');add(new THREE.PlaneGeometry(5.2,.8),paint({map:pt}),[TFX,5.0,-2.64],[0,0,0],false);
 const sh=new THREE.Shape();sh.moveTo(-2.9,0);sh.lineTo(2.9,0);sh.lineTo(0,1.0);sh.lineTo(-2.9,0);const tri=new THREE.Mesh(new THREE.ExtrudeGeometry(sh,{depth:.4,bevelEnabled:false}),PM('#efe4d0'));tri.position.set(TFX,5.45,-3.1);tri.castShadow=true;scene.add(tri);
 const dk=new THREE.Mesh(new THREE.PlaneGeometry(1.5,2.6),new THREE.MeshBasicMaterial({color:'#1a1008'}));dk.position.set(TFX,.6+1.3,-3.17);scene.add(dk)}
const TDOOR=[-1,1].map(s=>{const g=grpAt(TFX+s*.75,.6,-3.12);const d=new THREE.Mesh(new RoundedBoxGeometry(.75,2.6,.08,2,.02),PM('#8a5030'));d.position.set(-s*.375,1.3,0);d.castShadow=true;g.add(d);P3(g,_S,PM('#d8b050',{metalness:.6}),[-s*.65,1.25,.06],[.04,.04,.04]);nm(g,'porta tribunal');return g});
// ===== trampolines =====
const TR_X=[12,14.5,17,19.5,22,27.6].map(x=>RX+x),TR_Z=-1.55,TR_H=.55;
const holeT=tex(256,256,(g,w,h)=>{g.fillStyle='#1a1a22';g.beginPath();g.arc(128,128,126,0,7);g.fill();g.globalCompositeOperation='destination-out';g.beginPath();for(let i=0;i<14;i++){const a=i/14*6.283,r=i%2?40:78;g.lineTo(128+Math.cos(a)*r,128+Math.sin(a)*r)}g.fill()});
const TRAMP=TR_X.map((x,i)=>{const g=grpAt(x,0,TR_Z);const ring=P3(g,new THREE.TorusGeometry(.62,.07,10,40),PM('#2a9df4'),[0,TR_H,0],null,[Math.PI/2,0,0]);
 const mat=P3(g,new THREE.CircleGeometry(.58,40),new THREE.MeshStandardMaterial({color:'#1a1a22',side:THREE.DoubleSide,roughness:.8,...(i===5?{map:holeT,transparent:true,alphaTest:.5}:{})}),[0,TR_H,0],null,[-Math.PI/2,0,0]);
 for(let k=0;k<4;k++){const a=k/4*6.283+.4;P3(g,_C,PM('#2a2a3a'),[Math.cos(a)*.58,TR_H/2,Math.sin(a)*.58],[.03,TR_H,.03])}
 g.userData={mat,ring,base:TR_H};nm(g,'trampolim');g.visible=false;return g});
const trampDip=(i,t,tl)=>{const T_=TRAMP[i],u=t-tl;let d=0;if(u>-.08&&u<.35)d=-.16*Math.sin(Math.PI*clamp((u+.08)/.43));T_.userData.mat.position.y=TR_H+d};
