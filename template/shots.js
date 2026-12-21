// ===== shots — E se ninguém tivesse inventado o avião? =====
const tkw=(A,t)=>A.some(([a,b])=>t>=a-.03&&t<=b+.03);
const VW_=[[21.69,23.01]];
const TP=(pose,face,o={})=>{const M=POSEM['theo_'+pose],B=POSEM.theo;return ch(M.W>M.H?'theoL':'theo',pose+'_'+face,{talk:false,pre:'theo',ps:B.fh/M.fh*(o.S||1),pb:M.bot,...o})};
const LP=(pose,face,o={})=>{const M=POSEM['king_'+pose],B=POSEM.king;return ch('king',pose+'_'+face,{talk:false,pre:'king',ps:B.fh/M.fh*(o.S||1),pb:M.bot,...o})};
const KP=(pose,face,o={})=>{const M=POSEM['kevin_'+pose],B=POSEM.kevin;return ch(M.W>M.H?'kevinL':'kevin',pose+'_'+face,{talk:false,pre:'kevin',ps:B.fh/M.fh*(o.S||1),pb:M.bot,...o})};
const VP=(pose,face,o={})=>{const M=POSEM['fem_valentina_'+pose],B=POSEM.fem_valentina;return ch('fem_valentina',pose+'_'+face,{talk:tkw(VW_,T_NOW),pre:'fem_valentina',ps:B.fh/M.fh*(o.S||1),pb:M.bot,...o})};
const HEMI=scene.children.find(o=>o.isHemisphereLight);
const shadowBox=(cx,cy,cz,r,far=60)=>{sun.target.position.set(cx,cy,cz);Object.assign(sun.shadow.camera,{left:-r,right:r,top:r,bottom:-r,near:.5,far});sun.shadow.camera.updateProjectionMatrix()};
const PAPER=new THREE.Mesh(new THREE.PlaneGeometry(1,1),new THREE.MeshBasicMaterial({color:'#fff'}));PAPER.visible=false;scene.add(PAPER);
const HPHONE=mkPhone(1/0.15);HPHONE.visible=false;
const _v=new THREE.Vector3(),_d=new THREE.Vector3();
const attach=(obj,id,key,o={})=>{const A=P[id],m=A.m,r=AN[key];if(!r||!m.visible)return;if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox;m.updateMatrixWorld();
 const u=r[0]+r[2]/2+(o.du||0),v=r[1]+r[3]/2+(o.dv||0);_v.set(bb.min.x+u*(bb.max.x-bb.min.x),bb.max.y-v*(bb.max.y-bb.min.y),0);m.localToWorld(_v);
 _d.copy(camera.position).sub(_v).normalize();obj.position.copy(_v).addScaledVector(_d,o.front??.04);obj.quaternion.copy(m.quaternion);if(o.tilt)obj.rotateZ(o.tilt);
 const hW=r[3]*(bb.max.y-bb.min.y)*Math.abs(m.scale.y);obj.scale.setScalar(hW*(o.k||1));obj.visible=true};
const tint=(id,k)=>{const m=P[id].m;const c=new THREE.Color('#ffffff').lerp(new THREE.Color('#8cf27a'),k);m.material.color.copy(c);m.material.emissive.copy(c)};
let PZ=0;
function resetAll(){[GLASS,DESK,BTN,HANK,PHONEB,...CONF,...TRAMP].forEach(o=>o.visible=false);PAPER.visible=false;HPHONE.visible=false;STU.cake.visible=false;STU.cal.visible=false;STU.poop.visible=false;STU.signs.forEach(s=>s.visible=false);STU.coins.forEach(m=>m.position.y=-5);PZ=0;WARN.visible=false;SKY.visible=false;NEW.forEach(o=>o.visible=false);PK.cabs.forEach(c=>c.visible=true);
 for(const id of['theo','theoL','kevin','kevinL'])if(P[id]){P[id].m.material.color.set('#ffffff');P[id].m.material.emissive.set('#ffffff')}}
// Cenários prontos (nome -> função que acende a luz, o céu e a névoa daquele lugar). Veja docs/cenarios.md
const tribunalS=()=>{scene.fog.color.set('#f4e8d8');scene.fog.density=.012;scene.background.set('#f4e8d8');HEMI.color.set('#fff8ee');HEMI.groundColor.set('#8a6a4a');HEMI.intensity=1.15;sun.color.set('#fff0d8');sun.intensity=1.5;shadowBox(TX,0,-2,9,40);sun.position.set(TX-3,10,7)};
const SET={mar,porto,casa:casaS,rua:ruaS,parque:parq,praca:parque,onibus,aero,ceu,escola,hospital,cozinha,mercado,tribunal:tribunalS,
 bairro:()=>bairro(GX),escolaFora:()=>bairro(SCX),lavajato:()=>bairro(LJX),rio,everest,paraguai,estratosfera:strato,macro};
const S=(t0,set,fn,o={})=>shot(t0,set,(u,k,t,d)=>{const n0=OV.length;resetAll();SET[set]();fn(u,k,t,d);OV.length=n0;resetAll();SET[set]();fn(u,k,t,d);CAM.f=CAM.f/(1+(o.creep??.05)*clamp(u/d)+PZ);ov(hud)},o);
const punch=(t,t0,a=.08)=>{PZ+=a*eo(clamp((t-t0)/.25))};
const gest=(L,t)=>{let cur=L[0],t0=-9;for(const g of L)if(t>=g[0]){cur=g;t0=g[0]}const u=t-t0;const pop=u>=0&&u<.22?Math.sin(Math.PI*u/.22):0;return{pose:cur[1],face:cur[2],sq:.09*pop,y:.035*pop,t0}};
const uvF=(m,u,v)=>{if(!m.geometry.boundingBox)m.geometry.computeBoundingBox();const bb=m.geometry.boundingBox;const sx=m.scale.x,sy=m.scale.y;return new THREE.Vector3(m.position.x+(bb.min.x+u*(bb.max.x-bb.min.x))*sx,m.position.y+(bb.max.y-v*(bb.max.y-bb.min.y))*sy,m.position.z)};
const scr=v=>{const p=v.clone().project(camera);return [(p.x+1)/2*RW,(1-p.y)/2*RH,p.z]};
// ---------- HUD ----------
const PILL=[[7.95,'12 DIAS','SÓ A IDA'],[10.48,'DIA 1','NO MAR'],[12.64,'DIA 2','NO MAR'],[14.51,'DIA 7','NO MAR'],[17.2,null],[25.5,'48 HORAS','DE ÔNIBUS'],[29.65,null],[49.2,'DESLIGANDO','12 DIAS'],[51.85,null]];
function hud(g,t){g.save();g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';
 g.font='400 52px Anton';g.lineWidth=13;g.strokeStyle='#140c18';g.shadowColor='rgba(0,0,0,.45)';g.shadowBlur=10;g.shadowOffsetY=4;
 g.strokeText('E SE NINGUÉM TIVESSE',RW/2,104);g.strokeText('INVENTADO O AVIÃO?',RW/2,162);g.shadowColor='transparent';g.fillStyle='#ffffff';g.fillText('E SE NINGUÉM TIVESSE',RW/2,104);g.fillStyle='#ffd23a';g.fillText('INVENTADO O AVIÃO?',RW/2,162);
 let cur=null,t0=0;for(const d of PILL)if(t>=d[0]){cur=d;t0=d[0]}
 if(cur&&cur[1]){const pop=1+.3*Math.max(0,1-(t-t0)/.22);g.translate(RW/2,232);g.scale(pop,pop);g.font='400 40px Anton';const a=cur[1],b=cur[2];const wa=g.measureText(a).width,wb=g.measureText(b).width,W_=wa+wb+86;
  rr(g,-W_/2,-30,W_,60,30);g.fillStyle='#140c18';g.fill();rr(g,-W_/2+4,-26,wa+34,52,26);g.fillStyle='#e8202a';g.fill();g.fillStyle='#fff';g.textAlign='left';g.fillText(a,-W_/2+21,2);g.fillStyle='#ffd23a';g.fillText(b,-W_/2+wa+64,2)}
 g.restore()}
const tag=(txt,x,y,ax,ay,col='#ffd23a')=>ov((g,t)=>{g.save();g.lineJoin='round';g.strokeStyle='#140c18';g.lineWidth=9;g.beginPath();g.moveTo(x,y+30);g.lineTo(ax,ay);g.stroke();g.strokeStyle=col;g.lineWidth=4;g.stroke();g.fillStyle=col;g.beginPath();g.arc(ax,ay,8,0,7);g.fill();
 g.font='400 46px Anton';g.textAlign='center';g.textBaseline='middle';g.lineWidth=11;g.strokeStyle='#140c18';g.strokeText(txt,x,y);g.fillStyle=col;g.fillText(txt,x,y);g.restore()});
const card2d=(t0,draw,cy=560)=>ov((g,t)=>{if(t<t0)return;const s=eob(clamp((t-t0)/.3));g.save();g.translate(RW/2,cy);g.scale(s,s);g.rotate(-.04);draw(g,t);g.restore()});
const ticket=(g)=>{g.fillStyle='rgba(0,0,0,.35)';rr(g,-262,-142,540,300,26);g.fill();g.fillStyle='#fffaf0';rr(g,-270,-150,540,300,26);g.fill();g.lineWidth=6;g.strokeStyle='#1e3a6a';g.stroke();g.fillStyle='#1e3a6a';rr(g,-270,-150,540,70,26);g.fill();g.fillRect(-270,-110,540,30);
 g.fillStyle='#fff';g.font='400 46px Anton';g.textAlign='center';g.textBaseline='middle';g.fillText('PASSAGEM',0,-114);g.fillStyle='#1e3a6a';g.font='700 34px Poppins';g.fillText('BRASIL  →  ORLANDO',0,-40);g.font='700 30px Poppins';g.fillStyle='#5a6a8a';g.fillText('transporte: NAVIO',0,8);
 g.fillStyle='#e8202a';g.font='400 66px Anton';g.fillText('12 DIAS',0,72);g.font='700 26px Poppins';g.fillText('(só a ida)',0,120)};
// ================= SHOTS =================
// 1. HOOK — the phone says "Modo Navio"; pull back: Theo on a ship in the middle of the sea
S(0,'mar',(u,k,t,d)=>{const g=gest([[0,'celular','confuso'],[1.3,'celular','chocado']],t);TP(g.pose,g.face,{x:OCX+2,z:-1.6,y:DECK,sq:g.sq,nolook:true});scrSet('navio',1);attach(HPHONE,'theo','theo_celular',{k:6.9,front:.03});
 const ph=HPHONE.position.clone();const e=sstep(clamp((u-.25)/(d-.25)));camset([lerp(ph.x+.015,OCX+2.7,e),lerp(ph.y+.008,DECK+1.55,e),lerp(ph.z+.46,2.4,e)],[lerp(ph.x,OCX+2,e),lerp(ph.y,DECK+1.15,e),lerp(ph.z,-1.6,e)],lerp(38,46,e));dof(lerp(.46,4.2,e))},{creep:0,hard:true});
// 2. a whole year saving for the trip
S(2.45,'casa',(u,k,t,d)=>{const g=gest([[2.45,'comemora','muitofeliz'],[3.84,'comemora','apaixonado']],t);const m=TP(g.pose,g.face,{x:HX-.6,z:-1.2,sq:g.sq,nolook:true});const p=uvW(m,.86,.12);
 PIG.visible=true;PIG.position.set(p.x,p.y+.05,p.z+.05);PIG.rotation.set(0,-.6,.1*Math.sin(t*5));PIG.scale.setScalar(.2);
 COINS.forEach((c,i)=>{const tc=2.7+i*.35,uu=(t-tc)/.35;if(uu<0||uu>1)return;c.visible=true;c.position.set(p.x+.02,p.y+.5-uu*.38,p.z+.05);c.rotation.set(Math.PI/2,0,t*8)});
 cmv(u,d,[{p:[HX-.2,1.5,3.0],l:[HX-.55,1.45,-1.2],f:46},{p:[HX-.25,1.55,2.6],l:[HX-.55,1.5,-1.2],f:44}]);dof(4.2);spark(4.4,440,420,8)});
// 3. at the port: the trip is by ship — 12 days, one way
S(5.3,'porto',(u,k,t,d)=>{const g=gest([[5.3,'celular','feliz'],[6.85,'maoscabeca','surpreso'],[7.95,'maoscabeca','chocado']],t);TP(g.pose,g.face,{x:PORTX+2.7,z:3.4,y:1.4,sq:g.sq,nolook:true});if(g.pose==='celular'){scrSet('config',0);attach(HPHONE,'theo','theo_celular',{k:6.9,front:.03})}
 const L_=LP('aponta','muitofeliz',{x:PORTX+5.5,z:-4.4,y:DECK,look:-1});capOn(CAPT,L_,'king_aponta_muitofeliz',1.05);
 cmv(u,d,[{p:[PORTX+3.6,2.7,11.8],l:[PORTX+3.4,3.7,-3],f:48},{p:[PORTX+3.5,2.7,10.6],l:[PORTX+3.3,3.6,-3],f:46}]);dof(7.5);if(t>7.95)punch(t,7.95,.05);card2d(7.97,ticket,600);kick(t,7.97,.03,.4)},{creep:.04});
// 4. Day 1 — photo of the sea
const deckShot=(face,extra)=>(u,k,t,d)=>{const g=gest([[0,'celular',face]],t);TP('celular',face,{x:OCX+3,z:-2.0,y:DECK,nolook:true});scrSet('navio',1);attach(HPHONE,'theo','theo_celular',{k:6.9,front:.03});
 camset([OCX+3.3,DECK+1.45,2.2],[OCX+3.05,DECK+1.25,-2.0],44);dof(4.2);if(extra)extra(u,k,t,d)};
S(10.4,'mar',deckShot('muitofeliz',(u,k,t,d)=>{ov((g2,tt)=>{const a=tt-11.6;if(a<0||a>.25)return;g2.save();g2.globalAlpha=.8*(1-a/.25);g2.fillStyle='#fff';g2.fillRect(0,0,RW,RH);g2.restore()})}),{creep:.05});
// 5. Day 2 — same photo, same sea, less fun
S(12.55,'mar',deckShot('muitotriste',(u,k,t,d)=>{ov((g2,tt)=>{const a=tt-13.75;if(a<0||a>.25)return;g2.save();g2.globalAlpha=.6*(1-a/.25);g2.fillStyle='#fff';g2.fillRect(0,0,RW,RH);g2.restore()})}),{creep:.05,hard:true});
// 6. Day 7 — he named a wave
S(14.45,'mar',(u,k,t,d)=>{const g=gest([[14.45,'aponta','confuso'],[15.46,'aponta','apaixonado']],t);TP(g.pose,g.face,{x:OCX+8.2,z:1.4,y:DECK,sq:g.sq,nolook:true});
 WAVE.visible=true;WAVE.position.set(OCX-4+Math.sin(t*.8)*.8,-.3+.4*Math.sin(t*2.2),19);WAVE.scale.set(8,3.6,4);
 cmv(u,d,[{p:[OCX+10,DECK+1.8,-3],l:[OCX+3,DECK+.5,8],f:52},{p:[OCX+9.8,DECK+1.8,-2.6],l:[OCX+3,DECK+.4,8],f:50}]);dof(5.5);
 ov((g2,tt)=>{if(tt<15.6)return;const [wx,wy]=scr(new THREE.Vector3(WAVE.position.x,3.6,WAVE.position.z));tag('ESSA É A SANDRA',Math.min(RW-200,Math.max(200,wx)),wy-160,wx,wy-12,'#ffffff')})},{creep:.05});
// 7. arriving at the park... it closes in one hour
S(17.2,'parque',(u,k,t,d)=>{const x=PKX+1.2;TP('correndo','muitofeliz',{x,z:28.5-u*2.4,sh:true,nolook:true});
 PK.wheel.rotation.z=t*.25;PK.cabs.forEach((c,i)=>{const a=i/12*Math.PI*2+t*.25;c.position.set(PKX-16+Math.cos(a)*10,13+Math.sin(a)*10-.9,-18)});const cp=PK.cv.getPoint((t*.18)%1);PK.cart.visible=true;PK.cart.position.copy(cp);PK.hand.rotation.z=-t*6;
 cmv(u,d,[{p:[PKX+2.2,1.6,34],l:[PKX+.5,5.2,-12],f:52},{p:[PKX+2.1,1.7,32],l:[PKX+.5,5.5,-12],f:50}]);dof(9);
 ov((g2,tt)=>{if(tt<18.25)return;const rem=Math.max(0,3600*(1-(tt-18.25)/1.7));const hh=String(Math.floor(rem/3600)).padStart(2,'0'),mm=String(Math.floor(rem%3600/60)).padStart(2,'0'),ss=String(Math.floor(rem%60)).padStart(2,'0');
  g2.save();g2.translate(RW/2,1075);g2.textAlign='center';g2.textBaseline='middle';const W_=430;rr(g2,-W_/2,-62,W_,124,26);g2.fillStyle='rgba(20,12,24,.85)';g2.fill();g2.fillStyle='#fff';g2.font='700 28px Poppins';g2.fillText('O PARQUE FECHA EM',0,-32);g2.fillStyle=rem<600?'#ff4a4a':'#ffd23a';g2.font='400 64px Anton';g2.fillText(hh+':'+mm+':'+ss,0,18);g2.restore()})},{creep:.04});
// 8. ...and you have to go back
S(19.9,'porto',(u,k,t,d)=>{const g=gest([[19.9,'maoscabeca','chorando']],t);TP(g.pose,g.face,{x:PORTX+2.7,z:3.4,y:1.4,sq:g.sq,nolook:true});const L_=LP('aponta','muitofeliz',{x:PORTX+5.5,z:-4.4,y:DECK,look:-1});capOn(CAPT,L_,'king_aponta_muitofeliz',1.05);
 cmv(u,d,[{p:[PORTX+3.8,2.5,9.6],l:[PORTX+3.6,3.6,-3],f:48},{p:[PORTX+3.7,2.5,8.8],l:[PORTX+3.6,3.6,-3],f:46}]);dof(6);kick(t,20.0,.02,.6)},{creep:.05});
// 9. "Atenção, passageiros!" — the bus flight attendant (only line said on screen)
S(21.6,'onibus',(u,k,t,d)=>{const m=VP('aponta','muitofeliz',{x:BUSX-3.2,z:0,look:-1});capOn(CABIN,m,'fem_valentina_aponta_muitofeliz',.75,-.03);BI.cart.visible=true;BI.cart.position.set(BUSX-2.4,0,.25);BI.cart.rotation.y=Math.PI/2;
 cmv(u,d,[{p:[BUSX-6.8,1.45,.15],l:[BUSX-3.2,1.35,0],f:46},{p:[BUSX-6.3,1.45,.15],l:[BUSX-3.2,1.38,0],f:44}]);dof(3.4);kick(t,21.7,.025,.45);punch(t,21.7,.05)},{creep:.04,hard:true});
// 10. down the aisle with the trolley
S(23.25,'onibus',(u,k,t,d)=>{const vx=BUSX-1.5-u*.6;const m=VP('maos','feliz',{x:vx,z:-.1,look:-1});capOn(CABIN,m,'fem_valentina_maos_feliz',.75,-.03);BI.cart.visible=true;BI.cart.position.set(vx-.35,0,.62);BI.cart.rotation.y=Math.PI/2;
 KP('sentado','surpreso',{x:BUSX-4,z:.95,y:.2,look:1});
 cmv(u,d,[{p:[BUSX-6.5,1.5,-.25],l:[BUSX+6,1.4,.1],f:46},{p:[BUSX-6.0,1.5,-.25],l:[BUSX+6,1.4,.1],f:44}]);dof(4.6)},{creep:.04});
// 11. Theo with a juice box on the 48-hour ride to Recife
S(25.45,'onibus',(u,k,t,d)=>{const g=gest([[25.45,'sentado','triste'],[27.6,'sentado','muitotriste']],t);const m=TP(g.pose,g.face,{x:BUSX+3,z:-.95,y:.2,sq:g.sq,look:1});const p=uvW(m,.62,.62);BI.juice.visible=true;_d.copy(camera.position).sub(p).normalize();BI.juice.position.copy(p).addScaledVector(_d,.08);BI.juice.quaternion.copy(m.quaternion);BI.juice.scale.setScalar(2);
 VP('maos','feliz',{x:BUSX+.6,z:.2,look:1});capOn(CABIN,P.fem_valentina.m,'fem_valentina_maos_feliz',.75,-.03);BI.cart.visible=true;BI.cart.position.set(BUSX+1.2,0,.45);BI.cart.rotation.y=Math.PI/2;
 cmv(u,d,[{p:[BUSX+5.7,1.45,.05],l:[BUSX+3,1.0,-.85],f:50},{p:[BUSX+5.5,1.45,0],l:[BUSX+3,1.0,-.85],f:48}]);dof(2.8)},{creep:.05});
// 12. the airport became a football field
S(29.65,'aero',(u,k,t,d)=>{const kx=AIRX-8+u*3.2;KP('correndo','muitofeliz',{x:kx,z:-3,nolook:true});AP.ball.visible=true;const bu=clamp(u/d);AP.ball.position.set(kx+1.2+bu*2.5,.22+Math.abs(Math.sin(t*7))*.35,-2.6);AP.ball.rotation.z=-t*9;
 cmv(u,d,[{p:[AIRX-4,2.0,9.5],l:[AIRX-6,3.4,-14],f:48},{p:[AIRX-4.3,2.0,8.4],l:[AIRX-6,3.5,-14],f:46}]);dof(11)},{creep:.04});
// 13. the runway? a skate track
S(31.7,'aero',(u,k,t,d)=>{const on=t>32.75;const sx=AIRX+40+Math.max(0,t-32.75)*15;const m=TP('comemora','muitofeliz',{x:sx,z:0,y:.17,nolook:true,still:true,rot:-.06});m.visible=on;
 AP.skate.visible=on;AP.skate.position.set(sx,0,0);AP.skate.scale.setScalar(1.6);
 camset([AIRX+54-u*.6,1.4,8.2],[AIRX+50.5,1.6,0],50);dof(8.4);if(on)punch(t,32.75,.04)},{creep:.03});
// 14. the national team goes to the World Cup by ship... seasick green
S(34.0,'mar',(u,k,t,d)=>{const gk=eio(clamp((t-36.1)/1.4));const g=gest([[34.0,'maoscabeca','preocupado'],[36.15,'maoscabeca','chocado'],[38.06,'comemora','muitofeliz']],t);
 TP(g.pose,g.face,{x:OCX+3.2,z:.6,y:DECK,sq:g.sq,nolook:true});tint('theo',gk);const kp=t<38.06?['maoscabeca','triste']:['comemora','muitofeliz'];KP(kp[0],kp[1],{x:OCX+5.1,z:.2,y:DECK,nolook:true});tint('kevin',gk);
 BRFLAG.visible=true;BRFLAG.position.set(OCX+7.6,DECK+3.3,-1.6);BRFLAG.rotation.set(0,-.15,.03*Math.sin(t*3));BRFLAG.scale.setScalar(.85);COPASIGN.visible=true;COPASIGN.position.set(OCX+3.6,DECK+.62,-3.0);COPASIGN.scale.setScalar(.8);
 cmv(u,d,[{p:[OCX+4.9,DECK+1.9,9.4],l:[OCX+4.7,DECK+1.6,-1],f:48},{p:[OCX+4.8,DECK+1.9,8.6],l:[OCX+4.7,DECK+1.6,-1],f:46}]);dof(8.4);
 const roll=.025*Math.sin(t*1.6);CAM.roll+=roll;if(t>38.06)spark(38.2,360,560,8,'#ffdf00')},{creep:.05});
// 15. birds have the whole sky
S(39.65,'ceu',(u,k,t,d)=>{BIRDS.forEach((b,i)=>{b.visible=true;const fl=(i%3),row=Math.floor(i/3);const a=(i*0.61803)%1;b.position.set(BX_-40+((i*37)%80)+(t-39.65)*(3+fl),6+((i*13)%14)+Math.sin(t*1.3+i)*.4,-30-((i*29)%40));b.rotation.y=-Math.PI/2+.2*Math.sin(i);const f=.6*Math.sin(t*9+i);b.userData.p1.rotation.z=f;b.userData.p2.rotation.z=-f;b.scale.setScalar(1.4)});
 URU.visible=true;URU.position.set(BX_+3,3.2,-6);URU.rotation.set(0,-.4,0);URU.scale.setScalar(1.3);
 const e=sstep(clamp((t-41.6)/1.2));camset([lerp(BX_-6,BX_+7.5,e),lerp(11,4.6,e),lerp(14,4.5,e)],[lerp(BX_,BX_+3,e),lerp(13,3.8,e),lerp(-30,-6,e)],lerp(48,40,e));dof(lerp(30,10.5,e));
 if(t>42.4)tag('FÉRIAS',RW/2+120,600,RW/2+40,760,'#ffd23a')},{creep:.03});
// 16. the phone changed: no airplane mode...
S(44.7,'mar',(u,k,t,d)=>{TP('celular',t<47.6?'confuso':'chocado',{x:OCX+3,z:-2.0,y:DECK,nolook:true});scrSet(t<47.6?'config':'navio',clamp((t-47.75)/.45));attach(HPHONE,'theo','theo_celular',{k:6.9,front:.03});
 const ph=HPHONE.position.clone();cmv(u,d,[{p:[ph.x+.08,ph.y+.03,ph.z+.62],l:[ph.x,ph.y,ph.z],f:40},{p:[ph.x+.06,ph.y+.02,ph.z+.5],l:[ph.x,ph.y,ph.z],f:38}]);dof(.55);if(t>47.65)punch(t,47.65,.04)},{creep:.02,hard:true});
// 17. ...it takes 12 days to switch off
S(49.15,'mar',(u,k,t,d)=>{const g=gest([[49.15,'celular','irritado'],[50.4,'celular','bravo']],t);TP(g.pose,g.face,{x:OCX+3,z:-2.0,y:DECK,sq:g.sq,nolook:true});scrSet('desligando',clamp((t-49.2)/2.2));attach(HPHONE,'theo','theo_celular',{k:6.9,front:.03});
 const ph=HPHONE.position.clone();cmv(u,d,[{p:[OCX+3.4,DECK+1.4,1.6],l:[OCX+3.05,DECK+1.2,-2],f:44},{p:[ph.x+.1,ph.y+.05,ph.z+.9],l:[ph.x,ph.y,ph.z],f:40}]);dof(lerp(3.6,.9,clamp(u/d)))},{creep:.02});
// 18. CTA — back on deck, phone in hand, the captain waves; the end flows into the opening shot
S(51.85,'mar',(u,k,t,d)=>{TP('celular',t<53.0?'otimista':'confuso',{x:OCX+2,z:-1.6,y:DECK,nolook:true});scrSet('navio',1);attach(HPHONE,'theo','theo_celular',{k:6.9,front:.03});
 const L_=LP('aponta','muitofeliz',{x:OCX+.4,z:-2.0,y:DECK,look:1,flip:true});capOn(CAPT,L_,'king_aponta_muitofeliz',1.05);
 const ph=HPHONE.position.clone();const e=sstep(clamp((u-1.6)/(d-1.6-.15)));camset([lerp(OCX+2.7,ph.x+.015,e),lerp(DECK+1.55,ph.y+.008,e),lerp(2.4,ph.z+.46,e)],[lerp(OCX+1.6,ph.x,e),lerp(DECK+1.15,ph.y,e),lerp(-1.6,ph.z,e)],lerp(46,38,e));dof(lerp(4.2,.46,e));
 ov((g2,tt)=>{if(tt<52.0||tt>54.0)return;const s=eob(clamp((tt-52.0)/.3));g2.save();g2.translate(RW/2,330);g2.scale(s,s);g2.textAlign='center';g2.textBaseline='middle';g2.font='400 50px Anton';const W_=g2.measureText('COMENTE: NAVIO').width+56;rr(g2,-W_/2,-38,W_,76,38);g2.fillStyle='#e8202a';g2.fill();g2.lineWidth=6;g2.strokeStyle='#fff';g2.stroke();g2.fillStyle='#fff';g2.fillText('COMENTE: NAVIO',0,3);g2.restore()})},{creep:0});
