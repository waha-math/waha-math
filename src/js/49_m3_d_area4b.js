/* =====================================================================
   S3-U4 «المساحات (2)»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «أراضي المزرعة» (farmTrapGame): يلمس القاعدتين (الضلعين المتوازيين)، ثم الارتفاع بين ثلاث قطع من رأسٍ واحد، ثم المساحة؛ والأرض مُدارة أو قائمة
   د2 «الطائرة الورقية» (kiteAreaGame): يضبط قطراً (القائم، أو الأفقي، أو القطرين معاً في المربع) حتى تصير المساحة المطلوبة، ثم يتحقّق بالتعويض
   د3 «مهندس المخططات» (planCutGame): يلمس خطّ القطع الذي يعطي أجزاءً مألوفة، ثم مساحة الجزء غير المستطيل، ثم المساحة كلها
   د4 «محوّل فرجار للمساحات» (areaMachineGame): يختار العملية، ثم يدير قرص العدد (10، 100، 1000، 10000)، ثم الناتج؛ وفي الثالثة غرفةٌ تُحسب مساحتها أولاً
   ===================================================================== */
const A4_SIDE = ['b', 'r', 'a', 'l'];   /* أضلاع شبه المنحرف بترتيب رؤوسه: القاعدة السفلى، الساق اليمنى، القاعدة العليا، الساق اليسرى */
const a4Eq = (parent, txt, key, col = A2.ok, y = 232) => { const t = a2Formula(parent, '', col, y); mfSet(t, txt); t.setAttribute('data-' + key, 1); return t; };   /* الصيغة من اليمين مع المشرقية ومن اليسار مع الغربية (D279 (4)) */
const a4Top = (svg, txt, key, col = A2.ok) => { const t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: col, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'pointer-events': 'none' }, svg); t.setAttribute('data-' + key, 1); return mfSet(t, txt); };
const a4Note = (parent, txt, y = 34) => { const t = el('text', { x: 180, y, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: THINK_INK, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', direction: 'rtl', 'pointer-events': 'none' }, parent); t.textContent = txt; return t; };
const a4Uq = L => L.filter((x, i, X) => x[0] > 0 && (Number.isInteger(x[0]) || GL[halfw(x[0])]) && X.findIndex(y => y[0] === x[0]) === i);   /* ولكلّ خيارٍ جملته (نصفٌ بلا جملةٍ يوقف الجولة) */

/* ---------- د1 «أراضي المزرعة»: a العليا، b السفلى، h، off، rot 0 | 90 | 180، legs [اليسرى، اليمنى] ---------- */
/* القطع الثلاث بالإحداثيات المحلية: الارتفاع، والساق المائلة، وقطعةٌ إلى منتصف القاعدة السفلى؛ من رأسٍ واحد (وفي القائم من رأس الساق المائلة) */
function farmCands(it) { const { off } = a2TrapPts(it), vL = off === 0 ? 0 : off + it.a === it.b ? it.b : null, hx = vL != null ? vL : off, s = vL === it.b ? -1 : 1;
  const T = vL === 0 ? [off + it.a, it.h] : vL === it.b ? [off, it.h] : [off, it.h], leg = vL === 0 ? [it.b, 0] : [0, 0];
  return { off, vL, hx, s, h: [[hx, it.h], [hx, 0], A2.h], leg: [T, leg, A2.side], mid: [T, [it.b / 2, 0], A2.mid] }; }
const farmEq = it => `(${it.a} + ${it.b}) × ${it.h} ÷ 2`;
function farmLabs(svg, it, D, what) { const u = it.u || 'cm', off = D.off, k90 = it.rot === 90 ? 1.9 : 1, vL = off === 0 ? 0 : off + it.a === it.b ? it.b : null, g = el('g', { 'pointer-events': 'none', ['data-farm' + what]: 1 }, svg), L = (p, d, txt, col) => htLab(g, D.M([p[0] + d[0], p[1] + d[1] * k90]), txt, col);
  if (what === 'bases') { L([it.b / 2, 0], [0, -.75], htCm(it.b, u), A2.ink); L([off + it.a / 2, it.h], [0, .75], htCm(it.a, u), A2.ink);
    if (it.legs) { if (vL !== 0) a2Fit(L([off / 2, it.h / 2], [-.9, 0], htCm(it.legs[0], u), A2.legs)); if (vL !== it.b) a2Fit(L([(it.b + off + it.a) / 2, it.h / 2], [.9, 0], htCm(it.legs[1], u), A2.legs)); } }
  else { const C = farmCands(it), [T, F] = C.h; if (vL == null) { const t = D.M(T), f = D.M(F); geoLine(g, t[0], t[1], f[0], f[1], { color: A2.h, w: 3, dash: '6 4' }); }
    a2Right(g, D.M(F), D.M([F[0], 1]), D.M([F[0] + C.s, 0]), 9, A2.h); a2Fit(L([F[0], it.h / 2], [.85 * (vL === 0 ? -1 : 1), 0], htCm(it.h, u), A2.h), vL != null ? D.M(F)[0] : null, vL === 0 ? -1 : 1); }
  return g; }
ITEM.farmTrapGame = {
  make(spec) { const { off } = a2TrapPts(spec), A = (spec.a + spec.b) * spec.h / 2, big = Math.max(spec.a, spec.b), legs = spec.legs, C = farmCands(spec);
    /*T*/if (TESTHOOK && (A > 100 || !Number.isInteger(A * 2) || off < 0 || off + spec.a > spec.b || Math.abs(C.mid[0][0] - spec.b / 2) < 1 || Math.abs(C.hx - spec.b / 2) < 1.5 || (C.vL == null && (off < 2 || spec.b - off - spec.a < 2)))) testBug('farmTrapGame: أبعاد غير صالحة');/*/T*/   /* والساق المائلة بعيدةٌ عن الارتفاع (قدماهما على وحدتين فأكثر، المراجع B، 2) */   /* القطعة إلى المنتصف مائلةٌ ظاهرة، وقدمها بعيدة عن قدم الارتفاع */
    return { ...spec, off, A, step: 0, nums: a2Mix(A, legs ? [(spec.a + spec.b) * Math.max(...legs) / 2, big * spec.h / 2] : [(spec.a + spec.b) * spec.h, big * spec.h / 2]),   /* ومشتّتٌ أصغر: الكبرى وحدها ثم النصف (لا يكون الجواب أصغر الخيارات، المراجع A، 15) */
      tag: 'farm-trap' + (spec.rot ? '-rot' + spec.rot : '') + (off === 0 || off + spec.a === spec.b ? '-right' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته */
    const D = a2Trap(svg, item, { height: false, bases: false, legs: false }), Q = D.Q, ctx = { svg, D }, seg = k => { const i = A4_SIDE.indexOf(k); return [Q[i], Q[(i + 1) % 4]]; };
    const mark = (k, col = A2.ok) => { const [P, R] = seg(k), g = el('g', { 'pointer-events': 'none', 'data-base': k }, svg); geoLine(g, P[0], P[1], R[0], R[1], { color: col, w: 6 }); a2Chev(g, P, R, '#fff'); return g; };
    const done = new Set(item.bases || []); done.forEach(k => mark(k));
    if (item.step === 0 && tries >= 1 && item.touched && !done.has(item.touched)) { const [P, R] = seg(item.touched), g = el('g', { 'pointer-events': 'none', 'data-touched': item.touched }, svg); geoLine(g, P[0], P[1], R[0], R[1], { color: THINK_INK, w: 3, dash: '3 5' }); }   /* الضلع الذي لمسه الطفل معلَّم، فـ«هذا الضلع» في السؤال يُرى (المراجع A لدفعة S3-U4/U5، 3 (أ)) */
    /* الخطوة الأولى: القاعدتان، لمسةً لكلٍّ (وما لُمس صحيحاً باقٍ) */
    if (item.step === 0) {
      if (TG(0)) { if (!done.size) { done.add('b'); mark('b'); item.bases = ['b']; }   /* الحلّ المشترك: السفلى معلَّمةٌ ممدودة، والطفل يلمس ما لا يلقاها */
        const m = helpG(svg), [P, R] = seg([...done][0]), L = Math.hypot(R[0] - P[0], R[1] - P[1]) || 1, d = [(R[0] - P[0]) / L, (R[1] - P[1]) / L]; geoLine(m, P[0] - d[0] * 40, P[1] - d[1] * 40, R[0] + d[0] * 40, R[1] + d[1] * 40, { color: THINK_INK, w: 2.4, dash: '7 5' }); await S('gen.a2.together.farmBases'); }
      else gmQ(tries === 0 && item.q || 'gen.a2.q.farmBases', liveAt(0));
      while (done.size < 2) { const T = A4_SIDE.filter(k => !done.has(k)).map(k => { const [P, R] = seg(k), g = el('g', { 'data-side4': k }, svg); el('line', { x1: P[0], y1: P[1], x2: R[0], y2: R[1], stroke: 'transparent', 'stroke-width': 24 }, g); return { g, k, seg: [P, R], label: labelText('a2Side.' + k) }; });
        const k = await tapOne(T, { ok: ['a', 'b'].filter(x => !done.has(x)), bad: done.size ? 'r' : 'l', kind: 'a4Side', near: 9 }); T.forEach(t => t.g.remove());
        if (k !== 'a' && k !== 'b') { live = false; item.bases = [...done]; item.touched = k; return { ans: 'bases|' + k + '|' + done.size, ctx }; }
        done.add(k); item.bases = [...done]; mark(k); SFX.tick(); tapAnswered(); }
      item.step = 1; await sleep(FAST ? 10 : 300); }
    farmLabs(svg, item, D, 'bases');
    /* الخطوة الثانية: الارتفاع بين ثلاث قطع (تُلمس القطعة نفسها) */
    const C = farmCands(item);
    if (item.step === 1) { const K = item.candK || (item.candK = shuffle(['h', 'leg', 'mid'])), COL = [[A2.h, 'h'], [A2.side, 'side'], [A2.mid, 'mid']], rot = (item.a + item.b + item.h) % 3;   /* ترتيب الرسم مخلوط، واللون بالجولة لا بالدور: لا تكون الأولى والبرتقالية الارتفاعَ دائماً (المراجعان A وB لدفعة S3-U4/U5، 1) */
      const T3 = K.map(k => { const [P0, R0] = C[k], [col, ck] = COL[(['h', 'leg', 'mid'].indexOf(k) + rot) % 3], P = D.M(P0), R = D.M(R0), g = el('g', { 'data-cand': k }, svg); geoLine(g, P[0], P[1], R[0], R[1], { color: col, w: k === 'leg' ? 5 : 3.2, dash: k === 'leg' ? null : '6 4' }); return { g, k, seg: [P, R], label: labelText('htSeg.' + ck) }; });
      if (TG(1)) { const F = C.h[1]; a2Right(helpG(svg), D.M(F), D.M([F[0], 1]), D.M([F[0] + C.s, 0]), 12, THINK_INK); await S('gen.a2.together.farmH'); } else gmQ('gen.a2.q.farmH', liveAt(1));
      const k = await tapOne(T3, { ok: 'h', bad: 'leg', kind: 'a4H', near: 12 }); T3.forEach(t => t.g.remove()); if (k !== 'h') { live = false; return { ans: 'h|' + k, ctx }; }
      item.step = 2; tapAnswered(); SFX.tick(); }
    farmLabs(svg, item, D, 'h');
    /* الخطوة الثالثة: المساحة */
    if (TG(2)) { ciEq(helpG(svg), 180, 232, `${farmEq(item)} = ؟`, THINK_INK, 17); await S('gen.a2.together.trap'); } else gmQ('gen.a2.q.farmArea', liveAt(2));
    const np = numberPick(shuffle(item.nums), item.A, { west: true, word: bigw }), k = await np.p; gmOff(); live = false; return { ans: +k === item.A ? 'ok' : 'area|' + k, ctx }; },
  judge(item, a) { const [w, v, n] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'bases') return { ok: false, err: +n ? 'trapAdjBases' : 'trapLegFirst' };   /* الساق بعد قاعدةٍ: ضلعٌ يلاقيها؛ والساق أولاً: الساقان قاعدتان */
    if (w === 'h') return { ok: false, err: v === 'leg' ? 'trapSlant' : 'heightMid' };
    const k = +v; return { ok: false, err: k === Math.max(item.a, item.b) * item.h ? 'trapBig' : k === Math.max(item.a, item.b) * item.h / 2 ? 'trapOneBase' : k === (item.a + item.b) * item.h ? 'trapNoHalf' : item.legs && k === (item.a + item.b) * Math.max(...item.legs) / 2 ? 'trapSlant' : 'a2AreaOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) a4Eq(c.svg, `${farmEq(item)} = ${item.A}`, 'farmok'); },   /* الصواب يُري نتيجته */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected && c.D) { const m = helpG(c.svg), D = c.D, Q = D.Q;
      if (w === 'bases') { const i = A4_SIDE.indexOf(v), j = (i + 2) % 4; for (const s of [i, j]) { const P = Q[s], R = Q[(s + 1) % 4], L = Math.hypot(R[0] - P[0], R[1] - P[1]) || 1, d = [(R[0] - P[0]) / L, (R[1] - P[1]) / L]; geoLine(m, P[0] - d[0] * 40, P[1] - d[1] * 40, R[0] + d[0] * 40, R[1] + d[1] * 40, { color: THINK_INK, w: 2.4, dash: '7 5' }); } }   /* الضلع الذي لمسه ومقابله ممدودان: الساقان تلتقيان إن مُدّتا، والقاعدتان لا */
      else if (w === 'h') { const C = farmCands(item); for (const k of ['h', 'leg', 'mid']) { const F = C[k][1], s = F[0] + .8 > item.b ? -1 : 1, a = D.M([F[0], .8]), o = D.M(F), b = D.M([F[0] + .8 * s, 0]); el('path', { d: `M${a[0]} ${a[1]} L${o[0]} ${o[1]} L${b[0]} ${b[1]}`, fill: 'none', stroke: '#c9a54a', 'stroke-width': 2.6 }, m); } }   /* ركن الورقة عند قدم كل قطعة: أيّها ينطبق على قطعته؟ */
      else { geoLine(m, Q[0][0], Q[0][1], Q[2][0], Q[2][1], { color: THINK_INK, w: 2.6, dash: '6 4' }); a2Poly(m, [Q[0], Q[1], Q[2]], A2.p1, { op: .45, w: 0 }); a2Poly(m, [Q[0], Q[2], Q[3]], A2.p2, { op: .45, w: 0 }); } }   /* القطر يقسمه مثلثين بالارتفاع نفسه: قاعدة كلٍّ منهما في الارتفاع ÷ 2 */
    await S(w === 'bases' ? 'gen.a2.hint.parts' : w === 'h' ? 'gen.ht.hint.heightPick' : 'gen.a2.hint.farmArea'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 3; if (c && c.svg && c.svg.isConnected && c.D) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const Q = c.D.Q, g = el('g', { 'pointer-events': 'none', 'data-farmrv': s0 }, c.svg);
      if (s0 === 0) for (const [P, R] of [[Q[0], Q[1]], [Q[3], Q[2]]]) { geoLine(g, P[0], P[1], R[0], R[1], { color: A2.ok, w: 6 }); a2Chev(g, P, R, '#fff'); }
      else if (s0 === 1) { const [T, F] = farmCands(item).h, t = c.D.M(T), f = c.D.M(F); geoLine(g, t[0], t[1], f[0], f[1], { color: A2.ok, w: 4 }); }
      else a4Eq(g, `${farmEq(item)} = ${item.A}`, 'farmrvq'); }   /* الكشف يُري جواب الخطوة على المسرح */
    if (s0 === 0) await S('gen.a2.reveal.parts'); else if (s0 === 1) await S('gen.ht.reveal.pick'); else { await S('gen.ht.reveal.num', { noGap: true }); await S(bigw(item.A), { append: true }); } },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د2 «الطائرة الورقية»: A المساحة المطلوبة، وp القطر الأفقي أو r القائم (المعلوم منهما ثابت، والآخر يُضبط)، وبلا كليهما مربّعٌ قطراه معاً؛ cut تقاطع الطائرة ---------- */
ITEM.kiteAreaGame = {
  make(spec) { const tune = spec.p == null && spec.r == null ? 'both' : spec.r == null ? 'r' : 'p', want = tune === 'both' ? Math.sqrt(2 * spec.A) : 2 * spec.A / (tune === 'r' ? spec.p : spec.r);
    /*T*/if (TESTHOOK && (!Number.isInteger(want) || want < 2 || want > 8 || (spec.n0 ?? 2) === want)) testBug('kiteAreaGame: قطر غير صالح');/*/T*/
    const P = tune === 'p' || tune === 'both' ? want : spec.p, R = tune === 'r' || tune === 'both' ? want : spec.r;
    return { ...spec, tune, want, P, R, step: 0, tag: 'kite-area-' + tune }; },
  dims(item, n) { return item.tune === 'r' ? [item.p, n] : item.tune === 'p' ? [n, item.r] : [n, n]; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const u = item.u || 'cm', G = a2Grid(svg, 12, 10); let n = item.nNow ?? item.n0 ?? 2, sh = null; const ctx = { svg, setN: v => { n = v; draw(); } };
    const goal = el('text', { x: 180, y: 226, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: A2.ink, stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', direction: 'rtl', 'pointer-events': 'none' }, svg); goal.textContent = `${labelText('htGoal')} ${MS(String(item.A))} ${a2U2(u)}`;
    const draw = () => { if (sh) sh.remove(); sh = el('g', {}, svg); svg.insertBefore(sh, goal); const [p, r] = ITEM.kiteAreaGame.dims(item, n); ctx.Q = a2Diag(sh, { p, r, cut: item.tune === 'r' ? item.cut ?? Math.round(p * .4) : p / 2, u }, { G }).Q;
      if (tries === 2 && t0 === 0 && item.step === 0) htAreaNow(sh, { fig: 'tri', b: p, u }, r, 38); item.nNow = n; };   /* المستوى الثاني: مساحة الطائرة الآن، تتبع كل ضبط */
    if (item.step === 0) { const lab = item.tune === 'r' ? ['htLower', 'htHigher'] : ['htNarrow', 'htWider'];
      if (TG(0)) { n = item.want + (n < item.want ? -1 : 1); draw(); a4Note(helpG(svg), labelText('a2RuleDiag')); await S('gen.a2.together.kite'); }
      else { draw(); gmQ(tries === 0 && item.q || (item.tune === 'r' ? 'gen.a2.q.kite' : item.tune === 'p' ? 'gen.a2.q.kiteP' : 'gen.a2.q.kiteSq'), liveAt(0)); }
      const v = await gmStep(item, n, 2, 8, item.want, lab, x => { n = x; draw(); }, { vert: item.tune === 'r' }); gmOff();
      if (v !== item.want) { live = false; return { ans: 'tune|' + v, ctx }; } item.step = 1; }
    live = false; return { ans: 'ok', ctx }; },   /* الضبط وحده كالمرجع: خطوة «تحقّقي: كم المساحة؟» جوابها المساحة المطلوبة المكتوبة تحت الرسم (المراجع A لدفعة S3-U4/U5، 2)؛ والصواب يكتب التعويض */
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'tune') { const [p, r] = ITEM.kiteAreaGame.dims(item, +v); return { ok: false, err: p * r === item.A ? 'dgNoHalf' : item.tune === 'both' ? 'dgTuneOffSq' : 'dgTuneOff' }; }   /* قطران حاصلهما المساحة نفسها: نسي النصف؛ والمربع بلا عودٍ ثابت (المراجع A، 3 (ب)) */
    return { ok: false, err: (item.vn.find(([x]) => x === +v) || [])[1] || 'a2AreaOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); a4Top(c.svg, `${item.P} × ${item.R} ÷ 2 = ${item.A}`, 'kiteok'); } },   /* الصواب يُري نتيجته: التعويض */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) {
      if (w === 'tune') { const [p, q] = ITEM.kiteAreaGame.dims(item, +v); htAreaNow(c.svg, { fig: 'tri', b: p, u: item.u }, q, 38); }   /* مساحة طائرة الطفل كما ضبطها */
      else if (c.Q) { const xs = c.Q.map(q => q[0]), ys = c.Q.map(q => q[1]), x = Math.min(...xs), y = Math.min(...ys); el('rect', { x, y, width: Math.max(...xs) - x, height: Math.max(...ys) - y, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '7 5' }, helpG(c.svg)); } }   /* المستطيل حولها، وبُعداه القطران: الطائرة نصفه */
    await S(w === 'tune' ? 'gen.a2.hint.kite' : 'gen.a2.hint.diag'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; item.nNow = item.want; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); if (c.setN) c.setN(item.want); a4Top(c.svg, `${item.P} × ${item.R} ÷ 2 = ${item.A}`, 'kiterv'); }   /* الكشف: القطر بطوله الصحيح، والتعويض */
    await S(item.tune === 'both' ? 'gen.a2.reveal.kiteSq' : 'gen.a2.reveal.kite'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د3 «مهندس المخططات»: fig house | paraRect | trapRect وأبعاده (A2_FIG)؛ القطع الجيّد، ثم مساحة الجزء غير المستطيل، ثم الكل ---------- */
const planPartEq = s => s.fig === 'house' ? `${s.w} × ${s.hr} ÷ 2` : s.fig === 'trapRect' ? `(${s.a} + ${s.b}) × ${s.h} ÷ 2` : `${s.b} × ${s.h}`;
function planPartHelp(m, item, Q) { const st = { fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' };   /* خطوطٌ بلا تعبئة: لا تغطّي أطوال المخطط (RUNGG) */
  if (Q.length === 3) { const xs = Q.map(q => q[0]), ys = Q.map(q => q[1]); el('rect', { x: Math.min(...xs), y: Math.min(...ys), width: Math.max(...xs) - Math.min(...xs), height: Math.max(...ys) - Math.min(...ys), ...st }, m); return; }   /* المثلث نصف المستطيل حوله */
  if (item.fig === 'trapRect') { geoLine(m, Q[0][0], Q[0][1], Q[2][0], Q[2][1], { color: THINK_INK, w: 2.8, dash: '6 4' }); return; }   /* القطر يقسمه مثلثين */
  const by = Math.max(...Q.map(q => q[1])), bot = Q.filter(q => Math.abs(q[1] - by) < 1).sort((a, b) => a[0] - b[0]), top = Q.filter(q => Math.abs(q[1] - by) >= 1).sort((a, b) => a[0] - b[0]); if (bot.length !== 2 || top.length !== 2) return;
  const [A, B] = bot, [D, Cc] = top, dx = B[0] - A[0];   /* متوازي الأضلاع: المثلث عند طرفه ينتقل إلى الطرف الآخر فيصير مستطيلاً */
  if (D[0] > A[0]) { const Fd = [D[0], A[1]]; el('polygon', { points: polyStr([A, Fd, D]), ...st, 'stroke-dasharray': '2 3' }, m); geoLine(m, D[0], D[1], Fd[0], Fd[1], { color: THINK_INK, w: 2.4, dash: '4 4' }); el('polygon', { points: polyStr([B, [Fd[0] + dx, A[1]], Cc]), ...st }, m); }
  else { const Fc = [Cc[0], B[1]]; el('polygon', { points: polyStr([B, Fc, Cc]), ...st, 'stroke-dasharray': '2 3' }, m); geoLine(m, Cc[0], Cc[1], Fc[0], Fc[1], { color: THINK_INK, w: 2.4, dash: '4 4' }); el('polygon', { points: polyStr([A, [Fc[0] - dx, B[1]], D]), ...st }, m); } }
const A4_CUT = { a: [A2.side, '7 5'], b: [A2.mid, '2 6'] };   /* لون القطع ونقشه بحرفه لا بصوابه: الأزرق ليس دائماً الجيّد */
ITEM.planCutGame = {
  make(spec) { const { F, want, errs } = a2CompData(spec), P = F.parts[1], R = F.parts[0], ks = shuffle(['a', 'b']);
    const pn = a4Uq([[P.A, 'ok'], ...(P.full != null ? [[P.full, 'compNoHalf'], [P.A / 2, 'areaHalf']] : []), ...(P.big != null ? [[P.big, 'trapBig']] : []), ...(P.para ? [[P.A / 2, 'areaHalf']] : []), [R.A, 'compWrongPart']]).slice(0, 3);   /* ونصف النصف أصغر من الجواب (المراجع A، 15)؛ والمستطيل بدل الجزء وسمه (المراجع A، 3) */
    /*T*/if (TESTHOOK && (pn.length < 3 || want > 100 || !F.cut)) testBug('planCutGame: خيارات الجزء أقلّ من ثلاثة');/*/T*/
    return { ...spec, want, PA: P.A, RA: R.A, pn, nums: a2Mix(want, [R.A, want + 10]), good: ks[0], badK: ks[1], step: 0, tag: 'plan-cut-' + spec.fig }; },   /* المجموع: المستطيل وحده، وجمعٌ خاطئ؛ لا أخطاء الجزء ومساحته مكتوبة (المراجع A لدفعة S3-U4/U5، 4) */
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const C = a2CompDraw(svg, item, { cut: false }), F = C.F, ctx = { svg, C }, cen = p => { const Q = p.poly.map(C.M); return [Q.reduce((s, q) => s + q[0], 0) / Q.length, Q.reduce((s, q) => s + q[1], 0) / Q.length]; };
    /* الخطوة الأولى: القطع (يُلمس الخطّ نفسه) */
    if (item.step === 0) { const T = [[item.good, F.cut], [item.badK, F.bad]].map(([k, sg]) => { const a = C.M(sg[0]), b = C.M(sg[1]), g = el('g', { 'data-cut': k }, svg); el('line', { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: 'transparent', 'stroke-width': 24 }, g); geoLine(g, a[0], a[1], b[0], b[1], { color: A4_CUT[k][0], w: 3.6, dash: A4_CUT[k][1] }); return { g, k, seg: [a, b], label: labelText('a2Cut.' + k) }; });
      if (TG(0)) { a2Poly(helpG(svg), F.parts[0].poly.map(C.M), 'none', { stroke: THINK_INK, w: 3, op: 1 }); await S('gen.a2.together.planCut'); } else gmQ(tries === 0 && item.q || 'gen.a2.q.planCut', liveAt(0));   /* الحلّ المشترك: المستطيل محدَّد، والطفل يلمس القطع الذي يفصله */
      const k = await tapOne(T, { ok: item.good, bad: item.badK, kind: 'a4Cut', near: 12 }); T.forEach(t => t.g.remove());
      if (k !== item.good) { live = false; return { ans: 'cut|' + k, ctx }; } item.step = 1; tapAnswered(); SFX.tick(); }
    { const g = el('g', { 'pointer-events': 'none', 'data-parts': 1 }, svg), a = C.M(F.cut[0]), b = C.M(F.cut[1]); F.parts.forEach((p, i) => a2Poly(g, p.poly.map(C.M), [A2.p1, A2.p2][i % 2], { op: .7, w: 1.5 })); geoLine(g, a[0], a[1], b[0], b[1], { color: A2.ink, w: 2.4, dash: '6 5' }); svg.insertBefore(g, C.g.nextSibling); C.g.querySelectorAll('text').forEach(t => svg.appendChild(t)); }   /* الجزءان ملوّنان تحت الأطوال */
    /* الخطوة الثانية: مساحة الجزء غير المستطيل */
    if (item.step === 1) { if (TG(1)) { ciEq(helpG(svg), 180, 232, `${planPartEq(item)} = ؟`, THINK_INK, 17); await S('gen.a2.together.planPart'); } else gmQ('gen.a2.q.planPart.' + item.fig, liveAt(1));
      const np = numberPick(shuffle(item.pn.map(([v]) => v)), item.PA, { west: true, word: halfw }), k = await np.p; gmOff(); if (+k !== item.PA) { live = false; return { ans: 'part|' + k, ctx }; } item.step = 2; tapAnswered(); SFX.tick(); }
    { let p = cen(F.parts[1]); for (const [T, Fo, , sg] of F.hts || []) { const L = C.M([Fo[0] + .85 * sg, (T[1] + Fo[1]) / 2]); if (Math.hypot(p[0] - L[0], p[1] - L[1]) < 36) p = [L[0] + (p[0] < L[0] ? -1 : 1) * 40, p[1]]; }   /* بعيداً عن طول الارتفاع: كان «٨» ملتصقاً بـ«٢ سم» (المراجع A لدفعة S3-U4/U5، 13 (ب)) */
      const t = htLab(svg, p, MS(String(item.PA)), A2.ok, 17); t.setAttribute('data-partA', 1); }
    /* الخطوة الثالثة: المساحة كلها */
    if (TG(2)) { ciEq(helpG(svg), 180, 232, `${item.RA} + ${item.PA} = ؟`, THINK_INK, 17); await S('gen.a2.together.planTotal'); } else gmQ('gen.a2.q.planTotal', liveAt(2));
    const np = numberPick(shuffle(item.nums), item.want, { west: true, word: bigw }), k = await np.p; gmOff(); live = false; return { ans: +k === item.want ? 'ok' : 'tot|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'cut') return { ok: false, err: 'compCutOdd' };
    if (w === 'part') return { ok: false, err: (item.pn.find(([x]) => x === +v) || [])[1] || 'a2AreaOff' };
    const k = +v; return { ok: false, err: k === item.PA || k === item.RA ? 'compPart' : 'compAddOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) a4Eq(c.svg, `${item.RA} + ${item.PA} = ${item.want}`, 'planok'); },
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected && c.C) { const C = c.C, m = helpG(c.svg);
      if (w === 'cut') { const a = C.M(C.F.bad[0]), b = C.M(C.F.bad[1]), cc = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; geoLine(m, a[0], a[1], b[0], b[1], { color: A4_CUT[item.badK][0], w: 3, dash: A4_CUT[item.badK][1] }); for (const s2 of [1, -1]) geoLine(m, cc[0] - 12, cc[1] - 12 * s2, cc[0] + 12, cc[1] + 12 * s2, { color: A2.bad, w: 4 }); }   /* القطع الذي لمسه مشطوب: أجزاؤه غير مألوفة */
      else if (w === 'part') planPartHelp(m, item, C.F.parts[1].poly.map(C.M));   /* أداةٌ لا حدّ: نسخة المثلث تُكمل مستطيلاً، والقطر يقسم شبه المنحرف، وقطعة متوازي الأضلاع تنتقل (المراجع A لدفعة S3-U4/U5، 14 (ب)) */
      else { const v = +String(r.ans).split('|')[1], miss = v === item.RA ? 1 : v === item.PA ? 0 : null; for (const i of miss == null ? [0, 1] : [miss]) a2Poly(m, C.F.parts[i].poly.map(C.M), 'none', { stroke: THINK_INK, w: 4, op: 1 }); } }   /* المجموع: الجزء الذي غاب عن جواب الطفل محدَّداً (المراجع A، 14 (ج))؛ بلا «؟» فوق أطواله ومساحته (RUNGG) */
    await S(w === 'cut' ? 'gen.a2.hint.cut' : w === 'part' ? 'gen.a2.hint.planPart' : 'gen.a2.hint.comp'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 3; if (c && c.svg && c.svg.isConnected && c.C) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const C = c.C, g = el('g', { 'pointer-events': 'none', 'data-planrv': s0 }, c.svg);
      if (s0 === 0) { const a = C.M(C.F.cut[0]), b = C.M(C.F.cut[1]); C.F.parts.forEach((p, i) => a2Poly(g, p.poly.map(C.M), [A2.p1, A2.p2][i % 2], { op: .7, w: 1.5 })); geoLine(g, a[0], a[1], b[0], b[1], { color: A2.ok, w: 4 }); c.svg.insertBefore(g, C.g.nextSibling); C.g.querySelectorAll('text').forEach(t => c.svg.appendChild(t)); }   /* الجزءان تحت الأطوال */
      else a4Eq(g, s0 === 1 ? `${planPartEq(item)} = ${item.PA}` : `${item.RA} + ${item.PA} = ${item.want}`, 'planrvq'); }
    if (s0 === 0) await S('gen.a2.reveal.cut'); else { await S('gen.ht.reveal.num', { noGap: true }); await S(s0 === 1 ? halfw(item.PA) : bigw(item.want), { append: true }); } },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د4 «محوّل فرجار للمساحات»: v وfrom m2 | cm2، أو room [ط، ع] بالمتر (مساحتها أولاً ثم إلى سم²)؛ العملية، ثم قرص العدد، ثم الناتج ---------- */
const A4_F = [10, 100, 1000, 10000];
ITEM.areaMachineGame = {
  make(spec) { const room = spec.room, from = room ? 'm2' : spec.from, v = room ? room[0] * room[1] : spec.v, op = from === 'm2' ? 'mul' : 'div', out = op === 'mul' ? v * 10000 : v / 10000;
    /*T*/if (TESTHOOK && (!Number.isInteger(out) || (room && (2 * (room[0] + room[1]) === v || room[0] + room[1] === v)))) testBug('areaMachineGame: تحويل غير صحيح أو محيط الغرفة يساوي مساحتها');/*/T*/
    const vn = [[out, 'ok'], [op === 'mul' ? v * 100 : v / 100, 'a2Conv100'], [op === 'mul' ? v * 1000 : v / 1000, 'a2Factor']].filter(([x]) => Number.isInteger(x) && x > 0);
    const an = room ? [[v, 'ok'], [2 * (room[0] + room[1]), 'roomPerim'], [room[0] + room[1], 'areaSum']] : null;
    return { ...spec, from, v, op, out, vn, an, step: 0, steps: [...(room ? ['area'] : []), 'op', 'f', 'out'], tag: 'a2-machine-game' + (room ? '-room' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const cur = () => item.steps[item.step], to = item.from === 'm2' ? 'cm2' : 'm2', g = el('g', { 'pointer-events': 'none' }, svg), ctx = { svg };
    el('rect', { x: 132, y: 54, width: 96, height: 100, rx: 16, fill: '#6c7fa8', stroke: '#4a5a80', 'stroke-width': 3 }, g); el('circle', { cx: 180, cy: 74, r: 9, fill: '#f2b33d' }, g);
    const disp = el('text', { x: 180, y: 124, 'text-anchor': 'middle', 'font-size': 21, 'font-weight': 800, fill: '#fff', direction: 'ltr', 'data-disp': 1 }, g); ctx.disp = disp;
    const showDisp = () => { mfSet(disp, item.opNow ? (item.opNow === 'mul' ? '× ' : '÷ ') + (item.fNow ? String(item.fNow) : '؟') : '؟'); }; showDisp();   /* الشاشة صيغةٌ باتجاه أرقامي (المراجع A لدفعة S3-U4/U5، 10 (أ)) */
    const inCard = a2Card(g, 285, 104, cur() === 'area' ? null : item.v, item.from, { w: 98, fs: 16 }), out = a2Card(g, 75, 104, null, to, { w: 98, fs: 16, stroke: THINK_INK, col: THINK_INK, dash: '6 4' }); ctx.out = out; ctx.inCard = inCard;
    inCard.t.setAttribute('data-incard', 1); out.t.setAttribute('data-outcard', 1);
    for (const x2 of [230, 130]) geoArrow(g, x2, 104, 180, A2.ink, 8);
    let RM = null; if (item.room) { const [l, w] = item.room, k = Math.min(70 / l, 40 / w), W = l * k, H = w * k, x0 = 285 - W / 2, y0 = 158; RM = { l, w, k, W, H, x0, y0 };
      el('rect', { x: x0, y: y0, width: W, height: H, fill: '#f2e6cf', stroke: '#b9794e', 'stroke-width': 2.4 }, g); htLab(g, [285, y0 + H + 15], htCm(l, 'm'), A2.ink, 13); htLab(g, [x0 - 20, y0 + H / 2], htCm(w, 'm'), A2.ink, 13); } ctx.RM = RM;
    for (;;) { const c = cur(), si = item.step;
      if (c === 'area') { if (TG(si)) { ciEq(helpG(svg), 180, 222, `${item.room[0]} × ${item.room[1]} = ؟`, THINK_INK, 17); await S('gen.a2.together.room'); } else gmQ(tries === 0 && item.q || 'gen.a2.q.machineRoom', liveAt(si));
        const np = numberPick(shuffle(item.an.map(([v]) => v)), item.v, { west: true, word: bigw }), k = await np.p; gmOff(); if (+k !== item.v) { live = false; return { ans: 'area|' + k, ctx }; }
        inCard.t.textContent = `${MS(String(item.v))} ${labelText('arM2')}`; item.step++; tapAnswered(); SFX.tick(); continue; }
      if (c === 'op') { if (TG(si)) { hintCard(svg, 180, 214, labelText(item.op === 'mul' ? 'a2SmallerMore' : 'a2BiggerLess')); await S('gen.a2.together.machineOp'); } else gmQ(si === 0 && tries === 0 && item.q || 'gen.a2.q.machineOp', liveAt(si));
        const op = await choosePick([['mul', '×', '<i></i>', 'gen.len.op.mul'], ['div', '÷', '<i></i>', 'gen.len.op.div']], item.op); gmOff(); SFX.tick();
        if (op !== item.op) { live = false; return { ans: 'op|' + op, ctx }; } item.opNow = op; showDisp(); item.step++; tapAnswered(); continue; }
      if (c === 'f') { let n0 = item.fIdx ?? 0; if (TG(si)) { n0 = 2; hintCard(svg, 180, 214, `1 ${labelText('arM2')} = 100 × 100 ${labelText('arCm2')}`); await S('gen.a2.together.machineF'); } else gmQ('gen.a2.q.machineF', liveAt(si));   /* الحلّ المشترك: القرص على الألف، والطفل يديره خطوةً */
        const n = await gmStep(item, n0, 0, 3, 3, ['a2FLess', 'a2FMore'], v => { item.fIdx = v; item.fNow = A4_F[v]; showDisp(); }); gmOff();
        if (n !== 3) { live = false; return { ans: 'f|' + A4_F[n], ctx }; } item.step++; tapAnswered(); SFX.tick(); continue; }
      /* الناتج */
      if (TG(si)) { ciEq(helpG(svg), 180, 214, `${item.v} ${item.op === 'mul' ? '×' : '÷'} 10000 = ؟`, THINK_INK, 17); await S('gen.a2.together.machineOut'); } else gmQ('gen.a2.q.machineOut', liveAt(si));
      const np = numberPick(shuffle(item.vn.map(([v]) => v)), item.out, { west: true, word: bigw }), k = await np.p; gmOff(); live = false; return { ans: +k === item.out ? 'ok' : 'out|' + k, ctx }; } },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'op') return { ok: false, err: 'convDir' };
    if (w === 'f') return { ok: false, err: +v === 100 ? 'a2Conv100' : 'a2Factor' };
    if (w === 'area') return { ok: false, err: (item.an.find(([x]) => x === +v) || [])[1] || 'areaOff' };
    return { ok: false, err: (item.vn.find(([x]) => x === +v) || [])[1] || 'a2Factor' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.out && c.svg && c.svg.isConnected) { c.out.t.textContent = `${MS(String(item.out))} ${labelText(item.from === 'm2' ? 'arCm2' : 'arM2')}`; c.out.t.setAttribute('fill', A2.ok); c.out.t.setAttribute('data-machok', 1); } },   /* الصواب يُخرج الناتج من الآلة */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (w === 'area' && c.RM) { const { l, w: wd, k, W, H, x0, y0 } = c.RM; for (let i = 1; i < l; i++) geoLine(m, x0 + i * k, y0, x0 + i * k, y0 + H, { color: THINK_INK, w: 1.4 }); for (let j = 1; j < wd; j++) geoLine(m, x0, y0 + j * k, x0 + W, y0 + j * k, { color: THINK_INK, w: 1.4 }); }   /* الغرفة مقسومةً أمتاراً مربعة: يعدّها الطفل صفّاً صفّاً */
      else if (w === 'op') { a2Grid100(m, 180, 180, 44); geoLine(m, 236, 230, 124, 230, { color: THINK_INK, w: 2.6 }); geoArrow(m, 124, 230, 180, THINK_INK, 9); }   /* المتر المربع مقسوماً سنتيمترات، وسهمٌ من الدخل إلى الخرج (المراجع A، 14 (أ)) */
      else a2Grid100(m, 75, 186, 52); }   /* المتر المربع عشرةً في عشرة وضلعه «١٠٠ سم»: يعدّ الطفل */
    await S(w === 'area' ? 'gen.a2.hint.room' : w === 'op' ? 'gen.a2.hint.machineOp' : item.from === 'm2' ? 'gen.a2.hint.toCm2' : 'gen.a2.hint.toM2'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step, k = item.steps[s0]; item.step = item.steps.length; item.opNow = item.op; item.fNow = 10000; item.fIdx = 3;
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove());
      if (k === 'area') c.inCard.t.textContent = `${MS(String(item.v))} ${labelText('arM2')}`; mfSet(c.disp, (item.op === 'mul' ? '× ' : '÷ ') + '10000');
      c.out.t.textContent = `${MS(String(item.out))} ${labelText(item.from === 'm2' ? 'arCm2' : 'arM2')}`; c.out.t.setAttribute('data-machrv', 1); }   /* الكشف: العملية والعدد على الآلة، والناتج */
    if (k === 'area') { await S('gen.ht.reveal.num', { noGap: true }); await S(bigw(item.v), { append: true }); } else await S(item.op === 'mul' ? 'gen.a2.reveal.mul' : 'gen.a2.reveal.div'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* «صحّح ثم علّل» في مغامرة فوضى المساحات: ما قالته فوضى والصحيح من البند نفسه (القاعدة الكبرى وحدها، والمئة بدل عشرة الآلاف)، والمستطيل بصيغة القطرين بمثال المرجع (D75) */
ITEM.trapArea.cap = (x, err0) => err0 === 'trapBig' && x.ask !== 'perim' ? [fwEq(`${Math.max(x.a, x.b)} × ${x.h} = ${Math.max(x.a, x.b) * x.h}`), fwEq(`${farmEq(x)} = ${x.A}`)] : null;
ITEM.diagFit.cap = (x, err0) => err0 === 'dgFitNotPerp' ? [fwEq('10 × 10 ÷ 2 = 50'), fwEq('8 × 6 = 48')] : null;
ITEM.a2Conv.cap = (x, err0) => { if (err0 !== 'a2Conv100') return null; const to = x.from === 'm2' ? 'cm2' : 'm2', w = x.from === 'm2' ? x.v * 100 : x.v / 100, U2 = u => labelText(u === 'm2' ? 'arM2' : 'arCm2'), L = n => `${MS(String(x.v))} ${U2(x.from)} = ${MS(String(n))} ${U2(to)}`; return [L(w), L(x.want)]; };
