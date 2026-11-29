/* ============================================================
   ODDEREN REDDER HAVET · screens.js
   Skærmene uden for banen: startskærm, vælg din odder, verdenskort,
   butik og slutskærm. Startskærm, vælg odder og kort er godkendt.
   Nederst: testkrogene i window.__odder.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD;
const {W,H,AW,AH,a,b,R,rr,mod,rng,measure,T,P,frame,ic,Z,btn,wrap,DARK,YEL,GOLD,RED,st,save,sfx,say,voiceOK,nm,go,blit,SPR,BG,WIN,OV,ITEMS,WICON,GC,otterSwim,otterBack,drawAcc,hand}=OD;
const LV=OD.LEVELS,WORLDS=OD.WORLDS.map(w=>w.name),WCOL=OD.WORLDS.map(w=>w.col),WDARK=OD.WORLDS.map(w=>w.dark);
const GLOBE=OD.makeGlobe(LV);
const TITLE_W={c:'#ffffff',o:'#151a3c',ow:3,sh:3,b:2},TITLE_Y={c:GOLD,o:'#2a2408',ow:3,sh:3,b:2};
const snow=(t,yMax)=>{if(OD.XMAS)OD.drawSnow(a,t,yMax)};
function soundBtn(x,y){rr(b,x,y+3,44,34,11,'#070a1e');frame(x,y,44,34,'#2c3352','#1c2654',11);ic(st.mute?'mute':'sound',x+8,y+5,2,st.mute?'#8a94b8':'#fff');Z(x-6,y-6,56,48,OD.toggleMute)}
function footer(){P(6,336,206,20,'rgba(10,14,36,.8)',6);T('BYGGET AF MINIKURSER.DK',16,342,{c:YEL});T(OD.VERSION,W-12,345,{a:'r',c:'#dfe6ff',o:DARK})}
function tagLine(y){const w1=measure('DEN BLÅ PLANET'),w2=measure('PRÆSENTERER'),tw=w1+10+w2;P((W-tw)/2-12,y-7,tw+24,21,'rgba(18,24,58,.86)');T('DEN BLÅ PLANET',(W-tw)/2,y,{c:YEL});T('PRÆSENTERER',(W-tw)/2+w1+10,y,{c:'#fff'})}
const starSum=()=>{let s=0;for(let i=0;i<9;i++)s+=st.prog[i]|0;return s};

/* ============ STARTSKÆRM (godkendt) ============
   Første gang: tryk for at dykke ned. Har telefonen en odder i forvejen, viser
   startskærmen et profilkort: odderen, navnet, banerne og stjernerne. Tryk spiller
   videre. Ny odder kræver, at man holder den røde knap nede (så det ikke sker ved et uheld). */
const TRASH=[{s:SPR.bottle,x:88,y:161},{s:SPR.rings,x:120,y:167},{s:SPR.bag,x:238,y:158},{s:SPR.can,x:272,y:161}];
const hasPlayer=()=>!!nm()||Object.keys(st.prog).length>0||st.plast>0;
const HOLD={x:200,y:206,w:240,h:44,sec:1.5};
const conf={open:false,t0:0,done:false};
const inHold=(x,y)=>x>=HOLD.x&&x<HOLD.x+HOLD.w&&y>=HOLD.y&&y<HOLD.y+HOLD.h;
function contGame(){if(!conf.open)go('map')}
function askNew(){conf.open=true;conf.t0=0;conf.done=false;sfx.ui();say('Vil du starte forfra med en ny odder? Så bliver dine stjerner og skaller slettet. Hold fingeren på den røde knap. Eller tryk tilbage.')}
function closeNew(){conf.open=false;conf.t0=0;sfx.ui()}
function drawProfile(t){
 frame(110,232,420,92,'#c89a2a','#141c40',14);R(b,124,235,392,2,'rgba(255,255,255,.18)');
 const sw=otterSwim(st.otter,(t*7|0)%4),oy=250+Math.round(Math.sin(t*1.8)*2);
 rr(b,122,244,118,68,10,'#1d2a5a');b.drawImage(sw,127,oy,sw.width*2,sw.height*2);drawAcc(b,'swim',127,oy,2);
 T(nm()||'DIN ODDER',252,246,{s:2});
 const next=LV.findIndex((l,i)=>!(st.prog[i]>0));
 for(let i=0;i<9;i++){const w=LV[i].w,x=252+i*20+w*6,y=268,done=st.prog[i]>0;
  if(i===next&&(t*3|0)%2===0)rr(b,x-2,y-2,20,20,6,YEL);
  rr(b,x,y,16,16,5,done?WCOL[w]:'#2c3352');
  if(done)b.drawImage(SPR.star,x+3,y+3,11,11);else if(i===next)ic('play',x+5,y+3,1,'#fff')}
 b.drawImage(SPR.star,252,294,22,22);T(starSum()+'/27',280,300,{s:2,c:YEL});
 b.drawImage(SPR.shell,354,296,24,20);T(String(st.shells),384,300,{s:2});
 btn(452,248,64,62,{icon:'play',isc:4,fn:contGame});
 hand(500,300+Math.abs(Math.sin(t*4))*-6)}
function drawConfirm(t){
 Z(0,0,W,H,()=>{});R(b,0,0,W,H,'rgba(6,10,28,.78)');
 frame(130,40,380,276,YEL,'#141c40',16);
 T('NY ODDER?',W/2,58,{s:3,a:'c',c:YEL,o:DARK});
 const sw=otterSwim(st.otter,0);b.drawImage(sw,186,104,sw.width*2,sw.height*2);drawAcc(b,'swim',186,104,2);
 ic('right',318,112,3,'#fff');ic('replay',372,104,4,'#fff');
 T('STJERNER, SKALLER OG BANER',W/2,166,{a:'c',c:'#e4eaff'});T('PÅ DENNE TELEFON BLIVER SLETTET.',W/2,180,{a:'c',c:'#e4eaff'});
 const f=conf.t0?Math.min(1,(t-conf.t0)/HOLD.sec):0;
 rr(b,HOLD.x,HOLD.y+3,HOLD.w,HOLD.h,10,'#070a1e');frame(HOLD.x,HOLD.y,HOLD.w,HOLD.h,'#5a1018','#2a1020',10);
 if(f>0)rr(b,HOLD.x+2,HOLD.y+2,Math.max(8,(HOLD.w-4)*f),HOLD.h-4,8,RED);
 const lw=measure('HOLD NEDE',2),iw=13*2;ic('replay',W/2-(lw+iw+10)/2,HOLD.y+9,2,'#fff');T('HOLD NEDE',W/2-(lw+iw+10)/2+iw+10,HOLD.y+15,{s:2});
 Z(HOLD.x,HOLD.y,HOLD.w,HOLD.h,()=>{});
 if(!conf.t0)hand(HOLD.x+HOLD.w-20,HOLD.y+36+Math.abs(Math.sin(t*4))*-6);
 btn(250,266,140,32,{icon:'back',label:'TILBAGE',on:false,fn:closeNew})}
OD.screen('title',{
 update(){if(!conf.open||!conf.t0||conf.done)return;if(OD.time-conf.t0>=HOLD.sec){conf.done=true;conf.open=false;conf.t0=0;OD.newPlayer();sfx.win();go('select')}},
 press(x,y){if(conf.open&&inHold(x,y)){conf.t0=OD.time;sfx.move()}},
 release(){if(!conf.done)conf.t0=0},
 draw(t){
  const prof=hasPlayer();
  a.drawImage(BG.title,0,0);
  const gx=mod(t*13,400)-40;a.drawImage((t*5|0)%2?SPR.gullA:SPR.gullB,Math.round(gx),Math.round(86+Math.sin(t*1.3)*3));
  TRASH.forEach((o,i)=>a.drawImage(o.s,o.x,o.y+Math.round(Math.sin(t*1.5+i*1.7))));
  const oy=146+Math.round(Math.sin(t*1.6));a.drawImage(otterBack(st.otter,(t*2|0)%2),12,oy);drawAcc(a,'back',12,oy);
  R(a,8,oy+18,62,1,'#9cc4f4');R(a,18,oy+20,40,1,'#5a86d8');
  snow(t,118);
  blit();
  tagLine(20);
  T('ODDEREN',W/2,48,Object.assign({s:5,a:'c'},TITLE_W));
  T('REDDER HAVET',W/2,94,Object.assign({s:5,a:'c'},TITLE_Y));
  const num=(128406+st.plast).toLocaleString('da-DK').replace(/[^0-9]/g,'.');
  const l1='PLAST SAMLET OP AF ALLE SPILLERE',w1=measure(l1),w2=measure(num+' STK.'),tw=w1+12+w2;
  P((W-tw)/2-14,142,tw+28,22,'rgba(26,28,60,.82)');T(l1,(W-tw)/2,149);T(num+' STK.',(W-tw)/2+w1+12,149,{c:YEL});
  if(prof){
   footer();Z(0,0,W,H,contGame);
   drawProfile(t);
   btn(430,330,100,24,{icon:'replay',label:'NY',on:false,sc:1,isc:1,fn:askNew});
  }else{
   const wb=WORLDS.map((lab,i)=>measure(lab)+WICON[i].width*2+28);let cx=Math.round((W-wb.reduce((s,v)=>s+v,0)-24)/2);
   WORLDS.forEach((lab,i)=>{const w=wb[i],s=WICON[i];frame(cx,246,w,38,'#8a5a1e',WDARK[i],11);R(b,cx+11,248,w-22,2,WCOL[i]);
    b.drawImage(s,cx+9,Math.round(265-s.height+Math.sin(t*2+i*2)*.6),s.width*2,s.height*2);T(lab,cx+17+s.width*2,262);cx+=w+12});
   P(170,292,300,30,'rgba(14,20,50,.86)',10);if((t*1.6|0)%3!==2)T('TRYK FOR AT DYKKE NED',W/2,300,{s:2,a:'c'});
   hand(446,308+Math.abs(Math.sin(t*4))*-6);
   footer();Z(0,0,W,H,()=>go('select'));
  }
  soundBtn(W-56,10);
  if(conf.open)drawConfirm(t)},
 key(k){if(conf.open){if(k==='Escape')closeNew();return}if(k==='Enter'||k===' ')go(hasPlayer()?'map':'select')}
});

/* ============ VÆLG DIN ODDER (godkendt) ============ */
const KEYS='ABCDEFGHIJKLMNOPQRSTUVWXYZÆØÅ0123456789 ';
const KROWS=[['Q','W','E','R','T','Y','U','I','O','P','Å'],['A','S','D','F','G','H','J','K','L','Æ','Ø'],['Z','X','C','V','B','N','M',' ','SLET','OK']];
const STRASH=[{s:SPR.bottle,x:42,y:57},{s:SPR.bag,x:98,y:55},{s:SPR.rings,x:150,y:58},{s:SPR.can,x:197,y:55},{s:SPR.bag,x:230,y:56}];
function typeKey(ch){if(ch==='SLET'){st.name=st.name.slice(0,-1);sfx.move();return}if(ch==='OK'){st.kb=false;sfx.ui();return}if(!KEYS.includes(ch))return;if(ch===' '&&(!st.name||st.name.endsWith(' ')))return;if(st.name.length<10){st.name+=ch;sfx.move()}}
function pickOtter(i){if(st.otter!==i){st.otter=i;sfx.ui();save();say(['Havodder','Kæmpeodder','Dværgodder'][i])}}
function startMap(){st.name=nm();save();st.kb=false;go('map')}
function drawKb(t){
 Z(0,0,W,H,()=>{});R(b,0,0,W,H,'rgba(6,10,28,.62)');
 rr(b,8,138,W-16,218,14,'rgba(16,22,52,.98)');rr(b,8,138,W-16,3,1,YEL);
 T('DIT NAVN',34,152,{c:YEL});frame(34,166,330,38,'#fff','#0a1030',9);
 const w=st.name?T(st.name,46,175,{s:3}):0;if((t*2|0)%2===0)R(b,48+w,175,3,21,YEL);
 T(st.name.length+'/10',374,181,{c:'#8a94b8'});
 KROWS.forEach((row,ri)=>{let x=25;const y=214+ri*44;row.forEach(k=>{const w=k==='SLET'||k==='OK'?77:50;const ok=k==='OK';rr(b,x,y+3,w,40,9,'#070a1e');frame(x,y,w,40,ok?'#8a6a10':'#3a4470',ok?YEL:'#232c58',9);
  if(k===' ')R(b,x+14,y+26,22,2,'#fff');else if(k==='SLET')ic('back',x+w/2-11,y+11,2,'#fff');else if(ok)ic('check',x+w/2-11,y+11,2,DARK);else T(k,x+w/2,y+10,{s:3,a:'c'});
  Z(x-2,y-2,w+4,44,()=>typeKey(k));x+=w+4})})}
OD.screen('select',{
 enter(){say('Vælg din odder. Tryk på den, du bedst kan lide.')},
 draw(t){
  a.drawImage(BG.select,0,0);
  STRASH.forEach((o,i)=>a.drawImage(o.s,o.x,o.y+Math.round(Math.sin(t*1.4+i*2))));
  const sw=otterSwim(st.otter,(t*7|0)%4);
  a.save();a.translate(128,88+Math.round(Math.sin(t*1.8)*2));a.rotate(.5);a.drawImage(sw,-27,-12);drawAcc(a,'swim',-27,-12);a.restore();
  const r=rng(9);for(let i=0;i<16;i++){const bx=96+r()*60,by=64+r()*46,ph=r()*6;if(Math.sin(t*3+ph)>.2){R(a,bx,by,1,3,'#e8faff');R(a,bx-1,by+1,3,1,'#e8faff')}}
  for(let i=0;i<3;i++){const wx=9+i*108,wy=116,sel=i===st.otter;
   if(sel)rr(a,wx-2,wy-2,92,64,9,YEL);
   a.drawImage(WIN[i],wx,wy);
   {const oy2=wy+8+Math.round(Math.sin(t*2+i*2)*(sel?2:1));a.drawImage(otterSwim(i,sel?(t*7|0)%4:0),wx+17,oy2);drawAcc(a,'swim',wx+17,oy2)}
   if(sel){const ay=wy-9+Math.round(Math.abs(Math.sin(t*4))*-3);R(a,wx+40,ay,8,2,YEL);R(a,wx+41,ay+2,6,1,YEL);R(a,wx+42,ay+3,4,1,YEL);R(a,wx+43,ay+4,2,1,YEL)}}
  snow(t,60);
  blit();
  T('VÆLG DIN',54,26,{s:4,c:'#fff',o:'#151a3c',ow:2,sh:2,b:2});T('ODDER',54,62,{s:4,c:GOLD,o:'#2a2408',ow:2,sh:2,b:2});
  for(let i=0;i<3;i++){const wx=(9+i*108)*2,wy=232,sel=i===st.otter;P(wx+8,wy+78,160,34,'rgba(12,18,44,.82)',8);T(OV[i].name,wx+88,wy+84,{a:'c',c:sel?YEL:'#fff'});T(OV[i].fact,wx+88,wy+98,{a:'c',c:sel?'#fff':'#b8c4e4'});Z(wx,wy-12,176,132,()=>pickOtter(i))}
  P(408,128,208,98,'rgba(14,20,46,.88)',12);T('DIT NAVN',420,138,{c:YEL});
  const blink=(t*2|0)%2===0;frame(420,150,184,30,st.name?'#fff':(blink?YEL:'#fff'),'#0a1030',8);
  if(st.name){const w=T(st.name,430,158,{s:2});if(blink)R(b,432+w,158,2,14,YEL)}else T('TRYK OG SKRIV',430,161,{c:'#7a86b0'});
  Z(414,146,196,36,()=>{st.kb=true;sfx.ui()});
  btn(420,188,184,28,{icon:'play',label:'SVØM NED',fn:startMap});
  hand(560,206+Math.abs(Math.sin(t*4))*-5);
  soundBtn(W-56,10);
  if(st.kb)drawKb(t)},
 key(k,e){if(k==='Backspace'){st.name=st.name.slice(0,-1);e.preventDefault()}else if(k==='Enter'){if(st.kb)st.kb=false;else startMap()}else if(k==='Escape')st.kb=false;else if(k==='ArrowLeft'&&!st.kb)pickOtter((st.otter+2)%3);else if(k==='ArrowRight'&&!st.kb)pickOtter((st.otter+1)%3);else if(k.length===1)typeKey(k.toUpperCase())}
});

/* ============ VERDENSKORT (godkendt) ============
   Banerne låses op i rækkefølge. */
const unlocked=i=>i===0||st.prog[i-1]>0||st.prog[i]>0;
function startLevel(i,force){if(!force&&!unlocked(i)){st.sel=i;sfx.bad();say('Den bane er låst. Klar banen før den først.');return}st.sel=i;go('play',()=>OD.newGame(i))}
OD.screen('map',{
 enter(){const n=starSum();say(st.prog[8]>0?'Havet er reddet! Du kan spille banerne igen og samle flere stjerner.':n>0?'Vælg en bane.':'Tryk på bane et. Så starter vi.')},
 draw(t){
  a.drawImage(BG.map,0,0);
  const r=rng(33);for(let i=0;i<10;i++){const x=r()*AW|0,y=r()*AH|0,ph=r()*6;if(Math.sin(t*2.5+ph)>.6){R(a,x-1,y,3,1,'#fff');R(a,x,y-1,1,3,'#fff')}}
  a.drawImage(GLOBE,0,0);
  {const my=GC.y-GC.r-17+Math.round(Math.sin(t*1.4));a.drawImage(otterBack(st.otter,(t*2|0)%2),GC.x-27,my);drawAcc(a,'back',GC.x-27,my)}
  snow(t,AH);
  blit();
  if(nm()){P(30,12,measure('HEJ '+nm())+22,22,'rgba(18,24,58,.86)',8);T('HEJ',41,20,{c:YEL});T(nm(),41+measure('HEJ '),20)}
  T('VÆLG',32,50,Object.assign({s:5},TITLE_W));T('EN BANE',32,94,Object.assign({s:5},TITLE_Y));
  frame(30,142,300,84,'#c89a2a','#1a2448',12);
  WORLDS.forEach((n,w)=>{const y=152+w*24,s=WICON[w];rr(b,39,y-4,24,22,7,WDARK[w]);b.drawImage(s,Math.round(51-s.width/2),Math.round(y+7-s.height/2));T(n,72,y+4);for(let k=0;k<3;k++){const done=st.prog[w*3+k]>0;b.drawImage(done?SPR.star:SPR.starOff,268+k*18,y-1,11,11)}});
  const lv=LV[st.sel],open=unlocked(st.sel);
  frame(30,234,300,92,WDARK[lv.w],'#141c40',12);
  T('VERDEN '+(lv.w+1)+' · BANE '+lv.n+' AF 3',42,244,{c:WCOL[lv.w]});T(lv.name,42,260,{s:2});
  for(let k=0;k<3;k++)b.drawImage(k<(st.prog[st.sel]|0)?SPR.star:SPR.starOff,280+k*13,241,11,11);
  wrap(lv.d,30).slice(0,3).forEach((l,i)=>T(l,42,282+i*12,{c:'#c8d2f0'}));
  if(open)btn(236,282,84,34,{icon:'play',label:'SPIL',fn:()=>startLevel(st.sel)});
  else{rr(b,246,284,74,30,9,'#2c3352');ic('lock',274,289,2,'#9aa2c0')}
  LV.forEach((l,i)=>{const x=l.x*2,y=l.y*2,op=unlocked(i),done=st.prog[i]>0,pulse=op&&!done&&(t*3|0)%2===0;
   if(i===st.sel)rr(b,x-15,y-15,30,30,10,'#fff');
   rr(b,x-12,y-12,24,24,8,pulse?YEL:'#0c1430');rr(b,x-10,y-10,20,20,6,op||done?WCOL[l.w]:'#3a4266');
   if(op||done){R(b,x-5,y-9,10,2,'rgba(255,255,255,.45)');T(l.n,x,y-3,{a:'c',c:'#0c1430'})}else ic('lock',x-4,y-5,1,'#9aa2c0');
   if(done)b.drawImage(SPR.star,x+4,y-19,11,11);
   Z(x-17,y-17,34,34,()=>{st.sel=i;startLevel(i)})});
  const first=LV.findIndex((l,i)=>unlocked(i)&&!(st.prog[i]>0));
  if(first>=0){const l=LV[first];T(first===0?'START HER':'NÆSTE',l.x*2-24,l.y*2-3,{a:'r',c:YEL,o:DARK});hand(l.x*2-6,l.y*2+12+Math.abs(Math.sin(t*4))*-6)}
  btn(30,330,150,24,{icon:'back',label:'SKIFT ODDER',on:false,sc:1,fn:()=>go('select')});
  btn(192,326,138,28,{spr:SPR.shell,label:'BUTIK',sc:2,fn:()=>go('shop')});{const n=String(st.shells),bw=measure(n)+12;rr(b,330-bw+6,317,bw,17,8,DARK);rr(b,331-bw+6,318,bw-2,15,7,'#2c3a6c');T(n,330-bw/2+6,322,{a:'c'})}
  soundBtn(W-56,10)},
 key(k){if(k==='Enter'||k===' ')startLevel(st.sel);else if(k==='ArrowRight')st.sel=Math.min(8,st.sel+1);else if(k==='ArrowLeft')st.sel=Math.max(0,st.sel-1)}
});

/* ============ BUTIK ============
   Skaller bruges kun her. Hver ting har en fakta om havet. Ingen rigtige penge. */
const shop={sel:null};
function prevWear(){const w=Object.assign({},st.wear);if(shop.sel!=null){const it=ITEMS[shop.sel];w[it.slot]=it.id}return w}
function shopPick(i){shop.sel=i;sfx.ui();say(ITEMS[i].say)}
function buy(i){const it=ITEMS[i];if(st.owned.includes(it.id))return;if(st.shells<it.price){sfx.bad();say('Du mangler '+(it.price-st.shells)+' skaller. Spil en bane mere, så finder du flere.');return}
 st.shells-=it.price;st.owned.push(it.id);st.wear[it.slot]=it.id;save();sfx.win();say('Flot! Nu har odderen '+it.sayName+' på.')}
function wearToggle(i){const it=ITEMS[i];st.wear[it.slot]=st.wear[it.slot]===it.id?null:it.id;save();sfx.ui()}
OD.screen('shop',{
 enter(){shop.sel=null;say('Butikken! Her kan du bruge dine skaller på pynt til odderen. Tryk på en ting for at prøve den.')},
 draw(t){
  a.drawImage(BG.select,0,0);
  const r=rng(12);for(let i=0;i<14;i++){const bx=r()*AW,ph=r()*6,by=180-mod(t*12+r()*120,110);if(Math.sin(t*2+ph)>-.3)R(a,bx,by,1,1,'rgba(255,255,255,.7)')}
  blit();
  btn(20,14,118,30,{icon:'back',label:'KORTET',on:false,sc:1,fn:()=>go('map')});
  T('BUTIK',306,22,{s:4,c:'#fff',o:'#151a3c',ow:2,sh:2,b:2});
  P(W-202,16,136,32,'rgba(14,20,46,.88)',10);b.drawImage(SPR.shell,W-192,24,18,16);T('x '+st.shells,W-166,25,{s:2});
  soundBtn(W-56,12);
  const bob=Math.round(Math.sin(t*1.6)*3),ox=40,oy=76+bob;
  rr(b,ox+20,oy+78,170,3,1,'rgba(255,255,255,.45)');rr(b,ox+44,oy+86,120,2,1,'rgba(255,255,255,.3)');
  b.drawImage(otterBack(st.otter,(t*2|0)%2),ox,oy,208,80);drawAcc(b,'back',ox,oy,4,prevWear());
  P(20,200,272,146,'rgba(14,20,46,.92)',14);
  if(shop.sel==null){T('TRYK PÅ EN TING',34,214,{s:2,c:YEL});wrap('SÅ KAN DU PRØVE DEN PÅ DIN ODDER OG LÆRE NOGET OM HAVET.',40).forEach((l,i)=>T(l,34,242+i*13,{c:'#e4eaff'}));
   T('SKALLER FINDER DU, NÅR DU SPILLER BANERNE.',34,292,{c:'#9fb0e0'});hand(254,300+Math.abs(Math.sin(t*4))*-6)}
  else{const it=ITEMS[shop.sel],own=st.owned.includes(it.id),worn=st.wear[it.slot]===it.id;
   T(it.name,34,214,{s:2,c:YEL});T('VIDSTE DU?',34,238,{c:'#9fb0e0'});wrap(it.fact,40).slice(0,4).forEach((l,i)=>T(l,34,254+i*13,{c:'#e4eaff'}));
   if(voiceOK()){rr(b,240,206,44,32,10,'#2c3a6c');ic('sound',248,210,2,'#fff');Z(234,200,56,44,()=>say(it.say))}
   if(own)btn(34,306,150,30,{icon:worn?'cross':'check',label:worn?'TAG AF':'TAG PÅ',on:!worn,fn:()=>wearToggle(shop.sel)});
   else{const can=st.shells>=it.price;btn(34,306,150,30,{spr:SPR.shell,label:'KØB  '+it.price,on:can,fn:()=>buy(shop.sel)});if(!can){b.drawImage(SPR.shell,194,313,14,12);T((it.price-st.shells)+' MERE',212,317,{c:'#c8d2f0'})}}}
  /* otte ting i to rækker. Kortene er små, så tegningen er i 3x */
  ITEMS.forEach((it,i)=>{const x=300+(i%4)*84,y=60+(i>>2)*146,w=80,h=138,own=st.owned.includes(it.id),worn=st.wear[it.slot]===it.id,sel=shop.sel===i,can=st.shells>=it.price;
   rr(b,x,y+4,w,h,12,'#070a1e');frame(x,y,w,h,sel?YEL:(worn?'#2e9a4a':'#3a4470'),'#1c2654',12);
   const s=it.s,sc=s.width>12?3:4;b.globalAlpha=own||can||sel?1:.55;b.drawImage(s,Math.round(x+w/2-s.width*sc/2),Math.round(y+46-s.height*sc/2+(sel?Math.sin(t*4)*2:0)),s.width*sc,s.height*sc);b.globalAlpha=1;
   T(it.name,x+w/2,y+86,{a:'c'});
   if(own){if(worn){rr(b,x+w/2-26,y+104,52,20,9,'#2e9a4a');ic('check',x+w/2-18,y+109,1,'#fff');T('PÅ',x+w/2-2,y+110)}else T('DIN',x+w/2,y+110,{a:'c',c:'#9fb0e0'})}
   else{b.drawImage(SPR.shell,x+w/2-22,y+104,18,16);T(String(it.price),x+w/2+6,y+106,{s:2,c:can?YEL:'#8a94b8'})}
   Z(x-4,y-4,w+8,h+10,()=>shopPick(i))})},
 key(k){if(k==='Escape'||k==='Backspace')go('map')}
});

/* ============ SLUTSKÆRM (efter bane 9) ============ */
OD.screen('end',{
 enter(){st.ended=true;save();sfx.win();say('Havet er reddet! Tak for hjælpen'+(OD.nmSay()?', '+OD.nmSay():'')+'. Du har samlet '+st.plast+' stykker plastik og befriet '+st.freed+' dyr.')},
 draw(t){
  a.drawImage(BG.select,0,0);
  const fr=['fishA','cichlid','turtle','dolphin','cichlidB','flatfish'];fr.forEach((n,i)=>{const s=OD.S(n);a.drawImage(s,Math.round(mod(t*(14+i*3)+i*60,AW+60)-40),84+i*13+Math.round(Math.sin(t*2+i)*2))});
  const oy=92+Math.round(Math.sin(t*1.6)*2);a.drawImage(otterBack(st.otter,(t*2|0)%2),12,oy);drawAcc(a,'back',12,oy);
  snow(t,60);
  blit();
  T('HAVET ER',W/2,18,Object.assign({s:5,a:'c'},TITLE_W));T('REDDET!',W/2,62,Object.assign({s:5,a:'c'},TITLE_Y));
  frame(150,150,340,128,YEL,'#141c40',16);
  const rows=[[SPR.bottle,'PLASTIK SAMLET',st.plast],[SPR.crab,'DYR BEFRIET',st.freed],[SPR.star,'STJERNER',starSum()+'/27']];
  rows.forEach(([s,l,v],i)=>{const y=168+i*34;b.drawImage(s,170,y-4+Math.round((22-s.height*2)/2),s.width*2,s.height*2);T(l,204,y,{s:2,c:'#c8d2f0'});T(v,470,y,{s:2,a:'r',c:YEL})});
  T('TAK FOR HJÆLPEN'+(nm()?', '+nm():'')+'!',W/2,290,{s:2,a:'c',o:DARK});
  btn(180,314,130,36,{icon:'globe',label:'KORTET',fn:()=>go('map')});btn(330,314,130,36,{spr:SPR.shell,label:'BUTIK',on:false,fn:()=>go('shop')});
  soundBtn(W-56,10)},
 key(k){if(k==='Enter'||k===' ')go('map')}
});

/* ============ TESTKROGE ============
   window.__odder bruges af robotterne i tools/. Se README. */
window.__odder={
 st,get g(){return OD.g},get scr(){return OD.scr},get fading(){return OD.fading},get xmas(){return OD.XMAS},get todo(){return OD.TODO.slice()},
 go,tap:OD.tap,fit:OD.fit,levels:LV,get confirm(){return conf.open},
 /* start bane n (0 til 8), også selv om den er låst */
 start(n){startLevel(n,true)},
 /* slå den automatiske løkke fra og kør selv: step(dt) uden tegning, render() tegner ét billede */
 manual(on){OD.manual=!!on},
 step(dt){OD.tick(dt||1/60)},
 render(){OD.render()},
 /* det robotten kan gøre: skift bane (-1/1), hvirvel, svar på quiz, luk quiz */
 lane:OD.laneMove,whirl:OD.doWhirl,answer:OD.answer,closeQuiz:OD.closeQuiz,
 /* se fremad: [{k,type,lanes,x,w,tin,tout,boss}] */
 ahead:OD.ahead,mission:OD.mission,build:n=>OD.buildLevel(LV[n])
};
})();
