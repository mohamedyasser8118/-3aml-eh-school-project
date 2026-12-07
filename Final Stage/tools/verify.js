const fs = require('fs');
const path = require('path');

const ROOT = 'd:/ITI/Bussnis WorkShops/School Project';
let failed = false;
function fail(msg) {
  console.error('FAIL:', msg);
  failed = true;
}

// 1. Check i18n keys & brand
global.window = {};
require(path.join(ROOT, 'app/js/i18n.js'));
const ar = Object.keys(window.I18N.ar).sort();
const en = Object.keys(window.I18N.en).sort();
const onlyAr = ar.filter(k => !en.includes(k));
const onlyEn = en.filter(k => !ar.includes(k));
const emptyAr = ar.filter(k => !String(window.I18N.ar[k]).trim());
const emptyEn = en.filter(k => !String(window.I18N.en[k]).trim());
console.log('i18n keys AR:', ar.length, 'EN:', en.length, 'onlyAr:', onlyAr, 'onlyEn:', onlyEn, 'empty:', emptyAr.length + emptyEn.length);
if (onlyAr.length || onlyEn.length || emptyAr.length || emptyEn.length) fail('i18n parity/empty mismatch');
if (window.I18N.ar.brand_name !== 'عامل ايه' || window.I18N.en.brand_name !== '3aml eh') {
  fail('Unexpected brand_name in i18n.js: ' + window.I18N.ar.brand_name + ' / ' + window.I18N.en.brand_name);
}

// 2. Check Lucide icons
const l = require(path.join(ROOT, 'assets/vendor/lucide.min.js'));
const toPascal = s => s.replace(/(^|-)([a-z0-9])/g, (_, a, b) => b.toUpperCase());
const iconFiles = ['index.html', 'app/index.html', 'app/js/app.js', 'presentation/index.html', 'presentation/js/deck.js'];
const used = new Set();
for (const f of iconFiles) {
  const c = fs.readFileSync(path.join(ROOT, f), 'utf8');
  for (const m of c.matchAll(/data-lucide=["']([a-z0-9-]+)["']/g)) {
    used.add(m[1]);
  }
}
const missing = [...used].filter(n => !(toPascal(n) in l.icons));
console.log('Lucide used:', used.size, 'missing:', missing);
if (missing.length) fail('Missing Lucide icons: ' + missing.join(', '));

// 3. Check 8 main + 5 appendix slides & 420s / 180s mode budgets
const deckHtml = fs.readFileSync(path.join(ROOT, 'presentation/index.html'), 'utf8');
const mainSlides = (deckHtml.match(/class="slide"\s+data-slide="/g) || []).length;
const appSlides = (deckHtml.match(/class="slide is-appendix"\s+data-slide="A\d"/g) || []).length;
const deckJs = fs.readFileSync(path.join(ROOT, 'presentation/js/deck.js'), 'utf8');
const b7Match = deckJs.match(/'7min':\s*\{[\s\S]*?budgets:\s*\[([0-9, ]+)\]/);
const b3Match = deckJs.match(/'3min':\s*\{[\s\S]*?budgets:\s*\[([0-9, ]+)\]/);
const budgets7 = b7Match ? b7Match[1].split(',').map(Number) : [];
const budgets3 = b3Match ? b3Match[1].split(',').map(Number) : [];
const sum7 = budgets7.reduce((a, b) => a + b, 0);
const sum3 = budgets3.reduce((a, b) => a + b, 0);
console.log('Main Slides:', mainSlides, 'Appendix:', appSlides, '7min Sum:', sum7, '3min Sum:', sum3);
if (mainSlides !== 8 || appSlides !== 5 || sum7 !== 420 || sum3 !== 180) fail('Deck slide/budget check failed');

// 4. Verify dynamic Drop-Lowest math across scores 2, 3, 4
const calc = (curr) => {
  const all = [3, 3, 1, 4, curr];
  const s = all.reduce((a, b) => a + b, 0);
  const min = Math.min(...all);
  return { raw: (s / 5).toFixed(2), drop: ((s - min) / 4).toFixed(2) };
};
console.log('Phonics=2:', calc(2), 'Phonics=3:', calc(3), 'Phonics=4:', calc(4));
if (calc(2).drop !== '3.00' || calc(3).raw !== '2.80' || calc(3).drop !== '3.25' || calc(4).drop !== '3.50') {
  fail('Drop-Lowest math assertion failed');
}

// 5. Legacy brand & drift sweep across all editable text files
const editableFiles = [
  'index.html',
  'README.md',
  'FINAL_STAGE_PLAN.md',
  'app/index.html',
  'app/css/app.css',
  'app/js/i18n.js',
  'app/js/app.js',
  'presentation/index.html',
  'presentation/css/deck.css',
  'presentation/js/deck.js',
  'Final Stage/Workshop_Deliverables_Pack.md',
  'Final Stage/3_Minute_Pitch_Script.md',
  'Final Stage/Real_vs_Simulated.md',
  'Final Stage/Final_Compliance_Checklist.md',
  'Final Stage/Rehearsal_Log_Final_Stage.md'
];

const legacyHits = [];
const driftHits = [];
const driftTerms = ['75,000', '12:30', '45-min', '1:45', 'PDPI'];
for (const rel of editableFiles) {
  const full = path.join(ROOT, rel);
  if (!fs.existsSync(full)) { fail('Missing file: ' + rel); continue; }
  const txt = fs.readFileSync(full, 'utf8');
  if (/rafeeq|رفيق/i.test(txt)) legacyHits.push(rel);
  if (rel !== 'FINAL_STAGE_PLAN.md') {
    for (const dt of driftTerms) {
      if (txt.includes(dt)) driftHits.push(`${rel}:${dt}`);
    }
  }
}
console.log('Legacy brand hits:', legacyHits, 'Drift hits:', driftHits);
if (legacyHits.length || driftHits.length) fail('Legacy brand or drift terms detected');

// 6. App Must-Have Scope Guard (no Phase 2/3 functional leaks)
const appFiles = ['app/index.html', 'app/js/i18n.js', 'app/js/app.js'];
const scopeLeaks = [];
for (const rel of appFiles) {
  const txt = fs.readFileSync(path.join(ROOT, rel), 'utf8');
  for (const leak of ['InstaPay', '#Behavior', 'Issue Tag', 'Issue_Tag']) {
    if (txt.includes(leak)) scopeLeaks.push(`${rel}:${leak}`);
  }
}
console.log('App Phase 2/3 leaks:', scopeLeaks);
if (scopeLeaks.length) fail('App scope leak detected');

// 7. Required immutable numbers present in deck & pack
const deckPackTxt = deckHtml + '\n' + fs.readFileSync(path.join(ROOT, 'Final Stage/Workshop_Deliverables_Pack.md'), 'utf8');
const requiredNums = ['457.31M', '87.60M', '56.73M', '3.75M', '7.50M', '83.8%', '10.4', '21,311', '1.0M', '1.25M', '482910', '2.80', '3.25', '96%'];
const missingNums = requiredNums.filter(n => !deckPackTxt.includes(n));
console.log('Missing required numbers:', missingNums);
if (missingNums.length) fail('Missing immutable numbers');

if (failed) process.exit(1);
console.log('ALL_VERIFY_CHECKS_PASSED');
