// كتالوج الترجمة الإنجليزية (i18n/en/): تحميله، وجمع مفاتيحه من المحتوى، وتطبيقه على المحتوى، وتوسيع علامة المصطلح [[id]].
// المفتاح هو النصّ العربي نفسه كما في المصدر حرفاً بحرف، فإن تغيّر النصّ العربي ظهر غير مترجم.
import { readFileSync, existsSync, readdirSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { AR } from './jstok.mjs';
export const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
export const I18N = join(ROOT, 'i18n');
/* EN_CATALOG: كتالوجٌ آخر بدل i18n/en (للفحص وحده: test/en_run.py يبني بنسخةٍ مؤقتة ينقصها مفتاح، فيتحقّق أن البناء الكامل يتوقّف عند نصٍّ بلا ترجمة) */
export const CAT = process.env.EN_CATALOG || join(I18N, 'en');
const json = p => JSON.parse(readFileSync(p, 'utf8'));

/* ---------- المسرد ---------- */
export function loadGlossary() {
  const real = join(I18N, 'glossary.json'), sample = join(I18N, 'glossary.sample.json');
  const p = existsSync(real) ? real : sample; const g = json(p);
  if (!g || !g.terms) throw new Error('المسرد بلا terms: ' + p);
  return { file: p.slice(ROOT.length + 1), terms: g.terms };
}
export function loadConfig() { const p = join(CAT, 'config.json'); return existsSync(p) ? json(p) : {}; }

/* ---------- علامة المصطلح ----------
   [[id]] ← en من المسرد؛ [[id|surface]] ← surface؛ [[id|surface|pl]] ← surface والعربي من ar_pl.
   تُوسَّع عند البناء إلى نصٍّ عاديٍّ يُقرأ في كل موضع (زرّ، أو تسمية في الرسم، أو aria-label) وتحدّده علامات العزل الخفيّة (U+2068…U+2069):
     ⁨surface (⁧عربي⁩ · 中文 pinyin)⁩
   فيعرف منها العرضُ والصوت (src/en) أين المصطلح وأجزاؤه، ولا تُرى. وTERM_REPEAT='first': المرة الثانية للمصطلح نفسه في النصّ الواحد بلا بيان (surface وحده) */
export const TERM_RX = /\[\[([A-Za-z0-9_.-]+)(?:\|([^|\]]*))?(?:\|(pl))?\]\]/g;
export const FSI = '⁨', RLI = '⁧', PDI = '⁩';
export function expandTerms(s, G, repeat = 'every', bad = null) {
  const seen = new Set();
  return String(s).replace(TERM_RX, (m, id, surf, pl) => {
    const t = G.terms[id]; if (!t) { if (bad) bad.push(`مصطلح غير موجود في المسرد: [[${id}]]`); return surf || id; }
    const sf = surf != null && surf !== '' ? surf : t.en; const ar = pl ? t.ar_pl : t.ar;
    if (pl && !t.ar_pl) { if (bad) bad.push(`[[${id}|…|pl]] والمسرد بلا ar_pl`); }
    if (repeat === 'first' && seen.has(id)) return sf; seen.add(id);
    return `${FSI}${sf} (${RLI}${ar || t.ar}${PDI} · ${t.zh} ${t.py})${PDI}`;
  });
}

/* ---------- أجزاء الكتالوج ---------- */
export function partFile(part) { return join(CAT, part + '.json'); }
export function loadPart(part) { const p = partFile(part); return existsSync(p) ? json(p) : {}; }
export function listParts(content) { return ['gen', 'errors', 'labels', ...content.units.map(u => 'content/' + u.id), 'js', 'html']; }

/* ---------- ما يُعرض من المحتوى ----------
   كل نصٍّ فيه حرف عربي يُعرض للطفل أو للكبار فيُترجم، إلا ما ثبت أنه لا يُعرض (انظر i18n/README.md، «ما يُترجم من content/»):
   x240 (ملاحظات التأليف عن الفحص D240)، وchecks[].u (أسماء وحدات المراجعة في ملاحظات التأليف). وأوّل عنصر في [المتكلم، النص] معرّفٌ لا نصّ */
const SKIP_KEY = new Set(['x240']);
const skipPath = path => path.some(k => SKIP_KEY.has(k)) || (path[path.length - 1] === 'u' && path.includes('checks'));
/* يمرّ على كل نصٍّ معروض: fn(نص، المسار، السياق) ويعيد ما تعيده fn بديلاً (أو النصّ نفسه) — ونسخةٌ جديدة لا يمسّ الأصل */
function walk(v, path, ctx, fn) {
  if (typeof v === 'string') return AR.test(v) && !skipPath(path) ? fn(v, path, ctx) : v;
  if (Array.isArray(v)) { if (path[path.length - 2] === 'lines' && v.length === 2 && typeof v[0] === 'string' && !AR.test(v[0])) return [v[0], walk(v[1], path, { ...ctx, who: v[0] }, fn)];
    return v.map((x, i) => walk(x, [...path, i], ctx, fn)); }
  if (v && typeof v === 'object') { const o = {}; for (const [k, x] of Object.entries(v)) o[k] = walk(x, [...path, k], ctx, fn); return o; }
  return v;
}
/* السياق المقروء لمفتاح: معرّف الجملة والدرس والمتكلم، أو مسار الحقل */
function ctxOf(path, ctx) {
  const li = path.lastIndexOf('lines'); if (li >= 0 && path[li + 1] != null) return `${ctx.lesson || ''}${ctx.lesson ? ' · ' : ''}${path[li + 1]} · ${ctx.who || 'compass'}`;
  const qi = path.lastIndexOf('q'); if (path[0] === 'errors' && qi >= 0) return `${path[qi + 1]} · compass`;
  return `${ctx.lesson || ctx.unit || ''}${ctx.lesson || ctx.unit ? ' · ' : ''}${path.filter(k => k !== 'lessons').join('.')}`;
}
/* المحتوى مقسوماً أجزاءً: [{part, obj, ctx}] — gen وerrors وlabels ثم كل وحدة */
export function contentParts(content) {
  const out = [{ part: 'gen', get: c => c.gen, set: (c, v) => { c.gen = v; }, ctx: {}, path: ['gen'] },
    { part: 'errors', get: c => c.errors, set: (c, v) => { c.errors = v; }, ctx: {}, path: ['errors'] },
    { part: 'labels', get: c => c.labels, set: (c, v) => { c.labels = v; }, ctx: {}, path: ['labels'] }];
  content.units.forEach((u, i) => out.push({ part: 'content/' + u.id, get: c => c.units[i], set: (c, v) => { c.units[i] = v; }, ctx: { unit: u.id }, path: ['unit'] }));
  return out;
}
/* يمرّ على الوحدة: حقولها بسياقها، ودروسها كلٌّ بسياق معرّفه */
function walkPart(P, obj, fn) {
  if (P.part.startsWith('content/')) { const { lessons, ...u } = obj; const nu = walk(u, ['unit'], P.ctx, fn); nu.lessons = lessons.map(L => walk(L, ['lesson'], { ...P.ctx, lesson: L.id }, fn)); return nu; }
  return walk(obj, P.path, P.ctx, fn);
}
/* المفاتيح: Map(part → Map(نص → [سياقات])) */
export function contentKeys(content) {
  const res = new Map();
  for (const P of contentParts(content)) { const m = new Map(); res.set(P.part, m);
    walkPart(P, P.get(content), (s, path, ctx) => { const c = ctxOf(path, ctx); if (!m.has(s)) m.set(s, []); const a = m.get(s); if (a.length < 6 && !a.includes(c)) a.push(c); return s; }); }
  return res;
}
/* مجهولٌ وحده في المحتوى («س»، «ص»، «−س»): يُكتب لاتينياً من unknowns في i18n/en/letters.json ما لم يكن له في الكتالوج ترجمة،
   فمحورا المستوى (labels.ui.coX وcoY) x وy بلا عمل مترجم. ولا يُبدَّل غيره آلياً: «م» في المحتوى وحدة المتر، و«ب» الجزء المقطوع b،
   و«سم» و«كم» وحدتان؛ فحروف النقاط في المحتوى يكتبها المترجم (i18n/README.md) */
let LETTERS = null;
export function symbolOf(raw) { if (!LETTERS) { const p = join(CAT, 'letters.json'); LETTERS = existsSync(p) ? json(p) : { unknowns: {} }; }
  const m = String(raw).match(/^([−-]?)([\u0621-\u064A])$/); const u = m && (LETTERS.unknowns || {})[m[2]]; return u ? m[1] + u : null; }
/* يترجم المحتوى: يعيد {content, missing: Map(part → Set), problems: [], used: Map(part→Set)} */
export function translateContent(content, G, repeat) {
  const out = JSON.parse(JSON.stringify(content)), missing = new Map(), problems = [];
  for (const P of contentParts(content)) { const cat = loadPart(P.part), miss = new Set(); missing.set(P.part, miss);
    P.set(out, walkPart(P, P.get(content), s => { const v = cat[s]; if (v === null) return ''; if (v === undefined) { const l = symbolOf(s); if (l) return l; } if (typeof v !== 'string' || !v.trim()) { miss.add(s); return s; } const bad = []; const r = expandTerms(v, G, repeat, bad); bad.forEach(b => problems.push(P.part + ': ' + b)); return r; })); }
  return { content: out, missing, problems };
}
/* كل ملفات الكتالوج الموجودة (لأداة التغطية والفحص) */
export function existingParts() { const out = ['gen', 'errors', 'labels', 'js', 'html'].filter(p => existsSync(partFile(p)));
  if (existsSync(join(CAT, 'content'))) for (const f of readdirSync(join(CAT, 'content')).filter(f => f.endsWith('.json')).sort()) out.push('content/' + f.slice(0, -5));
  return out; }
