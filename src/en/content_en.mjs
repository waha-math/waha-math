// رقع المحتوى للنسخة الإنجليزية: خطواتٌ وجملٌ لا معنى لها في الإنجليزية تُحذف من المحتوى المترجم عند البناء (build/en/build_en.mjs)،
// فلا يسمع الطفل جملةً فارغة (ترجمتها null في الكتالوج) ولا يرى خطوةً بلا موضوع. والمحتوى العربي لا يُمسّ (نسخةٌ مترجمة وحدها).
// كل رقعة تتحقّق أن موضعها كما كُتبت له (الدرس والخطوة والجمل)، وإلا توقّف البناء: فإن تغيّر المصدر العربي ظهر هنا.
// وبعد الرقع فحصٌ عامّ (emptyRefs): لا جملة ترجمتها فارغة يُشار إليها من خطوات الدرس أو ختامه أو فوضاه.
const lessonOf = (content, id) => { for (const u of content.units) for (const L of u.lessons) if (L.id === id) return L; throw new Error('رقعة محتوى: الدرس غير موجود ' + id); };
const need = (ok, msg) => { if (!ok) throw new Error('رقعة محتوى لا تطابق مصدرها (src/en/content_en.mjs): ' + msg); };
const has = (step, id) => JSON.stringify(step).includes(JSON.stringify(id));
export const CONTENT_PATCHES = [
  { lesson: 'm1.u1.d5', why: 'الأرقام المشرقية: المقارنة بين ٢ و٣ (السنّ والسنّان) وبين ٧ و٨ (أحدهما مقلوب الآخر) لا موضوع لها بالأرقام الغربية، وجملتاها wk.02 وwk.03 مترجمتان null؛ فيبقى من المثال المحلول خطوته الأولى (عدّ الرسائل وتعليق البطاقة)',
    fn: L => { const st = L.flow.find(s => s.s === 'worked' && s.scene === 'steps'); need(st && st.steps.length === 3 && has(st.steps[1], 'wk.02') && has(st.steps[2], 'wk.03'), 'm1.u1.d5 المثال المحلول');
      st.steps = [st.steps[0]]; } },
  { lesson: 'm1.u1.d5', why: 'زرّ «أرقامي» مخفيّ في الإنجليزية (الأرقام غربية دائماً، D229)، فجملة الختام التي تدلّ عليه (wrap.02، null) تُحذف',
    fn: L => { need(L.wrap && Array.isArray(L.wrap.lines) && L.wrap.lines.includes('wrap.02'), 'm1.u1.d5 wrap.02'); L.wrap.lines = L.wrap.lines.filter(x => x !== 'wrap.02'); } },
  { lesson: 'm2.u0.d1', why: '«الأرقام الأخرى على المسطرة» (digitPairs: المشرقية تحتها الغربية) لا موضوع لها في الإنجليزية: المسطرة بالأرقام نفسها التي يعرفها الطفل. والمشهد يعود بلا شيء حين الأرقام غربية، فالخطوة كلها (dg.01 وdg.02) تُحذف',
    fn: L => { const i = L.flow.findIndex(s => s.scene === 'digitPairs'); need(i >= 0 && has(L.flow[i], 'dg.01') && has(L.flow[i], 'dg.02'), 'm2.u0.d1 digitPairs'); L.flow.splice(i, 1); } },
  { lesson: 'm1.u3.d2', why: 'ترتيب الدببة والعربات بصيغتي المذكر والمؤنث (الأوّل/الأولى) لا مقابل له في الإنجليزية (qo.02، null): يبقى qo.01 وحده',
    fn: L => { const st = L.flow.find(s => s.scene === 'queueOrdinals'); need(st && st.lines && st.lines[1] === 'qo.02', 'm1.u3.d2 qo.02'); st.lines = st.lines.filter(x => x !== 'qo.02'); } },
];
/* رموزٌ يُترجم مفتاحها العربي الواحد ترجمةً واحدة وهي في الإنجليزية رمزان: «م» وحدة المتر (lenM ← m) ومركز الدوران (xfCenter ← M)؛
   و«ب» الجزء المقطوع في المعادلة y = mx + c يُكتب c (كما في جمل gen.c4 وملاحظات الكبار في m4.u5)، وكان في بعض التسميات b.
   path: موضع النصّ في المحتوى؛ ar: النصّ العربي في الموضع نفسه (يُتحقَّق منه)؛ en: الترجمة كلها، أو re/to: استبدالٌ في الترجمة */
const B = /(?<![A-Za-z’'])b(?![A-Za-z’'])/g;
export const SYMBOL_FIX = [
  { path: ['labels', 'ui', 'xfCenter'], ar: 'م', en: 'M', why: 'مركز الدوران نقطة: M (و«م» وحدة المتر m في lenM بالمفتاح نفسه)' },
  { path: ['labels', 'ui', 'c4B'], ar: 'ب', en: 'c', why: 'الجزء المقطوع على المحور الرأسي في الرسم: c' },
  { path: ['labels', 'ui', 'c4RuleFindB'], ar: 'ب = ص − م × س', re: B, to: 'c', why: 'c = y − m × x' },
  { path: ['labels', 'ui', 'c4RuleEq'], ar: 'م المَيْلُ، وَب حَيْثُ يَقْطَعُ المِحْوَرَ الرَّأْسِيَّ', re: B, to: 'c', why: 'قاعدة المعادلة على الرسم: c حيث يقطع المحور الرأسي' },
  { path: ['gen', 'lines', 'gen.c5.together.int'], re: B, to: 'c', why: 'الحلّ المشترك: c في المعادلة هو الجزء المقطوع' },
];
const at = (o, path) => path.reduce((v, k) => v == null ? v : v[k], o);
function setAt(o, path, f) { const last = path[path.length - 1], par = at(o, path.slice(0, -1)); if (!par || !(last in par)) throw new Error('رمز: الموضع غير موجود ' + path.join('.'));
  const v = par[last]; if (Array.isArray(v)) v[1] = f(v[1]); else par[last] = f(v); }
export function applySymbolFix(content, arContent) {
  for (const F of SYMBOL_FIX) { if (F.ar != null) { const a = at(arContent, F.path); need((Array.isArray(a) ? a[1] : a) === F.ar, 'رمز ' + F.path.join('.') + ': النصّ العربي تغيّر'); }
    setAt(content, F.path, v => { if (F.en != null) return F.en; const r = String(v).replace(F.re, F.to); need(r && !new RegExp(F.re.source).test(r), 'رمز ' + F.path.join('.')); return r; }); }
  return content;
}
/* جملٌ ترجمتها فارغة (null في الكتالوج ← '') ولا تزال خطوات الدرس تشير إليها: [درس، معرّف] */
export function emptyRefs(content) {
  const out = [];
  for (const u of content.units) for (const L of u.lessons) { const lines = L.lines || {};
    const empty = Object.keys(lines).filter(k => { const v = lines[k]; const t = Array.isArray(v) ? v[1] : v; return typeof t === 'string' && !t.trim(); });
    if (!empty.length) continue; const { lines: _, ...rest } = L; const refs = new Set();
    (function walk(v) { if (typeof v === 'string') refs.add(v); else if (Array.isArray(v)) v.forEach(walk); else if (v && typeof v === 'object') Object.values(v).forEach(walk); })(rest);
    for (const k of empty) if (refs.has(k)) out.push([L.id, k]); }
  return out;
}
export function applyContentPatches(content, arContent) {
  if (arContent) applySymbolFix(content, arContent);
  for (const P of CONTENT_PATCHES) P.fn(lessonOf(content, P.lesson));
  const bad = emptyRefs(content);
  if (bad.length) throw new Error('جملٌ ترجمتها فارغة ويُشار إليها في الدرس (أضف رقعةً في src/en/content_en.mjs تحذف الخطوة أو الجملة): ' + bad.map(([l, k]) => l + ' ' + k).join('، '));
  return content;
}
