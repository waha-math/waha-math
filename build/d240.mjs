// D240 «صلاحية التقييم» في فحص المحتوى: ما يُقيَّم (الإتقان والمراجعة المحجوزة والبند المشتبك واختبار الوحدة) لا يكون شيئاً
// رآه الطفل أو حلّه في الدرس نفسه (أو في درس البند المشتبك أو بند الاختبار).
// يُقارَن «موضوع» البند (ما يحكم عليه الطفل) بثلاث طرق:
//  1) بالاسم: مولّد التقييم لا يظهر في أي موضع من الدرس (مثال محلول، واكتشاف، وإشعال، وتمرين ولعبة، وفوضى، وتذكّر وعلاج، وتوأم).
//  2) بالهيئة في المهمة نفسها: نوع الشكل أو المجسّم، والوضع، والشيء، والدوران، والنسبة؛ فمربع مائل عُدّت رؤوسه في «صحّح لفوضى»
//     لا يُعاد مربعاً مائلاً تُعدّ رؤوسه في الإتقان. والمهام: تصنيف، وعدّ، ووجوه، ودفع.
//  3) بالنصّ: بند تقييم يطابق بنداً عُرض (بعد حذف مفاتيح الصياغة كالسؤال والتعليل).
// والحقيبة ومشهد المواد خارج ذلك: صور أشياء البيت الحقيقية التي يمسكها الطفل، فرؤيتها في التقييم انتقال من الشيء إلى صورته.
// ومولّدات العدّ الصغيرة (…S) مستثناة لأنها وحدات عدّ لا أشكال تُحكم. واستثناء بند بعينه يُكتب في البند نفسه: x240 = السبب، فيظهر تنبيهاً.
// وفوق ذلك (D240 «لكل مفهوم بند تعرّف وبند إنتاج أو تعليل»): لكل مفهوم يتقنه التطبيق بند إنتاج أو تعليل واحد على الأقل، ولكل مفهوم
// «تأسيس» في الدرس فحص إتقان (إلا «المدخل»)، ولكل درس اختيار حقيقي للطفل (D239).

import { loadPolys, canonMap, measureProblems, flatVertices } from './shapes.mjs';
const POLYS0 = loadPolys(new URL('../src/js/49_m2_poly.js', import.meta.url)), CANON = canonMap(POLYS0);
const C = k => CANON[k] || k;   /* الشكل المشابه بعد الدوران والقلب والتكبير مسألة واحدة (build/shapes.mjs) */

/* الشكل الذي تدور عليه مسألة من U4 أو U5 (مفتاحه بعد التشابه): ما رآه الطفل أو حلّه في الدرس بأي مهمة لا يكون صورة تعليل في تقييمه */
/* الشكل على الشبكة (المحيط والمساحة في U7) بعد القلب والدوران، والمستطيل بضلعيه بلا ترتيب: الشكل المقلوب مسألة واحدة (D278 (1)؛ المراجع A لبوابة U6/U7، 3) */
export const gridKey = rows => { let g = rows.map(r => [...r]); const W = Math.max(...g.map(r => r.length)); g = g.map(r => [...r, ...Array(W - r.length).fill('.')]); const outs = [];
  const rot = m => m[0].map((_, x) => m.map(r => r[x]).reverse()), flip = m => m.map(r => [...r].reverse());
  for (let i = 0; i < 4; i++) { outs.push(g.map(r => r.join('')).join('/'), flip(g).map(r => r.join('')).join('/')); g = rot(g); } return outs.sort()[0]; };
const rectKey = (w, h) => `R${Math.min(w, h)}x${Math.max(w, h)}`;
const PIC1 = /^(plyis|plycnt|plyfix|qname|diagd|diagn|fam|pname|reg|concv|axn|trleg|parts|axis|pic|pg|ac|ae|ca|cp|hg|rp|ra)\|([^|]+)/, PIC2 = /^(tri|qopp|qchk)\|[^|]+\|([^|]+)/;
export const picOf = f => { const m = PIC1.exec(f) || PIC2.exec(f); return m ? m[2] : null; };

const PROD = new Set(['coordPlace', 'coordDraw', 'kiteTune', 'twoReasons', 'xfDraw', 'soEdgeHunt', 'voFill', 'enDraw', 'scDraw', 'arTurn',   /* م3: يعيّن النقطة، ويصل الرؤوس، ويضبط الطائرة، ويختار سببين (D244) */
  'convMachine', 'lenOrder', 'fenceBuild', 'trackDesign', 'rectDraw', 'maxArea', 'fracColor', 'cellColor', 'linePlace', 'fracOrder', 'setColor',
  'squareSlide', 'sasBuild', 'paraComplete', 'compassDraw', 'sssBuild', 'consOrder', 'hexStep',   /* S2-U9: يرسم بمثلّث الرسم وبالمنقلة، ويكمل، ويضبط الفرجار، ويرتّب خطوات الإنشاء */   /* S2-U8: يلوّن ويضع ويرتّب */   /* S2-U7: يرسم المستطيل، ويبحث عن أكبر أرض */   /* S2-U6: يضبط آلة التحويل، ويرتّب، ويبني السور، ويصمّم المضمار */
  'axisHunt', 'ptImage', 'axisFind', 'designSym',   /* S2-U5: يجد المحاور بالطيّ، ويرسم الصورة، ويجد المحور، ويصمّم بمحاور */
  'rulerAlign', 'drawLen', 'gridPoint', 'midMark', 'rayDraw', 'paraDraw', 'perpTurn', 'angleMatch', 'angleDraw', 'polyFix', 'diagDraw', 'polyDraw',   /* S2-U4: يغلق الشكل ويقوّم ضلعه، ويرسم القطر، ويرسم المضلع على الشبكة */   /* S2-U3: يفتح الباب بانفتاح الزاوية، ويرسم الزاوية بالمنقلة */   /* S2-U2: يرسم الموازي ويدير المعامد */   /* S2-U0: يحرّك المسطرة حتى الصفر، ويرسم بطول معلوم */
  'reason', 'connect', 'completeRect', 'vertices', 'count', 'produce', 'fill', 'trace', 'buildTower', 'splitMake', 'buildTo', 'faceTap',
  'split', 'join', 'remove', 'eqPair', 'unknownStart', 'fact', 'story',
  'place', 'lineTap', 'lrTap', 'robot', 'mapPut', 'roadHop',   /* S1-U3: يضع الطفل الشيء، ويلمس العربة، ويلمس اليد، ويبرمج الروبوت، ويضع قطعة الخريطة، ويقفز */
  'orderBy', 'unitLay', 'barBuild', 'rodBuild', 'teenTrace', 'framePaint', 'makeTen', 'backTen',
  'patNext', 'patFix', 'patUnit', 'patPlay', 'patMake', 'skipHop', 'gridTap', 'gridNext', 'gridSeq',
  'halfCut', 'symLine', 'mirrorSlide', 'gridMirror', 'doubleBuild']);   /* S1-U6 */   /* S1-U5: يضع الطفل العناصر التالية في أماكنها، ويجد ما يكسر النمط */   /* S1-U4: يرتّب، ويضع الوحدات، ويبني اللوحة والعدد، ويكتبه، ويلوّن الصديقين، وينقل القطع ويبعدها؛ والميزان بتجربته (mode: test) */
const isProd = it => PROD.has(it.t) || (it.t === 'balance' && it.mode === 'test');
const TASK = { sort: 'cls', pick: 'cls', pickAll: 'cls', paint: 'cls', yesno: 'cls', reason: 'cls', count: 'cnt', vertices: 'cnt', faceTap: 'face', property: 'push' };
const FMT = new Set(['how', 'q', 'line', 'prompt', 'why', 'err', 'errs', 'names', 'tag', 'x240', 'c', 'twin']);   // مفاتيح الصياغة لا الجوهر (والتوأم بند آخر يُفحص وحده)

const num = s => { const m = String(s).match(/^R\((-?[\d.]+),\s*(-?[\d.]+)\)$/); if (m) { const a = +m[1], b = +m[2]; return Math.max(Math.abs(a), Math.abs(b)) < 20 ? 0 : (a + b) / 2; } return s !== '' && s != null && isFinite(+s) ? +s : null; };
function rotClass(base, r) {
  if (r == null) return '0'; if (r === 'var') return 'var';
  if (['circle', 'sphere'].includes(base)) return '0';
  if (['rect', 'oval'].includes(base)) r = ((r % 180) + 180) % 180;   /* المستطيل والبيضاوي يتطابقان بنصف دورة: 180° هي 0° */
  let a = ((r % 360) + 540) % 360 - 180; if (['square', 'cube'].includes(base)) a = ((a % 90) + 135) % 90 - 45;
  const A = Math.abs(a); return A < 20 ? '0' : Math.abs(A - 180) < 20 ? '180' : Math.abs(A - 90) < 20 ? '90' : 'tilt';
}
function aspect(w, h, r) { if (w == null || h == null) return 'even'; let q = w / h; if (r != null && r !== 'var' && Math.abs(Math.abs((((r % 180) + 180) % 180) - 90)) < 20) q = 1 / q; return q > 1.25 ? 'wide' : q < .8 ? 'tall' : 'even'; }
const sigOf = (base, pose, object, rot, w, h) => { if (base === 'oval' && w == null) { w = 1.55; h = 1; }   /* البيضاوي نائم بطبعه، فالدوران يجعله واقفاً */
  const rc = rotClass(base, rot); const asp = aspect(w, h, rot);
  return [base, pose || '', object || '', ['rect', 'oval', 'quad'].includes(base) && rc === '90' ? '0' : rc, asp].join('|'); };

/* هيئة كل مولّد من سطر تعريفه في MK وMK2 (تُقرأ من الكود نفسه، فلا قائمة ثانية تتقادم) */
export function makerSigs(code) {
  const out = {};
  for (const m of code.matchAll(/^const (MK|MK2) = \{\n([\s\S]*?)\n\};/gm)) for (const line of m[2].split('\n')) {
    const k = line.match(/^\s{2}(\w+): \(([^)]*)\) => \(\{(.*)\}\),?/); if (!k) continue; const body = k[3];
    const g = rx => { const x = body.match(rx); return x ? x[1] : null; };
    const base = g(/\b(?:solid|type): '(\w+)'/) || (g(/\bdraw: '(\w+)'/) ? 'sheet-' + g(/\bdraw: '(\w+)'/) : '?');
    let rot = g(/\brot: ((?:[^,(){}]|\([^)]*\))+)/); const argRot = rot && /\?\?/.test(rot) && k[2].trim();
    if (rot) rot = argRot ? 'arg:' + (num(rot.split('??')[1].trim()) ?? 'var') : (num(rot.trim()) ?? 'var');
    const w = num((g(/\bw: (R\([^)]*\)|[\d.]+)/) || '').trim()), h = num((g(/\bh: (R\([^)]*\)|[\d.]+)/) || '').trim());
    const col = g(/\bcolor: '(#[0-9a-fA-F]{6})'/) || (g(/\bcolor: MAT\.(\w+)/) ? 'MAT.' + g(/\bcolor: MAT\.(\w+)/) : null);
    out[k[1]] = { base, pose: g(/\bpose: '(\w+)'/), object: g(/\bobject: '(\w+)'/), kind: g(/\bkind: '(\w+)'/), color: col, rot, w, h };
  }
  return out;
}

/* CIEDE2000 بين لونين سداسيين (D253 (3)): ما يُصنَّف لا يقترب لونه من لون سلّته الصحيحة (ΔE ≥ 12)، فلا يُحلّ بمطابقة اللون */
function lab(hex) { const c = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255).map(v => v > .04045 ? ((v + .055) / 1.055) ** 2.4 : v / 12.92);
  const X = (c[0] * .4124 + c[1] * .3576 + c[2] * .1805) / .95047, Y = c[0] * .2126 + c[1] * .7152 + c[2] * .0722, Z = (c[0] * .0193 + c[1] * .1192 + c[2] * .9505) / 1.08883;
  const f = t => t > 216 / 24389 ? Math.cbrt(t) : (24389 / 27 * t + 16) / 116; return [116 * f(Y) - 16, 500 * (f(X) - f(Y)), 200 * (f(Y) - f(Z))]; }
export function dE2000(h1, h2) { const [L1, a1, b1] = lab(h1), [L2, a2, b2] = lab(h2), r = Math.PI / 180;
  const C1 = Math.hypot(a1, b1), C2 = Math.hypot(a2, b2), Cm = (C1 + C2) / 2, G = .5 * (1 - Math.sqrt(Cm ** 7 / (Cm ** 7 + 25 ** 7)));
  const A1 = a1 * (1 + G), A2 = a2 * (1 + G), c1 = Math.hypot(A1, b1), c2 = Math.hypot(A2, b2); const hh = (b, a) => { const h = Math.atan2(b, a) / r; return h < 0 ? h + 360 : h; };
  const h1_ = hh(b1, A1), h2_ = hh(b2, A2), dL = L2 - L1, dC = c2 - c1; let dh = h2_ - h1_; if (c1 * c2 === 0) dh = 0; else if (dh > 180) dh -= 360; else if (dh < -180) dh += 360;
  const dH = 2 * Math.sqrt(c1 * c2) * Math.sin(dh / 2 * r), Lm = (L1 + L2) / 2, cm = (c1 + c2) / 2; let hm = h1_ + h2_; if (c1 * c2 !== 0) hm = Math.abs(h1_ - h2_) > 180 ? (hm < 360 ? hm + 360 : hm - 360) / 2 : hm / 2;
  const T = 1 - .17 * Math.cos((hm - 30) * r) + .24 * Math.cos(2 * hm * r) + .32 * Math.cos((3 * hm + 6) * r) - .2 * Math.cos((4 * hm - 63) * r);
  const SL = 1 + .015 * (Lm - 50) ** 2 / Math.sqrt(20 + (Lm - 50) ** 2), SC = 1 + .045 * cm, SH = 1 + .015 * cm * T, RT = -2 * Math.sqrt(cm ** 7 / (cm ** 7 + 25 ** 7)) * Math.sin(60 * Math.exp(-(((hm - 275) / 25) ** 2)) * r);
  return Math.sqrt((dL / SL) ** 2 + (dC / SC) ** 2 + (dH / SH) ** 2 + RT * (dC / SC) * (dH / SH)); }

/* مفتاح المسألة من مواصفة بندها (D240): يستعمله d240، و«معي» تعلن به مسائلها مواصفاتِ بنود (mat.facts، الفحص المستقل H1 (6): كان المفتاح نصّاً
   يُقبل ببادئته وحدها، فمرّ «teen|16» ومفتاح d240 «teen|read|16»، وعاد إتقانٌ بعدد «معي» صامتاً) */
const s2 = (a, b) => [a, b].sort((x, y) => x - y).join(','); const s2n = a => [...a].sort((x, y) => x - y).join(',');
const opFact = (op, a, b) => op === '+' ? `add|${s2(a, b)}` : (op === '-' || op === '−') ? `sub|${a}|${b}` : null;
/* خانة جواب «أين هو في الخريطة؟»: خانة الشيء المرسوم في الغرفة (mark.cell)، أو خانة القطعة التي عليه أو تحته (mark.on) */
const mapCell = it => { const m = it.mark || {}; if (m.cell) return m.cell.join(','); const W = it.lay.items.find(i => (i.id || i.k) === (m.on || it.want)) || {}; return `${W.col},${W.row}`; };
/* الخريطة بخانة الجواب وعلاقتها لا بالغرفة كلها (الفحص المستقل C، ن-ث7: بالغرفة كلها لا يُرى جوابٌ يتكرّر في غرفة أخرى، فخانة المراجعة كانت خانة
   الاكتشاف، وخانة الإتقان خانة العلاج): المسألة الخانة التي يلمسها الطفل وكيف يُعرف مكانها (أرض فارغة، أو فوق قطعة أو تحتها، بنوع القطعة)، أياً كانت الغرفة.
   وقطعة «ضع» بنوعها وخانتها (ويُفحص فوق ذلك حفظ الحلقة: انظر «ضع القطعة» في آخر الملف)؛ والطريق بالأشياء التي يمرّ بها بترتيبها، فوصفه الصحيح جملة واحدة في كل غرفة */
const mapKey = it => { const m = it.mark || {}; const on = m.on && it.lay.items.find(i => (i.id || i.k) === m.on); return `${mapCell(it)}|${m.cell ? 'floor' : (m.rel || 'on') + ':' + (on ? on.k : '?')}`; };
/* والمسألة العددية بجوابها وخياراتها: مجموعٌ آخر بالجواب نفسه والخيارات نفسها سؤالٌ حُفظ جوابه (المراجع A لبوابة U6/U7، 3 (ب)) */
export const fact2Of = it => { if (it.t !== 'lenCalc' || !Array.isArray(it.a) || !Array.isArray(it.b)) return null; const cm = v => v[0] * 100 + v[1], r = it.op === '-' ? cm(it.a) - cm(it.b) : cm(it.a) + cm(it.b);
  return `lres|${r}|${(it.ch || []).map(v => v.join('.')).sort().join(',')}`; };
/* المجسّمات والحجوم بلا ترتيب (المراجع A لبوابة S3-U8/U9، 3): الصندوق نفسه بأبعاد مبدّلة مسألةٌ واحدة، والشبكة نفسها مُدارةً أو مقلوبة شبكةٌ واحدة */
const sortD = a => [...a].map(Number).sort((x, y) => x - y).join(',');
/* زوج نسبتين بلا ترتيب، وصورة التعليل بلا حسابها: النسبة بنقاطها، والشكل بضلعيه مرتّبين، والمقياس بخطّه */
export const raqK = (p, q) => 'raq|' + [p.join(','), q.join(',')].sort().join('|');
export const rapicK = P => P.sc && P.n != null ? `scc|up|${P.n}|${P.sc}` : 'rapic|' + (P.ra ? 'ra|' + P.ra.join(',') : P.en ? `en|${P.en.fig}|${sortD([P.en.a, P.en.b])}` : P.sc ? `sc|${P.sc}|${P.n ?? ''}` : JSON.stringify(P));   /* صورة التعليل بالمقياس وعدد سنتيمتراتها هي التحويل نفسه من الورق إلى الواقع (المراجع A لدفعة U10، 3) */
const NET_T = [([x, y]) => [x, y], ([x, y]) => [-y, x], ([x, y]) => [-x, -y], ([x, y]) => [y, -x], ([x, y]) => [-x, y], ([x, y]) => [y, x], ([x, y]) => [x, -y], ([x, y]) => [-y, -x]];
export const netCanon = n => NET_T.map(f => { const p = n.map(f), mx = Math.min(...p.map(q => q[0])), my = Math.min(...p.map(q => q[1])); return JSON.stringify(p.map(([x, y]) => [x - mx, y - my]).sort((a, b) => a[0] - b[0] || a[1] - b[1])); }).sort()[0];
/* تُطوى الشبكة مكعّباً إن دحرجنا المكعّب عليها فلمس كلَّ خانة وجهٌ مختلف */
export const netFolds = n => { const key = c => c.join(','), cells = new Set(n.map(key)), seen = new Map([[key(n[0]), 'B']]), st = [[n[0], { T: 'T', B: 'B', N: 'N', S: 'S', E: 'E', W: 'W' }]];
  const R = { E: s => ({ ...s, B: s.E, E: s.T, T: s.W, W: s.B }), W: s => ({ ...s, B: s.W, W: s.T, T: s.E, E: s.B }), N: s => ({ ...s, B: s.N, N: s.T, T: s.S, S: s.B }), S: s => ({ ...s, B: s.S, S: s.T, T: s.N, N: s.B }) }, D = { E: [1, 0], W: [-1, 0], N: [0, 1], S: [0, -1] };
  while (st.length) { const [c, s] = st.pop(); for (const d in D) { const nc = [c[0] + D[d][0], c[1] + D[d][1]], k = key(nc); if (!cells.has(k) || seen.has(k)) continue; const ns = R[d](s); seen.set(k, ns.B); st.push([nc, ns]); } }
  return n.length === 6 && seen.size === 6 && new Set(seen.values()).size === 6; };
const SO_DIMS = { box: [6, 3, 4], cube: [4, 4, 4] };   /* الصندوق الافتراضي في soSolid */
/* M4-U1/U2 (المراجع A لبوابة M4-U1/U2، 2 و7): الزاويتان بالعلاقة بينهما وقياسيهما، فالمسألة المعكوسة بقيمتين متساويتين هي نفسها؛ وصور التعليل بمعناها لا بنصّ JSON */
const AR_TV = (phi, n) => [2, 3, 6, 7].includes(n) ? phi : 180 - phi;
export const arRel = (g, a) => { const s = [g, a].sort((x, y) => x - y).join(','), top = n => n <= 4;
  if (Math.abs(g - a) === 4) return 'corr'; if (top(g) === top(a)) return ['1,4', '2,3', '5,8', '6,7'].includes(s) ? 'vert' : 'adj';
  return { '3,6': 'altIn', '4,5': 'altIn', '1,8': 'altOut', '2,7': 'altOut', '3,5': 'coint', '4,6': 'coint' }[s] || 'far'; };
const eqK = (pre, rel, a, b) => a === b ? `${pre}|${rel}|${a}` : `${pre}|${rel}|${a}|${b}`;
export const artK = (phi, g, a) => eqK('art|' + phi, arRel(g, a), AR_TV(phi, g), AR_TV(phi, a));
export const arvK = (th, g, a) => { const v = n => n % 2 ? th : 180 - th; return eqK('arv|' + th, (g + 1) % 4 + 1 === a ? 'opp' : 'adj', v(g), v(a)); };
export const arpicK = P => P.tr != null ? `arpic|tr|${P.tr}|${P.tilt || 0}|${[...(P.mark || [])].sort().join(',')}|${P.vals ? 1 : 0}` : P.cross != null ? `arpic|cross|${P.cross}|${[...(P.mark || [])].sort().join(',')}|${P.vals ? 1 : 0}`
  : P.adj ? `arpic|adj|${P.adj.join('|')}` : 'arpic|' + JSON.stringify(P);
export const pfpicK = P => P.fig ? `pfpic|fig|${P.fig}|${P.v || 0}` : P.ineq ? `pfpic|ineq|${[...P.ineq].sort((x, y) => x - y).join(',')}` : P.poly ? `pfpic|poly|${P.poly}|${P.diag ? 1 : 0}`
  : P.trap ? `pfpic|trap|${P.trap}|${P.axis ? 1 : 0}` : 'pfpic|' + JSON.stringify(Object.fromEntries(Object.entries(P).filter(([k]) => k !== 'kind' && k !== 'rm').sort()));   /* بلا kind ولا rm (لا يغيّر الرسم)، فصورة المشهد وصورة البند مفتاحٌ واحد (المراجع A لبوابة M4-U3/U4، 6) */
const c7K = it => { const r = it.r ?? (it.d != null ? it.d / 2 : null), h = it.hm != null ? it.hm * 100 : it.h, R1 = v => Math.round(v * 10) / 10;
  if (it.fig === 'cyl') return `c7cyl|${r}|${it.ask === 'h' ? R1(it.V / (3.14 * r * r)) : h}${it.frac ? '|f' + it.frac : ''}`;
  if (it.fig === 'sph') return `c7sph|${r}`;
  const B = it.B ?? (it.fig === 'pyr' ? it.s * it.s : 3.14 * r * r); return `c7third|${R1(B * h / 3)}`; };
const c8gcd = (a, b) => b ? c8gcd(b, a % b) : a;
const c8rK = (a, b, c, fn, flip) => { const g = c8gcd(c8gcd(a, b), c), o = flip ? a : b, j = flip ? b : a, [p, q] = { sin: [o, c], cos: [j, c], tan: [o, j] }[fn], k = c8gcd(p, q); return `c8r|${[a / g, b / g].sort((x, y) => x - y)}|${c / g}|${p / k}/${q / k}`; };
const c4dK = (a, b) => `c4d|${[Math.abs(b[0] - a[0]), Math.abs(b[1] - a[1])].sort((x, y) => x - y)}`, c4gcd = (x, y) => y ? c4gcd(y, x % y) : Math.abs(x);
const c4sK = (a, b) => { let dx = b[0] - a[0], dy = b[1] - a[1]; if (!dx) return `c4s|none|${Math.abs(dy)}`; if (!dy) return `c4s|0|${Math.abs(dx)}`; if (dx < 0) { dx = -dx; dy = -dy; } const g = c4gcd(Math.abs(dy), dx); return `c4s|${dy / g}/${dx / g}|${dx},${dy}`; };
const ciPerimFam = R => [`cc|perim|r|${R}`, `cc|perim|d|${2 * R}`, `cs|perim|${2 * R}|`, `cc|dia|C|${Math.round(6.28 * R * 100) / 100}`];
export const factOf = it => { const t = it.t;
  if (t === 'split') return `part|${it.n}|${s2(it.k, it.n - it.k)}`;
  if (t === 'eqPair') return `part|${it.n}|${s2(...(it.parts || []))}`;
  if (t === 'compare' || t === 'cmpDigits') return `${t}|${s2(it.a, it.b)}`;
  if (t === 'join') return `add|${s2(it.a, it.b)}`;
  if (t === 'remove') return `sub|${it.a}|${it.b}`;
  if (t === 'fact' || t === 'sentence' || t === 'story') return opFact(it.op, it.a, it.b) || `${t}|${it.op}|${it.a}|${it.b}`;
  if (t === 'buildTo') return `buildTo|${it.target}|${it.start}`;
  if (t === 'unknownStart') return `unknownStart|${it.took}|${it.left}`;
  if (t === 'buildTower') return `buildTower|${it.ref}|${it.want || 'same'}`;
  if (t === 'count' && it.objs && it.n != null) return `count|${it.n}`;   /* عدّ أشياء (لا رؤوس شكل: تلك خاصيته) */
  if (t === 'same') return `same|${it.n}|${it.add || 0}`;
  if (t === 'fill') return `fill|${it.n}`;
  if (t === 'digitMatch' || t === 'digitPick' || t === 'trace' || t === 'produce') return `${t}|${it.n}`;   /* «المس ٠» أو «ضع 7» بالعدد نفسه سؤال واحد */
  /* S1-U3 (الفحص المستقل A للبوابة، الدرس 112: «الاسم ليس الشيء»): المسألة المكانية هيئة الصورة وجوابها، لا الشيء الذي فيها. فالموضع بمهمته
     (اختيار الكلمة where، ووضع الشيء place، وما الذي في الموضع thing) ومرجعه وموضعه، بلا الشيء: «الدمية فوق الطاولة» و«الدب فوق الطاولة» مسألة واحدة؛
     والطابور بعدده وسؤاله ومواضعه بلا ألوانه؛ والترتيب بمهمته (لمس أو اختيار) وعدده الترتيبي بلا طول القطار؛ واليمين واليسار بمهمته وجهته
     ويده المرفوعة والشريط، بلا الشيء؛ والروبوت ببرنامجه، والخريطة بغرفتها وخانة الجواب، والطريق بقفزته (التوقّع والقفز والعدّ: jump) */
  const pk = a => /^beside/.test(a || '') ? 'beside' : a;   /* بجانب يميناً أو يساراً موضع واحد */
  if (t === 'where' || t === 'place') { const p = it.pic || {};
    if (t === 'place') return it.ref === 'queue' ? `pos|place|queue|${it.at}|${(it.members || []).length}` : `pos|place|${it.ref}|${pk(it.at)}`;
    return it.ask === 'thing' ? `pos|thing|${p.ref}|${pk(it.want)}` : `pos|where|${p.ref}|${pk(p.at)}`; }
  if ((t === 'lineTap' || t === 'linePick') && it.row && it.row.kind === 'train') return it.ask === 'kamAyn' ? `kamAyn|${it.k}` : `ord|${t === 'linePick' ? 'pick' : 'tap'}|${it.k}`;
  if (t === 'lineTap' && it.ask === 'ord') return `ordm|tap|${it.k}`;   /* الترتيب في الطابور (الأول… العاشر) */
  if (t === 'lineTap') return `line|${(it.row.members || []).length}|${it.ask}|${[it.ref, it.a, it.b, it.ans].filter(x => x != null).join(',')}`;
  if (t === 'lrTap' || t === 'lrPick') return `lr|${t === 'lrPick' ? 'side' : it.ask || 'hand'}|${it.side}|${it.raise || ''}|${it.ribbon === false ? 0 : 1}`;
  if (t === 'robot' || t === 'robotWatch') return `robot|${it.prog.join('')}|${it.start ? JSON.stringify(it.start) : '{}'}`;
  if (t === 'mapFind') return `map|find|${mapKey(it)}`;
  if (t === 'mapPut') { const W = it.lay.items.find(i => (i.id || i.k) === it.want) || {}; return `map|put|${W.k}|${W.col},${W.row}`; }
  if (t === 'routePick') return `route|${(it.path || []).join('>')}`;
  if (t === 'roadHop') return it.b != null ? `walk|${it.a}|${it.b}` : `jump|${it.a}|${(it.dir || 1) * it.n}`;
  /* S1-U4: المسألة بجوهرها لا بشيئها: الطول بالأطوال وهل تبدأ من خط واحد وهل فيها ملتوٍ، والترتيب بقيمه وجهته، والحجم بقيمه،
     والثقل بالزوج (أيّهما أثقل جوابه أيّهما أخفّ)، والقياس بالوحدة وعددها والشيء (فالقلم نفسه بالمشابك نفسها جوابه محفوظ)، والأشبار بالزوج،
     وسلّة الشبر بالشيء وطوله، واللوحة بسؤالها وأعدادها، والعشرة والآحاد بالمهمة والعدد، والصديق بالعدد، وتكوين العشرة جمعٌ وطرح */
  if (t === 'lenPick') return `len|${it.ask || 'long'}|${s2n(it.lens)}|${(it.shift || []).some(Boolean) ? 's' : 'a'}|${(it.wavy || []).length ? 'w' : ''}`;
  if (t === 'orderBy') return `order|${it.by || 'len'}|${it.dir || 'up'}|${s2n(it.vals)}`;
  if (t === 'sizePick') return `size|${it.ask || 'big'}|${s2n(it.vals)}`;
  if (t === 'balance') return `wt|${[it.a, it.b].sort().join(',')}`;
  /* القياس بمهمته ووحدته وعددها، بلا الشيء (الفحص المستقل A لبوابة S1-U4: أربعة مكعبات تحت الكتاب في الاختبار بعد أربعة تحت الملعقة في اللعبة،
     الطول المرسوم نفسه والجواب نفسه؛ D253 (1): المسألة العددية بأعدادها وإن تغيّر عرضها). والعدّ جوابه عدد، والوضع جوابه نهاية الشيء على الشاشة
     (نوع بند آخر، تمثيل آخر يسمح به D253 (1))، والحكم على قياسين جوابه موضع الخطأ: فلكلٍّ مفتاحه. والشيء نفسه بالوحدة نفسها يفحصه HOBJ أدناه */
  if (t === 'unitCount') return `meas|${it.unit}|${it.n}`;
  if (t === 'unitLay') return `lay|${it.unit}|${it.n}`;
  if (t === 'unitCheck') return `ucheck|${it.bad}|${it.unit}|${it.n}`;
  if (t === 'spanPick') return `span|${s2(it.a, it.b)}`;
  if (t === 'spanSort') return `ssort|${it.obj}|${it.len}`;
  if (t === 'transPick') return `trans|${[it.a, it.b].sort().join(',')}`;   /* التعدّي: الزوج نفسه مسألة واحدة، أطولَ سُئل أم أقصر (الفحص المستقل A لبوابة S1-U4) */
  if (t === 'barRead') return `bar|${it.ask}|${it.counts.join(',')}|${it.cat || [it.a, it.b].filter(Boolean).join('>')}`;
  if (t === 'barBuild') return `barb|${it.counts.join(',')}`;
  /* قراءة العدد من بنائه مسألة واحدة: «كم مكعباً؟» و«المس بطاقته» و«المس بناءه» (الفحص المستقل A لبوابة S1-U4: 18 قُرئ في البند المشتبك ثم في الاختبار) */
  if (t === 'rodCount') return `teen|read|${it.n}`;
  if (t === 'rodBuild') return `teen|build|${it.n}`;
  if (t === 'rodMatch') return `teen|read|${it.n}`;
  if (t === 'teenCmp') return `teencmp|${s2(it.a, it.b)}`;
  if (t === 'teenTrace') return `trace|${it.n}`;
  /* S1-U5 (الفحص المستقل للبوابة (4)): النمط بوحدته وطوله، والابتكار بعناصره (مجموعةً) وطول وحدته، والعدّ بالمجموعات بمقدارها وعددها أياً كان الشيء، والشبكة بعددها */
  if (t === 'patNext') return `patn|${it.unit.join(',')}|${it.n}|${it.slots || 1}`;
  if (t === 'patFix') return `patf|${it.unit.join(',')}|${it.n}|${it.bad}`;
  if (t === 'patUnit' || t === 'patPlay') return `${t}|${it.unit.join(',')}|${it.n}`;
  if (t === 'patMake') return `patm|${[...it.pool].sort().join(',')}|${it.u || 0}`;
  if (t === 'patWhere') return `patw|${it.ask || 'pat'}|${[...it.pics].sort().join(',')}`;
  if (t === 'skipCount') return `skipc|${it.by || 2}|${it.pairs}`;
  if (t === 'skipHop') return `skiph|${it.a}|${it.b}`;
  if (t === 'gridTap') return `gridt|${it.n}`;
  if (t === 'gridNext') return `gridn|${it.n}|${it.dir || 1}`;
  if (t === 'gridHidden') return `gridh|${it.n}`;
  if (t === 'gridSeq') return `grids|${it.a}|${it.b}|${it.step || 1}`;
  /* S1-U6: التماثل بشكله وخطّه، والاختيار بأشكاله، والنصف بشكله وإزاحته */
  if (t === 'foldJudge') return `foldj|${it.sym}|${it.ang ?? 90}|${it.rot || 0}`;
  if (t === 'symPick') return `symp|${it.ask || 'yes'}|${[...it.pics].sort().join(',')}`;
  if (t === 'halfPick') return `halfp|${it.sym}|${it.ask || 'half'}`;
  if (t === 'halfCut') return `halfc|${it.sym}`;
  if (t === 'unfoldPick') return `unf|${it.half}`;
  if (t === 'symLine') return `syml|${it.sym}|${it.rot || 0}`;
  if (t === 'mirrorSlide') return `mirs|${it.sym}`;
  if (t === 'gridMirror') return `mirg|${it.cells.map(c => c.join('.')).sort().join(',')}`;
  if (t === 'doubleOf') return `dbl|${it.n}`;
  if (t === 'doubleBuild') return `dblb|${it.n}`;
  if (t === 'frameNeed') return `friend|${it.n}`;
  if (t === 'frameGlance') return `fglance|${it.n}`;
  if (t === 'makeTen') return (it.ask || 'total') === 'moved' ? `friend|${it.a}` : `add|${s2(it.a, it.b)}`;
  if (t === 'backTen') return `sub|${it.a}|${it.b}`;
  if (t === 'roadPick') return it.ask === 'land' ? `jump|${it.n}|${(it.dir || 1) * it.k}` : it.ask === 'hops' ? `jump|${it.n}|${it.b - it.n}` : `${['next', 'more'].includes(it.ask) ? 'succ' : 'pred'}|${it.n}`;
  /* S2-U0 وS2-U1 (الفحص المستقل لبوابة S2-U0/U1 (9): «بنود مقيَّمة تطابق في جوهرها ما عُرض قبلها» ولا يراها فحص النصّ لأنها في مشهد أو بترتيب آخر أو بشيء آخر):
     القراءة على المسطرة ببدايتها ونهايتها بلا الشيء المقيس، والرسم بطوله، والخيط بطوله، والاختيار بين الرسوم بمجموعتها وسؤالها أياً كان الترتيب،
     والنقطة على الشبكة بموضعها، والقطعة بشكلها وطرفيها، والطرق بموضع المستقيم ونوع جاريه، والمنتصف بطول قطعته أياً كانت بدايتها،
     والنجمة باتجاه شعاعها (ord ترتيب في الصفحة لا في الرسم)، وصورة بند التعليل بما ترسمه */
  if (t === 'rulerRead') return it.a || it.brk ? `rul|${it.a || 0}|${it.b}|${it.brk || 0}` : Array.isArray(it.thing) ? `rulseg|${it.b}` : `rul0|${it.b}`;
  if (t === 'mmIn') return `mmin|${it.n}`;
  if (t === 'rulerMm') return `rmm|${it.ask || 'mm'}|${it.cm}|${it.mm}`;
  if (t === 'drawLen') return `draw|${it.cm}|${it.mm || 0}`;
  if (t === 'stringRead') return `str|${it.len}|${it.span}`;   /* المنحني بطوله وامتداده: الامتداد الآخر رسم آخر */
  if (t === 'toolFixed') return `tool|${it.ask || 'fixed'}|${[...it.pics].sort().join(',')}`;
  if (t === 'figPick') return `fig|${it.ask}|${[...it.pics].sort().join(',')}`;
  if (t === 'gridPoint') return `gp|${it.r}|${it.u}`;
  if (t === 'gridRead') return `gr|${it.ask || 'r'}|${it.r}|${it.u}`;
  if (t === 'segTap') return `seg|${it.fig}|${[...it.want].sort().join('')}`;
  if (t === 'pathShort') return `road|${it.st}|${it.v || 0}`;
  if (t === 'tickMatch') return `tick|${it.fig}|${it.ref}`;
  if (t === 'midMark') return it.a ? `mid|${it.len}|${it.a}` : `mid|${it.len}`;   /* القطعة التي لا تبدأ عند الصفر مسألة أخرى: تُقرأ بدايتها ونهايتها */
  if (t === 'halfLen') return `half|${it.len}`;
  if (t === 'midJudge') return `midj|${it.l}|${it.r}`;
  if (t === 'rayDraw') return `rayd|${it.pts}|${it.want}`;
  if (t === 'rayStar') return `star|${it.ang}|${it.flip ? 1 : 0}`;
  if (t === 'geoName') return `gname|${it.kind}|${it.pts}|${it.from}${it.to}`;
  if (t === 'colJudge') return `colj|${it.ang}|${it.off}`;
  /* S2-U2: المسألة بهيئة رسمها: زاوية الزوج ودورانه، والبُعد واتجاهه وموضعه، والجزيرة بموضعها (الحروف ترتيب لا رسم) */
  if (t === 'crossPick') return `crsp|${it.ang}|${it.rot || 0}`;
  if (t === 'meetJudge') return `meet|${it.kind}|${it.rot || 0}|${it.dv || 0}`;
  if (t === 'paraGap') return `pgap|${it.d}|${it.dir || 'h'}|${it.lo ?? 1}`;
  if (t === 'paraSeg') return `pseg|${it.d}|${(it.ord || [0, 1, 2]).join('')}`;
  if (t === 'paraDraw') return `pdraw|${it.d}|${it.dir || 'h'}|${it.lo ?? 1}`;
  if (t === 'cornerCheck') return `corner|${it.ang ?? 90}|${it.rot || 0}`;
  if (t === 'perpTurn') return `pturn|${it.rot || 0}|${it.ang0 ?? 45}`;
  if (t === 'sideRel') return `side|${it.fig}|${it.rel}|${it.ref}`;
  if (t === 'shortToLine') return `shore|${it.ix || 150}`;
  if (t === 'pairName') return `pair|${it.kind}|${it.rot || 0}|${it.ang || ''}`;
  /* S2-U3: الزاوية بقياسها ودورانها، والاسم برأسه وطرفيه، والمنقلة بقياسها وجهتها، والوردة باتجاهها والتفاتها */
  if (t === 'angleParts') return `angp|${it.ask || 'v'}|${it.deg}|${it.rot || 0}`;
  if (t === 'angleBig') return `angb|${it.ask || 'big'}|${it.degs.join(',')}|${it.lens.join(',')}`;
  if (t === 'angleName') return `angn|${it.nm[1]}|${[it.nm[0], it.nm[2]].sort().join('')}`;
  if (t === 'angleTurn') return `angt|${it.turns}|${it.cw === false ? 0 : 1}|${it.rot ?? 90}`;   /* البدء في موضع آخر رسمٌ آخر */
  if (t === 'angleMatch') return `angm|${it.deg}`;
  if (t === 'angleKind') return `angk|${it.deg}|${it.rot || 0}`;
  if (t === 'angleKindPick') return `angkp|${it.ask}|${[...it.degs].sort((x, y) => x - y).join(',')}`;
  if (t === 'turnDeg') return `tdeg|${it.turns}|${it.a0 || 0}`;
  if (t === 'reflexOf') return `rfx|${it.deg}`;
  if (t === 'protRead') return `prot|${it.deg}|${it.side || 'r'}`;
  if (t === 'protPlace') return `pplace|${it.deg}|${it.rot || 0}`;
  if (t === 'angleDraw') return `angd|${it.deg}`;
  if (t === 'angleEstimate') return `ange|${it.deg}`;
  if (t === 'compassFind') return `cmpf|${it.want}|${(it.hide || []).join('')}`;
  if (t === 'compassTurn') return `cmpt|${it.face}|${it.turns}|${it.cw === false ? 0 : 1}`;
  /* S2-U4: الشكل (مفتاحه في المكتبة) ومهمّته، بلا دورانه: القياسات المكتوبة على الشكل والجواب هي نفسها بعد الدوران (الفحص المستقل لبوابة S2-U4/U5 (2)) */
  if (t === 'streetPair') return `street|${it.lay}`;
  if (t === 'polyIs') return `plyis|${C(it.k)}`;
  if (t === 'polyCount') return `plycnt|${C(it.k)}`;
  if (t === 'polyFix') return `plyfix|${C(it.k)}`;
  if (t === 'triKind') return `tri|${it.by || 'side'}|${C(it.k)}`;
  if (t === 'quadOpp') return `qopp|${it.ask}|${C(it.k)}|${it.i || 0}`;
  if (t === 'quadName') return `qname|${C(it.k)}`;
  if (t === 'quadCheck') return `qchk|${it.ask}|${C(it.k)}`;
  if (t === 'quadRiddle') return `qrd|${it.is}|${[...it.figs].map(C).sort().join(',')}`;
  if (t === 'diagDraw') return `${it.count ? 'diagn' : 'diagd'}|${C(it.k)}`;
  if (t === 'diagCount') return `diagn|${C(it.k)}`;
  if (t === 'famSlot') return `fam|${C(it.k)}`;
  if (t === 'polyName') return `pname|${C(it.k)}`;
  if (t === 'regularQ') return `reg|${C(it.k)}`;
  if (t === 'concaveTap') return it.figs ? `concp|${[...it.figs].map(C).sort().join(',')}` : `concv|${C(it.k)}`;
  if (t === 'partsCount') return `parts|${C(it.k)}|${JSON.stringify(it.cuts)}`;
  if (t === 'polyDraw') return `pdrawn|${it.n}`;
  if (t === 'polyMino') return `mino|${it.n}`;
  /* S2-U5: الشكل ودورانه والخطّ، والشبكة بمحورها ونقاطها */
  if (t === 'axisIs') return `axis|${it.k ? C(it.k) : it.sym}|${it.thru ? it.thru.join('-') : it.ang ?? 90}`;
  if (t === 'axisCount') return `axn|${it.k ? C(it.k) : it.sym}`;
  if (t === 'axisHunt') return `axn|${C(it.k)}`;
  if (t === 'ptImage') return `img|${it.ax}|${JSON.stringify(it.a)}|${JSON.stringify(it.pts)}`;
  if (t === 'axisFind') return `axf|${it.p.join(',')}|${it.p2.join(',')}`;
  if (t === 'imageCheck') return `imgc|${JSON.stringify(it.pts)}|${[...it.wrong].sort().join(',')}`;
  if (t === 'imageError') return `imgerr|${it.ax}|${JSON.stringify(it.pts)}|${it.bad}`;
  if (t === 'trapLegs') return `trleg|${C(it.k)}`;
  if (t === 'axisRiddle') return `axrd|${it.n}|${[...it.figs].map(C).sort().join(',')}`;
  if (t === 'worldPick') return `world|${it.ask || 'yes'}|${[...it.pics].sort().join(',')}`;
  if (t === 'designSym') return `dsg|${it.need}|${(it.start || []).join(';')}`;
  /* S2-U6: الأطوال بقيمها ووحداتها */
  if (t === 'unitPick') return `unit|${it.thing}`;
  if (t === 'tapeRead') return `tape|${it.len}|${it.m ? 'mc' : 'cm'}${it.start ? '|s' + it.start : ''}`;
  if (t === 'lenTool') return `ltool|${it.thing}`;
  if (t === 'convFill') return `conv|${it.v.join('')}|${it.to}`;
  if (t === 'convMachine') return `convm|${it.v.join('')}|${it.to}`;
  if (t === 'mcConv') return `mc|${it.cm}|${it.dir}`;
  if (t === 'lenCompare') return `lcmp|${[it.a.join(''), it.b.join('')].sort().join(',')}`;
  if (t === 'lenOrder') return `lord|${it.vals.map(v => v.join('')).sort().join(',')}`;
  if (t === 'lenCalc') return `lcalc|${it.a.join('.')}|${it.op}|${it.b.join('.')}`;
  if (t === 'lenRound') return `lround|${it.v.join('.')}`;
  if (t === 'lenSense') return `lsense|${[it.a.join('.'), it.b.join('.')].sort().join('+')}`;
  if (t === 'fenceBuild') return `fence|${it.fence}|${[...it.pieces].sort((x, y) => x - y).join(',')}`;
  if (t === 'decRuler') return `decr|${it.b}`;
  if (t === 'decConv') return `decc|${it.v.join('')}|${it.ch[0][1]}`;
  if (t === 'decPointer') return `decp|${it.want}`;
  if (t === 'decRulGame') return `decp|${it.want}`;   /* م3 الحركية (D288 (2)): وخطواتها الأخرى في SCENE_FACTS.motion */
  if (t === 'decFenceGame') return `fence|${it.fence}|${[...it.pieces].sort((x, y) => x - y).join(',')}${it.fixed ? '|' + it.fixed : ''}`;
  if (t === 'fixWhy') return factOf(it.fix);   /* «صحّح ثم علّل»: المسألة مسألة البند */
  if (t === 'decCmp') return `deccmp|${[it.a.join(''), it.b.join('')].sort().join(',')}`;
  if (t === 'decOrder') return `deco|${it.vals.map(v => v.join('')).sort().join(',')}`;
  if (t === 'decCalc') return `decx|${it.a.join('')}|${it.op}|${it.b.join('')}`;
  if (t === 'diagProp') return `dqp|${it.prop}|${it.k}|${it.p || ''}|${it.r || ''}|${it.th || ''}`;
  if (t === 'diagJudge') return `dqj|${it.p}|${it.r}|${it.a || 8}|${it.b || 6}`;
  if (t === 'dqCarpGame') { const c = Math.cos(it.ph * Math.PI / 180), L = s => Math.round(Math.sqrt(it.a * it.a + it.b * it.b + s * 2 * it.a * it.b * c) * 10) / 10; return `dqj|${L(1)}|${L(-1)}|${it.a}|${it.b}`; }   /* م3 الحركية (S3-U2): الإطار بقطريه كما يقيسهما الطفل */
  if (t === 'dqBalGame') return `dqb|${it.p}|${it.r}|${it.th}|${it.s0}`;
  if (t === 'dqPerpGame') return `dqpp|${it.p}|${it.r}|${it.s ?? .5}`;   /* زاوية البداية لا تغيّر المسألة (المراجع A لدفعة S3-U2/U3، 3 (ب)) */
  if (t === 'pumpGame') return `dist|${it.wells[0]}|${it.y ?? 1}`;   /* المسافة من نقطة إلى مستقيم بالمسألة لا بالعرض (المراجع A لدفعة S3-U2/U3، 3): البئر والطريق، والبئر الثاني في SCENE_FACTS.motion */
  if (t === 'craneGame') return `foot|crane|${it.pt}|${it.base}`;   /* المسألة بلا موضع البداية (المراجع B لدفعة S3-U2/U3، 9) */
  if (t === 'slantLandGame') return `par|area|${it.b}|${it.h}`;   /* المساحة بالقاعدة والارتفاع وحدهما: الضلع المائل لا يغيّر المسألة */
  if (t === 'triJudgeGame') return `tar|${it.b}|${it.h}`;   /* والقدم لا تغيّر المسألة */
  if (t === 'farmTrapGame') return `trap|area|${Math.min(it.a, it.b)}|${Math.max(it.a, it.b)}|${it.h}`;   /* S3-U4 الحركية: المساحة بمفتاح «شبه المنحرف»، والقاعدتان في SCENE_FACTS.motion */
  if (t === 'kiteAreaGame') return it.p != null && it.r == null ? `kite|${it.p}|${it.A}` : it.r != null ? `kitep|${it.r}|${it.A}` : `kitesq|${it.A}`;
  if (t === 'planCutGame') return `comp|${it.fig}|${['w', 'hw', 'hr', 'W', 'H', 'a', 'b', 'h', 'k', 'off'].map(k => it[k] ?? '').join('|')}`;
  if (t === 'areaMachineGame') return it.room ? `a2cr|${[...it.room].sort((a, b) => a - b).join('x')}|m` : `a2v|${it.from === 'm2' ? it.v : it.v / 10000}`;
  if (t === 'treasureGame') return `cpl|${it.x}|${it.y}|`;   /* S3-U5 الحركية: التعيين بمفتاح «عيّن النقطة» */
  if (t === 'shipGame') return `crd|${it.x}|${it.y}`;
  if (t === 'travelGame') return `cds|${it.a.join(',')}|${it.b.join(',')}`;
  if (t === 'painterGame') return `cdr|${it.pts.map(p => p.join(',')).sort().join(' ')}`;
  if (t === 'mirMagicGame') return `xfd|${JSON.stringify(it.xf)}|${it.pts.map(p => p.join(',')).join(' ')}`;   /* S3-U6 الحركية: الصورة بمفتاح «ارسم الصورة» */
  if (t === 'trainGame') return `trv|${it.a.join(',')}|${it.b[0] - it.a[0]}|${it.b[1] - it.a[1]}`;
  if (t === 'rotWheelGame') return `xfd|${JSON.stringify({ k: 'rot', c: it.c, q: it.q, ...(it.cw ? { cw: true } : {}) })}|${it.pts.map(p => p.join(',')).join(' ')}`;
  if (t === 'luckWheelGame') return `rs|${it.k}|count`;
  if (t === 'congCourtGame') return `cj|${it.mv}|move|${it.pts.map(p => p.join(',')).join(' ')}`;
  if (t === 'compassAimGame') return it.r ? `cd|r${it.r}` : `half|${it.d}`;   /* S3-U7 الحركية: الفتحة بمفتاح «اضبط الفرجار» */
  if (t === 'stringGame') return it.r ? `cc|perim|r|${it.r}` : `cs|perim|${it.d}|`;
  if (t === 'gardenGame') return `cc|perim|${it.r ? 'r' : 'd'}|${it.r || it.d}`;
  if (t === 'edgeHunterGame') return `seh|${it.what === 'verts' ? 'verts' : 'edges'}|${new Set(it.dims).size === 1 ? 'cube' : 'box'}`;   /* بلا أبعاد: العدد لا يتغيّر بها؛ وبالنوع: مكعبٌ أو علبة (المراجع B لدفعة U8/U9، 13 (أ)) */   /* S3-U8 الحركية: صيد الظاهر لمساً، والخطوة الثانية عدد المخفيّ في SCENE_FACTS.motion (العدد كلّه تمرين الدرس، المراجع A لدفعة U8/U9، 2) */
  if (t === 'mysteryBoxGame') return `sok|${sortD(it.dims)}|f`;   /* تعرض الأوجه لا المجسّم، كـ soKind بأوجهه (المراجع B، 13 (ج)) */
  if (t === 'foldKeyGame') return `snm|${it.solid}`;   /* المرجع: شبكة المجسّم المطلوب (كـsoNetMatch)، والخطوة الثانية في SCENE_FACTS.motion */
  if (t === 'wrapperGame') return `soa|${sortD(it.dims)}`;
  if (t === 'fillBoxGame' || t === 'countBoxGame') return `vol|${sortD([it.w, it.d, it.h])}`;   /* S3-U9 الحركية: الصندوق نفسه حجمٌ واحد */
  if (t === 'smartGiftGame') return `vos|${it.boxes.map(sortD).sort().join(';')}`;
  if (t === 'bandRecipeGame') return raqK([it.a, it.b], [it.c, it.b * it.c / it.a]);   /* S3-U10 الحركية: الوصفة والفرقة نسبتان متكافئتان، وقسم التركيب في SCENE_FACTS.motion */
  if (t === 'lensGame') return `end|${sortD([it.a, it.b])}|${it.k}`;
  if (t === 'cityMapGame') return it.mode === 'place' ? `scc|down|${it.real}|${it.k || 10}` : `scc|up|${(it.segs || [it.n]).reduce((x, y) => x + y, 0)}|${it.k || 10}`;
  if (t === 'areaEngGame') return `atune|${it.fig}|${it.b ?? 2 * it.A / it.h * (it.fig === 'tri' ? 1 : .5)}|${it.A}`;
  if (t === 'famTreeGame') return `fam|${it.shapes.map(x => typeof x === 'string' ? x : x.k).join(',')}`;
  if (t === 'diagHalf') return `dqh|${it.p}`;
  if (t === 'diagBalance') return `dqb|${it.p}|${it.r}|${it.th || 64}|${it.s0 ?? 2}`;
  if (t === 'diagPerp') return `dqpp|${it.p}|${it.r}|${it.s ?? .5}`;
  if (t === 'rhombAngle') return `rha|${it.ask}|${it.ang}`;
  if (t === 'diagMake') return `dqm|${it.k}|${it.p || ''}|${it.r || ''}`;
  if (t === 'quadNames') return `qnm|${it.k}`;
  if (t === 'quadIs') return `qis|${it.k}|${it.as}`;
  if (t === 'footSlide') return it.mode === 'pump' ? `dist|${it.pt}|${it.y ?? 1}` : `foot|${it.mode}|${it.pt}|${it.tri || it.seg || ''}`;
  if (t === 'perpPick') return it.kind === 'dist' ? `dist|${it.pt}|${it.y ?? 1}` : `pp|${it.kind}|${it.pt}|${it.seg}|${it.others}`;
  if (t === 'paraArea') return it.ask === 'perim' ? `par|perim|${it.b}|${it.s}` : `par|area|${it.b}|${it.h}`;
  if (t === 'triArea') return `tar|${it.b}|${it.h}`;
  if (t === 'missingDim') return `mdim|${it.fig}|${it.A}|${it.give}|${it.v}`;
  if (t === 'areaTune') return `atune|${it.fig}|${it.b}|${it.A}`;
  if (t === 'trapArea') return it.ask && it.ask !== 'area' ? `trap|${it.ask}|${it.a}|${it.b}|${it.h}|${it.off ?? ''}` : `trap|area|${Math.min(it.a, it.b)}|${Math.max(it.a, it.b)}|${it.h}`;   /* المساحة بلا الإزاحة ولا ترتيب القاعدتين (المراجعان A وB لدفعة S3-U4/U5، 11 و8) */
  if (t === 'trapParts') return `trapp|${it.a}|${it.b}|${it.h}|${it.off ?? ''}|${it.rot || 0}`;
  if (t === 'diagArea') return `dga|${Math.min(it.p, it.r)}|${Math.max(it.p, it.r)}`;   /* بالقطرين وحدهما: لا الشكل ولا موضع التقاطع ولا ترتيبهما */
  if (t === 'diagFit') return `dgfit|${[...it.ks].sort().join(',')}`;
  if (t === 'kiteTune') return `kite|${it.p}|${it.A}`;
  if (t === 'comp2' || t === 'compCut') return `comp|${it.fig}|${['w', 'hw', 'hr', 'W', 'H', 'a', 'b', 'h', 'k', 'off'].map(k => it[k] ?? '').join('|')}`;
  if (t === 'comp2Perim') return `cperim|${it.w}|${it.hw}|${it.hr}|${it.s}`;
  if (t === 'a2Conv') return it.room ? `a2cr|${[...it.room].sort((a, b) => a - b).join('x')}|${it.u}` : `a2v|${it.from === 'm2' ? it.v : it.v / 10000}`;   /* التحويل بالقيمة بالمتر المربع: الاتجاهان مسألةٌ واحدة */
  if (t === 'a2Cmp') return `a2cmp|${it.a.join('')}|${it.b.join('')}`;
  if (t === 'a2Tiles') return `a2t|${it.room ? it.room.join('x') : it.A}`;
  if (t === 'a2Machine') return `a2v|${it.from === 'm2' ? it.v : it.v / 10000}`;
  if (t === 'coordPlace') return `cpl|${it.x}|${it.y}|${(it.given || []).map(g => g.slice(0, 2).join(',')).join(' ')}`;
  if (t === 'coordRead') return `crd|${it.x}|${it.y}`;
  if (t === 'coordWhere') return `cwh|${it.x}|${it.y}`;
  if (t === 'coordDist') return `cds|${it.a.join(',')}|${it.b.join(',')}`;
  if (t === 'coordAlign') return `cal|${it.a.join(',')}|${it.b.join(',')}`;
  if (t === 'coordDraw') return `cdr|${it.pts.map(p => p.join(',')).sort().join(' ')}`;   /* بالمضلّع لا بنقطة البدء */
  if (t === 'coordShape') return `csh|${it.ask || 'area'}|${it.pts.map(p => p.join(',')).join(' ')}`;
  const cgS = x => [...x].sort((p, q) => p - q).join(',');
  if (t === 'prChain') return `pfc|${it.pf}|${it.v || 0}`;
  if (t === 'prReason') return `pfr|${it.pf}|${it.v || 0}|${it.step}`;
  if (t === 'ineqYN') return `iyn|${[...it.s].sort((x, y) => x - y)}`;
  if (t === 'ineqRange') return `irg|${[it.a, it.b].sort((x, y) => x - y)}|${it.ask}`;
  if (t === 'ineqPick') return `ipk|${it.sets.map(s => [...s].sort((x, y) => x - y).join(',')).sort().join(' ')}`;
  if (t === 'polyTri') return `ptr|${it.n}`;
  if (t === 'polySum') return `psm|${it.n}`;
  if (t === 'polyReg') return `prg|${it.n}|${it.ask}`;
  if (t === 'isoTrap') return `itp|${it.a}|${it.ask}`;
  if (t === 'polyBuild') return `pbd|${it.sum}`;
  /* ألعاب U2 الحركية (D288 (2)) بمفاتيح بنودها */
  if (t === 'prChainGame') return `pfc|${it.pf}|${it.v || 0}`;
  if (t === 'prFixGame') return `pfr|${it.pf}|${it.v || 0}|${it.miss[0]}`;
  if (t === 'ineqGame') return `ipk|g|${[...it.s].sort((x, y) => x - y)}|${(it.fixed || []).join(',')}`;
  if (t === 'polyGame') return it.sum ? `pbd|${it.sum}` : `psm|${it.n}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'pfpic') return pfpicK(it.pic);
  if (t === 'cgCase') return `cgc|${it.cs}|${it.v || 0}`;
  if (t === 'pySq') return `pys|${[it.a, it.b].sort((x, y) => x - y)}`;   /* مفاتيح دلالية (المراجع A لبوابة M4-U3/U4، 2): الضلعان مرتّبين */
  if (t === 'pyLeg') return `pyl|${it.hyp}|${it.a}`;   /* والمسألة العددية نفسها وإن تغيّر سياقها (سلّم، مضخة، مثلث) */
  if (t === 'pyApprox') return `pya|${[it.a, it.b].sort((x, y) => x - y)}`;
  if (t === 'pyIsRight') return `pir|${cgS(it.s)}`;
  if (t === 'cgSides') return `cgs|${cgS(it.a)}|${cgS(it.b)}`;
  if (t === 'cgPick') return `cgp|${cgS(it.orig)}|${it.cands.map(cgS).sort().join(' ')}`;
  if (t === 'simYN') return `smy|${it.fig}|${it.a.join(',')}|${it.b.join(',')}`;
  if (t === 'quadDiag') return `qdg|${['mid', 'eq', 'perp'].map(k => it.info[k] ? 1 : 0).join('')}`;
  if (t === 'perpArea') return `ppa|${[it.x1 + it.x2, it.y1 + it.y2].sort((x, y) => x - y)}`;   /* القطران بطوليهما */
  if (t === 'simMiss') return `sim|${it.s.join(',')}|${it.k}|${it.ask}`;
  if (t === 'pyHyp') return `pyh|${[it.a, it.b].sort((x, y) => x - y)}`;
  /* ألعاب U3/U4 الحركية (D288 (2)) بمفاتيح بنودها: القطع المتطابقة كـ«أيّها يطابق؟»، والتكبير بالبعدين والمعامل، والقطران بخصائصها، والمربّعات والوتر والضلع */
  if (t === 'cgPieceGame') return `cgp|${cgS(it.orig)}|${it.cands.map(cgS).sort().join(' ')}`;
  if (t === 'cgAngGame') return it.cs === 'asa' ? `cga|asa|${it.p}|${it.th}|${it.th2}` : `cga|${it.cs}|${it.p}|${it.L}|${it.th}`;
  if (t === 'enZoomGame') return `end|${[it.w, it.h].sort((x, y) => x - y)}|${(it.ks || [it.k])[0]}`;
  if (t === 'qdDetGame') return `qdg|${['mid', 'eq', 'perp'].map(k => it.info[k] ? 1 : 0).join('')}`;
  if (t === 'pyGridGame') return it.mode === 'leg' ? `pysl|${it.a},${it.b}` : `pys|${[it.a, it.b].sort((x, y) => x - y)}`;
  if (t === 'pyRightGame') { for (let o = 0; o < 4; o++) { const T = it.s.filter((_, i) => i !== o).sort((x, y) => x - y); if (T[0] * T[0] + T[1] * T[1] === T[2] * T[2]) return `pir|${T.join(',')}`; } return null; }
  if (t === 'pyPumpGame') return it.mode === 'leg' ? `pyl|${it.L}|${it.h}` : `pyh|${[it.h, it.x].sort((x, y) => x - y)}`;
  if (t === 'coDist2') return `cd2|${it.a.join(',')}|${it.b.join(',')}`;
  if (t === 'ciInsc') return `cin|${it.cen}`;
  if (t === 'cylVol') return `cyl|${it.r}|${it.h}|${it.u}`;
  if (t === 'trigVal') return `tgv|${it.deg}`;
  if (t === 'xf4Pick') return `xf4|${it.p.join(',')}|${it.xf}`;
  const c4P = (...P) => P.map(p => p.join(',')).sort().join(' ');
  if (t === 'c4Place') return `c4p|${it.kind || 'pt'}|${it.kind === 'int' ? it.ln.join(',') : it.kind === 'corner' ? c4P(it.a, it.b) : [it.x, it.y].join(',')}`;
  if (t === 'c4Quad') return `c4q|${it.x},${it.y}`;
  if (t === 'c4Read') return `c4r|${it.x},${it.y}`;
  if (t === 'c4Dist') return c4dK(it.a, it.b);
  if (t === 'c5Hunt') return `c4p|pt|${it.x},${it.y}`;   /* ألعاب U5 الحركية (D288 (2)) بمفاتيح بنودها */
  if (t === 'c5Detect') return c4dK(it.a, it.b);
  if (t === 'c5Line') return `c4o|${it.m},${it.i0}|${it.cand[0].join(',')}`;   /* دلالياً: بالفرقين، وبالكسر المختزل (المراجع A لبوابة M4-U5/U6، 6) */
  if (t === 'c4Slope') return c4sK(it.a, it.b);
  if (t === 'c4Eq') return `c4e|${it.ln.join(',')}`;
  if (t === 'c4On') return `c4o|${it.ln.join(',')}|${it.p.join(',')}`;
  if (t === 'c4FindB') return `c4b|${it.sl}|${it.p.join(',')}`;
  if (t === 'c4Perp') return `c4pp|${it.sl}`;
  if (t === 'ci4Chord') return `c6c|${it.seg}|${it.rot ?? 200}`;
  if (t === 'ci4Half') return it.ask === 'half' ? `c6hh|${2 * Math.round(Math.sqrt(it.r * it.r - it.d * it.d))}` : `c6h|${it.r}|${it.d}`;   /* في «نصف الوتر» لا يُرى إلا الوتر كاملاً */
  if (t === 'ci4Tan') return `c6t|${it.kind}|${it.dir ?? 60}`;
  if (t === 'ci4TanLen') return `c6l|${it.r}|${it.op}|${it.ask}`;
  if (t === 'ci4TanAng') return `c6a|${it.th}`;
  if (t === 'c6ChordGame') return it.L == null ? `c6diam|${it.r}` : `c6h|${it.r}|${Math.round(Math.sqrt(it.r * it.r - it.L * it.L / 4))}`;   /* ألعاب U6 الحركية (D288 (2)) بمفاتيح بنودها */
  if (t === 'c6TanGame') return it.mode === 'pivot' ? `c6l|${it.r ?? 6}|${it.op}|len` : `c6tg|${it.a ?? 270}`;
  if (t === 'c6CenGame') return it.cen === 180 ? 'c6g|180' : `c6g|${it.cen}|${it.pAt ?? 90}`;
  if (t === 'ci4Ang') return it.cen === 180 ? 'c6g|180' : `c6g|${it.cen}|${it.pAt ?? 90}`;   /* والمحيطية على القطر حقيقةٌ واحدة أينما كان رأسها */   /* الشكل نفسه أياً كان المسؤول عنه */
  if (t === 'ci4Sector') return `c6s|${it.kind}|${it.ang}|${it.C ?? ''}|${it.A ?? ''}|${it.r ?? ''}`;
  /* M4-U7/U8 دلالياً (المراجع A لبوابة M4-U7/U8، 3): الأسطوانة بنصف قطرها وارتفاعها بالسنتيمتر أياً كان المطلوب، والهرم والمخروط بحجمهما،
     والجانب بحاصل الضرب، والطول بنصف القطر، والتحويل بالكمّية بالاتجاهين، والزاوية كلها مع نصفها، والعمود بثلاثيّه، والنسبة بالكسر المختزل والمثلث المختزل، وجا س = جتا (90 − س) */
  if (t === 'c7Vol') return c7K(it);
  if (t === 'c7Cup') return `c7cyl|${it.r ?? it.d / 2}|${it.h}`;   /* ألعاب U7 الحركية (D288 (2)): بمفاتيح بنود الحساب نفسها، فلا تعيد جولةٌ مسألةَ تمرينٍ أو تقييم */
  if (t === 'c7Wrap') return `c7a|${it.lid === false ? 'sa0' : 'sa'}|${it.r}|${it.h}`;
  if (t === 'c7Thirds') return `c7th|${it.fig}|${it.V ?? 'w' + it.v}`;
  if (t === 'c7Tank') return it.to === 'm3' ? `c7c|m3|${it.a * it.b * it.c / 1e6}|L` : `c7c|L|${it.a * it.b * it.c / 1000}`;
  if (t === 'c7SA') return it.ask === 'len' ? `c7a|len|${it.r}` : it.ask === 'lat' ? `c7a|lat|${it.r * it.h}` : `c7a|sa|${it.r}|${it.h}`;
  if (t === 'c7Conv') return it.from === 'm3' ? `c7c|m3|${it.v}|${it.to}` : `c7c|L|${it.from === 'L' ? it.v : it.v / 1000}`;
  if (t === 'c8Half') return `c8h|${it.deg}`;
  if (t === 'c8EqDist') return `c8e|${it.deg}|${it.at}`;
  if (t === 'c8Pb') return it.ask === 'mid' ? `c8p|mid|${it.half}` : `c8p|${[it.half, it.h].sort((x, y) => x - y)}`;
  if (t === 'c8Which') return `c8w|${it.a}|${it.b}|${it.side}|${it.flip ? 1 : 0}`;
  if (t === 'c8Ratio') return c8rK(it.a, it.b, it.hy, it.fn, it.flip);
  if (t === 'c8BisMake') return `c8h|${it.deg}`;   /* جولات U8 الحركية بمفاتيح بنودها (D288 (2)) */
  if (t === 'c8PbMake') return `c8p|${[it.half, it.h].sort((x, y) => x - y)}`;
  if (t === 'c8HypHunt') return c8rK(it.a, it.b, it.hy, it.fn, it.flip);
  if (t === 'c8Table') return it.fn === 'tan' ? `c8t|tan|${it.deg}` : `c8t|sc|${it.fn === 'cos' ? 90 - it.deg : it.deg}`;
  if (t === 'c8Height') return `c8y|${it.dist}|${it.deg}`;
  if (t === 'c9Draw') return `c9d|${JSON.stringify(it.pts)}|${it.xf}`;
  if (t === 'c9Pick') return `c9p|${it.p}|${it.xf}`;
  if (t === 'c9Trs') return `c9t|${it.p}|${it.goal}`;   /* جولات الألعاب الحركية (D288 (2)): خطواتها في SCENE_FACTS.motion */
  if (t === 'c9Whl') return `c9p|${it.p}|${['', 'rot90', 'rot180', 'rot270'][it.k]}`;
  if (t === 'c9DrC') return `c9ctr|${it.kind}|${it.th}|${it.cw ? 1 : 0}|${it.b}`;
  if (t === 'c9DrA') return `c9r|${it.th}|${it.cw ? 1 : 0}|5|ang`;
  if (t === 'c9Which') return `c9w|${it.xf}`;   /* الجواب بالتحويل وحده، والنقطة زينة (المراجع A لبوابة M4-U9، 4) */
  if (t === 'c9NameIt') return `c9n|${JSON.stringify(it.pts)}|${it.xf}`;
  if (t === 'c9Rot') return it.ask === 'len' ? `c9r|len|${it.r ?? 5}` : it.ask === 'dir' ? `c9r|dir|${it.cw ? 1 : 0}` : `c9r|${it.th}|${it.cw ? 1 : 0}|${it.r ?? 5}|ang`;   /* البعد جوابه r وحده، والاتجاه بالاتجاه */
  if (t === 'c9Comp') { const XF = { refV: ([x, y]) => [-x, y], refH: ([x, y]) => [x, -y], rot90: ([x, y]) => [-y, x], rot180: ([x, y]) => [-x, -y], rot270: ([x, y]) => [y, -x] }, ap = (s, p) => Array.isArray(s) ? [p[0] + s[1], p[1] + s[2]] : XF[s](p), q = it.seq.reduce((a, s) => ap(s, a), [3, 1]);
    if (it.ask === 'one') return `c9c|one|${Object.keys(XF).find(k => { const r = XF[k]([3, 1]); return r[0] === q[0] && r[1] === q[1]; })}`;   /* «أيّ تحويلٍ واحد؟» بالتحويل المكافئ */
    if (it.ask === 'order') return `c9c|order|${JSON.stringify(it.seq)}`; return `c9c|${it.p}|${JSON.stringify(it.seq)}|img`; }
  if (t === 'arComp') return `arc|${it.a}|${it.kind}`;
  if (t === 'arPair') return `arp|${[it.a, it.b].sort((x, y) => x - y)}`;
  if (t === 'arVert') return arvK(it.th, it.given, it.ask);
  if (t === 'arWhich') return `arw|${it.kind}|${it.mark}|${it.rel}|${(it.lab || []).join(',')}`;   /* الجواب رقمٌ بموضعه لا بقياسه: المسألة الموضعُ والعلاقة والترقيم (المراجع A لبوابة M4-U1/U2، 9) */
  if (t === 'arTrCalc') return artK(it.phi, it.given, it.ask);
  if (t === 'arPar') return `arq|${it.phi}|${it.tilt}`;
  if (t === 'arTurn') return `aru|${it.mode}|${it.a ?? ''}|${it.want ?? ''}`;
  if (t === 'arCompGame') return `arc|${it.a}|${it.k}`;   /* ألعاب U1 الحركية (D288 (2)) بمفاتيح بنودها */
  if (t === 'arVertGame') return arvK(it.want, 1, 3);
  if (t === 'arTrGame') return it.tilt ? `arq|${it.want}|${it.tilt}` : artK(it.want, 2, 6);
  if (t === 'reason' && it.pic && it.pic.kind === 'arpic') return arpicK(it.pic);
  /* S3-U10: المسألة العددية لا عرضها (المراجع A لبوابة S3-U10، 5 و6 و16): جدول النسب وحكم التكافؤ زوجُ نسبتين بلا سياقٍ ولا ترتيب،
     والتكبير بالضلعين مرتّبين بلا الشكل (والرسم كالأبعاد)، ومساحة المكبَّر بعددها والمعامل، ورسم الطول بالمقياس تحويلٌ إلى الورق */
  if (t === 'raTable') { let i = 0, r = 0; it.cols.forEach((c, j) => c.forEach((x, q) => { if (x == null) { i = j; r = q; } })); const c0 = it.cols[0], f = c0[1 - r] ? it.cols[i][1 - r] / c0[1 - r] : 1, ci = it.cols[i].map((x, q) => x ?? c0[q] * f); return raqK(c0, ci); }
  if (t === 'raEq') return raqK(it.r1, it.r2);
  if (t === 'enDims' || t === 'enDraw') return `end|${sortD([it.a, it.b])}|${it.k}`;
  if (t === 'enArea') return `ena|${it.fig === 'tri' ? it.a * it.b / 2 : it.a * it.b}|${it.k}`;
  if (t === 'enYN') return `eny|${it.ask}`;
  if (t === 'scConv') return `scc|${it.dir}|${it.n}|${it.k}`;
  if (t === 'scBig') return `scb|${sortD([it.a, it.b])}|${it.n}`;
  if (t === 'scDraw') return `scc|down|${it.n}|${it.k}`;
  if (t === 'scRoom') return `scr|${sortD([it.a, it.b])}|${it.k}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'rapic') return rapicK(it.pic);
  if (t === 'voCount' || t === 'voFill' || t === 'voCalc') return `vol|${sortD([it.w, it.d, it.h])}`;   /* العدّ والملء والضرب لصندوق واحد: حجمٌ واحد يُحفظ (D286 (4)) */   /* بلا الوحدة: الحساب نفسه (كالدائرة، D286 (4)) */
  if (t === 'voUnit') return `vou|${it.u}|${it.ctx}`;
  if (t === 'voDims') return `vod|${it.v}|${it.opts.map(sortD).sort().join(';')}`;
  if (t === 'voSmart') return `vos|${it.boxes.map(sortD).sort().join(';')}`;   /* «الأقلّ» و«الأكثر» للعلب نفسها: المساحات الثلاث نفسها */
  if (t === 'reason' && it.pic && it.pic.kind === 'vopic') return `vopic|${JSON.stringify(it.pic)}`;
  if (t === 'soCount') return `soc|${it.solid}|${it.ask}|${SO_DIMS[it.solid] || it.dims ? sortD(it.dims || SO_DIMS[it.solid]) : ''}`;
  if (t === 'soEdgeHunt') return `seh|${sortD(it.dims || SO_DIMS.cube)}`;
  if (t === 'soKind') return `sok|${sortD([it.w, it.h, it.d])}|${it.faces ? 'f' : ''}`;
  if (t === 'soOpp') return `sop|${it.w}|${it.h}|${it.d}|${it.face}|${it.ask || 'opp'}`;
  if (t === 'soNetYN') return `net|${netCanon(it.net)}`;
  if (t === 'soNetPick') { const ok = it.nets.find(netFolds); return `net|${ok ? netCanon(ok) : '?'}`; }   /* المسألة الشبكة التي تُطوى، والطفل رآها تُطوى */
  if (t === 'soNetMatch') return `snm|${it.solid}`;
  if (t === 'soArea') return `soa|${sortD([it.w, it.h, it.d])}`;   /* «كم مساحة السطح؟» و«أيّ ورقة تكفي؟» حسابٌ واحد */
  if (t === 'soView') return `sov|${it.w}|${it.h}|${it.d}|${it.view}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'sopic') return `sopic|${JSON.stringify(it.pic)}`;
  if (t === 'circCalc') return `cc|${it.ask}|${it.fig}|${it.v}`;   /* بلا الوحدة ولا الحديقة: الحساب نفسه بالسنتيمتر أو بالمتر مسألةٌ واحدة (المراجع A لبوابة S3-U6/U7، 3) */
  if (t === 'circString') return `cs|${it.ask || 'perim'}|${it.d}|${it.len || ''}`;
  if (t === 'discGrid') return `dg|${it.r}`;
  if (t === 'circScale') return `csc|${it.r}|${it.k || 2}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'cipic') return `cipic|${JSON.stringify(it.pic)}`;
  if (t === 'xfDraw') return `xfd|${JSON.stringify(it.xf)}|${it.pts.map(p => p.join(',')).join(' ')}`;
  if (t === 'xfWhich') return `xfw|${JSON.stringify(it.xf)}|${it.pts.map(p => p.join(',')).join(' ')}`;
  if (t === 'refLine') return `rfl|${it.axis}|${it.k}|${it.pts.map(p => p.join(',')).join(' ')}`;
  if (t === 'trVector') return `trv|${it.a.join(',')}|${it.dx}|${it.dy}`;
  if (t === 'rotSym') return `rs|${it.k}|${it.ask || 'count'}`;
  if (t === 'congJudge') return `cj|${it.mv}|${it.ask || 'yn'}|${it.pts.map(p => p.join(',')).join(' ')}`;
  if (t === 'congPart') return `cpart|${it.side}|${(it.perm || [0, 1, 2]).join('')}`;   /* المناظر تقوله العبارة وحدها: الضلع وترتيب العبارة (المراجع A لبوابة M4-U3/U4، 2) */
  if (t === 'triDet') return `tdet|${it.case}`;
  if (t === 'estPick') return `est|${it.thing}`;
  if (t === 'trackDesign') return `track|${it.n || 4}`;
  /* S2-U7: المحيط والمساحة؛ الشكل على الشبكة بصفوفه، والمستطيل بطوليه (الشبكة لا تجعل السؤال جديداً) */
  if (t === 'perimSides') return `ps|${it.k}|${it.lens.join(',')}`;
  if (t === 'perimGrid') return `pg|${gridKey(it.rows)}`;
  if (t === 'rectPerim') return `rp|${rectKey(it.w, it.h)}|${it.unit || 'cm'}`;
  if (t === 'sideFromPerim') return `sp|${it.P}|${it.l || 'sq'}|${it.unit || 'cm'}`;
  if (t === 'rectDraw') return `rd|${it.need}|${it.val}`;
  if (t === 'areaCount') return `ac|${gridKey(it.rows)}`;
  if (t === 'areaEst') return `ae|${gridKey(it.rows)}`;
  if (t === 'rectArea') return `ra|${rectKey(it.w, it.h)}|${it.unit || 'cm'}`;
  if (t === 'sideFromArea') return `sa|${it.A}|${it.l}|${it.unit || 'cm'}`;
  if (t === 'compArea') return `ca|${gridKey(it.rows)}`;
  if (t === 'compPerim') return `cp|${gridKey(it.rows)}`;
  if (t === 'pOrA') return `pa|${it.sit}|${it.ask || 'kind'}|${it.unit || 'cm'}`;
  if (t === 'sameCmp') return `sc|${[it.a.join('x'), it.b.join('x')].sort().join(',')}|${it.ask}`;
  if (t === 'maxArea') return `mx|${it.fence}`;
  if (t === 'perimClaim') return `pcl|${rectKey(it.w, it.h)}|${it.claim}`;
  if (t === 'areaOrder') return `ao|${it.rects.map(([w, h]) => rectKey(w, h)).sort().join(',')}`;
  /* S2-U8: الكسور بأشكالها وقيمها (الشكل والكسر معاً، فالكسر نفسه على شكل آخر مسألة أخرى) */
  if (t === 'fracEqual') return `fe|${it.figs.map(f => f.k + f.n + (f.parts ? ':' + f.parts.join(',') : '')).sort().join(';')}`;
  if (t === 'fairCut') return `fc|${it.fig.k}${it.fig.n}${it.fig.parts ? ':' + it.fig.parts.join(',') : ''}`;
  if (t === 'partName') return `pn|${it.fig.k}${it.fig.n}`;
  if (t === 'fracRead') return `frd|${it.fig.k}|${it.fig.shade.length}/${it.fig.n}`;
  if (t === 'fracColor') return `fcol|${it.fig.k}|${it.f.join('/')}`;
  if (t === 'fracName') return `fnm|${it.f.join('/')}`;
  if (t === 'unitFrac') return `uf|${it.ask}|${it.opts.map(f => f.join('/')).sort().join(',')}`;
  if (t === 'halfGrid') return `hg|${gridKey(it.rows)}`;
  if (t === 'cellColor') return `cc|${it.cols}x${it.rows}|${it.f.join('/')}`;
  if (t === 'wholeRef') return `wr|${it.f.join('/')}${it.f2 ? '|' + it.f2.join('/') : ''}`;
  if (t === 'lineRead') return `lr|${it.a}/${it.b}`;
  if (t === 'linePlace') return `lp|${it.a}/${it.b}`;
  if (t === 'eqvFill') return `ef|${it.f.join('/')}|${it.m}`;
  if (t === 'eqvPick') return `ep|${it.f.join('/')}|${it.opts.map(f => f.join('/')).sort().join(',')}`;
  if (t === 'fracCmp') return `fcmp|${[it.a.join('/'), it.b.join('/')].sort().join(',')}`;
  if (t === 'halfBench') return `hb|${it.f.join('/')}`;
  if (t === 'fracOrder') return `fo|${it.fs.map(f => f.join('/')).sort().join(',')}`;
  if (t === 'setFrac') return `sf|${it.n}|${it.f.join('/')}`;
  if (t === 'setColor') return `scol|${it.n}|${it.f.join('/')}`;
  /* S2-U9: الرسم والإنشاء بمعطياته (أطوال القوسين بلا ترتيب، وأطوال المثلث مرتّبة، وخطوات الإنشاء بنوعها: ترتيبها المعروض لا يجعلها مسألة أخرى) */
  if (t === 'levelPick') return `lv|${it.sit}`;
  if (t === 'accCheck') return `acc|${it.kind}|${it.aim}|${it.drawn}`;
  if (t === 'toolPick') return `tp|${it.task}`;
  if (t === 'squareSlide') return `ss|${it.mode}|${it.p}`;
  if (t === 'rectCheck') return `rcheck|${it.w}x${it.h}|${it.ang || 90}|${(it.sides || []).join(',')}`;
  if (t === 'sasBuild') return `sas|${it.ab}|${it.ac}|${it.deg}`;
  if (t === 'paraComplete') return `pc|${it.a}|${it.b}|${it.d}`;
  if (t === 'circPart') return it.part === 'center' ? 'cpp|center' : `cpp|${it.part}|${it.rot ?? (it.part === 'radius' ? 35 : 160)}`;
  if (t === 'radDia') return it.r ? `dbl|${it.r}` : `half|${it.d}`;   /* بحسابها: «القطر 14، فنصفه؟» و«افتح الفرجار لقطر 14» حسابٌ واحد (المراجع A لبوابة U8/U9، 5 (ح)) */
  if (t === 'compassDraw') return it.r ? `cd|r${it.r}` : `half|${it.d}`;
  if (t === 'transferPick') return `tf|${it.ab}|${[...it.opts].sort((a, b) => a - b).join(',')}`;
  if (t === 'triExists') return `tri|${[...it.s].sort((a, b) => b - a).join(',')}`;   /* المثلث بأضلاعه: «هل يوجد؟» و«ابنِه» مسألة واحدة */
  if (t === 'sssBuild') return `tri|${[it.base, it.a, it.b].sort((a, b) => b - a).join(',')}`;
  if (t === 'consOrder') return `co|${it.kind}`;
  if (t === 'hexStep') return `hx|${it.r}`;
  if (t === 'hexSide') return `hs|${it.r}`;
  if (t === 'flowerAxes') return `fa|${it.pat}`;
  if (t === 'reason' && it.pic && /^cp/.test(it.pic.kind)) return `cppic|${JSON.stringify(it.pic)}`;
  /* صورة تعليل الكسور في فضاء مسائلها (المراجع A لبوابة U8/U9، 5): الشكل غير المتساوي كبند «قسمة عادلة»، والمظلَّل كقراءة كسر، وشبكة الأنصاف، والخط، والشريطان مقارنةً */
  if (t === 'reason' && it.pic && /^fr/.test(it.pic.kind)) { const P = it.pic, F = P.fig;
    if (P.kind === 'frfig' && F && F.parts) return `fc|${F.k}${F.n}:${F.parts.join(',')}`;
    if (P.kind === 'frfig' && F && F.shade) return `frd|${F.k}|${F.shade.length}/${F.n}`;
    if (P.kind === 'frhalf') return `hg|${gridKey(P.rows)}`;
    if (P.kind === 'frline') return `lr|${P.a}/${P.b}`;
    if (P.kind === 'frstrips') return `fcmp|${P.rows.map(([n, k]) => `${k}/${n}`).sort().join(',')}`;
    return `frpic|${P.kind}|${JSON.stringify(P.fig || P.rows || [P.a, P.b, P.n])}`; }
  if (t === 'reason' && it.pic && it.pic.kind === 'arrect') return `pic|${rectKey(it.pic.w, it.pic.h)}`;   /* صورة التعليل مستطيلٌ لم يُرَ في الدرس بأي مهمة (المراجع A لبوابة U6/U7، 3) */
  if (t === 'reason' && it.pic && it.pic.kind === 'argrid') return `pic|${gridKey(it.pic.rows)}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'tape') return `tape|${it.pic.len}|cm`;
  if (t === 'reason' && it.pic && it.pic.kind === 'thing') return `thingpic|${it.pic.thing}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'len') return `lenpic|${it.pic.vals.map(v => v.join('')).join('|')}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'conv') return `conv|${it.pic.v.join('')}|${it.pic.to}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'calc') return `lcalc|${it.pic.a.join('.')}|${it.pic.op}|${it.pic.b.join('.')}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'axis') return `pic|${it.pic.k ? C(it.pic.k) : it.pic.sym}`;   /* صورة التعليل: شكلٌ لم يُرَ في الدرس بأي مهمة (picOf) */
  if (t === 'reason' && it.pic && it.pic.kind === 'xfpic') return `xfpic|${JSON.stringify(it.pic)}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'axgrid') return `axgpic|${JSON.stringify(it.pic.pts)}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'poly') return `pic|${C(it.pic.k)}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'angle') return `angpic|${it.pic.deg}|${it.pic.rot || 0}`;
  if (t === 'reason' && it.pic && it.pic.kind === 'prot') return `protpic|${it.pic.deg}|${it.pic.side || 'r'}`;
  if (t === 'reason' && it.pic) { const P = it.pic; if (P.kind === 'paragrid') return `pgpic|${P.d}`; if (P.kind === 'shore') return `shorepic|${P.ix || 150}`;
    if (P.kind === 'ruler') return `rulpic|${P.a || 0}|${P.b}|${P.brk || 0}`; if (P.kind === 'string') return `strpic|${P.len}|${P.span}`; if (P.kind === 'rulerMm') return `rmmpic|${P.cm}|${P.mm}`;
    if (P.kind === 'roads') return `roadpic|${P.st}|${P.v || 0}`; if (P.kind === 'midj') return `midjpic|${P.l}|${P.r}`; }
  /* م3 (S3-U1) وألعاب م2 الأخيرة: المسألة بما يحدّدها */
  if (t === 'triMissing') return `tmiss|${[it.a, it.b].sort((x, y) => x - y).join(',')}`;
  if (t === 'triPossible') return `tposs|${it.tess ? 'T' : ''}|${[...it.degs].sort((x, y) => x - y).join(',')}`;
  if (t === 'quadMissing') return `qmiss|${[...it.degs].sort((x, y) => x - y).join(',')}`;
  if (t === 'convexPick') return `cvx|${it.k}`;
  if (t === 'claimJudge') return `claim|${it.cl}`;
  if (t === 'asMissGame') return `tmiss|${[it.right ? 90 : it.a, it.b].sort((x, y) => x - y).join(',')}`;
  if (t === 'asCourt') return `qmiss|${it.degs.slice(0, 3).sort((x, y) => x - y).join(',')}`;
  if (t === 'isoAngle') return `iso|${it.ask}|${it.ask === 'base' ? it.apex : it.base}`;
  if (t === 'twoReasons') return `two|${it.q}`;
  if (t === 'cakeSplit') return `cake|${it.n || 8}|${it.diff ? 1 : 0}`;
  if (t === 'flowerColor') return `flwc|${it.ax}`;
  if (t === 'fencePlace') return `fp|${rectKey(it.w, it.h)}|${it.L}`;
  if (t === 'tilePlace') return `tl|${rectKey(it.w, it.h)}`;
  return null; };

/* أعداد مسائل «معي» (mat.facts: مواصفاتُ بنود { of: نوعه، ... }): أعداد مفاتيحها، وجواب كلٍّ منها (الجمع بحاصله، والطرح بباقيه، والعشرة والآحاد بعدده وآحاده، وصديق
   العشرة بصاحبه). يطابق بها 4ب18 أعداد جملتيها، ويكتبها البناء في mat.avoid فلا تكون مشتّتاً في أسئلة الشاشة التي تخدمها (الفحص المستقل H1 (10أ): قالت «معي» أربعة عشر
   ثم سُئل الطفل عن ثلاثة عشر بخيارات 13 و4 و14) */
export const matNums = facts => { const nums = new Set(), res = [], bad = [];
  for (const sp of Array.isArray(facts) ? facts : []) { const f = sp && typeof sp === 'object' && !('t' in sp) && typeof sp.of === 'string' ? factOf({ ...sp, t: sp.of }) : null;
    if (!f) { bad.push(sp); continue; }
    const I = (f.match(/\d+/g) || []).map(Number); I.forEach(n => nums.add(n)); const [t] = f.split('|'); let r = null;
    if (t === 'add' && I.length === 2) nums.add(r = I[0] + I[1]); if (t === 'sub' && I.length === 2) nums.add(r = I[0] - I[1]);
    if (t === 'teen') { nums.add(I[I.length - 1] - 10); r = I[I.length - 1]; } if (t === 'friend') nums.add(r = 10 - I[0]);
    if (r != null) res.push([f, r]); }
  return { nums, res, bad }; };

export function d240(lessons, code, MAKERS) {
  const errors = [], notes = [];
  /* سلّة الشبر (D001) بثوابت الكود نفسه، فلا تتقادم نسخة ثانية منها */
  const SPS = +((code.match(/const SPAN_S = (\d+)/) || [])[1] || 112); const SPAN_CAT = L => L < SPS * .85 ? 'short' : L > SPS * 1.15 ? 'long' : 'same';
  const MS = makerSigs(code);
  const isSmall = n => /S$/.test(n) && MAKERS.has(n);
  /* مرجع (اسم، أو [اسم، وسيط]، أو مواصفة مضمَّنة) ← { name, sig } */
  const ref = r => {
    if (typeof r === 'string') { if (!MAKERS.has(r)) return null; const d = MS[r]; return { name: r, sig: d ? sigOf(d.base, d.pose, d.object, d.rot && String(d.rot).startsWith('arg:') ? (num(String(d.rot).slice(4)) ?? 'var') : d.rot, d.w, d.h) : null }; }
    if (Array.isArray(r) && typeof r[0] === 'string') { const x = ref(r[0]); if (!x) return null; const d = MS[r[0]];
      if (d && d.rot && String(d.rot).startsWith('arg:') && isFinite(+r[1])) x.sig = sigOf(d.base, d.pose, d.object, +r[1], d.w, d.h); return x; }
    if (r && typeof r === 'object' && (r.solid || r.type || r.sheet)) return { name: null, sig: sigOf(r.solid || r.type || ('sheet-' + r.draw), r.pose, r.object, r.rot ?? null, r.w ?? null, r.h ?? null) };
    return null;
  };
  /* موضوع بند التقييم: ما يحكم عليه الطفل. وفي «نعم أم لا» و«لماذا» الصورة سياق والحكم على السؤال، فيُقارَن البند كله بنصّه */
  const subjects = it => {
    const t = it.t; const L = [];
    if (['sort', 'faceTap', 'property', 'same', 'produce', 'groups'].includes(t)) L.push(it.mk);
    else if (t === 'pick' && Array.isArray(it.opts) && it.ans != null) L.push(it.opts[it.ans]);
    else if (t === 'pickAll') L.push(...(it.objs || []));
    else if (t === 'paint') L.push(...(it.shapes || []));
    else if (t === 'count' || t === 'vertices') L.push(it.shape ?? it.objs);
    return L.map(ref).filter(x => x && !(x.name && isSmall(x.name)));
  };
  const norm = it => JSON.stringify(Object.fromEntries(Object.entries(it).filter(([k]) => !FMT.has(k)).sort(([a], [b]) => a < b ? -1 : 1)));
  /* الحقيقة العددية: المسألة نفسها بأعدادها وجوابها، وإن اختلف العرض (غطاء، رفّان، حجم المكعبات) أو نوع البند (D253 (1)، الفحص المستقل الثالث):
     الضمّ «4 ومعه 3» والجملة «4 + 3» والقصة «4 + 3» مسألة جمع واحدة (add|3,4)، و«7 أُخذ منها 2» والجملة «7 − 2» مسألة طرح واحدة (sub|7|2)،
     وتفكيك 6 إلى 4 و2 (الرفّان، والزوج المتساوي) مسألة واحدة (part|6|2,4)، والمقارنة بين عددين واحدة أياً كان الترتيب والسؤال.
     فلا يتكرّر الجواب نفسه بالأعداد نفسها بين ما عُرض وما يُقيَّم. أما الشيء الحقيقي تمثيلاً للشكل المجرّد فمسموح (انتقال مقصود في م1).
     والأرقام (مطابقة، ولمس، وتتبّع، وملء، وإخراج) بنوعها وعددها: الأرقام عشرة كلها تُعلَّم في الدرس، فالسؤال نفسه هو المكرّر لا الرقم.
     والعدّ (count) بعدده بين التقييمات وحدها (الإتقان والمراجعة والاختبار): عدُّ أشياء أخرى في الاكتشاف أداءٌ جديد للعدّ، أما الجواب نفسه في تقييمين فيمرّ بالتذكّر */
  const fact = factOf;   /* المسألة بمفتاحها: انظر factOf أعلاه (وتعلن بها «معي» مسائلها) */
  /* الهيئة القريبة (الفحص المستقل A لبوابة S1-U4): بندان من نوع واحد وسؤال واحد بنمط الرتب نفسه (أيّها الأطول/الأكبر/الأعلى في أيّ موضع)
     وبالإزاحة في المواضع نفسها، وقيمهما متقاربة: صورة واحدة يكاد لا يفرّقها الطفل، وجوابها في موضعه نفسه، وإن اختلفت الأعداد قليلاً
     (البند المشتبك في الدرس 2 كان مراجعة الدرس 1 بأطوال [206،180] مقابل [202،168]، والبند المشتبك في الدرس 5 إتقان الدرس 4 بأعمدة [3،1،4] مقابل [4،2،5]) */
  const rankOf = a => a.map(x => a.filter(y => y < x).length).join('');
  const NEARK = it => { const t = it.t, sh = a => (a || []).map(Boolean).map(Number).join(''), A = (a, n) => Array.from({ length: n }, (_, i) => (a || [])[i] || 0);
    if (t === 'lenPick') return { sig: `lp|${it.ask || 'long'}|${it.lens.length}|${sh(A(it.shift, it.lens.length))}|${sh(A(it.wavy && it.wavy.map(i => 1), it.lens.length))}|${rankOf(it.lens)}`, vec: [...it.lens, ...A(it.shift, it.lens.length)], tol: 16 };
    /* وصورة الأحجام واحدة بين «أيّها أصغر؟» و«رتّب بالحجم» (الفحص المستقل C1 لبوابة S1-U4: كان t5 صورة تمرين المحطة [30،22،38] بـ[28،20،36])، فلهما «صورة» مشتركة */
    if (t === 'orderBy') return { sig: `ob|${it.by || 'len'}|${it.dir || 'up'}|${it.vals.length}|${sh(A(it.shift, it.vals.length))}|${rankOf(it.vals)}`, vec: [...it.vals, ...A(it.shift, it.vals.length)], tol: (it.by || 'len') === 'len' ? 16 : 4,
      ...(it.by === 'size' && !(it.shift || []).some(Boolean) ? { pic: `size|${it.kind || 'circle'}|${it.vals.length}|${rankOf(it.vals)}`, pv: it.vals } : {}) };
    if (t === 'sizePick') return { sig: `sp|${it.ask || 'big'}|${it.vals.length}|${rankOf(it.vals)}`, vec: it.vals, tol: 4, pic: `size|${it.kind || 'circle'}|${it.vals.length}|${rankOf(it.vals)}`, pv: it.vals };
    /* و«شبر مَن أطول؟»: عددا الشبرين وصاحب الجواب (الفحص المستقل C1: مراجعة الدرس 3 (5، 7) كانت صورة الاكتشاف (5، 6)) */
    if (t === 'spanPick') return { sig: `spn|${it.ask || 'longer'}|${(it.ask || 'longer') === 'longer' ? (it.a < it.b ? 'a' : 'b') : (it.a > it.b ? 'a' : 'b')}`, vec: [it.a, it.b], tol: 1 };
    if (t === 'barRead') return { sig: `br|${it.ask}|${it.counts.length}|${it.cat ? it.cats.indexOf(it.cat) : [it.a, it.b].filter(Boolean).map(x => it.cats.indexOf(x)).join('>')}|${rankOf(it.counts)}`, vec: it.counts, tol: 1 };
    if (t === 'barBuild') return { sig: `bb|${it.counts.length}|${rankOf(it.counts)}`, vec: it.counts, tol: 1 };
    /* والتعدّي بسلّتي الموضعين والسؤال (الفحص المستقل D1 لبوابة S1-U4): الشيئان مرسومان بطول واحد، فالمسألة رمزا السلّتين في موضعيهما والسؤال؛ وكانت
       المراجعة (أطول يميناً، بطوله يساراً، «أقصر؟») هيئةَ بند التمرين وتوأمه بشيئين آخرين */
    if (t === 'transPick') return { sig: `tp|${SPAN_CAT(it.la)}|${SPAN_CAT(it.lb)}|${it.ask || 'longer'}`, vec: [], tol: 0 };
    return null; };
  const nearClose = (a, b, tol) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= tol);
  /* وما يرسمه المشهد بهيئة بند (الفحص المستقل C1 لبوابة S1-U4: كان البند المشتبك في الدرس 2 قريباً من جولة «سباق الديدان» الأولى، ولا يُقارَن بالمشاهد) */
  const SCENE_NEAR = { pencilHook: s => [{ t: 'lenPick', ask: 'long', lens: s.lens, shift: [0, s.push || 70] }], alignExplore: s => [{ t: 'lenPick', ask: 'long', lens: s.lens, shift: [0, s.shift] }],
    chaosEnds: s => [{ t: 'lenPick', ask: 'long', lens: s.lens, shift: [0, s.shift] }], wormRace: s => (s.rounds || []).map(r => ({ t: 'lenPick', q: r.q, ask: r.ask || 'long', lens: r.lens, shift: r.shift })),
    spansTable: s => [{ t: 'spanPick', ask: 'longer', a: s.a, b: s.b }] };
  /* الشيء المقيس بوحدته (S1-U4): «الكتاب بالمشابك»، و«المشط بالشبر»؛ وصورة قياس في بند تعليل كذلك */
  /* وبطاقتا التعدّي تُريان سلّتي شيئيهما، فهما «بالشبر» لما بعدهما (ولا يُفحص بهما التعدّي نفسه: سلّتاه معطاتان، ومسألته الزوج) */
  const HOBJ = it => ['unitCount', 'unitLay', 'unitCheck'].includes(it.t) ? [`${it.obj}|${it.unit}`] : it.t === 'spanSort' ? [`${it.obj}|span`] : it.t === 'transPick' ? [`${it.a}|span`, `${it.b}|span`]
    : it.t === 'reason' && it.pic && it.pic.kind === 'units' && it.pic.obj ? [`${it.pic.obj}|${it.pic.unit || 'clip'}`] : [];
  /* وما يعرضه المشهد بجوابه من مسائل عددية (الفحص المستقل الثالث): لكل مشهد عددي سطر هنا، ولخطوات المثال المحلول STEP_FACTS */
  /* عدّ الأشياء، وعدّ فراغات الإطار («كم يحتاج سبعة ليصير عشرة؟» والإطار أمامه)، ولمحته: أداءٌ يُرى في الصورة لا جوابٌ يُحفظ، فيُحسب بين التقييمات وحدها (الحقائق الخمس لأصدقاء العشرة تُعرض كلها في الاكتشاف، المواصفة د6) */
  const ASSESS_ONLY = /^(count|friend|fglance)\|/;
  const arSubs = (...M) => { const out = []; for (let k = 1; k < 1 << M.length; k++) out.push(M.filter((_, i) => k >> i & 1).sort().join(',')); return out; };
  const arPairs = (phi, M) => M.flatMap(g => M.filter(a => a !== g).map(a => artK(phi, g, a)));
  const c4PP = (...P) => P.map(p => p.join(',')).sort().join(' '), c4Pt = ([x, y]) => [`c4p|pt|${x},${y}`, `c4r|${x},${y}`, `c4q|${x},${y}`];
  const simShown = (a, k) => { const b = a.map(v => v * k); return [`smy|tri|${a}|${b}`, `smy|tri|${b}|${a}`, ...a.map((v, i) => `sim|${a}|${k}|${i}`)]; };
  const pfShown = k => [`pfc|${k}|0`, `pfr|${k}|0|0`, `pfr|${k}|0|1`, `pfr|${k}|0|2`, `pfpic|fig|${k}|0`];
  const SCENE_FACTS = {
    /* S2-U0 وS2-U1: ما يعرضه المشهد بجوابه على المسطرة والشبكة والطرق (الفحص المستقل لبوابة S2-U0/U1 (9)) */
    rulerWorked: s => { const a = s.a || 0, k = Array.isArray(s.thing) ? `rulseg|${s.b}` : a || s.brk ? `rul|${a}|${s.b}|${s.brk || 0}` : `rul0|${s.b}`; return [k, `rulpic|${a}|${s.b}|${s.brk || 0}`]; },
    chaosRuler: s => { const a = s.a || 0; return [a || s.brk ? `rul|${a}|${s.b}|${s.brk || 0}` : `rul0|${s.b}`, `rulpic|${a}|${s.b}|${s.brk || 0}`]; },
    recallRuler: s => { const a = s.a || 0, b = s.b || 4; return [Array.isArray(s.thing) ? `rulseg|${b}` : a || s.brk ? `rul|${a}|${b}|${s.brk || 0}` : `rul0|${b}`, `rulpic|${a}|${b}|${s.brk || 0}`]; },
    mmRead: s => [`rmm|mm|${s.cm}|${s.mm}`, `rmm|cm|${s.cm}|${s.mm}`, `rmm|near|${s.cm}|${s.mm}`, `rmmpic|${s.cm}|${s.mm}`],
    recallMm: s => [`rmm|mm|${s.cm || 3}|${s.mm || 6}`, `rmm|cm|${s.cm || 3}|${s.mm || 6}`, `rmmpic|${s.cm || 3}|${s.mm || 6}`],
    drawShow: s => [`draw|${s.cm}|${s.mm || 0}`], recallDraw: s => [`draw|${s.cm || 6}|${s.mm || 0}`],
    stringShow: s => [`str|${s.len}|${s.span}`, `strpic|${s.len}|${s.span}`], recallString: s => [`str|${s.len || 7}|${s.span || 5}`, `strpic|${s.len || 7}|${s.span || 5}`],
    gridWalk: s => [`gp|${s.r}|${s.u}`, `gr|r|${s.r}|${s.u}`, `gr|u|${s.r}|${s.u}`], recallGridPt: s => [`gp|${s.r || 3}|${s.u || 2}`, `gr|r|${s.r || 3}|${s.u || 2}`, `gr|u|${s.r || 3}|${s.u || 2}`], chaosGridPt: s => [`gp|${s.r}|${s.u}`],
    chaosFig: s => [`fig|${s.ask}|${[...s.pics].sort().join(',')}`],
    recallFigs: s => ['fine', 'straight', 'curve', 'broken', 'open', 'closed', 'h', 'v', 'dg', 'seg', 'ray', 'line', 'col', 'ncol'].map(k => `fig|${k}|${[...s.pics].sort().join(',')}`),
    chaosItem: s => [factOf(s.item)].filter(Boolean),
    /* S3-U6/U7: ما يعرضه الإشعال والاكتشاف بأمثلته (المراجع A لبوابة S3-U6/U7، 3): التحويل بمثلّثه، والتماثل بشكله، والدائرة بأعدادها */
    mirrorHook: () => ['xfd|{"k":"ref","axis":"v","at":5}|1,1 4,1 2,4'],
    refShow: () => ['xfd|{"k":"ref","axis":"v","at":5}|1,1 4,1 2,4', 'xfd|{"k":"ref","axis":"h","at":4}|1,1 4,1 2,4', 'xfw|{"k":"ref","axis":"v","at":5}|1,1 4,1 2,4', 'rfl|v|5|1,1 4,1 2,4'],
    trHook: () => ['xfd|{"k":"tr","dx":3,"dy":2}|1,1 4,1 2,4'],
    trShow: () => ['xfd|{"k":"tr","dx":3,"dy":2}|1,1 4,1 2,4', 'xfd|{"k":"tr","dx":-4,"dy":-3}|5,4 9,4 9,6 5,6', 'trv|1,1|3|2', 'trv|4,1|3|2', 'trv|2,4|3|2'],
    rotHook: () => ['xfd|{"k":"rot","c":[5,4],"q":1}|5,4 8,4 8,6'],
    rotShow: () => [1, 2, 3].map(q => `xfd|{"k":"rot","c":[5,4],"q":${q}}|5,4 8,4 8,6`),
    tileShow2: () => [1, 2, 3].map(q => `xfd|{"k":"rot","c":[4,4],"q":${q}}|4,4 8,4 8,6`),
    rsHook: () => ['rs|para|count', 'rs|para|kinds', 'rs|para|angle'],
    rsShow: () => ['rs|sq|count', 'rs|sq|angle', 'rs|eqTri|count', 'rs|eqTri|angle', 'rs|kite|kinds', 'rs|fan4|kinds'],
    congHook: () => ['cj|scale|yn|1,1 4,1 2,3', 'cj|scale|move|1,1 4,1 2,3'],
    congShow: () => ['cj|ref|yn|1,1 5,1 2,4', 'cj|ref|move|1,1 5,1 2,4', ...['ab', 'bj', 'aj'].map(k => `cpart|${k}|{"k":"ref","axis":"v","at":6}|1,1 5,1 2,4`)],
    compassShow: () => ['dbl|3', 'half|6', 'cd|r3', 'cc|perim|r|3'],
    piHook: () => ['cc|perim|d|6'],
    ciStringShow: () => [[4, 12.5], [6, 18.8], [8, 25.1]].flatMap(([d, c]) => [`cs|ratio|${d}|${c}`, `cs|perim|${d}|`, `cc|perim|d|${d}`]),
    piShow: () => ['cc|perim|r|5', 'cc|perim|d|10'],
    discShow: () => ['dg|2', 'cc|area|r|2', 'cc|area|d|4'],
    boundShow: () => ['dg|3', 'cc|area|r|3', 'cc|area|d|6'],
    ciDoubleShow: () => ['csc|2|2', 'cc|area|r|2', 'cc|area|r|4'],
    gardenShow: () => ['cc|perim|r|5', 'cc|area|r|5', 'cc|half|r|5', 'cc|perim|d|10', 'cc|area|d|10'],
    /* M4-U1/U2 (المراجع A لبوابة M4-U1/U2، 2 و7): ما تعرضه المشاهد بأعداده وأرقامه وصوره؛ وصورة التعليل بأي جزءٍ من علاماتها */
    arCompShow: () => ['arc|40|comp', 'arc|50|comp', 'arc|65|supp', 'arc|115|supp', 'arp|40,50', 'arp|65,115', 'arpic|adj|40|comp', 'arpic|adj|65|supp'],
    arCrossShow: () => ['arw|cross|1|vert|', 'arw|cross|3|vert|', ...arSubs(1, 2, 3).map(m => `arpic|cross|50|${m}|0`)],
    arVertShow: () => [...[1, 2, 3, 4].flatMap(g => [1, 2, 3, 4].filter(a => a !== g).map(a => arvK(50, g, a))), 'arw|cross|1|vert|', ...arSubs(1, 2, 3, 4).flatMap(m => [`arpic|cross|50|${m}|1`, `arpic|cross|50|${m}|0`])],
    arCorrShow: () => [...arPairs(60, [2, 6]), 'arw|tr|2|corr|', 'arw|tr|6|corr|', ...arSubs(2, 6).flatMap(m => [`arpic|tr|60|0|${m}|1`, `arpic|tr|60|15|${m}|1`, `arpic|tr|60|0|${m}|0`])],
    arAltShow: () => [...arPairs(60, [2, 3, 6]), ...arPairs(60, [4, 6]), 'arw|tr|3|altIn|', 'arw|tr|6|altIn|', 'arw|tr|4|coint|', 'arw|tr|6|coint|', ...[...arSubs(2, 3, 6), ...arSubs(4, 6)].flatMap(m => [`arpic|tr|60|0|${m}|1`, `arpic|tr|60|0|${m}|0`])],
    arBridgeShow: c => c.table ? [...arPairs(70, [2, 3, 4, 7]), ...arSubs(2, 3, 4, 7).flatMap(m => [`arpic|tr|70|0|${m}|1`, `arpic|tr|70|0|${m}|0`])] : ['arpic|tr|70|0|2|1', 'arpic|tr|70|0|2|0'],
    pfPicHook: c => c.pic ? [pfpicK(c.pic)] : [],
    pfTriShow: () => pfShown('tri'), pfVertShow: () => pfShown('vert'), ineqProof: () => pfShown('ineq'),
    pfAltShow: c => [...pfShown('alt'), ...(c.coint ? pfShown('coint') : [])],
    ineqShow: c => (c.sets || [[2, 3, 8], [4, 5, 6]]).flatMap(s => [`iyn|${[...s].sort((x, y) => x - y)}`, pfpicK({ ineq: s })]),
    polyShow: () => ['pfpic|poly|5|0'],
    /* M4-U3/U4: ما يعرضه المشهد بجوابه (D240، D253): المتشابهان بأضلاعهما ومعاملهما، وحالات التطابق، وبراهين الرباعيات، وفيثاغورس بأعداده */
    cgHook: c => simShown(c.a || [3, 4, 5], c.k || 2), simShow: c => simShown(c.a || [4, 6, 8], c.k || 1.5),
    cgSasShow: () => ['cgc|sas|0', 'cgc|ssa|0', 'cgc|asa|0'],
    quadProof: c => (c.pfs || [c.pf]).flatMap(pfShown),
    cgPerpShow: c => { const [a, b, cc, d] = c.dims || [3, 7, 4, 2]; return [`ppa|${[a + b, cc + d].sort((x, y) => x - y)}`]; },
    pyHook: () => ['pyh|3,4', 'pys|3,4', 'pyl|5|3', 'pyl|5|4'],
    pySqShow: c => { const [a, b] = c.ab || [3, 4]; return [`pys|${[a, b].sort((x, y) => x - y)}`, `pyh|${[a, b].sort((x, y) => x - y)}`]; },
    pyPumpShow: c => { const h = c.h || 12; return (c.ds || [9, 5, 0]).filter(d => d).flatMap(d => { const L = Math.sqrt(h * h + d * d); return [`pyh|${[h, d].sort((x, y) => x - y)}`, `pya|${[h, d].sort((x, y) => x - y)}`, `pyl|${+L.toFixed(1)}|${h}`, `pyl|${+L.toFixed(1)}|${d}`]; }); },
    /* M4-U5 وM4-U6: ما تعرضه المشاهد بجوابه (المعروف (3) لبوابة M4-U5/U6) */
    c4Hook: () => [[-3, 2], [3, 2]].flatMap(c4Pt), c4QuadShow: () => [[0, 4], [-3, 0]].flatMap(c4Pt), c4SignShow: () => [[-3, 2], [3, -2]].flatMap(c4Pt),
    c4DistShow: c => { const a = c.a || [1, 1], b = c.b || [4, 5]; return [c4dK(a, b), c4sK(a, b)]; },
    c4SlopeShow: () => [[[1, 1], [4, 5]], [[-3, -4], [-3, 3]], [[0, -2], [4, -2]]].map(([a, b]) => c4sK(a, b)),
    c4LineHook: () => ['c4e|2,0', 'c4e|0,0'],
    c4LineShow: c => { const [m, b] = c.ln || [2, 1], P = [[0, b], [1, m + b], [2, 2 * m + b], [-1, b - m], [-2, b - 2 * m]].filter(p => Math.abs(p[1]) < 5); return [`c4e|${m},${b}`, ...P.flatMap(p => [`c4o|${m},${b}|${p}`, `c4b|${m}|${p}`])]; },
    c4CheckShow: c => { const [m, b] = c.ln || [2, 1]; return (c.pts || [[2, 5], [2, 2]]).map(p => `c4o|${m},${b}|${p}`); },
    c4PerpShow: c => [`c4pp|${c.sl || 2}`],
    /* M4-U7 وM4-U8: ما تعرضه المشاهد بجوابه (المعروف (3) لبوابة M4-U7/U8؛ والمشروعان بمعطياتهما وحدها، والجدولان يُقرآن من بعد) */
    /* M4-U9: ما تعرضه المشاهد بجوابه (المعروف (3) لبوابة M4-U9 والختامي): الانعكاسان والدوران بنقطتيهما، والمنقلة بزاويتها، والمرآتان معاً، والمدينة بمبنييها */
    c9RefShow: () => ['c9p|3,2|refV', 'c9p|3,2|refH', 'c9w|refV', 'c9w|refH'],
    c9RotShow: () => ['c9p|3,1|rot90', 'c9p|3,1|rot180', 'c9p|3,1|rot270'],
    c9ProtHook: () => ['c9r|40|0|5|ang'], c9ProtShow: () => ['c9r|50|0|5|ang', 'c9r|len|5'],
    /* اللعبة الحركية: ما يراه الطفل في جولاتها (خطوات الكنز بأيّ مرآةٍ بدأ) لا يُقاس بعدها (المراجع A لدفعة ألعاب U9، 6) */
    motion: s => (s.items || []).flatMap(it => {   /* خطوات الجولة كلٌّ بمفتاح بندها (المراجع A لدفعة U6/U5، 6): ربع الكنز، ورأس القائمة، والمعادلة ونقطة القطع */
      if (it.t === 'c5Hunt') return [`c4q|${it.x},${it.y}`, `c4p|pt|${it.x},${it.y}`];
      if (it.t === 'pyRightGame' || it.t === 'pyPumpGame') {   /* المثلث القائم بأدواره كلها: الوتر من الضلعين، وكل ضلعٍ من الوتر والآخر، وأهو قائم (المراجع A لدفعة U4/U3، 3: D253 بالمثلث لا بنوع البند) */
        let T = null; if (it.t === 'pyPumpGame') T = [it.h, it.x, Math.round(Math.hypot(it.h, it.x))].sort((x, y) => x - y);
        else for (let o = 0; o < 4 && !T; o++) { const U = it.s.filter((_, i) => i !== o).sort((x, y) => x - y); if (U[0] * U[0] + U[1] * U[1] === U[2] * U[2]) T = U; }
        return T ? [`pyh|${T[0]},${T[1]}`, `pyl|${T[2]}|${T[0]}`, `pyl|${T[2]}|${T[1]}`, `pir|${T.join(',')}`] : []; }
      /* ما يراه الطفل مكتوباً في الجولة لا ما يُسأل عنه وحده (المراجع A لدفعة U2/U1، 1 و2 و16): الزوج والصورة والمكمّلة، وأسباب البرهان كلها وصورته، ومجموع المضلع بأدواره */
      if (it.t === 'arCompGame') { const one = (a, k) => { const b = (k === 'comp' ? 90 : 180) - a; return [`arc|${a}|${k}`, `arc|${b}|${k}`, `arp|${[a, b].sort((x, y) => x - y)}`, arpicK({ adj: [a, k] })]; };   /* والزوج من الجهتين: مكمّلة ٣٠ ومكمّلة ٦٠ مسألةٌ واحدة */ return [...one(it.a, it.k), ...(it.then ? one(it.a, 'supp') : [])]; }
      if (it.t === 'prChainGame' || it.t === 'prFixGame') { const v = it.v || 0; return [0, 1, 2].map(n => `pfr|${it.pf}|${v}|${n}`).concat([`pfc|${it.pf}|${v}`, pfpicK({ fig: it.pf, v })]); }
      if (it.t === 'ineqGame') { const S = it.s, n = S.length, out = []; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) { const T = [S[a], S[b], S[c]].sort((x, y) => x - y); if ((it.fixed || []).every(f => T.includes(f)) && T[0] + T[1] > T[2]) out.push(`iyn|${T}`); }   /* الثلاثية التي تلتقي أمام الطفل في كل جولة، والأطول لعودين */
        return it.max ? [...out, `irg|${[...it.fixed].sort((x, y) => x - y)}|max`] : out; }
      if (it.t === 'polyGame') { const n = it.sum ? it.sum / 180 + 2 : it.n; return [`ptr|${n}`, `psm|${n}`, `pbd|${(n - 2) * 180}`, `prg|${n}|in`, pfpicK({ poly: n }), pfpicK({ poly: n, diag: 1 })]; }
      if (it.t === 'arVertGame' && it.all) return [arvK(it.want, 1, 2), `arc|${it.want}|supp`, `arp|${[it.want, 180 - it.want].sort((x, y) => x - y)}`];   /* والمجاورة تُحسب في الثالثة وحدها */
      if (it.t === 'enZoomGame') return (it.ks || []).slice(1).map(k => `end|${[it.w, it.h].sort((x, y) => x - y)}|${k}`);   /* المعامل الثاني في الجولة نفسها */
      if (it.t === 'c5Detect') return [`c4p|corner|${c4PP(it.a, it.b)}`];
      /* م3 (S3-U0/U1): الطول بكتابتيه على المسطرة، والسور بجمعه وطرحه، والمثلث بزواياه الثلاث، والرباعي بأيّ ثلاثٍ من زواياه */
      if (it.t === 'decRulGame') { const b = it.want, D = `${b / 10}dcm`;
        return [`decr|${b}`, `decp|${b}`, `decc|${D}|cmm`, `decc|${b}cmm|dcm`, `decc|${b}mm|dcm`, `decc|${D}|mm`]; }
      if (it.t === 'decFenceGame') { const P = it.pieces, n = P.length, goal = it.fence - (it.fixed || 0), out = [], m2 = v => `${v / 100}dm`;
        for (let m = 1; m < 1 << n; m++) { const S = P.filter((_, i) => m >> i & 1); if (S.reduce((a, b) => a + b, 0) !== goal || (it.fixed && S.length !== 1)) continue;
          const A = it.fixed ? [it.fixed, ...S] : S; if (A.length === 2) out.push(`decx|${m2(A[0])}|+|${m2(A[1])}`, `decx|${m2(A[1])}|+|${m2(A[0])}`); }
        if (it.fixed) out.push(`decx|${m2(it.fence)}|-|${m2(it.fixed)}`, `decx|${m2(it.fence)}|-|${m2(goal)}`);
        (it.forms || []).forEach((f, i) => { if (f === 'mc') out.push(`decc|${Math.floor(P[i] / 100)},${P[i] % 100}pair|dm`); }); return out; }
      if (it.t === 'asMissGame') { const a = it.right ? 90 : it.a, b = it.b, c = 180 - a - b, T = [a, b, c].sort((x, y) => x - y); return [`tmiss|${[a, b].sort((x, y) => x - y)}`, `tmiss|${[a, c].sort((x, y) => x - y)}`, `tmiss|${[b, c].sort((x, y) => x - y)}`, `tposs||${T}`]; }
      if (it.t === 'dqCarpGame') { const L = Math.round(Math.sqrt(it.a * it.a + it.b * it.b) * 10) / 10; return [`dqj|${L}|${L}|${it.a}|${it.b}`]; }   /* S3-U2: المستطيل الذي يُدفع إليه */
      if (it.t === 'slantLandGame') return it.perim ? [`par|perim|${it.b}|${it.s}`] : [];   /* S3-U3: والسياج */
      if (it.t === 'farmTrapGame') return [`trapp|${it.a}|${it.b}|${it.h}|${it.off ?? ''}|${it.rot || 0}`];   /* S3-U4: القاعدتان والارتفاع من الأرض نفسها */
      if (it.t === 'kiteAreaGame') { const w = it.p == null && it.r == null ? Math.sqrt(2 * it.A) : 2 * it.A / (it.r == null ? it.p : it.r), P = it.p ?? w, R = it.r ?? w; return [`dga|${Math.min(P, R)}|${Math.max(P, R)}`]; }   /* الطائرة المضبوطة مسألة «مساحة بالقطرين» بأيّ قطرٍ ضُبط */
      if (it.t === 'planCutGame') { const P = it.fig === 'house' ? `tar|${it.w}|${it.hr}` : it.fig === 'trapRect' ? `trap|area|${Math.min(it.a, it.b)}|${Math.max(it.a, it.b)}|${it.h}` : `par|area|${it.b}|${it.h}`; return [P]; }   /* الجزء غير المستطيل مسألةٌ بنفسه */
      if (it.t === 'shipGame' || it.t === 'treasureGame') return [`cpl|${it.x}|${it.y}|`, `crd|${it.x}|${it.y}`, `cwh|${it.x}|${it.y}`];   /* والسؤال عن موضعها أيضاً (المراجع A لدفعة S3-U4/U5، 11 (ب)) */   /* S3-U5: النقطة نفسها تعييناً وقراءةً */
      if (it.t === 'travelGame') return [`cds|${it.b.join(',')}|${it.a.join(',')}`];   /* المحطتان بأيّ ترتيب */
      if (it.t === 'painterGame') return it.pts.flatMap(p => [`cpl|${p[0]}|${p[1]}|`, `crd|${p[0]}|${p[1]}`, `cwh|${p[0]}|${p[1]}`]);   /* كل رأسٍ نقطةٌ تُعيَّن */
      if (it.t === 'mirMagicGame') return it.pts.map(p => `xfd|${JSON.stringify(it.xf)}|${p.join(',')}`);   /* S3-U6: صورة كل رأسٍ نقطةً واحدة */
      if (it.t === 'trainGame') return [`xfd|${JSON.stringify({ k: 'tr', dx: it.b[0] - it.a[0], dy: it.b[1] - it.a[1] })}|${it.a.join(',')}`].concat(it.wagon ? [`xfd|${JSON.stringify({ k: 'tr', dx: it.b[0] - it.a[0], dy: it.b[1] - it.a[1] })}|${it.wagon.join(',')}`] : []);
      if (it.t === 'luckWheelGame') return [`rs|${it.k}|angle`];
      if (it.t === 'congCourtGame') return [`cj|${it.mv}|yn|${it.pts.map(p => p.join(',')).join(' ')}`];
      if (it.t === 'compassAimGame') return it.r ? [`dbl|${it.r}`] : [];
      if (it.t === 'stringGame') return ciPerimFam(it.r || it.d / 2);   /* الدائرة بنصف قطرها لا بطريقة عرضها (المراجع A لدفعة U6/U7، 4) */
      if (it.t === 'gardenGame') { const R = it.r || it.d / 2, A = Math.round(3.14 * R * R * 100) / 100; return ciPerimFam(R).concat([`cc|area|r|${R}`, `cc|area|d|${2 * R}`, `dg|${R}`, `cc|rad|A|${A}`], it.d ? [`half|${it.d}`] : []); }
      if (it.t === 'edgeHunterGame') return [`soh|${it.what === 'verts' ? 'verts' : 'edges'}|${new Set(it.dims).size === 1 ? 'cube' : 'box'}`];   /* S3-U8: كم يختفي خلف المجسّم */
      if (it.t === 'foldKeyGame') return it.solid.endsWith('Pyr') ? [`soc|${it.solid}|faces|`] : [`nopp|${it.solid}|${it.solid === 'box' ? sortD(it.dims || [4, 2, 3]) : ''}|${it.mark ?? (it.solid === 'box' ? 'top' : 0)}`];   /* والوجه المقابل للمعلَّم، أو أوجه الهرم */
      if (it.t === 'smartGiftGame') return it.boxes.filter(b => b[0] * b[1] * b[2] === it.V).map(b => `vol|${sortD(b)}`);   /* S3-U9: كل علبةٍ تسع العدد حجمٌ يُحسب */
      if (it.t === 'bandRecipeGame') { const g = (x, y) => y ? g(y, x % y) : x, u = g(it.a, it.c); return u !== it.a && u !== it.c ? [raqK([it.a, it.b], [u, it.b * u / it.a])] : []; }   /* S3-U10: والقسم الذي يبني الفرقة */
      if (it.t === 'lensGame') { const A = it.fig === 'tri' ? it.a * it.b / 2 : it.a * it.b; return [`ena|${A}|${it.k}`]; }   /* ومساحة المكبَّر */
      if (it.t === 'cityMapGame') return it.mode === 'place' ? [`scc|up|${it.real / (it.k || 10)}|${it.k || 10}`, ...(it.m2 ? [`scc|up|${it.m2}|${it.k || 10}`, `scc|down|${it.m2 * (it.k || 10)}|${it.k || 10}`] : [])] : it.mode === 'road' ? [`scc|down|${it.n * (it.k || 10)}|${it.k || 10}`] : [];   /* والتحويل نفسه بالاتجاه الآخر */
      if (it.t === 'areaMachineGame') { const v = it.room ? it.room[0] * it.room[1] : it.from === 'm2' ? it.v : it.v / 10000; return [`a2v|${v}`, ...(it.room ? [`a2cr|${[...it.room].sort((a, b) => a - b).join('x')}|m`] : [])]; }
      if (it.t === 'areaEngGame') { const k = it.fig === 'tri' ? 2 : 1, b = it.b ?? k * it.A / it.h, h = it.h ?? k * it.A / it.b; return [`mdim|${it.fig}|${it.A}|b|${b}`, `mdim|${it.fig}|${it.A}|h|${h}`]; }   /* المجهول بأيّ المعلومين */
      if (it.t === 'dqBalGame' && it.name) return [`dqm|${Math.abs(it.p - it.r) < .01 ? 'rect' : 'para'}|${it.p}|${it.r}`];
      if (it.t === 'dqPerpGame') { const k = (it.s ?? .5) !== .5 ? 'kite' : Math.abs(it.p - it.r) < .01 ? 'square' : 'rhom'; return [`dqm|${k}|${it.p}|${it.r}`, `dqp|perp|${k}|${it.p}|${it.r}|`]; }   /* والشكل نفسه بسؤال «هل قطراه متعامدان؟» */
      if (it.t === 'asCourt') { const D = it.degs; return [0, 1, 2, 3].map(h => `qmiss|${D.filter((_, i) => i !== h).sort((x, y) => x - y)}`).concat([`tposs||${[...D].sort((x, y) => x - y)}`]); }
      if (it.t === 'c5Line') return [...(it.pt ? [] : [`c4e|${it.m},${it.i0}`]), `c4p|int|${it.m},${it.i0}`];
      if (it.t !== 'c9Trs') return []; const V = ([x, y]) => [-x, y], H = ([x, y]) => [x, -y], eq = (a, b) => a[0] === b[0] && a[1] === b[1], out = [];
      for (const [k, f, g] of [['refV', V, H], ['refH', H, V]]) { const q = f(it.p); if (eq(q, it.goal)) out.push(`c9p|${it.p}|${k}`); else if (!eq(q, it.p) && eq(g(q), it.goal)) out.push(`c9p|${it.p}|${k}`, `c9p|${q}|${k === 'refV' ? 'refH' : 'refV'}`); } return out; }),
    c9TwoMirrorShow: () => ['c9p|3,1|refV', 'c9p|-3,1|refH', 'c9p|3,1|rot180', 'c9c|3,1|["refV","refH"]|img', 'c9c|one|rot180', 'c9c|order|["refV",["tr",3,0]]'],
    c9CityShow: () => ['c9d|[[3,1],[5,1],[5,3],[4,4],[3,3]]|refV', 'c9n|[[3,1],[5,1],[5,3],[4,4],[3,3]]|refV', 'c9d|[[4,-1],[5,-1],[5,-3],[4,-3]]|rot90', 'c9n|[[4,-1],[5,-1],[5,-3],[4,-3]]|rot90'],
    c7CylShow: () => ['c7cyl|2|10', 'c7cyl|5|5'], c7NetShow: c => c.hook ? [] : ['c7a|sa|2|10', 'c7a|len|2', 'c7a|lat|20'], c7SphereShow: () => ['c7sph|3'],
    c7LiterShow: () => ['c7c|L|1', 'c7c|m3|1|L', 'c7c|m3|1|cm3'],
    c8BisBuild: c => [`c8h|${c.deg || 60}`], c8SimShow: () => ['c8r|3,4|5|3/5'], c8SurveyShow: c => c.mapOnly ? [] : ['c8y|10|45', 'c8y|10|30'],
    c4CityShow: c => c.mapOnly ? [[-3, 2], [1, -1], [-3, -2], [2, 3]].flatMap(c4Pt) : [...[[-3, 2], [1, -1], [-3, -2], [2, 3]].flatMap(c4Pt), c4dK([-3, 2], [1, -1]), c4sK([-3, 2], [1, -1]), 'c4e|1,1', 'c4e|-1,5', 'c4pp|1', 'c4pp|-1'],
    ci4ChordHook: () => ['c6c|chord|200', 'c6c|diam|200'], ci4TanHook: () => ['c6t|sec|90'], ci4TanShow: () => ['c6t|sec|90', 'c6t|tan|90', 'c6t|out|90'],
    ci4InscHook: c => [`c6g|${c.cen || 80}|90`],
    ci4InscShow: () => ['c6g|100|60', 'c6g|100|130', 'c6g|180'],
    ci4SectorShow: c => [`c6s|area|${c.ang || 90}||100|`], ci4GardenShow: c => c.mapOnly ? [] : ['c6s|arc|90|||5', 'c6s|area|90|||5'],
    ladderShow: c => [['pyl|5|3', 'pyl|5|4', 'pyh|3,4'], ['pyl|10|6', 'pyl|10|8', 'pyh|6,8'], []].slice(c.from || 0, c.to ?? 3).flat(),
    projTable: c => c.facts || [],
    polyTable: () => [3, 4, 5, 6].flatMap(n => [`ptr|${n}`, `psm|${n}`, `pfpic|poly|${n}|1`]),
    regExShow: () => ['prg|6|in', 'prg|6|ex', 'pfpic|poly|6|0'],
    trapShow: () => ['itp|70|base', 'itp|70|top', 'pfpic|trap|70|1', 'pfpic|trap|70|0'],
    /* S3-U8..U10 (قبل مراجعة بوابتيها، D286 (4)) */
    soHook: () => ['soc|cube|faces|4,4,4'], soEdgesShow: () => ['soc|cube|edges|4,4,4', 'soc|cube|verts|4,4,4'],
    /* وجدول أويلر بأعداده (المراجع A لبوابة S3-U8/U9، 3) */
    eulerShow: () => ['cube', 'triPyr', 'sqPyr'].flatMap(s => ['faces', 'edges', 'verts'].map(a => `soc|${s}|${a}|${s === 'cube' ? '4,4,4' : ''}`)),
    boxHook: () => ['sok|3,6,8|'], boxShow: () => ['sok|3,6,8|', ...['front', 'top', 'right'].flatMap(f => [`sop|8|3|6|${f}|opp`, `sop|8|3|6|${f}|equal`])],
    netShow: () => [[[1, 0], [0, 1], [1, 1], [2, 1], [3, 1], [1, 2]], [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]], [[0, 0], [1, 0], [2, 0], [3, 0], [4, 0], [2, 1]], [[0, 0], [1, 0], [0, 1], [1, 1], [2, 1], [1, 2]]].map(n => `net|${netCanon(n)}`),
    wrapHook: () => ['soa|2,3,4'], saShow: () => ['soa|2,3,4', 'soa|3,3,3'],
    viewsShow: () => ['front', 'side', 'top'].map(v => `sov|4|2|3|${v}`), giftShow: () => ['soa|3,4,6', ...['front', 'side', 'top'].map(v => `sov|6|3|4|${v}`)],
    voHook: () => ['vol|2,3,4'], voFillShow: () => ['vol|2,3,4'], voToMul: () => ['vol|2,3,4'], voVsArea: () => ['vol|2,2,3', 'soa|2,2,3'],
    voSumHook: () => ['vol|3,4,5'], voMulShow: () => ['vol|3,4,5', 'vol|3,3,3'], voSameShow: () => ['vol|2,3,4', 'vol|1,4,6', 'soa|2,3,4', 'soa|1,4,6'], treasureShow: s => s.setup ? [] : ['vol|4,5,6', 'vol|3,4,10', 'soa|4,5,6'],
    /* S3-U10: أمثلة المشاهد بأعدادها وصورها (المراجع A لبوابة S3-U10، 6): كل زوجين من نسب الجدول، والتكبير وحسابه، والمقياس في الاتجاهين */
    raHook: () => [raqK([2, 6], [1, 3]), rapicK({ ra: [2, 6] }), rapicK({ ra: [1, 3] })],
    raShow: () => [[[2, 6], [1, 3]], [[2, 6], [4, 12]], [[1, 3], [4, 12]]].map(([p, q]) => raqK(p, q)).concat([rapicK({ ra: [2, 6] }), rapicK({ ra: [1, 3] }), rapicK({ ra: [4, 12] })]),
    raTableShow: () => { const C = [[1, 3], [2, 6], [3, 9], [4, 12]], o = []; C.forEach((p, i) => C.slice(i + 1).forEach(q => o.push(raqK(p, q)))); return o; },
    raFracShow: () => [[[1, 3], [2, 6]], [[1, 3], [4, 12]], [[2, 6], [4, 12]]].map(([p, q]) => raqK(p, q)),
    enHook: () => ['end|2,2|2', 'ena|2|2', rapicK({ en: { fig: 'tri', a: 2, b: 2 } })], enSqShow: () => ['end|2,2|2', 'ena|4|2', rapicK({ en: { fig: 'sq', a: 2, b: 2 } })],
    enTriShow: () => ['end|1,2|3', 'ena|1|3', rapicK({ en: { fig: 'tri', a: 1, b: 2 } })],
    scShow: () => ['scc|down|6|3', rapicK({ sc: 3 })], scUpShow: () => ['scc|up|5|3', rapicK({ sc: 3, n: 5 })], scDownShow: () => ['scc|down|6|3'],
    roomShow: () => [],
    /* S3-U1: أشكال «محدّب أم مقعّر» المعروضة، وجولات البلاط (المراجع A لبوابة S3-U0/U1، 2 و3) */
    convexShow: s => (s.polys || ['tri', 'hex', 'arrow', 'ell']).map(k => `cvx|${k}`),
    tessShow: s => (s.rounds || [[3, 6], [4, 4], [6, 3], [5, 3]]).filter(([n]) => n !== 5).map(([n, c]) => `tposs|T|${Array(c).fill(180 - 360 / n).join(',')}`),
    /* S3-U0: ما يعرضه الإشعال والاكتشاف بأعداده (المراجع A لبوابة S3-U0/U1، 2: «كتبت فوضى 5.08» و«2.5 م أم 2.35 م» عادا في الاختبار) */
    decHook: s => { const b = s.mm || 58, v = Math.floor(b / 10) + (b % 10) / 100; return [`lenpic|${v}dcm`, `decr|${b}`]; },
    decCmpHook: () => ['lenpic|2.5dm|2.35dm', 'lenpic|2.35dm|2.5dm', 'deccmp|2.35dm,2.5dm'],
    decTenths: () => ['decp|74', 'lenpic|7.4dcm', 'lenpic|5.8dcm'],
    decMeter: s => (s.rows || [[1, 50], [2, 35], [3, 5]]).flatMap(([m, c]) => [`lenpic|${(m * 100 + c) / 100}dm`, `decc|${m},${c}pair|dm`, `decc|${(m * 100 + c) / 100}dm|pair`]),
    decCalcShow: s => (s.rows || [[[5.4, 'dcm'], '+', [3.3, 'dcm']], [[8.3, 'dcm'], '-', [2.7, 'dcm']], [[1.2, 'dm'], '+', [2.45, 'dm']]]).map(([a, op, b]) => `decx|${a.join('')}|${op}|${b.join('')}`),
    recallRoads: s => [`road|${s.st ?? 1}|${s.v || 0}`, `roadpic|${s.st ?? 1}|${s.v || 0}`],
    recallMid: s => [`midj|${s.l || 4}|${s.r || 4}`, `midjpic|${s.l || 4}|${s.r || 4}`],
    foldStrip: s => [`half|${s.len || 8}`, `mid|${s.len || 8}`],
    recallRay: s => [`gname|${s.kind || 'ray'}|${s.pts || 'up'}|${s.from || 'a'}${s.to || 'b'}`],
    recallCol: s => [`colj|${s.ang || 15}|${s.off || 0}`],
    roadMap: () => ['mid|6', 'half|6', 'rulseg|6'],
    extendShow: s => [`meet|${s.kind || 'conv'}|${s.rot || 0}|${s.dv || 0}`], distShow: s => [`pgap|${s.d || 3}|h|1`, `pseg|${s.d || 3}|210`], recallParaGrid: s => [`pgap|${s.d || 3}|h|1`, `pgpic|${s.d || 3}`],
    shoreShow: s => [`shore|${s.ix || 150}`, `shorepic|${s.ix || 150}`], recallShore: s => [`shore|${s.ix || 150}`, `shorepic|${s.ix || 150}`], recallPair: s => [`pair|${s.kind || 'para'}|${s.rot || 0}|${s.ang || ''}`],
    perpShow: () => ['corner|90|0', 'pair|perp|0|'],
    nameShow: s => { const nm = s.nm || ['a', 'b', 'j']; return [`angn|${nm[1]}|${[nm[0], nm[2]].sort().join('')}`]; }, cornerCompare: s => (s.degs || [50, 90, 130]).map(d => `angk|${d}|0`), protSteps: s => [`prot|${s.deg || 120}|r`, `protpic|${s.deg || 120}|r`],
    angDrawShow: s => [`angd|${s.deg}`], estimateShow: s => [`ange|${s.deg}`], recallProt: s => [`prot|${s.deg || 120}|${s.side || 'r'}`, `protpic|${s.deg || 120}|${s.side || 'r'}`], recallTurn: s => [`tdeg|${s.turns || 1}|0`],
    recallAngle: s => [`angk|${s.deg || 60}|${s.rot || 0}`, `angpic|${s.deg || 60}|${s.rot || 0}`], degreeDisc: () => ['tdeg|1|0', 'tdeg|2|0', 'tdeg|4|0'], cakeSlice: s => [`rfx|${s.deg || 60}`],
    compassTurns: () => [1, 2, 3, 4].map(q => `cmpt|n|${q}|1`), recallRose: s => s.face ? [`cmpf|${s.face}|`] : [],
    /* S2-U4: ما يعرضه المشهد بجوابه، بمفتاح الشكل بعد التشابه C() وبلا دوران (كبنود U4) */
    polyRules: s => (s.keys || ['tEq2', 'nCircle', 'nOpen', 'nStar', 'r5', 'nCurve2']).map(k => `plyis|${C(k)}`), polyParts: s => [`plycnt|${C(s.k || 'i5h')}`],
    triMeasure: s => (s.keys || ['tEq2', 'tIsoA2', 'tScaA2']).map(k => `tri|${s.by || 'side'}|${C(k)}`),
    adjOppShow: s => ['oppSide', 'adjSide', 'oppAng', 'adjN', 'oppN'].map(a => `qopp|${a}|${C(s.k || 'qRect')}|0`),
    quadChecks: s => [`qchk|par|${C(s.k)}`, `qchk|right|${C(s.k)}`, `qname|${C(s.k)}`], squareTilt: s => [`qname|${C(s.k || 'qSq')}`],
    diagShow: s => [s.k || 'qRect', ...(s.k2 ? [s.k2] : [])].flatMap(k => [`diagd|${C(k)}`, `diagn|${C(k)}`]), famBuild: () => ['qPara', 'qRect', 'qRhom2', 'qSq', 'qTrap', 'qKite'].map(k => `fam|${C(k)}`),
    polyNames: s => (s.keys || ['r5', 'r6', 'r8']).flatMap(k => [`pname|${C(k)}`, `plycnt|${C(k)}`]), regularShow: s => (s.keys || ['qSq', 'qRect', 'qRhom']).map(k => `reg|${C(k)}`),
    concaveShow: s => [`concv|${C(s.k || 'c5')}`], trominoes: () => ['mino|3'], composeShow: s => (s.order || ['rect', 'para', 'kite']).map(f => `qname|${C({ rect: 'cRect', para: 'cPara', kite: 'cKite', tri: 'cTri' }[f])}`),
    cutRect: () => [`parts|${C('qRect2')}|[[0,2]]`], sqBuild: () => [`parts|${C('qSq')}|[[0,2]]`, `parts|${C('qSq')}|[[0,2],[1,3]]`],   /* المستطيل المرسوم 140×96 */
    polyCity: () => ['qSq', 'qRect2', 'r6', 'r8', 'qKite'].flatMap(k => [`pname|${C(k)}`, `reg|${C(k)}`]),
    /* S2-U6 */
    tapeIntro: () => ['tape|85|cm'], kmWalk: () => [], unitTable: s => (s.pics || ['ant', 'pencil', 'door', 'road']).map(k => `unit|${k}`), convTable: () => ['conv|1m|cm', 'conv|2m|cm', 'conv|3m|cm', 'conv|1m|mm'],
    mcSplit: s => [`mc|${s.cm || 235}|toMC`], cmpShow: s => [`lcmp|${[(s.a || [2, 'm']).join(''), (s.b || [150, 'cm']).join('')].sort().join(',')}`], addWorked: s => [`lcalc|${(s.a || [2, 40]).join('.')}|${s.op || '+'}|${(s.b || [1, 80]).join('.')}`],
    roundShow: s => [`lround|${(s.v || [2, 40]).join('.')}`].concat(s.b ? [`lsense|${[(s.v || [2, 40]).join('.'), s.b.join('.')].sort().join('+')}`] : []), refsShow: s => (s.refs || ['finger', 'pencil', 'door']).map(k => `est|${k}`), roomPlan: () => [],
    /* S2-U8 */
    chaosCake: () => [], frFoldStrip: () => [], partNames: () => ['pn|circle2', 'pn|circle3', 'pn|circle4'], readFrac: s => [`frd|circle|${s.a || 3}/${s.n || 8}`], unitWhole: () => [], halfWays: () => [], bigSmall: () => ['wr|1/2'],
    lineIntro: () => [], spacesNotMarks: s => [`lr|1/${s.b || 4}`], foldEqv: () => [], gridEqv: () => [], frCmpShow: s => (s.pairs || [[[3, 8], [5, 8]]]).map(([a, b]) => `fcmp|${[a.join('/'), b.join('/')].sort().join(',')}`), wall12: () => ['fcmp|2/3,3/4'],
    cookieShare: s => [`sf|${s.n || 12}|${s.a || 1}/${s.b || 4}`], partyCake: () => [], recallFrac: () => [],
    /* S2-U7 */
    stringAround: () => [], gridBorder: s => [`pg|${gridKey(s.rows || ['####', '####', '##..'])}`], perimShow: s => s.sq ? [`rp|${rectKey(s.w || 5, s.w || 5)}|cm`] : [`rp|${rectKey(s.w || 5, s.h || 3)}|cm`].concat(s.area ? [`ra|${rectKey(s.w || 5, s.h || 3)}|cm`] : []),
    tileCover: s => [`ac|${gridKey(s.rows || ['####', '###.', '##..'])}`], halfShow: s => [`ae|${gridKey(s.rows || ['b##c', '####', 'a##d'])}`], rowsCols: s => [`ra|${rectKey(s.w || 4, s.h || 5)}|cm`],
    lTwoWays: s => [`ca|${gridKey(s.rows || ['######', '######', '####..', '####..'])}`], lPerimShow: s => [`cp|${gridKey(s.l || ['######', '######', '####..', '####..'])}`, `cp|${gridKey(s.u || ['######', '######', '##..##', '##..##'])}`],
    sameTables: () => [], fenceOrTile: s => (s.sits || ['fence', 'tiles']).map(k => `pa|${k}|kind|cm`), m2Show: s => [`ra|${rectKey(s.w || 3, s.h || 2)}|m`],
    /* S2-U9 */
    tolShow: () => [69, 70, 71, 73].map(d => `acc|len|70|${d}`), rectSteps: s => [`rd|dims|${s.w || 7},${s.h || 4}`, `rcheck|${s.w || 7}x${s.h || 4}|90|`], sasShow: s => [`sas|${s.ab || 6}|${s.ac || 5}|${s.deg || 50}`],
    circleParts: () => ['cpp|center', 'cpp|radius|35', 'cpp|diameter|160'], equiShow: s => [`sss|${s.side || 5}|${s.side || 5},${s.side || 5}`], sssShow: s => (s.sets || [[5, 4, 3], [7, 3, 2]]).map(x => `te|${[...x].sort((a, b) => b - a).join(',')}`),
    hexShow: s => [`hx|${s.r || 4}`], recallComp: s => s.part ? [s.part === 'center' ? 'cpp|center' : `cpp|${s.part}|${s.part === 'radius' ? 35 : 160}`] : s.tri ? [`te|${[...s.tri].sort((a, b) => b - a).join(',')}`] : [],
    recallPerim: s => [`pg|${gridKey(s.rows || ['####', '####'])}`], recallArea: s => s.w ? [`ra|${rectKey(s.w, s.h)}|${s.unit || 'cm'}`] : [`ac|${gridKey(s.rows || ['###', '###'])}`],
    recallTape: s => [`tape|${s.len || 75}|cm`], recallConv: s => [`conv|${(s.v || [2, 'm']).join('')}|${s.to || 'cm'}`], recallCalc: s => [`lcalc|${(s.a || [1, 60]).join('.')}|${s.op || '+'}|${(s.b || [1, 50]).join('.')}`], recallUnit: s => (s.pics || ['ant', 'pencil', 'door', 'road']).map(k => `unit|${k}`),
    /* S2-U5: الشكل بعد التشابه C() والخطّ (الرؤوس أو الزاوية)، والشبكة بمحورها ونقاطها */
    lakeHook: () => [], mirrorDist: s => [`img|v|5|${JSON.stringify([s.p || [2, 3]])}`], pinFold: s => [`axis|${C(s.k || 'qRect')}|*`], axPerpShow: s => [`img|v|5|${JSON.stringify([s.p || [2, 2]])}`],
    checkWays: s => [`axis|${C(s.k || 'tIsoA')}|*`, `axn|${C(s.k || 'tIsoA')}`], trapIntro: s => (s.keys || ['qTrap', 'qTrap2']).map(k => `trleg|${C(k)}`),
    foldTable: s => (s.keys || ['tEq', 'tIsoA', 'tScaA']).flatMap(k => [`axn|${C(k)}`, `axis|${C(k)}|*`]), regularAxes: s => (s.keys || ['tEq', 'qSq', 'r5', 'r6']).flatMap(k => [`axn|${C(k)}`, `axis|${C(k)}|*`]), slantAxes: s => (s.figs || [['qSq', 30], ['qRhom', 20]]).flatMap(([k]) => [`axn|${C(k)}`, `axis|${C(k)}|*`]),
    axGridWorked: s => [`img|${s.ax || 'v'}|${JSON.stringify(s.a ?? 5)}|${JSON.stringify(s.pts)}`], turnPaper: s => [`img|d|[3,1]|${JSON.stringify(s.pts || [[2, 3], [1, 4]])}`],
    worldTour: s => (s.pics || ['butterfly', 'starfish', 'star8']).map(k => `axn|${k}`), nearLeaf: () => ['axn|leaf'], letterStyles: s => (s.pairs || [['kufiBa', 'handBa']]).flatMap(p => p.map(k => `axn|${k}`)),
    recallAxis: s => [`axis|${C(s.k || 'tIsoA')}|*`], recallImg: s => [`img|${s.ax || 'v'}|${JSON.stringify(s.a ?? 5)}|${JSON.stringify(s.pts || [[2, 3]])}`], recallCount: s => [`axn|${C(s.k || 'qRect')}`], recallWorld: s => [`axn|${s.pic || 'butterfly'}`],
    recallPoly: s => [`pname|${C(s.k || 'r5')}`, `qname|${C(s.k || 'r5')}`, `plycnt|${C(s.k || 'r5')}`, ...(s.measure || s.angles ? [`reg|${C(s.k || 'r5')}`] : [])],
    angleCity: () => ['prot|110|l', 'prot|70|r', 'prot|40|r', 'prot|90|r', 'prot|140|l', 'angk|110|0', 'angk|70|0', 'angk|40|0', 'angk|90|0', 'angk|140|0'], sidesShow: () => ['side|rectF|par|ab', 'side|rectF|par|jd', 'side|rectF|perp|ab', 'side|rectF|perp|bj'], streetMap: () => ['pdraw|2|h|1', 'pturn|0|45', 'shore|120'],
    shelvesWalk: s => Array.from({ length: Math.max(0, s.n - 1) }, (_, i) => `part|${s.n}|${s2(i + 1, s.n - i - 1)}`),
    mailExplore: s => (s.boxes || []).map(b => `digitMatch|${b.n}`),
    takeHook: s => [`sub|${s.a}|${s.b}`],
    towersPredict: s => [`compare|${s2(s.a || 4, s.b || 6)}`],
    spread: s => [`same|${s.n || 5}|0`],
    towerBuild: s => [`buildTo|${s.goal}|0`],
    traceIntro: s => (s.digits || []).map(d => `trace|${d}`),   /* تتبّع الرقمين في الاكتشاف (الفحص المستقل الرابع) */
    /* S1-U3: ما يعرضه المشهد بجوابه على الطريق، والطابور الذي تُنقل فيه الشارة */
    roadChaosHook: s => [`walk|${s.a}|${s.b}`], chaosSkipBack: s => [`walk|${s.a}|${s.b}`], jumpChaosHook: s => [`jump|${s.a}|${s.n}`], chaosSubForward: s => [`jump|${s.a}|${-s.n}`],
    roadCountChaos: s => (s.legs || [[s.from, s.to]]).flatMap(([from, to]) => { const d = Math.sign(to - from), o = [`walk|${from}|${to}`]; for (let n = from; n !== to; n += d) o.push(`${d > 0 ? 'succ' : 'pred'}|${n}`); return o; }),
    queueBadge: s => [`line|${(s.members || []).length + 1}|last|`],
    /* ما يعرضه المشهد من مواضع بجوابها: أوامر «فرجار يقول»، والغطاء ينغلق أو لا، والكرة التي وضعتها فوضى فوق الصندوق ثم وضعها الطفل داخله */
    simonSays: s => (s.rounds || []).filter(r => r.want).map(r => `pos|place|chest|${r.want}`),
    lidCheck: () => ['pos|where|chest|in', 'pos|where|chest|on', 'pos|where|chest|beside'],
    chaosLid: () => ['pos|where|chest|on', 'pos|place|chest|in'],
    chaosTrainBadge: () => ['ord|tap|1'],
    mapChaosHook: s => s.lay.items.filter(i => i.k === 'bed').map(i => `map|put|bed|${i.col},${i.row}`),
    birdView: s => s.lay.items.map(i => `map|put|${i.k}|${i.col},${i.row}`),
    chaosSideDraw: s => s.lay.items.filter(i => i.k === 'table').map(i => `map|put|table|${i.col},${i.row}`),
    roadRace: s => { let n = s.start || 0; return (s.rolls || [2, 3, 1]).map(k => { const f = `jump|${n}|${k}`; n += k; return f; }); },
    /* S1-U4 */
    pencilHook: s => [`len|long|${s2n(s.lens)}|s|`], alignExplore: s => [`len|long|${s2n(s.lens)}|s|`], chaosEnds: s => [`len|long|${s2n(s.lens)}|s|`],
    wormRace: s => (s.rounds || []).map(r => `len|${r.ask || 'long'}|${s2n(r.lens)}|${(r.shift || []).some(Boolean) ? 's' : 'a'}|`),
    ballStoneHook: () => ['wt|beachBall,stone'], balanceLab: s => (s.pairs || []).map(p => `wt|${[...p].sort().join(',')}`), gardenBalance: s => (s.rounds || []).map(p => `wt|${[...p].sort().join(',')}`),
    chaosHeavyBadge: s => [`wt|${[s.big, s.small].sort().join(',')}`],
    /* الإشعال قياس بفراغات (لا يُعدّ فيه الطول)، والاكتشاف يضع المشابك ثم المكعبات ويعدّها، وفوضى تبدأ من الوسط فيكمل الطفل ويعدّ */
    gapsHook: s => [`ucheck|gap|clip|${s.n}`], clipLay: s => [`lay|clip|${s.n[0]}`, `meas|clip|${s.n[0]}`, `lay|cube|${s.n[1]}`, `meas|cube|${s.n[1]}`],
    spansTable: s => [`span|${s2(s.a, s.b)}`], chaosStartMid: s => [`meas|clip|${s.n}`, `ucheck|start|clip|${s.n}`],
    contractorBoard: s => { const c = { short: 0, same: 0, long: 0 }; for (const [k, len] of s.house) c[SPAN_CAT(len)]++; const n = ['short', 'same', 'long'].map(k => c[k]).join(',');
      return [...s.house.map(([k, len]) => `ssort|${k}|${len}`), ...(s.trans ? [`trans|${[...s.trans.pair].sort().join(',')}`] : []), `barb|${n}`, `bar|most|${n}|`, `bar|total|${n}|`, ...['short', 'same', 'long'].flatMap(a => ['short', 'same', 'long'].map(b => `bar|more|${n}|${a}>${b}`))]; },
    chaosBars: s => [`bar|most|${s.counts.join(',')}|`],
    rodMaker: s => [`teen|read|${s.n}`, ...(s.show || []).map(m => `teen|read|${m}`)], teenWrite: s => [`teen|read|${s.n}`],
    rodFactory: s => (s.stops || []).map(m => `teen|read|${m}`), chaos31: s => [`teen|read|${s.n}`],
    fingersHook: s => [`friend|${s.fold}`], frameFriends: s => [`friend|${s.n}`, ...Array.from({ length: 9 }, (_, i) => `friend|${i + 1}`)], completeFrame: s => (s.rounds || []).map(r => `friend|${10 - r.need}`), chaosFrame: s => [`friend|${s.a}`],
    countAllHook: s => [`add|${s2(s.a, s.b)}`], makeTenLab: s => [`add|${s2(s.a, s.b)}`, `sub|${s.a + s.b}|${s.b}`], tenBus: s => (s.rounds || []).map(r => `add|${s2(r.a, r.b)}`), chaosTakeMore: s => [`add|${s2(s.a, s.b)}`],
    unitStrip: s => [`meas|strip|${s.n}`],
    recallU4: s => { const P = s.pic || {}; if (P.kind === 'len') return [`len|long|${s2n(P.lens)}|a|`]; if (P.kind === 'weigh') return [`wt|${[P.a, P.b].sort().join(',')}`]; if (P.kind === 'meas') return [`meas|${P.unit || 'clip'}|${P.n}`];
      if (P.kind === 'span') return [`span|${s2(P.a, P.b)}`]; if (P.kind === 'teen') return [`teen|read|${P.n}`]; if (P.kind === 'frame') return [`friend|${P.a}`]; if (P.kind === 'board') return [`bar|most|${P.counts.join(',')}|`]; return []; },
    recallPic: s => { const P = s.pic || {}; const pk = a => /^beside/.test(a || '') ? 'beside' : a;
      if (P.kind === 'pos') return (P.put || []).map(([th, at]) => `pos|where|${P.ref}|${pk(at)}`); if (P.kind === 'road') return [`jump|${P.a}|${P.n}`];
      if (P.kind === 'train') return [`ord|tap|${P.k}`];
      if (P.kind === 'robot') return [`robot|${P.prog.join('')}|{}`]; if (P.kind === 'map') return P.lay.items.map(i => `map|put|${i.k}|${i.col},${i.row}`); return []; },
  };
  SCENE_FACTS.items = s => s.stage === 'game' ? SCENE_FACTS.motion(s) : [];   /* بنود مشهد اللعبة (المحكمة): «والرباعي بأيّ ثلاثٍ من زواياه» يُحرس كالحركية (المراجع B لدفعة ألعاب S3-U0/U1، 7) */
  const STEP_FACTS = grp => { const out = []; const T = [];
    for (const s of grp) { if (!s || typeof s !== 'object') continue;
      if (Array.isArray(s.sentence)) { const [a, op, b] = s.sentence; const f = opFact(op, a, b); if (f) out.push(f); }
      if (Array.isArray(s.towers)) T.push(...s.towers.map(x => x[0]));
      if (Array.isArray(s.towers2)) for (const [k, , , base] of s.towers2) if (base != null) out.push(`add|${s2(base, k)}`);
      if (Array.isArray(s.card)) out.push(`digitMatch|${s.card[2]}`); }
    if (grp.some(s => s && s.pair) && T.length >= 2) out.push(`compare|${s2(T[0], T[1])}`);
    return out; };
  /* ما يرسمه المشهد بنفسه (لا من بياناته) من أشياء لها مولّد: عجلات العربتين في الإشعال، وبابا الزرافة. لكل مشهد في الكود سطر هنا (ولو فارغاً)، فلا يُضاف مشهد يرسم شيئاً دون أن يراه الفحص */
  const SCENE_DRAWS = { cartsRace: [['wheel', 'cls']], giraffeDoors: [['door', 'cls']] };
  const SCENE_NONE = ['items', 'motion', 'c9RefShow', 'c9RotShow', 'c9ProtHook', 'c9ProtShow', 'c9TwoMirrorShow', 'c9CityShow', 'c4Hook', 'c4QuadShow', 'c4SignShow', 'c4DistShow', 'c4SlopeShow', 'c4LineHook', 'c4LineShow', 'c4CheckShow', 'c4CityShow', 'c4PerpShow', 'ci4ChordHook', 'ci4TanHook', 'ci4TanShow', 'ci4InscHook', 'ci4InscShow', 'ci4SectorShow', 'ci4GardenShow', 'material', 'lines', 'projTable', 'cityTable', 'a2CmpShow', 'decCalcShow', 'decRecap', 'asRecap', 'protCheck', 'dqTable', 'mdShow', 'paraShow', 'orderShow', 'landTable', 'cakeTable', 'bestFarm', 'twoRightHook', 'tearCorners', 'sizeSum', 'missingShow', 'arrowHook', 'convexShow', 'quadSplit', 'concaveSum', 'concaveTriHook', 'tessShow', 'isoFold', 'decHook', 'decTenths', 'decCmpHook', 'decMeter', 'frameHook', 'carpenterShow', 'midShow', 'dqPerpShow', 'familyShow', 'dqClaimHook', 'pumpHook', 'perpDist', 'heightShow', 'paraCut', 'frameArea', 'triDouble', 'landProject', 'htClaim', 'trapHook', 'trapCopies', 'diagHook', 'rhombFour', 'rectCounter', 'houseHook', 'compShow', 'm2Hook', 'm2Cover', 'tileShow', 'hallProject', 'coordHook', 'axesShow', 'orderHook', 'readShow', 'distHook', 'vertexHook', 'shapeShow', 'cityMap', 'coDistShow', 'mirrorHook', 'refShow', 'trHook', 'trShow', 'rotHook', 'rotShow', 'rsHook', 'rsShow', 'congHook', 'congShow', 'tileShow2', 'triDetShow', 'circHook', 'compassShow', 'piHook', 'ciStringShow', 'piShow', 'archShow', 'areaHook', 'discShow', 'boundShow', 'ciDoubleShow', 'gardenShow', 'soHook', 'soFacesShow', 'soEdgesShow', 'eulerShow', 'boxHook', 'boxShow', 'netHook', 'netShow', 'wrapHook', 'saShow', 'viewHook', 'viewsShow', 'giftShow', 'voHook', 'voFillShow', 'voVsArea', 'voToMul', 'voSumHook', 'voMulShow', 'voSameShow', 'treasureShow', 'raHook', 'raShow', 'raTableShow', 'raFracShow', 'enHook', 'enSqShow', 'enTriShow', 'enRuleShow', 'scHook', 'scShow', 'scUpShow', 'scDownShow', 'roomShow', 'arHook', 'arCompShow', 'arCrossShow', 'arVertShow', 'arTransShow', 'arCorrShow', 'arAltShow', 'arBridgeShow', 'pfHook', 'pfPicHook', 'pfTriShow', 'pfVertShow', 'pfAltShow', 'ineqShow', 'ineqProof', 'polyShow', 'polyTable', 'regExShow', 'trapShow', 'cgHook', 'sssBuild', 'cgSasShow', 'simShow', 'quadProof', 'quadFamily', 'cgPerpShow', 'pyHook', 'pySqShow', 'pyPumpShow', 'ladderShow', 'ci4ChordShow', 'ci4TwoTanShow', 'ci4ArcShow', 'c7CylHook', 'c7CylShow', 'c7NetShow', 'c7ThirdShow', 'c7SphereShow', 'c7LiterShow', 'c7TankShow', 'c8BisHook', 'c8BisBuild', 'c8PbHook', 'c8PbBuild', 'c8TrigHook', 'c8SidesShow', 'c8TableShow', 'c8SimShow', 'c8TanShow', 'c8SurveyShow', 'c8BiruniShow', 'c9MirrorHook', 'c9RotHook', 'steps', 'trace', 'roofFit', 'countModel', 'chaosDouble', 'houseMatch', 'compareAlign', 'scatterHook', 'huntSort', 'spread', 'mailHook', 'mailExplore', 'digitCards', 'traceIntro', 'robot', 'reviewCards', 'stoneHook',
    'bagFeel', 'pushLab', 'poses', 'faceLab', 'coneRoll', 'cylRoll', 'towersPredict', 'paperPush', 'stampLab', 'towerBuild', 'mosque', 'takeHook', 'facesCount', 'roomHunt', 'feelBox', 'shelvesWalk',
    'simonSays', 'lidCheck', 'chaosLid', 'queueBadge', 'queueSwap', 'trainOrdinals', 'chaosTrainBadge', 'ribbonHook', 'bodyMoves', 'robotIntro', 'chaosTurn', 'mapChaosHook', 'birdView', 'chaosSideDraw',
    'roadChaosHook', 'roadListen', 'roadCountChaos', 'chaosSkipBack', 'jumpChaosHook', 'roadRace', 'chaosSubForward', 'recallPic', 'queueOrdinals',   /* S1-U3: أشياؤها رسوم المواضع لا مولّدات */
    'pencilHook', 'alignExplore', 'wormRace', 'chaosEnds', 'ballStoneHook', 'balanceLab', 'gardenBalance', 'chaosHeavyBadge', 'gapsHook', 'clipLay', 'spansTable', 'chaosStartMid', 'mixedHook', 'contractorBoard', 'chaosBars',
    'rugHook', 'rodMaker', 'teenWrite', 'rodFactory', 'chaos31', 'fingersHook', 'frameFriends', 'completeFrame', 'chaosFrame', 'countAllHook', 'makeTenLab', 'tenBus', 'chaosTakeMore', 'unitStrip', 'recallU4',
    'rhythmHook', 'patRead', 'patWorked', 'chaosPattern', 'recallPat', 'chaosGuess', 'patCircle', 'patSoundLab', 'chaosLoops', 'patHunt', 'skipBeads', 'skipWorked', 'chaosPairs', 'recallSkip', 'gridHook', 'gridGuide', 'gridWorked', 'chaosGrid', 'recallGrid', 'handsHook',
    'foldShow', 'foldLab', 'halfScene', 'chaosHalf', 'recallSym', 'foldWays', 'lineWorked', 'chaosFold', 'gridLab', 'doubleShow', 'doubleWorked', 'chaosWing', 'chaosDbl', 'paintFold', 'recallMir',
    'doorHook', 'sticksAngle', 'turnShow', 'nameShow', 'cornerCompare', 'doorStraight', 'degreeDisc', 'clockTwins', 'cakeSlice', 'protIntro', 'protSteps', 'angDrawShow', 'estimateShow', 'compassIntro', 'compassTurns', 'angleCity', 'recallAngle', 'recallKinds', 'recallProt', 'recallTurn', 'recallRose',   /* S2-U3 */
    'chaosCake', 'frFoldStrip', 'partNames', 'readFrac', 'unitWhole', 'halfWays', 'bigSmall', 'lineIntro', 'spacesNotMarks', 'foldEqv', 'gridEqv', 'frCmpShow', 'wall12', 'cookieShare', 'partyCake', 'recallFrac',   /* S2-U8 */
    'calcCheck', 'geoCheck', 'finalCheck', 'finalResult',   /* إحماء الحساب والتشخيص الهندسي والتقييم الختامي */
    'chaosRect', 'drawLevels', 'tolShow', 'setSqShow', 'rectSteps', 'sasShow', 'circleParts', 'ringsShow', 'equiShow', 'sssShow', 'hexShow', 'flowerShow', 'recallComp',   /* S2-U9 */
    'arRibbonHook', 'stringAround', 'gridBorder', 'perimShow', 'tileCover', 'halfShow', 'rowsCols', 'lTwoWays', 'lPerimShow', 'sameTables', 'fenceOrTile', 'm2Show', 'recallPerim', 'recallArea',   /* S2-U7 */
    'tapeIntro', 'kmWalk', 'unitTable', 'convTable', 'mcSplit', 'cmpShow', 'addWorked', 'roundShow', 'refsShow', 'roomPlan', 'recallTape', 'recallConv', 'recallCalc', 'recallUnit',   /* S2-U6 */
    'lakeHook', 'mirrorDist', 'pinFold', 'axPerpShow', 'checkWays', 'trapIntro', 'foldTable', 'regularAxes', 'slantAxes', 'axGridWorked', 'turnPaper', 'worldTour', 'nearLeaf', 'letterStyles', 'recallAxis', 'recallImg', 'recallCount', 'recallWorld',   /* S2-U5 */
    'symShow', 'polyRules', 'polyParts', 'triMeasure', 'twoRight', 'adjOppShow', 'quadChecks', 'squareTilt', 'quadMaker', 'diagShow', 'famBuild', 'polyNames', 'regularShow', 'concaveShow', 'honeycomb', 'cutRect', 'composeShow', 'sqBuild', 'trominoes', 'polyCity', 'recallPoly', 'recallFam', 'homeNums',   /* S2-U4 */
    'crossHook', 'sticksLab', 'extendShow', 'distShow', 'cornerFold', 'perpShow', 'shoreShow', 'sidesShow', 'recallPair', 'recallShore', 'recallParaGrid', 'streetMap',   /* S2-U2 */
    'digitPairs', 'spanClash', 'tileRuler', 'mmZoom', 'rulerWorked', 'chaosRuler', 'recallRuler', 'recallTools', 'alignShow', 'mmRead', 'cardSteps', 'drawShow', 'stringShow', 'recallAlign', 'recallMm', 'recallDraw', 'recallString', 'homeMeasure',
    'treasureHook', 'pointShow', 'gridWalk', 'chaosGridPt', 'recallGridPt', 'recallFigs', 'figLab', 'zigHook', 'antEscape', 'chaosFig', 'tautString', 'segNameShow', 'chaosItem', 'recallSeg', 'recallRoads', 'ticksShow', 'foldStrip', 'recallTicks', 'recallMid', 'torchHook', 'rayOrderShow', 'recallRay', 'railHook', 'linesThrough', 'recallCol', 'roadMap', 'homeSeg'];   /* S2-U1: النقاط والخطوط رسوم لا مولّدات */   /* S2-U0: المسطرة وأدوات القياس رسوم لا مولّدات */   /* S1-U6 */   /* S1-U5: عناصر النمط رسومه لا مولّدات */   /* S1-U4: رسوم القياس والعدد لا مولّدات */
  for (const m of code.matchAll(/^SCENES\.(\w+) = /gm)) if (!SCENE_DRAWS[m[1]] && !SCENE_NONE.includes(m[1])) errors.push(`المشهد ${m[1]} غير مسجَّل في SCENE_DRAWS أو SCENE_NONE في build/d240.mjs: هل يرسم شيئاً له مولّد؟ (D253 (1))`);
  /* ما رآه الطفل أو حلّه في درس: أسماء، وهيئات لكل مهمة، ونصوص البنود */
  const SKIPK = new Set(['lines', 'labels', 'talk', 'adultCard', 'bag', 'mat', 'concepts', 'riddles', 'title', 'icon', 'id', 'unit']);
  const MKKEYS = new Set(['mk', 'show', 'shape', 'objs', 'opts', 'shapes', 'objects', 'things', 'items']);
  function shownOf(L, withRecall, solved = {}) {
    const names = new Map(), sigs = { cls: new Map(), cnt: new Map(), face: new Map(), push: new Map() }, items = new Map(), facts = new Map(), hobj = new Map(), near = [];
    let nameOK = true; const setF = (f, w) => { if (!facts.has(f)) facts.set(f, w); const k = picOf(f); if (k && !f.startsWith('pic|') && !facts.has('pic|' + k)) facts.set('pic|' + k, w); };   /* ما حُلّ في تقييم سابق يُقارَن بهيئته في المهمة وبنصّه وبمسألته، لا باسم مولّده: الشيء نفسه في مهمة أخرى سؤال آخر */
    const put = (r, tasks, where) => { const x = ref(r); if (!x) return; if (nameOK && x.name && !isSmall(x.name)) names.set(x.name, where); if (x.sig) for (const t of tasks) if (!sigs[t].has(x.sig)) sigs[t].set(x.sig, where); };
    const ALL = ['cls', 'cnt', 'face', 'push'];
    /* مهمة الطفل في كل مشهد: ما عُدّت رؤوسه غير ما لُمست وجوهه غير ما دُفع */
    const SCENE_T = { faceLab: ['face', 'cls'], facesCount: ['face', 'cls'], stampLab: ['face', 'cls'], pushLab: ['push', 'cls'], towerBuild: ['push', 'cls'],
      trace: ['cnt', 'cls'], countModel: ['cnt', 'cls'], chaosDouble: ['cnt', 'cls'], spread: ['cnt', 'cls'], steps: ['cls', 'cnt'] };
    const CHAOS_T = { countVertices: 'cnt', countSides: 'cnt', faces: 'face' };
    const visit = (v, where, tasks, key) => {
      if (typeof v === 'string') { if (MKKEYS.has(key)) put(v, tasks, where); return; }
      if (Array.isArray(v)) { if (MKKEYS.has(key) && typeof v[0] === 'string' && MAKERS.has(v[0])) put(v, tasks, where); v.forEach(x => visit(x, where, tasks, key)); return; }
      if (!v || typeof v !== 'object') return;
      if (v.solid || v.type || v.sheet) put(v, tasks, where);
      let T = tasks;
      if (typeof v.t === 'string') { for (const k of HOBJ(v)) if (!hobj.has(k)) hobj.set(k, where); { const nk = NEARK(v); if (nk) near.push({ ...nk, where, f: fact(v), t: v.t }); } items.set(norm(v), where); const f = fact(v); if (f && !facts.has(f) && !(nameOK && ASSESS_ONLY.test(f))) setF(f, where); { const f2 = fact2Of(v); if (f2 && !facts.has(f2)) setF(f2, where); } if (v.t === 'ineqPick') for (const s of v.sets || []) { const f3 = `iyn|${[...s].sort((x, y) => x - y)}`; if (!facts.has(f3)) setF(f3, where + ' (مجموعة في «القطع الذكية»)'); }   /* المراجع A لبوابة M4-U1/U2، 2 */   /* والترتيب في القطار ليس كالعدّ (الفحص المستقل A): «المس الخامسة» في التمرين ثم في المراجعة جوابه واحد؛ والمشهد الذي يعدّ القطار كله في الاكتشاف لا يسجّل مسائل */ T = [TASK[v.t] || 'cls']; for (const s of subjects(v)) { if (nameOK && s.name) names.set(s.name, where); if (s.sig) sigs[T[0]].set(s.sig, where); } }
      if (typeof v.scene === 'string') { T = SCENE_T[v.scene] || ['cls']; for (const [m, ts] of SCENE_DRAWS[v.scene] || []) put(m, [ts], where + ' (يرسمه المشهد)');
        const addF = f => { if (f && !facts.has(f) && !ASSESS_ONLY.test(f)) setF(f, where + ' (يعرضه المشهد)'); };
        if (SCENE_FACTS[v.scene]) SCENE_FACTS[v.scene](v).forEach(addF);
        if (SCENE_NEAR[v.scene]) for (const x of SCENE_NEAR[v.scene](v)) { const nk = NEARK(x); if (nk) near.push({ ...nk, where: where + (x.q ? ' «' + x.q + '»' : '') + ' (يعرضه المشهد)', f: fact(x), t: x.t }); }
        if (v.scene === 'contractorBoard') for (const [k] of v.house || []) if (!hobj.has(k + '|span')) hobj.set(k + '|span', where + ' (يعرضه المشهد)');
        if (v.scene === 'steps' && Array.isArray(v.steps)) v.steps.forEach(g => STEP_FACTS(Array.isArray(g) ? g : [g]).forEach(addF)); }
      for (const [k, x] of Object.entries(v)) if (!SKIPK.has(k)) visit(x, where, T, k);
    };
    L.flow.forEach((st, i) => { if (['mastery', 'test'].includes(st.s)) return; visit(st, `${st.s}${st.scene ? ':' + st.scene : ''} (${i})`, ALL, null);
      /* ومسائل «معي» المعلنة (mat.facts، ويطابقها 4ب18 بأعداد جملتيها): ما يفعله الطفل بيديه بجوابه في مسار «معي» معروضٌ كالشاشة (الفحص المستقل G1 (3): كان 'mat' متخطّى،
         فصارت أعداد «معي» مسائل التقييم نفسها). والمسألة مواصفةُ بندٍ نوعُه في of (لا t، فلا تُعدّ بنداً معروضاً) يعطي مفتاحها factOf نفسه (H1 (6)) */
      if (st.mat && Array.isArray(st.mat.facts)) for (const sp of st.mat.facts) { const f = sp && typeof sp === 'object' && typeof sp.of === 'string' ? fact({ ...sp, t: sp.of }) : null; if (f && !facts.has(f) && !ASSESS_ONLY.test(f)) setF(f, `«معي» ${st.s}${st.scene ? ':' + st.scene : ''} (${i})`); } });
    if (L.practice) visit(L.practice, 'التمرين', ['cls'], null);
    if (L.chaos) visit(L.chaos, 'فوضى', ['cls', ...(CHAOS_T[L.chaos.check] ? [CHAOS_T[L.chaos.check]] : [])], null);
    if (L.mastery) { if (withRecall) visit(L.mastery.recall || {}, 'التذكّر', ['cls', 'cnt'], null); visit(L.mastery.remedial || {}, 'العلاج', ['cls'], null); }
    if (L.sort && L.sort.twins) visit(L.sort.twins, 'التوأم', ['cls'], null);
    /* وما حلّه الطفل في التقييم نفسه: الإتقان قبل المراجعة، والإتقان والمراجعة قبل البند المشتبك والاختبار */
    nameOK = false;
    if (solved.mastery && L.mastery) { visit(L.mastery.concepts, 'الإتقان', ['cls'], null); visit(L.mastery.alt || {}, 'الإتقان البديل', ['cls'], null); }   /* والبديل حُلّ في الدورة الثانية (D284 (1)؛ المراجع A لبوابة M4-U3/U4، 2 (ب)) */
    if (solved.review && L.review) visit(L.review, solved.reviewLabel || 'المراجعة', ['cls'], null);
    return { names, sigs, items, facts, hobj, near };
  }
  /* التذكّر يأتي بعد الدورة الأولى من الإتقان، فلا يُحسب «معروضاً» قبلها؛ ويُحسب للمراجعة والبند المشتبك والاختبار */
  const SH = {}, SHM = {}, SHR = {}, SHA = {};
  for (const L of Object.values(lessons)) { SHM[L.id] = shownOf(L, false); SHR[L.id] = shownOf(L, true, { mastery: true }); SHA[L.id] = shownOf(L, true, { mastery: true, review: true }); }
  /* stage: 'mastery' (قبل التذكّر)، و'review' (بعد الإتقان)، و'after' (البند المشتبك والاختبار: بعد الإتقان والمراجعة) */
  function check(L, it, where, against, stage) {
    const t = TASK[it.t] || 'cls'; const out = [];
    for (const S of against) { const sh = (stage === 'mastery' ? SHM : stage === 'review' ? SHR : SHA)[S.id]; const tag = S.id === L.id ? '' : ` من ${S.id}`;
      for (const s of subjects(it)) {
        if (s.name && sh.names.has(s.name)) out.push(`المولّد «${s.name}» في ${where} ظهر في ${sh.names.get(s.name)}${tag}`);
        else if (s.sig && sh.sigs[t].has(s.sig)) out.push(`${where}: هيئة «${s.name || s.sig}» نفسها في المهمة نفسها في ${sh.sigs[t].get(s.sig)}${tag}`);
      }
      /* والشيء نفسه بالوحدة نفسها (S1-U4): لكل شيء طول واحد في الدرس (4ب9 في lint)، فمن عدّ مشابك الكتاب أو وضعها أو رأى قياسه الصحيح يعرف عددها،
         ولو صار السؤال عدّاً بعد وضع؛ والحكم على قياسين لا يُفحص هنا لأن جوابه موضع الخطأ لا العدد */
      if (['unitCount', 'unitLay', 'spanSort'].includes(it.t)) for (const k of HOBJ(it)) if (sh.hobj.has(k)) out.push(`${where}: الشيء «${it.obj}» قيس ${k.endsWith('|span') ? 'بالشبر' : 'بالوحدة نفسها'} في ${sh.hobj.get(k)}${tag}، فقياسه معروف`);
      { const nk = NEARK(it); if (nk) { const f = fact(it); const close = (a, b, tol) => a.length === b.length && a.every((v, i) => Math.abs(v - b[i]) <= tol);   /* والصورة بين نوعين (الحجم: «أيّها؟» و«رتّب») بقيمها وحدها */
        const m = sh.near.find(x => x.f !== f && ((x.sig === nk.sig && close(x.vec, nk.vec, nk.tol)) || (nk.pic && x.pic === nk.pic && x.t !== it.t && close(x.pv, nk.pv, nk.tol))));
        if (m && m.sig === nk.sig) out.push(`${where}: يكاد يطابق ${m.where}${tag}: ` + (nk.vec.length ? `النوع والسؤال ونمط الرتب والإزاحة نفسها، والقيم متقاربة (${nk.vec} و${m.vec}، الفرق ${nk.tol} على الأكثر)` : `النوع والسؤال وهيئة الصورة نفسها (${nk.sig})`) + '، فالصورة واحدة والجواب في موضعه');   /* والتعدّي بسلّتي شيئيه، بلا قيم */
        else if (m) out.push(`${where}: يكاد يطابق ${m.where}${tag}: صورة الأحجام نفسها بنمط الرتب نفسه بنوعين («أيّها؟» و«رتّب»)، والقيم متقاربة (${nk.pv} و${m.pv}، الفرق ${nk.tol} على الأكثر)، فالصورة واحدة`); } }
      if (sh.items.has(norm(it))) out.push(`${where}: البند نفسه في ${sh.items.get(norm(it))}${tag}`);
      else if (fact(it) && sh.facts.has(fact(it))) out.push(`${where}: المسألة نفسها (${fact(it)}) في ${sh.facts.get(fact(it))}${tag}`);
      else if (fact2Of(it) && sh.facts.has(fact2Of(it))) out.push(`${where}: الجواب نفسه بالخيارات نفسها (${fact2Of(it)}) في ${sh.facts.get(fact2Of(it))}${tag}`);
      /* ومشهد يُري محاور الشكل كلها (axis|K|*) يجيب عن كل «هل هذا الخطّ محور؟» عليه */
      else if (fact(it) && /^axis\|/.test(fact(it)) && sh.facts.has(fact(it).replace(/\|[^|]*$/, '|*'))) out.push(`${where}: محاور الشكل رُئيت كلها (${fact(it)}) في ${sh.facts.get(fact(it).replace(/\|[^|]*$/, '|*'))}${tag}`);
    }
    for (const o of out) (it.x240 ? notes : errors).push(`${L.id}: ${o}${it.x240 ? ' — مستثنى: ' + it.x240 : ''} (D240)`);
  }
  /* القياس المكتوب على الشكل يقول ما يقوله الشكل، والرؤوس في بنود العدّ والتسمية تُرى (build/shapes.mjs؛ مراجعة B لبوابة U4/U5، 1 و2) */
  const LEN_TH_U = Object.fromEntries([...(code.match(/const LEN_TH = \{[\s\S]*?\n\};/) || [''])[0].matchAll(/^\s*(\w+): \{ u: '(\w+)'/gm)].map(m => [m[1], m[2]]));
  { const MEAS = new Set(['triKind', 'quadName', 'quadCheck', 'regularQ', 'trapLegs', 'quadOpp']), COUNT = new Set(['polyCount', 'polyName', 'polyIs', 'diagCount', 'diagDraw']), seen = new Set();
    const walk = (v, L) => { if (Array.isArray(v)) return v.forEach(x => walk(x, L)); if (!v || typeof v !== 'object') return;
      if (typeof v.t === 'string' && typeof v.k === 'string' && POLYS0[v.k] && POLYS0[v.k].p) { const key = v.t + '|' + v.k + '|' + (v.s || 1);
        if (!seen.has(key)) { seen.add(key);
          if (MEAS.has(v.t)) for (const m of measureProblems(POLYS0[v.k].p, v.s || 1)) errors.push(`${L.id}: ${v.t} على ${v.k}: ${m} (القياس المكتوب يخالف الشكل)`);
          if (COUNT.has(v.t) && !POLYS0[v.k].open && !POLYS0[v.k].curve) for (const [i, a] of flatVertices(POLYS0[v.k].p)) errors.push(`${L.id}: ${v.t} على ${v.k}: الرأس ${i} بزاوية ${a.toFixed(1)}، لا يُرى رأساً`); } }
      /* التقدير: الخيار الأقرب إلى الطول الحقيقي بوحدة الشيء في LEN_TH (المراجع A لبوابة U6/U7، 1: «النهر 5 م» لأن الطول قُرئ بالسنتيمتر) */
      if (v.t === 'estPick' && Array.isArray(v.ch)) { const MM = { mm: 1, cm: 10, m: 1000, km: 1e6 }, real = v.real * MM[v.realU || 'cm'], best = v.ch.map(c => [c, Math.abs(Math.log(c[0] * MM[c[1]] / real))]).sort((a, b) => a[1] - b[1])[0][0], u = LEN_TH_U[v.thing];
        if (!u) errors.push(`${L.id}: estPick: الشيء ${v.thing} بلا وحدة في LEN_TH`); else if (best[1] !== u) errors.push(`${L.id}: estPick على ${v.thing}: الجواب ${best.join(' ')} بغير وحدة الشيء (${u})`); }
      /* التوأم يُعطى بعد كشف جواب أصله: جوابه غير جواب أصله (المراجع B لبوابة U6/U7، 12) */
      if (v.twin && typeof v.twin === 'object') { const cellsOf = r => { const C = new Set(); r.forEach((row, y) => [...row].forEach((ch, x) => { if (ch === '#') C.add(x + ',' + y); })); return C; }, per = r => { const C = cellsOf(r); let p = 0; for (const k of C) { const [x, y] = k.split(',').map(Number); for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) if (!C.has((x + dx) + ',' + (y + dy))) p++; } return p; };
        const ansOf = it => it.t === 'perimGrid' || it.t === 'compPerim' ? per(it.rows) : it.t === 'areaCount' || it.t === 'compArea' ? cellsOf(it.rows).size : it.t === 'rectPerim' ? 2 * (it.w + it.h) : it.t === 'rectArea' ? it.w * it.h : null;
        const a1 = v.t === v.twin.t ? ansOf(v) : null, a2 = a1 == null ? null : ansOf(v.twin); if (a1 != null && a1 === a2) errors.push(`${L.id}: توأم ${v.t} جوابه جواب أصله (${a1})`); }
      /* المحيط على الشبكة: لا شكل بثقب مغلق (المحيط «حول» الشكل، والحلّ المشترك يمشي الحدّ الخارجي وحده؛ المراجع A لبوابة U6/U7، 2) */
      if (['perimGrid', 'compPerim', 'areaCount', 'compArea', 'areaEst'].includes(v.t) && Array.isArray(v.rows)) { const R = v.rows, H = R.length, W = Math.max(...R.map(r => r.length)), at = (y, x) => y >= 0 && y < H && x >= 0 && x < W ? (R[y][x] || '.') : 'out', seen2 = new Set(), st = [];
        for (let y = -1; y <= H; y++) for (let x = -1; x <= W; x++) if (at(y, x) === 'out') st.push([y, x]);
        while (st.length) { const [y, x] = st.pop(), k = y + ',' + x; if (seen2.has(k)) continue; seen2.add(k); for (const [dy, dx] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const ny = y + dy, nx = x + dx; if (ny < -1 || ny > H || nx < -1 || nx > W) continue; const c = at(ny, nx); if ((c === '.' || c === 'out') && !seen2.has(ny + ',' + nx)) st.push([ny, nx]); } }
        for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) if (at(y, x) === '.' && !seen2.has(y + ',' + x)) { errors.push(`${L.id}: ${v.t}: الشكل بثقب مغلق عند الصف ${y + 1} (${R.join('/')})`); y = H; break; } }
      for (const [k, x] of Object.entries(v)) if (!['lines', 'labels'].includes(k)) walk(x, L); };
    for (const L of Object.values(lessons)) if (/^m2\./.test(L.id)) walk(L, L); }
  /* وما حُلّ أو عُرض في دروس المرحلة قبله يُحسب لتقييم الدرس (D253 (1)؛ المراجع A لبوابة M4-U3/U4، 2 (ج): بنود U4 تعيد بنود U3) */
  const ORD = id => { const m = /^(m\d)\.u(\d+)\.d(\d+)$/.exec(id); return m ? [m[1], +m[2], +m[3]] : null; };
  const priorOf = L => { const o = ORD(L.id); return o ? Object.values(lessons).filter(x => { const p = ORD(x.id); return p && p[0] === o[0] && (p[1] < o[1] || (p[1] === o[1] && p[2] < o[2])); }) : []; };
  for (const L of Object.values(lessons)) {
    const M = L.mastery, PR = /^m4\./.test(L.id) ? priorOf(L) : [];   /* م4 أولاً (المراحل قبلها أُغلقت بوابتها بالفحص السابق) */
    if (PR.length) { if (M) { for (const [C, items] of Object.entries(M.concepts)) items.forEach((it, i) => check(L, it, `إتقان ${C}[${i}]`, PR, 'after'));
        for (const [C, items] of Object.entries(M.alt || {})) items.forEach((it, i) => check(L, it, `إتقان بديل ${C}[${i}]`, PR, 'after')); }
      (L.review || []).forEach((it, i) => check(L, it, `المراجعة[${i}]`, PR, 'after')); }
    if (M) { for (const [C, items] of Object.entries(M.concepts)) items.forEach((it, i) => check(L, it, `إتقان ${C}[${i}]`, [L], 'mastery'));
      for (const [C, items] of Object.entries(M.alt || {})) items.forEach((it, i) => check(L, it, `إتقان بديل ${C}[${i}]`, [L], 'mastery'));   /* بنود الدورة الثانية (D284 (1)) كالأولى: جديدة على ما عُرض */
      if (M.mixed && lessons[M.mixed.lesson]) check(L, M.mixed.item, 'البند المشتبك', [lessons[M.mixed.lesson]], 'after'); }
    (L.review || []).forEach((it, i) => check(L, it, `المراجعة[${i}]`, [L], 'review'));
    if (L.test) { /* وبنود الوحدة المشتبكة حُلّت قبل الاختبار أيضاً، وإن كانت من درس آخر */
      const mx = { id: L.unit + ':mixed', flow: [], review: Object.values(lessons).filter(x => x.unit === L.unit && x.mastery && x.mastery.mixed).map(x => x.mastery.mixed.item) };
      SHA[mx.id] = shownOf(mx, true, { review: true, reviewLabel: 'بند مشتبك' });
      /* وبند الاختبار يُقارَن بدروس الوحدة كلها لا بدرسه وحده (الفحص المستقل الرابع: الظرف جواب t3 بعد أن فُرز في تمرين الدرس 4) */
      for (const q of L.test.items) if (lessons[q.of]) check(L, q.item, `الاختبار ${q.id}`, [...Object.values(lessons).filter(x => x.unit === L.unit), mx], 'after'); }
    // لكل مفهوم يتقنه التطبيق بند إنتاج أو تعليل
    if (M) for (const [C, items] of Object.entries(M.concepts)) if (!(M.entryOnly || []).includes(C) && !items.some(isProd)) errors.push(`${L.id}: المفهوم ${C} بلا بند إنتاج أو تعليل في الإتقان (D240)`);
    // كل مفهوم «تأسيس» في الدرس له فحص إتقان
    for (const [C, name] of Object.entries(L.concepts || {})) if (!/مدخل/.test(name) && !L.test && !(M && M.concepts[C])) errors.push(`${L.id}: المفهوم ${C} تأسيسٌ بلا فحص إتقان (D240)`);
    // D41: ما يُصنَّف لا يُرسم بلون الهوية (لون الرفيق أو الشكل)، وإلا حُلّت السلّة بمطابقة اللون
    const idColor = s => s && typeof s === 'object' && typeof s.color === 'string' && /^\$(solid|id)\./.test(s.color);
    for (const p of (L.chaos && L.chaos.placed) || []) if (idColor(p.mk)) errors.push(`${L.id}: شيء في «صحّح لفوضى» بلون الهوية ${p.mk.color} (D41)`);
    const clsVisit = (v, where) => { if (Array.isArray(v)) return v.forEach(x => clsVisit(x, where)); if (!v || typeof v !== 'object') return;
      if (v.t === 'sort' && idColor(v.mk)) errors.push(`${L.id}: بند فرز بلون الهوية في ${where} (D41)`);
      if ((v.t === 'pick' || v.t === 'pickAll') && (v.opts || v.objs || []).some(idColor)) errors.push(`${L.id}: خيار بلون الهوية في ${where} (D41)`);
      for (const [k, x] of Object.entries(v)) if (!['lines', 'labels'].includes(k)) clsVisit(x, where); };
    clsVisit([L.practice, L.mastery && L.mastery.concepts, L.mastery && L.mastery.remedial, L.review, L.test, L.flow, L.sort && L.sort.twins], 'البنود');
    // D253 (1): مخزون المراجعة محجوز في الوحدة كلها: مولّد بند المراجعة لا يظهر في درس آخر من وحدته (ولا في توأم ولا في اختبار)، فلا يُحلّ أو يُقال جوابه بين موعدَي مراجعته
    /* بالشيء لا باسم المولّد (الفحص المستقل الثالث): الظرف المائل والظرف شيء واحد بمولّدين، والشيء نفسه في مهمة أخرى سؤال آخر فيُفحص بنوع المجسّم أو الشكل مع الشيء */
    for (const [i, it] of (L.review || []).entries()) for (const s of subjects(it)) { if (!s.name) continue; const obj = MS[s.name] && MS[s.name].object; const base = MS[s.name] && MS[s.name].base;
      const same = n => n === s.name || (obj && MS[n] && MS[n].object === obj && MS[n].base === base);
      for (const O of Object.values(lessons)) { if (O.unit !== L.unit || O.id === L.id) continue;   /* في درسه نفسه يكفي فحص الهيئة في المهمة (التقييم بعد الإتقان) */ const where = usesMaker(O, same, O.id === L.id ? it : null); if (where) errors.push(`${L.id}: مولّد المراجعة[${i}] «${s.name}» (${obj ? 'الشيء ' + obj : 'بالاسم'}) يظهر في ${O.id === L.id ? 'درسه' : O.id}: ${where} (D253 (1)، المراجعة محجوزة في الوحدة)`); } }
    /* وبالمسألة نفسها (S1-U3، بنود بلا مولّد): مسألة بند المراجعة لا تُعرض ولا تُحلّ في درس آخر من الوحدة، فلا يمرّ بها الطفل بين موعدَي مراجعتها */
    for (const [i, it] of (L.review || []).entries()) { const f = fact(it); if (!f) continue;
      for (const O of Object.values(lessons)) { if (O.unit !== L.unit || O.id === L.id) continue; const sh = SHA[O.id]; const allF = new Map([...sh.facts]);
        const tf = O.test ? O.test.items.map(q => fact(q.item)).filter(Boolean) : []; const mx = O.mastery && O.mastery.mixed ? [fact(O.mastery.mixed.item)].filter(Boolean) : [];
        const shownOrd = allF.get(f) || (tf.includes(f) ? 'الاختبار' : mx.includes(f) ? 'البند المشتبك' : null);
        if (shownOrd) errors.push(`${L.id}: مسألة المراجعة[${i}] (${f}) تظهر في ${O.id}: ${shownOrd} (D253 (1)، المراجعة محجوزة في الوحدة)`); } }
    // المبدأ 14: كل بند مراجعة يسمّي مفهومه، ولكل مفهوم يُراجَع بندان على الأقل، فيكون البند الثاني الفوري بعد الخطأ من المفهوم نفسه
    if (L.review && L.review.length) { const per = {};
      L.review.forEach((it, i) => { if (!it.c || !(L.concepts || {})[it.c]) errors.push(`${L.id}: بند المراجعة[${i}] بلا مفهوم من مفاهيم الدرس (c) (المبدأ 14)`); else per[it.c] = (per[it.c] || 0) + 1; });
      for (const [C, n] of Object.entries(per)) if (n < 2) errors.push(`${L.id}: المفهوم ${C} له بند مراجعة واحد، فلا بند ثانٍ فورياً منه بعد الخطأ (المبدأ 14)`); }
    // الاختبار الختامي لا يكرّر مسألةً من اختبار وحدةٍ في مرحلته (S2_نظام_التقييم، ثانياً: «لا يكرّر الاختبار الختامي أسئلة اختبارات الوحدات حرفياً»)
    for (const st of L.flow) if (st.scene === 'finalCheck') { const stage = L.id.split('.')[0], TF = new Map();
      /* وD277 (3): «عشرون سؤالاً جديداً»: يُقارن بكل ما في دروس المرحلة (التمرين والتوائم والعلاج والمراجعة و«صحّح لفوضى» والاختبارات)، والدوران ليس فرقاً (D278 (1))، وبند التعليل بنصّ سؤاله (المراجع A لبوابة U8/U9/U10، 6) */
      /* وبند التعليل بنصّ سؤاله وبصورته وببطاقته الصحيحة: «لماذا؟» في الختامي سياقٌ وصورة وبطاقات جديدة (المراجع A لبوابة S3-U10، 19) */
      const tx0 = (O, id) => { const ln = O && O.lines && O.lines[id]; const tx = typeof ln === 'string' ? ln : Array.isArray(ln) ? ln[1] : ln && (ln.text || ln.t); return tx ? String(tx).replace(/[\u064B-\u0652\s{}|]/g, '') : null; };
      const keysOf = (it, O) => { const f = fact(it); if (it && it.t === 'reason') { const o = []; const q = typeof it.q === 'string' && tx0(O, it.q); if (q) o.push('rq|' + q); if (f && stage !== 'm2') o.push(f); if (stage !== 'm2') { if (it.pic) o.push('rp|' + JSON.stringify(it.pic)); for (const op of it.opts || []) if (op.ok) { const c = tx0(O, op.id); if (c) o.push('rc|' + c); } } return o; }
        return f ? [f.replace(/^pair\|([^|]*)\|[^|]*\|/, 'pair|$1||')] : []; };
      const walkAll = (v, O, where) => { if (Array.isArray(v)) return v.forEach(x => walkAll(x, O, where)); if (!v || typeof v !== 'object') return; if (typeof v.t === 'string') { for (const k of keysOf(v, O)) if (!TF.has(k)) TF.set(k, where); } for (const [kk, x] of Object.entries(v)) if (!['lines', 'labels'].includes(kk)) walkAll(x, O, where); };
      for (const O of Object.values(lessons)) if (O.id.split('.')[0] === stage && O.id !== L.id && !O.flow.some(s2 => s2.scene === 'finalCheck')) walkAll(O, O, O.id);
      for (const q of st.checks || []) for (const k of keysOf(q.item, L)) if (TF.has(k)) errors.push(`${L.id}: بند الختامي ${q.id} (${k.slice(0, 60)}) رُئي في ${TF.get(k)} (D277 (3): الختامي أسئلة جديدة)`); }
    // D239: اختيار حقيقي في كل درس
    /* إلا «إحماء الحساب» (الوحدات الحسابية المصغّرة): اختبار تخطٍّ بلا تمرين، والاختيار فيه لوحة الأرقام نفسها */
    if (!L.flow.some(s => ['calcCheck', 'geoCheck', 'finalCheck', 'finalResult'].includes(s.scene) || (s.s === 'explore' && (L.id.startsWith('m2.u10.') || L.id.startsWith('m3.u11.') || L.id.startsWith('m4.u10.')))) && !(L.practice && L.practice.challenge && L.practice.challenge.length && L.flow.some(s => s.s === 'practice'))) errors.push(`${L.id}: لا اختيار «تمرين عادي أم تحدٍّ» في الدرس (D239)`);
  }
  /* التوأم (الفحص المستقل B): بند آخر بعد الحلّ المشترك أو الكشف، فمسألته غير مسألة أصله، وإلا كان جوابه ما كُشف للتوّ.
     ومسائل التوأم «معروضة» في الدرس (shownOf يزور كل ما في بيانات التمرين والعلاج واللعب)، فلا يقيسها إتقان ولا مراجعة ولا اختبار */
  { const walkT = (v, L) => { if (Array.isArray(v)) return v.forEach(x => walkT(x, L)); if (!v || typeof v !== 'object') return;
      if (typeof v.t === 'string' && v.twin && typeof v.twin === 'object') { const a = fact(v), b = fact(v.twin);
        if ((a && a === b) || norm(v) === norm(v.twin)) errors.push(`${L.id}: توأم البند «${v.q}» مسألته مسألة أصله${a ? ' (' + a + ')' : ''} (الفحص المستقل B)`);
        /* ولا هيئته القريبة (الفحص المستقل D1 لبوابة S1-U4: توائم بنمط الرتب والإزاحة نفسه وقيم متقاربة، جوابها في موضع أصلها بعد كشفه للتوّ) */
        else { const na = NEARK(v), nb = NEARK(v.twin); if (na && nb && na.sig === nb.sig && nearClose(na.vec, nb.vec, na.tol)) errors.push(`${L.id}: توأم البند «${v.q}» بهيئة أصله القريبة (${na.sig}: ${na.vec} و${nb.vec})، فجوابه في موضع ما كُشف للتوّ`); } }
      for (const [k, x] of Object.entries(v)) if (!['lines', 'labels'].includes(k)) walkT(x, L); };
    for (const L of Object.values(lessons)) walkT(L, L);
    /* والتوأم مسألة جديدة على الطفل في ما يعيشه (الفحوص المستقلة C وD وE، الدرس 132)، وإلا كان تذكّراً لا تطبيقاً. يختار الطفل التمرين العادي (A)
       أو التحدّي (B) ومعه ألعاب الدرس، ثم العلاج (C) إن احتاجه بعد الإتقان. فتوأم بندٍ في A أو B لا يعيد ما قبل التمرين (الإشعال والاكتشاف والمثال،
       ولعبةً بمشهدها الخاص)، ولا مسألة بندٍ آخر في مساره ولا في العلاج، ولا توأماً آخر في مساره؛ وتوأم العلاج لا يعيد ما قبل التمرين ولا بنود المسارات
       كلها، ولا توأماً آخر في العلاج. وبند المسار الآخر يصلح توأماً: لا يراه هذا الطفل (الفحص المستقل E: كان توأم واحد لكل بنود المهارة، فيُرى مرتين وثلاثاً) */
    for (const L of Object.values(lessons)) { const before = new Map(); const firstPr = L.flow.findIndex(s => ['practice', 'game'].includes(s.s) || (s.scene === 'items' && ['practice', 'remedial'].includes(s.mode)));
      const grab = (v, where) => { if (Array.isArray(v)) return v.forEach(x => grab(x, where)); if (!v || typeof v !== 'object') return; if (typeof v.t === 'string') { const f = fact(v); if (f && !before.has(f)) before.set(f, where); }
        if (typeof v.scene === 'string' && SCENE_FACTS[v.scene]) for (const f of SCENE_FACTS[v.scene](v)) if (f && !before.has(f) && !ASSESS_ONLY.test(f)) before.set(f, where + ' (يعرضه المشهد)');
        /* ومسائل «معي» في مسارها: يحلّها الطفل بيديه قبل الشاشة، فلا يعيدها توأم (H1 (10): توأم 7+6 كان 9+7 مسألةَ «معي» الجديدة في الدرس 7) */
        if (v.mat && Array.isArray(v.mat.facts)) for (const sp of v.mat.facts) { const f = sp && typeof sp === 'object' && typeof sp.of === 'string' ? fact({ ...sp, t: sp.of }) : null; if (f && !before.has(f) && !ASSESS_ONLY.test(f)) before.set(f, where + ' («معي»)'); }
        for (const [k, x] of Object.entries(v)) if (!['lines', 'labels', 'twin'].includes(k)) grab(x, where); };
      L.flow.forEach((st, i) => { if (firstPr < 0 || i < firstPr) grab(st, `${st.s}${st.scene ? ':' + st.scene : ''} (${i})`); });
      /* واللعبة بمشهدها الخاص بعد التمرين أو في أوله (سباق الطريق، وعدّ مع فوضى) يعيشها الطفل في المسارين: مسائلها معروضة */
      L.flow.forEach((st, i) => { if (firstPr >= 0 && i >= firstPr && st.scene !== 'items' && st.s === 'game') grab(st, `${st.s}${st.scene ? ':' + st.scene : ''} (${i})`); });
      const lab = new Map(), fl = [];
      L.flow.forEach((st, i) => { if (st.scene === 'items' && ['practice', 'remedial'].includes(st.mode)) for (const v of st.items || []) { fl.push(v); lab.set(v, `${st.s} (${i})`); } });
      const Pr = L.practice || {}; (Pr.normal || []).forEach(v => lab.set(v, 'التمرين')); (Pr.challenge || []).forEach(v => lab.set(v, 'التحدّي'));
      const rem = Object.values((L.mastery || {}).remedial || {}).flat(); rem.forEach(v => lab.set(v, 'العلاج'));
      const PATH = { A: [...(Pr.normal || []), ...fl], B: [...(Pr.challenge || []), ...fl], C: rem }, PN = { A: 'التمرين العادي', B: 'التحدّي', C: 'العلاج' };
      const mem = new Map(); for (const k of ['A', 'B', 'C']) for (const v of PATH[k]) if (v && typeof v.t === 'string') { if (!mem.has(v)) mem.set(v, new Set()); mem.get(v).add(k); }
      const tw = [];
      for (const [v, m] of mem) { if (!v.twin || typeof v.twin !== 'object') continue; const b = fact(v.twin); if (!b) continue; tw.push([v, m, b]);
        if (before.has(b)) { errors.push(`${L.id}: توأم البند «${v.q}» يعيد مسألة ${before.get(b)} (${b})، والتوأم مسألة جديدة (الفحص المستقل C)`); continue; }
        const see = new Set(['C', ...(m.has('C') ? ['A', 'B'] : [...m])]);
        const hit = [...mem].find(([w, mw]) => w !== v && [...mw].some(k => see.has(k)) && fact(w) === b);
        if (hit) errors.push(`${L.id}: توأم البند «${v.q}» يعيد مسألة ${lab.get(hit[0]) || 'بند'} (${b})، والتوأم مسألة جديدة (الفحص المستقل C)`); }
      for (let x = 0; x < tw.length; x++) for (let y = x + 1; y < tw.length; y++) { const [v, mv, b] = tw[x], [w, mw, c] = tw[y]; if (b !== c) continue;
        const both = [...mv].filter(k => mw.has(k)); if (both.length) errors.push(`${L.id}: توأما «${v.q}» و«${w.q}» مسألة واحدة (${b}) في ${PN[both[0]]}: يراها الطفل مرتين، والثانية تذكّر (الفحص المستقل E)`); } } }
  /* جولات اللعبة الحركية لا تعيد مسألةً من تمرين درسها (خطة ألعاب المرحلة 4؛ المراجع A لدفعة U6/U5، 7): مفاتيح الجولة وخطواتها مقابل بنود التمرين العادي والتحدّي */
  /* وجولتا لعبةٍ واحدة (أو جولةٌ وتوأم جولةٍ أخرى) لا تكونان مسألةً واحدة: الثانية تذكّرٌ لا تطبيق (المراجع B لدفعة ألعاب U8/U9، 13 (ب)) */
  for (const L of Object.values(lessons)) L.flow.forEach((st, i) => { if (st.s !== 'game' || st.scene !== 'motion' || !/^m[34]\./.test(L.id)) return; const seen = new Map();
    (st.items || []).forEach((x, r) => [x, x && x.twin].filter(Boolean).forEach(it => { const f = fact(it); if (!f) return; if (seen.has(f) && seen.get(f) !== r) errors.push(`${L.id}: جولتان في لعبة الدرس (${i}) مسألةٌ واحدة (${f})، والثانية تذكّر`); else seen.set(f, r); })); });
  for (const L of Object.values(lessons)) { const G = new Map();
    L.flow.forEach((st, i) => { if (st.s !== 'game' || !/^m[34]\./.test(L.id)) return; for (const it of (st.items || []).flatMap(x => [x, x && x.twin].filter(Boolean))) { const f = fact(it); if (f && !G.has(f)) G.set(f, it.q || i); } for (const f of SCENE_FACTS.motion(st)) if (f && !G.has(f)) G.set(f, i); });   /* وألعاب مشهد items في م3 وم4 (المحكمة والقاضي والمغامرة) بتوائمها (المراجع A لدفعة ألعاب S3-U0/U1، 5) */
    if (!G.size) continue; const Pr = L.practice || {};
    const CH = L.chaos && L.chaos.item ? [L.chaos.item] : [], RM = Object.values((L.mastery || {}).remedial || {}).flat();   /* و«صحّح لفوضى» والعلاج بعد اللعبة أيضاً (المراجع A لدفعة U2/U1، 3 (د)) */
    for (const [nm, arr] of [['التمرين العادي', Pr.normal || []], ['التحدّي', Pr.challenge || []], ['فوضى', CH], ['العلاج', RM]]) arr.forEach((v, j) => { const f = v && typeof v === 'object' ? fact(v) : null; if (f && G.has(f)) errors.push(`${L.id}: ${nm} [${j}] «${v.q}» مسألة جولةٍ في لعبة الدرس «${G.get(f)}» (${f})، واللعبة لا تعيد مسألةً من تمرين درسها (المراجع A لدفعة U6/U5، 7)`); }); }
  /* «ضع القطعة في مكانها على الخريطة» يُحفظ جوابه حلقةً بين حلقات بعينها (الفحص المستقل D: المراجعة كانت الإتقان بقطعة أخرى، بالحلقات الثلاث نفسها والجواب نفسه):
     فبند «ضع» في تقييم لا تتكرّر حلقة جوابه في بند «ضع» آخر من الوحدة، أيّاً كانت القطعة والحلقات الأخرى (الفحص المستقل E: غُيّرت حلقة واحدة
     وبقي الجواب في الحلقة نفسها على الشاشة، فيُحفظ مكاناً) */
  { const ring = it => { const W = it.lay.items.find(i => (i.id || i.k) === it.want) || {}; return W.col + ',' + W.row; };
    const all = [], walkP = (v, L, role) => { if (Array.isArray(v)) return v.forEach(x => walkP(x, L, role)); if (!v || typeof v !== 'object') return; if (v.t === 'mapPut') all.push({ L, role, v });
      for (const [k, x] of Object.entries(v)) if (!['lines', 'labels'].includes(k)) walkP(x, L, k === 'twin' ? 'توأم' : role); };
    for (const L of Object.values(lessons)) { const M = L.mastery || {};
      walkP(L.flow, L, 'معروض'); walkP(L.practice || {}, L, 'معروض'); walkP(M.remedial || {}, L, 'معروض'); walkP(M.concepts || {}, L, 'إتقان'); walkP(M.alt || {}, L, 'إتقان'); walkP(M.mixed ? M.mixed.item : null, L, 'مشتبك'); walkP(L.review || [], L, 'مراجعة'); walkP(((L.test || {}).items || []).map(q => q.item), L, 'اختبار'); }
    for (const a of all) if (a.role !== 'معروض' && a.role !== 'توأم') for (const b of all) if (b !== a && b.L.unit === a.L.unit && ring(b.v) === ring(a.v))
      errors.push(`${a.L.id}: «ضع» في ${a.role} «${a.v.q}»: حلقة جوابه (${ring(a.v)}) كما في ${b.role} «${b.v.q}» (${b.L.id})، فيُحفظ الجواب مكاناً على الشاشة (الفحصان المستقلان D وE)`); }
  /* D253 (3) بالألوان الحرفية: كل مولّد له شيء ولون ثابت (لا من الألوان المحايدة) يبتعد عن لون هوية نوعه ΔE2000 ≥ 12؛ ألوان الهوية من الكود نفسه */
  { const ID = {}; for (const m of code.matchAll(/--(circle|square|triangle|rect): (#[0-9a-fA-F]{6})/g)) ID[m[1]] ??= m[2];
    const sc = code.match(/const SOLIDC = \{([^}]*)\}/); if (sc) for (const m of sc[1].matchAll(/(\w+): '(#[0-9a-fA-F]{6})'/g)) ID[m[1]] = m[2];
    const MATC = {}; const mt = code.match(/const MAT = \{([^}]*)\}/); if (mt) for (const m of mt[1].matchAll(/(\w+): '(#[0-9a-fA-F]{6})'/g)) MATC[m[1]] = m[2];
    for (const [name, d] of Object.entries(MS)) { if (!d.color || !d.kind || !ID[d.kind]) continue; const hex = d.color.startsWith('MAT.') ? MATC[d.color.slice(4)] : d.color; if (!hex) continue;
      const e = dE2000(hex, ID[d.kind]); if (e < 12) errors.push(`المولّد «${name}» لونه ${hex} على ΔE ${e.toFixed(1)} من لون هوية سلّته (${d.kind} ${ID[d.kind]})، فيُحلّ بمطابقة اللون (D253 (3)، D41)`); } }
  /* هل يظهر المولّد (أو شقيقه بالشيء نفسه) في الدرس، في أي موضع غير بند المراجعة نفسه؟ يعيد أول موضع في مفاتيح الأشياء وفيما ترسمه المشاهد (الجمل لا تُفحص) */
  function usesMaker(O, same, self) { let at = null; if (typeof same === 'string') { const n0 = same; same = n => n === n0; }
    const walk = (v, path, key) => { if (at) return; if (v === self) return;
      if (typeof v === 'string') { if (MKKEYS.has(key) && same(v)) at = path; return; }
      if (Array.isArray(v)) { if (MKKEYS.has(key) && typeof v[0] === 'string' && same(v[0])) { at = path; return; } v.forEach((x, i) => walk(x, path + '[' + i + ']', key)); return; }
      if (!v || typeof v !== 'object') return; if (typeof v.scene === 'string') for (const [m] of SCENE_DRAWS[v.scene] || []) if (same(m)) { at = path + ' (يرسمه المشهد)'; return; }
      for (const [k, x] of Object.entries(v)) if (!['lines', 'labels', 'talk', 'adultCard', 'bag', 'riddles'].includes(k) && !(path === '' && k === 'concepts')) walk(x, path + '.' + k, k); };   /* concepts في رأس الدرس أسماء، وفي الإتقان بنود */
    walk(O, '', null); return at; }
  /* أداة للمؤلّف: D240_DUMP=m1.u1.d2 node build/lint.mjs يطبع ما رآه الطفل وحلّه في الدرس (أسماء وهيئات لكل مهمة)، لاختيار بند جديد */
  if (typeof process !== 'undefined' && process.env.D240_DUMP) for (const id of process.env.D240_DUMP.split(',')) if (SHA[id])
    console.error(id, JSON.stringify({ names: [...SHA[id].names.keys()], ...Object.fromEntries(Object.entries(SHA[id].sigs).map(([t, m]) => [t, [...m.keys()]])), facts: [...SHA[id].facts.keys()] }));
  return { errors, notes };
}
