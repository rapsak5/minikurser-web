/* ============================================================
   ODDEREN REDDER HAVET · engine.js
   Den generelle baneafvikler. Kører alle baner ud fra data i
   levels.js og temaer i worlds/. Øvebanens script ligger i tutorial.js
   og bruger de samme ting, fangbokse, HUD og tegning.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD;
const {W,H,AW,AH,a,b,R,rr,mod,clamp,rng,ell,gradV,draw,mkc,DARK,YEL,GOLD,GREEN,RED,T,P,frame,icon,ic,Z,btn,measure,wrap,st,save,sfx,say,voiceOK,nm,nmSay,go,blit,OX,SPAWN_X,LEAD,COL}=OD;
const S=n=>OD.S(n,g&&g.T);
const LY=[62,94,126],CAP=12,GROUND_Y=152;
const TITLE_W={c:'#ffffff',o:'#151a3c',ow:3,sh:3,b:2};
let g=null;

/* ---------- temaer ----------
   OD.theme('id',{...}) registrerer et tema. Se README og src/worlds/ for felterne. */
const THEMES=OD.THEMES={};
OD.theme=(id,def)=>{def.id=id;THEMES[id]=def};
/* små byggeklodser til temaer */
const K=OD.K={
 sky:(x,stops,h=39)=>gradV(x,0,0,AW,h,stops.map((c,i)=>[i/(stops.length-1),c])),
 water:(x,stops,y0=39,y1=152)=>gradV(x,0,y0,AW,y1-y0,stops.map((c,i)=>[i/(stops.length-1),c])),
 rays:(x,list,y0=40,y1=152,alpha=.06)=>OD.rays(x,list,y0,y1,alpha),
 sand:(x,stops,seed=41,w=320,h=30)=>{gradV(x,0,0,w,h,stops.map((c,i)=>[i/(stops.length-1),c]));const r=rng(seed);for(let i=0;i<70;i++){x.fillStyle=r()<.5?'rgba(255,255,255,.22)':'rgba(0,0,0,.2)';x.fillRect(r()*w|0,2+(r()*(h-3)|0),1+(r()*2|0),1)}x.fillStyle='rgba(255,255,255,.3)';x.fillRect(0,0,w,1)}
};
/* totter af græs eller tang på bunden, der vajer. scale gør dem højere (bruges til fremdrift) */
K.tufts=(seed,cols=['#3f9a50','#2f7a44'],hmin=7,hvar=13)=>{const r=rng(seed),out=[];for(let tuft=0;tuft<16;tuft++){const bx=tuft*40+r()*20;const n=4+(r()*5|0);for(let i=0;i<n;i++)out.push({x:bx+r()*14,h:hmin+(r()*hvar|0),ph:r()*6,c:r()<.5?cols[0]:cols[1]})}return out};
K.drawTufts=(ctx,g,list,scale=1,baseY=152)=>{for(const bl of list){const bx=mod(bl.x-g.dist,640)-20;if(bx>AW+4)continue;const h=Math.max(1,Math.round(bl.h*scale));for(let s=0;s<h;s++)R(ctx,bx+Math.round(Math.sin(g.t*1.8+bl.ph+s*.25)*s/h*2.4),baseY-s,1,1,bl.c)}};
/* farve mellem to hex-farver, t fra 0 til 1 */
K.mix=(c1,c2,t)=>{const A=OD.hex(c1),B=OD.hex(c2);return'rgb('+A.map((v,i)=>Math.round(v+(B[i]-v)*t)).join(',')+')'};
const DEFAULT={id:'default',bg(x){K.sky(x,['#97bcd6','#dceef6']);K.water(x,['#46b0cc','#2a8ebc','#1c6ca4','#134a82'])},ground:{h:30,make(x){K.sand(x,['#c6b582','#b3a06c','#8f7f56'])}}};
function themeCache(Th){if(Th._c)return Th._c;const c={};
 c.bg=draw(AW,AH,x=>{if(Th.bg)Th.bg(x);else DEFAULT.bg(x)});
 c.layers=(Th.layers||[]).map(l=>l.make?{c:draw(l.w||AW,l.h||AH,l.make),speed:l.speed||.5,y:l.y||0,w:l.w||AW}:{draw:l.draw,speed:l.speed||.5});
 const gr=Th.ground===false?null:(Th.ground||DEFAULT.ground);c.ground=gr?{c:draw(AW,gr.h||30,gr.make),y:AH-(gr.h||30),speed:gr.speed||1}:null;
 c.surf=[0,1].map(k=>draw(AW+9,2,x=>{for(let i=0;i<AW+9;i++){const on=mod(i,9)<5;R(x,i,on?0:1,1,1,'#e9f9ff')}}));
 return Th._c=c}
const surfY=()=>g.T.surfaceY===undefined?39:g.T.surfaceY;

/* ---------- start af en bane ---------- */
function newGame(li){const L=OD.LEVELS[li],Th=THEMES[L.theme]||DEFAULT,W0=OD.WORLDS[L.w];
 g={li,L,T:Th,col:Th.col||W0.col,t:0,dist:0,spd:L.speed[0],lane:1,y:LY[1],hearts:3,blink:0,shells:0,plast:0,meter:0,score:0,objs:[],parts:[],floats:[],
  inv:0,whirl:0,ready:false,paused:false,quiz:null,result:null,retry:null,toast:'',toastT:0,lost:0,freed:0,eaten:0,keys:0,leak:0,exitX:0,shake:0,bub:0,
  rnd:rng((L.seed||1)*101+7),phase:'intro',phaseT:0,guideT:0,progress:0,boss:null,friend:null,friendT:0,sweep:null,easyN:0,
  tot:{plast:0,trap:0,food:0,key:0},fish:[{x:60,y:70,v:30},{x:210,y:112,v:26},{x:300,y:56,v:34}]};
 themeCache(Th);
 if(L.script){g.tut=OD.TUTORIALS[L.script](g);g.tut.start()}
 else{g.built=OD.buildLevel(L);g.spawns=g.built.spawns.slice();g.si=0;g.endX=g.built.endX;Object.assign(g.tot,g.built.tot);
  if(L.boss){const kk={key:'key',plast:'plast',trap:'trap'}[L.boss.need];g.tot[kk]+=L.boss.goal}
  if(L.chase)g.gap=L.chase.start;
  g.cp=snap(0,150);g.cpI=0;
  say('Klar'+(nmSay()?', '+nmSay():'')+'? '+(L.say||''))}
 return g}
function snap(x,dist){let si=0;while(si<g.spawns.length&&g.spawns[si].x<=x)si++;
 return{x,dist,si,n:g.spawns.length,plast:g.plast,shells:g.shells,freed:g.freed,eaten:g.eaten,keys:g.keys,leak:g.leak,score:g.score,meter:g.meter,tries:0,boss:g.boss?g.boss.hp:-1}}

/* ---------- missioner ---------- */
function mission(){const L=g.L,m=L.mission;if(!m)return{count:0,goal:1,p:1,ok:true,type:'none'};
 const key={collect:'plast',stopLeak:'plast',free:'trap',eat:'food'}[m.type]||'plast';
 const count={plast:g.plast,trap:g.freed,food:g.eaten}[key],tot=g.tot[key];
 const goal=Math.max(1,m.goal<=1?Math.ceil(m.goal*tot):m.goal);
 const r={type:m.type,count,goal,p:clamp(count/goal,0,1),tot};
 if(m.type==='stopLeak'){r.maxLeak=Math.max(1,(m.maxLeak||.3)<=1?Math.floor((m.maxLeak||.3)*g.tot.plast):m.maxLeak);r.leak=g.leak;r.ok=count>=goal&&g.leak<=r.maxLeak}else r.ok=count>=goal;
 return r}

/* ---------- ting i banen ---------- */
const praise=s=>{g.toast=s;g.toastT=1.5};
function spark(x,y,c,n=6){for(let i=0;i<n;i++){const an=Math.random()*6.28,v=20+Math.random()*40;g.parts.push({x,y,vx:Math.cos(an)*v,vy:Math.sin(an)*v,life:.4+Math.random()*.3,c})}}
function floatTxt(x,y,s,c){g.floats.push({x,y,s,c:c||YEL,t:0})}
function mkPlast(name,lane,x,vx){const s=S(name);return{k:'plast',s,x,y:LY[lane],w:s.width,h:s.height,ph:g.rnd()*6,vx:vx||0,lane}}
function mkHaz(type,lane,x,vx){const d=OD.HAZ[type]||{},s=S(d.spr||type);return{k:'haz',type,s,x,y:LY[lane],by:LY[lane],w:s.width,h:s.height,ph:g.rnd()*6,lanes:[lane],vx:vx||0,bob:d.move==='bob'}}
function mkBarrier(type,top,lanes,x){const d=OD.HAZ[type]||{},s=S((d.barrier||type)+(top?'Top':'Bot')+lanes.length);
 return top?{k:'haz',type,barrier:true,s,x,w:s.width,ny:39,y0:39,y1:LY[lanes[lanes.length-1]]+14,lanes}
           :{k:'haz',type,barrier:true,s,x,w:s.width,ny:GROUND_Y-s.height,y0:LY[lanes[0]]-17,y1:GROUND_Y,lanes}}
function mkChase(type,lanes){const d=OD.HAZ[type]||OD.HAZ.trawl,s=S(d.spr||type);sfx.warn();return{k:'haz',type,chase:true,state:'warn',t:0,warn:d.warn||1.6,v:d.v||95,s,x:-s.width-10,w:s.width,h:s.height,lanes}}
function mkTrap(animal,wrapName,lane,x,vx){const A=OD.ANIMALS[animal]||OD.ANIMALS.crab,s=S(A.spr);const small=s.width<=16&&s.height<=14;const w=small?22:s.width+10,h=small?20:s.height+10;
 return{k:'trap',animal,A,as:s,wrap:wrapName?S(wrapName):(small?S('bundle'):OD.bundleFor(w,h)),x,y:LY[lane],w,h,ph:0,vx:vx||0,lane}}
function spawn(s){const x=SPAWN_X-(g.dist-s.at);let o=null;
 if(s.k==='plast')o=mkPlast(s.s,s.lane,x,s.vx);
 else if(s.k==='shell'){o={k:'shell',s:S(s.pink?'shellP':'shell'),x,y:LY[s.lane],w:9,h:8,ph:s.x*.1,vx:s.vx,lane:s.lane}}
 else if(s.k==='haz'){if(g.sweep&&!s.chase)return;if(g.cp.tries>=4||(g.cp.tries>=2&&(g.easyN++%2)))return;   /* hjælp: efter to forsøg samme sted udgår hver anden fare, efter fire udgår alle til næste checkpoint */
  o=s.chase?mkChase(s.type,s.lanes):s.barrier?mkBarrier(s.type,s.top,s.lanes,x):mkHaz(s.type,s.lane,x,s.vx)}
 else if(s.k==='trap')o=mkTrap(s.animal,s.wrap,s.lane,x,s.vx);
 else if(s.k==='food'||s.k==='key'){const sp=S(s.s);o={k:s.k,s:sp,x,y:LY[s.lane],w:sp.width,h:sp.height,ph:s.x*.1,vx:s.vx,lane:s.lane}}
 else if(s.k==='quiz')o={k:'quiz',x,y:LY[s.lane],w:16,h:16,ph:0,lane:s.lane};
 else if(s.k==='cp')o={k:'cp',x,wx:s.x,w:9,h:16};
 if(o){if(s.boss)o.boss=true;g.objs.push(o)}}
function boxOf(o){if(o.barrier)return[o.x+2,o.y0,o.x+o.w-2,o.y1];if(o.chase)return[o.x+4,LY[o.lanes[0]]-10,o.x+o.w-2,LY[o.lanes[o.lanes.length-1]]+10];return[o.x+1,o.y-o.h/2+1,o.x+o.w-1,o.y+o.h/2-1]}

function bossHit(o,kind){const B=g.boss;if(!B||B.win||!o.boss||g.L.boss.need!==kind)return;B.hp++;B.flash=.3;if(B.hp>=B.goal){B.win=.0001;sfx.win();praise(g.L.boss.winTxt||'SÅDAN!');say(g.L.boss.winSay||'');for(const h of g.objs){if(h.k==='haz')h.fly=true;else if(h.k==='plast'||h.k==='shell')h.suck=true}}}
function collectPlast(o,byWhirl){o.dead=true;g.plast++;g.score+=50;if(!byWhirl)g.meter=Math.min(CAP,g.meter+1);if(g.tut)g.tut.onPlast(o,byWhirl);
 if(g.L.chase)g.gap=Math.min(1,g.gap+g.L.chase.plast);bossHit(o,'plast');
 floatTxt(o.x,o.y-8,'+50');spark(o.x+4,o.y,'#dff4ff',5);sfx.pick()}
function collectShell(o,quiet){o.dead=true;g.shells++;g.score+=10;if(!quiet)floatTxt(o.x,o.y-8,'+10','#ffb85a');sfx.shell();if(g.tut&&!quiet)g.tut.onShell(o)}
function freeTrap(o){o.dead=true;g.freed++;g.score+=200;floatTxt(o.x,o.y-12,'+200');spark(o.x+10,o.y,'#d6c8a0',14);sfx.free();praise(o.A.txt||'FRI!');say(o.A.say||'');
 g.objs.push({k:'free',A:o.A,s:o.as,x:o.x+5,y:o.y,w:o.as.width,h:o.as.height,t:0});bossHit(o,'trap');if(g.tut)g.tut.onFree(o)}
function hurt(){if(g.inv>0)return;g.hearts--;g.lost++;g.inv=1.8;g.blink=1.8;g.shake=.3;sfx.hit();spark(OX+10,g.y,'#ff6a7a',8);
 if(g.L.chase)g.gap=Math.max(0,g.gap-g.L.chase.hit);
 if(g.hearts<=0){if(g.tut)g.tut.onZero();else{g.retry={t:0};praise('PRØV IGEN');say('Prøv igen. Du kan godt!');g.objs.forEach(h=>{if(h.k==='haz')h.fly=true})}}}
/* ingen hård game over: hjerterne fyldes, og man starter fra sidste checkpoint */
function restore(){const c=g.cp;c.tries++;g.retry=null;g.hearts=3;g.objs=[];g.dist=c.dist;g.spawns.length=c.n;g.si=c.si;g.easyN=0;g.sweep=null;g.friend=null;
 g.plast=c.plast;g.shells=c.shells;g.freed=c.freed;g.eaten=c.eaten;g.keys=c.keys;g.leak=c.leak;g.score=c.score;g.meter=c.meter;g.ready=g.meter>=CAP;g.whirl=0;g.inv=1.5;g.blink=1.5;
 if(g.L.chase)g.gap=g.L.chase.start;if(g.boss){g.boss.hp=Math.max(0,c.boss);g.boss.endX=0}}

function laneMove(d){if(!playing()||g.phase==='out'||g.retry)return;if(g.tut&&!g.tut.canMove())return;const n=clamp(g.lane+d,0,2);if(n!==g.lane){g.lane=n;if(g.tut)g.tut.onLane(n);sfx.move()}}
function doWhirl(){if(!playing()||!g.ready||g.whirl>0)return;g.whirl=.0001;g.ready=false;g.inv=1.6;sfx.whirl();if(g.tut)g.tut.onWhirl();for(const o of g.objs){if(o.k==='plast'||o.k==='shell')o.suck=true;else if(o.k==='haz')o.fly=true}}
function openQuiz(){g.quiz={pick:-1,done:false,t:0};sfx.ui();say(g.L.quiz.say)}
function answer(i){const q=g.quiz,Q=g.L.quiz;if(!q||q.done)return;q.pick=i;q.done=true;q.right=i===Q.ok;if(q.right){g.hearts=Math.min(5,g.hearts+1);g.score+=100;sfx.ok();say(Q.sayOk)}else{sfx.bad();say(Q.sayNo+(i===0&&Q.sayBag?Q.sayBag:''))}}
function closeQuiz(){g.quiz=null;if(g.tut)g.tut.onQuizClose()}
/* stjerner: 1 for at gennemføre, 1 for missionen, 1 for at miste højst ét hjerte */
function finish(){const m=mission(),crit=[true,g.tut?true:m.ok,g.lost<=1],stars=crit.filter(Boolean).length;g.result={stars,crit,t:0,m};
 st.prog[g.li]=Math.max(st.prog[g.li]|0,stars);st.plast+=g.plast;st.shells+=g.shells;st.freed+=g.freed;save();sfx.win();
 say('Bane klaret! Du fik '+(stars===1?'én stjerne.':stars+' stjerner.')+(g.L.didSay?' Vidste du? '+g.L.didSay:''))}
const playing=()=>OD.scr==='play'&&g&&!g.paused&&!g.quiz&&!g.result;
function backToMap(){st.sel=Math.min(8,g?g.li:0);go('map')}
function again(){const li=g.li;go('play',()=>newGame(li))}
function next(){if(g.li>=8){go('end');return}const li=g.li+1;st.sel=li;go('play',()=>newGame(li))}

/* ---------- boss ---------- */
function bossStart(){const D=g.L.boss;g.phase='boss';g.phaseT=0;g.boss={hp:0,goal:D.goal,t:0,win:0,endX:0,flash:0,rnd:rng((g.L.seed||1)*31+5),pi:0};
 g.cp=snap(1e9,g.dist-40);g.cp.si=g.spawns.length;g.cp.boss=0;sfx.warn();praise(D.name);say(D.say||'')}
function bossFeed(){const B=g.boss,D=g.L.boss;if(B.win||g.si<g.spawns.length)return;
 const Lb=Object.assign({},g.L,{haz:D.haz||g.L.haz,remap:D.remap||{},animals:D.animals||g.L.animals,gap:D.gap==null?4:D.gap,speed:[g.L.speed[1],g.L.speed[1]]});
 const items=[];for(let i=0;i<3;i++)items.push(D.patterns[B.pi++%D.patterns.length]);
 const x0=Math.max(g.dist+LEAD+COL*2,B.endX);const r=OD.buildSection(Lb,items,x0,1,B.rnd,{boss:true});B.endX=r.endX;for(const s of r.spawns)g.spawns.push(s)}

/* ---------- opdatering ---------- */
function runLevel(dt){const L=g.L;g.phaseT+=dt;if(g.guideT>0)g.guideT-=dt;
 if(g.phase==='intro'){if(g.phaseT>3){g.phase='run';g.phaseT=0;g.guideT=7;if(L.mission)say(L.mission.say)}}
 if(g.phase==='out'){if(g.phaseT>.3)g.exitX+=dt*150;if(g.phaseT>2){finish();return false}return}
 if(!(g.boss&&g.boss.win))while(g.si<g.spawns.length&&g.dist>=g.spawns[g.si].at){const s=g.spawns[g.si++];if(s.x>g.cp.x||g.cp.x>=1e9)spawn(s)}
 if(g.phase==='run'&&g.si>=g.spawns.length&&g.dist>g.endX){if(L.boss)bossStart();else{g.phase='out';g.phaseT=0}}
 if(g.phase==='boss'){const B=g.boss;B.t+=dt;if(B.flash>0)B.flash-=dt;bossFeed();if(B.win){B.win+=dt;if(B.win>2.4){g.phase='out';g.phaseT=0}}}
 /* jagt: afstanden til det, der jager. Rød afstand giver et fej i odderens bane, aldrig game over */
 if(L.chase&&g.phase==='run'){const C=L.chase;g.gap=Math.min(1,g.gap+C.regen*dt);
  if(g.gap<=C.red&&!g.sweep&&g.inv<=.6&&g.cp.tries<4){for(const h of g.objs)if(h.k==='haz'&&!h.chase)h.fly=true;const o=mkChase(L.haz.T||'trawl',[g.lane]);o.sweep=true;g.objs.push(o);g.sweep=o;say('Pas på trawlet! Skift bane.')}
  if(g.sweep&&g.sweep.dead){g.sweep=null;g.gap=C.reset}}
 /* en ven svømmer med og samler plastik i en anden bane */
 if(L.friend&&g.phase==='run'){const Fd=L.friend;g.friendT+=dt;let F=g.friend;
  if(!F&&g.friendT>=Fd.every){const c=g.objs.filter(o=>o.k==='plast'&&o.lane!==g.lane&&o.x>150);if(c.length){F=g.friend={lane:c[0].lane,y:LY[c[0].lane],x:-60,t:0,re:0};g.friendT=0;say('Din ven hjælper med at samle.')}}
  if(F){F.t+=dt;F.re-=dt;const leaving=F.t>Fd.stay;F.x+=((leaving?-70:OX-34)-F.x)*Math.min(1,dt*2.2);
   if(F.re<=0&&!leaving){F.re=1;const c=g.objs.filter(o=>o.k==='plast'&&o.lane!==g.lane&&o.x>F.x+30&&!o.suck).sort((p,q)=>p.x-q.x)[0];if(c)F.lane=c.lane}
   F.y+=(LY[F.lane]-F.y)*Math.min(1,dt*10);
   if(!leaving)for(const o of g.objs)if(o.k==='plast'&&!o.dead&&!o.suck&&Math.abs(o.y-F.y)<9&&o.x<F.x+50&&o.x+o.w>F.x+20)collectPlast(o,true);
   if(leaving&&F.x<-55)g.friend=null}}
 g.progress=mission().p}

function update(dt){
 if(!g)return;if(g.paused||g.quiz||g.result){if(g.quiz)g.quiz.t+=dt;if(g.result)g.result.t+=dt;return}
 g.t+=dt;if(g.inv>0)g.inv-=dt;if(g.blink>0)g.blink-=dt;if(g.toastT>0)g.toastT-=dt;if(g.shake>0)g.shake-=dt;
 if(g.retry){g.retry.t+=dt;if(g.retry.t>1.6)restore();return}
 const L=g.L;
 const target=g.tut?g.tut.speed():g.phase==='out'?130:OD.speedAt(L,g.dist,g.endX)*(g.whirl>0?.5:1);
 g.spd+=(target-g.spd)*Math.min(1,dt*3);
 const dx=g.spd*dt;g.dist+=dx;
 g.y+=(LY[g.lane]-g.y)*Math.min(1,dt*14);
 if(g.tut){if(g.tut.update(dt)===false)return}else{if(runLevel(dt)===false)return;if(!g.ready&&g.meter>=CAP&&g.whirl<=0&&g.phase!=='out'){g.ready=true;sfx.ok();say('Måleren er fuld! Tryk på hvirvlen.')}}
 if(g.whirl>0){g.whirl+=dt;g.meter=CAP*Math.max(0,1-g.whirl/.9);if(g.whirl>1.1){g.whirl=0;g.meter=0;for(const o of g.objs)if(o.k==='plast'&&!o.dead)collectPlast(o,true);praise('HAVET ER RYDDET!');if(g.tut)g.tut.onWhirlEnd()}}
 /* objekter. Farer har en mindre fangboks og ting man samler en større, så små fingre har lidt luft */
 const ob=[OX-8,g.y-5,OX+20,g.y+5];
 for(const o of g.objs){
  if(o.suck){o.x+=(OX-o.x)*Math.min(1,dt*5);o.y+=(g.y-o.y)*Math.min(1,dt*5);if(Math.abs(o.x-OX)<12&&Math.abs(o.y-g.y)<10){if(o.k==='plast')collectPlast(o,true);else collectShell(o,true)}continue}
  if(o.fly){o.x+=dt*150;if(o.barrier){o.ny-=dt*140;o.y0-=dt*140;o.y1-=dt*140}else if(!o.chase){o.y-=dt*120;o.by=o.y}if(o.x>AW+30)o.dead=true;continue}
  if(o.chase){if(o.state==='warn'){o.t+=dt;if(o.t>=o.warn)o.state='run';continue}o.x+=o.v*dt;if(o.x>AW+20){o.dead=true;continue}}
  else o.x-=dx+(o.vx||0)*dt;
  if(o.k==='free'){o.t+=dt;if(o.A&&o.A.free==='swim'){o.x+=dt*(g.spd+46);o.y-=dt*10}else{o.y=Math.min(146,o.y+dt*50);if(o.y>=146)o.x+=dt*(g.spd+26)}if(o.t>4)o.dead=true;continue}
  if(o.bob)o.y=o.by+Math.sin(g.t*2+o.ph)*3;
  if(o.x+o.w<-24){o.dead=true;continue}
  if(o.k==='cp'){if(!o.hit&&o.x<OX){o.hit=true;g.cp=snap(o.wx,o.wx-300);g.cpI++;sfx.cp();floatTxt(o.x,120,'OK',GREEN)}continue}
  if(o.k==='plast'&&!o.missed&&o.x+o.w<OX-26){o.missed=true;g.leak++;if(g.L.mission&&g.L.mission.type==='stopLeak')sfx.leak()}
  const bb=boxOf(o),pd=o.k==='haz'?-3:3;
  if(bb[0]-pd<ob[2]&&bb[2]+pd>ob[0]&&bb[1]-pd<ob[3]&&bb[3]+pd>ob[1]){
   if(o.k==='plast')collectPlast(o);
   else if(o.k==='shell')collectShell(o);
   else if(o.k==='haz')hurt();
   else if(o.k==='trap')freeTrap(o);
   else if(o.k==='food'){o.dead=true;g.eaten++;g.score+=50;floatTxt(o.x,o.y-8,'+50',GREEN);spark(o.x+6,o.y,'#c89ae0',8);sfx.eat()}
   else if(o.k==='key'){o.dead=true;g.keys++;g.score+=50;floatTxt(o.x,o.y-8,'+50');spark(o.x+4,o.y,YEL,8);sfx.pick();bossHit(o,'key')}
   else if(o.k==='quiz'){o.dead=true;spark(o.x+8,o.y,YEL,10);openQuiz()}}
 }
 g.objs=g.objs.filter(o=>!o.dead);
 g.bub-=dt;if(g.bub<=0){g.bub=.22;g.parts.push({x:OX-22+g.exitX,y:g.y+2,vx:-18,vy:-14-Math.random()*10,life:.9,c:'#d8f4ff',bub:true})}
 for(const p of g.parts){p.x+=p.vx*dt;p.y+=p.vy*dt;p.life-=dt}g.parts=g.parts.filter(p=>p.life>0);
 for(const f of g.floats)f.t+=dt;g.floats=g.floats.filter(f=>f.t<.9);
 for(const f of g.fish){f.x+=(f.v-g.spd*.3)*dt;if(f.x>AW+20){f.x=-30-Math.random()*60;f.y=52+Math.random()*80}}
}

/* ---------- tegning af banen ---------- */
function drawWorld(t){const Th=g.T,C=themeCache(Th),sy=surfY();
 a.drawImage(C.bg,0,0);
 for(const l of C.layers){const off=g.dist*l.speed;if(l.draw){l.draw(a,off,g,t);continue}const x0=-Math.round(mod(off,l.w));for(let x=x0;x<AW;x+=l.w)a.drawImage(l.c,x,l.y)}
 if(Th.fish!==false){const fs=Th.fish||['fish'];g.fish.forEach((f,i)=>{const s=S(fs[i%fs.length]);a.drawImage(s,Math.round(f.x),Math.round(f.y));if(s.width<12)a.drawImage(s,Math.round(f.x)-11,Math.round(f.y)+5)})}
 if(C.ground){const gx=-Math.round(mod(g.dist*C.ground.speed,AW));a.drawImage(C.ground.c,gx,C.ground.y);a.drawImage(C.ground.c,gx+AW,C.ground.y)}
 if(Th.drawProgress)Th.drawProgress(a,g.progress,g,t);
 if(Th.back)Th.back(a,g,t);
 if(Th.motes){const m=Th.motes,r=rng(m.seed||19);for(let i=0;i<(m.n||20);i++){const px=mod(r()*AW-g.dist*(m.drift==null?.6:m.drift)*(.5+r()),AW),py=(sy||0)+2+mod(r()*200+g.t*(m.vy||-6)*(.5+r()),GROUND_Y-(sy||0)-4);a.fillStyle=m.col||'rgba(255,255,255,.4)';a.fillRect(px|0,py|0,1,1)}}
 if(sy!=null)a.drawImage(C.surf[0],-mod(g.t*9|0,9),sy-1);
 if(OD.XMAS&&sy)OD.drawSnow(a,g.t,sy-1);
 if(g.L.chase){const s=S('trawlBack');a.drawImage(s,Math.round(-s.width+7+(1-g.gap)*24+Math.sin(g.t*3)*1.5),sy||39)}
 if(g.boss&&!g.tut)drawBoss(t);
 for(const o of g.objs){const x=Math.round(o.x);
  if(o.barrier)a.drawImage(o.s,x,Math.round(o.ny));
  else if(o.chase){if(o.state==='run')for(const l of o.lanes)a.drawImage(o.s,x,Math.round(LY[l]-o.h/2))}
  else if(o.k==='trap'){const y=Math.round(o.y+Math.sin(g.t*3)*1.5);a.drawImage(o.wrap,x,y-(o.h>>1));a.drawImage(o.as,x+((o.w-o.as.width)>>1),y-(o.as.height>>1)+((g.t*6|0)%2));if((g.t*4|0)%2){R(a,x+o.w-3,y-(o.h>>1)-2,1,5,YEL);R(a,x+o.w-5,y-(o.h>>1),5,1,YEL)}}
  else if(o.k==='free'){a.drawImage(o.s,x,Math.round(o.y)-(o.h>>1)-1+((g.t*8|0)%2));if(o.t<1.6)a.drawImage(S('heart'),x+2,Math.round(o.y)-16-Math.round(o.t*4))}
  else if(o.k==='quiz')a.drawImage(S('quiz'),x,Math.round(o.y-8+Math.sin(g.t*3)*2));
  else if(o.k==='cp'){const s=S('buoy');a.drawImage(s,x,GROUND_Y-s.height+2)}
  else a.drawImage(o.s,x,Math.round(o.y-o.h/2+(o.k==='haz'?0:Math.sin(g.t*2.2+o.ph)*1.5)))}
 if(g.friend){const F=g.friend,vi=g.L.friend.otter==null?1:g.L.friend.otter;a.drawImage(OD.otterSwim(vi===st.otter?(vi+1)%3:vi,(g.t*8|0)%4),Math.round(F.x),Math.round(F.y-12))}
 const ox=OX-30+g.exitX,oy=g.y-12;
 if(g.whirl>0){a.save();a.translate(OX-2,g.y);a.rotate(g.whirl*14);a.drawImage(OD.otterSwim(st.otter,0),-27,-12);OD.drawAcc(a,'swim',-27,-12);a.restore();
  for(let k=0;k<2;k++){const rad=(g.whirl-k*.16)*230;if(rad>4)for(let an=0;an<6.283;an+=Math.max(.02,2.4/rad)){const px=OX+Math.cos(an)*rad,py=g.y+Math.sin(an)*rad*.8;if(py>40&&py<176&&((an*20|0)%3))R(a,px,py,2,1,k?'#bfeaff':'#ffffff')}}}
 else if(!(g.blink>0&&(g.t*12|0)%2)){const tilt=Math.max(-3,Math.min(3,(LY[g.lane]-g.y)*.25));a.drawImage(OD.otterSwim(st.otter,(g.t*8|0)%4),Math.round(ox),Math.round(oy+tilt));OD.drawAcc(a,'swim',Math.round(ox),Math.round(oy+tilt))}
 for(const p of g.parts){if(p.bub){R(a,p.x,p.y,2,2,'rgba(220,246,255,.8)');R(a,p.x,p.y,1,1,'#fff')}else R(a,p.x,p.y,1+(p.life>.3?1:0),1,p.c)}
 if(Th.front)Th.front(a,g,t);
}
function drawBoss(t){const B=g.boss,D=g.L.boss,Th=g.T;
 if(B.win&&Th.bossWin)Th.bossWin(a,Math.min(1,B.win/2.4),g,t);
 if(Th.drawBoss){Th.drawBoss(a,B,g,t);return}
 const s=S(D.spr),k=B.hp/B.goal,inn=Math.max(0,1-B.t/1.4),sc=B.win?Math.max(0,1-B.win/1.2)*(1-.45*k):1-.45*k;if(sc<=.02)return;
 const w=Math.round(s.width*sc),h=Math.round(s.height*sc),cx=D.pos[0]+s.width/2+inn*140,cy=D.pos[1]+s.height/2+Math.sin(t*1.5)*2;
 if(B.flash>0&&(t*20|0)%2)a.globalAlpha=.6;a.drawImage(s,Math.round(cx-w/2),Math.round(cy-h/2),w,h);a.globalAlpha=1}

/* ---------- UI oven på banen ---------- */
function sprFit(s,x,y,box){const sc=Math.max(1,Math.min(2,Math.floor(box/Math.max(s.width,s.height))));b.drawImage(s,Math.round(x+(box-s.width*sc)/2),Math.round(y+(box-s.height*sc)/2),s.width*sc,s.height*sc)}
function bar(x,y,w,h,p,col){rr(b,x,y,w,h,h>>1,DARK);rr(b,x+2,y+2,w-4,h-4,(h-4)>>1,'#222c58');const mw=Math.round((w-4)*clamp(p,0,1));if(mw>0)rr(b,x+2,y+2,mw,h-4,(h-4)>>1,col)}
function hand(x,y,sc=2){const s=S('hand');b.drawImage(s,Math.round(x),Math.round(y),12*sc,13*sc)}
function drawHUD(){const L=g.L,W0=OD.WORLDS[L.w];
 for(let i=0;i<Math.max(3,g.hearts);i++)b.drawImage(i<g.hearts?S('heart'):S('heartOff'),12+i*24,9,18,16);
 const hx=Math.max(3,g.hearts)*24+22;b.drawImage(S('shell'),hx,8,18,16);T('x '+g.shells,hx+24,10,{s:2,o:DARK});
 b.drawImage(S('bottle'),8,40,24,12);rr(b,38,38,112,16,7,DARK);rr(b,40,40,108,12,5,'#222c58');const mw=Math.round(108*g.meter/CAP);if(mw>0)rr(b,40,40,mw,12,5,g.ready&&(g.t*6|0)%2?YEL:OD.WORLDS[0].col);
 ic('whirl',154,37,1,g.ready?YEL:'#9fb0e0',DARK);
 const lab=W0.short+' '+L.n+'/3  '+L.name,pw=Math.max(192,measure(lab)+26),px=Math.round((W-pw)/2);
 P(px,6,pw,21,'rgba(30,42,74,.9)',8);rr(b,px+6,12,5,9,2,W0.col);T(lab,W/2+6,13,{a:'c'});
 T(String(g.score).padStart(6,'0'),W-42,10,{s:2,a:'r',o:DARK});
 frame(W-34,6,28,24,DARK,'#2c3a6c',8);R(b,W-25,12,3,12,'#fff');R(b,W-18,12,3,12,'#fff');Z(W-42,0,42,38,()=>{g.paused=true;sfx.ui()});
 if(g.tut)return;
 /* hvor langt man er, med checkpoints */
 const bx=256,bw=128;rr(b,bx,31,bw,4,2,'rgba(255,255,255,.3)');const pr=clamp(g.dist/g.endX,0,1);rr(b,bx,31,Math.max(2,Math.round(bw*pr)),4,2,YEL);
 for(const cx of g.built.cps)R(b,bx+Math.round(bw*cx/g.endX),30,2,6,'#fff');
 /* mission: ikon, måler og tal */
 const m=mission(),M=L.mission;
 if(M){P(6,60,150,22,'rgba(18,26,56,.8)',8);sprFit(S(M.icon),9,62,18);bar(32,64,70,14,m.p,m.count>=m.goal?GREEN:g.col);T(m.count+'/'+m.goal,108,67,{c:m.count>=m.goal?GREEN:'#fff'});
  if(m.type==='stopLeak'){P(6,86,150,22,'rgba(18,26,56,.8)',8);sprFit(S('leakIcon'),9,88,18);bar(32,90,70,14,m.leak/m.maxLeak,m.leak>m.maxLeak?RED:'#ff9a5a');T(m.leak+'/'+m.maxLeak,108,93,{c:m.leak>m.maxLeak?'#ff8a98':'#fff'})}}
 /* jagt: afstand til trawlet, grøn til rød */
 if(L.chase){const y=M?86:60,p=g.gap,col=p>.55?GREEN:p>.3?YEL:RED;P(6,y,150,22,'rgba(18,26,56,.8)',8);sprFit(S('gapIcon'),9,y+2,18);bar(32,y+4,112,14,p,p<=.3&&(g.t*6|0)%2?'#fff':col)}
 /* boss: måler der viser, hvor langt man er */
 if(g.boss){const B=g.boss,D=L.boss;P(222,38,196,24,'rgba(18,26,56,.86)',9);sprFit(S(D.icon||D.spr),226,41,18);bar(250,43,128,14,B.hp/B.goal,B.flash>0?'#fff':GREEN);T(B.hp+'/'+B.goal,384,46,{c:'#fff'})}
}
/* billedinstruktion: tokens er spritenavne, '>' er en pil og '!navn' får et kryds */
function guideRow(tokens,cx,yc){const GAP=12,it=tokens.map(tk=>{if(tk==='>')return{w:12,f:(x)=>ic('right',x,yc-11,2,'#8fa0d8')};const no=tk[0]==='!',s=S(no?tk.slice(1):tk),sc=s.height>18||s.width>30?1:2;
  return{w:s.width*sc,f:(x)=>{b.drawImage(s,x,Math.round(yc-s.height*sc/2),s.width*sc,s.height*sc);if(no){const c=icon('cross',RED,DARK);b.drawImage(c,Math.round(x+s.width*sc/2-c.width),Math.round(yc-c.height),c.width*2,c.height*2)}}}});
 const iw=it.reduce((s,i)=>s+i.w,0)+GAP*(it.length-1);let x=cx-iw/2;for(const i of it){i.f(Math.round(x));x+=i.w+GAP}return iw}
function drawGuide(){const M=g.L.mission;if(!M||g.guideT<=0||g.phase!=='run')return;const al=Math.min(1,g.guideT*2,(7-g.guideT)*3);b.globalAlpha=Math.max(0,al);
 const tok=M.guide||[M.icon],tw=measure(M.text||'');let iw=0;for(const tk of tok){if(tk==='>')iw+=24;else{const s=S(tk[0]==='!'?tk.slice(1):tk);iw+=s.width*(s.height>18||s.width>30?1:2)+12}}
 const pw=Math.max(iw,tw)+40,px=Math.round((W-pw)/2),py=284;P(px,py,pw,56,'rgba(18,26,56,.92)',14);guideRow(tok,W/2,py+21);T(M.text||'',W/2,py+42,{a:'c',c:'#e4eaff'});
 if(voiceOK()){const bx=px-50;rr(b,bx,py+11,44,34,11,'rgba(18,26,56,.92)');ic('sound',bx+8,py+16,2,'#fff');Z(bx-4,py+4,52,48,()=>say(M.say))}
 b.globalAlpha=1}
function drawUI(t){const L=g.L;
 /* svømmebaner */
 LY.forEach((ly,i)=>{const c=i===g.lane?YEL:'rgba(255,255,255,.85)';for(let k=0;k<6;k++)R(b,4+k,ly*2-6+k,1,12-k*2,c)});
 /* advarsler: farer på vej ind fra højre, og det der kommer bagfra */
 if((g.t*6|0)%2)for(const o of g.objs){if(o.k!=='haz'||o.fly)continue;
  if(o.chase){if(o.state==='warn')for(const l of o.lanes){rr(b,18,LY[l]*2-13,24,26,7,'#e8283c');T('!',29,LY[l]*2-7,{s:2,c:'#fff'});ic('right',46,LY[l]*2-11,2,'#e8283c',DARK)}}
  else if(o.x>322)for(const l of o.lanes){rr(b,610,LY[l]*2-13,24,26,7,'#e8283c');T('!',621,LY[l]*2-7,{s:2,c:'#fff'})}}
 for(const f of g.floats)T(f.s,f.x*2,f.y*2-f.t*26,{c:f.c,o:DARK,s:1});
 if(g.tut)g.tut.drawUnder(t);
 drawHUD();
 if(g.tut)g.tut.drawOver(t);else drawGuide();
 if(g.ready){const pu=(g.t*5|0)%2,bx=508,by=208;rr(b,bx,by+4,120,70,16,'#070a1e');frame(bx,by+pu,120,70,'#8a6a10',pu?'#ffe07a':YEL,16);
  ic('whirl',bx+38,by+pu+6,3,(g.t*8|0)%2?DARK:'#5a4408');T('HVIRVEL',bx+60,by+pu+56,{a:'c',c:DARK});
  hand(bx+66,by+70+Math.abs(Math.sin(g.t*4))*-8,3);Z(bx-12,by-12,144,96,doWhirl)}
 if(!g.tut&&g.phase==='intro'){const al=Math.min(1,g.phaseT*3)*Math.min(1,(3-g.phaseT)*3);b.globalAlpha=Math.max(0,al);R(b,0,104,W,116,'rgba(14,20,46,.8)');
  T(OD.WORLDS[L.w].name,W/2,118,{s:2,a:'c',c:OD.WORLDS[L.w].col});const big=measure(L.name,5,2)>W-40?4:5;T(L.name,W/2,144,Object.assign({s:big,a:'c'},TITLE_W));T('KLAR'+(nm()?', '+nm():'')+'?',W/2,194,{s:2,a:'c'});b.globalAlpha=1}
 if(g.retry){R(b,0,0,W,H,'rgba(6,10,28,'+(.45*Math.min(1,g.retry.t*4))+')');for(let i=0;i<3;i++)b.drawImage(S('heart'),W/2-48+i*36,170,27,24)}
 if(g.toastT>0){const yy=128-Math.round(Math.min(1,(1.5-g.toastT)*6)*8);T(g.toast,W/2,yy,{s:3,a:'c',c:YEL,o:DARK,ow:2,sh:2})}
 if(g.quiz)drawQuiz(t);
 if(g.result)drawResult();
 if(g.paused){Z(0,0,W,H,()=>{});R(b,0,0,W,H,'rgba(6,10,28,.6)');frame(170,88,300,176,YEL,'#141c40',16);T('PAUSE',W/2,104,{s:3,a:'c'});
  [['play','FORTSÆT',()=>{g.paused=false},true],['globe','KORTET',backToMap,false],[st.mute?'mute':'sound',st.mute?'LYD FRA':'LYD TIL',OD.toggleMute,false]].forEach(([n,l,f,on],i)=>{const x=192+i*88;btn(x,144,76,70,{icon:n,isc:3,on,fn:f});T(l,x+38,228,{a:'c',c:'#c8d2f0'})})}
}
function drawQuiz(t){const q=g.quiz,Q=g.L.quiz;Z(0,0,W,H,()=>{});R(b,0,0,W,H,'rgba(6,10,28,.6)');
 frame(78,18,484,326,YEL,'#141c40',16);b.drawImage(S('quiz'),96,32,32,32);T('QUIZKASSE',140,36,{s:2,c:YEL});T('RIGTIGT SVAR GIVER ET EKSTRA HJERTE',140,56,{c:'#c8d2f0'});
 if(voiceOK()){rr(b,500,30,44,34,11,'#2c3a6c');ic('sound',508,35,2,'#fff');Z(494,24,56,46,()=>say(q.done?(q.right?Q.sayOk:Q.sayNo):Q.say))}
 T(Q.q,W/2,80,{s:measure(Q.q,2)>460?1:2,a:'c'});
 Q.a.forEach((an,i)=>{const x=116+i*140,y=102,w=128,h=128;let bc='#3a4470',fc='#232c58',tc='#fff';
  if(q.done){if(i===Q.ok){bc='#1e7a36';fc='#2e9a4a'}else if(i===q.pick){bc='#8a1a28';fc='#b83848'}else{tc='#7a86b0'}}
  rr(b,x,y+4,w,h,14,'#070a1e');frame(x,y,w,h,bc,fc,14);
  const s=S(an.s),sc=Math.max(1,Math.min(4,Math.floor(108/s.width),Math.floor(72/s.height))),bob=!q.done?Math.round(Math.sin(t*3+i)*2):0;b.globalAlpha=q.done&&i!==Q.ok&&i!==q.pick?.45:1;b.drawImage(s,Math.round(x+w/2-s.width*sc/2),Math.round(y+50-s.height*sc/2)+bob,s.width*sc,s.height*sc);b.globalAlpha=1;
  T(an.n,x+w/2,y+108,{a:'c',c:tc});
  if(q.done&&(i===Q.ok||i===q.pick)){rr(b,x+w-42,y+8,34,30,10,DARK);ic(i===Q.ok?'check':'cross',x+w-(i===Q.ok?36:34),y+13,2,i===Q.ok?GREEN:RED)}
  if(!q.done)Z(x-4,y-4,w+8,h+10,()=>answer(i))});
 if(!q.done){T('TRYK PÅ ET BILLEDE',W/2,252,{a:'c',c:'#c8d2f0'});hand(W/2-12,266+Math.abs(Math.sin(t*4))*-6)}
 else{if(q.right){b.drawImage(S('heart'),W/2-56,244,28,24);T('+1  RIGTIGT!',W/2-20,250,{s:2,c:GREEN})}else{ic('cross',W/2-80,246,2,RED);T('IKKE HELT',W/2-52,250,{s:2,c:'#ff8a98'})}
  wrap(Q.fact,74).slice(0,2).forEach((l,i,ar)=>T(l,W/2,(ar.length>1?270:276)+i*12,{a:'c',c:'#e4eaff'}));btn(250,296,140,34,{icon:'play',label:'VIDERE',fn:closeQuiz})}}
function drawResult(){const r=g.result,L=g.L,M=L.mission;Z(0,0,W,H,()=>{});R(b,0,0,W,H,'rgba(6,10,28,.6)');
 frame(96,24,448,316,YEL,'#141c40',16);T('BANE KLARET!',W/2,40,{s:4,a:'c',c:GOLD,o:'#2a2408',ow:2,sh:2,b:1});
 /* tre stjerner: gennemført, mission og hjerter. Ikonet under viser, hvad stjernen er for */
 for(let i=0;i<3;i++){const on=r.crit[i]&&r.t>.3+i*.35,x=W/2-78+i*56;b.drawImage(on?S('star'):S('starOff'),x,82+(on?-Math.round(Math.max(0,.2-(r.t-.3-i*.35))*30):0),44,44);
  const al=r.crit[i]?1:.35;b.globalAlpha=al;if(i===0)ic('flag',x+15,130,1,'#fff',DARK);else if(i===1)sprFit(S(M?M.icon:'bottle'),x+12,128,16);else b.drawImage(S('heart'),x+15,131);b.globalAlpha=1}
 const tr=g.tot.trap,pl=g.tot.plast;
 const rows=[[S('bottle'),'PLASTIK',pl?g.plast+'/'+pl:g.plast],[S('shell'),'SKALLER',g.shells],[S('crab'),'DYR BEFRIET',tr?g.freed+'/'+tr:g.freed],[null,'POINT',g.score]];
 rows.forEach(([s,l,v],i)=>{const y=150+i*22;if(s)b.drawImage(s,150,y-2+Math.round((14-s.height*1.5)/2),Math.round(s.width*1.5),Math.round(s.height*1.5));T(l,176,y,{s:2,c:'#c8d2f0'});T(v,490,y,{s:2,a:'r',c:i===3?YEL:'#fff'})});
 if(L.did){T('VIDSTE DU?',W/2,238,{a:'c',c:YEL});wrap(L.did,70).slice(0,2).forEach((l,i)=>T(l,W/2,250+i*11,{a:'c',c:'#e4eaff'}))}else T('GODT SVØMMET'+(nm()?', '+nm():'')+'!',W/2,254,{a:'c',c:'#c8d2f0'});
 const last=g.li>=8;
 btn(104,276,102,38,{icon:'globe',label:'KORTET',sc:1,on:false,fn:backToMap});btn(214,276,102,38,{icon:'replay',label:'IGEN',sc:1,on:false,fn:again});
 btn(324,276,102,38,{icon:'play',label:last?'VIDERE':'NÆSTE BANE',sc:1,fn:next});btn(434,276,102,38,{spr:S('shell'),label:'BUTIK',sc:1,on:false,fn:()=>go('shop')});
 if(r.t>1.6)hand(390,304+Math.abs(Math.sin(g.t*4+r.t*4))*-6)}

/* ---------- skærmen 'play' ---------- */
OD.screen('play',{
 update,
 draw(t){const shx=g.shake>0?((g.t*40|0)%2?2:-2):0;drawWorld(t);blit(shx,0);drawUI(t)},
 canSwipe:playing,swipe:laneMove,
 tapFree(x,y){if(playing()){const oy=g.y*2;if(y<oy-16)laneMove(-1);else if(y>oy+16)laneMove(1)}},
 key(k,e){if(!g||e.repeat)return;
  if(g.quiz){if(g.quiz.done){if(k==='Enter'||k===' ')closeQuiz()}else if('123'.includes(k))answer(+k-1);return}
  if(g.result){if(k==='Enter'||k===' ')next();return}
  if(k==='Escape'||k==='p'||k==='P'){g.paused=!g.paused;return}
  if(g.paused)return;
  if(k==='ArrowUp'||k==='w'||k==='W'){laneMove(-1);e.preventDefault()}
  else if(k==='ArrowDown'||k==='s'||k==='S'){laneMove(1);e.preventDefault()}
  else if(k===' '||k==='Enter'){doWhirl();e.preventDefault()}}
});

/* "se fremad" til robotten: hvad kommer, i hvilke baner, og hvornår (sekunder) rammer det odderen */
function ahead(){if(!g)return[];const out=[];for(const o of g.objs){if(o.dead||o.suck||o.fly||o.k==='free'||o.k==='cp')continue;
 const bb=boxOf(o),pd=o.k==='haz'?-3:3;let tin,tout;
 if(o.chase){const wait=o.state==='warn'?o.warn-o.t:0;tin=wait+((OX-8)-(bb[2]+pd))/o.v;tout=wait+((OX+20)-(bb[0]-pd))/o.v}
 else{const v=g.spd+(o.vx||0);tin=((bb[0]-pd)-(OX+20))/v;tout=((bb[2]+pd)-(OX-8))/v}
 if(tout<0||(!o.chase&&o.x>AW))continue;
 out.push({k:o.k,type:o.type||o.animal||'',lanes:o.lanes||[o.lane!=null?o.lane:LY.indexOf(o.by||o.y)],x:o.x,w:o.w,tin,tout,boss:!!o.boss})}
 return out}

Object.assign(OD,{LY,CAP,GROUND_Y,newGame,mission,praise,spark,floatTxt,mkPlast,mkHaz,mkBarrier,mkTrap,spawnObj:spawn,collectPlast,laneMove,doWhirl,openQuiz,answer,closeQuiz,finish,playing,backToMap,again,next,ahead,hand,guideRow,sprFit,themeCache,TUTORIALS:{}});
Object.defineProperty(OD,'g',{get:()=>g});
})();
