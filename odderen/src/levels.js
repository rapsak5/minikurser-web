/* ============================================================
   ODDEREN REDDER HAVET · levels.js
   De ni baner som data. Indholdet her er PLADSHOLDER-BANEDESIGN:
   banerne kan spilles fra start til slut, men mønstre, tempo og
   quiz skal finpudses. Fakta i quiz og tekster skal tjekkes med kunden.

   FELTER PR. BANE
     id, w (verden 0 til 2), n (1 til 3), name, d (tekst på kortet), x,y (plads på kloden)
     theme        tema-id (se src/worlds/)
     seed         fast tilfældighed, så banen er ens hver gang
     speed        [startfart, topfart] i pixels/sek (øvebanen kører 60)
     say          oplæses i introen
     mission      {type, goal, icon, guide, text, say, maxLeak}
                  type: collect (plastik), free (dyr), eat (mad), stopLeak (plastik, og det der slipper forbi tælles)
                  goal: tal under eller lig 1 er en andel af det mulige (0.8 = 80%), ellers et antal
                  guide: billedinstruktion: spritenavne, '>' er en pil, '!navn' er en ting med kryds over
     haz          {x,y,z,N,T}: hvilke faretyper tegnene betyder (se OD.HAZ i patterns.js)
     animals      dyr til tegnet a. Enten navne eller {a:'navn',wrap:'bag'} (wrap er spriten dyret sidder fast i)
     food, key    spritenavn til tegnene u og k
     plast        spritenavne til plastik
     intro, outro faste mønstre. waves: [{n antal mønstre, pool 'easy'|'med'|'hard', quiz:true}]
                  Mellem bølgerne ligger et checkpoint. pools: banens egne mønstre. base:false bruger kun dem.
     remap        bytter tegn i alle mønstre, fx {s:'p'}
     plastVx      plastik driver selv mod odderen. laneVx: [top,midt,bund] ekstra strøm pr. bane
     chase        jagt: {start,hit,plast,regen,red,reset} afstand 0 til 1 til det, der jager (Kattegat)
     friend       en ven svømmer med og samler plastik: {otter:1,every:10,stay:5}
     boss         {name,spr,pos:[x,y],need:'key'|'plast'|'trap',goal,icon,patterns,say,winTxt,winSay}
     quiz         {q,say,a:[{n,s}x3],ok,fact,sayOk,sayNo}
     script       'oresund': den scriptede øvebane (src/tutorial.js)
   ============================================================ */
(()=>{'use strict';
const OD=window.OD;
OD.WORLDS=[
 {name:'NORDLIGE SØER OG HAVE',short:'NORDLIGE HAVE',col:'#5ab0ff',dark:'#2f7fe0'},
 {name:'TROPISKE SØER OG FLODER',short:'TROPERNE',col:'#5ad06a',dark:'#3c9a48'},
 {name:'OCEANET',short:'OCEANET',col:'#f08a24',dark:'#d87018'}];

OD.LEVELS=[
 /* ---------- VERDEN 1 ---------- */
 {id:'oresund',w:0,n:1,name:'ØRESUND',x:214,y:64,theme:'oresund',script:'oresund',seed:1,speed:[60,60],
  d:'ØVEBANEN LIGE UDEN FOR DEN BLÅ PLANET. DÅSER OG FLASKER UNDER BROEN.',
  introTop:'ØVEBANEN',did:'HAVODDEREN SPISER SØPINDSVIN. SÅ KAN TANGSKOVEN VOKSE.',didSay:'Havodderen spiser søpindsvin. Så kan tangskoven vokse.',
  quiz:{q:'HVAD SPISER HAVODDEREN?',say:'Quizkassen! Hvad spiser havodderen? Plastikpose, søpindsvin eller gulerod? Tryk på et billede.',
   a:[{n:'PLASTIKPOSE',s:'bag'},{n:'SØPINDSVIN',s:'urchin'},{n:'GULEROD',s:'carrot'}],ok:1,
   fact:'HAVODDEREN SPISER SØPINDSVIN. SÅ KAN TANGSKOVEN VOKSE.',
   sayOk:'Rigtigt! Havodderen spiser søpindsvin. Så kan tangskoven vokse. Du får et ekstra hjerte.',sayNo:'Ikke helt. Havodderen spiser søpindsvin. Så kan tangskoven vokse.',sayBag:' Plastik er ikke mad.'}},

 {id:'kattegat',w:0,n:2,name:'KATTEGAT',x:233,y:55,theme:'kattegat',seed:2,speed:[60,76],
  d:'BUNDTRAWLET JAGTER DIG. BEFRI KRABBER OG FISK, OG RED ÅLEGRÆSSET.',
  say:'Bundtrawlet er lige bag dig. Befri krabber og fladfisk.',
  mission:{type:'free',goal:.75,icon:'crabTrapped',guide:['crabTrapped','>','crab','flatfish','!gapIcon'],text:'BEFRI DYRENE. HOLD AFSTAND TIL TRAWLET',say:'Svøm ind i nettene og befri dyrene. Pas på sten og net, ellers kommer trawlet tættere på.'},
  haz:{x:'rock',y:'jelly',z:'oil',N:'net',T:'trawl'},animals:['crab','flatfish'],
  chase:{start:.8,hit:.28,plast:.02,regen:.01,red:.36,reset:.64},
  remap:{T:'.'},
  pools:{easy:['a....|.....|..pp.','.....|..a..|x....','..pp.|.....|x.a..'],med:['x..a.|.....|..pp.','N....|N..a.|.pp..','.a...|x....|x..s.'],hard:['x...a...|x......y|..pp...y','N..a..|N.....|..pp.x']},
  intro:['.....|.ppp.|.....','.....|.....|..a..','..pp.|.....|x....'],
  waves:[{n:6,pool:'easy'},{n:7,pool:'med',quiz:true},{n:6,pool:'med'}],outro:['.sss.|.....|.....'],
  did:'ÅLEGRÆS ER BØRNEHAVE FOR SMÅ FISK, KRABBER OG SNEGLE.',didSay:'Ålegræs er børnehave for små fisk, krabber og snegle.',
  quiz:{q:'HVAD ER ÅLEGRÆS?',say:'Quizkassen! Hvad er ålegræs? En fisk, en plante eller et net? Tryk på et billede.',
   a:[{n:'EN FISK',s:'fishA'},{n:'EN PLANTE',s:'kelpIcon'},{n:'ET NET',s:'netIcon'}],ok:1,
   fact:'ÅLEGRÆS ER EN PLANTE MED BLOMSTER. DET ER IKKE TANG.',
   sayOk:'Rigtigt! Ålegræs er en plante med blomster. Det er ikke tang. Du får et ekstra hjerte.',sayNo:'Ikke helt. Ålegræs er en plante med blomster. Det er ikke tang.'}},

 {id:'kelp',w:0,n:3,name:'KELPSKOVEN',x:252,y:66,theme:'kelp',seed:3,speed:[62,80],
  d:'HAVODDERENS HJEM VED ALASKA. SPIS SØPINDSVIN, SÅ KELPEN VOKSER.',
  say:'Her bor havodderen. Spis søpindsvin, så kelpen kan vokse.',
  mission:{type:'eat',goal:.75,icon:'urchin',guide:['urchin','>','kelpIcon','kelpIcon'],text:'SPIS SØPINDSVIN, SÅ KELPEN VOKSER',say:'Svøm ind i søpindsvinene og spis dem. Så vokser kelpen.'},
  haz:{x:'hook',y:'oil',N:'net'},food:'urchin',key:'plug',animals:['fish'],
  remap:{k:'u'},
  pools:{easy:['u.u.u|.....|.....','.....|.u.u.|x....','u....|..u..|....u'],med:['x.u.u|.....|u.y..','N....|N.uu.|.....','.u...|x..u.|y....u'],hard:['x..u..y|...u...|y..u..x','N..u..|N.....|.uu..x']},
  intro:['.....|.u.u.|.....','u.u..|.....|..x..'],
  waves:[{n:6,pool:'easy'},{n:7,pool:'med',quiz:true},{n:5,pool:'hard'}],outro:['.sss.|.....|.....'],
  boss:{name:'OLIETANKEREN',spr:'bossTanker',pos:[204,19],need:'key',goal:6,icon:'plug',haz:{x:'oil',y:'oil'},remap:{},
   patterns:['x....|..k..|.....','.....|x....|..k..','k....|.....|x....','x...x|.....|..k..','..k..|x....|x....','x....|..k..|....x'],
   say:'Olietankeren lækker! Saml propperne og undgå olien.',winTxt:'TANKEREN ER TÆT!',winSay:'Tankeren er tæt! Kelpskoven er reddet.'},
  did:'HAVODDEREN HAR EN LOMME UNDER ARMEN TIL MAD, OG DEN BRUGER STEN SOM VÆRKTØJ.',didSay:'Havodderen har en lomme under armen til mad, og den bruger sten som værktøj.',
  quiz:{q:'HVORDAN SOVER HAVODDEREN?',say:'Quizkassen! Hvordan sover havodderen? På ryggen, i et træ eller i en hule? Tryk på et billede.',
   a:[{n:'PÅ RYGGEN',s:'otterBack0'},{n:'I ET TRÆ',s:'wTrop'},{n:'I EN HULE',s:'rock'}],ok:0,
   fact:'DEN SOVER PÅ RYGGEN OG VIKLER SIG IND I TANG, SÅ DEN IKKE DRIVER VÆK.',
   sayOk:'Rigtigt! Havodderen sover på ryggen. Den vikler sig ind i tang eller holder en anden odder i poten, så den ikke driver væk. Du får et ekstra hjerte.',sayNo:'Ikke helt. Havodderen sover på ryggen i vandet. Den vikler sig ind i tang, så den ikke driver væk.'}},

 /* ---------- VERDEN 2 ---------- */
 {id:'skov',w:1,n:1,name:'DEN SUNKNE SKOV',x:192,y:109,theme:'skov',seed:4,speed:[64,84],
  d:'AMAZONAS. SAML PLASTIK, FØR FLODEN BÆRER DET UD I HAVET.',
  say:'Floden løber stærkt. Saml plastikken, før den når havet.',
  mission:{type:'collect',goal:.7,icon:'bottle',guide:['bottle','bag','>','netBag','!log','!mercury'],text:'SAML PLASTIK. UNDGÅ STAMMER OG KVIKSØLV',say:'Saml plastikken, før floden bærer den væk. Pas på stammer og skyer af kviksølv.'},
  haz:{x:'log',y:'mercury',N:'root'},animals:['dolphin'],plastVx:8,laneVx:[0,10,0],
  friend:{otter:1,every:11,stay:6},
  pools:{easy:['pp.pp|.....|.....','.....|ppp..|x....'],med:['x..pp|..p..|pp..y','N....|N.pp.|.ppp.'],hard:['x...a...|x......y|..pp...y','pp..pp..|x......y|..pp..pp']},
  intro:['.....|.ppp.|.....','pp...|.....|..x..'],
  waves:[{n:9,pool:'easy'},{n:11,pool:'med',quiz:true},{n:10,pool:'hard'}],outro:['.sss.|.....|.....'],
  did:'KÆMPEODDEREN HAR EN LYS PLET PÅ HALSEN. INGEN TO PLETTER ER ENS.',didSay:'Kæmpeodderen har en lys plet på halsen. Ingen to pletter er ens.',
  quiz:{q:'HVEM SVØMMER MELLEM TRÆERNE?',say:'Quizkassen! Hvem svømmer mellem træerne i Amazonas? Hammerhaj, skildpadde eller floddelfin? Tryk på et billede.',
   a:[{n:'HAMMERHAJ',s:'hammerhead'},{n:'SKILDPADDE',s:'turtle'},{n:'FLODDELFIN',s:'dolphin'}],ok:2,
   fact:'I REGNTIDEN STÅR SKOVEN UNDER VAND. SÅ SVØMMER FLODDELFINEN MELLEM TRÆERNE.',
   sayOk:'Rigtigt! I regntiden står skoven under vand. Så svømmer den lyserøde floddelfin mellem træerne. Du får et ekstra hjerte.',sayNo:'Ikke helt. Det er den lyserøde floddelfin. Den svømmer mellem træerne, når skoven står under vand.'}},

 {id:'malawi',w:1,n:2,name:'AFRIKAS SØER',x:203,y:122,theme:'malawi',seed:5,speed:[66,86],
  d:'HJÆLP CIKLIDER FRI AF NET OG PLASTIKPOSER I MALAWISØEN.',
  say:'Cikliderne sidder fast. Bid hul i net og poser, så de kommer fri.',
  mission:{type:'free',goal:.75,icon:'cichlid',guide:['bundle','bag','>','cichlid','cichlidB'],text:'BEFRI CIKLIDERNE FRA NET OG POSER',say:'Svøm ind i nettene og poserne. Så bider odderen hul, og fiskene kommer fri.'},
  haz:{x:'hook',y:'ghost',N:'net'},animals:['cichlid','cichlidB',{a:'cichlid',wrap:'bagWrap'},{a:'cichlidB',wrap:'bagWrap'}],
  pools:{easy:['a....|.....|..a..','.....|.a...|x....','..a..|.....|.pp..'],med:['x..a.|.....|a....','N....|N..a.|.a...','a..x.|.....|y..a.'],hard:['x..a....|x......y|..a....y','a.....a|x.....y|...a...']},
  intro:['.....|..a..|.....','a....|.....|..x..'],
  waves:[{n:9,pool:'easy'},{n:11,pool:'med',quiz:true},{n:10,pool:'hard'}],outro:['.sss.|.....|.....'],
  did:'MALAWISØEN HAR HUNDREDVIS AF CIKLIDER, DER IKKE FINDES NOGEN ANDRE STEDER.',didSay:'Malawisøen har hundredvis af ciklider, der ikke findes nogen andre steder.',
  quiz:{q:'HVOR PASSER CIKLIDEN PÅ UNGERNE?',say:'Quizkassen! Hvor passer cikliden på sine unger? I en pose, i munden eller i et træ? Tryk på et billede.',
   a:[{n:'I EN POSE',s:'bag'},{n:'I MUNDEN',s:'mouthBrood'},{n:'I ET TRÆ',s:'wTrop'}],ok:1,
   fact:'MANGE CIKLIDER I MALAWISØEN BÆRER ÆG OG UNGER I MUNDEN.',
   sayOk:'Rigtigt! Mange ciklider bærer æg og unger i munden. Du får et ekstra hjerte.',sayNo:'Ikke helt. Mange ciklider bærer æg og unger i munden.'}},

 {id:'munding',w:1,n:3,name:'FLODENS MUNDING',x:213,y:136,theme:'munding',seed:6,speed:[68,88],
  d:'STOP PLASTIKKEN, FØR DEN NÅR HAVET.',
  say:'Her løber floden ud i havet. Stop plastikken!',
  mission:{type:'stopLeak',goal:.65,maxLeak:.35,icon:'bottle',guide:['bottle','>','netBag','!leakIcon'],text:'STOP PLASTIKKEN, FØR DEN NÅR HAVET',say:'Saml så meget plastik, du kan. Det, der slipper forbi, ender i havet.'},
  haz:{x:'log',y:'barrel',N:'root'},plastVx:6,remap:{s:'p'},
  pools:{easy:['p.p.p|.p.p.|.....','.....|ppp..|x....'],med:['x..pp|..p..|pp..y','ppp..|.....|x.ppp'],hard:['pp..pp..|x......y|..pp..pp','x.p.p.p|.......|y.p.p.p']},
  intro:['.....|.ppp.|.....','pp...|.....|..x..'],
  waves:[{n:7,pool:'easy'},{n:8,pool:'med',quiz:true},{n:6,pool:'hard'}],outro:['.....|.sss.|.....'],
  boss:{name:'SKRALDEPROPPEN',spr:'bossPlug',pos:[250,36],need:'plast',goal:18,icon:'netBag',
   patterns:['p.p..|.....|x....','.....|p.p.p|.....','x....|..pp.|..p..','p....|..p..|....p','pp...|x....|...pp','..p..|..p..|x.p..'],
   say:'Skraldeproppen spærrer floden! Saml stykkerne, så bliver den mindre.',winTxt:'FLODEN LØBER FRI!',winSay:'Proppen er væk! Floden løber fri.'},
  did:'PLASTIK FORSVINDER IKKE. DET GÅR I STYKKER OG BLIVER TIL MIKROPLAST.',didSay:'Plastik forsvinder ikke. Det går i stykker og bliver til mikroplast.',
  quiz:{q:'HVOR KOMMER HAVETS PLASTIK FRA?',say:'Quizkassen! Hvor kommer meget af havets plastik fra? Skyerne, fiskene eller floderne? Tryk på et billede.',
   a:[{n:'SKYERNE',s:'cloudIcon'},{n:'FISKENE',s:'fishA'},{n:'FLODERNE',s:'leakIcon'}],ok:2,
   fact:'MEGET AF PLASTIKKEN I HAVET KOMMER MED FLODERNE. DET, DU SAMLER HER, NÅR ALDRIG HAVET.',
   sayOk:'Rigtigt! Meget af plastikken i havet kommer med floderne. Det, du samler her, når aldrig havet. Du får et ekstra hjerte.',sayNo:'Ikke helt. Meget af plastikken i havet kommer med floderne.'}},

 /* ---------- VERDEN 3 ---------- */
 {id:'koral',w:2,n:1,name:'KORALREVET',x:236,y:133,theme:'koral',seed:7,speed:[70,92],
  d:'SAML PLASTIK, SÅ REVET FÅR FARVEN TILBAGE.',
  say:'Revet har mistet farven. Saml plastikken, så kommer farverne tilbage.',
  mission:{type:'collect',goal:.75,icon:'coralIcon',guide:['bottle','bag','>','coralIcon','!reefShark'],text:'SAML PLASTIK, SÅ REVET FÅR FARVE',say:'Saml plastikken, så får revet farverne tilbage. Hajen er venlig, men svøm udenom.'},
  haz:{x:'jelly',y:'ghost',z:'shark',N:'net'},animals:['turtle'],
  pools:{easy:['pp.pp|.....|.....','.....|ppp..|z....'],med:['z..pp|..p..|pp..y','N....|N.pp.|.ppp.','.....|z..a.|.pp..'],hard:['x...a...|x......z|..pp...y','pp..pp..|z......y|..pp..pp']},
  intro:['.....|.ppp.|.....','pp...|.....|..z..'],
  waves:[{n:10,pool:'easy'},{n:12,pool:'med',quiz:true},{n:11,pool:'hard'}],outro:['.sss.|.....|.....'],
  did:'ET KORAL ER TUSINDVIS AF SMÅ DYR, DER BOR SAMMEN.',didSay:'Et koral er tusindvis af små dyr, der bor sammen.',
  quiz:{q:'HVAD GØR KORALLERNE HVIDE?',say:'Quizkassen! Hvad gør korallerne hvide? Varmt vand, sne eller mælk? Tryk på et billede.',
   a:[{n:'VARMT VAND',s:'sunIcon'},{n:'SNE',s:'snowIcon'},{n:'MÆLK',s:'milkIcon'}],ok:0,
   fact:'NÅR VANDET BLIVER FOR VARMT, BLIVER KORALLERNE HVIDE.',
   sayOk:'Rigtigt! Når vandet bliver for varmt, bliver korallerne hvide. Du får et ekstra hjerte.',sayNo:'Ikke helt. Det er for varmt vand, der gør korallerne hvide.'}},

 {id:'plastik',w:2,n:2,name:'PLASTIKØEN',x:252,y:146,theme:'plastik',seed:8,speed:[72,94],
  d:'FYLD NETTET MED FLASKER OG POSER I STILLEHAVETS AFFALDSØ.',
  say:'Så meget plastik! Fyld nettet.',
  mission:{type:'collect',goal:.7,icon:'netBag',guide:['bottle','cup','straw','>','netBag'],text:'FYLD NETTET MED PLASTIK',say:'Her flyder plastikken tæt. Saml alt, hvad du kan, og fyld nettet.'},
  haz:{x:'barrel',y:'ghost',z:'oil'},plast:['bottle','can','bag','rings','cup','straw'],remap:{s:'p',a:'p',N:'.'},
  pools:{easy:['ppppp|.....|.....','p.p.p|.p.p.|.....','.....|ppp..|x.ppp'],med:['x.ppp|..p..|ppp.y','ppp..|z....|..ppp','p.p.p|.p.p.|p.p.p'],hard:['pp..pp..|x......y|..pp..pp','x.p.p.p|...p...|y.p.p.p','ppp.ppp|z.....x|.ppppp.']},
  intro:['.....|ppppp|.....','ppp..|.....|..x..'],
  waves:[{n:10,pool:'easy'},{n:12,pool:'med',quiz:true},{n:11,pool:'hard'}],outro:['.sss.|.....|.....'],
  did:'AFFALDSØEN ER IKKE EN Ø, MAN KAN GÅ PÅ. NÆSTEN HALVDELEN ER GAMLE FISKENET.',didSay:'Affaldsøen er ikke en ø, man kan gå på. Næsten halvdelen af den er gamle fiskenet.',
  quiz:{q:'HVAD KAN SKILDPADDEN TRO, POSEN ER?',say:'Quizkassen! Hvad kan havskildpadden tro, at en plastikpose er? En sten, en gople eller en fisk? Tryk på et billede.',
   a:[{n:'EN STEN',s:'rock'},{n:'EN GOPLE',s:'jelly'},{n:'EN FISK',s:'fishA'}],ok:1,
   fact:'HAVSKILDPADDER SPISER GOPLER. EN POSE I VANDET KAN LIGNE EN GOPLE.',
   sayOk:'Rigtigt! Havskildpadder spiser gopler, og en pose i vandet kan ligne en gople. Du får et ekstra hjerte.',sayNo:'Ikke helt. Skildpadden kan tro, at posen er en gople. Den spiser gopler.'}},

 {id:'dyb',w:2,n:3,name:'HAJERNES DYB',x:268,y:134,theme:'dyb',seed:9,speed:[72,96],
  d:'SKÆR SPØGELSESNET LØS FRA HAMMERHAJERNE.',
  say:'Hammerhajerne sidder fast i spøgelsesnet. Bid dem fri.',
  mission:{type:'free',goal:.75,icon:'hammerhead',guide:['ghost','>','hammerhead','heart'],text:'BID NETTENE OP OG BEFRI HAJERNE',say:'Svøm ind i nettene om hajerne. Så bider odderen dem fri.'},
  haz:{x:'ghost',y:'jelly',N:'net'},animals:['hammerhead'],
  pools:{easy:['a....|.....|..pp.','.....|..a..|x....'],med:['x..a.|.....|..pp.','.....|x..a.|y....','N....|N..a.|.pp..'],hard:['x...a...|x......y|..pp...y','y..a....|.......x|x...a...']},
  intro:['.....|..a..|.....','.pp..|.....|..x..'],
  waves:[{n:9,pool:'easy'},{n:11,pool:'med',quiz:true},{n:10,pool:'hard'}],outro:['.sss.|.....|.....'],
  boss:{name:'KÆMPENETTET',spr:'bossNet',pos:[252,36],need:'trap',goal:5,icon:'hammerhead',animals:['hammerhead','turtle','fish'],
   patterns:['x....|..a..|.....','.....|x....|..a..','a....|.....|x....','x...y|.....|..a..','..a..|x....|y....'],
   say:'Kæmpenettet! Der sidder mange dyr fast. Befri dem ét for ét.',winTxt:'ALLE DYR ER FRI!',winSay:'Kæmpenettet er væk! Alle dyrene er fri.'},
  did:'HAMMERHAJENS BREDE HOVED KAN MÆRKE BYTTE, DER GEMMER SIG I SANDET.',didSay:'Hammerhajens brede hoved kan mærke bytte, der gemmer sig i sandet.',
  quiz:{q:'HVAD ER ET SPØGELSESNET?',say:'Quizkassen! Hvad er et spøgelsesnet? Et spøgelse, tang eller tabt fiskenet? Tryk på et billede.',
   a:[{n:'ET SPØGELSE',s:'spook'},{n:'TANG',s:'kelpIcon'},{n:'TABT FISKENET',s:'ghost'}],ok:2,
   fact:'ET SPØGELSESNET ER ET TABT FISKENET. DET BLIVER VED MED AT FANGE DYR.',
   sayOk:'Rigtigt! Et spøgelsesnet er et tabt fiskenet. Det bliver ved med at fange dyr. Du får et ekstra hjerte.',sayNo:'Ikke helt. Et spøgelsesnet er et tabt fiskenet, der bliver ved med at fange dyr.'}}
];
})();
