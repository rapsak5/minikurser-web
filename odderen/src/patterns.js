/* ============================================================
   ODDEREN REDDER HAVET · patterns.js
   Mønstersproget og banebyggeren. Ingen tegning her.

   ET MØNSTER er tre rækker tegn, én pr. svømmebane (top|midt|bund).
   Hver kolonne er 16 pixels bane. Eksempel:  'x..pp|..s..|N....'

   TEGN
     .  tom
     p  plastik (tilfældig type fra banens plast-liste)
     s  skal
     a  fanget dyr (fra banens animals-liste). Svøm ind i det for at befri det
     u  mad (banens food, fx søpindsvin i Kelpskoven)
     k  nøgleting (banens key, fx propper til tankeren)
     q  quizkasse
     x y z  banens tre faretyper (level.haz.x, .y, .z)
     N  barriere (level.haz.N, fx net eller rødder). Sæt N i de baner, der spærres.
        Skal røre top eller bund: N i bane 1 alene bliver til bane 1+2 fra bunden.
     T  fejer bagfra med advarsel (level.haz.T, fx trawl). Sæt T i en eller to baner.
   Tegn, banen ikke har noget til (fx T uden haz.T), bliver til tomme felter.

   spaceOut() retter alt til bagefter, så banen altid kan klares.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD,{rng,clamp}=OD;
const COL=16,START=440,OX=92,SPAWN_X=336,LEAD=SPAWN_X-OX,CPGAP=14;
const NEED=.55;      /* sekunder til ét baneskift: reaktion og svømmetur */
const BLOCK=40;      /* pixels en fare fylder omkring odderen, mens den passerer */

/* ---------- faretyper ----------
   spr: spritenavn. move: 'bob' gynger op og ned. vx: driver selv mod odderen (pixels/sek).
   barrier: spærrer baner fra top eller bund (sprites <navn>Top1, Top2, Bot1, Bot2).
   chase: kommer bagfra efter en advarsel (warn sekunder) med farten v. friendly: tegnes som et venligt dyr. */
const HAZ=OD.HAZ={
 jelly:{spr:'jelly',move:'bob'},
 oil:{spr:'oil'},
 rock:{spr:'rock'},
 hook:{spr:'hook'},
 barrel:{spr:'barrel',move:'bob'},
 mercury:{spr:'mercury',move:'bob'},
 log:{spr:'log',vx:14},
 ghost:{spr:'ghost',vx:8,move:'bob'},
 shark:{spr:'reefShark',vx:18,move:'bob',friendly:true},
 net:{barrier:'net'},
 root:{barrier:'root'},
 trawl:{chase:true,spr:'trawl',warn:1.6,v:95}
};
OD.defHazard=(name,def)=>{HAZ[name]=def};

/* ---------- dyr, der kan befris ----------
   spr: spritenavn. free: 'walk' (falder til bunden og går) eller 'swim' (svømmer væk). */
const ANIMALS=OD.ANIMALS={
 crab:{spr:'crab',free:'walk',say:'Krabben er fri!',txt:'KRABBEN ER FRI!'},
 fish:{spr:'fishA',free:'swim',say:'Fisken er fri!',txt:'FISKEN ER FRI!'},
 flatfish:{spr:'flatfish',free:'walk',say:'Fladfisken er fri!',txt:'FLADFISKEN ER FRI!'},
 cichlid:{spr:'cichlid',free:'swim',say:'Fisken er fri!',txt:'FISKEN ER FRI!'},
 cichlidB:{spr:'cichlidB',free:'swim',say:'Fisken er fri!',txt:'FISKEN ER FRI!'},
 turtle:{spr:'turtle',free:'swim',say:'Skildpadden er fri!',txt:'SKILDPADDEN ER FRI!'},
 dolphin:{spr:'dolphin',free:'swim',say:'Delfinen er fri!',txt:'DELFINEN ER FRI!'},
 hammerhead:{spr:'hammerhead',free:'swim',say:'Hajen er fri!',txt:'HAJEN ER FRI!'}
};
OD.defAnimal=(name,def)=>{ANIMALS[name]=def};

/* ---------- fælles puljer ----------
   Bruger kun de generelle tegn, så de virker i alle baner. Banen kan lægge egne
   mønstre oveni med level.pools = {easy:[...],med:[...],hard:[...]}.
   Et ! foran et mønster betyder, at det ikke må spejles op/ned. */
const POOLS=OD.POOLS={
 easy:['p.p.p|.....|.....','.....|p.p.p|.....','p....|..p..|....p','x....|..pp.|.....','..ss.|x....|.....','.....|y.ss.|...p.',
       'sss..|.....|y....','N....|..pp.|.....','.....|.pp..|x....','a....|.....|.....','.....|a....|.....','p.p..|.....|..s.s','..u..|.....|u....','.k...|.....|...k.'],
 med:['x...y|.pp..|.....','x....|x.p..|..ps.','N....|N....|.ppp.','x....y|.pp.pp|y....x','p.x..|x.p..|..p.x','T....|.....|..pp.',
      'x..a.|.....|y....','..pp.|z....|....s','y.....|..a...|.....y','ppp..|.....|x.ss.','x.p.p|.....|z.s.s','.u.u.|x....|.....','k....|y....|..k..','!.....|z.pp.|.....'],
 hard:['x.......|x......y|..pp...y','N......|N...p..|..pp..x','T....|T....|.pp..','x...x...|..y...y.|pp..pp..','x.a..|.....|y....',
       'x......z|y...p...|..pp...y','p.p.p.p|x.....y|.s.s.s.','N.....N|..pp...|......N','z..a....|z......x|..ss...x','x..u..y|...u...|y..u..x','k..x...|...k..y|z.....k','x....y...|y....x...|..pp...ss']
};

const split=p=>{let s=p,noflip=false;if(s[0]==='!'){noflip=true;s=s.slice(1)}const rows=s.split('|');const n=Math.max(...rows.map(r=>r.length));return{rows:[0,1,2].map(i=>(rows[i]||'').padEnd(n,'.')),noflip}};
const empty=()=>({c:['.','.','.']});
const isHaz=ch=>ch==='x'||ch==='y'||ch==='z'||ch==='N'||ch==='T';

/* mønstre -> kolonner. items: mønstre, 'c' (checkpoint) eller 'q' (quizkasse) */
function colsFrom(items,L,rnd){const cols=[],gap=L.gap==null?3:L.gap,rm=L.remap||{},hz=L.haz||{};
 for(const it of items){
  if(it==='c'){for(let i=0;i<CPGAP;i++)cols.push(empty());cols.push({c:['.','.','.'],cp:true});for(let i=0;i<4;i++)cols.push(empty());continue}
  if(it==='q'){const c=empty();c.c[rnd()*3|0]='q';cols.push(c);for(let i=0;i<gap+2;i++)cols.push(empty());continue}
  const p=split(it);let rows=p.rows;if(!p.noflip&&rnd()<.5)rows=[rows[2],rows[1],rows[0]];
  for(let i=0;i<rows[0].length;i++){const c=[0,1,2].map(l=>{let ch=rows[l][i];if(rm[ch])ch=rm[ch];
    if((ch==='x'||ch==='y'||ch==='z'||ch==='N'||ch==='T')&&!hz[ch])ch='.';
    if(ch==='a'&&!(L.animals&&L.animals.length))ch='.';if(ch==='u'&&!L.food)ch='p';if(ch==='k'&&!L.key)ch='.';return ch});
   /* barrierer skal røre top eller bund */
   if(c[1]==='N'&&c[0]!=='N'&&c[2]!=='N')c[2]='N';
   /* højst to baner fejes ad gangen */
   if(c[0]==='T'&&c[1]==='T'&&c[2]==='T')c[1]='.';
   cols.push({c})}
  for(let i=0;i<gap;i++)cols.push(empty())}
 return cols}

/* spaceOut: sørger for at alt kan klares.
   1) Der er altid mindst én fri bane i hver kolonne.
   2) Uanset hvilken sikker bane man var i ved sidste fare, kan man nå en fri bane
      med ét swipe ad gangen ved banens topfart. Ellers skubbes faren længere ud. */
function spaceOut(cols,L){const v=Array.isArray(L.speed)?L.speed[1]:L.speed;const need=Math.ceil((NEED*(v+20)+BLOCK)/COL);
 const out=[];let Rset=[0,1,2],last=-99;
 for(const col of cols){
  if(col.cp){Rset=[0,1,2];last=-99;out.push(col);continue}
  let B=[0,1,2].filter(l=>isHaz(col.c[l]));
  if(B.length===3){const keep=Rset.includes(1)?1:Rset[0];col.c[keep]='.';if(keep===1&&col.c[0]==='N'&&col.c[2]==='N'){}B=B.filter(l=>l!==keep)}
  if(B.length){const free=[0,1,2].filter(l=>!B.includes(l));
   let m=0;for(const r of Rset)m=Math.max(m,Math.min(...free.map(l=>Math.abs(l-r))));
   for(let k=out.length-last;k<m*need;k++)out.push(empty());
   const moves=Math.floor((out.length-last)/need);
   Rset=free.filter(l=>Rset.some(r=>Math.abs(l-r)<=moves));
   last=out.length+(col.c.includes('T')?3:0)}
  out.push(col)}
 return out}

const speedAt=(L,dist,len)=>{const s=Array.isArray(L.speed)?L.speed:[L.speed,L.speed];return s[0]+(s[1]-s[0])*clamp(dist/(len||1),0,1)};

/* kolonner -> ting, der skal sendes ind. at er den distance, hvor tingen dukker op i højre side. */
function spawnsFrom(cols,L,x0,len,rnd,extra){const out=[],hz=L.haz||{},tot={plast:0,trap:0,food:0,key:0};const lvx=L.laneVx||[0,0,0];
 const plast=L.plast||['bottle','can','bag','rings'];
 cols.forEach((col,i)=>{const x=x0+i*COL,spd=speedAt(L,x,len);
  const add=(o,vx=0)=>{o.x=x;o.vx=vx;o.at=x-LEAD*spd/(spd+vx);if(extra)Object.assign(o,extra);out.push(o)};
  if(col.cp){add({k:'cp'});return}
  const N=[0,1,2].filter(l=>col.c[l]==='N'),Tl=[0,1,2].filter(l=>col.c[l]==='T');
  if(N.length){const top=N.filter(l=>l===0||(l===1&&N.includes(0))),bot=N.filter(l=>!top.includes(l));
   if(top.length)add({k:'haz',type:hz.N,barrier:true,top:true,lanes:top});if(bot.length)add({k:'haz',type:hz.N,barrier:true,top:false,lanes:bot})}
  if(Tl.length){const d=HAZ[hz.T]||HAZ.trawl;const o={k:'haz',type:hz.T,chase:true,lanes:Tl,x,vx:0,at:x-spd*((d.warn||1.6)+(OX+60)/(d.v||95))};if(extra)Object.assign(o,extra);out.push(o)}
  for(let l=0;l<3;l++){const ch=col.c[l];
   if(ch==='p'){tot.plast++;add({k:'plast',lane:l,s:plast[rnd()*plast.length|0]},(L.plastVx||0)+lvx[l])}
   else if(ch==='s')add({k:'shell',lane:l,pink:rnd()<.33},lvx[l]);
   else if(ch==='a'){tot.trap++;let an=L.animals[rnd()*L.animals.length|0];if(typeof an==='string')an={a:an};add({k:'trap',lane:l,animal:an.a,wrap:an.wrap||null},lvx[l])}
   else if(ch==='u'){tot.food++;add({k:'food',lane:l,s:L.food},lvx[l])}
   else if(ch==='k'){tot.key++;add({k:'key',lane:l,s:L.key},lvx[l])}
   else if(ch==='q')add({k:'quiz',lane:l});
   else if(ch==='x'||ch==='y'||ch==='z'){const d=HAZ[hz[ch]]||{};add({k:'haz',type:hz[ch],lane:l,lanes:[l]},(d.vx||0)+lvx[l])}}});
 out.sort((p,q)=>p.at-q.at);return{spawns:out,tot}}

/* rækkefølgen af mønstre i en bane: intro, bølger fra puljerne og outro */
function expand(L,rnd){const out=[...(L.intro||[])];
 (L.waves||[]).forEach((w,wi)=>{if(wi>0)out.push('c');
  const own=(L.pools&&L.pools[w.pool])||[];const pool=L.base===false&&own.length?own:[...POOLS[w.pool],...own,...own];let lastP=null;
  for(let i=0;i<w.n;i++){if(w.quiz&&i===(w.n>>1))out.push('q');let pick;do{pick=pool[rnd()*pool.length|0]}while(pick===lastP&&pool.length>1);out.push(pick);lastP=pick}});
 return[...out,...(L.outro||[])]}

/* OD.buildLevel(level): hele banen som en liste af ting med tidspunkter. Samme bane hver gang (seed). */
function buildLevel(L){const rnd=rng((L.seed||1)*7919+13);
 const cols=spaceOut(colsFrom(expand(L,rnd),L,rnd),L);
 const endX=START+cols.length*COL+30;
 const{spawns,tot}=spawnsFrom(cols,L,START,endX,rnd);
 let t=0;for(let d=0;d<endX;d+=8)t+=8/speedAt(L,d,endX);
 return{cols,spawns,tot,endX,seconds:Math.round(t),cps:spawns.filter(s=>s.k==='cp').map(s=>s.x)}}
/* et ekstra stykke bane (bruges af bossen): mønstre fra x0 og frem */
function buildSection(L,items,x0,len,rnd,extra){const cols=spaceOut(colsFrom(items,L,rnd),L);const r=spawnsFrom(cols,L,x0,len,rnd,extra);r.endX=x0+cols.length*COL;return r}

Object.assign(OD,{COL,START,OX,SPAWN_X,LEAD,spaceOut,colsFrom,spawnsFrom,expand,buildLevel,buildSection,speedAt});
})();
