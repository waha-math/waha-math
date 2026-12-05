// فحص الإنجليزية (يوقف البناء الإنجليزي عند أي مخالفة، بالمسودّة وبغيرها):
//   1) في كل ترجمة: لا حرف عربي ولا صيني إلا من المسرد عبر علامة المصطلح؛ وكل علامة معرّفها في المسرد (وصيغة الجمع |pl لها ar_pl)؛
//      و{name} والعناصر النائبة ({n}…) و${…} محفوظة كما في المفتاح العربي؛ ولا صيغة جنس {…|…} باقية؛ ولا علامة [[ ]] مكسورة
//   2) في المحتوى بعد الترجمة: ما تُرجم لا يبقى فيه عربيٌّ ولا صينيٌّ خارج بيان المصطلح (والمسودّة تُبقي ما لم يُترجم عربياً وتعدّه)
//   3) نصٌّ عربي واحد بترجمتين مختلفتين في جزأين (labels وjs مثلاً) يُنبَّه إليه: المنطق الذي يطابق نصّين (OBJ_KEY) يحتاج ترجمةً واحدة
import { TERM_RX, loadPart, existingParts } from './catalog.mjs';
import { tplExprs, AR } from './jstok.mjs';
const ZH = /[⺀-鿿豈-﫿]/;
const GEN = /\{([^|{}]*)\|([^|{}]*)\}/;
const holders = s => (String(s).match(/\{[A-Za-z_][A-Za-z0-9_]*\}/g) || []).sort().join(' ');
const GLOSS = /⁨[^⁨⁩]*? \(⁧[^⁩]*⁩ · \S+ [^)⁩]*\)⁩/g;
export function checkValue(key, val, G, part) {
  const e = [], where = `${part}: «${String(key).slice(0, 60)}»`;
  if (typeof val !== 'string') return [where + ': الترجمة ليست نصّاً'];
  /* وعناصر ${…} في قالب الشيفرة كما في المفتاح (نصوصها العربية مفاتيح مستقلة تُترجم وحدها) */
  let bare = val.replace(TERM_RX, ''); if (/\$\{/.test(key)) for (const x of tplExprs(val)) bare = bare.split(x).join(' ');
  if (AR.test(bare)) e.push(where + ': حرف عربي في الترجمة خارج علامة المصطلح');
  if (ZH.test(bare)) e.push(where + ': حرف صيني في الترجمة خارج علامة المصطلح');
  if (/\[\[|\]\]/.test(bare)) e.push(where + ': علامة مصطلح مكسورة ([[id]] أو [[id|surface]] أو [[id|surface|pl]])');
  for (const m of val.matchAll(TERM_RX)) { const t = G.terms[m[1]]; if (!t) e.push(where + `: [[${m[1]}]] ليس في المسرد (${G.file})`); else if (m[3] && !t.ar_pl) e.push(where + `: [[${m[1]}|…|pl]] والمسرد بلا ar_pl`); }
  if (GEN.test(val)) e.push(where + ': صيغة جنس {…|…} باقية (تُحذف في الإنجليزية: you بلا جنس)');
  if (holders(key.replace(new RegExp(GEN.source, 'g'), '')) !== holders(val)) e.push(where + `: العناصر النائبة تغيّرت (${holders(key) || '—'} ← ${holders(val) || '—'})`);
  if (/\$\{/.test(key)) { const a = tplExprs(key).sort().join('\n'), b = tplExprs(val).sort().join('\n'); if (a !== b) e.push(where + ': عناصر ${…} لا تطابق المفتاح'); }
  return e;
}
export function lintEn({ content, glossary: G, draft, missing }) {
  const errors = [], warn = [];
  /* 1) الكتالوج كله */
  const seen = new Map();
  for (const part of existingParts()) { const cat = loadPart(part);
    for (const [k, v] of Object.entries(cat)) { if (v === '' || v === null) continue; errors.push(...checkValue(k, v, G, part));
      if (seen.has(k) && seen.get(k)[1] !== v) warn.push(`«${k.slice(0, 40)}» بترجمتين: ${seen.get(k)[0]} «${seen.get(k)[1]}» و${part} «${v}»`); else seen.set(k, [part, v]); } }
  /* 2) المحتوى بعد الترجمة */
  let untranslated = 0; const perPart = [];
  for (const [part, set] of missing.content) { untranslated += set.size; perPart.push([part, set.size]); }
  untranslated += missing.js.size + missing.html.size;
  const leaks = [];
  (function walk(v, p) { if (typeof v === 'string') { const s = v.replace(GLOSS, ''); if (ZH.test(s)) leaks.push(p + ': حرف صيني خارج بيان المصطلح'); return; }
    if (Array.isArray(v)) v.forEach((x, i) => walk(x, p + '[' + i + ']')); else if (v && typeof v === 'object') for (const [k, x] of Object.entries(v)) walk(x, p + '.' + k); })(content, 'CONTENT');
  errors.push(...leaks.slice(0, 50));
  const report = `فحص الإنجليزية: ${errors.length} مخالفة، ${warn.length} تنبيه؛ بلا ترجمة: ${untranslated} (المحتوى ${perPart.reduce((a, [, n]) => a + n, 0)}، الشيفرة ${missing.js.size}، HTML ${missing.html.size})` + (draft ? ' — مسودّة: ما لم يُترجم باقٍ بالعربية' : '')
    + (warn.length ? '\n' + warn.slice(0, 20).map(w => '  تنبيه: ' + w).join('\n') : '');
  return { errors, warn, untranslated, report };
}
