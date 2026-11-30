/* ============================================================
   ODDEREN REDDER HAVET · core.js
   Fælles grundlag: lærred, hjælpere, bitmapfont, ikoner, knapper,
   gem, lyd, oplæsning, input, skærmskift og hovedløkke.
   Alt hænger på window.OD. Kunst tegnes i 320x180 (OD.a) og
   tekst/UI i 640x360 (OD.b).
   ============================================================ */
(()=>{'use strict';
const OD=window.OD={VERSION:'V1.1'};
const W=640,H=360,AW=320,AH=180;
const mkc=(w,h)=>{const c=document.createElement('canvas');c.width=Math.max(1,w|0);c.height=Math.max(1,h|0);return c};
const stage=document.getElementById('stage'),cv=document.getElementById('c'),sx=cv.getContext('2d');
const buf=mkc(W,H),b=buf.getContext('2d');
const art=mkc(AW,AH),a=art.getContext('2d');
b.imageSmoothingEnabled=false;a.imageSmoothingEnabled=false;

/* ---------- juleudgave ----------
   Sandt i december. Kan tvinges med ?jul=1 og ?jul=0. Temaer og skærme spørger OD.XMAS. */
const qs=(()=>{try{return new URLSearchParams(location.search)}catch(e){return new URLSearchParams('')}})();
OD.XMAS=qs.get('jul')==='1'?true:qs.get('jul')==='0'?false:new Date().getMonth()===11;

/* ---------- små hjælpere ---------- */
const R=(ctx,x,y,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
/* afrundet kasse i pixelstil */
function rr(ctx,x,y,w,h,r,c){x=Math.round(x);y=Math.round(y);w=Math.round(w);h=Math.round(h);if(w<=0||h<=0)return;r=Math.max(0,Math.min(r|0,w>>1,h>>1));ctx.fillStyle=c;if(!r){ctx.fillRect(x,y,w,h);return}
 ctx.fillRect(x,y+r,w,h-2*r);for(let j=0;j<r;j++){const dy=r-j-.5,ins=Math.round(r-Math.sqrt(r*r-dy*dy));ctx.fillRect(x+ins,y+j,w-2*ins,1);ctx.fillRect(x+ins,y+h-1-j,w-2*ins,1)}}
const hex=c=>{const n=parseInt(c.slice(1),16);return[n>>16&255,n>>8&255,n&255]};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const mod=(n,m)=>((n%m)+m)%m;
const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296}}
function ell(ctx,cx,cy,rx,ry,col){ctx.fillStyle=col;for(let y=Math.ceil(cy-ry);y<=Math.floor(cy+ry);y++){const dy=(y-cy)/ry;const hw=rx*Math.sqrt(Math.max(0,1-dy*dy));const x0=Math.round(cx-hw),x1=Math.round(cx+hw);if(x1>x0)ctx.fillRect(x0,y,x1-x0,1)}}
function line(ctx,x0,y0,x1,y1,col){ctx.fillStyle=col;x0|=0;y0|=0;x1|=0;y1|=0;const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sxx=x0<x1?1:-1,syy=y0<y1?1:-1;let e=dx+dy;for(;;){ctx.fillRect(x0,y0,1,1);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sxx}if(e2<=dx){e+=dx;y0+=syy}}}
/* lodret farveforløb med ordnet raster (dither). stops: [[0,'#rrggbb'],...,[1,'#rrggbb']] */
function gradV(ctx,x0,y0,w,h,stops){const id=ctx.createImageData(w,h),d=id.data;for(let y=0;y<h;y++){const t=y/(h-1||1);let i=0;while(i<stops.length-2&&t>stops[i+1][0])i++;const A=hex(stops[i][1]),B=hex(stops[i+1][1]);const f=(t-stops[i][0])/(stops[i+1][0]-stops[i][0]);for(let x=0;x<w;x++){const th=(BAYER[(y&3)*4+(x&3)]+.5)/16;const c=f>th?B:A;const p=(y*w+x)*4;d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=255}}ctx.putImageData(id,x0,y0)}
/* 1 pixel omrids om en sprite */
function outl(c,col){const w=c.width,h=c.height,s=c.getContext('2d').getImageData(0,0,w,h).data;const o=mkc(w+2,h+2),x=o.getContext('2d');x.fillStyle=col;const op=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&s[(j*w+i)*4+3]>127;for(let j=-1;j<=h;j++)for(let i=-1;i<=w;i++){if(!op(i,j)&&(op(i-1,j)||op(i+1,j)||op(i,j-1)||op(i,j+1)))x.fillRect(i+1,j+1,1,1)}x.drawImage(c,1,1);return o}
/* sprite fra tegnrækker: sp(['.rr.','rrrr'],{r:'#f00'},'#400') */
function sp(rows,pal,ol){const h=rows.length,w=rows[0].length;const c=mkc(w,h),x=c.getContext('2d');rows.forEach((r,y)=>{for(let i=0;i<w;i++){const ch=r[i];if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i,y,1,1)}}});return ol?outl(c,ol):c}
/* sprite tegnet med kode: draw(w,h,ctx=>{...},omrids) */
function draw(w,h,fn,ol){const c=mkc(w,h);fn(c.getContext('2d'));return ol?outl(c,ol):c}
function wrap(str,max){const out=[];let cur='';for(const w of String(str).split(' ')){if((cur+' '+w).trim().length>max){out.push(cur);cur=w}else cur=(cur+' '+w).trim()}if(cur)out.push(cur);return out}
const DARK='#141a3a',INK='#2a1a14',YEL='#ffcf3b',GOLD='#f5c518',GREEN='#6ae088',RED='#ff4a5a';

/* ---------- bitmapfont 5x7 ---------- */
const FD={
'A':'.###./#...#/#...#/#####/#...#/#...#/#...#','B':'####./#...#/#...#/####./#...#/#...#/####.',
'C':'.####/#..../#..../#..../#..../#..../.####','D':'####./#...#/#...#/#...#/#...#/#...#/####.',
'E':'#####/#..../#..../####./#..../#..../#####','F':'#####/#..../#..../####./#..../#..../#....',
'G':'.####/#..../#..../#.###/#...#/#...#/.###.','H':'#...#/#...#/#...#/#####/#...#/#...#/#...#',
'I':'###/.#./.#./.#./.#./.#./###','J':'..###/....#/....#/....#/....#/#...#/.###.',
'K':'#...#/#..#./#.#../##.../#.#../#..#./#...#','L':'#..../#..../#..../#..../#..../#..../#####',
'M':'#...#/##.##/#.#.#/#.#.#/#...#/#...#/#...#','N':'#...#/##..#/##..#/#.#.#/#..##/#..##/#...#',
'O':'.###./#...#/#...#/#...#/#...#/#...#/.###.','P':'####./#...#/#...#/####./#..../#..../#....',
'Q':'.###./#...#/#...#/#...#/#.#.#/#..#./.##.#','R':'####./#...#/#...#/####./#.#../#..#./#...#',
'S':'.####/#..../#..../.###./....#/....#/####.','T':'#####/..#../..#../..#../..#../..#../..#..',
'U':'#...#/#...#/#...#/#...#/#...#/#...#/.###.','V':'#...#/#...#/#...#/.#.#./.#.#./.#.#./..#..',
'W':'#...#/#...#/#...#/#.#.#/#.#.#/##.##/#...#','X':'#...#/#...#/.#.#./..#../.#.#./#...#/#...#',
'Y':'#...#/#...#/.#.#./..#../..#../..#../..#..','Z':'#####/....#/...#./..#../.#.../#..../#####',
'Æ':'.######/#..#.../#..#.../######./#..#.../#..#.../#..####','Ø':'.####/#..##/#..##/#.#.#/##..#/##..#/####.',
'Å':'..#../.#.#./.###./#...#/#...#/#####/#...#/#...#/#...#',
'0':'.###./#...#/#...#/#.#.#/#...#/#...#/.###.','1':'..#../.##../..#../..#../..#../..#../.###.',
'2':'.###./#...#/....#/...#./..#../.#.../#####','3':'####./....#/....#/.###./....#/....#/####.',
'4':'...#./..##./.#.#./#..#./#####/...#./...#.','5':'#####/#..../####./....#/....#/#...#/.###.',
'6':'.###./#..../#..../####./#...#/#...#/.###.','7':'#####/....#/...#./..#../..#../..#../..#..',
'8':'.###./#...#/#...#/.###./#...#/#...#/.###.','9':'.###./#...#/#...#/.####/....#/....#/.###.',
' ':'.../.../.../.../.../.../...','.':'././././././#',',':'../../../../.#/.#/#.',
'!':'#/#/#/#/#/./#','?':'.###./#...#/....#/...#./..#../...../..#..',':':'././#/././#/.',
'/':'....#/....#/...#./..#../.#.../#..../#....','+':'...../..#../..#../#####/..#../..#../.....',
'x':'...../...../#...#/.#.#./..#../.#.#./#...#','·':'./././#/././.',
'%':'##..#/##..#/...#./..#../.#.../#..##/#..##','<':'...#/..#./.#../#.../.#../..#./...#','>':'#.../.#../..#./...#/..#./.#../#...'
};
const F={};for(const k in FD){const rows=FD[k].split('/');F[k]={rows,w:rows[0].length,up:rows.length===9}}
const glyph=ch=>F[ch]||F['?'];
function measure(str,sc=1,bold=0){let w=0;for(const ch of String(str))w+=(glyph(ch).w+1)*sc+bold;return Math.max(0,w-sc)}
const tcache=new Map();
function tcanvas(str,sc,col,o,ow,sh,bold){const key=str+'|'+sc+col+o+ow+sh+bold;let c=tcache.get(key);if(c)return c;if(tcache.size>700)tcache.clear();
  const pad=o?ow:0;c=mkc(measure(str,sc,bold)+pad*2+1,9*sc+pad*2+sh);const x=c.getContext('2d');
  const raw=(dx,dy,color)=>{x.fillStyle=color;let cx=pad+dx;for(const ch of str){const g=glyph(ch),off=g.up?0:2;g.rows.forEach((row,ry)=>{let run=0;for(let i=0;i<=row.length;i++){if(row[i]==='#')run++;else{if(run)x.fillRect(cx+(i-run)*sc,pad+dy+(ry+off)*sc,run*sc+bold,sc);run=0}}});cx+=(g.w+1)*sc+bold}};
  if(o){if(sh)for(let dx=-1;dx<=1;dx++)raw(dx*ow,ow+sh,o);for(let dx=-1;dx<=1;dx++)for(let dy=-1;dy<=1;dy++)if(dx||dy)raw(dx*ow,dy*ow,o)}
  raw(0,0,col);c.pad=pad;tcache.set(key,c);return c}
/* T: tekst på UI-lærredet. y er toppen af versalhøjden. opt: s størrelse, c farve, o omrids, a 'c'/'r', sh skygge, b fed */
function T(str,x,y,opt={}){str=String(str);const sc=opt.s||1;const c=tcanvas(str,sc,opt.c||'#fff',opt.o||'',opt.ow||(sc>=3?2:1),opt.sh||0,opt.b||0);const w=c.width-c.pad*2-1;let dx=x;if(opt.a==='c')dx=x-(w>>1);else if(opt.a==='r')dx=x-w;b.drawImage(c,Math.round(dx-c.pad),Math.round(y-c.pad-2*sc));return w}
const P=(x,y,w,h,c,r=7)=>rr(b,x,y,w,h,r,c||'rgba(14,20,46,.86)');
function frame(x,y,w,h,border,fill,r=8){rr(b,x,y,w,h,r,border);rr(b,x+2,y+2,w-4,h-4,Math.max(0,r-2),fill)}

/* ---------- ikoner (til knapper, forstås uden at læse) ---------- */
const ICONDEF={
 play:[9,11,(x,c)=>{for(let j=0;j<11;j++)R(x,0,j,Math.round((6-Math.abs(j-5))*1.5),1,c)}],
 back:[11,9,(x,c)=>{for(let i=0;i<5;i++)R(x,i,4-i,1,1+2*i,c);R(x,5,3,6,3,c)}],
 right:[6,11,(x,c)=>{for(let i=0;i<6;i++)R(x,i,i,1,11-2*i,c)}],
 up:[9,9,(x,c)=>{for(let i=0;i<5;i++)R(x,4-i,i,1+2*i,1,c);R(x,3,5,3,4,c)}],
 down:[9,9,(x,c)=>{for(let i=0;i<5;i++)R(x,4-i,8-i,1+2*i,1,c);R(x,3,0,3,4,c)}],
 sound:[14,12,(x,c)=>{R(x,0,4,3,4,c);for(let i=0;i<4;i++)R(x,3+i,3-i,1,6+2*i,c);R(x,9,4,1,4,c);R(x,8,3,1,1,c);R(x,8,8,1,1,c);R(x,12,2,1,8,c);R(x,11,1,1,1,c);R(x,11,10,1,1,c)}],
 mute:[14,12,(x,c)=>{R(x,0,4,3,4,c);for(let i=0;i<4;i++)R(x,3+i,3-i,1,6+2*i,c);for(let k=0;k<5;k++){R(x,9+k,3+k,1,2,c);R(x,13-k,3+k,1,2,c)}}],
 whirl:[15,15,(x,c)=>{for(let an=0;an<3.75*Math.PI;an+=.02){const r=.6+an*.55;R(x,Math.round(7+Math.cos(an)*r),Math.round(7+Math.sin(an)*r),1,1,c)}R(x,6,6,3,3,c)}],
 replay:[13,13,(x,c)=>{for(let an=0;an<6.283;an+=.02){if(an>4.5&&an<5.7)continue;for(const r of[4.2,5.3])R(x,Math.round(6+Math.cos(an)*r),Math.round(6+Math.sin(an)*r),1,1,c)}R(x,5,0,2,5,c);R(x,7,1,1,3,c);R(x,8,2,1,1,c)}],
 check:[11,9,(x,c)=>{line(x,0,4,3,7,c);line(x,0,5,3,8,c);line(x,3,7,10,0,c);line(x,3,8,10,1,c)}],
 cross:[9,9,(x,c)=>{line(x,0,0,8,8,c);line(x,1,0,8,7,c);line(x,0,1,7,8,c);line(x,8,0,0,8,c);line(x,7,0,0,7,c);line(x,8,1,1,8,c)}],
 lock:[9,11,(x,c)=>{R(x,2,0,5,1,c);R(x,1,1,1,4,c);R(x,7,1,1,4,c);R(x,0,5,9,6,c);R(x,4,7,1,2,DARK)}],
 flag:[9,11,(x,c)=>{R(x,0,0,1,11,c);R(x,1,0,7,5,c);R(x,8,1,1,3,c)}],
 globe:[13,13,(x)=>{ell(x,6.5,6.5,6.5,6.5,'#3484e4');ell(x,4,4,2.8,2.2,'#52c060');ell(x,9,8.5,2.2,2.8,'#52c060');R(x,3,2,2,1,'#a8d4ff')}]
};
const ICN={};
function icon(n,c='#fff',ol){const k=n+c+(ol||'');if(ICN[k])return ICN[k];const[w,h,f]=ICONDEF[n];return ICN[k]=draw(w,h,x=>f(x,c),ol)}
function ic(n,x,y,sc=2,c,ol){const s=icon(n,c,ol);b.drawImage(s,Math.round(x),Math.round(y),s.width*sc,s.height*sc);return s.width*sc}

/* ---------- trykzoner og knapper ---------- */
let zones=[];
const Z=(x,y,w,h,fn)=>zones.push({x,y,w,h,fn});
/* knap med ikon og/eller tekst. o: icon, spr (canvas), label, fn, on (gul), sc tekststørrelse, isc ikonstørrelse */
function btn(x,y,w,h,o){const on=o.on!==false,isc=o.isc||2,sc=o.sc||2;
 rr(b,x,y+3,w,h,9,'#070a1e');frame(x,y,w,h,on?'#8a6a10':'#2c3352',on?YEL:'#3e4770',9);if(on)R(b,x+9,y+3,w-18,2,'#ffe58a');
 const col=on?DARK:'#dfe5fa';const icv=o.spr||(o.icon?icon(o.icon,col):null);const iw=icv?icv.width*isc:0;const lw=o.label?measure(o.label,sc):0;const gap=icv&&o.label?8:0;let cx=x+(w-iw-gap-lw)/2;
 if(icv){b.drawImage(icv,Math.round(cx),Math.round(y+(h-icv.height*isc)/2),iw,icv.height*isc);cx+=iw+gap}
 if(o.label)T(o.label,cx,y+Math.round((h-7*sc)/2),{s:sc,c:col});
 if(o.fn)Z(x-5,y-5,w+10,h+12,o.fn)}

/* ---------- tilstand og gem (nøgle odderspil_v1, bagudkompatibel) ----------
   prog: {baneindeks 0 til 8: bedste stjerner}. plast: alt plastik samlet. freed: alle dyr befriet. */
const SAVE_KEY='odderspil_v1';
const st={name:'',otter:0,prog:{},plast:0,freed:0,sel:0,mute:false,kb:false,shells:0,owned:[],wear:{head:null,face:null,neck:null,belly:null},ended:false};
function load(){try{const s=JSON.parse(localStorage.getItem(SAVE_KEY)||'null');if(!s)return;const ITEM=OD.ITEM||{};
 st.name=String(s.name||'').slice(0,10);st.otter=[0,1,2].includes(s.otter)?s.otter:0;
 st.prog={};if(s.prog&&typeof s.prog==='object')for(let i=0;i<9;i++){const v=s.prog[i]|0;if(v>0)st.prog[i]=Math.min(3,v)}
 st.plast=Math.max(0,s.plast|0);st.freed=Math.max(0,s.freed|0);st.mute=!!s.mute;st.shells=Math.max(0,s.shells|0);st.ended=!!s.ended;
 st.owned=Array.isArray(s.owned)?s.owned.filter(id=>ITEM[id]):[];
 if(s.wear)for(const sl of['head','face','neck','belly']){const id=s.wear[sl];st.wear[sl]=id&&ITEM[id]&&st.owned.includes(id)?id:null}}catch(e){}}
const save=()=>{try{localStorage.setItem(SAVE_KEY,JSON.stringify({name:st.name,otter:st.otter,prog:st.prog,plast:st.plast,freed:st.freed,mute:st.mute,shells:st.shells,owned:st.owned,wear:st.wear,ended:st.ended}))}catch(e){}};
const isTouch=(()=>{try{return matchMedia('(pointer:coarse)').matches}catch(e){return false}})();
/* ny spiller på samme telefon: alt nulstilles undtagen lyd */
function newPlayer(){Object.assign(st,{name:'',otter:0,prog:{},plast:0,freed:0,sel:0,kb:false,shells:0,owned:[],wear:{head:null,face:null,neck:null,belly:null},ended:false});save()}
const nm=()=>st.name.trim();
const nmSay=()=>{const n=nm();return n?n.split(' ').map(w=>w.charAt(0)+w.slice(1).toLowerCase()).join(' '):''};

/* ---------- lyd (laves i kode) ---------- */
let AC=null;
function audioInit(){if(AC)return;try{AC=new(window.AudioContext||window.webkitAudioContext)()}catch(e){AC=null}}
function beep(f,dur,type,v,slide,delay){if(!AC||st.mute||OD.manual)return;try{if(AC.state==='suspended')AC.resume();const o=AC.createOscillator(),gn=AC.createGain(),t=AC.currentTime+(delay||0);o.type=type||'square';o.frequency.setValueAtTime(f,t);if(slide)o.frequency.linearRampToValueAtTime(Math.max(40,f+slide),t+dur);gn.gain.setValueAtTime(v||.04,t);gn.gain.linearRampToValueAtTime(0,t+dur);o.connect(gn);gn.connect(AC.destination);o.start(t);o.stop(t+dur+.03)}catch(e){}}
const sfx={pick(){beep(880,.06);beep(1320,.09,'square',.035,0,.06)},shell(){beep(1245,.06,'triangle',.07)},hit(){beep(190,.28,'sawtooth',.055,-110)},move(){beep(430,.05,'triangle',.05,140)},ui(){beep(660,.06,'square',.035)},whirl(){beep(260,.7,'sawtooth',.05,1000);beep(520,.7,'square',.025,900,.05)},win(){[523,659,784,1047].forEach((f,i)=>beep(f,.16,'square',.045,0,i*.13))},free(){beep(700,.08);beep(1050,.14,'square',.04,0,.08)},bad(){beep(230,.22,'square',.045,-70)},ok(){beep(784,.1);beep(1047,.18,'square',.04,0,.1)},
 eat(){beep(520,.05,'triangle',.07);beep(390,.07,'triangle',.07,0,.05)},warn(){beep(330,.12,'square',.04);beep(330,.12,'square',.04,0,.2)},cp(){beep(660,.08,'triangle',.06);beep(990,.14,'triangle',.06,0,.08)},leak(){beep(300,.1,'triangle',.035,-80)}};
/* oplæsning: kun når enheden har en dansk stemme */
let daVoice=null;
/* færdige lydfiler med Isabella (src/stemme.js og src/stemme-klip.js) */
try{if(window.Stemme&&window.STEMME_KLIP)OD.VOICE=window.Stemme({base:'lyd/',klip:window.STEMME_KLIP})}catch(e){OD.VOICE=null}
function pickVoice(){try{const v=speechSynthesis.getVoices();daVoice=v.find(x=>/^da/i.test(x.lang))||null}catch(e){daVoice=null}}
try{if('speechSynthesis' in window){pickVoice();speechSynthesis.addEventListener('voiceschanged',pickVoice)}}catch(e){}
const voiceOK=()=>!!(daVoice||OD.VOICE)&&!st.mute;
function say(t){OD.lastSay=t;if(!voiceOK()||!t||OD.manual)return;if(OD.VOICE){try{speechSynthesis.cancel()}catch(e){}if(OD.VOICE.say(t))return}if(!daVoice)return;try{speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=daVoice;u.lang=daVoice.lang;u.rate=.95;u.pitch=1.1;speechSynthesis.speak(u)}catch(e){}}
function toggleMute(){st.mute=!st.mute;save();if(st.mute){try{speechSynthesis.cancel()}catch(e){}if(OD.VOICE)OD.VOICE.stop()}else sfx.ui()}

/* ---------- skærme ----------
   OD.screen('navn',{enter(),update(dt),draw(t),key(k,e),swipe(d),tapFree(x,y),press(x,y),release()}) */
const screens={};
let scr='title',fade=0,fadeDir=0,nextScr=null,time=0;
function go(s,fn){if(nextScr)return;nextScr={s,fn};fadeDir=1;sfx.ui()}
function tick(dt){time+=dt;
 if(fadeDir){fade+=dt*4.5*fadeDir;if(fade>=1&&fadeDir===1){fade=1;scr=nextScr.s;if(nextScr.fn)nextScr.fn();nextScr=null;fadeDir=-1;const S=screens[scr];if(S&&S.enter)S.enter()}else if(fade<=0){fade=0;fadeDir=0}}
 const S=screens[scr];if(S&&S.update)S.update(dt)}
function render(){zones=[];const S=screens[scr];if(S)S.draw(time);
 if(fade>0){b.fillStyle='rgba(11,16,38,'+Math.min(1,fade)+')';b.fillRect(0,0,W,H)}
 sx.imageSmoothingEnabled=false;sx.drawImage(buf,0,0,cv.width,cv.height)}
function blit(ox=0,oy=0){b.drawImage(art,ox*2,oy*2,W,H)}

/* ---------- input ---------- */
let rot=false,scale=1,K=1,ptr=null;
function fit(){const vw=innerWidth,vh=innerHeight;rot=isTouch&&vh>vw*1.05;const aw=rot?vh:vw,ah=rot?vw:vh;scale=Math.min(aw/W,ah/H);stage.style.width=Math.floor(W*scale)+'px';stage.style.height=Math.floor(H*scale)+'px';stage.style.transform='translate(-50%,-50%)'+(rot?' rotate(90deg)':'');const k=Math.max(1,Math.min(4,Math.ceil(scale*(window.devicePixelRatio||1))));if(k!==K||cv.width!==W*k){K=k;cv.width=W*k;cv.height=H*k}}
addEventListener('resize',fit);fit();
function logical(e){const dx=e.clientX-innerWidth/2,dy=e.clientY-innerHeight/2;const lx=rot?dy:dx,ly=rot?-dx:dy;return{x:lx/scale+W/2,y:ly/scale+H/2}}
const cur=()=>screens[scr]||{};
addEventListener('pointerdown',e=>{audioInit();const p=logical(e);ptr={x:p.x,y:p.y,moved:false,swiped:false};const S=cur();if(S.press)S.press(p.x,p.y);e.preventDefault()},{passive:false});
/* ét baneskift pr. swipe, uanset hvor langt fingeren trækkes */
addEventListener('pointermove',e=>{if(!ptr)return;const p=logical(e);const S=cur();if(S.swipe&&!ptr.swiped&&(!S.canSwipe||S.canSwipe())){const dy=p.y-ptr.y;if(Math.abs(dy)>18&&Math.abs(dy)>Math.abs(p.x-ptr.x)){S.swipe(dy<0?-1:1);ptr.swiped=true}}if(Math.hypot(p.x-ptr.x,p.y-ptr.y)>12)ptr.moved=true;e.preventDefault()},{passive:false});
addEventListener('pointerup',()=>{const S=cur();if(S.release)S.release();if(ptr&&!ptr.swiped&&!ptr.moved)tap(ptr.x,ptr.y);ptr=null});
addEventListener('pointercancel',()=>{const S=cur();if(S.release)S.release();ptr=null});
addEventListener('contextmenu',e=>e.preventDefault());
function tap(x,y){if(fadeDir)return;for(let i=zones.length-1;i>=0;i--){const z=zones[i];if(x>=z.x&&x<z.x+z.w&&y>=z.y&&y<z.y+z.h){z.fn(x,y);return}}const S=cur();if(S.tapFree)S.tapFree(x,y)}
addEventListener('keydown',e=>{audioInit();if(fadeDir)return;const S=cur();if(S.key)S.key(e.key,e)});

/* ---------- hovedløkke ----------
   OD.manual=true stopper den automatiske løkke, så en robot selv kan kalde OD.tick(dt) og OD.render(). */
let last=0;
function loop(ts){const dt=Math.min(.05,(ts-last)/1000||0);last=ts;if(!OD.manual){tick(dt);render()}requestAnimationFrame(loop)}
function boot(){load();requestAnimationFrame(loop)}

Object.assign(OD,{W,H,AW,AH,mkc,a,b,art,buf,cv,R,rr,hex,BAYER,mod,clamp,rng,ell,line,gradV,outl,sp,draw,wrap,
 DARK,INK,YEL,GOLD,GREEN,RED,F,measure,T,P,frame,ICONDEF,icon,ic,Z,btn,st,save,load,newPlayer,isTouch,nm,nmSay,
 audioInit,beep,sfx,voiceOK,say,toggleMute,screens,screen:(n,o)=>{screens[n]=o},go,tick,render,blit,fit,tap,boot});
Object.defineProperties(OD,{scr:{get:()=>scr},time:{get:()=>time},fading:{get:()=>!!fadeDir},rot:{get:()=>rot}});
})();
