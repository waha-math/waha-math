/* =====================================================================
   النسخة الإنجليزية «Math Oasis»: عرض المصطلح (يُحقن في بناء --lang en وحده)
   المصطلح يصل من البناء نصّاً عاديّاً تحدّه علامات العزل الخفيّة (build/en/catalog.mjs، expandTerms):
     U+2068 surface (U+2067 عربي U+2069 · 中文 pinyin) U+2069
   فيُقرأ صحيحاً في كل موضع (زرّ، تسمية، aria-label)، وهنا يُزيَّن: العربي في span بـ dir="rtl" وخطّ القراءة العربي، والصيني بخطّ صيني،
   والـpinyin بالخط اللاتيني. ولا يتغيّر textContent (العلامات تبقى في النصّ)، فما يقرأ النصّ من الشيفرة يقرؤه كما كان.
   TERM_REPEAT: 'every' بيانٌ في كل مرة، و'first' في أول مرة للمصطلح في الجملة (يُطبَّق عند البناء، والقيمة هنا للعلم والفحص)
   ===================================================================== */
const TERM_REPEAT = '@@TERM_REPEAT@@';
const TERM_RT = /⁨([^⁨⁩]*?) \(⁧([^⁩]*)⁩ · (\S+) ([^)⁩]*)\)⁩/g;
const hasTerm = s => String(s).includes('⁨');
/* يقسم النصّ أجزاءً: {k:'t', s} نصٌّ إنجليزي، و{k:'term', en, ar, zh, py, raw} */
function termParts(s) { s = String(s); const out = []; let k = 0; TERM_RT.lastIndex = 0;
  for (let m = TERM_RT.exec(s); m; m = TERM_RT.exec(s)) { if (m.index > k) out.push({ k: 't', s: s.slice(k, m.index) }); out.push({ k: 'term', en: m[1], ar: m[2], zh: m[3], py: m[4], raw: m[0] }); k = m.index + m[0].length; }
  if (k < s.length) out.push({ k: 't', s: s.slice(k) }); return out; }
/* كلمات تسميةٍ تُطوى سطرين (labelFit، رقعة 25_ui.js): المسافة داخل المصطلح لا تفصل، فلا ينشقّ المصطلح بين سطرين؛
   وتسميةٌ فيها مصطلحٌ واحد لا تُطوى هنا (null): termSvg يجعلها سطرين (المصطلح، ثم بيانه أصغر تحته) ويصغّر البيان حتى يتّسع */
function enWords(s) { const out = []; let cur = '', d = 0; for (const ch of String(s)) { if (ch === '⁦' || ch === '⁧' || ch === '⁨') d++; else if (ch === '⁩') d = Math.max(0, d - 1);
    if (/\s/.test(ch) && !d) { if (cur) out.push(cur); cur = ''; } else cur += ch; } if (cur) out.push(cur); return out; }
function enLabelWords(s) { s = String(s); const P = termParts(s); if (P.filter(x => x.k === 'term').length === 1 && P.length <= 3) return null; return enWords(s); }
/* نصفان بالكلمات (لا يشقّ مصطلحاً): بطاقة البرهان بجانب الشكل (رقعة 49_m4_c_proof.js) كانت تجعل كل كلمةٍ من شطرها الثاني سطراً */
function enHalves(s) { const w = enWords(s); if (w.length < 2) return w; const h = Math.ceil(w.length / 2); return [w.slice(0, h).join(' '), w.slice(h).join(' ')]; }
/* المصطلحات بسطوحها وحدها (البيان في الفقاعة والصوت): لنصٍّ في الرسم لا يتّسع له حيّزه إلا بخطٍّ لا يُقرأ */
const enShort = s => termParts(s).map(x => x.k === 't' ? x.s : x.en).join('');
function enShorten(t) { const s = t.dataset.termFull || t.textContent; if (!hasTerm(s)) return false; t.dataset.termFull = s; t.textContent = enShort(s); t.dataset.termShort = 1; t.dataset.termdone = 1; return true; }
/* الشكل المقروء بلا علامات (للنطق والقياس) */
const termPlain = s => String(s).replace(/[⁦-⁩]/g, '');
/* يبني عقدة المصطلح في HTML؛ word(span, seg): يجعل كلماته .w إن طُلب (فقاعة الكلام) */
function termNode(p, word) {
  const t = document.createElement('span'); t.className = 'term'; t.setAttribute('data-term', p.en);
  const add = (parent, txt, cls, attrs, seg) => { const s = document.createElement('span'); if (cls) s.className = cls; for (const a in attrs || {}) s.setAttribute(a, attrs[a]);
    if (word) word(s, txt, seg); else s.textContent = txt; parent.appendChild(s); return s; };
  t.appendChild(document.createTextNode('⁨')); add(t, p.en, 't-en', null, 'en');
  t.appendChild(document.createTextNode(' (')); const ar = document.createElement('span'); ar.className = 't-ar'; ar.setAttribute('dir', 'rtl'); ar.setAttribute('lang', 'ar');
  ar.appendChild(document.createTextNode('⁧')); add(ar, p.ar, 't-arw', null, 'ar'); ar.appendChild(document.createTextNode('⁩')); t.appendChild(ar);
  t.appendChild(document.createTextNode(' · ')); add(t, p.zh, 't-zh', { lang: 'zh-CN' }, 'zh'); t.appendChild(document.createTextNode(' ')); add(t, p.py, 't-py', { lang: 'zh-Latn-pinyin' }, 'py');
  t.appendChild(document.createTextNode(')⁩')); return t; }
/* ---------- التزيين في الصفحة كلها: نصٌّ فيه مصطلح يُلفّ (HTML)، أو يُضغط سطرين إن لم يتّسع (SVG) ---------- */
const TERM_SKIP = 'script,style,textarea,input,.term,[data-termdone],#say';
function termDecorateText(n) { if (!n || n.nodeType !== 3 || !hasTerm(n.data)) return; const p = n.parentElement; if (!p || p.closest(TERM_SKIP)) return;
  if (p instanceof SVGElement) { const t = p.closest('text'); if (t) termSvg(t); return; }
  const parts = termParts(n.data); if (!parts.some(x => x.k === 'term')) return; const f = document.createDocumentFragment();
  for (const x of parts) f.appendChild(x.k === 't' ? document.createTextNode(x.s) : termNode(x)); p.replaceChild(f, n); }
/* التسمية في الرسم: سطرٌ واحد إن اتّسع لها المسرح، وإلا سطران (المصطلح، ثم بيانه أصغر تحته)؛ ولا يُقصّ شيء: البيان يصغر حتى يتّسع */
function termSvg(t) { if (!t || t.dataset.termdone || !hasTerm(t.textContent)) return; const svg = t.ownerSVGElement; if (!svg) return;
  /* الاتجاه: نصوص الرسم rtl لتبقى في مواضعها المحسوبة للعربية (en.css)، وأسطر المصطلح قطعٌ (tspan بـ x) تأخذ كلٌّ منها اتجاه النصّ، والجملة
     التي أوّلها عددٌ أو رمز (لا حرف قويّ قبل المصطلح) تأخذه كذلك: فبالـ rtl ينعكس الترتيب («circles paper»، «(圆 yuán · دوائر)»، «diagonal: ? the orange»).
     فالنصّ ltr، وطرف الإرساء يُبدَّل (start ↔ end) فيبقى في موضعه */
  if (getComputedStyle(t).direction === 'rtl') { const a = t.getAttribute('text-anchor') || getComputedStyle(t).textAnchor; if (a === 'start' || a === 'end') t.setAttribute('text-anchor', a === 'start' ? 'end' : 'start');
    t.setAttribute('direction', 'ltr'); t.setAttribute('unicode-bidi', 'embed'); }
  /* تسميةٌ طواها التطبيق أسطراً (tspan، labelFit) تبقى كما طُويت (الاتجاه وحده): نصّها المجموع بلا المسافة بين السطرين فلا يُعاد بناؤه */
  if ([...t.children].some(c => c.tagName === 'tspan')) { t.dataset.termdone = 1; return; }
  const parts = termParts(t.textContent), nt = parts.filter(x => x.k === 'term').length; if (!nt) { t.dataset.termdone = 1; return; }   /* نصٌّ فيه علامة عزلٍ بلا مصطلحٍ تامّ: كما هو */
  t.dataset.termdone = 1;
  if (nt !== 1 || parts.length > 3) return termSvgMany(t, parts);   /* جملةٌ فيها أكثر من مصطلح */
  const x = t.getAttribute('x') || '0', fs = parseFloat(t.getAttribute('font-size') || getComputedStyle(t).fontSize) || 16;
  /* موضع التسمية في إطار المسرح (viewBox): [يسار، يمين، أعلى، أسفل] بوحدات المسرح */
  const box = () => { try { const b = t.getBBox(), m = t.getCTM(), s = svg.getCTM(); if (!m || !s) return null; const k = m.a / (s.a || 1), dx = (m.e - s.e) / (s.a || 1), dy = (m.f - s.f) / (s.d || 1), kd = m.d / (s.d || 1);
      return { L: b.x * k + dx, R: (b.x + b.width) * k + dx, T: b.y * kd + dy, B: (b.y + b.height) * kd + dy, k: kd }; } catch (e) { return null; } };
  const vb = () => svg.viewBox && svg.viewBox.baseVal && svg.viewBox.baseVal.width ? svg.viewBox.baseVal : null;
  const maxW = +t.dataset.maxw || 0;   /* العرض المتاح للتسمية (labelFit): لا تعلو على جاراتها */
  const fits = () => { const b = box(), v = vb(); if (!b || !v) return true; if (maxW && b.R - b.L > maxW * (b.k || 1) + .5) return false; return b.L >= v.x - .5 && b.R <= v.x + v.width + .5 && b.T >= v.y - .5 && b.B <= v.y + v.height + .5; };
  const style = () => { t.querySelectorAll('tspan.t-arw').forEach(s => s.setAttribute('font-family', '"Waha Naskh"')); t.querySelectorAll('tspan.t-zh').forEach(s => s.setAttribute('font-family', '"Waha SC"')); };
  const txt = t.textContent, p = parts.find(q => q.k === 'term'), pre = parts[0].k === 't' ? parts[0].s : '', post = parts[parts.length - 1].k === 't' ? parts[parts.length - 1].s : '';
  const mk = (parent, s, cls, at) => { const sp = el('tspan', at || {}, parent); if (cls) sp.setAttribute('class', cls); sp.textContent = s; return sp; };
  /* سطرٌ واحد بأجزائه الملوّنة بخطوطها */
  t.textContent = ''; mk(t, pre + '⁨' + p.en + ' ('); mk(t, '⁧' + p.ar + '⁩', 't-arw'); mk(t, ' · '); mk(t, p.zh, 't-zh'); mk(t, ' ' + p.py + ')⁩' + post); style();
  if (fits()) return;
  /* أسطر: المصطلح (بما قبله وما بعده)، ثم بيانه بخطٍّ أصغر: (عربي · 中文 pinyin) سطراً، أو «(عربي ·» ثم «中文 pinyin)» سطرين حين لا يتّسع سطرٌ؛
     والبيان لا يصغر عن نصف حجم التسمية (يُقرأ)، وما بقي أعرض يُزاح إلى داخل المسرح. كل سطرٍ tspan بـ x، وأجزاؤه tspan في داخله */
  const MIN = .5;
  const lay = (three, g) => { t.textContent = ''; const L1 = mk(t, '', null, { x, dy: -fs * (three ? .55 : .3) }); L1.textContent = pre + '⁨' + p.en + post;
    let L = mk(t, '', null, { x, dy: fs * 1.05 }); L.textContent = '';
    mk(L, ' (', null, { 'font-size': g }); mk(L, '⁧' + p.ar + '⁩', 't-arw', { 'font-size': g }); mk(L, ' · ', null, { 'font-size': g });
    if (three) L = mk(t, '', null, { x, dy: g * 1.15 });
    mk(L, p.zh, 't-zh', { 'font-size': g }); mk(L, ' ' + p.py + ')⁩', null, { 'font-size': g }); style();
    /* لا تخرج الأسطر من أسفل المسرح ولا أعلاه: تُرفع أو تُنزل معاً */
    const bb = box(), v = vb(); if (bb && v) { let d = 0; if (bb.B > v.y + v.height) d = -(bb.B - (v.y + v.height) + 1); else if (bb.T < v.y) d = v.y - bb.T + 1; if (d) L1.setAttribute('dy', +L1.getAttribute('dy') + d / (bb.k || 1)); } };
  /* وتسميةٌ قرب حافّة المسرح (البيان أعرض من المصطلح وموسَّط عليه) تُزاح إلى الداخل بقدر ما تخرج */
  const nudge = () => { const b = box(), v = vb(); if (!b || !v) return; let d = 0; if (b.R > v.x + v.width) d = v.x + v.width - b.R - 1; if (b.L + d < v.x) d = v.x - b.L + 1; if (!d) return;
    const k = (b.R - b.L) / (t.getBBox().width || 1) || 1; t.querySelectorAll(':scope > tspan[x]').forEach(s => s.setAttribute('x', +s.getAttribute('x') + d / k)); };
  /* والسطر الأول (المصطلح بما قبله وما بعده) أعرض من المتاح: يصغر كما يصغر labelFit الكلمةَ الواحدة */
  const fitL1 = () => { if (!maxW) return; const l1 = t.querySelector('tspan'); try { const w = l1.getComputedTextLength(); if (w > maxW) l1.setAttribute('font-size', fs * maxW / w); } catch (e) {} };
  let ok = false;
  for (const three of [false, true]) { for (let g = three ? .62 : .72; g >= MIN - 1e-9 && !ok; g -= .06) { lay(three, fs * g); fitL1(); nudge(); ok = fits(); } if (ok) break; }
  if (!ok) { lay(true, fs * MIN); fitL1(); nudge(); }
  /*T*/if (TESTHOOK && !fits()) testBug('مصطلحٌ في الرسم لا يتّسع له المسرح: ' + termPlain(txt));/*/T*/ }
/* جملةٌ في الرسم فيها أكثر من مصطلح: سطرٌ كما هي إن اتّسع لها المسرح (والعرض المتاح من labelFit)؛ وإلا فالمصطلحات بسطوحها وحدها
   (البيان في الفقاعة والصوت)، ثم يصغر الخطّ إن بقيت أعرض: لا يُقصّ شيء */
function termSvgMany(t, parts) { const svg = t.ownerSVGElement, vb = svg && svg.viewBox && svg.viewBox.baseVal, maxW = +t.dataset.maxw || 0;
  const width = () => { try { const b = t.getBBox(), m = t.getCTM(), s = svg.getCTM(); const k = m && s ? m.a / (s.a || 1) : 1, dx = m && s ? (m.e - s.e) / (s.a || 1) : 0; return { L: b.x * k + dx, R: (b.x + b.width) * k + dx, w: b.width * k, k }; } catch (e) { return null; } };
  const fits = () => { const b = width(); if (!b || !vb || !vb.width) return true; return b.L >= vb.x - .5 && b.R <= vb.x + vb.width + .5 && (!maxW || b.w <= maxW * b.k + .5); };
  if (fits()) return;
  t.dataset.termFull = t.textContent; t.textContent = parts.map(x => x.k === 't' ? x.s : x.en).join(''); t.dataset.termShort = 1;
  if (fits()) return;
  const b = width(), fs = parseFloat(t.getAttribute('font-size') || getComputedStyle(t).fontSize) || 16; if (!b || !vb) return;
  const room = Math.min(vb.width - 4, maxW ? maxW * b.k : Infinity); if (b.w > room) t.setAttribute('font-size', fs * room / b.w);
  const b2 = width(); if (b2) { let d = 0; if (b2.R > vb.x + vb.width) d = vb.x + vb.width - b2.R - 1; if (b2.L + d < vb.x) d = vb.x - b2.L + 1; if (d) t.setAttribute('x', +(t.getAttribute('x') || 0) + d / (b2.k || 1)); } }
function termScan(root) { if (!root) return; if (root.nodeType === 3) return termDecorateText(root); if (root.nodeType !== 1) return;
  if (root instanceof SVGElement) { (root.tagName === 'text' ? [root] : [...root.querySelectorAll('text')]).forEach(t => { if (hasTerm(t.textContent) && !t.querySelector('.t-arw')) { delete t.dataset.termdone; termSvg(t); } }); return; }
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), L = []; while (w.nextNode()) if (hasTerm(w.currentNode.data)) L.push(w.currentNode); L.forEach(termDecorateText); }
/* المراقب: نصٌّ جديد في الصفحة فيه مصطلح يُزيَّن؛ وتسميةٌ في الرسم كُتب نصّها من جديد (بلا أجزائها المزيّنة) تُعاد */
function termMut(n) { const pe = n.nodeType === 3 ? n.parentElement : n; const t = pe && pe.closest && pe.closest('svg text');
  if (t) { if (!t.querySelector('.t-arw') && hasTerm(t.textContent)) { delete t.dataset.termdone; termSvg(t); } return; }
  if (n.nodeType === 3) termDecorateText(n); else termScan(n); }
{ const on = () => { new MutationObserver(ms => { for (const m of ms) { if (m.type === 'characterData') termMut(m.target); else m.addedNodes.forEach(termMut); } })
    .observe(document.body, { childList: true, subtree: true, characterData: true }); termScan(document.body); };
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', on); else on(); }
