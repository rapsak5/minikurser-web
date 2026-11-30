# Odderen redder havet

Pixelspil til mobilen, bygget til Den Blå Planet af Minikurser. Ren canvas, ingen Phaser og intet build-trin. Kører statisk fra GitHub Pages på `minikurser.dk/odderen/`.

Status v1.0 (29/11 2026): alle ni baner er spilbare med egen grafik, missioner, bosser, quiz og en "Vidste du?" efter hver bane. Butikken har otte ting. Motoren er bygget af Fable, grafik og indhold af Opus. Startskærm, vælg din odder, kort og øvebanen Øresund er godkendt og må ikke ændre udseende eller forløb.

## Filer

| Fil | Indhold |
| --- | --- |
| `index.html` | Kun skallen. Indlæser scriptfilerne i rækkefølge og kalder `OD.boot()` |
| `src/core.js` | Lærred, hjælpere, bitmapfont, ikoner, knapper, gem, lyd, oplæsning, input, skærmskift, hovedløkke, `OD.XMAS` |
| `src/art.js` | Fælles sprites, spriteregister, oddere, pynt, baggrunde til skærmene, kloden og de oprindelige pladsholdere |
| `src/art2.js` | Den rigtige grafik til de nye baner (dyr, farer, bosser, ikoner, quizbilleder, jul) og de fire nye ting i butikken. Overskriver pladsholderne med samme navne |
| `src/patterns.js` | Mønstersproget, faretyper, dyr, fælles puljer, `spaceOut()` og banebyggeren |
| `src/levels.js` | De ni baner som data |
| `src/engine.js` | Baneafvikleren: ting, fangbokse, missioner, jagt, ven, boss, checkpoints, HUD, quiz, resultat |
| `src/tutorial.js` | Øvebanens script (Øresund) |
| `src/worlds/w1.js`, `w2.js`, `w3.js` | Temaer pr. verden og bane. Kun tegning |
| `src/screens.js` | Startskærm, vælg odder, kort, butik, slutskærm og testkrogene `window.__odder` |
| `tools/test_play.cjs` | Robot, der spiller alle ni baner |
| `tools/test_flow.cjs` | Test af skærmene med rigtige berøringer |

Alt hænger på ét fælles objekt, `window.OD`. Der er ingen ES-moduler. Rækkefølgen i `index.html` er vigtig.

Kunst tegnes i 320x180 (`OD.a`) og skaleres op. Tekst og UI tegnes i 640x360 (`OD.b`). De tre svømmebaner ligger i `OD.LY = [62, 94, 126]`, og odderen står ved x = 92.

## En bane som data

Banerne står i `src/levels.js`. Alle felter er forklaret øverst i filen. Et kort eksempel:

```js
{id:'kattegat', w:0, n:2, name:'KATTEGAT', theme:'kattegat', seed:2, speed:[60,76],
 mission:{type:'free', goal:.75, icon:'crabTrapped', guide:['crabTrapped','>','crab','!gapIcon'], text:'BEFRI DYRENE', say:'Svøm ind i nettene.'},
 haz:{x:'rock', y:'jelly', z:'oil', N:'net', T:'trawl'},
 animals:['crab','flatfish'],
 intro:['.....|.ppp.|.....'],
 waves:[{n:6,pool:'easy'}, {n:7,pool:'med',quiz:true}, {n:6,pool:'med'}],
 outro:['.sss.|.....|.....'],
 quiz:{q:'...', a:[{n:'KRABBE',s:'crab'}, ...], ok:1, fact:'...', say:'...', sayOk:'...', sayNo:'...'}}
```

### Mønstertegn

Et mønster er tre rækker adskilt af `|`: øverste, midterste og nederste svømmebane. Hver kolonne er 16 pixels.

| Tegn | Betydning |
| --- | --- |
| `.` | tom |
| `p` | plastik (tilfældig fra banens `plast`) |
| `s` | skal |
| `a` | fanget dyr (fra banens `animals`). Man svømmer ind i det og bider det fri |
| `u` | mad (banens `food`, fx søpindsvin) |
| `k` | nøgleting (banens `key`, fx propper) |
| `q` | quizkasse |
| `x` `y` `z` | banens tre faretyper (`haz.x`, `haz.y`, `haz.z`) |
| `N` | barriere fra top eller bund (`haz.N`). Sæt `N` i de baner, der spærres |
| `T` | fejer bagfra med advarsel (`haz.T`). En eller to baner |

Tegn, banen ikke har noget til, bliver til tomme felter. `remap` bytter tegn i hele banen, fx `{s:'p'}`. Et `!` foran et mønster betyder, at det ikke må spejles op og ned.

`waves` trækker mønstre fra puljerne `easy`, `med` og `hard` i `OD.POOLS` plus banens egne i `pools`. Mellem bølgerne ligger et checkpoint med en bøje. Trækningen er seedet, så banen er ens hver gang.

`spaceOut()` retter banen til bagefter: der er altid mindst én fri bane, og uanset hvilken sikker bane man kom fra, kan man nå en fri bane med ét swipe ad gangen ved banens topfart. Ellers skubbes faren længere ud.

Faretyper står i `OD.HAZ` i `patterns.js`: statisk, `move:'bob'` (gynger), `vx` (driver selv), `barrier` (spærrer baner fra top eller bund), `chase` (kommer bagfra efter advarsel) og `friendly` (et venligt dyr, der stadig koster et hjerte). Nye typer tilføjes med `OD.defHazard('navn', {...})`, nye dyr med `OD.defAnimal('navn', {...})`.

### Missioner

| Type | Hvad tælles |
| --- | --- |
| `collect` | plastik samlet |
| `free` | dyr befriet |
| `eat` | mad spist |
| `stopLeak` | plastik samlet, og det der slipper forbi vises i en ekstra måler (`maxLeak`) |

`goal` under eller lig 1 er en andel af det mulige, ellers et antal. Fremdriften 0 til 1 ligger i `g.progress` og gives til temaets `drawProgress`. HUD viser ikon, måler og tal. `guide` er billedinstruktionen i starten af banen.

Ekstra systemer, der slås til i banedata:

- `chase` (Kattegat): noget jager bag odderen. Afstandsmåler i HUD fra grøn til rød. At blive ramt koster afstand, plastik giver lidt luft. Når måleren er rød, fejer trawlet odderens bane med advarsel. Det er aldrig game over.
- `friend` (Den sunkne skov): en ven svømmer med og samler plastik i en anden bane.
- `laneVx` og `plastVx`: strøm i en bane, og plastik der driver.
- `boss`: en fase til sidst med egen måler, en stor figur i højre side og egne mønstre, der gentages, til målet er nået. `need` er `key`, `plast` eller `trap`. Ingen vold: odderen samler og befrier.

### Fælles regler

Plastik fylder hvirvelmåleren (12 stykker). Fuld måler giver hvirvlen. Skaller bruges kun i butikken. Farer koster et hjerte. Ved nul hjerter vises PRØV IGEN, hjerterne fyldes, og man fortsætter fra sidste checkpoint. Efter to forsøg samme sted udgår hver anden fare, efter fire udgår alle frem til næste checkpoint.

Point: plastik 50, skal 10, mad og nøgleting 50, befriet dyr 200, quiz 100 og et ekstra hjerte.

Stjerner: én for at gennemføre, én for missionen og én for at miste højst ét hjerte.

## Sprites

Alt slås op ved navn i registeret:

```js
OD.def('hammerhead', OD.sp([
  '..gggg..',
  'gggggggk'], {g:'#7a8a9c', k:'#101820'}, '#2a1a14'));      // tegnrækker, palet, omrids

OD.def('log', OD.draw(30, 9, x => { OD.rr(x, 0, 0, 30, 9, 3, '#7a5230'); }, '#2a1608'));   // tegnet med kode
```

`OD.S('navn')` henter spriten. Tegn en ny sprite med samme navn som en pladsholder, så bruger motoren den uden andre ændringer. Læg `OD.def` efter pladsholderne i `art.js` eller i verdenens fil. Et tema kan have egne udgaver kun i én bane med `sprites:{jelly: canvas}`.

Dyr tegnes med næsen mod højre. Barrierer hedder `<type>Top1`, `<type>Top2`, `<type>Bot1` og `<type>Bot2` (tallet er antal baner).

## Tema-API

Et tema er kun tegning og ligger i verdenens fil. Motoren røres ikke.

```js
OD.theme('koral', {
  col: '#f08a24',                 // UI-farve (ellers verdensfarven)
  surfaceY: 39,                   // vandoverfladen. Flyt den for en overfladebane. null = dybt vand
  bg(ctx) { OD.K.sky(ctx, ['#7ac4f0', '#e4f6fc']); OD.K.water(ctx, ['#4ad0d8', '#165a98']); },   // 320x180, gemmes
  layers: [{speed: .4, w: 320, h: 60, y: 92, make(ctx) { /* parallakselag, gemmes */ }}],
  ground: {h: 30, make(ctx) { OD.K.sand(ctx, ['#f0e4b8', '#b8a878']); }},     // false = ingen bund
  drawProgress(ctx, p, g, t) { /* p går fra 0 til 1: kelp vokser, koraller får farve */ },
  back(ctx, g, t) { /* pynt bag ting og odder */ },
  front(ctx, g, t) { /* forgrund eller mørke */ },
  fish: ['fish'],                 // baggrundsfisk. false = ingen
  motes: {n: 16, col: 'rgba(255,255,255,.4)', vy: -6},   // partikler i vandet
  sprites: {},                    // egne sprites i netop denne bane
  drawBoss(ctx, boss, g, t) {},   // overtager tegningen af bossen (boss.hp, boss.goal, boss.t, boss.win)
  bossWin(ctx, k, g, t) {}        // sejrsanimation, k går fra 0 til 1
});
```

Statiske ting (`bg`, lag med `make`, `ground`) tegnes én gang og gemmes. Tegn ikke store flader pixel for pixel i `back` og `front`. `OD.K` har hjælpere: `sky`, `water`, `sand`, `rays`, `tufts`, `drawTufts` og `mix`.

## Juleudgave

`OD.XMAS` er sandt i december og kan tvinges med `?jul=1` og `?jul=0`. Lige nu giver flaget odderen en nissehue (spriten `xmasHat`, kun når den ikke har noget på hovedet) og sne over vandet (`OD.drawSnow`). Temaer og skærme kan selv spørge flaget. Der er ingen julekalender, rabatkoder eller præmier.

## Gem

`localStorage`, nøgle `odderspil_v1`. Formatet fra v0.4 læses stadig. `prog` er bedste stjerner pr. bane (indeks 0 til 8), `plast` er alt plastik samlet (bruges på forsiden), `freed` er alle dyr befriet.

## Oplæsning med Isabella

Replikkerne læses op med færdige lydfiler fra ElevenLabs (stemmen Isabella, eleven_v4), ikke telefonens stemme. `src/stemme.js` afspiller dem, og `src/stemme-klip.js` kobler tekst til fil. Filerne og manuskriptet ligger i `lyd/` (`lyd/LYDMANUS.md`). En replik deles i sætninger, og de stykker, der har en fil, spilles efter hinanden. Telefonens stemme bruges ikke, så navne, man selv skriver, læses aldrig op. Faste navne, vi selv har lavet (fx Ormen Otto og navneforslagene), har egne filer. Lyd slået fra stopper også filerne. `tools/test_stemme.cjs` tjekker, at alle replikker har en fil, og at en fil kan spilles.

## Test

```
NODE_PATH=/opt/npm-tools/node_modules node odderen/tools/test_play.cjs
NODE_PATH=/opt/npm-tools/node_modules node odderen/tools/test_flow.cjs
```

- `test_play.cjs`: en robot spiller alle ni baner hurtigere end realtid. `ONLY=2,5` vælger baner, `BOT=none` lader robotten være passiv (tester at man ikke kan sidde fast), `VERBOSE=1` viser hvor hjerter blev mistet, `JUL=1` tvinger juleudgaven.
- `test_flow.cjs`: rigtige berøringer på tværs og på højkant.

Begge starter selv en lille webserver i repoets rod og gemmer skærmbilleder i `tools/shots/`.

Testkrogene ligger i `window.__odder`: `start(n)`, `manual(true)`, `step(dt)`, `render()`, `ahead()`, `lane(d)`, `whirl()`, `answer(i)`, `closeQuiz()`, `mission()`, `build(n)`, `todo`.

## Grafik og indhold

Alle pladsholdere fra v0.5 er tegnet i `src/art2.js` og i temaerne i `src/worlds/`. `__odder.todo` er tom. Pladsholderne står stadig i `art.js` som reserve, hvis en tegning mangler.

Quizzer og "Vidste du?" (felterne `quiz`, `did` og `didSay` i `levels.js`) er tjekket 29/11:

| Bane | Emne | Kilde |
| --- | --- | --- |
| Kattegat | Ålegræs er en blomsterplante og opvækstområde for fisk | Naturhistorisk Museum |
| Kelpskoven | Havodderen sover på ryggen og vikler sig ind i tang. Lomme under armen og sten som værktøj | IFAW, SeaWorld |
| Den sunkne skov | Floddelfinen svømmer i den oversvømmede skov. Kæmpeodderens halsplet er unik | National Geographic, Smithsonian |
| Afrikas søer | Mange ciklider bærer ungerne i munden. Hundredvis af arter kun i Malawisøen | Georgia Aquarium, S. Afr. J. Zool., Nature 1977 |
| Flodens munding | Meget af havets plastik kommer med floderne | Meijer m.fl., Science Advances 2021 |
| Koralrevet | For varmt vand bleger koraller. Et koral er mange små dyr | NOAA |
| Plastikøen | Skildpadder kan forveksle poser med gopler. Mindst 46% af affaldsøens vægt er fiskenet | Audubon/Univ. Tokyo, Lebreton m.fl. 2018 |
| Hajernes dyb | Spøgelsesnet er tabte net, der bliver ved med at fange. Hammerhajens hoved mærker bytte | NOAA, UT Marine Science Institute |

Butikkens nye ting: koral (NOAA), søhest (Britannica, National Geographic), halstørklæde (kæmpeodderens halsplet), sten (IFAW). Den Blå Planets formidlere bør læse teksterne igennem.

Det rigtige svar står forskellige steder i hver quiz, så børn ikke bare lærer at trykke på det første billede.
