# Lydmanus: replikker til ElevenLabs

Stemme: Isabella (voice_id gIfqD5jrnhkFu8ENVbXC, københavnsk, rolig), model eleven_v4. Kaspers valg 30/11 2026. 269 filer, lavet 30/11. Kopier af alle filer ligger på Google Drive.

Hver linje: filnavn og teksten, som ElevenLabs læser. Hvor spillets tekst er anderledes (tal skrevet med bogstaver), står spillets tekst under. Spillet finder filen ud fra spillets tekst.

## Sådan bruges filerne

* Filerne ligger i `odderen/lyd/` (minikurser-web), `kloevergaarden/lyd/` og `lyd/` (pixellearning). Mono mp3, 64 kbit/s.
* Kortet fra tekst til fil står i `src/stemme-klip.js` (forsiden: `lyd/stemme-klip.js`). Afspilleren er `stemme.js`, samme fil alle tre steder.
* Spillet deler en replik i sætninger og spiller de længste stykker, der har en fil, efter hinanden. Fx "Bane klaret! Du fik én stjerne." og derefter "Vidste du? ...".
* Sætninger uden fil springes over. Har intet i replikken en fil (fx et navn, barnet selv har skrevet), bruges telefonens egen stemme som før.
* Nye replikker: tilføj dem her og i `stemme-klip.js`, lav filen med Isabella, og kør `tools/test_stemme.cjs`, som fanger replikker uden lyd.
* Lavet sådan: flere replikker i ét kald til ElevenLabs (with-timestamps via Zapier) med [long pause] imellem, og klippet ud efter tidsstemplerne.

## Ændret i spillene for at få faste replikker

* Odderen: "Klar, Alma?" er nu "Klar?". "Du mangler 12 skaller" er nu "Du har ikke skaller nok endnu". Slutskærmen siger kun "Havet er reddet! Tak for hjælpen." (tallene står stadig på skærmen).
* Kløvergården: "Velkommen tilbage, Alma" er nu "Velkommen tilbage". Mønter, kløverblade og m² læses ikke op som tal. "Du fik 35 mønter" er nu "Du fik mønter!".
* Navne (Kaspers beslutning 30/11): de faste navne, vi selv har lavet, læses op med Isabella: Ormen Otto, navneforslagene Alma, Karl, Ida, Noah, Freja og Malik, gårdnavnene Kløvergården, Solgården, Bakkegården, Engly og Bigården, odderne, områderne og spillenes navne. Navne, børn eller voksne selv skriver, læses ikke op. Så siger Otto bare "Hej!", og landmanden siger "Hej!" uden "Jeg hedder".


## Odderen redder havet (111 filer)

* **od001.mp3** Stryg op eller ned for at svømme.
* **od002.mp3** Brug pil op og pil ned for at svømme.
* **od003.mp3** Svøm ind i plastikken og saml den op.
* **od004.mp3** Saml skallerne. De er spillets penge.
* **od005.mp3** Pas på! Gopler, olie og net koster et hjerte.
* **od006.mp3** Krabben sidder fast i et net. Svøm hen og befri den.
* **od007.mp3** Saml plastik, til måleren er fuld.
* **od008.mp3** Måleren er fuld! Tryk på hvirvlen.
* **od009.mp3** Svøm ind i quizkassen.
* **od010.mp3** Godt klaret!
* **od011.mp3** Klar? Hjælp odderen med at rydde op i Øresund.
* **od012.mp3** Klar?
* **od013.mp3** Quizkassen! Hvad spiser havodderen? Plastikpose, søpindsvin eller gulerod? Tryk på et billede.
* **od014.mp3** Rigtigt! Havodderen spiser søpindsvin. Så kan tangskoven vokse. Du får et ekstra hjerte.
* **od015.mp3** Ikke helt. Havodderen spiser søpindsvin. Så kan tangskoven vokse.
* **od016.mp3** Plastik er ikke mad.
* **od017.mp3** Bundtrawlet er lige bag dig. Befri krabber og fladfisk.
* **od018.mp3** Svøm ind i nettene og befri dyrene. Pas på sten og net, ellers kommer trawlet tættere på.
* **od019.mp3** Quizkassen! Hvad er ålegræs? En fisk, en plante eller et net? Tryk på et billede.
* **od020.mp3** Rigtigt! Ålegræs er en plante med blomster. Det er ikke tang. Du får et ekstra hjerte.
* **od021.mp3** Ikke helt. Ålegræs er en plante med blomster. Det er ikke tang.
* **od022.mp3** Her bor havodderen. Spis søpindsvin, så kelpen kan vokse.
* **od023.mp3** Svøm ind i søpindsvinene og spis dem. Så vokser kelpen.
* **od024.mp3** Olietankeren lækker! Saml propperne og undgå olien.
* **od025.mp3** Tankeren er tæt! Kelpskoven er reddet.
* **od026.mp3** Quizkassen! Hvordan sover havodderen? På ryggen, i et træ eller i en hule? Tryk på et billede.
* **od027.mp3** Rigtigt! Havodderen sover på ryggen. Den vikler sig ind i tang eller holder en anden odder i poten, så den ikke driver væk. Du får et ekstra hjerte.
* **od028.mp3** Ikke helt. Havodderen sover på ryggen i vandet. Den vikler sig ind i tang, så den ikke driver væk.
* **od029.mp3** Floden løber stærkt. Saml plastikken, før den når havet.
* **od030.mp3** Saml plastikken, før floden bærer den væk. Pas på stammer og skyer af kviksølv.
* **od031.mp3** Quizkassen! Hvem svømmer mellem træerne i Amazonas? Hammerhaj, skildpadde eller floddelfin? Tryk på et billede.
* **od032.mp3** Rigtigt! I regntiden står skoven under vand. Så svømmer den lyserøde floddelfin mellem træerne. Du får et ekstra hjerte.
* **od033.mp3** Ikke helt. Det er den lyserøde floddelfin. Den svømmer mellem træerne, når skoven står under vand.
* **od034.mp3** Cikliderne sidder fast. Bid hul i net og poser, så de kommer fri.
* **od035.mp3** Svøm ind i nettene og poserne. Så bider odderen hul, og fiskene kommer fri.
* **od036.mp3** Quizkassen! Hvor passer cikliden på sine unger? I en pose, i munden eller i et træ? Tryk på et billede.
* **od037.mp3** Rigtigt! Mange ciklider bærer æg og unger i munden. Du får et ekstra hjerte.
* **od038.mp3** Ikke helt. Mange ciklider bærer æg og unger i munden.
* **od039.mp3** Her løber floden ud i havet. Stop plastikken!
* **od040.mp3** Saml så meget plastik, du kan. Det, der slipper forbi, ender i havet.
* **od041.mp3** Skraldeproppen spærrer floden! Saml stykkerne, så bliver den mindre.
* **od042.mp3** Proppen er væk! Floden løber fri.
* **od043.mp3** Quizkassen! Hvor kommer meget af havets plastik fra? Skyerne, fiskene eller floderne? Tryk på et billede.
* **od044.mp3** Rigtigt! Meget af plastikken i havet kommer med floderne. Det, du samler her, når aldrig havet. Du får et ekstra hjerte.
* **od045.mp3** Ikke helt. Meget af plastikken i havet kommer med floderne.
* **od046.mp3** Revet har mistet farven. Saml plastikken, så kommer farverne tilbage.
* **od047.mp3** Saml plastikken, så får revet farverne tilbage. Hajen er venlig, men svøm udenom.
* **od048.mp3** Quizkassen! Hvad gør korallerne hvide? Varmt vand, sne eller mælk? Tryk på et billede.
* **od049.mp3** Rigtigt! Når vandet bliver for varmt, bliver korallerne hvide. Du får et ekstra hjerte.
* **od050.mp3** Ikke helt. Det er for varmt vand, der gør korallerne hvide.
* **od051.mp3** Så meget plastik! Fyld nettet.
* **od052.mp3** Her flyder plastikken tæt. Saml alt, hvad du kan, og fyld nettet.
* **od053.mp3** Quizkassen! Hvad kan havskildpadden tro, at en plastikpose er? En sten, en gople eller en fisk? Tryk på et billede.
* **od054.mp3** Rigtigt! Havskildpadder spiser gopler, og en pose i vandet kan ligne en gople. Du får et ekstra hjerte.
* **od055.mp3** Ikke helt. Skildpadden kan tro, at posen er en gople. Den spiser gopler.
* **od056.mp3** Hammerhajerne sidder fast i spøgelsesnet. Bid dem fri.
* **od057.mp3** Svøm ind i nettene om hajerne. Så bider odderen dem fri.
* **od058.mp3** Kæmpenettet! Der sidder mange dyr fast. Befri dem ét for ét.
* **od059.mp3** Kæmpenettet er væk! Alle dyrene er fri.
* **od060.mp3** Quizkassen! Hvad er et spøgelsesnet? Et spøgelse, tang eller tabt fiskenet? Tryk på et billede.
* **od061.mp3** Rigtigt! Et spøgelsesnet er et tabt fiskenet. Det bliver ved med at fange dyr. Du får et ekstra hjerte.
* **od062.mp3** Ikke helt. Et spøgelsesnet er et tabt fiskenet, der bliver ved med at fange dyr.
* **od063.mp3** Vidste du? Havodderen spiser søpindsvin. Så kan tangskoven vokse.
* **od064.mp3** Vidste du? Ålegræs er børnehave for små fisk, krabber og snegle.
* **od065.mp3** Vidste du? Havodderen har en lomme under armen til mad, og den bruger sten som værktøj.
* **od066.mp3** Vidste du? Kæmpeodderen har en lys plet på halsen. Ingen to pletter er ens.
* **od067.mp3** Vidste du? Malawisøen har hundredvis af ciklider, der ikke findes nogen andre steder.
* **od068.mp3** Vidste du? Plastik forsvinder ikke. Det går i stykker og bliver til mikroplast.
* **od069.mp3** Vidste du? Et koral er tusindvis af små dyr, der bor sammen.
* **od070.mp3** Vidste du? Affaldsøen er ikke en ø, man kan gå på. Næsten halvdelen af den er gamle fiskenet.
* **od071.mp3** Vidste du? Hammerhajens brede hoved kan mærke bytte, der gemmer sig i sandet.
* **od072.mp3** Bane klaret! Du fik én stjerne.
* **od073.mp3** Bane klaret! Du fik to stjerner.
  * I spillet: Bane klaret! Du fik 2 stjerner.
* **od074.mp3** Bane klaret! Du fik tre stjerner.
  * I spillet: Bane klaret! Du fik 3 stjerner.
* **od075.mp3** Pas på trawlet! Skift bane.
* **od076.mp3** Din ven hjælper med at samle.
* **od077.mp3** Prøv igen. Du kan godt!
* **od078.mp3** Vil du starte forfra med en ny odder? Så bliver dine stjerner og skaller slettet. Hold fingeren på den røde knap. Eller tryk tilbage.
* **od079.mp3** Havodder
* **od080.mp3** Kæmpeodder
* **od081.mp3** Dværgodder
* **od082.mp3** Vælg din odder. Tryk på den, du bedst kan lide.
* **od083.mp3** Den bane er låst. Klar banen før den først.
* **od084.mp3** Havet er reddet! Du kan spille banerne igen og samle flere stjerner.
* **od085.mp3** Vælg en bane.
* **od086.mp3** Tryk på bane et. Så starter vi.
* **od087.mp3** Butikken! Her kan du bruge dine skaller på pynt til odderen. Tryk på en ting for at prøve den.
* **od088.mp3** Du har ikke skaller nok endnu. Spil en bane mere, så finder du flere.
* **od089.mp3** Havet er reddet! Tak for hjælpen.
* **od090.mp3** Krabben er fri!
* **od091.mp3** Fisken er fri!
* **od092.mp3** Fladfisken er fri!
* **od093.mp3** Skildpadden er fri!
* **od094.mp3** Delfinen er fri!
* **od095.mp3** Hajen er fri!
* **od096.mp3** Tangkrone. Tangskove giver ly og mad til mange dyr. De optager også C O to fra luften.
  * I spillet: Tangkrone. Tangskove giver ly og mad til mange dyr. De optager også CO2 fra luften.
* **od097.mp3** Flot! Nu har odderen en tangkrone på.
* **od098.mp3** Søstjerne. En søstjerne kan få en ny arm, hvis den mister en.
* **od099.mp3** Flot! Nu har odderen en søstjerne på.
* **od100.mp3** Dykkerbriller. Havodderen kan lukke ører og næse, når den dykker.
* **od101.mp3** Flot! Nu har odderen dykkerbriller på.
* **od102.mp3** Hue. Havodderen har den tætteste pels af alle dyr. Den holder den varm i det kolde vand.
* **od103.mp3** Flot! Nu har odderen en hue på.
* **od104.mp3** Koral. Et koral er tusindvis af små dyr, der bor sammen. Det er ikke en plante.
* **od105.mp3** Flot! Nu har odderen en koral på.
* **od106.mp3** Søhest. Hos søhestene er det faren, der bærer ungerne i en lomme på maven.
* **od107.mp3** Flot! Nu har odderen en søhest på.
* **od108.mp3** Halstørklæde. Kæmpeodderen har en lys plet på halsen. Ingen to pletter er ens.
* **od109.mp3** Flot! Nu har odderen et halstørklæde på.
* **od110.mp3** Sten. Havodderen bruger en sten som værktøj, når den skal åbne muslinger.
* **od111.mp3** Flot! Nu har odderen en sten på.

## Kløvergården (150 filer)

* **kg001.mp3** Vil du starte en ny gård? Så bliver din gård, dine mønter og dine kløverblade slettet. Hold fingeren på den røde knap. Eller tryk på krydset.
* **kg002.mp3** Her er dine mønter, dine kløverblade og dine blomster.
* **kg003.mp3** Velkommen tilbage. Tryk på den gule knap for at spille videre.
* **kg004.mp3** Kløvergården. Tryk på den gule knap for at spille.
* **kg005.mp3** Her kan du se, hvor mange blomster du har sået.
* **kg006.mp3** Det tøj kan du købe i butikken.
* **kg007.mp3** Hvad skal din landmand hedde? Tryk på et navn, eller skriv selv.
* **kg008.mp3** Hvad skal gården hedde? Tryk på et navn, eller skriv selv.
* **kg009.mp3** Design din landmand. Tryk på terningen, eller vælg selv. Tryk på den gule knap, når du er klar.
* **kg010.mp3** Design din landmand.
* **kg011.mp3** Hud
* **kg012.mp3** Hår
* **kg013.mp3** Hat
* **kg014.mp3** Trøje
* **kg015.mp3** Overalls
* **kg016.mp3** Støvler
* **kg017.mp3** Særligt tøj
* **kg018.mp3** Blomsterstriben. Tryk for at så blomster.
* **kg019.mp3** Hvad vil du så?
* **kg020.mp3** Der er bladlus.
* **kg021.mp3** Jorden er træt.
* **kg022.mp3** Gårdbutikken. Tryk på sælg.
* **kg023.mp3** Gårdbutikken. Lageret er tomt. Høst noget først.
* **kg024.mp3** Du fik mønter!
* **kg025.mp3** Butikken. Her køber du ting til gården for mønter og kløverblade.
* **kg026.mp3** Den har du.
* **kg027.mp3** Sådan. Din landmand har fået nyt tøj på.
* **kg028.mp3** Rigtigt!
* **kg029.mp3** Ikke helt.
* **kg030.mp3** Det kort har du ikke fundet endnu.
* **kg031.mp3** Den åbner snart.
* **kg032.mp3** Du har råd. Tryk på lås op.
* **kg033.mp3** Du mangler lidt endnu.
* **kg034.mp3** Vil du springe øvebanen over?
* **kg035.mp3** Gårdskortet. Tryk på Marken for at passe din gård.
* **kg036.mp3** Gårdskortet. Hvor vil du hen?
* **kg037.mp3** Kløveren gav ekstra høst.
* **kg038.mp3** Jorden var træt. Du fik kun det halve.
* **kg039.mp3** Bladlusene spiste med. Du fik kun det halve.
* **kg040.mp3** Du har ikke mønter nok.
* **kg041.mp3** Det samme igen. Jorden bliver træt.
* **kg042.mp3** Mariehønsene spiser bladlusene.
* **kg043.mp3** Bladlus! Tryk på marken, så kommer mariehønsene.
* **kg044.mp3** Bladlus! Blomster lokker mariehøns til.
* **kg045.mp3** Hej!
* **kg046.mp3** Jeg er Ormen Otto. Tryk på marken.
* **kg047.mp3** Alma
* **kg048.mp3** Hej Alma!
* **kg049.mp3** Jeg hedder Alma.
* **kg050.mp3** Karl
* **kg051.mp3** Hej Karl!
* **kg052.mp3** Jeg hedder Karl.
* **kg053.mp3** Ida
* **kg054.mp3** Hej Ida!
* **kg055.mp3** Jeg hedder Ida.
* **kg056.mp3** Noah
* **kg057.mp3** Hej Noah!
* **kg058.mp3** Jeg hedder Noah.
* **kg059.mp3** Freja
* **kg060.mp3** Hej Freja!
* **kg061.mp3** Jeg hedder Freja.
* **kg062.mp3** Malik
* **kg063.mp3** Hej Malik!
* **kg064.mp3** Jeg hedder Malik.
* **kg065.mp3** Kløvergården
* **kg066.mp3** Solgården
* **kg067.mp3** Bakkegården
* **kg068.mp3** Engly
* **kg069.mp3** Bigården
* **kg070.mp3** Kløver.
* **kg071.mp3** Du har ikke mønter nok til kløver.
* **kg072.mp3** Hvede.
* **kg073.mp3** Du har ikke mønter nok til hvede.
* **kg074.mp3** Kartofler.
* **kg075.mp3** Du har ikke mønter nok til kartofler.
* **kg076.mp3** Kål.
* **kg077.mp3** Du har ikke mønter nok til kål.
* **kg078.mp3** Blomster.
* **kg079.mp3** Du har ikke mønter nok til blomster.
* **kg080.mp3** Marken
* **kg081.mp3** Marken. Her sår og høster du.
* **kg082.mp3** Frugthaven
* **kg083.mp3** Frugthaven. Her kommer æbletræer og bier.
* **kg084.mp3** Frugthaven er åben!
* **kg085.mp3** Skovkanten
* **kg086.mp3** Skovkanten. Her kommer køer og høns.
* **kg087.mp3** Skovkanten er åben!
* **kg088.mp3** Søen
* **kg089.mp3** Søen ligger i tåge. Den åbner senere.
* **kg090.mp3** Kompostbunke. Planterester bliver til ny jord. Den løfter en træt mark.
* **kg091.mp3** Kompostbunke står nu på gården.
* **kg092.mp3** Blomsterfrø. Så får du en blomsterstribe mere bag markerne.
* **kg093.mp3** Blomsterfrø til en stribe mere står nu på gården.
* **kg094.mp3** Bistade. Bierne flytter ind og er klar til Frugthaven.
* **kg095.mp3** Bistade står nu på gården.
* **kg096.mp3** Regntøj til din landmand.
* **kg097.mp3** Biavlerdragt til din landmand.
* **kg098.mp3** Hvad gør kløver godt for? Jorden, sneen eller taget?
* **kg099.mp3** Kløver henter kvælstof fra luften. Det bliver til mad i jorden.
* **kg100.mp3** Hvad vokser godt efter kløver? En snemand, korn eller svampe?
* **kg101.mp3** Et år med kløvergræs kan give hundrede til hundrede og halvtreds kilo kvælstof per hektar til det, der sås bagefter.
  * I spillet: Et år med kløvergræs kan give 100 til 150 kilo kvælstof pr. hektar til det, der sås bagefter.
* **kg102.mp3** Hvede år efter år. Hvordan har jorden det? Glad, kold eller træt?
* **kg103.mp3** Hvede efter hvede giver svampesygdomme som goldfodsyge. Så skift afgrøde.
* **kg104.mp3** Hvem flytter ind i blomsterstriben? Køer, mariehøns eller snemænd?
* **kg105.mp3** Blomsterstriber med mange slags blomster giver i snit halvfjerds procent flere dyr, der spiser skadedyrene.
  * I spillet: Blomsterstriber med mange slags blomster giver i snit 70 procent flere dyr, der spiser skadedyrene.
* **kg106.mp3** Æbletræet vil have en ven, så det kan give mange æbler. En ko, en høballe eller et æbletræ af en anden sort?
* **kg107.mp3** De fleste æbler skal have blomsterstøv fra en anden sort. Bierne bærer det fra træ til træ.
* **kg108.mp3** Før i tiden stod der roser ved vinen. Hvad viser de? At køerne er sultne, at der kommer sygdom, eller at det er jul?
* **kg109.mp3** Roser får meldug før vinen. Så kunne vinbonden nå at passe på druerne.
* **kg110.mp3** Hvor er økologiske køer om sommeren? På græs, i huset eller i søen?
* **kg111.mp3** Økologiske køer skal på græs mindst hundrede og halvtreds dage om året.
  * I spillet: Økologiske køer skal på græs mindst 150 dage om året.
* **kg112.mp3** Et gammelt træ er væltet. Hvad gør vi? Kører det i laden, lader det ligge, eller sælger det?
* **kg113.mp3** Mange truede insekter og svampe lever af dødt ved. Lad stammen ligge.
* **kg114.mp3** Hvad giver en økologisk landmand jorden at spise? Mønter, kompost eller sne?
* **kg115.mp3** Økologer bruger ikke kunstgødning og sprøjtegift. Jorden får mad fra kløver, gødning og kompost.
* **kg116.mp3** Hvem bærer blomsterstøv fra blomst til blomst? Bien, koen eller høen?
* **kg117.mp3** Bierne flytter blomsterstøv mellem blomsterne. Det giver frugt og frø.
* **kg118.mp3** Din bog. Du har samlet nul af ti kort.
  * I spillet: Din bog. Du har samlet 0 af 10 kort.
* **kg119.mp3** Din bog. Du har samlet ét af ti kort.
  * I spillet: Din bog. Du har samlet 1 af 10 kort.
* **kg120.mp3** Din bog. Du har samlet to af ti kort.
  * I spillet: Din bog. Du har samlet 2 af 10 kort.
* **kg121.mp3** Din bog. Du har samlet tre af ti kort.
  * I spillet: Din bog. Du har samlet 3 af 10 kort.
* **kg122.mp3** Din bog. Du har samlet fire af ti kort.
  * I spillet: Din bog. Du har samlet 4 af 10 kort.
* **kg123.mp3** Din bog. Du har samlet fem af ti kort.
  * I spillet: Din bog. Du har samlet 5 af 10 kort.
* **kg124.mp3** Din bog. Du har samlet seks af ti kort.
  * I spillet: Din bog. Du har samlet 6 af 10 kort.
* **kg125.mp3** Din bog. Du har samlet syv af ti kort.
  * I spillet: Din bog. Du har samlet 7 af 10 kort.
* **kg126.mp3** Din bog. Du har samlet otte af ti kort.
  * I spillet: Din bog. Du har samlet 8 af 10 kort.
* **kg127.mp3** Din bog. Du har samlet ni af ti kort.
  * I spillet: Din bog. Du har samlet 9 af 10 kort.
* **kg128.mp3** Din bog. Du har samlet ti af ti kort.
  * I spillet: Din bog. Du har samlet 10 af 10 kort.
* **kg129.mp3** Vi starter med kløver. Tryk på kløveren.
* **kg130.mp3** Nu vokser kløveren. Kløver giver jorden ny kraft.
* **kg131.mp3** Kløveren er klar! Tryk og høst.
* **kg132.mp3** Flot! Tryk på mønten og sælg din kløver.
* **kg133.mp3** Tryk på sælg.
* **kg134.mp3** Du fik mønter! Dem køber du frø for.
* **kg135.mp3** Så hvede, hvor kløveren stod. Tryk på marken.
* **kg136.mp3** Tryk på hveden.
* **kg137.mp3** Kløveren har gjort jorden stærk.
* **kg138.mp3** Hveden er klar. Høst den!
* **kg139.mp3** Se! Kløveren gav ekstra hvede.
* **kg140.mp3** Prøv at så hvede en gang til.
* **kg141.mp3** Tryk på hveden igen.
* **kg142.mp3** Hvede to år i træk. Jorden er træt. Se ormemåleren falde.
* **kg143.mp3** Høst hveden.
* **kg144.mp3** Kun det halve. Jorden vil have noget nyt næste gang.
* **kg145.mp3** Nu sår vi blomster. Tryk på striben.
* **kg146.mp3** Tryk på blomsterne.
* **kg147.mp3** Blomster lokker bier og mariehøns til.
* **kg148.mp3** Et kløverblad! Tryk og tag det.
* **kg149.mp3** Her er dit første kort.
* **kg150.mp3** Sådan passer man en økologisk gård. Kom med ud og se kortet!

## Forsiden af pixellearning.dk (8 filer)

* **pl001.mp3** Odderen redder havet
* **pl002.mp3** Tandfeen
* **pl003.mp3** Fodretid i Zoo
* **pl004.mp3** Kløvergården
* **pl005.mp3** Julefrokost på Amager
* **pl006.mp3** Leit for the Party
  * I spillet: Late for the Party
* **pl007.mp3** Nå julefrokosten
* **pl008.mp3** Kommer snart.
