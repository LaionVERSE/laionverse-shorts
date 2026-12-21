
let stamp=(txt,t0,col='#e02020',cy=.4)=>ov((c,t)=>{const u=t-t0;if(u<0||u>1.4)return;const s=1+Math.max(0,1-u/.14)*1.6;c.save();c.translate(W/2,H*cy);c.rotate(-.1);c.scale(s,s);c.globalAlpha=Math.min(1,u/.04)*(u>1.1?(1.4-u)/.3:1);c.font='400 72px Anton';c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=22;c.strokeStyle='#fff';c.strokeText(txt,0,0);c.lineWidth=8;c.strokeStyle='#7a0a0a';c.strokeText(txt,0,0);c.fillStyle=col;c.fillText(txt,0,0);c.restore()});
const kv=(u,K,e=eio)=>{if(u<=K[0][0])return K[0][1];for(let i=0;i<K.length-1;i++){const a=K[i],b=K[i+1];if(u<=b[0]){const k=e((u-a[0])/(b[0]-a[0]));return Array.isArray(a[1])?a[1].map((v,j)=>lerp(v,b[1][j],k)):lerp(a[1],b[1],k)}}return K[K.length-1][1]};
const SS=(u,a,b)=>sstep((u-a)/(b-a));const TK=(t,a,b)=>t>=a&&t<=b;
const spark=(t0,cx,cy,n=7,col='#fff6a8')=>ov((c,t)=>{const u=t-t0;if(u<0||u>.9)return;for(let i=0;i<n;i++){const a=i*2.4+1,r=40+u*220*(.6+.4*((i*37)%5)/4);const x=cx+Math.cos(a)*r,y=cy+Math.sin(a)*r*.8-u*30,s=(1-u/.9)*(14+(i%3)*6);c.save();c.translate(x,y);c.rotate(u*3+i);c.fillStyle=col;c.beginPath();for(let k=0;k<8;k++){const rr=k%2?s*.32:s;c.lineTo(Math.cos(k*Math.PI/4)*rr,Math.sin(k*Math.PI/4)*rr)}c.fill();c.restore()}});
const kick=(t,t0,a=.03,d=.3)=>{const u=t-t0;if(u>0&&u<d)CAM.roll+=(Math.floor(u*48)%2?1:-1)*a*(1-u/d)};
const crm=(a,b,c,d,t)=>{const t2=t*t,t3=t2*t;return .5*((2*b)+(-a+c)*t+(2*a-5*b+4*c-d)*t2+(-a+3*b-3*c+d)*t3)};
const cmv=(u,d,K,ease=k=>.5-.5*Math.cos(Math.PI*clamp(k)))=>{const n=K.length-1;const s=ease(u/d)*n;const i=Math.min(n-1,Math.floor(s)),f=s-i;const g=j=>K[Math.max(0,Math.min(n,j))];
 const A=g(i-1),B=g(i),C=g(i+1),D=g(i+2);const P=[0,1,2].map(q=>crm(A.p[q],B.p[q],C.p[q],D.p[q],f)),L=[0,1,2].map(q=>crm(A.l[q],B.l[q],C.l[q],D.l[q],f));
 camset(P,L,crm(A.f||40,B.f||40,C.f||40,D.f||40,f),crm(A.r||0,B.r||0,C.r||0,D.r||0,f))};
let label=(txt,t0,x,y,col='#ffd24a',sz=80)=>ov((c,t)=>{const u=t-t0;if(u<0)return;const s=eob(clamp(u/.3));c.save();c.translate(x,y);c.scale(s,s);c.font=`400 ${sz}px Anton`;c.textAlign='center';c.textBaseline='middle';c.lineJoin='round';c.lineWidth=14;c.strokeStyle='#140c18';c.strokeText(txt,0,0);c.fillStyle=col;c.fillText(txt,0,0);c.restore()});
const hop=(t,f=7,a=.04)=>Math.abs(Math.sin(t*f))*a;

// ---- jump with anticipation / stretch / landing squash: returns {y,sq} ----
const jump=(t,t0,h=.35,d=.55)=>{const u=t-t0;if(u<-.18)return{y:0,sq:0};if(u<0)return{y:0,sq:-.1*eo((u+.18)/.18)};if(u<d){const k=u/d;return{y:4*h*k*(1-k),sq:.08*(1-2*Math.abs(k-.5))*2-.0}};if(u<d+.16)return{y:0,sq:-.09*(1-(u-d)/.16)};return{y:0,sq:0}};
// ---- dust puffs (soft grey balls that grow and fade) ----
const PUFFS=[];{const m0=new THREE.MeshBasicMaterial({color:'#d8d0c4',transparent:true,depthWrite:false});for(let i=0;i<24;i++){const p=new THREE.Mesh(new THREE.SphereGeometry(1,10,8),m0.clone());p.visible=false;p.layers.set(2);scene.add(p);PUFFS.push(p)}}
const puff=(t,t0,x,z,n=6,s=1)=>{const u=t-t0;if(u<0||u>.7)return;for(let i=0;i<n;i++){const p=PUFFS[(i+Math.floor(t0*7))%PUFFS.length];const a=i/n*6.283+t0;const r=(.15+u*.9)*s;p.visible=true;p.position.set(x+Math.cos(a)*r,.05+u*.25*s,z+Math.sin(a)*r*.6);p.scale.setScalar((.05+u*.18)*s);p.material.opacity=.7*(1-u/.7)}};
