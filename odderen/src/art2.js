/* ============================================================
   ODDEREN REDDER HAVET · art2.js
   Den rigtige grafik til de otte nye baner. Tegnes i kode og
   erstatter pladsholderne i art.js med samme navne (OD.def).
   Indlæses efter art.js og før patterns.js.
   Dyr kigger mod højre. Størrelserne er holdt tæt på pladsholderne,
   så fangboksene og spaceOut() passer som før.
   ============================================================ */
(()=>{'use strict';
const OD=window.OD,{R,rr,ell,line,draw,sp,rng,mod,INK,DARK}=OD;
const def=OD.def;
const px=(x,i,j,c)=>R(x,i,j,1,1,c);
/* spejl et lærred vandret */
const flipX=c=>draw(c.width,c.height,x=>{x.translate(c.width,0);x.scale(-1,1);x.drawImage(c,0,0)});

/* ---------- DYR ---------- */

/* torsk: olivenbrun med prikker, lys sidelinje og skægtråd under hagen */
def('fishA',draw(19,10,x=>{
 const B='#8f8a58',D='#6a6638',L='#b8b27a',W='#ece6c8';
 ell(x,11,5,7.4,3.6,B);ell(x,11,6.6,6.2,1.8,W);
 for(let j=0;j<10;j++){const h=Math.max(0,4-Math.abs(j-5));if(h)R(x,0,j,Math.min(4,1+h),1,D)}R(x,3,4,2,3,B);
 R(x,7,1,4,1,D);R(x,12,1,3,1,D);R(x,8,0,2,1,D);R(x,13,0,1,1,D);R(x,9,9,3,1,D);
 for(const[i,j]of[[7,3],[10,2],[13,3],[9,4],[12,4],[6,4],[15,3]])px(x,i,j,D);
 for(let i=5;i<17;i++)px(x,i,5,L);
 px(x,16,3,'#101820');px(x,15,3,'#ffffff');R(x,17,5,2,1,'#5a5430');px(x,17,7,'#5a5430');px(x,17,8,'#5a5430');
},INK));

/* rødspætte: flad og brun med orange pletter, begge øjne på oversiden */
def('flatfish',draw(17,9,x=>{
 const B='#a88456',D='#7a5c34',O='#f08a3a';
 ell(x,9,5,7,3.4,B);ell(x,9,6.5,6,1.6,'#c8a874');
 for(let i=2;i<16;i+=2){px(x,i,1+((i>>1)%2),D)}for(let i=3;i<15;i+=2)px(x,i,8,D);
 R(x,0,4,2,3,B);px(x,0,3,D);px(x,0,7,D);
 for(const[i,j]of[[6,4],[9,5],[12,4],[8,6],[11,6]]){R(x,i,j,2,1,O);px(x,i,j+1,'#c86a24')}
 R(x,13,2,2,2,'#f4f0e0');px(x,14,2,'#101820');R(x,15,3,1,1,'#f4f0e0');px(x,15,3,'#101820');
},INK));

/* ciklider fra Malawisøen: blå med striber og gul med blå finner */
const cichlid=(B,S,F,E)=>draw(14,9,x=>{
 ell(x,8,4.5,5.6,3.6,B);
 for(let j=1;j<8;j++)R(x,0,j,2+(j===4?1:0),1,F);R(x,2,3,1,3,B);
 R(x,5,0,6,1,F);R(x,4,1,8,1,F);for(let i=4;i<12;i+=2)px(x,i,0,E);
 for(const i of[6,9])for(let j=2;j<8;j++)px(x,i,j,S);
 R(x,6,8,3,1,F);px(x,11,3,'#ffffff');px(x,12,3,'#101820');R(x,13,4,1,2,S);
},INK);
def('cichlid',cichlid('#3a7ef0','#1c3e9a','#5ac8ff','#ffe060'));
def('cichlidB',cichlid('#ffd02a','#e08a10','#3a7ef0','#ffffff'));

/* havskildpadde: grønt skjold med plader, svømmeluffer og smil */
def('turtle',draw(21,13,x=>{
 const S1='#4a8a3a',S2='#2f6a2a',SK='#a8c870',SL='#d4e8a0';
 ell(x,9,6,7.5,4.6,S1);for(const[cx,cy]of[[6,5],[10,4],[13,6],[8,8],[11,8]])ell(x,cx,cy,1.6,1.2,S2);
 ell(x,9,3,5,1.6,'#6aaa4a');
 R(x,9,9,5,1,'#e8d8a0');
 ell(x,17,5,2.8,2.3,SK);px(x,18,4,'#101820');px(x,19,6,'#3a5a1a');px(x,18,6,'#3a5a1a');R(x,16,4,1,1,SL);
 line(x,11,9,15,12,SK);line(x,12,9,16,12,SK);R(x,14,11,3,1,SL);
 line(x,5,9,2,12,SK);R(x,1,11,3,1,SK);R(x,0,6,2,1,SK);
},'#1a2a10'));

/* floddelfin (boto): lyserød, lang næb, rund pande, lille ryg-kam */
def('dolphin',draw(30,12,x=>{
 const P='#e88aa8',D='#c86a8a',L='#f8c0d0';
 ell(x,13,6,10,3.8,P);ell(x,13,7.8,8.6,1.8,L);ell(x,21,4.8,3.6,3,P);
 R(x,24,6,5,2,P);R(x,24,7,5,1,L);px(x,29,6,D);
 for(let i=0;i<3;i++){R(x,i,3+i,1,2,P);R(x,i,7-i,1,2,P)}R(x,2,4,2,4,P);
 R(x,11,1,6,1,D);R(x,12,2,6,1,P);
 line(x,13,9,10,11,D);R(x,10,11,2,1,D);
 px(x,22,4,'#2a1018');px(x,22,3,'#ffffff');R(x,24,7,1,1,D);
 for(let i=6;i<20;i+=4)px(x,i,4,L);
},'#4a1628'));

/* hammerhaj: grå med det brede hoved, øjne yderst */
def('hammerhead',draw(38,15,x=>{
 const G='#7c8ca0',D='#5a6a80',W='#dce4ec';
 ell(x,17,7.5,13,3.6,G);ell(x,17,9.2,11,1.7,W);
 R(x,30,6,4,3,G);R(x,32,1,3,13,G);R(x,33,1,2,13,D);R(x,32,1,3,1,D);R(x,32,13,3,1,D);
 px(x,34,1,'#ffffff');px(x,34,2,'#101820');px(x,34,12,'#101820');px(x,34,13,'#ffffff');
 R(x,30,9,2,1,'#3a4658');
 for(let i=0;i<6;i++){R(x,i,6-i,1,2,G);R(x,i,8+i*.6|0,1,2,G)}R(x,4,0,2,2,D);
 for(let i=0;i<5;i++)R(x,14+i,3-Math.min(3,i),2,1,D);
 R(x,20,10,4,2,G);for(const i of[24,26,28])R(x,i,7,1,2,D);
},'#1a2230'));

/* plastikpose om et fanget dyr: gennemsigtig med hanker og refleks */
def('bagWrap',draw(24,22,x=>{
 for(let j=4;j<22;j++)for(let i=0;i<24;i++){const dx=(i-11.5)/12,dy=(j-12.5)/9.5;if(dx*dx+dy*dy<=1){x.fillStyle=(i+j)%2?'rgba(220,232,242,.62)':'rgba(170,190,206,.30)';x.fillRect(i,j,1,1)}}
 R(x,5,0,1,6,'#c4d4e2');R(x,8,0,1,6,'#c4d4e2');R(x,5,0,4,1,'#c4d4e2');R(x,15,0,1,6,'#c4d4e2');R(x,18,0,1,6,'#c4d4e2');R(x,15,0,4,1,'#c4d4e2');
 R(x,4,8,1,8,'#ffffff');R(x,5,7,1,2,'#ffffff');R(x,18,12,1,5,'rgba(255,255,255,.7)');
 for(let i=3;i<21;i+=3)px(x,i,20,'#9ab0c4');
}));

/* baggrundsdyr i Amazonas */
def('piranha',draw(12,9,x=>{ell(x,6.5,4.5,4.8,3.8,'#9aa8b4');ell(x,7,6.6,4,1.8,'#e8503a');for(let j=1;j<8;j++)R(x,0,j,2,1,'#6a7480');R(x,4,0,3,1,'#6a7480');px(x,9,3,'#101820');R(x,10,6,2,1,'#f4f4f4');for(const[i,j]of[[4,3],[6,2],[5,4]])px(x,i,j,'#c8d0d8')},INK));
def('arapaima',draw(32,9,x=>{ell(x,16,4.5,14,3.4,'#4a6a58');ell(x,14,6.2,12,1.6,'#7a8a6a');for(let i=8;i<22;i+=3)for(let j=3;j<7;j+=2)px(x,i,j,'#3a5446');for(let i=2;i<9;i++)for(let j=3;j<7;j++)if((i+j)%2)px(x,i,j,'#c84a3a');for(let j=1;j<8;j++)R(x,0,j,2,1,'#a83a2a');R(x,27,3,4,3,'#5a7a64');px(x,28,3,'#101820');R(x,30,5,2,1,'#3a5446')},'#121e18'));


/* revfisk til koralrevet (kun baggrund) */
def('clownfish',draw(12,8,x=>{ell(x,6.5,4,5,3.4,'#ff8a1e');for(const i of[4,8])for(let j=1;j<8;j++)px(x,i,j,'#ffffff');for(const i of[3,9])for(let j=1;j<8;j++)px(x,i,j,'#1e1418');for(let j=1;j<7;j++)R(x,0,j,2,1,'#ff8a1e');px(x,0,1,'#1e1418');px(x,0,6,'#1e1418');px(x,10,3,'#101820')},INK));
def('tang',draw(13,9,x=>{ell(x,6.5,4.5,5.4,4,'#2a6ae8');ell(x,6,3,4,1.8,'#4a8af8');for(let j=1;j<8;j++)R(x,0,j,2,1,'#ffd23a');R(x,3,8,6,1,'#1a3aa0');R(x,3,0,6,1,'#1a3aa0');line(x,3,5,9,3,'#101a50');px(x,10,3,'#101820')},INK));

/* ---------- FARER ---------- */

/* stor sten med rur og tang */
def('rock',draw(21,16,x=>{
 ell(x,10.5,9.5,10,6.4,'#5e6878');ell(x,9,7.5,8,4.6,'#76808e');ell(x,7,5.5,4.6,2.2,'#8e98a6');R(x,5,4,3,1,'#aab2be');
 for(const[i,j]of[[13,10],[6,11],[16,8],[10,13]])R(x,i,j,2,1,'#48505e');
 for(const[i,j]of[[14,5],[16,6],[12,4]]){px(x,i,j,'#e8e4d8');px(x,i,j+1,'#b8b4a8')}
 for(let i=0;i<4;i++){R(x,2+i*5,15-(i%2),1,1,'#4a8a4a');R(x,2+i*5,14-(i%2),1,1,'#5aa05a')}
},'#1c2232'));

/* fældet stamme med bark, knaster og en afbrækket gren */
def('log',draw(32,11,x=>{
 rr(x,0,2,30,9,3,'#7a5230');R(x,2,3,26,1,'#a87848');R(x,2,9,26,1,'#4e3018');
 for(let i=3;i<28;i+=4){R(x,i,5,3,1,'#5e3c20');R(x,i+2,7,2,1,'#5e3c20')}
 ell(x,29,6.5,2.2,4,'#c89a60');ell(x,29,6.5,1.2,2.4,'#a87840');px(x,29,6,'#7a5230');
 ell(x,11,6,1.6,1.4,'#4a2e14');line(x,17,2,21,0,'#7a5230');line(x,18,2,22,0,'#5e3c20');R(x,22,0,2,1,'#4a8a3a');
 R(x,0,4,1,5,'#5e3c20');
},'#2a1608'));

/* sky af kviksølv fra guldgravning: tung, sølvgrå og skinnende */
def('mercury',draw(22,14,x=>{
 const r=rng(12);ell(x,7,8,6.6,5,'#8a90a0');ell(x,14,7,6.6,5.4,'#a4aab8');ell(x,10.5,9,7,4,'#bcc2ce');ell(x,12,5,4,3,'#ccd2dc');
 for(let i=0;i<8;i++)px(x,3+r()*16|0,3+r()*9|0,'#ffffff');
 R(x,9,4,3,1,'#f4f6fa');R(x,15,5,2,1,'#f4f6fa');
 for(const[i,j]of[[6,12],[12,13],[17,11]])px(x,i,j,'#6a7080');
 /* små dråber, der falder */
 px(x,4,13,'#c8ced8');px(x,18,13,'#c8ced8');
},'#2e3444'));

/* fiskekrog på line med en lille blink */
def('hook',draw(9,22,x=>{
 R(x,4,0,1,12,'#e4e8f0');px(x,4,3,'#a0a8b8');px(x,4,8,'#a0a8b8');
 R(x,3,12,3,2,'#e8c040');px(x,4,12,'#fff0a0');
 R(x,4,14,1,5,'#b8bece');R(x,4,14,1,1,'#e8ecf4');R(x,2,19,3,1,'#b8bece');R(x,1,17,1,2,'#b8bece');px(x,1,16,'#e8ecf4');px(x,2,16,'#b8bece');
},'#232a3a'));

/* tønde der lækker: rusten olietønde */
def('barrel',draw(13,15,x=>{
 rr(x,0,0,13,15,2,'#3a7a54');R(x,1,1,2,13,'#5aa678');R(x,10,1,2,13,'#2a5a3c');
 R(x,0,3,13,1,'#24503a');R(x,0,11,13,1,'#24503a');R(x,0,0,13,1,'#4a9068');
 ell(x,6.5,7,2.4,2.2,'#f4d020');R(x,5,6,3,1,'#2a5a3c');px(x,6,8,'#2a5a3c');
 for(const[i,j]of[[3,9],[9,4],[10,12],[2,5]])R(x,i,j,2,1,'#a85a2a');
 R(x,4,14,3,1,'#1a1426');px(x,5,14,'#4a2f6e');
},'#0e2a1a'));

/* spøgelsesnet: en klump tabt net med bøje og reb, der stadig fanger */
def('ghost',draw(21,19,x=>{
 for(let j=1;j<19;j++)for(let i=0;i<21;i++){const dx=(i-10)/10.4,dy=(j-10)/8.6,d=dx*dx+dy*dy;if(d<=1&&((i+j)%3===0||mod(i-j,4)===0))px(x,i,j,d>.6?'#5e8a7c':'#9acab4')}
 for(let i=3;i<18;i++)if(i%4)px(x,i,10+Math.round(Math.sin(i*.8)),'#6aa08a');
 ell(x,15,3,2.6,2.2,'#e8602c');R(x,14,2,2,1,'#ff9a6a');R(x,15,5,1,2,'#c8b88a');
 line(x,3,17,0,18,'#c8b88a');line(x,10,18,9,19,'#c8b88a');px(x,6,7,'#4a8a4a');px(x,7,6,'#5aa05a');px(x,12,14,'#4a8a4a');
}));

/* venlig revhaj: grå med hvid bug, sort spids på finnen og et lille smil */
def('reefShark',draw(33,14,x=>{
 const G='#8a9ab0',D='#6a7a90',W='#eef2f6';
 ell(x,16,7.5,13,3.8,G);ell(x,16,9.4,11,1.8,W);
 for(let i=0;i<6;i++){R(x,i,6-i,1,2,G);R(x,i,8+(i*.6|0),1,2,G)}px(x,0,1,'#202838');
 for(let i=0;i<5;i++)R(x,13+i,3-Math.min(3,i),2,1,D);R(x,17,0,2,1,'#202838');
 R(x,28,6,4,3,G);R(x,29,9,3,1,W);px(x,32,7,G);
 px(x,27,5,'#ffffff');px(x,27,6,'#101820');
 R(x,26,9,3,1,'#3a4658');px(x,25,8,'#3a4658');px(x,29,8,'#3a4658');
 R(x,18,11,4,2,G);for(const i of[22,24])R(x,i,6,1,2,D);
},'#1a2230'));

/* trawlnet, der fejer en bane: tragt med skovle og flydere */
def('trawl',draw(44,26,x=>{
 for(let j=0;j<26;j++)for(let i=0;i<36;i++){const open=Math.abs(j-12.5)<=3+i*.27;if(open&&((i+j)%4===0||mod(i-j,4)===0))px(x,i,j,i<10?'#b8aa80':'#d6c8a0')}
 R(x,0,10,3,6,'#8a7a50');
 R(x,35,0,2,26,'#5a4a2a');for(let j=1;j<26;j+=4){R(x,34,j,4,2,'#e8602c');px(x,34,j,'#ff9a6a')}
 R(x,38,0,6,4,'#5a6478');R(x,38,0,6,1,'#8892a8');R(x,38,22,6,4,'#5a6478');R(x,38,22,6,1,'#8892a8');
 line(x,40,4,40,22,'#3a3020');
},'#2a2010'));

/* bundtrawlet bag odderen i Kattegat: en mur af net med skovl og mudder */
def('trawlBack',draw(34,113,x=>{
 for(let j=0;j<113;j++)for(let i=0;i<26;i++)if((i+j)%4===0||mod(i-j,4)===0)px(x,i,j,i>18?'#e0d4ac':'#b4a67c');
 R(x,26,0,3,113,'#6a5430');R(x,27,0,1,113,'#8a7040');
 for(let j=3;j<110;j+=9){R(x,28,j,4,3,'#e8602c');px(x,28,j,'#ff9a6a')}
 R(x,22,96,12,17,'#5a6478');R(x,22,96,12,2,'#8892a8');R(x,24,100,8,1,'#3a4458');
 /* mudderskyen bag skovlen */
 for(let i=0;i<18;i++)ell(x,8+(i*7%22),104+(i%3)*3,4,3,'rgba(110,96,64,.55)');
}));

/* rødder fra top og bund i Amazonas */
const root=(h,top,seed)=>draw(17,h,x=>{const r=rng(seed);
 for(let k=0;k<5;k++){const bx=2+k*3;let wx=0;for(let j=0;j<h;j++){const jj=top?j:h-1-j;wx=Math.round(Math.sin(j*.2+k*2.1)*1.8);const thick=Math.max(1,3-Math.floor(j/(h/3)));R(x,bx+wx,jj,thick,1,k%2?'#6a4424':'#8a5a30');if(j%7===3)px(x,bx+wx+thick,jj,'#4a2e14')}}
 for(let i=0;i<8;i++){const yy=r()*h|0;px(x,r()*15|0,yy,'#4a8a3a');px(x,(r()*15|0),yy+1,'#3a7030')}
 R(x,0,top?0:h-3,17,3,'#5a3a1a');
},'#22130a');
def('rootTop1',root(40,true,1));def('rootTop2',root(70,true,2));def('rootBot1',root(40,false,3));def('rootBot2',root(70,false,4));

/* ---------- TING ---------- */

/* prop til tankerens læk: rød og gul gummiprop, let at se */
def('plug',draw(10,10,x=>{rr(x,0,0,10,4,2,'#e04a3a');R(x,1,0,8,1,'#ff8a6a');R(x,2,4,6,6,'#c83a2a');R(x,3,4,1,6,'#e86a5a');R(x,2,6,6,1,'#ffcf3b');R(x,2,8,6,1,'#ffcf3b')},INK));
def('cup',draw(8,10,x=>{R(x,0,0,8,2,'#f4f4f4');R(x,0,0,8,1,'#ffffff');for(let j=0;j<8;j++)R(x,j>4?1:0,2+j,j>4?6:8,1,'#e04848');R(x,1,3,1,5,'#ff8a8a');R(x,0,5,8,1,'#f4f4f4');R(x,3,8,3,1,'#b83030')},'#4a1418'));
def('straw',draw(12,6,x=>{R(x,0,3,8,1,'#ff7ab0');R(x,8,2,2,1,'#ff7ab0');R(x,10,0,1,2,'#ff7ab0');for(const i of[1,4,7])px(x,i,3,'#ffffff');px(x,9,2,'#ffffff')},'#5a1a3a'));
/* bøje ved checkpoint */
def('buoy',draw(10,17,x=>{R(x,4,0,1,7,'#d8dce8');R(x,5,0,4,3,'#ffcf3b');R(x,5,0,4,1,'#fff0a0');ell(x,4.5,11,4.2,4.8,'#e8483a');R(x,1,10,7,2,'#f4f4f4');R(x,2,8,1,2,'#ff8a7a');R(x,3,16,3,1,'#a83020')},INK));

/* ---------- BOSSER ---------- */

/* olietankeren på overfladen: lang rød skrog, hvid bro, skorsten og lækager */
def('bossTanker',draw(124,32,x=>{
 /* skrog */
 for(let j=0;j<16;j++){const ins=Math.max(0,j-9);R(x,ins+(j<3?3-j:0),12+j,122-ins*2-(j<3?3-j:0),1,j<2?'#d85a48':j<9?'#b03a2a':'#7a2418')}
 R(x,0,18,122,2,'#1a1426');R(x,4,15,4,1,'#ffffff');
 for(const i of[16,40,64,88])R(x,i,21,3,3,'#1a1426');
 /* dæk, rør og bro */
 R(x,4,10,112,2,'#5a5a6a');for(let i=10;i<84;i+=12){R(x,i,7,8,3,'#6a6a7a');R(x,i,7,8,1,'#8a8a9a')}
 R(x,90,0,24,10,'#e8e8f0');R(x,90,0,24,1,'#ffffff');for(let i=93;i<112;i+=5)R(x,i,3,3,3,'#3a6a9a');
 R(x,110,0,5,10,'#d0d0dc');R(x,104,-1,6,3,'#2a2a3a');
 /* navn: bare striber, ingen tekst */
 R(x,20,14,30,1,'#e88a78');
},'#2a0e08'));

/* skraldeproppen: stor klump affald, der spærrer flodens munding */
def('bossPlug',draw(66,118,x=>{
 const r=rng(5);
 for(let j=0;j<118;j++)for(let i=0;i<66;i++){const dx=(i-33)/33,dy=(j-59)/59;if(dx*dx+dy*dy<1)px(x,i,j,(i*3+j*5)%7<3?'#5a5040':'#6a604a')}
 const parts=['bottle','can','bag','rings','cup','straw'].map(n=>OD.S(n));
 for(let k=0;k<70;k++){const s=parts[k%parts.length],pxx=r()*58,pyy=r()*110,dx=(pxx+s.width/2-33)/33,dy=(pyy+s.height/2-59)/59;if(dx*dx+dy*dy<.8)x.drawImage(s,pxx|0,pyy|0)}
 for(let k=0;k<40;k++){const a=r()*6.28,rad=.85+r()*.12;px(x,33+Math.cos(a)*33*rad|0,59+Math.sin(a)*59*rad|0,'#3a3226')}
},'#24304a'));

/* kæmpenettet: stort spøgelsesnet med bøjer og reb */
def('bossNet',draw(66,118,x=>{
 for(let j=0;j<118;j++)for(let i=0;i<66;i++){const dx=(i-33)/33,dy=(j-59)/59,d=dx*dx+dy*dy;if(d<=1&&((i+j)%4===0||mod(i-j,4)===0))px(x,i,j,d>.72?'#4e7c6e':'#9acab4')}
 for(const[cx,cy]of[[12,18],[52,26],[30,8],[56,90],[8,80]]){ell(x,cx,cy,3,2.6,'#e8602c');R(x,cx-1,cy-2,2,1,'#ff9a6a')}
 for(let k=0;k<6;k++){const y0=20+k*16;for(let i=6;i<60;i++)px(x,i,y0+Math.round(Math.sin(i*.25+k)*2),'#c8b88a')}
 for(const[i,j]of[[20,40],[40,60],[28,96],[46,30]]){px(x,i,j,'#4a8a4a');px(x,i+1,j-1,'#5aa05a');px(x,i,j+1,'#3a7030')}
}));

/* ---------- IKONER ---------- */
def('leakIcon',draw(15,11,x=>{for(let i=0;i<15;i++){R(x,i,5+((i>>1)%2),1,6,'#3484e4');R(x,i,5+((i>>1)%2),1,1,'#bfe6ff')}const s=OD.S('bottle');x.drawImage(s,2,0,s.width*.9,s.height*.9);px(x,13,2,'#bfe6ff');px(x,12,3,'#bfe6ff')},DARK));
def('kelpIcon',draw(11,15,x=>{for(let j=0;j<15;j++){const ox=Math.round(Math.sin(j*.6)*1.6);R(x,5+ox,j,2,1,'#2f8a48');if(j%4===1){R(x,ox+(j%8===1?7:1),j,3,2,'#46b060');px(x,ox+(j%8===1?8:2),j,'#7ad88a')}}ell(x,5,1,1.6,1.4,'#c8a040')},DARK));
def('coralIcon',draw(14,13,x=>{const C='#f4708e',L='#ffb0c4';R(x,6,4,2,9,C);R(x,2,2,2,7,C);R(x,10,3,2,6,C);R(x,2,8,10,2,C);R(x,6,0,2,5,C);for(const[i,j]of[[6,0],[2,2],[10,3]])R(x,i,j,2,1,L);R(x,0,12,14,1,'#e8d8a8')},DARK));
def('netBag',draw(14,15,x=>{R(x,5,0,4,2,'#a89868');for(let j=2;j<15;j++)for(let i=0;i<14;i++){const dx=(i-6.5)/7,dy=(j-8.5)/6.5;if(dx*dx+dy*dy<=1)px(x,i,j,(i+j)%2?'#d6c8a0':'#7a6a40')}R(x,4,7,3,2,'#dff0ff');R(x,8,9,2,3,'#d83030');R(x,5,11,2,1,'#3a7fd8')},DARK));
def('gapIcon',draw(14,10,x=>{for(let j=0;j<10;j++)for(let i=0;i<6;i++)if((i+j)%2===0)px(x,i,j,'#d6c8a0');R(x,6,0,1,10,'#8a6a3a');ell(x,11,5,3,2.4,'#9c6639');px(x,13,4,INK)},DARK));


/* ---------- BILLEDSVAR TIL QUIZZEN ---------- */
def('otterBack0',OD.otterBack(0,0));
def('cloudIcon',draw(18,11,x=>{ell(x,9,7,8,3.4,'#ffffff');ell(x,6,5,4,3.4,'#ffffff');ell(x,11,4,4.4,3.8,'#ffffff');R(x,2,9,14,1,'#c8d8e8');px(x,8,2,'#ffffff');for(const i of[5,10,14])R(x,i,10,1,1,'#8ab8e8')},'#3a5070'));
def('sunIcon',draw(18,16,x=>{ell(x,7,8,4.4,4.4,'#ffcf3b');ell(x,6,7,2,2,'#fff0a0');for(let k=0;k<8;k++){const an=k*.785;line(x,Math.round(7+Math.cos(an)*6),Math.round(8+Math.sin(an)*6),Math.round(7+Math.cos(an)*7.4),Math.round(8+Math.sin(an)*7.4),'#ffb020')}
 R(x,14,1,3,11,'#f4f4f4');R(x,15,4,1,8,'#e8403a');ell(x,15.5,13,2.4,2.4,'#e8403a');px(x,14,12,'#ff8a7a')},INK));
def('snowIcon',draw(15,15,x=>{const C='#e8f4ff';line(x,7,0,7,14,C);line(x,0,7,14,7,C);line(x,2,2,12,12,C);line(x,12,2,2,12,C);for(const[i,j]of[[7,0],[7,14],[0,7],[14,7]])px(x,i,j,'#ffffff');R(x,6,6,3,3,'#ffffff')},'#3a5a8a'));
def('milkIcon',draw(11,16,x=>{R(x,1,4,9,12,'#f4f4f4');R(x,1,4,9,1,'#ffffff');for(let j=0;j<4;j++)R(x,1+j,3-j,9-j*2,1,'#e4e8ee');R(x,4,0,3,1,'#c8ccd4');R(x,2,8,7,4,'#3a7fd8');R(x,4,9,3,2,'#ffffff');R(x,8,5,1,10,'#d8dce4')},'#2a3448'));
def('spook',draw(14,15,x=>{ell(x,7,6,6,5.6,'#f4f6fa');R(x,1,6,12,7,'#f4f6fa');for(let i=0;i<4;i++){R(x,1+i*3,13,2,2,'#f4f6fa')}R(x,4,5,2,3,'#1a2040');R(x,8,5,2,3,'#1a2040');R(x,6,10,2,1,'#1a2040');px(x,3,3,'#ffffff')},'#3a4468'));
/* ciklide med unger i munden */
def('mouthBrood',draw(20,11,x=>{x.drawImage(OD.S('cichlid'),0,1);for(const[i,j]of[[16,4],[18,5],[17,7],[19,3]]){px(x,i,j,'#ffe8a0');px(x,i+1,j,'#101820')}}));

/* ---------- JUL ---------- */
def('xmasHat',draw(14,11,x=>{for(let j=0;j<7;j++)R(x,6-Math.min(5,j),1+j,3+j,1,'#d82a2a');for(let j=2;j<7;j++)px(x,7-Math.min(4,j)+1,1+j,'#ff5a5a');R(x,1,2,3,2,'#d82a2a');R(x,0,8,12,3,'#f4f4f4');R(x,0,8,12,1,'#ffffff');for(let i=1;i<12;i+=3)px(x,i,10,'#d0d8e0');ell(x,1,1.6,1.6,1.6,'#f4f4f4');px(x,1,1,'#ffffff')},INK));
/* sne med to slags fnug, der falder i forskellig fart */
OD.drawSnow=(ctx,t,yMax=OD.AH,n=48)=>{const r=rng(1224),AW=OD.AW;for(let i=0;i<n;i++){const x0=r()*AW,big=r()<.28,sp=big?14+r()*8:6+r()*7,ph=r()*6,y0=r()*yMax;const y=mod(y0+t*sp,yMax),xx=mod(x0+Math.sin(t*.8+ph)*(big?6:3),AW);
 if(big){ctx.fillStyle='#ffffff';ctx.fillRect(xx|0,(y|0)-1,1,3);ctx.fillRect((xx|0)-1,y|0,3,1)}else{ctx.fillStyle=r()<.5?'#ffffff':'#dfe8f4';ctx.fillRect(xx|0,y|0,1,1)}}};

/* ---------- NY PYNT TIL BUTIKKEN ---------- */
const P2={
 aCoral:draw(11,9,x=>{const C='#f4708e',L='#ffb0c4';R(x,4,3,2,6,C);R(x,0,1,2,6,C);R(x,8,2,2,5,C);R(x,0,6,10,2,C);R(x,4,0,2,4,C);px(x,4,0,L);px(x,0,1,L);px(x,8,2,L);R(x,1,8,8,1,'#c84a6a')},INK),
 aSeahorse:draw(8,13,x=>{const Y='#ffb03a',D='#d07a1a';R(x,2,0,3,1,Y);R(x,1,1,5,3,Y);R(x,5,2,3,1,Y);px(x,3,1,'#101820');R(x,2,4,4,4,Y);R(x,3,8,3,2,Y);R(x,4,10,2,1,Y);R(x,5,11,1,1,Y);R(x,4,12,2,1,Y);px(x,3,12,Y);for(const j of[4,6,8])px(x,5,j,D);px(x,1,5,D);R(x,0,4,1,2,'#ffe0a0')},INK),
 aScarf:draw(14,9,x=>{for(let i=0;i<14;i++)R(x,i,0,1,3,(i>>1)%2?'#e8403a':'#ffffff');R(x,9,3,3,6,'#e8403a');R(x,9,5,3,1,'#ffffff');R(x,9,7,3,1,'#ffffff');for(const i of[9,11])px(x,i,8,'#b02a24')},INK),
 aStone:draw(8,6,x=>{ell(x,4,3,3.6,2.6,'#8a909c');ell(x,3,2,2,1.2,'#aab0ba');px(x,5,4,'#6a707c')},INK)
};
/* fakta tjekket 29/11: NOAA (koraller er dyr), Britannica og National Geographic (søhesten), Groenendijk og Smithsonian (kæmpeodderens halsplet), IFAW (havodderen og stenen) */
const NEW=[
 {id:'coral',slot:'head',s:P2.aCoral,ax:5,ay:8,dx:0,dy:2,price:25,name:'KORAL',sayName:'en koral',
  fact:'ET KORAL ER TUSINDVIS AF SMÅ DYR, DER BOR SAMMEN. DET ER IKKE EN PLANTE.',say:'Koral. Et koral er tusindvis af små dyr, der bor sammen. Det er ikke en plante.'},
 {id:'seahorse',slot:'head',s:P2.aSeahorse,ax:4,ay:12,dx:-2,dy:2,price:30,name:'SØHEST',sayName:'en søhest',
  fact:'HOS SØHESTENE ER DET FAREN, DER BÆRER UNGERNE I EN LOMME PÅ MAVEN.',say:'Søhest. Hos søhestene er det faren, der bærer ungerne i en lomme på maven.'},
 {id:'scarf',slot:'neck',s:P2.aScarf,ax:5,ay:1,dx:0,dy:0,price:40,name:'HALSTØRKLÆDE',sayName:'et halstørklæde',
  fact:'KÆMPEODDEREN HAR EN LYS PLET PÅ HALSEN. INGEN TO PLETTER ER ENS.',say:'Halstørklæde. Kæmpeodderen har en lys plet på halsen. Ingen to pletter er ens.'},
 {id:'stone',slot:'belly',s:P2.aStone,ax:4,ay:3,dx:0,dy:0,price:50,name:'STEN',sayName:'en sten',
  fact:'HAVODDEREN BRUGER EN STEN SOM VÆRKTØJ, NÅR DEN SKAL ÅBNE MUSLINGER.',say:'Sten. Havodderen bruger en sten som værktøj, når den skal åbne muslinger.'}];
for(const it of NEW){if(!OD.ITEM[it.id]){OD.ITEMS.push(it);OD.ITEM[it.id]=it}}
})();
