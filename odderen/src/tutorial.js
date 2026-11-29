/* ============================================================
   ODDEREN REDDER HAVET · tutorial.js
   Øvebanen Øresund (godkendt). Et script i trin oven på motoren:
   intro, move, plast, skal, fare, befri, hvirvel, quiz, slut.
   Motoren kalder krogene herunder. Ret ikke i forløbet uden aftale.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD;
const {W,b,R,rr,measure,T,P,ic,icon,Z,DARK,YEL,GREEN,RED,sfx,say,voiceOK,nm,nmSay,isTouch,LY,CAP,OX,AW}=OD;
const SPR=OD.SPR;
const STEP=['intro','move','plast','skal','fare','befri','hvirvel','quiz','slut'];
const INS={move:isTouch?'SWIPE OP ELLER NED':'PIL OP ELLER PIL NED',plast:'SAML PLASTIKKEN',skal:'SAML SKALLERNE. DE ER SPILLETS MØNTER',fare:'UNDGÅ GOPLER, OLIE OG NET',befri:'SVØM HEN OG BEFRI KRABBEN',hvirvel:'FYLD MÅLEREN MED PLASTIK',quiz:'SVØM IND I QUIZKASSEN'};
const SAY={move:isTouch?'Stryg op eller ned for at svømme.':'Brug pil op og pil ned for at svømme.',plast:'Svøm ind i plastikken og saml den op.',skal:'Saml skallerne. De er spillets penge.',fare:'Pas på! Gopler, olie og net koster et hjerte.',befri:'Krabben sidder fast i et net. Svøm hen og befri den.',hvirvel:'Saml plastik, til måleren er fuld.',ready:'Måleren er fuld! Tryk på hvirvlen.',quiz:'Svøm ind i quizkassen.',slut:'Godt klaret!'};
const SLOTP=['bottle','can','bag','rings'];
const TGT={plast:'plast',hvirvel:'plast',skal:'shell',befri:'trap',quiz:'quiz'};
const TITLE_W={c:'#ffffff',o:'#151a3c',ow:3,sh:3,b:2};

OD.TUTORIALS.oresund=g=>{
 Object.assign(g,{step:0,stepT:0,got:0,adv:0,nextAt:0,queue:[],visited:new Set(),whirlDone:false,retries:0,lastLane:1});
 const S=()=>STEP[g.step],rnd=g.rnd;
 const sayFor=s=>s==='hvirvel'&&g.ready?SAY.ready:SAY[s];
 const advance=d=>{if(!g.adv)g.adv=d};
 function setStep(n){g.step=n;g.stepT=0;g.got=0;g.adv=0;g.nextAt=g.dist+30;const s=STEP[n];if(s==='fare')buildHaz();if(s==='slut')sfx.win();
  if(s==='intro')say('Klar'+(nmSay()?', '+nmSay():'')+'? Hjælp odderen med at rydde op i Øresund.');else say(SAY[s])}
 function randLane(){let l;do{l=rnd()*3|0}while(l===g.lastLane&&rnd()<.75);g.lastLane=l;return l}
 function otherLane(){const o=[0,1,2].filter(l=>l!==g.lane);return o[rnd()*2|0]}
 const spawnPlast=(lane,dx=0)=>g.objs.push(OD.mkPlast(SLOTP[rnd()*4|0],lane,336+dx));
 function spawnShells(lane,n,dx=0){for(let i=0;i<n;i++){const s=i%3===1?SPR.shellP:SPR.shell;g.objs.push({k:'shell',s,x:336+dx+i*15,y:LY[lane],w:9,h:8,ph:i,lane})}}
 const spawnHaz=(type,lane,dx=0)=>g.objs.push(OD.mkHaz(type,lane,336+dx));
 function spawnNet(top,lanes,dx=0){const s=top?SPR.netTop:SPR.netBot;const y0=top?39:LY[lanes[0]]-17;g.objs.push({k:'haz',type:'net',barrier:true,s,x:336+dx,w:15,ny:top?39:y0-3,y0:top?39:y0,y1:top?LY[lanes[lanes.length-1]]+14:152,lanes})}
 function buildHaz(){const d=g.dist+50;g.queue=[
  {at:d,f(){spawnHaz('jelly',1);spawnShells(0,2,4)}},
  {at:d+150,f(){spawnNet(true,[0]);spawnShells(1,2,2)}},
  {at:d+300,f(){spawnHaz('oil',2);spawnShells(1,2,4)}},
  {at:d+460,f(){spawnNet(false,[1,2]);spawnShells(0,2,2)}},
  {at:d+630,f(){spawnHaz('jelly',0);spawnHaz('oil',1,4);spawnShells(2,2,6)}}]}

 /* billedinstruktion nederst: forstås uden at kunne læse */
 function guideItems(s,ready){const it=[],add=(w,f)=>it.push({w,f});
  const put=(sp,sc,al)=>(x,yc)=>{if(al!=null)b.globalAlpha=al;b.drawImage(sp,x,Math.round(yc-sp.height*sc/2),sp.width*sc,sp.height*sc);b.globalAlpha=1};
  const spr=(sp,sc=2)=>add(sp.width*sc,put(sp,sc));
  const slot=(sp,done)=>add(sp.width*2,(x,yc)=>{put(sp,2,done?1:.4)(x,yc);if(done){const c=icon('check',GREEN,DARK);b.drawImage(c,x+sp.width*2-9,Math.round(yc+sp.height-7))}});
  const no=sp=>add(sp.width*2,(x,yc)=>{put(sp,2)(x,yc);const c=icon('cross',RED,DARK);b.drawImage(c,Math.round(x+sp.width-c.width),Math.round(yc-c.height),c.width*2,c.height*2)});
  const arrow=()=>add(12,(x,yc)=>ic('right',x,yc-11,2,'#8fa0d8'));
  if(s==='move'){add(22,(x,yc)=>ic('up',x,yc-11,2,g.visited.has(0)?GREEN:YEL,DARK));add(24,(x,yc)=>OD.hand(x,yc-13+Math.sin(g.t*3)*7));add(22,(x,yc)=>ic('down',x,yc-11,2,g.visited.has(2)?GREEN:YEL,DARK))}
  else if(s==='plast')for(let i=0;i<4;i++)slot(SPR[SLOTP[i]],i<g.got);
  else if(s==='skal')for(let i=0;i<6;i++)slot(i%3===1?SPR.shellP:SPR.shell,i<g.got);
  else if(s==='fare'){no(SPR.jelly);no(SPR.oil);no(SPR.netIcon)}
  else if(s==='befri'){spr(SPR.crabTrapped);arrow();spr(SPR.crab);spr(SPR.heart)}
  else if(s==='hvirvel'&&!ready){spr(SPR.bottle);arrow();add(56,(x,yc)=>{rr(b,x,yc-8,56,16,6,DARK);const mw=Math.round(52*g.meter/CAP);if(mw>0)rr(b,x+2,yc-6,mw,12,4,OD.WORLDS[0].col)});arrow();add(34,(x,yc)=>ic('whirl',x,yc-17,2,YEL,DARK))}
  else if(s==='hvirvel'&&ready){add(24,(x,yc)=>OD.hand(x,yc-10+Math.abs(Math.sin(g.t*5))*-6));add(34,(x,yc)=>ic('whirl',x,yc-17,2,(g.t*5|0)%2?YEL:'#fff',DARK))}
  else if(s==='quiz'){spr(SPR.quiz);arrow();spr(SPR.heart);add(measure('+1',2),(x,yc)=>T('+1',x,yc-7,{s:2,c:YEL}))}
  return it}
 function drawGuide(s){
  if(s==='intro'||s==='slut'||g.adv||(s==='hvirvel'&&g.whirlDone))return;
  const ready=s==='hvirvel'&&g.ready,it=guideItems(s,ready),GAP=12;
  const iw=it.reduce((q,i)=>q+i.w,0)+GAP*(it.length-1),txt=ready?'TRYK PÅ HVIRVLEN!':INS[s],tw=measure(txt);
  const pw=Math.max(iw,tw)+40,px=Math.round((W-pw)/2),py=284;P(px,py,pw,56,'rgba(18,26,56,.92)',14);
  let x=(W-iw)/2;for(const i of it){i.f(Math.round(x),py+21);x+=i.w+GAP}
  T(txt,W/2,py+42,{a:'c',c:'#e4eaff'});
  if(voiceOK()){const bx=px-50;rr(b,bx,py+11,44,34,11,'rgba(18,26,56,.92)');ic('sound',bx+8,py+16,2,'#fff');Z(bx-4,py+4,52,48,()=>say(sayFor(s)))}}

 return{
  STEP,setStep,get name(){return S()},
  start(){setStep(0)},
  speed(){const s=S();return s==='slut'?130:(g.ready?28:(g.whirl>0?20:60))},
  canMove(){const s=S();return s!=='intro'&&s!=='slut'},
  onLane(n){g.visited.add(n)},
  onPlast(o,byWhirl){if(!byWhirl&&S()==='plast'){g.got++;if(g.got>=4){OD.praise('SÅDAN!');advance(1.2)}}},
  onShell(){if(S()==='skal'){g.got++;if(g.got>=6){OD.praise('FLOT SAMLET!');advance(1.2)}}},
  onFree(){advance(1.7)},
  onWhirl(){g.whirlDone=true},
  onWhirlEnd(){advance(1.7)},
  onQuizClose(){setStep(8)},
  onZero(){g.hearts=3;OD.praise('PRØV IGEN');g.objs.forEach(h=>{if(h.k==='haz')h.fly=true});if(S()==='fare'&&g.retries<1){buildHaz();g.queue.forEach(q=>q.at+=120)}g.retries++},
  update(dt){g.stepT+=dt;const s=S();
   if(g.adv>0){g.adv-=dt;if(g.adv<=0){g.adv=0;setStep(g.step+1);return false}}
   else if(s==='intro'){if(g.stepT>3)setStep(1)}
   else if(s==='move'){if(g.visited.has(0)&&g.visited.has(2)){OD.praise('FLOT!');advance(1.1)}}
   else if(s==='plast'){if(g.dist>=g.nextAt){spawnPlast(randLane());g.nextAt=g.dist+90}}
   else if(s==='skal'){if(g.dist>=g.nextAt){spawnShells(randLane(),3);g.nextAt=g.dist+115}}
   else if(s==='fare'){while(g.queue.length&&g.dist>=g.queue[0].at)g.queue.shift().f();if(!g.queue.length&&!g.objs.some(o=>o.k==='haz')){OD.praise('GODT SVØMMET!');advance(1.2)}}
   else if(s==='befri'){if(!g.objs.some(o=>o.k==='trap')&&g.dist>=g.nextAt){g.objs.push(OD.mkTrap('crab',null,otherLane(),336));g.nextAt=g.dist+230}}
   else if(s==='hvirvel'){if(!g.whirlDone&&g.dist>=g.nextAt){const l=randLane();spawnPlast(l);if(rnd()<.5)spawnPlast((l+1+(rnd()*2|0))%3,10);g.nextAt=g.dist+(g.ready?20:40)}if(!g.ready&&!g.whirlDone&&g.meter>=CAP){g.ready=true;sfx.ok();say(SAY.ready)}}
   else if(s==='quiz'){if(!g.objs.some(o=>o.k==='quiz')&&g.dist>=g.nextAt){const l=otherLane();g.objs.push({k:'quiz',x:336,y:LY[l],w:16,h:16,ph:0,lane:l});g.nextAt=g.dist+210}}
   else if(s==='slut'){if(g.stepT>.3)g.exitX+=dt*150;if(g.stepT>2){OD.finish();return false}}},
  /* tegnes under HUD: pil over det næste, man skal tage, og pile ved odderen */
  drawUnder(){const s=S();
   if(TGT[s]&&!g.adv&&!(s==='hvirvel'&&(g.ready||g.whirlDone))){const o=g.objs.filter(o=>o.k===TGT[s]&&!o.suck&&o.x>OX+6&&o.x<AW-8).sort((p,q)=>p.x-q.x)[0];if(o){const cx=o.x*2+(o.k==='shell'?9:o.w),ty=(o.y-(o.h||10)/2)*2-28-Math.abs(Math.sin(g.t*5))*6;ic('down',cx-11,ty,2,YEL,DARK)}}
   if(s==='move'&&!g.adv){const cx=OX*2+4,up=!g.visited.has(0),dn=!g.visited.has(2),bob=Math.abs(Math.sin(g.t*5))*5;if(up)ic('up',cx-18,g.y*2-76-bob,4,YEL,DARK);if(dn)ic('down',cx-18,g.y*2+34+bob,4,YEL,DARK)}},
  /* tegnes over HUD: trinprikker, billedinstruktion og intro */
  drawOver(){const s=S();
   for(let i=1;i<=7;i++)rr(b,286+i*9,31,6,4,2,i<g.step?YEL:i===g.step?'#fff':'rgba(255,255,255,.3)');
   drawGuide(s);
   if(s==='intro'){const al=Math.min(1,g.stepT*3)*Math.min(1,(3-g.stepT)*3);b.globalAlpha=Math.max(0,al);R(b,0,104,W,116,'rgba(14,20,46,.8)');T(g.L.introTop||'ØVEBANEN',W/2,118,{s:2,a:'c',c:YEL});T(g.L.name,W/2,144,Object.assign({s:5,a:'c'},TITLE_W));T('KLAR'+(nm()?', '+nm():'')+'?',W/2,194,{s:2,a:'c'});b.globalAlpha=1}}
 }};
})();
