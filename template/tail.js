// ---------- timeline ----------
SHOTS.sort((a,b)=>a.t0-b.t0);
const shots=SHOTS.map((s,i)=>{const to=i+1<SHOTS.length?SHOTS[i+1].t0:DUR+1;return {from:s.t0,to,fade:0,zoom:{start:1,creep:0},
 camera(t,k){for(const id in P){P[id].m.visible=false;P[id].sh.visible=false}
  CAM={p:[0,1.6,5],l:[0,1.4,0],f:40,roll:0,focus:3,tint:[1,1,1],sat:1};const d=to-s.t0;s.fn(t-s.t0,k,t,d);
  camera.position.set(...CAM.p);camera.up.set(0,1,0);camera.lookAt(...CAM.l);camera.rotateZ(CAM.roll);
  this.zoom={start:Math.tan(LENS/2*Math.PI/180)/Math.tan(CAM.f/2*Math.PI/180),creep:0};L.setFocus(CAM.focus||3);
}}});
const WC=await (await fetch('/scene/caps_words.json')).json();
function caption(g,t){let q=null;for(let j=0;j<WC.length;j++){const c=WC[j],nx=j+1<WC.length?WC[j+1].a-.02:1e9;if(t>=c.a-.04&&t<Math.min(c.b+.25,nx))q=c}
 g.save();g.globalAlpha=.55;g.font='800 24px Poppins';g.textAlign='left';g.textBaseline='top';g.fillStyle='#fff';g.shadowColor='rgba(0,0,0,.6)';g.shadowBlur=6;g.fillText(MARCA,30,40);g.restore();
 if(!q)return;const pop=1+.14*Math.max(0,1-(t-q.a)/.1);g.save();g.translate(RW/2,RH*.72);g.scale(pop,pop);g.font='800 64px Poppins';g.textBaseline='middle';g.lineJoin='round';
 const ws=q.w,sp=g.measureText(' ').width,wd=ws.map(w=>g.measureText(w).width),tot=wd.reduce((a,b)=>a+b,0)+sp*(ws.length-1);let x=-tot/2;
 ws.forEach((w,i)=>{g.textAlign='left';g.shadowColor='rgba(0,0,0,.55)';g.shadowBlur=16;g.shadowOffsetY=6;g.lineWidth=15;g.strokeStyle='#120a16';g.strokeText(w,x,0);g.shadowColor='transparent';g.fillStyle=(q.k&&q.k[i])?'#ffd23a':'#ffffff';g.fillText(w,x,0);x+=wd[i]+sp});g.restore()}
function post(g){const tn=CAM.tint||[1,1,1],sat=CAM.sat??1;
 if(tn.some(v=>Math.abs(v-1)>.01)){const mx=Math.max(...tn);g.save();g.globalCompositeOperation='multiply';g.globalAlpha=.85;g.fillStyle=`rgb(${tn.map(v=>Math.round(255*v/mx)).join(',')})`;g.fillRect(0,0,RW,RH);g.restore()}
 if(sat<.98){g.save();g.globalCompositeOperation='saturation';g.globalAlpha=1-sat;g.fillStyle='#808080';g.fillRect(0,0,RW,RH);g.restore()}
 g.save();const vg=g.createRadialGradient(RW/2,RH*.45,RH*.3,RW/2,RH*.5,RH*.75);vg.addColorStop(0,'rgba(20,8,30,0)');vg.addColorStop(1,'rgba(20,8,30,.35)');g.fillStyle=vg;g.fillRect(0,0,RW,RH);g.restore()}
L.play({seconds:DUR,fps:FPS,fade:0,shots,captions:[],world(t){}});
const rf=window.renderFrame;let F0=null;
const WHIP=.13;let WTMP=null;
function whip(g,t){if(typeof NOWHIP!=='undefined')return;let best=1e9,dir=1;SHOTS.forEach((s,i)=>{if(i===0||(s.o&&s.o.hard))return;const d=t-s.t0;if(Math.abs(d)<Math.abs(best)){best=d;dir=i%2?1:-1}});if(Math.abs(best)>WHIP)return;const k=1-Math.abs(best)/WHIP;
 if(!WTMP){WTMP=document.createElement('canvas');WTMP.width=RW;WTMP.height=RH}const w=WTMP.getContext('2d');w.clearRect(0,0,RW,RH);w.drawImage(window.FRAME,0,0);g.save();const n=7,len=k*RW*.09;for(let i=1;i<=n;i++){g.globalAlpha=.22;g.drawImage(WTMP,dir*len*i/n,0)}g.restore()}
async function drawF(f){const t=f/FPS;T_NOW=t;OV=[];await rf(f);if(typeof COLCHECK!=='undefined')COLCHECK(t);const g=window.FRAME.getContext('2d');post(g);whip(g,t);const s=1;g.save();g.scale(s,s);for(const fn of OV)fn(g,t,1);g.restore();caption(g,t)}
window.renderFrame=async f=>{const t=f/FPS,LP=.7;
 if(t>DUR-LP){if(!F0){await drawF(0);F0=document.createElement('canvas');F0.width=RW;F0.height=RH;F0.getContext('2d').drawImage(window.FRAME,0,0)}
  await drawF(f);const g=window.FRAME.getContext('2d');g.globalAlpha=eio((t-(DUR-LP))/LP);g.drawImage(F0,0,0);g.globalAlpha=1}
 else await drawF(f)};
