# Siderne til Advodan

Ligger på https://minikurser.dk/advodan/. Oversigten er index.html. Undersiderne er briefing/, pitch/, tilbud/ og kasper/, og spillet ligger i spil/. Fælles stil, script, skrifttyper og billeder ligger i sider/.

Alt er bevidst skjult. Siderne har noindex og må ikke nævnes på forsiden, i sitemap.xml, llms.txt eller robots.txt. De gamle adresser på pixellearning.dk/advodan/ sender videre hertil.

Menupunktet Hent alle filer peger på filer/. Afsnit med data-fold i byggescriptet bliver til fold ud-afsnit, og knapperne Kort og Det hele åbner eller lukker dem alle. Billederne af Kaspers egne hjemmesider ligger i sider/sites/.

Filpakken ligger i filer/ og er lavet af de samme dokumenter. QR-programmet ligger kun som zip, så det ikke kan åbnes direkte på nettet. Briefingen i pakken er den offentlige udgave uden navne på medarbejdere.

Videoen i pitchen ligger på Bunny Stream. Prisberegneren står i tilbud/index.html, og valget gemmes kun i linket (#v=...).

## Spillet

For sent til julefrokost er bygget på Late for the Party (mappen deloitte). Dansk, femten kontorer i kontordysten. Den fælles topscorerliste er slukket: SCORES_URL i spil/src/config.js er tom, og pointene gemmes kun på spillerens egen telefon. Grafik: python3 tools/build_assets.py.
