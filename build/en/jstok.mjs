// ماسح نصوص الشيفرة للنسخة الإنجليزية: يجد كل نصٍّ حرفي ('…' و"…" والقوالب `…${…}…`) في شيفرة src/js، ويستبدل ما في الكتالوج منها
// استبدالاً دقيقاً مفتاحه النصّ الحرفي كما في المصدر (بلا علامتي التنصيص). والقالب مفتاحه نصّه كاملاً بعناصره ${…} كما هي، وما في عناصره من نصوص
// يُمسح ويُستبدل وحده أيضاً. ويمرّ على الكود حرفاً حرفاً كـ stripComments في build/lint.mjs: لا يبدأ نصٌّ داخل تعليق أو تعبير نمطي، ولا تعليقٌ داخل نص.
export const AR = /[؀-ۿݐ-ݿࢠ-ࣿﭐ-﷿ﹰ-﻿]/;

/* يمسح الكود من i؛ وإن كان stop فهو داخل ${ } فيقف عند «}» المقابلة. يعيد {toks, end} */
function scanCode(js, i, stop) {
  const toks = []; let prev = '', depth = 0;
  const regexOK = k => !prev || /[=(,:\[!&|?{};+\-*%<>~^]/.test(prev) || /\b(?:return|typeof|case|in|of|void|delete|throw|new)$/.test(js.slice(Math.max(0, k - 8), k).trimEnd());
  while (i < js.length) {
    const c = js[i], d = js[i + 1];
    if (c === '/' && d === '*') { const e = js.indexOf('*/', i + 2); i = e < 0 ? js.length : e + 2; continue; }
    if (c === '/' && d === '/') { let e = js.indexOf('\n', i); if (e < 0) e = js.length; i = e; continue; }
    if (c === '\'' || c === '"') { let k = i + 1; while (k < js.length && js[k] !== c && js[k] !== '\n') k += js[k] === '\\' ? 2 : 1;
      toks.push({ kind: 'str', q: c, start: i, end: k + 1, raw: js.slice(i + 1, k) }); i = k + 1; prev = c; continue; }
    if (c === '`') { const t = scanTpl(js, i); toks.push(t); i = t.end; prev = '`'; continue; }
    if (c === '/' && regexOK(i)) { let k = i + 1, cls = false; while (k < js.length && js[k] !== '\n') { if (js[k] === '\\') { k += 2; continue; } if (js[k] === '[') cls = true; else if (js[k] === ']') cls = false; else if (js[k] === '/' && !cls) break; k++; }
      let e = k + 1; while (/[a-z]/i.test(js[e] || '')) e++; toks.push({ kind: 're', start: i, end: e, raw: js.slice(i, e) }); i = e; prev = '/'; continue; }
    if (stop) { if (c === '{') depth++; else if (c === '}') { if (!depth) return { toks, end: i }; depth--; } }
    if (!/\s/.test(c)) prev = c; i++;
  }
  return { toks, end: i };
}
function scanTpl(js, i) {
  let k = i + 1; const exprs = [];
  while (k < js.length) { if (js[k] === '\\') { k += 2; continue; } if (js[k] === '`') break;
    if (js[k] === '$' && js[k + 1] === '{') { const r = scanCode(js, k + 2, true); exprs.push({ start: k, end: r.end + 1, toks: r.toks }); k = r.end + 1; continue; }
    k++; }
  return { kind: 'tpl', start: i, end: k + 1, raw: js.slice(i + 1, k), exprs };
}
export function scan(js) { return scanCode(js, 0, false).toks; }

/* كل النصوص (والمتداخلة في عناصر القوالب) مسطّحةً بترتيبها، ومع كلٍّ عمقه */
export function flat(toks, out = [], depth = 0) { for (const t of toks) { out.push({ ...t, depth }); if (t.kind === 'tpl') for (const e of t.exprs) flat(e.toks, out, depth + 1); } return out; }
/* نصّ القالب بلا عناصره (هل فيه عربيٌّ خارج ${ }؟) */
export function tplText(js, t) { let s = '', k = t.start + 1; for (const e of t.exprs) { s += js.slice(k, e.start); k = e.end; } return s + js.slice(k, t.end - 1); }
/* هل في النصّ الحرفي عربيٌّ يخصّه هو (لا ما في عناصره فقط)؟ */
export const ownArabic = (js, t) => t.kind === 'str' ? AR.test(t.raw) : t.kind === 'tpl' ? AR.test(tplText(js, t)) : AR.test(t.raw);

/* تهريب علامة التنصيص غير المهرّبة في قيمة الترجمة (Let's داخل '…') */
const escQ = (v, q) => { let o = ''; for (let i = 0; i < v.length; i++) { const c = v[i]; if (c === '\\') { o += c + (v[i + 1] ?? ''); i++; continue; } o += c === q ? '\\' + c : c; } return o; };

/* يستبدل: lookup(raw, tok) يعيد الترجمة (نصّاً بصيغة المصدر) أو null. يعيد الكود الجديد. والقالب: كل ${عنصر} أصلي في الترجمة يصير عنصره بعد الاستبدال */
export function transform(js, lookup) {
  const rec = (src, base, toks) => { let out = '', k = 0;
    for (const t of toks) { const s = t.start - base, e = t.end - base; out += src.slice(k, s); k = e;
      if (t.kind === 'str') { const v = AR.test(t.raw) ? lookup(t.raw, t) : null; out += v == null ? src.slice(s, e) : t.q + escQ(v, t.q) + t.q; continue; }
      if (t.kind === 're') { out += src.slice(s, e); continue; }
      /* القالب: عناصره أولاً */
      const ex = t.exprs.map(x => ({ orig: src.slice(x.start - base, x.end - base), now: '${' + rec(src.slice(x.start - base + 2, x.end - base - 1), x.start + 2, x.toks) + '}' }));
      const own = AR.test(tplText(src.slice(0), { ...t, start: s, end: e, exprs: t.exprs.map(x => ({ start: x.start - base, end: x.end - base })) }));
      let v = own ? lookup(t.raw, t) : null;
      if (v == null) { let body = '', kk = s + 1; for (let j = 0; j < t.exprs.length; j++) { body += src.slice(kk, t.exprs[j].start - base) + ex[j].now; kk = t.exprs[j].end - base; } out += '`' + body + src.slice(kk, e - 1) + '`'; continue; }
      for (const x of ex) { if (v.includes('\u0000' + ex.findIndex(y => y.orig === x.orig) + '\u0000')) continue;   /* العنصر المكرّر بنصّه نفسه يُستبدل مرةً بكل مواضعه */
        if (!v.includes(x.orig)) throw new Error('ترجمة القالب أسقطت عنصراً ' + x.orig + ' من: ' + t.raw.slice(0, 80)); v = v.split(x.orig).join('\u0000' + ex.indexOf(x) + '\u0000'); }
      v = escQ(v, '`').replace(/\u0000(\d+)\u0000/g, (m, j) => ex[+j].now); out += '`' + v + '`'; }
    return out + src.slice(k); };
  return rec(js, 0, scan(js));
}
/* عناصر ${…} في نصّ قالب (لمطابقتها بين المفتاح والترجمة) */
export function tplExprs(raw) { const t = scanTpl('`' + raw + '`', 0); return t.exprs.map(x => ('`' + raw + '`').slice(x.start, x.end)); }
