#!/usr/bin/env node
/* Tjekker oplæsningen med Isabella: at hver replik, spillet kan sige, har en lydfil,
   at alle filer i src/stemme-klip.js findes, og at en lydfil faktisk spiller i Chrome.
     NODE_PATH=/opt/npm-tools/node_modules node odderen/tools/test_stemme.cjs
*/
const http = require('http');
const fs = require('fs');
const path = require('path');
const puppeteer = require(process.env.PUPPETEER || 'puppeteer-core');
const ROOT = path.resolve(__dirname, '..', '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.png': 'image/png', '.mp3': 'audio/mpeg' };

(async () => {
  const srv = http.createServer((req, res) => {
    let p = path.join(ROOT, decodeURIComponent(req.url.split('?')[0]));
    if (p.endsWith(path.sep)) p = path.join(p, 'index.html');
    if (!p.startsWith(ROOT) || !fs.existsSync(p)) { res.writeHead(404); res.end('404'); return; }
    res.writeHead(200, { 'Content-Type': TYPES[path.extname(p)] || 'application/octet-stream' });
    fs.createReadStream(p).pipe(res);
  });
  await new Promise((r) => srv.listen(0, '127.0.0.1', r));
  const base = `http://127.0.0.1:${srv.address().port}/odderen/`;
  const browser = await puppeteer.launch({ executablePath: process.env.CHROME || '/usr/bin/google-chrome', headless: 'new', args: ['--no-sandbox', '--autoplay-policy=no-user-gesture-required'] });
  const page = await browser.newPage();
  await page.goto(base + '?jul=0', { waitUntil: 'load' });
  await page.waitForFunction(() => window.__odder && window.__odder.scr === 'title', { timeout: 20000 });
  let fejl = 0; const ok = (b, t) => { console.log((b ? 'ok   ' : 'FEJL ') + t); if (!b) fejl++; };

  const r = await page.evaluate(() => {
    const V = OD.VOICE, T = [];
    const isTouch = ['Stryg op eller ned for at svømme.', 'Brug pil op og pil ned for at svømme.'];
    T.push(...isTouch, 'Svøm ind i plastikken og saml den op.', 'Saml skallerne. De er spillets penge.', 'Pas på! Gopler, olie og net koster et hjerte.',
      'Krabben sidder fast i et net. Svøm hen og befri den.', 'Saml plastik, til måleren er fuld.', 'Måleren er fuld! Tryk på hvirvlen.', 'Svøm ind i quizkassen.', 'Godt klaret!',
      'Klar? Hjælp odderen med at rydde op i Øresund.', 'Pas på trawlet! Skift bane.', 'Din ven hjælper med at samle.', 'Prøv igen. Du kan godt!',
      'Vælg din odder. Tryk på den, du bedst kan lide.', 'Den bane er låst. Klar banen før den først.', 'Vælg en bane.', 'Tryk på bane et. Så starter vi.',
      'Havet er reddet! Du kan spille banerne igen og samle flere stjerner.', 'Havet er reddet! Tak for hjælpen.', 'Havodder', 'Kæmpeodder', 'Dværgodder',
      'Butikken! Her kan du bruge dine skaller på pynt til odderen. Tryk på en ting for at prøve den.',
      'Du har ikke skaller nok endnu. Spil en bane mere, så finder du flere.',
      'Vil du starte forfra med en ny odder? Så bliver dine stjerner og skaller slettet. Hold fingeren på den røde knap. Eller tryk tilbage.');
    for (const L of OD.LEVELS) {
      if (L.say) T.push('Klar? ' + L.say);
      if (L.mission && L.mission.say) T.push(L.mission.say);
      if (L.boss) { T.push(L.boss.say || ''); T.push(L.boss.winSay || ''); }
      if (L.quiz) { const Q = L.quiz; T.push(Q.say, Q.sayOk, Q.sayNo); if (Q.sayBag) T.push(Q.sayNo + Q.sayBag); }
      for (const s of [1, 2, 3]) T.push('Bane klaret! Du fik ' + (s === 1 ? 'én stjerne.' : s + ' stjerner.') + (L.didSay ? ' Vidste du? ' + L.didSay : ''));
    }
    for (const it of OD.ITEMS) { T.push(it.say); T.push('Flot! Nu har odderen ' + it.sayName + ' på.'); }
    for (const a of Object.values(OD.ANIMALS || {})) if (a && a.say) T.push(a.say);
    const miss = [];
    for (const t of T.filter(Boolean)) { const p = V.plan(t); if (p.miss.length || !p.files.length) miss.push(t + '  [mangler: ' + p.miss.join(' | ') + ']'); }
    return { n: T.filter(Boolean).length, miss, klip: window.STEMME_KLIP.map((k) => k[0]), antal: V.antal };
  });
  ok(r.antal > 100, `${r.antal} lydfiler i kortet`);
  ok(r.miss.length === 0, `alle ${r.n} replikker har lyd` + (r.miss.length ? '\n     ' + r.miss.join('\n     ') : ''));
  const savn = r.klip.filter((f) => !fs.existsSync(path.join(ROOT, 'odderen', 'lyd', f)));
  ok(savn.length === 0, 'alle filer findes i lyd/' + (savn.length ? ': ' + savn.join(', ') : ''));
  const brugt = new Set(r.klip); const ekstra = fs.readdirSync(path.join(ROOT, 'odderen', 'lyd')).filter((f) => f.endsWith('.mp3') && !brugt.has(f));
  ok(ekstra.length === 0, 'ingen ubrugte filer i lyd/' + (ekstra.length ? ': ' + ekstra.join(', ') : ''));

  /* afspilning: et tryk låser op, derefter spiller en replik */
  await page.mouse.click(200, 200);
  const spil = await page.evaluate(() => new Promise((res) => {
    OD.VOICE.say('Prøv igen. Du kan godt!');
    const t0 = Date.now(); const iv = setInterval(() => { const a = document.querySelector('audio') || null; if (Date.now() - t0 > 4000) { clearInterval(iv); res({ last: OD.VOICE.last, speaking: OD.VOICE.speaking, blocked: OD.VOICE.blocked }); } }, 200);
  }));
  ok(spil.last && !spil.blocked, `afspiller ${spil.last} (blokeret: ${spil.blocked})`);
  await browser.close(); srv.close();
  console.log(fejl ? `\n${fejl} FEJL` : '\nALT GRØNT');
  process.exit(fejl ? 1 : 0);
})();
