// قلب الأنماط من اليمين إلى اليسار للنسخة الإنجليزية (dir="ltr"): يمرّ على كل تصريح في styles.css ويبدّل
//   left ↔ right في أسماء الخصائص (left، margin-right، border-top-left-radius…) وفي قيم text-align وfloat وclear وتدرّجات «to left/right»،
//   والقيم الأربع في margin وpadding وinset (الثانية ↔ الرابعة) وborder-radius (1↔2، 3↔4)، وdirection: rtl ← ltr.
//   والقاعدة التي بُدّل فيها left/right وفيها translateX تُعكس إزاحتها (التوسيط: right: 50% مع translateX(50%) ← left: 50% مع translateX(-50%)).
// وما لا يُقلب آلياً (رسوم SVG بإحداثياتها، والأسهم في النصوص) له قواعده في src/en/en.css وsrc/en/*.js.
const SW = s => s.replace(/\b(left|right)\b/g, m => m === 'left' ? 'right' : 'left');
function four(v, radius) { const parts = v.trim().split(/\s+(?![^(]*\))/); if (v.includes('/')) return v;   /* border-radius بنصفي قطر لا يُمسّ */
  if (parts.length !== 4) { if (radius && parts.length === 3) return [parts[1], parts[0], parts[1], parts[2]].join(' '); return v; }
  return radius ? [parts[1], parts[0], parts[3], parts[2]].join(' ') : [parts[0], parts[3], parts[2], parts[1]].join(' '); }
function decl(prop, val, flags) {
  const p = prop.trim(), imp = /!important\s*$/.test(val);
  let v = val;
  if (/(^|-)(left|right)(-|$)/.test(p)) { flags.lr = true; return [SW(p), v]; }
  if (/^(text-align|float|clear|justify-self|justify-items|justify-content)$/.test(p)) return [p, SW(v)];
  if (/^(margin|padding|inset|border-width|border-color|border-style)$/.test(p)) return [p, four(v.replace(/!important\s*$/, ''), false) + (imp ? ' !important' : '')];
  if (p === 'border-radius') return [p, four(v.replace(/!important\s*$/, ''), true) + (imp ? ' !important' : '')];
  if (p === 'direction' && /\brtl\b/.test(v)) return [p, v.replace(/\brtl\b/, 'ltr')];
  if (/gradient/.test(v)) v = v.replace(/to (left|right)\b/g, (m, d) => 'to ' + (d === 'left' ? 'right' : 'left'));
  return [p, v];
}
/* يقلب نصّ CSS كاملاً، ويعيد {css, n} (عدد التصريحات التي تغيّرت) */
export function flipCss(css) {
  let n = 0;
  const out = css.replace(/\{([^{}]*)\}/g, (m, body) => {
    if (!/:/.test(body)) return m; const flags = { lr: false };
    /* التصريحات بفواصلها، والتعليقات كما هي */
    let nb = body.replace(/(^|;|\{|\*\/)(\s*)([-a-zA-Z]+)(\s*:\s*)([^;{}]*?)(?=;|$|\s*\/\*)/g, (mm, pre, sp, prop, colon, val) => {
      if (/^\s*$/.test(val)) return mm; const [p2, v2] = decl(prop, val, flags); if (p2 !== prop || v2 !== val) n++; return pre + sp + p2 + colon + v2; });
    if (flags.lr) nb = nb.replace(/translateX\(\s*(-?)([\d.]+%?(?:px)?)\s*\)/g, (mm, sg, x) => { n++; return `translateX(${sg ? '' : '-'}${x})`; });
    return '{' + nb + '}';
  });
  return { css: out, n };
}
