// نصوص الشيفرة العربية في src/js (وsrc/*.html) للنسخة الإنجليزية: جمعها وتصنيفها وترجمتها.
// التصنيف (i18n/js_audit.md يكتبه `node build/i18n.mjs audit`):
//   text   نصٌّ يُعرض للطفل أو للكبار: يُترجم من i18n/en/js.json (والبناء بلا --draft يتوقّف عند ما لم يُترجم منه)
//   letter رمز نقطة أو مجهول (أ ب ج… س ص): يُبدَّل آلياً بحرفٍ لاتيني من i18n/en/letters.json
//   punct  صيغةٌ أو نصٌّ عربيُّه علامات ترقيم وحدها (؟ ، ٫ ٬ ؛): تُبدَّل آلياً بنظائرها اللاتينية (? , . , ;) ما لم يكن له في js.json ترجمة
//   logic  منطقٌ عربي لا نصّ (جداول الحروف، والتشكيل، وأوزان الأعداد، والتعابير النمطية…): له بديلٌ في src/en (أو يُذكر ما لم يُنجز)
//   hidden لا يُعرض: رسائل الأعطال للمطوّر (Error، testBug، console)، وخطافات الفحص (/*T*/…/*/T*/)، والمعرّفات
// والتصنيف آليٌّ بقواعد هنا، ويغلبه ما في i18n/js_classes.json لكل نصٍّ بعينه ({"<النص>": {"c": "...", "note": "..."}}).
import { readFileSync, readdirSync, existsSync } from 'node:fs';
import { join } from 'node:path';
import { scan, flat, transform, ownArabic, AR, tplText } from './jstok.mjs';
import { ROOT, I18N, CAT, loadPart, loadGlossary, expandTerms } from './catalog.mjs';
import { PATCHES, STORE_PREFIX, WORDS } from '../../src/en/patches.mjs';
const SRC = join(ROOT, 'src');
const read = p => readFileSync(p, 'utf8');
export const jsFiles = () => readdirSync(join(SRC, 'js')).filter(f => f.endsWith('.js')).sort();
export const enFiles = () => readdirSync(join(SRC, 'en')).filter(f => f.endsWith('.js')).sort();
export const loadClasses = () => { const p = join(I18N, 'js_classes.json'); return existsSync(p) ? JSON.parse(read(p)) : {}; };
export const loadLetters = () => { const p = join(CAT, 'letters.json'); return existsSync(p) ? JSON.parse(read(p)) : { points: {}, unknowns: {} }; };

/* يطبّق رقع src/en/patches.mjs على ملفٍّ واحد؛ وكل رقعة تطابق عدد مراتها بالضبط */
export function applyPatches(file, js, used) {
  for (const P of PATCHES.filter(p => p.file === file)) { const n = js.split(P.find).length - 1, want = P.n || 1;
    if (n !== want) throw new Error(`رقعة ${file} لا تطابق مصدرها (${n} مرة، والمنتظر ${want}): ${P.find.slice(0, 90)} — هل تغيّر المصدر العربي؟ (src/en/patches.mjs)`);
    js = js.split(P.find).join(P.replace); if (used) used.add(P); }
  return js;
}
/* مواضع خطافات الفحص في ملف: [بداية، نهاية] */
const hookSpans = js => { const out = []; const rx = /\/\*T\*\/([\s\S]*?)\/\*\/T\*\//g; let m; while ((m = rx.exec(js))) out.push([m.index, m.index + m[0].length]); return out; };
/* هل النصّ داخل نداء رسالةٍ للمطوّر؟ (Error(، testBug(، console.، recordCrash() على السطر نفسه وقوسه لم يُغلق) */
function devCall(js, at) { const ls = js.lastIndexOf('\n', at) + 1, pre = js.slice(Math.max(ls, at - 400), at);
  const rx = /(?:\bnew Error|\bError|\btestBug|\bconsole\.\w+|\brecordCrash|\bthrow)\s*\(?/g; let m, last = -1; while ((m = rx.exec(pre))) last = m.index; if (last < 0) return false;
  const seg = pre.slice(last); let d = 0; for (const c of seg) { if (c === '(') d++; else if (c === ')') d--; } return d > 0 || /^throw\b/.test(seg); }
/* حرفٌ أو حرفان رمزاً (نقطة أو مجهول) بلا شيءٍ آخر: «أ» «ب’» «أب» «س» */
export function letterOf(raw, L) { const s = raw.replace(/\\u2019|’|′|ـ/g, m => m === 'ـ' ? '' : '’'); const core = s.replace(/’+$/, ''); if (!core || core.length > 3 || /\s/.test(core)) return null;
  const map = { ...L.points, ...L.unknowns }; const keys = Object.keys(map).sort((a, b) => b.length - a.length); let out = '', k = 0;
  while (k < core.length) { const key = keys.find(x => core.startsWith(x, k)); if (!key) return null; out += map[key]; k += key.length; }
  return out + s.slice(core.length); }
/* الترقيم العربي وحده: «${a} + ${b} = ؟» ← «${a} + ${b} = ?» */
const PUNCT = { '؟': '?', '،': ',', '٫': '.', '٬': ',', '؛': ';' };
export const punctOnly = raw => { const a = raw.match(/[\u0600-\u06FF]/g); return !!a && a.every(c => c in PUNCT); };
export const punctOf = raw => raw.replace(/ ، /g, ', ').replace(/[؟،٫٬؛]/g, c => PUNCT[c]);
/* كل نصٍّ عربي في الشيفرة الإنجليزية (بعد الرقع، كما يراه البناء): [{file, line, raw, kind, cls, note, ctx}] */
export function collectJs() {
  const C = loadClasses(), L = loadLetters(), out = [];
  for (const f of jsFiles()) { const js = applyPatches(f, read(join(SRC, 'js', f))), hooks = hookSpans(js), lines = js.split('\n'); let lpos = [0]; for (const l of lines) lpos.push(lpos[lpos.length - 1] + l.length + 1);
    const lineAt = p => { let lo = 0, hi = lpos.length - 1; while (lo < hi) { const m = (lo + hi + 1) >> 1; if (lpos[m] <= p) lo = m; else hi = m - 1; } return lo + 1; };
    for (const t of flat(scan(js))) { if (!ownArabic(js, t) && !(t.kind === 're' && /\\u06[0-9a-f]{2}/i.test(t.raw))) continue; const ln = lineAt(t.start);
      let cls, note = '';
      if (t.kind === 're') { cls = 'logic'; note = 'تعبير نمطي بحروف عربية'; }
      else if (hooks.some(([a, b]) => t.start >= a && t.end <= b)) { cls = 'hidden'; note = 'خطاف فحص (/*T*/)'; }
      else if (devCall(js, t.start)) { cls = 'hidden'; note = 'رسالة للمطوّر'; }
      else if (t.kind === 'str' && letterOf(t.raw, L)) { cls = 'letter'; note = '→ ' + letterOf(t.raw, L); }
      else if (punctOnly(t.raw)) { cls = 'punct'; note = '→ ' + punctOf(t.raw).slice(0, 60); }
      else cls = 'text';
      const o = C[t.raw]; if (o && o.c) { cls = o.c; note = o.note || note; }
      out.push({ file: f, line: ln, raw: t.raw, kind: t.kind, cls, note, ctx: lines[ln - 1].trim().slice(0, 160) }); } }
  return out;
}
/* يترجم ملفّاً: الرقع، ثم النصوص. missing: Set لنصوص text بلا ترجمة */
export function translateFile(f, js, cat, L, C, missing, xp = s => s) {
  const hooks = hookSpans(js);
  return transform(js, (raw, t) => {
    const o = C[raw]; const cls = o && o.c;
    /* الترجمة أولاً: نصٌّ في الكتالوج كلمةٌ لا رمز، ولو كانت حروفه كلها حروف نقاط («سهل» لا x E L)؛ وعلامة المصطلح [[id]] فيها تُوسَّع كما في المحتوى
       (كانت تبقى «[[perimeter]]» حرفياً في لوحة الكبار، وpfGivenLines تبحث عن «[[to_prove|To prove]]» في نصٍّ موسَّع فلا تجده) */
    if (cat[raw] === null) return '';   /* null: ترجمته فراغٌ مقصود (جملةٌ لا مقابل لها في الإنجليزية) */
    if (typeof cat[raw] === 'string' && cat[raw] !== '') return xp(cat[raw]);
    if (t.kind === 'str' && Object.hasOwn(WORDS, raw)) return WORDS[raw];   /* كلمةٌ لا رمز (src/en/patches.mjs، WORDS) */
    if (t.kind === 'str' && (!cls || cls === 'letter') && !hooks.some(([a, b]) => t.start >= a && t.end <= b)) { const l = letterOf(raw, L); if (l) return l; }
    if ((!cls || cls === 'punct') && punctOnly(raw)) return punctOf(raw);
    if (cls === 'logic' || cls === 'hidden' || cls === 'letter') return null;
    if (hooks.some(([a, b]) => t.start >= a && t.end <= b) || devCall(js, t.start)) return null;
    missing.add(raw); return null; });
}
/* الشيفرة الإنجليزية كلها: src/js بعد الرقع والترجمة، وsrc/en/*.js في مواضعها بترتيب أسماء الملفات */
export function enModules({ termRepeat = 'every', glossary = null } = {}) {
  const cat = loadPart('js'), L = loadLetters(), C = loadClasses(), missing = new Set(), used = new Set(), G = glossary || loadGlossary(), bad = [];
  const q = x => (String(x).match(/['`\\\n]/g) || []).length;   /* المسرد لا يُدخل في نصّ الشيفرة علامة تنصيص ولا شرطة مائلة ولا سطراً */
  const xp = v => { const r = expandTerms(v, G, termRepeat, bad); if (q(r) !== q(v)) bad.push('المسرد يُدخل في الشيفرة علامة تنصيص أو شرطة مائلة: ' + v); return r; };
  const all = [...jsFiles().map(f => ({ f, js: translateFile(f, applyPatches(f, read(join(SRC, 'js', f)), used), cat, L, C, missing, xp) })),
    ...enFiles().map(f => ({ f, js: read(join(SRC, 'en', f)).replace("'@@TERM_REPEAT@@'", JSON.stringify(termRepeat)) }))].sort((a, b) => a.f < b.f ? -1 : a.f > b.f ? 1 : 0);
  const unused = PATCHES.filter(p => !used.has(p)); if (unused.length) throw new Error('رقع لا ملفّ لها: ' + unused.map(p => p.file).join('، '));
  if (bad.length) throw new Error('علامات المصطلح في js.json: ' + [...new Set(bad)].join('، '));
  let js = all.map(x => x.js).join('');
  js = js.replace(/\bhp_/g, STORE_PREFIX);
  return { js, missing };
}
/* ---------- نصوص HTML (src/head.html وbody.html وguard.html) ---------- */
const HTML_ATTR = /\b(aria-label|title|alt|placeholder)="([^"]*)"/g;
export function htmlKeys(html) { const out = [];
  for (const m of html.matchAll(HTML_ATTR)) if (AR.test(m[2])) out.push(m[2]);
  for (const m of html.matchAll(/>([^<>]*)</g)) if (AR.test(m[1]) && !/^\s*(\/\*|<!--)/.test(m[1])) out.push(m[1].trim());
  return out; }
export function translateHtml(html, cat, missing) {
  html = html.replace(/<!--[\s\S]*?-->/g, m => AR.test(m) ? '' : m);   /* تعليقات HTML العربية لا تُرى، فلا تبقى في الملف الإنجليزي */
  html = html.replace(HTML_ATTR, (m, a, v) => { if (!AR.test(v)) return m; const t = cat[v]; if (typeof t === 'string' && t) return `${a}="${t.replace(/"/g, '&quot;')}"`; missing.add(v); return m; });
  return html.replace(/>([^<>]*)</g, (m, v) => { if (!AR.test(v)) return m; const k = v.trim(); const t = cat[k]; if (typeof t === 'string' && t) return '>' + v.replace(k, t) + '<'; missing.add(k); return m; });
}
/* guard.html: سكربت ES5 بنصوص عربية فيها HTML: يُترجم بالماسح نفسه، ونصوص التعليقات لا تُمسّ */
export function translateGuard(html, cat, missing) {
  return html.replace(/(<script>)([\s\S]*?)(<\/script>)/, (m, a, js, b) => a + transform(js, raw => { const t = cat[raw]; if (typeof t === 'string' && t) return t; missing.add(raw); return null; }).replace("'dir', 'rtl'", "'dir', 'ltr'") + b);
}
export function guardKeys(html) { const m = html.match(/<script>([\s\S]*?)<\/script>/); if (!m) return []; return flat(scan(m[1])).filter(t => t.kind !== 're' && ownArabic(m[1], t)).map(t => t.raw); }
