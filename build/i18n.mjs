// أدوات الترجمة الإنجليزية (دليلها i18n/README.md):
//   node build/i18n.mjs extract   ← i18n/en/_todo/<الجزء>.json: كل نصٍّ معروض بلا ترجمة، بسياقه (معرّف الجملة والدرس والمتكلم، أو الملف والسطر)
//   node build/i18n.mjs coverage  ← نسبة المترجم لكل جزء (gen، errors، labels، content/<الوحدة>، js، html)
//   node build/i18n.mjs merge     ← ينقل من _todo ما مُلئت ترجمته (en غير فارغ) إلى الكتالوج، ويُبقي في _todo ما بقي
//   node build/i18n.mjs audit     ← i18n/js_audit.md: تصنيف كل نصٍّ عربي في src/js (نصٌّ يُترجم / رمز / منطقٌ له بديل / لا يُعرض)
//   node build/i18n.mjs keys <الجزء> [<بادئة السياق>]  ← المفاتيح بسياقها (للمترجم)
import { readFileSync, writeFileSync, mkdirSync, existsSync, rmSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { loadContent } from './content.mjs';
import { CAT, I18N, ROOT, contentKeys, loadPart, partFile, loadGlossary } from './en/catalog.mjs';
import { collectJs, htmlKeys, guardKeys } from './en/jscode.mjs';
import { PATCHES } from '../src/en/patches.mjs';
import { LTR_KEPT } from '../src/en/patches_ltr.mjs';
import { checkValue } from './en/lint_en.mjs';
const read = p => readFileSync(p, 'utf8');
const TODO = join(CAT, '_todo');
const sortObj = o => Object.fromEntries(Object.entries(o).sort(([a], [b]) => a < b ? -1 : a > b ? 1 : 0));
const writeJson = (p, o) => { mkdirSync(dirname(p), { recursive: true }); writeFileSync(p, JSON.stringify(o, null, 1) + '\n'); };

/* كل المفاتيح المعروضة بسياقها: Map(part → Map(نص → [سياق])) */
export function allKeys() {
  const res = contentKeys(loadContent());
  const js = new Map(); for (const r of collectJs()) { if (r.cls !== 'text') continue; if (!js.has(r.raw)) js.set(r.raw, []); const a = js.get(r.raw); if (a.length < 4) a.push(`src/js/${r.file}:${r.line}`); }
  res.set('js', js);
  const html = new Map(); for (const f of ['head.html', 'body.html']) for (const k of htmlKeys(read(join(ROOT, 'src', f)))) { if (!html.has(k)) html.set(k, []); html.get(k).push('src/' + f); }
  for (const k of guardKeys(read(join(ROOT, 'src', 'guard.html')))) { if (!html.has(k)) html.set(k, []); html.get(k).push('src/guard.html'); }
  res.set('html', html);
  return res;
}
const done = (cat, k) => cat[k] === null || (typeof cat[k] === 'string' && cat[k].trim() !== '');   /* null: فراغٌ مقصود */

function extract() {
  if (existsSync(TODO)) rmSync(TODO, { recursive: true }); let tot = 0;
  for (const [part, m] of allKeys()) { const cat = loadPart(part), todo = [];
    for (const [k, ctx] of m) if (!done(cat, k)) todo.push({ ar: k, en: '', ctx });
    if (todo.length) { writeJson(join(TODO, part + '.json'), todo); tot += todo.length; } }
  console.log(`كُتب i18n/en/_todo/: ${tot} نصّاً بلا ترجمة`);
}
function coverage() {
  const rows = []; let A = 0, B = 0;
  for (const [part, m] of allKeys()) { const cat = loadPart(part); let n = 0; for (const k of m.keys()) if (done(cat, k)) n++; rows.push([part, n, m.size]); A += n; B += m.size;
    const stale = Object.keys(cat).filter(k => !m.has(k)); if (stale.length) rows[rows.length - 1].push(stale.length); }
  const pct = (a, b) => b ? (100 * a / b).toFixed(1) + '%' : '—';
  for (const [p, n, t, st] of rows) console.log(`${p.padEnd(16)} ${String(n).padStart(6)} / ${String(t).padEnd(6)} ${pct(n, t).padStart(7)}${st ? `   (${st} مفتاحاً في الكتالوج لا نصّ له الآن: تغيّر العربي؟)` : ''}`);
  console.log(`${'المجموع'.padEnd(16)} ${String(A).padStart(6)} / ${String(B).padEnd(6)} ${pct(A, B).padStart(7)}`);
}
function merge() {
  if (!existsSync(TODO)) { console.log('لا _todo'); return; } const G = loadGlossary(); let moved = 0, bad = 0;
  const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? walk(join(d, e.name)) : e.name.endsWith('.json') ? [join(d, e.name)] : []);
  for (const f of walk(TODO)) { const part = f.slice(TODO.length + 1, -5); const todo = JSON.parse(read(f)); const cat = loadPart(part); const left = [];
    for (const r of todo) { if (!r.en || !r.en.trim()) { left.push(r); continue; } const e = checkValue(r.ar, r.en, G, part); if (e.length) { e.forEach(x => console.log('  مخالفة:', x)); bad++; left.push(r); continue; } cat[r.ar] = r.en; moved++; }
    writeJson(partFile(part), sortObj(cat)); if (left.length) writeJson(f, left); else rmSync(f); }
  console.log(`نُقل ${moved} إلى الكتالوج؛ ${bad} بقي لمخالفة`);
}
function audit() {
  const R = collectJs(), cat = loadPart('js');
  const by = { text: [], punct: [], letter: [], logic: [], hidden: [] }; for (const r of R) (by[r.cls] || (by[r.cls] = [])).push(r);
  const uniq = a => new Set(a.map(r => r.raw)).size;
  const cell = s => String(s).replace(/\|/g, '\\|').replace(/\n/g, ' ').slice(0, 110);
  const NAME = { text: 'نصٌّ يُترجم (i18n/en/js.json)', letter: 'رمز نقطة أو مجهول (يُبدَّل آلياً من i18n/en/letters.json)', punct: 'صيغةٌ عربيُّها ترقيمٌ وحده (يُبدَّل آلياً: ؟ ، ٫ ← ? , .)', logic: 'منطقٌ عربي له بديل (src/en)', hidden: 'لا يُعرض' };
  let md = `# تصنيف النصوص العربية في src/js للنسخة الإنجليزية\n\nيكتبه \`node build/i18n.mjs audit\` من الشيفرة نفسها؛ لا يُعدَّل باليد. التصنيف آليٌّ بقواعد build/en/jscode.mjs، ويغلبه ما في i18n/js_classes.json لكل نصٍّ بعينه.\n\n`;
  md += `| الصنف | المواضع | النصوص المختلفة | المترجم |\n|---|---|---|---|\n`;
  for (const c of Object.keys(by)) md += `| ${NAME[c] || c} | ${by[c].length} | ${uniq(by[c])} | ${c === 'text' ? new Set(by[c].filter(r => done(cat, r.raw)).map(r => r.raw)).size : '—'} |\n`;
  md += `\n## كيف صُنّف\n\n- **لا يُعرض**: خطافات الفحص بين /*T*/ و/*/T*/ (تُحذف من نسخة الأطفال)، والنصوص داخل Error(…) وtestBug(…) وconsole.…(…) وthrow (رسائل للمطوّر في سجلّ الأعطال، ولوحة الكبار تعرضها كما هي)، وما نصّ عليه i18n/js_classes.json.\n- **رمز**: نصٌّ حرفيّ هو حرفٌ عربي أو حرفان رمزاً لنقطة («أ»، «ب’»، «أب») يصير لاتينياً عند البناء (A، B’، AB).\n- **ترقيم**: نصٌّ عربيُّه علامات ترقيم وحدها (أكثره صيغ «… = ؟») يصير بنظائرها اللاتينية آلياً، ما لم يكن له في js.json ترجمة.\n- **منطق**: التعابير النمطية بحروف عربية، وما نصّ عليه i18n/js_classes.json (جداول الحروف، والتشكيل، وأوزان الأعداد…). بديله في src/en/patches.mjs أو src/en/*.js، أو مذكورٌ أنه لم يُنجز.\n- **نصّ**: كل ما سوى ذلك يُرى؛ يُترجم في i18n/en/js.json بمفتاحه الحرفي، والقالب بعناصره \${…} كما هي.\n`;
  md += `\n## الرقع: منطقٌ عربي له بديلٌ في البناء الإنجليزي (src/en/patches.mjs، ${PATCHES.length})\n\nكل رقعة استبدالٌ دقيق في ملفّها يجب أن يطابق مصدره العربي عدد مرّاته بالضبط، وإلا توقّف البناء الإنجليزي. والتصنيف أدناه على الشيفرة بعد الرقع.\n\n| الملف | ما تفعله |\n|---|---|\n`;
  for (const P of PATCHES) md += `| ${P.file}${P.n > 1 ? ' (×' + P.n + ')' : ''} | ${cell(P.why)} |\n`;
  md += `\nووحدات src/en/*.js تُحقن في مواضعها بترتيب أسماء الملفات: 03_en_terms.js (عرض المصطلح)، و11_en_speech.js (النطق بثلاث لغات، يحلّ محلّ pickVoice وvoiceState وspeakNow وfillBubble)، و20_en_icons.js (الأيقونات ذات الاتجاه). وبادئة التخزين hp_ ← mo_ في الشيفرة الإنجليزية كلها.\n`;
  for (const c of ['logic', 'letter', 'punct', 'hidden', 'text']) { const rows = by[c] || []; md += `\n## ${NAME[c] || c} (${rows.length})\n\n| الملف:السطر | النص | ${c === 'text' ? 'مترجم؟' : 'ملاحظة'} |\n|---|---|---|\n`;
    for (const r of rows) md += `| ${r.file}:${r.line} | \`${cell(r.raw)}\` | ${c === 'text' ? (done(cat, r.raw) ? 'نعم' : '') : cell(r.note)} |\n`; }
  /* الجمل المركّبة من مقاطع: كل موضعٍ يُلحق جملةً بأخرى في الفقاعة (append) أو يقول مقاطع متتابعة، بمعرّفات جمله؛ ترتيبها بالإنجليزية يتبع ترجمة كل مقطع */
  const comp = []; for (const f of readdirSync(join(ROOT, 'src', 'js')).filter(f => f.endsWith('.js')).sort()) read(join(ROOT, 'src', 'js', f)).split('\n').forEach((l, i) => {
    if (!/append: true/.test(l)) return; const ids = [...new Set([...l.matchAll(/'(gen\.[A-Za-z0-9_.]+)'/g)].map(m => m[1]))]; const nums = /num[wcx2]*\(/.test(l) ? ' + عدد' : '';
    comp.push(`| ${f}:${i + 1} | ${ids.length ? ids.map(x => '`' + x + '`').join(' ') : '—'}${nums} |`); });
  md += `\n## الجمل المركّبة من مقاطع (${comp.length} موضعاً)\n\nالمقطع الثاني يُلحق بالأول في الفقاعة (append) ويُقال بعده، فترتيب الكلمات بالإنجليزية يتبع ترجمة كل مقطع وحده. والنمط الغالب «سؤالٌ ينتهي بنقطتين + عدد» («Touch the number card:» + «seven») يصحّ بالإنجليزية كما هو؛ والمقطع الذي يقع في وسط جملة («كَمْ يَحْتَاجُ» + العدد + «لِيَصِيرَ عَشَرَةً؟») يُترجم ليصحّ الترتيب نفسه («How many more does» + «seven» + «need to make ten?»). انظر i18n/README.md، «الجمل المركّبة».\n\n| الموضع | الجمل |\n|---|---|\n` + comp.join('\n') + '\n';
  /* رسومٌ مرتّبة من اليمين: العنصر الأول في أقصى اليمين («330 - i * 54»)، فترتيب القراءة فيها عربي؛ والإنجليزية تقلبها برقع src/en/patches_ltr.mjs مشهداً مشهداً (المسرح لا يُعكس كلّه: نصوصه وأشكاله تنعكس معه) */
  const rtl = []; for (const f of readdirSync(join(ROOT, 'src', 'js')).filter(f => f.endsWith('.js')).sort()) read(join(ROOT, 'src', 'js', f)).split('\n').forEach((l, i) => {
    const m = l.replace(/\/\*[\s\S]*?\*\//g, '').match(/\b[1-3]\d\d - [a-z]+ \* \d+/g); if (!m) return;
    /* قُلب إن كانت في السطر رقعةٌ من src/en/patches_ltr.mjs، وإلا فسبب إبقائه من LTR_KEPT */
    const flip = PATCHES.some(P => P.file === f && P.why.startsWith('من اليسار') && l.includes(P.find.split('\n')[0])), kept = Object.entries(LTR_KEPT).find(([k]) => k.startsWith(f + ':') && k.slice(f.length + 1).split(/[\/-]/).some(n => +n === i + 1 || (k.includes('-') && i + 1 >= +k.slice(f.length + 1).split('-')[0] && i + 1 <= +k.split('-')[1])));
    rtl.push(`| ${f}:${i + 1} | \`${[...new Set(m)].join('`، `')}\` | ${flip ? 'قُلب' : kept ? 'باقٍ: ' + cell(kept[1]) : '**لم يُراجَع**'} |`); });
  md += `\n## رسومٌ مرتّبة من اليمين (${rtl.length} موضعاً: قُلب ${rtl.filter(r => r.includes('| قُلب |')).length})\n\nالعنصر الأول في أقصى يمين المسرح في العربية. في الإنجليزية تُرتَّب من اليسار برقع src/en/patches_ltr.mjs (كل رقعة تطابق مصدرها وإلا توقّف البناء)، ومعها دوالّ عامة لا يكشفها هذا النمط: worldPoly (الرؤوس من الأعلى على اليسار مع عقارب الساعة)، وإطار العشرة، وcardRow، وlayoutPts، ولوحة الفئات، وصفّ النمط. ولا يُقلب ما كان حركةً نحو شيءٍ مرسوم، أو y لا x، أو هندسةً لا ترتيب قراءة (LTR_KEPT). والنصّ الإنجليزي يصف ما يفعله الرسم بعد القلب («starting with the top one on the left»).\n\n| الموضع | النمط | في الإنجليزية |\n|---|---|---|\n` + rtl.join('\n') + '\n';
  writeFileSync(join(I18N, 'js_audit.md'), md);
  console.log('كُتب i18n/js_audit.md:', Object.entries(by).map(([c, a]) => `${c} ${a.length} (${uniq(a)})`).join('، '));
}
function keys(part, pre) { const m = allKeys().get(part); if (!m) { console.log('لا جزء', part); return; } const cat = loadPart(part);
  for (const [k, ctx] of m) if (!pre || ctx.some(c => c.startsWith(pre))) console.log(JSON.stringify({ ar: k, en: cat[k] || '', ctx })); }

import { fileURLToPath } from 'node:url';
if (process.argv[1] === fileURLToPath(import.meta.url)) { const [cmd, ...rest] = process.argv.slice(2);
({ extract, coverage, merge, audit, keys: () => keys(...rest) }[cmd] || (() => { console.log('الاستعمال: node build/i18n.mjs extract|coverage|merge|audit|keys <الجزء> [بادئة]'); process.exit(1); }))(); }
