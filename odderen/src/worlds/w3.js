/* ============================================================
   ODDEREN REDDER HAVET · worlds/w3.js
   VERDEN 3: OCEANET. Temaer til Koralrevet, Plastikøen og Hajernes dyb.
   Tema-API'et står øverst i w1.js og i README.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD,{AW,AH,R,ell,line,rng,mod,draw,K}=OD;
const px=(c,i,j,col)=>R(c,i,j,1,1,col);

/* ---------- KORALREVET ----------
   Lyst, varmt og venligt. Revet er bleget fra start og får farverne tilbage med fremdriften p.
   Hajen er venlig, men koster et hjerte, hvis man rammer den. */
const CORALS=(()=>{const r=rng(17),o=[],cols=['#f4708e','#f8a838','#b86ae0','#3ad0c0','#ff6a4a','#ffd23a'];for(let i=0;i<16;i++)o.push({x:i*41+r()*20,kind:i%4,h:10+r()*14|0,w:8+r()*8|0,c:cols[(i*5)%cols.length],ph:r()*6});return o})();
function coral(a,bx,c,col,t){const base=152;
 if(c.kind===0){/* grenet koral */const br=(x0,y0,len,ang,d)=>{const ex=x0+Math.cos(ang)*len,ey=y0+Math.sin(ang)*len;line(a,x0|0,y0|0,ex|0,ey|0,col);if(d>0){br(ex,ey,len*.7,ang-.55,d-1);br(ex,ey,len*.7,ang+.5,d-1)}else px(a,ex|0,ey|0,'#ffffff')};br(bx+c.w/2,base,c.h*.45,-Math.PI/2,2)}
 else if(c.kind===1){/* hjernekoral */ell(a,bx+c.w/2,base-3,c.w*.6,c.h*.3,col);for(let i=0;i<c.w;i+=2)px(a,bx+i|0,base-3-((i>>1)%2),'rgba(0,0,0,.25)')}
 else if(c.kind===2){/* søvifte */for(let k=-3;k<=3;k++)line(a,bx+c.w/2|0,base,bx+c.w/2+k*2.4|0,base-c.h+Math.abs(k)*2|0,col);R(a,bx+c.w/2-1|0,base-2,2,2,col)}
 else{/* søanemone med tentakler */ell(a,bx+c.w/2,base-2,c.w*.4,2.4,col);for(let k=0;k<6;k++){const tx=bx+2+k*(c.w-3)/5;line(a,tx|0,base-3,tx+Math.round(Math.sin(t*2+c.ph+k)*1.5)|0,base-8-(k%2)*2,col)}}}
OD.theme('koral',{
 bg(x){K.sky(x,['#6ac0f0','#c8ecfa','#f4fcfe']);OD.cloud(x,200,12,46,'#ffffff');OD.cloud(x,60,22,30,'#ffffff');
  /* en lille ø med palmer i horisonten */
  ell(x,270,40,26,4,'#f0e0a8');for(const[px0,h]of[[262,14],[276,11]]){R(x,px0,38-h,1,h,'#8a6a3a');for(let k=-1;k<=1;k+=2){line(x,px0,38-h,px0+k*6,40-h,'#3a9a4a');line(x,px0,38-h,px0+k*4,42-h,'#4ab05a')}}
  K.water(x,['#48d4dc','#28acd0','#1a84bc','#14649e','#104a80']);K.rays(x,[[30,16,.3],[110,12,.3],[200,20,.34],[280,12,.28]],40,152,.09)},
 layers:[
  /* revet langt væk i blå silhuet */
  {speed:.3,w:320,h:46,y:106,make(x){const r=rng(29);for(let i=0;i<16;i++){const cx=r()*320,rx=8+r()*16;ell(x,cx,46,rx,8+r()*16,'rgba(30,110,150,.55)')}for(let i=0;i<40;i++){const bx=r()*320|0;R(x,bx,30+r()*10|0,1,10,'rgba(40,130,160,.5)')}}}],
 ground:{h:30,make(x){K.sand(x,['#f2e8bc','#dccc9c','#bcac7c'],101);const r=rng(3);for(let i=0;i<10;i++){const sx=r()*316,sy=8+r()*18;R(x,sx,sy,2,1,'#fff6dc')}
  for(let i=0;i<4;i++){const sx=30+i*80+r()*20,sy=14+r()*8;ell(x,sx,sy,3,2,'#f8d0b0');px(x,sx|0,sy|0,'#e0a080')}}},
 drawProgress(a,p,g,t){for(const c of CORALS){const bx=mod(c.x-g.dist,656)-20;if(bx>AW+10)continue;coral(a,bx,c,K.mix('#d8dcd8',c.c,Math.min(1,p*1.25)),t)}},
 fish:['clownfish','tang','clownfish'],
 motes:{n:16,col:'rgba(255,255,255,.45)',vy:-6}
});

/* ---------- PLASTIKØEN ----------
   Overfladebane i Stillehavets affaldsø: horisonten ligger lavere, og et tæppe af plastik flyder i overfladen.
   Affaldsøen er ikke en ø, man kan gå på. Nettet fyldes, mens man samler. */
OD.theme('plastik',{
 surfaceY:47,
 bg(x){K.sky(x,['#4aa0e4','#a8d6f2','#f2eed2'],47);OD.cloud(x,70,14,56,'#ffffff');OD.cloud(x,250,24,44,'#ffffff');OD.cloud(x,170,8,30,'#f4f8fc');
  /* en fugl og et skib langt væk */
  line(x,120,20,123,18,'#3a4458');line(x,123,18,126,20,'#3a4458');
  R(x,290,42,18,3,'#5a6478');R(x,296,38,6,4,'#e8ecf0');
  K.water(x,['#36a2d4','#2884c0','#1c64a4','#144886','#0e3266'],47,180);K.rays(x,[[60,16,.3],[180,14,.3],[270,12,.3]],48,180,.07)},
 layers:[
  /* tæppe af flydende plastik i overfladen */
  {speed:.6,w:160,h:9,y:43,make(x){const r=rng(23),cols=['#dff0ff','#d83030','#a9bccc','#f4eaa8','#3a7fd8','#ff7ab0','#f4f4f4'];for(let i=0;i<60;i++)R(x,r()*156,1+r()*6,2+r()*4,1+r()*2,cols[r()*cols.length|0]);for(let i=0;i<4;i++){const fx=r()*150;R(x,fx,2,6,3,'#e8602c');px(x,fx+1|0,2,'#ff9a6a')}}},
  /* små stykker plastik, der svæver under overfladen */
  {speed:.4,w:240,h:100,y:52,make(x){const r=rng(25);for(let i=0;i<50;i++){x.fillStyle=['rgba(255,255,255,.5)','rgba(220,80,80,.5)','rgba(240,230,170,.5)'][i%3];x.fillRect(r()*238|0,r()*98|0,1+(r()<.3?1:0),1)}}}],
 ground:false,
 fish:['fish'],
 motes:{n:26,col:'rgba(240,240,255,.5)',vy:3,drift:.9}
});

/* ---------- HAJERNES DYB ----------
   Mørkt, dybt vand uden overflade. Klipper og et gammelt vrag i mørket, selvlysende plankton.
   Mørket er lysere omkring odderen. Boss: kæmpenettet. */
const DARK2=draw(AW,AH,x=>{const id=x.createImageData(AW,AH),d=id.data;for(let y=0;y<AH;y++)for(let i=0;i<AW;i++){const dx=(i-110)/220,dy=(y-94)/120,v=Math.min(1,Math.max(0,dx*dx+dy*dy-.22));const th=(OD.BAYER[(y&3)*4+(i&3)]+.5)/16;const p=(y*AW+i)*4;d[p]=4;d[p+1]=8;d[p+2]=26;d[p+3]=v*.9>th*.6?Math.min(170,v*190)|0:0}x.putImageData(id,0,0)});
OD.theme('dyb',{
 surfaceY:null,
 bg(x){K.water(x,['#173a68','#102a52','#0b1e40','#07142e','#040a1e'],0,180);K.rays(x,[[90,20,.3],[210,14,.3]],0,150,.025)},
 layers:[
  {speed:.2,w:320,h:90,y:90,make(x){const r=rng(33);for(let i=0;i<6;i++){const cx=r()*320;ell(x,cx,90,30+r()*30,24+r()*44,'rgba(6,14,34,.8)')}
   /* vraget af en gammel fiskerbåd */
   const wx=200;for(let j=0;j<10;j++)R(x,wx+j,62+j,48-j*2,1,'rgba(18,28,48,.9)');R(x,wx+18,40,2,22,'rgba(18,28,48,.9)');line(x,wx+19,42,wx+34,58,'rgba(30,44,66,.9)')}},
  {speed:.5,w:360,h:40,y:112,make(x){const r=rng(34);for(let i=0;i<5;i++){const cx=r()*360,rx=12+r()*16;ell(x,cx,40,rx,18+r()*14,'#0c1830');ell(x,cx-3,28,rx*.6,4,'#14243e')}}}],
 ground:{h:30,make(x){K.sand(x,['#26304c','#1c243c','#121a2c'],111);const r=rng(7);for(let i=0;i<8;i++)ell(x,r()*320,6+r()*6,5+r()*6,2.4,'#2e3a58')}},
 fish:false,
 /* selvlysende plankton, der blinker */
 back(a,g,t){const r=rng(808);for(let i=0;i<26;i++){const bx=mod(r()*AW-g.dist*(.2+r()*.4),AW),by=10+r()*140,on=Math.sin(t*2+i*1.7)>.2;if(on){px(a,bx|0,by|0,i%3?'#6ae0ff':'#a8ffd8');if(i%5===0){px(a,(bx|0)+1,by|0,'rgba(106,224,255,.5)');px(a,(bx|0)-1,by|0,'rgba(106,224,255,.5)')}}}},
 motes:{n:20,col:'rgba(160,200,255,.3)',vy:5,drift:.5},
 front(a){a.drawImage(DARK2,0,0)},
 /* kæmpenettet med dyr, der sidder fast. Der er færre dyr og mindre net for hvert befriet dyr */
 drawBoss(a,B,g,t){const D=g.L.boss,s=OD.S('bossNet'),k=B.hp/B.goal,inn=Math.max(0,1-B.t/1.4),gone=B.win?Math.min(1,B.win/1.4):0;
  const sc=(1-.4*k)*(1-gone);if(sc<=.02)return;const w=Math.round(s.width*sc),h=Math.round(s.height*sc);
  const cx=D.pos[0]+s.width/2+inn*140,cy=D.pos[1]+s.height/2+Math.sin(t*1.1)*3;
  if(B.flash>0&&(t*20|0)%2)a.globalAlpha=.6;a.drawImage(s,Math.round(cx-w/2),Math.round(cy-h/2),w,h);
  const caught=['turtle','hammerhead','fishA','cichlid','turtle'],left=B.goal-B.hp;
  for(let i=0;i<Math.min(left,caught.length);i++){const c=OD.S(caught[i]),ax=cx-w*.3+((i*37)%Math.max(1,w*.5)),ay=cy-h*.35+i*(h*.17);a.drawImage(c,Math.round(ax-c.width/2),Math.round(ay+((t*5+i)|0)%2))}
  a.globalAlpha=1},
 bossWin(a,k){a.fillStyle='rgba(160,220,255,'+(.3*Math.sin(k*Math.PI)).toFixed(3)+')';a.fillRect(0,0,AW,AH)}
});
})();
