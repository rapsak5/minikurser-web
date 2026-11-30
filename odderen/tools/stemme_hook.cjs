/* Testhjælp: holder øje med, hvilke replikker der mangler en lydfil (src/stemme.js).
   attach(page, log) før page.goto. log.mangler og log.ingen fyldes undervejs. */
function hook() {
  let S;
  Object.defineProperty(window, 'Stemme', { configurable: true, get() { return S; }, set(f) {
    S = function (o) { const v = f(o); const say = v.say; v.say = (t) => { const p = v.plan(t);
      if (p.miss.length) console.info('STEMME-MANGLER: ' + p.miss.join(' | '));
      if (!p.files.length) console.info('STEMME-INGEN: ' + t); else console.info('STEMME-OK: ' + p.files.join(','));
      return say(t); }; return v; };
  } });
}
exports.attach = async (page, log) => {
  log.mangler = log.mangler || new Set(); log.ingen = log.ingen || new Set(); log.filer = log.filer || new Set();
  await page.evaluateOnNewDocument(hook);
  page.on('console', (m) => { const t = m.text();
    if (t.startsWith('STEMME-MANGLER: ')) log.mangler.add(t.slice(16));
    else if (t.startsWith('STEMME-INGEN: ')) log.ingen.add(t.slice(14));
    else if (t.startsWith('STEMME-OK: ')) t.slice(11).split(',').forEach((f) => log.filer.add(f)); });
};
exports.report = (log) => {
  console.log(`Stemme: ${log.filer.size} forskellige lydfiler afspillet.`);
  if (log.ingen.size) console.log('Stemme, ingen lydfil til: ' + [...log.ingen].join(' || '));
  if (log.mangler.size) console.log('Stemme, sprunget over: ' + [...log.mangler].join(' || '));
};
