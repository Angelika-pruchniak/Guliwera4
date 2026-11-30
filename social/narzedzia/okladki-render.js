// Okładki wyróżnionych relacji (1080×1080) i wzór okładki rolki „Pogaduchy” (1080×1920).
// Uruchom z katalogu repozytorium: node social/narzedzia/okladki-render.js
const { chromium } = require('playwright');
const path = require('path'), fs = require('fs');
(async () => {
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1200, height: 2000 } });
  await p.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
  const dir = path.join(__dirname, '..', 'plan-30-dni');
  const out = path.join(dir, 'okladki'); fs.mkdirSync(out, { recursive: true });
  await p.goto('file://' + path.join(dir, 'okladki.html'));
  await p.evaluate(() => document.fonts.ready);
  for (const id of ['o-mnie', 'pogaduchy', 'plan-2027', 'opinie', 'okladka-pogaduchy', 'okladka-vlogmas']) {
    await (await p.$('#' + id)).screenshot({ path: path.join(out, (id.startsWith('okladka') ? '' : 'wyroznione-') + id + '.png') });
  }
  await b.close(); console.log('ok');
})();
