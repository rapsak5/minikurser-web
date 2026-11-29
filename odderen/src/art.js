/* ============================================================
   ODDEREN REDDER HAVET · art.js
   Fælles grafik. Alt slås op ved navn i SPRITE-REGISTERET:
     OD.def('navn',canvas)   registrerer eller erstatter en sprite
     OD.S('navn')            henter den (temaer kan lægge egne ind via theme.sprites)
   Pladsholdere er registreret med ph() og står nederst. Tegn en ny
   sprite med samme navn, så bruger motoren den uden andre ændringer.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD;
const {AW,AH,mkc,R,rr,hex,BAYER,mod,rng,ell,line,gradV,sp,draw,DARK,INK,YEL,F,st}=OD;

/* ---------- sprite-register ---------- */
const SPR=OD.SPR={};
OD.TODO=[];                                  /* navne på pladsholdere, der mangler rigtig grafik */
OD.def=(name,canvas)=>{SPR[name]=canvas;const i=OD.TODO.indexOf(name);if(i>=0)OD.TODO.splice(i,1);return canvas};
const ph=(name,canvas)=>{SPR[name]=canvas;OD.TODO.push(name);return canvas};
let MISSING=null;
/* OD.S(navn, tema): temaets sprites vinder over de fælles. En værdi i theme.sprites kan være et canvas eller et andet spritenavn. */
OD.S=(name,theme)=>{if(name&&name.getContext)return name;const o=theme&&theme.sprites&&theme.sprites[name];if(o)return o.getContext?o:(SPR[o]||SPR[name]||MISSING);return SPR[name]||MISSING};

/* ---------- fælles sprites (godkendt grafik) ---------- */
SPR.heart=sp(['.rr.rr.','rwrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],{r:'#e8283c',w:'#ff9aa8'},'#3a0a14');
SPR.heartOff=sp(['.rr.rr.','rrrrrrr','rrrrrrr','.rrrrr.','..rrr..','...r...'],{r:'#5a2a44'},'#2a1026');
SPR.shell=sp(['..ooo..','.olool.','ololool','olololo','.ooooo.','..ddd..'],{o:'#f08a24',l:'#ffb85a',d:'#b85c14'},'#5a2a08');
SPR.shellP=sp(['..ooo..','.olool.','ololool','olololo','.ooooo.','..ddd..'],{o:'#f078a0',l:'#ffb0c8',d:'#b84870'},'#5a1a34');
SPR.bottle=sp(['.b.wwwwww.','bbwwrrwwww','bbwlrrwwww','.b.wwwwww.'],{b:'#3a7fd8',w:'#dff0ff',l:'#ffffff',r:'#e04848'},'#24406a');
SPR.can=sp(['.sss.','rrrrr','rwwwr','rrrrr','rwwwr','rrrrr','.sss.'],{s:'#c8ccd8',r:'#d83030',w:'#f6f6f6'},'#4a1418');
SPR.bag=sp(['.g....g.','.g....g.','gggggggg','glgggggg','glgggggg','gggggggg','gggggggg','.gggggg.','..g..g..'],{g:'#a9bccc',l:'#d4e2ec'},'#51667c');
SPR.rings=sp(['.yy..yy..yy.','y..yy..yy..y','y..yy..yy..y','.yy..yy..yy.'],{y:'#f4eaa8'},'#6a6440');
SPR.jelly=sp(['..pppppp..','.pPPppppp.','pPPppppppp','pPpppppppp','pppppppppp','.pppppppp.','.d.d..d.d.','.d.d..d.d.','d..d..d..d','d.d..d..d.','..d....d..'],{p:'#f078a8',P:'#ffb8d0',d:'#c04880'},'#6a1a44');
SPR.crab=sp(['r.r.....r.r','rr.......rr','.rrrrrrrrr.','rrwrrrrrwrr','rrkrrrrrkrr','.rrrrrrrrr.','r.r.r.r.r.r'],{r:'#e04830',w:'#ffffff',k:'#201018'},'#5a1408');
SPR.star=sp(['....y....','....y....','...yyy...','yyyyyyyyy','.yyyyyyy.','..yyyyy..','..yyyyy..','.yyy.yyy.','.y.....y.'],{y:YEL},'#5a3c08');
SPR.starOff=sp(['....y....','....y....','...yyy...','yyyyyyyyy','.yyyyyyy.','..yyyyy..','..yyyyy..','.yyy.yyy.','.y.....y.'],{y:'#3a4266'},'#1a2040');
SPR.gullA=sp(['.....gg.......','......ggg.....','.......ggg....','wwwwwwwwwwwwy.','.wwwwwwwwkw...','...wwwwww.....'],{g:'#8a94a8',w:'#ffffff',y:'#f0a020',k:'#202030'},'#3a4460');
SPR.gullB=sp(['..............','..............','wwwwwwwwwwwwy.','.wwwwwgggkw...','...wwwggg.....','.......gg.....'],{g:'#8a94a8',w:'#ffffff',y:'#f0a020',k:'#202030'},'#3a4460');
SPR.fish=sp(['s..sss..','ssssssks','s..sss..'],{s:'#a8c8dc',k:'#203040'});
SPR.hand=sp(['....kk......','...kwwk.....','...kwwk.....','...kwwkkk...','...kwwkwwkk.','.kkkwwkwwkwk','kwwkwwwwwkwk','kwwwwwwwwwwk','.kwwwwwwwwwk','..kwwwwwwwk.','...kwwwwwwk.','....kwwwwk..','....kkkkkk..'],{k:'#1a1a2e',w:'#ffffff'});
SPR.oil=draw(22,9,x=>{ell(x,11,4,10.5,4,'#1a1426');ell(x,8,3,4,1.4,'#4a2f6e');R(x,13,2,3,1,'#2f6a8a');R(x,5,5,3,1,'#6a3a5a');R(x,15,5,2,1,'#3a7a6a')},'#07060c');
SPR.quiz=draw(14,14,x=>{rr(x,0,0,14,14,3,'#c89418');rr(x,1,1,12,12,2,YEL);R(x,2,1,10,1,'#ffe88a');R(x,2,12,10,1,'#b88410');F['?'].rows.forEach((r,j)=>{for(let i=0;i<5;i++)if(r[i]==='#')R(x,4+i,3+j,1,1,DARK)})},'#3a2a08');
SPR.urchin=draw(15,15,x=>{for(let k=0;k<14;k++){const an=k/14*6.283;line(x,7,7,Math.round(7+Math.cos(an)*7),Math.round(7+Math.sin(an)*7),'#4a1e66')}ell(x,7,7,4.2,4.2,'#7a3a9a');ell(x,6,6,2,1.6,'#9a5abc');R(x,5,5,2,1,'#c89ae0')},'#22082e');
SPR.carrot=draw(9,15,x=>{R(x,4,0,1,4,'#3aa04a');R(x,2,1,1,3,'#3aa04a');R(x,6,1,1,3,'#3aa04a');R(x,3,2,1,2,'#52c060');R(x,5,2,1,2,'#52c060');for(let j=0;j<11;j++){const w=Math.max(1,Math.round(7-j*.6));R(x,Math.round(4.5-w/2),4+j,w,1,'#f08a24')}R(x,2,6,2,1,'#b85c14');R(x,4,9,2,1,'#b85c14');R(x,3,12,2,1,'#b85c14');R(x,3,5,1,4,'#ffb85a')},'#4a2408');
function netCanvas(w,h,floatsTop){const c=mkc(w,h+3),x=c.getContext('2d'),oy=floatsTop?3:0;x.fillStyle='rgba(214,200,160,.20)';x.fillRect(1,oy,w-2,h);for(let j=0;j<h;j++)for(let i=0;i<w;i++)if((i+j)%4===0||mod(i-j,4)===0)R(x,i,oy+j,1,1,'#d6c8a0');R(x,0,oy,1,h,'#a89868');R(x,w-1,oy,1,h,'#a89868');const fy=floatsTop?0:h-1;for(let i=1;i<w-2;i+=5){R(x,i,fy,3,3,'#e8602c');R(x,i,fy,1,1,'#ff9a6a')}return c}
SPR.netTop=netCanvas(15,39,false);SPR.netBot=netCanvas(15,72,true);
SPR.netIcon=draw(12,14,x=>{x.drawImage(netCanvas(10,10,true),1,0)},'#4a3e20');
SPR.bundle=draw(22,20,x=>{for(let j=0;j<20;j++)for(let i=0;i<22;i++){const dx=(i-10.5)/11,dy=(j-9.5)/10;if(dx*dx+dy*dy<=1){if((i+j)%3===0||mod(i-j,3)===0)R(x,i,j,1,1,'#d6c8a0');else R(x,i,j,1,1,'rgba(214,200,160,.28)')}}R(x,9,0,3,1,'#a89868')});
SPR.crabTrapped=draw(17,13,x=>{x.drawImage(SPR.crab,2,2);for(let j=0;j<13;j++)for(let i=0;i<17;i++){const dx=(i-8)/8.5,dy=(j-6)/6.5;if(dx*dx+dy*dy<=1&&((i+j)%3===0||mod(i-j,3)===0))R(x,i,j,1,1,'#e6d8b0')}});

/* ikoner for de tre verdener */
SPR.wNord=draw(16,14,x=>{
 const ice=[[6,6],[5,7],[5,8,10,10],[4,9,10,11],[4,12],[3,12],[3,13]];
 ice.forEach((r,j)=>{for(let k=0;k<r.length;k+=2){R(x,r[k],j+1,r[k+1]-r[k]+1,1,'#ffffff');R(x,r[k+1],j+1,1,1,'#b4dcf4')}});
 R(x,7,3,1,4,'#cfe8f8');R(x,11,4,1,3,'#cfe8f8');
 for(let i=0;i<16;i++)R(x,i,8+((i>>1)%2),1,1,'#e8f8ff');
 R(x,4,10,9,1,'#8ccdf2');R(x,5,11,7,1,'#8ccdf2');R(x,6,12,5,1,'#8ccdf2');R(x,7,13,3,1,'#8ccdf2');
},DARK);
SPR.wTrop=draw(16,16,x=>{
 R(x,7,12,2,1,'#8a5a2a');R(x,7,9,2,3,'#8a5a2a');R(x,8,6,2,3,'#8a5a2a');R(x,8,5,1,1,'#6a4220');R(x,7,10,1,1,'#6a4220');R(x,8,7,1,1,'#6a4220');
 const G='#9cf06a',GD='#5cc84a';
 line(x,9,4,15,6,G);line(x,9,5,14,7,GD);line(x,9,4,2,6,G);line(x,9,5,3,7,GD);
 line(x,9,4,13,0,G);line(x,9,4,5,0,G);line(x,9,3,9,0,GD);R(x,8,5,3,2,'#7a4a20');R(x,9,5,1,1,'#a87040');
 for(let i=0;i<16;i++){R(x,i,13,1,3,'#56a8f4');R(x,i,13+((i>>1)%2),1,1,'#bfe6ff')}
},DARK);
SPR.wOcean=draw(17,11,x=>{
 const inE=(i,j)=>((i-10)/6.2)**2+((j-5)/4.6)**2<=1;
 for(let j=0;j<11;j++)for(let i=4;i<17;i++)if(inE(i,j)){let c='#ff8a1e';if(i===7||i===8||i===12)c='#ffffff';else if(i===6||i===9||i===11||i===13)c='#1e1418';if(j<=2&&c==='#ff8a1e')c='#ffb060';R(x,i,j,1,1,c)}
 for(let i=0;i<4;i++){const hh=4-i;R(x,i,5-hh,1,hh*2+1,i===0?'#1e1418':'#ff8a1e')}
 R(x,14,3,2,2,'#1e1418');R(x,14,3,1,1,'#ffffff');R(x,9,0,3,1,'#ff8a1e');
},DARK);
const WICON=[SPR.wNord,SPR.wTrop,SPR.wOcean];

/* pynt til odderen. Skaller kan kun bruges her, og hver ting har en fakta om havet */
SPR.aCrown=draw(12,8,x=>{R(x,1,6,10,2,'#2f8a48');R(x,1,6,10,1,'#4fb860');for(const[fx,h]of[[1,3],[4,5],[7,4],[10,3]]){for(let j=0;j<h;j++)R(x,fx+(j%2),5-j,1,1,'#6ad87a');R(x,fx+(h%2),5-h,1,1,'#e0b840')}},INK);
SPR.aStar=draw(9,9,x=>{for(let k=0;k<5;k++){const an=-Math.PI/2+k*2*Math.PI/5;line(x,4,4,Math.round(4+Math.cos(an)*4),Math.round(4+Math.sin(an)*4),'#ff7a4a')}ell(x,4,4.4,2.2,2.2,'#ff7a4a');R(x,4,4,1,1,'#ffc08a');R(x,3,3,1,1,'#ffc08a')},INK);
SPR.aGoggles=draw(9,5,x=>{R(x,0,1,4,2,'#2a2a3a');rr(x,3,0,6,5,2,'#ffcf3b');R(x,4,1,4,3,'#8fe0ff');R(x,4,1,2,1,'#ffffff')},INK);
SPR.aHat=draw(14,10,x=>{ell(x,7,8,6.6,5.8,'#2f6fe0');x.clearRect(0,9,14,1);R(x,0,6,14,3,'#1f4fb0');for(let i=0;i<14;i+=2)R(x,i,6,1,3,'#3a86f0');R(x,4,3,3,1,'#6aa8ff');ell(x,7,1.6,2.2,1.7,'#ffffff')},INK);
const ITEMS=[
 {id:'crown',slot:'head',s:SPR.aCrown,ax:7,ay:8,dx:0,dy:2,price:5,name:'TANGKRONE',sayName:'en tangkrone',
  fact:'TANGSKOVE GIVER LY OG MAD TIL MANGE DYR. DE OPTAGER OGSÅ CO2 FRA LUFTEN.',say:'Tangkrone. Tangskove giver ly og mad til mange dyr. De optager også CO2 fra luften.'},
 {id:'star',slot:'head',s:SPR.aStar,ax:5,ay:5,dx:-3,dy:0,price:10,name:'SØSTJERNE',sayName:'en søstjerne',
  fact:'EN SØSTJERNE KAN FÅ EN NY ARM, HVIS DEN MISTER EN.',say:'Søstjerne. En søstjerne kan få en ny arm, hvis den mister en.'},
 {id:'goggles',slot:'face',s:SPR.aGoggles,ax:7,ay:3,dx:1,dy:1,price:15,name:'DYKKERBRILLER',sayName:'dykkerbriller',
  fact:'HAVODDEREN KAN LUKKE ØRER OG NÆSE, NÅR DEN DYKKER.',say:'Dykkerbriller. Havodderen kan lukke ører og næse, når den dykker.'},
 {id:'hat',slot:'head',s:SPR.aHat,ax:8,ay:9,dx:-1,dy:4,price:20,name:'HUE',sayName:'en hue',
  fact:'HAVODDEREN HAR DEN TÆTTESTE PELS AF ALLE DYR. DEN HOLDER DEN VARM I DET KOLDE VAND.',say:'Hue. Havodderen har den tætteste pels af alle dyr. Den holder den varm i det kolde vand.'}];
const ITEM=Object.fromEntries(ITEMS.map(i=>[i.id,i]));
function drawAcc(ctx,pose,x,y,sc=1,wear){wear=wear||st.wear;const A=pose==='swim'?{h:[45,6],e:[51,10],n:[39,13],b:null}:{h:[41,6],e:[47,6],n:[34,12],b:[28,5]};
 if(OD.XMAS&&!wear.head){const s=OD.S('xmasHat');ctx.drawImage(s,Math.round(x+(A.h[0]-8)*sc),Math.round(y+(A.h[1]-7)*sc),s.width*sc,s.height*sc)}
 for(const slot of['belly','neck','face','head']){const id=wear[slot];if(!id||!ITEM[id])continue;const it=ITEM[id],base={face:A.e,head:A.h,neck:A.n,belly:A.b}[it.slot];if(!base)continue;
  ctx.drawImage(it.s,Math.round(x+(base[0]+it.dx-it.ax)*sc),Math.round(y+(base[1]+it.dy-it.ay)*sc),it.s.width*sc,it.s.height*sc)}}

/* ---------- oddere ---------- */
const OV=[
 {id:'hav',name:'HAVODDER',fact:'FLYDER PÅ RYGGEN',L:24,ry:5,body:'#7b4a2b',belly:'#9c6639',head:'#ecd9a8',snout:'#f7ecd0',flip:'#4a2a18'},
 {id:'kaempe',name:'KÆMPEODDER',fact:'VERDENS LÆNGSTE ODDER',L:30,ry:4.4,body:'#4f3122',belly:'#6b4631',head:'#5b3a28',snout:'#8a6244',flip:'#2e1a10',patch:'#ecd9a8'},
 {id:'dvaerg',name:'DVÆRGODDER',fact:'VERDENS MINDSTE ODDER',L:18,ry:4.6,body:'#8b7b6b',belly:'#b3a593',head:'#8b7b6b',snout:'#ece2d0',flip:'#5a4c40',patch:'#ece2d0',cheek:true}
];
const ocache={};
function otterSwim(vi,f){const key='s'+vi+f;if(ocache[key])return ocache[key];const v=OV[vi];
 return ocache[key]=draw(54,22,x=>{const hx=44,cy=11,rear=hx-v.L-3;
  for(let i=0;i<12;i++){const th=1+i*.3,wv=Math.round(Math.sin(f*Math.PI/2+i*.45)*1.7*(1-i/12));R(x,rear-11+i,Math.round(cy+1-th+wv),1,Math.max(2,Math.round(th*2)),v.body)}
  ell(x,hx-v.L/2-3,cy+1,v.L/2+3,v.ry,v.body);
  ell(x,hx-v.L/2-3,cy+3,v.L/2,v.ry-2.4,v.belly);
  const fo=f%2;R(x,rear+3,cy+4+fo,5,2,v.flip);R(x,rear+2,cy+5+fo,2,2,v.flip);R(x,hx-11,cy+4+(1-fo),4,2,v.flip);
  ell(x,hx,cy-1,6,5,v.head);
  if(v.cheek)ell(x,hx+1,cy+1.6,5,2.4,v.patch);else if(v.patch)ell(x,hx-1,cy+3,4,1.6,v.patch);
  ell(x,hx+5,cy,2.6,2.4,v.snout);
  R(x,hx+6,cy-2,2,2,INK);R(x,hx+2,cy-3,1,2,INK);R(x,hx-4,cy-6,2,2,v.body);
 },INK)}
function otterBack(vi,f){const key='b'+vi+f;if(ocache[key])return ocache[key];const v=OV[vi];const sh=Math.round((30-v.L)/2);
 return ocache[key]=draw(52,20,x=>{
  R(x,1+sh,13,9,2,v.body);R(x,sh,14,3,1,v.body);
  ell(x,24+sh/2,12,16-sh/2,4.6,v.body);ell(x,25+sh/2,10,12-sh/2,2.4,v.belly);
  R(x,9+sh,5+f%2,3,6,v.flip);R(x,13+sh,4+(1-f%2),3,6,v.flip);
  ell(x,41,10,6,5,v.head);
  if(v.cheek)ell(x,42,8,5,2.4,v.patch);else if(v.patch)ell(x,38,9,2,3,v.patch);
  ell(x,45,8,2.4,2.4,v.snout);
  R(x,46,5,2,2,INK);R(x,41,7,2,1,INK);R(x,36,13,2,2,v.body);
  ell(x,28,6,3,3,'#f08a24');R(x,27,4,1,4,'#ffb85a');R(x,29,4,1,4,'#ffb85a');
  R(x,24,7,2,2,v.flip);R(x,31,7,2,2,v.flip);
 },INK)}

/* ---------- baggrunde til skærmene ---------- */
/* ---------- baggrunde ---------- */
const BG={};
function stars(ctx,n,seed,yMax,x0=0,x1=AW){const r=rng(seed);for(let i=0;i<n;i++){const x=x0+(r()*(x1-x0))|0,y=(r()*yMax)|0;R(ctx,x,y,1,1,r()<.3?'#ffd860':(r()<.5?'#ffffff':'#9aa8e0'))}}
function building(ctx,x0,w,base,hm,lights){const prof=(t,pk,pow)=>t<pk?Math.pow(Math.sin(t/pk*Math.PI/2),pow):Math.pow(Math.cos((t-pk)/(1-pk)*Math.PI/2),.8);
 const layer=(xa,xb,pk,hmax,col,top,dot)=>{const ww=xb-xa;for(let i=0;i<ww;i++){const h=Math.round(hmax*prof(i/(ww-1),pk,1.15));if(h<=0)continue;R(ctx,xa+i,base-h,1,h,col);R(ctx,xa+i,base-h,1,1,top);for(let j=1;j<h;j++)if((xa+i+j*2)%4===0&&j%2===0)R(ctx,xa+i,base-h+j,1,1,dot)}};
 layer(x0,x0+w,.68,hm,'#8792b0','#b4bed4','#74809f');
 layer(x0+Math.round(w*.12),x0+Math.round(w*.52),.7,hm*.38,'#9aa5c2','#c2cbdf','#8590ae');
 layer(x0+Math.round(w*.3),x0+Math.round(w*.82),.6,hm*.62,'#c4cce0','#eef2fa','#aab4cc');
 if(lights)for(let i=6;i<w-8;i+=5)R(ctx,x0+i,base-2,1,1,'#ffe07a')}
function bridge(ctx,x0,x1,deckY,col,pylons){R(ctx,x0,deckY,x1-x0,2,col);for(let x=x0;x<x1;x+=6)R(ctx,x,deckY+2,1,6,col);for(const px of pylons){R(ctx,px-2,deckY-19,2,26,col);R(ctx,px+2,deckY-19,2,26,col);R(ctx,px-2,deckY-12,6,1,col);for(let k=1;k<=5;k++){line(ctx,px,deckY-19+k,px-k*5-2,deckY,col);line(ctx,px+2,deckY-19+k,px+k*5+4,deckY,col)}}}
function rays(ctx,list,y0,y1,alpha){for(const[x,w,s]of list)for(let y=y0;y<y1;y++){ctx.fillStyle='rgba(255,255,255,'+alpha+')';ctx.fillRect(Math.round(x+(y-y0)*s),y,w,1)}}
function cloud(ctx,cx,cy,w,col){ell(ctx,cx,cy,w/2,3,col);ell(ctx,cx-w*.15,cy-2,w*.28,3,col);ell(ctx,cx+w*.18,cy-1,w*.22,2.5,col);R(ctx,cx-w/2,cy+1,w,2,col)}

BG.title=draw(AW,AH,x=>{
 gradV(x,0,0,AW,118,[[0,'#1f2552'],[.22,'#473c78'],[.5,'#a2547c'],[.74,'#de7450'],[.9,'#f5a04c'],[1,'#fbc468']]);
 stars(x,40,7,46);
 const cl=(cx,cy,w)=>{rr(x,cx-w/2,cy-2,w,5,2,'#c05f78');R(x,cx-w/2+6,cy-2,w-20,1,'#dc7c8c');R(x,cx-w/2+8,cy+3,w-18,1,'#a84f70')};cl(64,43,46);cl(280,33,60);
 ell(x,243,108,12,12,'#ffe9a8');ell(x,243,108,9,9,'#fff4c8');
 building(x,90,116,118,23,true);
 bridge(x,250,AW,112,'#55608c',[276,308]);
 gradV(x,0,118,AW,62,[[0,'#f39a5c'],[.08,'#e07a72'],[.22,'#8a5e96'],[.42,'#3a4f9e'],[.7,'#22357e'],[1,'#151f58']]);
 const r=rng(11);for(let i=0;i<90;i++){const y=119+(r()*r()*58|0),xx=r()*AW|0,l=3+(r()*12|0);x.fillStyle=y<128?'rgba(255,214,150,.55)':y<140?'rgba(240,150,150,.30)':'rgba(120,150,230,.22)';x.fillRect(xx,y,l,1)}
 for(let i=0;i<14;i++){const wv=Math.max(2,14-i);R(x,243-wv/2+((i%2)?1:-1),119+i*2,wv,1,'#ffdc94')}
});
BG.select=draw(AW,AH,x=>{
 gradV(x,0,0,AW,60,[[0,'#86caf2'],[.6,'#b8e2f8'],[1,'#e6f6fd']]);
 cloud(x,50,17,38,'#ffffff');cloud(x,146,26,30,'#ffffff');cloud(x,250,12,44,'#ffffff');
 building(x,220,86,60,17,true);
 gradV(x,0,60,AW,120,[[0,'#62c4ec'],[.2,'#369cdc'],[.5,'#2274c8'],[.8,'#1c4ea0'],[1,'#172f72']]);
 R(x,0,60,AW,1,'#f4fcff');for(let i=0;i<AW;i+=7)R(x,i,61,4,1,'#b4e6fa');
 rays(x,[[40,14,.35],[118,10,.3],[196,18,.38],[262,12,.3]],62,180,.07);
 const r=rng(5);for(let i=0;i<36;i++)R(x,r()*AW|0,66+(r()*100|0),1,1,'rgba(255,255,255,.55)');
});
BG.map=draw(AW,AH,x=>{
 gradV(x,0,0,AW,AH,[[0,'#101a3c'],[.5,'#131f46'],[1,'#0e1634']]);
 const r=rng(3);for(let i=0;i<26;i++){const cx=r()*AW,cy=r()*AH;x.fillStyle='rgba(40,60,120,.18)';for(let k=0;k<30;k++)x.fillRect((cx+(r()-.5)*40)|0,(cy+(r()-.5)*18)|0,2,1)}
 stars(x,70,21,AH);
});
const WIN=[0,1,2].map(i=>{
 const cc=draw(88,60,x=>{
  const cols=[[[0,'#4a98f4'],[1,'#1f58bc']],[[0,'#4eac5c'],[1,'#256f38']],[[0,'#f8a838'],[1,'#d06a14']]][i];
  gradV(x,0,0,88,60,cols);rays(x,[[14,6,.25],[40,5,.2],[62,7,.25]],0,60,.10);
  if(i===0){const kelp=(kx,h)=>{for(let j=0;j<h;j++){const ox=Math.round(Math.sin(j*.35)*2);R(x,kx+ox,60-j,1,1,'#2f8a48');if(j%7===3){R(x,kx+ox+1,60-j,4,2,'#46b060');R(x,kx+ox-4,60-j-3,4,2,'#46b060')}}ell(x,kx,60-h,2,2,'#9a7a3a')};kelp(12,34);kelp(76,38);kelp(58,20)}
  if(i===1){for(const tx of[8,44,74]){R(x,tx,0,6,60,'#5a3a20');R(x,tx,0,1,60,'#7a5230');R(x,tx+5,0,1,60,'#3e2814')}for(let k=0;k<5;k++)ell(x,10+k*18,2,9,3,'#2f7a3c')}
  if(i===2){const br=(bx,by,len,ang,d,col)=>{const ex=bx+Math.cos(ang)*len,ey=by+Math.sin(ang)*len;line(x,bx,by,ex,ey,col);if(d>0){br(ex,ey,len*.72,ang-.6,d-1,col);br(ex,ey,len*.72,ang+.55,d-1,col)}};br(14,60,12,-Math.PI/2,3,'#f8e4c8');br(72,60,13,-Math.PI/2,3,'#f47890');br(50,60,7,-Math.PI/2,2,'#fbc0a0')}
 });
 const m=mkc(84,56),mx=m.getContext('2d');rr(mx,0,0,84,56,6,'#fff');mx.globalCompositeOperation='source-in';mx.drawImage(cc,-2,-2);
 return draw(88,60,x=>{rr(x,0,0,88,60,8,'#111a36');x.drawImage(m,2,2)})});

/* ---------- kloden på kortet ---------- */
const GC={x:236,y:100,r:62};
function makeGlobe(LV){return draw(AW,AH,x=>{
 const id=x.createImageData(AW,AH),d=id.data,{x:cx,y:cy,r}=GC;
 const polys=[{c:'#2f7a44',s:'#235e36',p:[[198,50],[226,45],[240,57],[233,72],[208,76],[200,64]]},{c:'#3fa050',s:'#2f7e3e',p:[[256,74],[278,76],[286,94],[271,105],[257,95]]},{c:'#52c060',s:'#3a9c4a',p:[[183,106],[205,99],[218,118],[214,140],[203,139],[189,124]]}];
 const inP=(p,px,py)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[xi,yi]=p[i],[xj,yj]=p[j];if((yi>py)!==(yj>py)&&px<(xj-xi)*(py-yi)/(yj-yi)+xi)c=!c}return c};
 const oc=['#56a8f4','#3484e4','#2362c4','#1a469c','#16357e'].map(hex);
 const set=(p,c,al=255)=>{d[p]=c[0];d[p+1]=c[1];d[p+2]=c[2];d[p+3]=al};
 for(let y=0;y<AH;y++)for(let xx=0;xx<AW;xx++){const dx=xx-cx+.5,dy=y-cy+.5,dd=Math.hypot(dx,dy),p=(y*AW+xx)*4,th=(BAYER[(y&3)*4+(xx&3)]+.5)/16;
  if(dd<=r){const s=(dx*.72+dy*.7)/r;const v=Math.max(0,Math.min(3.999,(s+1.05)*1.9));const lo=v|0,fr=v-lo;let col=oc[fr>th?lo+1:lo];
   if(dy<-r+8+Math.sin(xx*.6)*1.5)col=hex(dy<-r+6?'#f4f9ff':(th>.5?'#f4f9ff':'#cfe4f8'));
   else{let hit=false;for(const pg of polys)if(inP(pg.p,xx,y)){col=hex(s>.25+th*.3?pg.s:pg.c);hit=true;break}
    if(!hit){if(Math.hypot(xx-248,y-140)<22&&(xx+y)%2===0)col=hex(s>.6?'#c86a14':'#f08a24');else if(Math.hypot(xx-272,y-131)<10&&(xx+y)%2===0)col=hex('#c8a868')}}
   set(p,col)}
  else if(dd<=r+1.4)set(p,hex('#0c1430'));
  else if(dd<r+10){const f=1-(dd-r-1.4)/8.6;if(f*.9>th)set(p,hex('#24418e'))}}
 x.putImageData(id,0,0);
 for(let ang=3.35;ang<4.35;ang+=.012){R(x,cx+Math.cos(ang)*(r-4),cy+Math.sin(ang)*(r-4),1,1,'#a8d4ff')}
 line(x,196,110,203,121,'#3484e4');line(x,203,121,212,134,'#3484e4');
 for(let i=0;i<LV.length-1;i++){const A=LV[i],B=LV[i+1],n=Math.hypot(B.x-A.x,B.y-A.y)/4|0;for(let k=1;k<n;k++)R(x,A.x+(B.x-A.x)*k/n,A.y+(B.y-A.y)*k/n,1,1,'#dff0ff')}
})}

MISSING=draw(10,10,x=>{R(x,0,0,10,10,'#ff3ad0');R(x,2,2,6,6,'#3a0030')});

/* barrierer: net og rødder, der spærrer en eller to baner fra top eller bund.
   Navne: <type>Top1, <type>Top2, <type>Bot1, <type>Bot2 (tallet er antal baner). */
SPR.netTop1=SPR.netTop;SPR.netBot2=SPR.netBot;
SPR.netTop2=netCanvas(15,69,false);SPR.netBot1=netCanvas(15,40,true);
OD.netCanvas=netCanvas;

/* net om et fanget dyr, tilpasset dyrets størrelse */
const bcache={};
OD.bundleFor=(w,h,col)=>{const k=w+'x'+h+(col||'');if(bcache[k])return bcache[k];const c1=col||'#d6c8a0';return bcache[k]=draw(w,h,x=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++){const dx=(i-(w-1)/2)/(w/2),dy=(j-(h-1)/2)/(h/2);if(dx*dx+dy*dy<=1){if((i+j)%3===0||mod(i-j,3)===0)R(x,i,j,1,1,c1);else{x.fillStyle='rgba(214,200,160,.28)';x.fillRect(i,j,1,1)}}}R(x,(w>>1)-1,0,3,1,'#a89868')})};

/* ============================================================
   PLADSHOLDERE · TODO-ART
   Simple, genkendelige former. Opus tegner dem pænt bagefter:
   OD.def('navn', OD.sp([...]) eller OD.draw(w,h,ctx=>{...},omrids)).
   Dyr tegnes med næsen mod højre. Farer tegnes, som de ses i banen.
   ============================================================ */
const fishShape=(w,h,body,belly,eye='#101820')=>draw(w,h,x=>{const t=Math.round(w*.22);ell(x,t+(w-t)/2,h/2,(w-t)/2,h/2-.2,body);ell(x,t+(w-t)/2,h*.68,(w-t)/2-1,h*.22,belly);for(let i=0;i<t+1;i++){const hh=Math.max(1,Math.round((t+1-i)/(t+1)*h*.9));R(x,i,Math.round(h/2-hh/2),1,hh,body)}R(x,w-4,Math.round(h/2)-2,1,1,eye)},INK);
/* dyr, der kan befris */
ph('fishA',fishShape(15,8,'#8aa2b4','#d8e4ec'));                       /* TODO-ART torsk */
ph('flatfish',draw(15,8,x=>{ell(x,8,4,6.5,3.6,'#a88a5a');R(x,0,3,3,2,'#a88a5a');R(x,5,2,1,1,'#6a5230');R(x,9,5,1,1,'#6a5230');R(x,7,3,1,1,'#6a5230');R(x,11,2,1,1,'#101820');R(x,12,4,1,1,'#101820')},INK)); /* TODO-ART fladfisk (rødspætte) */
ph('cichlid',fishShape(12,8,'#3a8af0','#ffd24a'));                     /* TODO-ART ciklide (Malawisøen), gerne flere farver */
ph('cichlidB',fishShape(12,8,'#f0a020','#fff0a0'));                    /* TODO-ART ciklide, gul variant */
ph('turtle',draw(17,11,x=>{ell(x,8,5,6,4.4,'#3f8a50');ell(x,8,4,4,2.4,'#6ab870');ell(x,15,5,2,1.8,'#8ac070');R(x,3,9,3,2,'#8ac070');R(x,10,9,3,2,'#8ac070');R(x,0,5,2,1,'#8ac070');R(x,16,4,1,1,'#101820')},INK)); /* TODO-ART havskildpadde */
ph('dolphin',draw(27,11,x=>{ell(x,13,6,11,3.8,'#e89ab0');ell(x,13,7.5,9,2,'#f8c8d4');R(x,23,5,4,2,'#e89ab0');R(x,0,3,3,2,'#e89ab0');R(x,0,7,3,2,'#e89ab0');R(x,1,5,3,2,'#e89ab0');R(x,11,1,4,2,'#d0809a');R(x,21,4,1,1,'#101820')},INK)); /* TODO-ART flodelfin (boto, lyserød) */
ph('hammerhead',draw(36,14,x=>{ell(x,16,7,13,3.6,'#7a8a9c');ell(x,16,8.6,11,1.8,'#c8d2dc');R(x,30,2,3,10,'#7a8a9c');R(x,29,6,2,2,'#7a8a9c');R(x,31,2,1,1,'#101820');R(x,31,11,1,1,'#101820');for(let i=0;i<5;i++){R(x,i,6-i,1,2,'#7a8a9c');R(x,i,7+i,1,2,'#7a8a9c')}for(let i=0;i<4;i++)R(x,13+i,3-i,2,1,'#66768a')},INK)); /* TODO-ART hammerhaj */
ph('bagWrap',draw(22,20,x=>{R(x,5,0,2,3,'#a9bccc');R(x,15,0,2,3,'#a9bccc');for(let j=3;j<20;j++)for(let i=0;i<22;i++){const dx=(i-10.5)/11,dy=(j-11)/9;if(dx*dx+dy*dy<=1){x.fillStyle=(i+j)%2?'rgba(212,226,236,.75)':'rgba(169,188,204,.35)';x.fillRect(i,j,1,1)}}R(x,4,6,1,8,'#fff')}));   /* TODO-ART plastikpose om et fanget dyr (gennemsigtig) */
/* ting der hører til missioner */
ph('plug',draw(9,9,x=>{rr(x,1,0,7,4,1,'#c8843a');R(x,2,4,5,5,'#a86a28');R(x,2,1,5,1,'#e8a85a')},INK));        /* TODO-ART prop til tankerens læk */
ph('cup',draw(7,9,x=>{R(x,0,0,7,2,'#f4f4f4');for(let j=0;j<7;j++)R(x,j>3?1:0,2+j,j>3?5:7,1,'#e04848');R(x,1,3,1,4,'#ff8a8a')},'#4a1418'));  /* TODO-ART plastikkrus */
ph('straw',draw(11,5,x=>{R(x,0,2,8,1,'#ff7ab0');R(x,8,1,2,1,'#ff7ab0');R(x,10,0,1,1,'#ff7ab0');R(x,2,2,1,1,'#fff');R(x,5,2,1,1,'#fff')},'#5a1a3a')); /* TODO-ART sugerør */
ph('buoy',draw(9,16,x=>{R(x,4,0,1,6,'#e8e8f0');R(x,5,0,3,3,'#ffcf3b');ell(x,4.5,10,4,4.5,'#e8483a');R(x,1,9,7,2,'#f4f4f4')},INK));   /* TODO-ART bøje ved checkpoint */
/* farer */
ph('rock',draw(20,15,x=>{ell(x,10,9,9.5,6.5,'#687288');ell(x,7,6,5,2.6,'#8892a8');R(x,12,10,4,1,'#4a5268');R(x,5,11,3,1,'#4a5268')},'#1c2238'));   /* TODO-ART stor sten */
ph('log',draw(30,9,x=>{rr(x,0,0,30,9,3,'#7a5230');R(x,2,1,26,1,'#a87848');R(x,2,7,26,1,'#4e3018');ell(x,27,4,2,3.4,'#c89a60');R(x,8,4,5,1,'#4e3018');R(x,16,3,4,1,'#4e3018')},'#2a1608'));  /* TODO-ART fældet stamme */
ph('mercury',draw(20,13,x=>{ell(x,7,7,6.5,5,'#9aa0b0');ell(x,13,6,6,5,'#b4bac8');ell(x,10,8,6,4,'#c8ced8');R(x,5,5,2,1,'#fff');R(x,13,4,2,1,'#fff');R(x,9,9,1,1,'#6a7080');R(x,14,8,1,1,'#6a7080')},'#3a4050'));  /* TODO-ART sky af kviksølv */
ph('hook',draw(8,20,x=>{R(x,4,0,1,13,'#d8dce8');R(x,4,13,1,5,'#b0b6c8');R(x,1,18,4,1,'#b0b6c8');R(x,0,15,1,3,'#b0b6c8');R(x,1,14,1,1,'#e8ecf4')},'#2a3040'));   /* TODO-ART fiskekrog med line */
ph('barrel',draw(12,14,x=>{rr(x,0,0,12,14,2,'#3a8a5a');R(x,0,3,12,1,'#24603c');R(x,0,10,12,1,'#24603c');R(x,2,1,1,12,'#5ab07a');R(x,5,5,3,3,'#f4d020')},'#0e2a1a'));  /* TODO-ART tønde */
ph('ghost',draw(19,17,x=>{for(let j=0;j<17;j++)for(let i=0;i<19;i++){const dx=(i-9)/9.5,dy=(j-8)/8.5,d=dx*dx+dy*dy;if(d<=1&&((i+j)%3===0||mod(i-j,4)===0))R(x,i,j,1,1,d>.6?'#6a9a8a':'#9ad0b8')}R(x,3,15,1,2,'#6a9a8a');R(x,14,15,1,2,'#6a9a8a')}));   /* TODO-ART spøgelsesnet (klump) */
ph('reefShark',draw(32,13,x=>{ell(x,16,7,13,3.8,'#8a9ab0');ell(x,16,8.8,11,1.8,'#e4ecf2');for(let i=0;i<5;i++){R(x,i,6-i,1,2,'#8a9ab0');R(x,i,7+i,1,2,'#8a9ab0')}for(let i=0;i<4;i++)R(x,13+i,3-i,2,1,'#74849a');R(x,26,6,1,1,'#101820');R(x,26,9,3,1,'#fff')},INK));  /* TODO-ART venlig revhaj (smiler) */
ph('trawl',draw(42,24,x=>{for(let j=0;j<24;j++){const hw=Math.round(8+j*0+ (1-Math.abs(j-11.5)/12)*4);for(let i=0;i<34;i++){const open=Math.abs(j-11.5)<=4+i*.24;if(open&&((i+j)%4===0||mod(i-j,4)===0))R(x,i,j,1,1,'#d6c8a0')}}R(x,34,1,3,22,'#8a6a3a');R(x,37,0,5,3,'#687288');R(x,37,21,5,3,'#687288');for(let j=3;j<21;j+=4)R(x,36,j,2,2,'#e8602c')},'#2a2010'));   /* TODO-ART trawlnet der fejer en bane (åbning mod højre) */
ph('trawlBack',draw(30,110,x=>{for(let j=0;j<110;j++)for(let i=0;i<24;i++)if((i+j)%4===0||mod(i-j,4)===0)R(x,i,j,1,1,'#d6c8a0');R(x,24,0,3,110,'#8a6a3a');for(let j=4;j<110;j+=9)R(x,26,j,3,3,'#e8602c')}));   /* TODO-ART bundtrawlet, der jager bag odderen i Kattegat */
['Top1','Top2','Bot1','Bot2'].forEach(k=>{const top=k[0]==='T',n=+k[3],h=top?(n===1?39:69):(n===1?43:75);
 ph('root'+k,draw(15,h,x=>{const r=rng(n*7+(top?1:2));for(let i=0;i<4;i++){const bx=2+i*3;for(let j=0;j<h;j++){const ox=Math.round(Math.sin(j*.22+i*2)*1.6);R(x,bx+ox,j,2,1,i%2?'#6a4424':'#8a5a30')}}for(let i=0;i<6;i++)R(x,r()*13,r()*h,3,1,'#4a2e14')},'#22130a'))});   /* TODO-ART rødder og grene fra top og bund */
/* bosser (tegnes i højre side af skærmen af motoren, temaet kan overtage med theme.drawBoss) */
ph('bossTanker',draw(120,30,x=>{R(x,0,10,120,14,'#b03a2a');for(let i=0;i<6;i++)R(x,i,24+i,120-i*2,1,'#7a2418');R(x,0,10,120,2,'#d85a48');R(x,84,0,24,10,'#e8e8f0');R(x,88,3,4,3,'#3a6a9a');R(x,96,3,4,3,'#3a6a9a');R(x,20,6,40,4,'#4a4a5a');R(x,10,16,3,3,'#1a1426');R(x,40,18,3,3,'#1a1426');R(x,66,16,3,3,'#1a1426')},'#2a0e08'));   /* TODO-ART olietankeren set fra siden på overfladen */
ph('bossPlug',draw(64,116,x=>{const r=rng(5);const cols=['#dff0ff','#d83030','#a9bccc','#f4eaa8','#3a7fd8','#8a94a8'];for(let i=0;i<260;i++){const px=r()*56+2,py=r()*110+2,dx=(px-32)/32,dy=(py-58)/58;if(dx*dx+dy*dy<1)R(x,px,py,3+r()*5,2+r()*3,cols[r()*cols.length|0])}},'#24304a'));   /* TODO-ART skraldeproppen: stor prop af affald */
ph('bossNet',draw(64,116,x=>{for(let j=0;j<116;j++)for(let i=0;i<64;i++){const dx=(i-32)/32,dy=(j-58)/58,d=dx*dx+dy*dy;if(d<=1&&((i+j)%4===0||mod(i-j,4)===0))R(x,i,j,1,1,d>.7?'#5a8a7a':'#9ad0b8')}}));   /* TODO-ART kæmpenettet: stort spøgelsesnet */
/* missionsikoner til HUD og billedinstruktion */
ph('leakIcon',draw(14,10,x=>{for(let i=0;i<14;i++){R(x,i,4+((i>>1)%2),1,6,'#3484e4');R(x,i,4+((i>>1)%2),1,1,'#bfe6ff')}R(x,4,0,6,3,'#dff0ff');R(x,3,1,1,1,'#3a7fd8')},DARK));   /* TODO-ART plastik der slipper ud i havet */
ph('kelpIcon',draw(9,14,x=>{for(let j=0;j<14;j++){const ox=Math.round(Math.sin(j*.7)*1.5);R(x,4+ox,j,2,1,'#2f8a48');if(j%4===1)R(x,ox+(j%8===1?5:1),j,3,2,'#46b060')}},DARK));   /* TODO-ART kelp */
ph('coralIcon',draw(13,12,x=>{R(x,6,6,2,6,'#f47890');R(x,2,2,2,7,'#f47890');R(x,10,3,2,6,'#f47890');R(x,2,8,10,2,'#f47890');R(x,6,0,2,6,'#ff9ab0')},DARK));   /* TODO-ART koral */
ph('netBag',draw(13,14,x=>{R(x,5,0,3,2,'#a89868');for(let j=2;j<14;j++)for(let i=0;i<13;i++){const dx=(i-6)/6.5,dy=(j-8)/6;if(dx*dx+dy*dy<=1)R(x,i,j,1,1,(i+j)%2?'#d6c8a0':'#7a6a40')}R(x,4,7,3,2,'#dff0ff');R(x,7,9,2,2,'#d83030')},DARK));   /* TODO-ART net fyldt med plastik */
ph('gapIcon',draw(13,9,x=>{for(let j=0;j<9;j++)for(let i=0;i<6;i++)if((i+j)%2===0)R(x,i,j,1,1,'#d6c8a0');R(x,6,0,1,9,'#8a6a3a');R(x,9,3,4,3,'#9c6639')},DARK));   /* TODO-ART trawl tæt på odder (afstandsmåler) */
/* baggrundsdyr, der ikke er farlige */
ph('piranha',fishShape(10,7,'#8a3a3a','#e86a4a'));                     /* TODO-ART piranha (kun baggrund) */
ph('arapaima',fishShape(26,7,'#4a6a5a','#c85a4a'));                    /* TODO-ART arapaima (kun baggrund) */
/* jul */
ph('xmasHat',draw(13,10,x=>{for(let j=0;j<7;j++)R(x,5-Math.min(4,j),1+j,3+j,1,'#d82a2a');R(x,1,2,3,2,'#d82a2a');R(x,0,8,11,2,'#f4f4f4');ell(x,1,1.5,1.5,1.5,'#f4f4f4')},INK));   /* TODO-ART nissehue */

/* sne til juleudgaven: enkle fnug uden tilstand. yMax er, hvor langt ned de falder. TODO-ART pænere sne */
OD.drawSnow=(ctx,t,yMax=AH,n=44)=>{const r=rng(1224);ctx.fillStyle='#ffffff';for(let i=0;i<n;i++){const x0=r()*AW,sp=7+r()*12,ph=r()*6,y0=r()*yMax;const y=mod(y0+t*sp,yMax),x=mod(x0+Math.sin(t*.8+ph)*4,AW);ctx.fillRect(x|0,y|0,r()<.3?2:1,1)}};
OD.drawAcc=drawAcc;
Object.assign(OD,{ITEMS,ITEM,OV,otterSwim,otterBack,WICON,BG,WIN,stars,building,bridge,rays,cloud,makeGlobe,GC});
})();
