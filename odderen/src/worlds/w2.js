/* ============================================================
   ODDEREN REDDER HAVET · worlds/w2.js
   VERDEN 2: TROPISKE SØER OG FLODER. Temaer til Den sunkne skov,
   Afrikas søer og Flodens munding. Tema-API'et står øverst i w1.js og i README.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD,{AW,AH,R,ell,line,rng,mod,draw,K}=OD;
const px=(c,i,j,col)=>R(c,i,j,1,1,col);

/* ---------- DEN SUNKNE SKOV (Amazonas i regntiden) ----------
   Skoven står under vand. Trækronerne hænger over overfladen, og stammerne går ned i det brune vand.
   Strøm i midterbanen (level.laneVx). Kæmpeodderen svømmer med som ven.
   Piranhaer og arapaima er kun baggrund og ikke farlige. */
OD.theme('skov',{
 bg(x){
  K.sky(x,['#a8c88a','#d8e8b8']);
  /* tæt regnskov over vandet */
  const r=rng(44);for(let i=0;i<34;i++){const cx=r()*AW,cy=4+r()*22,rx=10+r()*16;ell(x,cx,cy,rx,rx*.6,['#2f6a34','#3a7a3c','#24582c'][i%3])}
  for(let i=0;i<70;i++)px(x,r()*AW|0,r()*30|0,'#5aa04a');
  for(let i=0;i<AW;i++){const h=3+Math.round(Math.abs(Math.sin(i*.21))*3);R(x,i,39-h,1,h,'#1e4a26')}
  K.water(x,['#7a8a40','#5e7236','#46582e','#2e4022','#1e2c18']);K.rays(x,[[60,12,.3],[190,16,.28],[270,10,.3]],40,152,.05)},
 layers:[
  /* stammer langt væk */
  {speed:.3,w:280,h:113,y:39,make(x){for(const[tx,w]of[[20,7],[110,10],[200,6],[250,8]]){R(x,tx,0,w,113,'rgba(30,44,22,.55)');R(x,tx,0,1,113,'rgba(70,90,44,.4)');for(let j=10;j<113;j+=14)R(x,tx,j,w,1,'rgba(20,30,16,.5)')}}},
  /* store stammer tæt på med rødder og lianer */
  {speed:.6,w:340,h:152,y:0,make(x){const r=rng(71);for(const tx of[60,230]){const w=13;
    R(x,tx,0,w,152,'#4a3a22');R(x,tx+1,0,2,152,'#6a5434');R(x,tx+w-2,0,2,152,'#2e2414');
    for(let j=4;j<152;j+=7)R(x,tx+3+(j%3),j,4,1,'#3a2c18');
    for(let k=0;k<3;k++){line(x,tx+2,140-k*6,tx-12-k*4,152,'#3e3020');line(x,tx+w-2,138-k*6,tx+w+12+k*4,152,'#3e3020')}
    for(let k=0;k<3;k++){const lx=tx-6+k*10;for(let j=0;j<38+k*10;j++)px(x,lx+Math.round(Math.sin(j*.15+k)*2),j,'#3a7030');px(x,lx,38+k*10,'#5aa04a')}
    ell(x,tx+6,40,4,2,'rgba(200,220,160,.5)')}
    for(let i=0;i<14;i++){const lx=r()*340|0,ly=40+r()*10|0;R(x,lx,ly,3,1,'#5a9a40');px(x,lx+1,ly-1,'#7ac050')}}}],
 ground:{h:30,make(x){K.sand(x,['#6e5e3a','#54462c','#3c321e'],71);const r=rng(6);
  for(let i=0;i<7;i++)R(x,r()*300,3+r()*5,14+r()*10,2,'#2e2212');
  for(let i=0;i<18;i++){const lx=r()*316,ly=4+r()*22;R(x,lx,ly,3,1,i%2?'#8a6a2a':'#6a8a2a')}}},
 /* lys der falder gennem bladene og små blade på vandet */
 front(a,g,t){for(let i=0;i<6;i++){const lx=mod(i*61-g.dist*.9,AW+20)-10;R(a,lx|0,38,4,1,'#6aa040');px(a,lx+1|0,37,'#8ac058')}},
 fish:['piranha','arapaima','piranha'],
 motes:{n:24,col:'rgba(230,220,160,.3)',vy:-3,drift:1.1}
});

/* ---------- AFRIKAS SØER (Malawisøen) ----------
   Klart, blåt vand. Klipper med alger, hvor cikliderne bor. Bakker og et baobabtræ på bredden. */
OD.theme('malawi',{
 bg(x){K.sky(x,['#7ac0ec','#c8e6f6','#f6f0dc']);OD.cloud(x,90,12,40,'#ffffff');OD.cloud(x,240,18,30,'#ffffff');
  for(let i=0;i<AW;i++){const h=Math.round(8+Math.sin(i*.024+1)*5+Math.sin(i*.09)*1.5);R(x,i,39-h,1,h,'#8aa06a');R(x,i,39-h,1,1,'#a8b880')}
  for(let i=0;i<AW;i++){const h=Math.round(3+Math.sin(i*.06)*1.5);R(x,i,39-h,1,h,'#6a8a4a')}
  /* baobab */
  R(x,206,22,6,14,'#8a7058');R(x,207,22,2,14,'#a88a70');for(const[bx,by]of[[200,20],[214,19],[204,17],[212,16]]){line(x,209,23,bx,by,'#8a7058');ell(x,bx,by-1,3,1.6,'#5a7a3a')}
  /* en fiskerbåd */
  R(x,100,35,16,2,'#6a4a2a');R(x,102,34,12,1,'#8a6a3a');R(x,107,28,1,6,'#d8d0c0');
  K.water(x,['#62cbe6','#3aa6d8','#2680c4','#1c5aa2','#143c7c']);K.rays(x,[[40,16,.3],[130,12,.3],[220,18,.34],[290,10,.28]],40,152,.085)},
 layers:[
  /* klipper med gule og brune alger, hvor cikliderne græsser */
  {speed:.45,w:320,h:76,y:76,make(x){const r=rng(14);for(let i=0;i<7;i++){const cx=r()*320,rx=16+r()*22,ry=14+r()*26;ell(x,cx,76,rx,ry,'#4e6a8e');ell(x,cx-3,76-ry*.6,rx*.7,ry*.35,'#6684a8');
    for(let k=0;k<rx;k+=2)px(x,cx-rx*.5+k|0,(76-ry+2+r()*4)|0,r()<.5?'#c8a848':'#8a9a4a')}}},
  {speed:.75,w:380,h:36,y:118,make(x){const r=rng(15);for(let i=0;i<4;i++){const cx=40+i*95+r()*30,rx=12+r()*10;ell(x,cx,36,rx,16,'#3e5878');ell(x,cx-2,26,rx*.6,4,'#5a789c');for(let k=0;k<6;k++)px(x,cx-rx*.6+k*3|0,22+(k%2),'#d8b850')}}}],
 ground:{h:30,make(x){K.sand(x,['#e6d8a6','#cebe8a','#ae9e6e'],81);const r=rng(9);for(let i=0;i<9;i++)ell(x,r()*320,6+r()*6,5+r()*8,3+r()*2,'#8a8478');
  /* snegleskaller, som nogle ciklider bor i */
  for(let i=0;i<6;i++){const sx=r()*312,sy=12+r()*12;ell(x,sx,sy,2.4,1.8,'#d8c8a8');px(x,sx|0,sy|0,'#8a7a5a')}}},
 fish:['cichlid','cichlidB','cichlid'],
 motes:{n:14,col:'rgba(255,255,255,.4)',vy:-6}
});

/* ---------- FLODENS MUNDING ----------
   Floden løber ud i havet: brunt flodvand oppe til venstre, blåt hav forude.
   Mangrove på bredden. Boss: skraldeproppen, der spærrer mundingen. */
OD.theme('munding',{
 bg(x){K.sky(x,['#8ab4d0','#d8e4e0','#f4e8c4']);OD.cloud(x,60,10,40,'#ffffff');
  /* mangrove på begge sider og havet i midten */
  for(let i=0;i<AW;i++){const side=i<130||i>250;const h=side?Math.round(7+Math.abs(Math.sin(i*.17))*5):1;R(x,i,39-h,1,h,'#2f6a3a');if(side)px(x,i,39-h,'#4a8a4a')}
  for(let i=0;i<130;i+=6){line(x,i+2,36,i,39,'#4a3a22');line(x,i+2,36,i+5,39,'#4a3a22')}
  K.water(x,['#8a8a50','#5e8070','#2f7894','#1e5a88','#143e6a']);
  /* brunt flodvand, der blander sig med havet */
  const r=rng(33);for(let i=0;i<220;i++){const yy=40+r()*r()*110|0,xx=r()*160*(1-(yy-40)/140)|0;x.fillStyle='rgba(140,120,60,.28)';x.fillRect(xx,yy,3+(r()*6|0),1)}
  K.rays(x,[[80,14,.3],[240,16,.3]],40,152,.05)},
 layers:[
  /* mangroverødder under vandet */
  {speed:.5,w:300,h:60,y:39,make(x){for(const rx of[30,190]){for(let k=0;k<6;k++){const ex=rx-14+k*6;for(let j=0;j<36+k*3;j++)px(x,Math.round(rx+(ex-rx)*j/(36+k*3)),j,'rgba(50,38,22,.7)')}}}}],
 ground:{h:30,make(x){K.sand(x,['#9a8a5a','#7a6c46','#5a5034'],91);const r=rng(19);
  /* plastik, der allerede er sunket */
  for(let i=0;i<8;i++){R(x,r()*312,8+r()*16,3,1,['#a9bccc','#d83030','#dff0ff'][i%3])}}},
 motes:{n:26,col:'rgba(240,230,180,.3)',vy:-2,drift:1.3},
 /* skraldeproppen: en klump affald, der fylder mundingen og bliver mindre for hvert stykke */
 drawBoss(a,B,g,t){const D=g.L.boss,s=OD.S('bossPlug'),k=B.hp/B.goal,inn=Math.max(0,1-B.t/1.4),gone=B.win?Math.min(1,B.win/1.4):0;
  const sc=(1-.5*k)*(1-gone);if(sc<=.02)return;const w=Math.round(s.width*sc),h=Math.round(s.height*sc);
  const cx=D.pos[0]+s.width/2+inn*140,cy=D.pos[1]+s.height/2+Math.sin(t*1.5)*2;
  /* strøm af vand rundt om proppen */
  for(let i=0;i<8;i++){const yy=cy-h/2+mod(i*17+t*20,h);R(a,cx-w/2-6-mod(t*40+i*13,30)|0,yy|0,4,1,'rgba(220,240,255,.5)')}
  if(B.flash>0&&(t*20|0)%2)a.globalAlpha=.6;a.drawImage(s,Math.round(cx-w/2),Math.round(cy-h/2),w,h);a.globalAlpha=1},
 bossWin(a,k){/* floden løber fri: klart, blåt vand skyller ind */const p=Math.sin(k*Math.PI);a.fillStyle='rgba(120,200,255,'+(.3*p).toFixed(3)+')';a.fillRect(0,39,AW,113);
  for(let i=0;i<14;i++){a.fillStyle='rgba(255,255,255,'+(.5*p).toFixed(3)+')';a.fillRect(Math.round(mod(i*37+k*300,AW)),45+i*7,8,1)}}
});
})();
