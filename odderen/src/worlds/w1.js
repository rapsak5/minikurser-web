/* ============================================================
   ODDEREN REDDER HAVET · worlds/w1.js
   VERDEN 1: NORDLIGE SØER OG HAVE. Temaer til Øresund, Kattegat og Kelpskoven.
   Motoren røres ikke herfra. Et tema er kun tegning:

   OD.theme('id',{
     col:'#rrggbb',            UI-farve (ellers verdensfarven)
     surfaceY:39,              vandoverfladen i kunstkoordinater. null = dybt vand uden overflade
     bg(ctx){},                statisk baggrund 320x180. Tegnes én gang og gemmes
     layers:[{speed,w,h,y,make(ctx)}],   parallakselag, gemmes og gentages for hver w pixels.
                               Eller {speed,draw(ctx,off,g,t)} hvis laget skal tegnes hver frame
     ground:{h:30,make(ctx)},  bund der ruller med banens fart (320 bred)
     drawProgress(ctx,p,g,t){} missionens fremdrift 0 til 1 (kelp vokser, koraller får farve)
     back(ctx,g,t){},          pynt bag ting og odder (planter, sten, lysstriber)
     front(ctx,g,t){},         forgrund og mørke oven på alt
     fish:['fish'],            baggrundsfisk (spritenavne). false = ingen
     motes:{n,col,vy,drift},   små partikler i vandet
     sprites:{navn:canvas},    egne sprites kun i denne bane (vinder over de fælles)
     drawBoss(ctx,boss,g,t){}, bossWin(ctx,k,g,t){}   bossen og sejren (k går fra 0 til 1)
   })
   g er banens tilstand: g.t tid, g.dist distance, g.progress, g.gap (jagt), g.boss, g.lane, g.y.
   OD.XMAS er sandt i juleudgaven. OD.K har små hjælpere (sky, water, sand, rays, tufts, mix).
   ============================================================ */
(()=>{'use strict';
const OD=window.OD,{AW,AH,R,rr,ell,line,rng,mod,gradV,draw,K}=OD;

/* ---------- ØRESUND (godkendt udseende) ---------- */
const BLADES=K.tufts(77);
OD.theme('oresund',{
 bg(x){
  gradV(x,0,0,AW,39,[[0,'#97bcd6'],[1,'#dceef6']]);
  OD.cloud(x,206,14,40,'#f2f8fb');OD.cloud(x,292,24,30,'#f2f8fb');
  OD.building(x,22,70,39,13,false);
  OD.bridge(x,120,AW,31,'#7f8ca6',[176,262]);
  gradV(x,0,39,AW,113,[[0,'#46b0cc'],[.25,'#2a8ebc'],[.6,'#1c6ca4'],[1,'#134a82']]);
  OD.rays(x,[[30,16,.3],[120,10,.26],[200,20,.34],[286,12,.28]],40,152,.06)},
 /* bropillerne glider langsommere end banen */
 layers:[{speed:.42,w:390,h:152,y:0,make(x){const px=60;R(x,px,0,24,39,'#76849c');R(x,px,0,3,39,'#93a0b6');R(x,px+21,0,3,39,'#5f6c84');R(x,px,39,24,113,'#2b86ae');R(x,px,39,3,113,'#3c9cc0');R(x,px+21,39,3,113,'#1e6c96');for(let y=52;y<150;y+=18)R(x,px,y,24,1,'#1e6c96');R(x,px-4,138,32,14,'#256f98');R(x,px-4,138,32,1,'#3c9cc0')}}],
 ground:{h:30,make(x){gradV(x,0,0,320,30,[[0,'#c6b582'],[.3,'#b3a06c'],[1,'#8f7f56']]);R(x,0,0,320,1,'#ddd0a0');const r=rng(41);for(let i=0;i<70;i++)R(x,r()*320,2+r()*27,1+(r()*2|0),1,r()<.5?'#d8caa0':'#84744e');
  for(let i=0;i<7;i++){const sxx=20+i*44+r()*14,sw=5+r()*7;ell(x,sxx,6+r()*3,sw,3+r()*2,'#687288');ell(x,sxx-1,5,sw*.6,1.4,'#8892a8')}
  for(let i=0;i<9;i++){const mx=r()*310,my=10+r()*14;ell(x,mx,my,2.5,1.6,'#27324e');R(x,mx-1,my-1,2,1,'#44527a')}
  for(let i=0;i<3;i++){const fx=40+i*110+r()*30,fy=16+r()*8;R(x,fx,fy-3,1,7,'#f07838');R(x,fx-3,fy,7,1,'#f07838');R(x,fx-2,fy-2,1,1,'#f07838');R(x,fx+2,fy-2,1,1,'#f07838');R(x,fx-2,fy+2,1,1,'#f07838');R(x,fx+2,fy+2,1,1,'#f07838');R(x,fx,fy,1,1,'#ffb07a')}}},
 back(a,g){K.drawTufts(a,g,BLADES)}
});

/* ---------- KATTEGAT ----------
   Koldt, gråt og mørkt. Bundtrawlet er bag odderen (spriten trawlBack, g.gap er afstanden 1 til 0).
   Bag trawlet hvirvler mudderet op. Foran står ålegræsset, og det vokser med missionens fremdrift. */
const EEL=K.tufts(21,['#4f9a52','#3a7e44'],12,18);
const MUD=draw(120,113,x=>{const r=rng(55);for(let i=0;i<120;i++){const cx=r()*80,cy=r()*113,rad=4+r()*10;ell(x,cx,cy,rad,rad*.7,'rgba(96,84,58,'+(.10+r()*.12).toFixed(2)+')')}});
OD.theme('kattegat',{
 bg(x){K.sky(x,['#7f93a6','#a8b8c4','#c8d2d8']);
  OD.cloud(x,50,10,60,'#dfe5ea');OD.cloud(x,170,16,50,'#d2dae0');OD.cloud(x,280,9,46,'#dfe5ea');
  /* kysten i det fjerne med vindmøller og et fyr */
  for(let i=0;i<AW;i++){const h=Math.round(4+Math.sin(i*.05)*2+Math.sin(i*.13)*1.2);R(x,i,39-h,1,h,'#6f8a74')}
  for(const wx of[40,62,84,250,272]){R(x,wx,22,1,14,'#eef2f4');line(x,wx,22,wx-4,19,'#eef2f4');line(x,wx,22,wx+4,20,'#eef2f4');line(x,wx,22,wx+1,27,'#eef2f4')}
  R(x,190,26,3,10,'#f4f4f4');R(x,190,29,3,2,'#d83030');R(x,189,24,5,2,'#3a4458');px(x,191,23,'#ffe07a');
  K.water(x,['#3e8090','#2c6a80','#1e5270','#143c58','#0e2c44']);K.rays(x,[[50,14,.3],[170,12,.28],[260,16,.32]],40,152,.045)},
 layers:[
  /* fjern havbund med store sten og ålegræs i silhuet */
  {speed:.3,w:320,h:62,y:90,make(x){const r=rng(8);for(let i=0;i<8;i++){const cx=r()*320,rx=26+r()*30;ell(x,cx,64,rx,12+r()*18,'rgba(12,40,64,.55)')}
    for(let i=0;i<60;i++){const bx=r()*320|0,h=6+r()*12|0;for(let j=0;j<h;j++)px(x,bx+Math.round(Math.sin(j*.3)*1),61-j,'rgba(30,80,60,.55)')}}},
  {speed:.55,w:400,h:40,y:112,make(x){const r=rng(9);for(let i=0;i<5;i++){const cx=40+i*80+r()*30,rx=8+r()*10;ell(x,cx,36,rx,rx*.7,'#3c4a5c');ell(x,cx-2,32,rx*.6,rx*.3,'#526276');R(x,cx-3|0,30,3,1,'#6a7a8e')}}}],
 ground:{h:30,make(x){K.sand(x,['#a49a74','#8a8060','#6a6248'],52);const r=rng(5);
  for(let i=0;i<9;i++){const sx=r()*320,sw=4+r()*7;ell(x,sx,6+r()*4,sw,2.6+r()*2,'#5a6274');ell(x,sx-1,5,sw*.55,1.2,'#7a8294')}
  /* blåmuslinger og en søstjerne */
  for(let i=0;i<12;i++){const mx=r()*316,my=10+r()*16;ell(x,mx,my,2.2,1.3,'#22283e');px(x,mx|0,(my|0)-1,'#4a5478')}
  for(let i=0;i<2;i++){const fx=60+i*150+r()*40,fy=18+r()*6;for(let k=0;k<5;k++){const an=-Math.PI/2+k*1.2566;line(x,fx,fy,Math.round(fx+Math.cos(an)*3),Math.round(fy+Math.sin(an)*3),'#e86a3a')}px(x,fx,fy,'#ffa070')}}},
 drawProgress(a,p,g){K.drawTufts(a,g,EEL,.45+.65*p)},
 /* mudderskyen bag trawlet bliver tættere, når det kommer nærmere */
 back(a,g){if(g.gap==null)return;a.globalAlpha=Math.max(0,Math.min(1,1.25-g.gap));a.drawImage(MUD,-30+Math.round((1-g.gap)*40),39);a.globalAlpha=1},
 fish:['fishA','fish','fishA'],
 motes:{n:22,col:'rgba(210,230,240,.32)',vy:-4}
});

/* ---------- KELPSKOVEN ----------
   Havodderens hjem ved Alaska: sne på bjergene, kelp i lag og grønt lys.
   Kelpen vokser med fremdriften p. Bossen er olietankeren på overfladen. */
const STALKS=(()=>{const r=rng(31),o=[];for(let i=0;i<10;i++)o.push({x:i*66+r()*36,h:70+r()*44,ph:r()*6,par:1});return o})();
function kelpStalk(a,bx,h,t,ph,dark){const c1=dark?'#1e5a38':'#2f8a48',c2=dark?'#184a30':'#267a3e',lf=dark?'#2a7040':'#46b060',hi=dark?'#3a8050':'#7ad88a';
 for(let j=0;j<h;j++){const ox=Math.round(Math.sin(t*1.1+ph+j*.08)*(1.5+j*.035));R(a,bx+ox,152-j,2,1,j%2?c1:c2);
  if(j%8===4){const sway=Math.round(Math.sin(t*1.7+ph+j)*1);R(a,bx+ox+2,152-j+sway,5,2,lf);px(a,bx+ox+6,152-j+sway,hi);R(a,bx+ox-5,152-j-4-sway,5,2,lf);px(a,bx+ox-5,152-j-4-sway,hi)}}
 const ox=Math.round(Math.sin(t*1.1+ph+h*.08)*(1.5+h*.035));ell(a,bx+ox+1,152-h,2.2,2.2,'#a8883a');px(a,bx+ox,151-h,'#e0c060')}
function px(c,i,j,col){R(c,i,j,1,1,col)}
OD.theme('kelp',{
 bg(x){K.sky(x,['#8fb4c8','#c8dee4','#eaf2f0']);
  /* bjerge med sne */
  const ridge=(base,amp,f,ph,col,snow)=>{for(let i=0;i<AW;i++){const h=Math.round(base+Math.abs(Math.sin(i*f+ph))*amp+Math.sin(i*f*3.1)*2);R(x,i,39-h,1,h,col);if(snow&&h>base+amp*.55)R(x,i,39-h,1,Math.round((h-base-amp*.55)*.8)+1,'#f4f8fa')}};
  ridge(6,20,.028,.4,'#7a92a4',true);ridge(4,11,.05,1.7,'#5a7486',true);
  for(let i=0;i<AW;i+=3){R(x,i,35,2,4,'#2e4a3e');px(x,i,34,'#3a5a4a')}
  K.water(x,['#3a9a88','#25807a','#186266','#104654','#0a3242']);K.rays(x,[[40,18,.3],[140,12,.26],[230,20,.3]],40,152,.075)},
 layers:[
  /* kelp langt væk, mørk og stille */
  {speed:.35,w:240,h:113,y:39,make(x){const r=rng(13);for(let i=0;i<9;i++){const bx=r()*236|0,h=60+r()*50|0;for(let j=0;j<h;j++){const ox=Math.round(Math.sin(j*.09+i)*2);R(x,bx+ox,112-j,2,1,'rgba(14,60,48,.7)');if(j%9===4){R(x,bx+ox+2,112-j,4,2,'rgba(20,74,56,.7)');R(x,bx+ox-4,108-j,4,2,'rgba(20,74,56,.7)')}}}}},
  /* klipper med søanemoner */
  {speed:.6,w:360,h:30,y:122,make(x){const r=rng(17);for(let i=0;i<4;i++){const cx=30+i*90+r()*30,rx=14+r()*14;ell(x,cx,30,rx,14+r()*8,'#3a4656');ell(x,cx-3,22,rx*.6,4,'#4e5c6e');for(let k=0;k<3;k++){const ax=cx-8+k*7|0,ay=16+r()*6|0;R(x,ax,ay,3,3,k%2?'#f06a8a':'#f8a848');px(x,ax+1,ay-1,'#ffd0e0')}}}}],
 ground:{h:30,make(x){K.sand(x,['#7e8070','#646658','#4a4c42'],61);const r=rng(4);
  for(let i=0;i<9;i++)ell(x,r()*320,5+r()*4,6+r()*6,3,'#4a5460');
  /* søpindsvin, der er blevet spist: tomme skaller */
  for(let i=0;i<5;i++){const ux=r()*310,uy=14+r()*10;ell(x,ux,uy,2,1.4,'#8a5aa0');px(x,ux|0,(uy|0)-1,'#b88ad0')}}},
 drawProgress(a,p,g,t){
  for(const s of STALKS){const bx=mod(s.x-g.dist,660)-20;if(bx>AW+8)continue;kelpStalk(a,bx,Math.round(s.h*(.2+.8*p)),t,s.ph,false)}
  /* når kelpen er høj, flyder bladene på overfladen */
  if(p>.7){a.globalAlpha=Math.min(1,(p-.7)*3.3);for(const s of STALKS){const bx=mod(s.x-g.dist,660)-20;if(bx>AW+8||bx<-10)continue;R(a,bx-6,40,14,2,'#3e9a50');R(a,bx-3,42,8,1,'#2f8a48')}a.globalAlpha=1}},
 fish:['fishA','fish','fish'],
 motes:{n:18,col:'rgba(200,255,220,.3)',vy:-4},
 /* olietankeren: tre lækager drypper olie, og et olielag ligger på overfladen. hp er propper sat i */
 drawBoss(a,B,g,t){const D=g.L.boss,s=OD.S('bossTanker'),k=B.hp/B.goal,inn=Math.max(0,1-B.t/1.6),gone=B.win?Math.min(1,B.win/2):0;
  const x0=Math.round(D.pos[0]+inn*150+gone*170),y0=Math.round(D.pos[1]+Math.sin(t*1.2)*1);
  /* olie på overfladen, der bliver mindre */
  const slick=Math.round((1-k)*(1-gone)*120);if(slick>2){a.fillStyle='rgba(20,16,30,.85)';a.fillRect(x0-slick+40,38,slick+60,3);a.fillStyle='rgba(90,60,130,.5)';a.fillRect(x0-slick+50,38,slick*.4|0,1)}
  if(B.flash>0&&(t*20|0)%2)a.globalAlpha=.6;a.drawImage(s,x0,y0);a.globalAlpha=1;
  const holes=[16,40,64,88],left=Math.ceil((1-k)*holes.length);
  holes.forEach((hx,i)=>{const lx=x0+hx+1,ly=y0+24;if(i<holes.length-left){R(a,lx-1,ly-1,5,4,'#e04a3a');R(a,lx-1,ly-1,5,1,'#ff8a6a')}else if(!B.win){for(let d=0;d<3;d++){const dy=mod(t*30+d*9+i*5,26);R(a,lx,ly+dy|0,2,2,'#1a1426');px(a,lx,ly+dy|0,'#5a3a8a')}}})},
 bossWin(a,k){a.fillStyle='rgba(255,250,210,'+(.28*Math.sin(k*Math.PI)).toFixed(3)+')';a.fillRect(0,0,AW,AH);for(let i=0;i<5;i++){a.fillStyle='rgba(255,255,230,'+(.12*Math.sin(k*Math.PI)).toFixed(3)+')';for(let y=39;y<152;y++)a.fillRect(Math.round(40+i*60+(y-39)*.3),y,6,1)}}
});
})();
