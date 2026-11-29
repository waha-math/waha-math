/* =====================================================================
   S3-U5 «الإحداثيات»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «صائد الكنوز» (treasureGame): الكنز يعطي زوجاً؛ يمشي المستكشف من الأصل يميناً بالعدد الأول، ثم يصعد بالثاني، فيظهر الكنز
   د2 «قبطان السفينة» (shipGame): الجزيرة على الشبكة؛ يعطي الطفل السفينةَ العدد الأول فتبحر يميناً إليه، ثم الثاني فتصعد، فتصل أو تخطئ الجزيرة أمامه
   د3 «المسافر» (travelGame): يقطع الطريق من المحطة إلى المحطة قفزةً قفزة، ثم يعدّ المسافة بين المحطتين
   د4 «رسّام الإحداثيات» (painterGame): يعيّن الرؤوس واحداً واحداً بترتيب القائمة، فيُوصل كلٌّ بما قبله وتظهر الصورة تدريجياً
   ===================================================================== */
const C5_HOP = (parent, A, B, vert, col = CO.pt2, w = 2.6) => el('path', { d: vert ? `M${A[0]} ${A[1]} Q${A[0] + 14} ${(A[1] + B[1]) / 2} ${B[0]} ${B[1]}` : `M${A[0]} ${A[1]} Q${(A[0] + B[0]) / 2} ${A[1] - 14} ${B[0]} ${B[1]}`, fill: 'none', stroke: col, 'stroke-width': w, 'pointer-events': 'none' }, parent);
/* قفزاتٌ على خطٍّ من الشبكة: from وto إحداثيان على المحور المتحرّك، fixed الإحداثي الثابت؛ nums: رقم كل قفزة فوقها (المستوى الثاني من موضع الطفل) */
function c5Hops(parent, Pl, from, to, fixed, vert, o = {}) { const g = el('g', { 'pointer-events': 'none' }, parent), s = to >= from ? 1 : -1, P = v => vert ? Pl.P(fixed, v) : Pl.P(v, fixed);
  for (let v = from, i = 1; v !== to; v += s, i++) { const A = P(v), B = P(v + s); C5_HOP(g, A, B, vert, o.col || CO.pt2); if (o.nums) htLab(g, vert ? [A[0] + (A[0] < 80 ? 22 : -22), (A[1] + B[1]) / 2] : [(A[0] + B[0]) / 2, A[1] + (o.below ? 19 : -18)], MS(String(i)), o.col || THINK_INK, 13); }   /* الرقم فوق القفزة (وتحتها إن كانت التسميات فوق)، والرأسيّ يسارها (ويمينها عند المحور) */
  return g; }
/* المستكشف (أو المسافر، أو السفينة) رمزٌ عند نقطةٍ من الشبكة */
/* فوق نقطته لا عليها: رأس الدبّوس والسفينة عند التقاطع، فلا يغطّيان أعداد المحور تحته */
function c5Token(parent, Pl, x, y, art) { const [px, py] = Pl.P(x, y), g = el('g', { 'pointer-events': 'none', 'data-token': 1 }, parent);
  if (art === 'ship') { el('path', { d: `M${px - 13} ${py - 9} L${px + 13} ${py - 9} L${px + 8} ${py - 1} L${px - 8} ${py - 1}Z`, fill: '#8a5a33', stroke: '#5a3a20', 'stroke-width': 1.5 }, g); el('path', { d: `M${px} ${py - 9} L${px} ${py - 28} L${px + 11} ${py - 13}Z`, fill: '#fff', stroke: CO.ink, 'stroke-width': 1.4 }, g); }
  else { el('path', { d: `M${px} ${py} L${px - 5} ${py - 11} L${px + 5} ${py - 11}Z`, fill: CO.pt2 }, g); el('circle', { cx: px, cy: py - 15, r: 7.5, fill: CO.pt2, stroke: '#fff', 'stroke-width': 2 }, g); el('circle', { cx: px, cy: py - 16, r: 2.6, fill: '#fff' }, g); }
  el('circle', { cx: px, cy: py, r: 2.6, fill: CO.ink }, g); return g; }
/* الجزيرة فوق نقطتها (وعلى المحور لا تغطّي أعداده) */
function c5Island(parent, Pl, x, y) { const [px, py] = Pl.P(x, y), g = el('g', { 'pointer-events': 'none', 'data-island': 1 }, parent);
  el('ellipse', { cx: px, cy: py - 4, rx: 13, ry: 5.5, fill: '#e9d9a6', stroke: '#b9a26a', 'stroke-width': 1.5 }, g); el('path', { d: `M${px} ${py - 5} L${px + 1} ${py - 19} M${px + 1} ${py - 19} Q${px + 9} ${py - 23} ${px + 12} ${py - 17} M${px + 1} ${py - 19} Q${px - 7} ${py - 24} ${px - 11} ${py - 17}`, fill: 'none', stroke: '#4c8a3a', 'stroke-width': 2.4, 'stroke-linecap': 'round' }, g); el('circle', { cx: px, cy: py, r: 3.2, fill: CO.ink }, g); return g; }
const c5PairErr = (n, want, other, onAxis) => n === other ? (onAxis ? 'coordAxisSwap' : 'coordSwap') : n === want + 1 ? 'coordFromOne' : 'coordOff';

/* ---------- د1 «صائد الكنوز»: x، y؛ الخطوة الأولى يميناً بالأول، والثانية لأعلى بالثاني ---------- */
ITEM.treasureGame = {
  make(spec) { /*T*/if (TESTHOOK && (spec.x === spec.y || spec.x > 10 || spec.y > 8)) testBug('treasureGame: زوجٌ غير صالح');/*/T*/ return { ...spec, step: 0, tag: 'co-treasure' + (spec.x === 0 || spec.y === 0 ? '-axis' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const Pl = coPlane(svg, { pad: 34 }), ctx = { svg, Pl }; coCard(svg, item.x, item.y, null); let tok = null, trail = null;
    const draw = (x, y) => { if (tok) tok.remove(); if (trail) trail.remove(); trail = el('g', { 'pointer-events': 'none', 'data-trail': 1 }, svg); c5Hops(trail, Pl, 0, x, 0, false); c5Hops(trail, Pl, 0, y, x, true); tok = c5Token(svg, Pl, x, y); ctx.at = [x, y]; };
    if (item.step === 0) { let n0 = item.xNow ?? 0; if (TG(0)) { n0 = Math.max(0, item.x - 1); c5Hops(helpG(svg), Pl, 0, n0, 0, false, { col: THINK_INK }); if (!item.x) a4Note(helpG(svg), labelText('coNoRight'), 40).setAttribute('x', 140); await S(item.x ? 'gen.co.together.treasX' : 'gen.co.together.treasX0'); }   /* الحلّ المشترك: مشينا القفزات إلا آخرها، والأخيرة للطفل */
      else gmQ(tries === 0 && item.q || 'gen.co.q.treasX', liveAt(0));   /* الزوج على البطاقة لا في الجملة: «أربعةٌ يميناً» يقول الجواب */
      const n = await gmStep(item, n0, 0, 10, item.x, ['htLeft', 'htRight'], v => { item.xNow = v; draw(v, 0); }); gmOff();
      if (n !== item.x) { live = false; return { ans: 'x|' + n, ctx }; } item.step = 1; item.xNow = n; tapAnswered(); SFX.tick(); }
    /* الخطوة الثانية: لأعلى */
    let n0 = item.yNow ?? 0; if (TG(1)) { n0 = Math.max(0, item.y - 1); c5Hops(helpG(svg), Pl, 0, n0, item.x, true, { col: THINK_INK }); await S('gen.co.together.treasY'); } else gmQ('gen.co.q.treasY', liveAt(1));
    const n = await gmStep(item, n0, 0, 8, item.y, ['coStepDown', 'coStepUp'], v => { item.yNow = v; draw(item.x, v); }, { vert: true }); gmOff(); live = false;
    return { ans: n === item.y ? 'ok' : 'y|' + n, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; return { ok: false, err: w === 'x' ? c5PairErr(+v, item.x, item.y, item.x === 0) : c5PairErr(+v, item.y, item.x, item.y === 0) }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const g = coDot(c.svg, c.Pl, item.x, item.y, { art: 'treasure', pair: true }); g.setAttribute('data-treasok', 1); } },   /* الكنز يظهر عند التقاطع، وزوجه */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (w === 'x') c5Hops(m, c.Pl, 0, +v, 0, false, { nums: true, col: THINK_INK }); else c5Hops(m, c.Pl, 0, +v, item.x, true, { nums: true, col: THINK_INK }); }   /* قفزات الطفل مرقّمةً: كم {مشيتَ}؟ وكم في الزوج؟ */
    await S(w === 'x' ? 'gen.co.hint.treasX' : 'gen.co.hint.treasY'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; item.xNow = item.x; item.yNow = item.y; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-trail],[data-token]').forEach(e => e.remove());
      await coWalk(c.svg, c.Pl, item.x, s0 === 0 ? 0 : item.y, { ms: 140 }); c5Token(c.svg, c.Pl, item.x, s0 === 0 ? 0 : item.y).setAttribute('data-treasrv', s0); }   /* الكشف: المشي الصحيح لخطوته */
    await S(s0 === 0 ? 'gen.co.reveal.treasX' : 'gen.co.reveal.place', { noGap: true }); await S(coLine(item.x, item.y), { append: true }); },
  praise: () => 'praisePlace', twin(item) { return item.twin || null; },
};

/* ---------- د2 «قبطان السفينة»: x، y موضع الجزيرة؛ يختار الطفل العدد الأول فتبحر السفينة يميناً، ثم الثاني فتصعد ---------- */
function shipOpts(want, other, top) { const L = [[want, 'ok'], [other, 'coordSwap'], [want + 1, 'coordSquare'], [want - 1, 'coordOff'], [want + 2, 'coordOff']].filter(([v], i, X) => v >= 0 && v <= top && X.findIndex(y => y[0] === v) === i); return L.slice(0, 3); }
async function shipSail(c, from, to, vert, fixed) { const s = to >= from ? 1 : -1; for (let v = from; v !== to; v += s) { const P = vert ? [fixed, v + s] : [v + s, fixed]; c.tok.remove(); c.tok = c5Token(c.svg, c.Pl, ...P, 'ship'); C5_HOP(c.wake, vert ? c.Pl.P(fixed, v) : c.Pl.P(v, fixed), c.Pl.P(...P), vert, '#7fb2d9'); SFX.tick(); await sleep(FAST ? 2 : 150); } }
ITEM.shipGame = {
  make(spec) { /*T*/if (TESTHOOK && spec.x === spec.y) testBug('shipGame: زوجٌ غير صالح');/*/T*/ return { ...spec, step: 0, nx: shipOpts(spec.x, spec.y, 10), ny: shipOpts(spec.y, spec.x, 8), tag: 'co-ship' + (spec.y === 0 || spec.x === 0 ? '-axis' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const Pl = coPlane(svg, { pad: 34 }), ctx = { svg, Pl }; c5Island(svg, Pl, item.x, item.y); ctx.wake = el('g', { 'pointer-events': 'none', 'data-wake': 1 }, svg);
    const X0 = item.step >= 1 ? item.x : 0; if (X0) c5Hops(ctx.wake, Pl, 0, X0, 0, false, { col: '#7fb2d9' }); ctx.tok = c5Token(svg, Pl, X0, 0, 'ship');
    const card = el('g', { 'pointer-events': 'none' }, svg), ct = el('rect', { x: 232, y: 19, width: 102, height: 27, rx: 10, fill: '#fff', stroke: CO.pt, 'stroke-width': 2 }, card), cardT = () => { [...card.querySelectorAll('text')].forEach(t => t.remove()); coPairText(card, 283, 39, item.step >= 1 ? item.x : '؟', '؟', 'middle', 17, CO.pt); }; void ct; cardT(); card.setAttribute('data-shipcard', 1);   /* عنوان السفينة يُكتب عدداً عدداً */
    const k = item.step === 0 ? 'x' : 'y', L = k === 'x' ? item.nx : item.ny;
    if (TG(item.step)) { const m = helpG(svg), P = Pl.P(item.x, item.y); if (k === 'x') geoLine(m, P[0], P[1], P[0], Pl.y0, { color: THINK_INK, w: 2.4, dash: '6 4' }); else geoLine(m, P[0], P[1], Pl.x0, P[1], { color: THINK_INK, w: 2.4, dash: '6 4' }); await S(k === 'x' ? 'gen.co.together.shipX' : 'gen.co.together.shipY'); }   /* الحلّ المشترك: النزول من الجزيرة إلى المحور، والعدد للطفل */
    else gmQ(item.step === 0 && tries === 0 && item.q || (k === 'x' ? 'gen.co.q.shipX' : 'gen.co.q.shipY'), liveAt(item.step));
    const np = numberPick(shuffle(L.map(([v]) => v)), k === 'x' ? item.x : item.y, { west: true }), v = +(await np.p); gmOff(); live = false;
    if (k === 'x') { await shipSail(ctx, 0, v, false, 0); if (v !== item.x) return { ans: 'x|' + v, ctx }; item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 250); return ITEM.shipGame.ask(item, mode, 0); }   /* السفينة تبحر إلى ما اختاره الطفل، صواباً أو خطأ */
    await shipSail(ctx, 0, v, true, item.x); return { ans: v === item.y ? 'ok' : 'y|' + v, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; return { ok: false, err: ((w === 'x' ? item.nx : item.ny).find(([x]) => x === +v) || [])[1] || 'coordOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const g = coDot(c.svg, c.Pl, item.x, item.y, { pair: true, r: 3 }); g.setAttribute('data-shipok', 1); } },   /* وصلت: عنوان الجزيرة مكتوبٌ عندها */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), Pl = c.Pl;
      if (w === 'x') { const P = Pl.P(+v, 0); geoLine(m, P[0], P[1], P[0], Pl.y0 - Pl.M * Pl.c, { color: THINK_INK, w: 2.2, dash: '5 4' }); }   /* عمود السفينة كما اختاره: أيمرّ بالجزيرة؟ */
      else { const P = Pl.P(item.x, +v); geoLine(m, Pl.x0, P[1], Pl.x0 + Pl.N * Pl.c, P[1], { color: THINK_INK, w: 2.2, dash: '5 4' }); } }   /* صفّها كما اختاره */
    await S(w === 'x' ? 'gen.co.hint.shipX' : 'gen.co.hint.shipY'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); c.wake.innerHTML = ''; c.tok.remove(); c.tok = c5Token(c.svg, c.Pl, 0, 0, 'ship');
      await shipSail(c, 0, item.x, false, 0); if (s0 === 1) await shipSail(c, 0, item.y, true, item.x); c.tok.setAttribute('data-shiprv', s0); }   /* الكشف: السفينة تبحر بالعدد الصحيح لخطوته */
    await S('gen.co.reveal.ship', { noGap: true }); await S(coLine(item.x, item.y), { append: true }); },
  praise: () => 'praisePlace', twin(item) { return item.twin || null; },
};

/* ---------- د3 «المسافر»: a وb محطّتان على خطٍّ أفقي أو رأسي؛ يقطع الطريق قفزةً قفزة، ثم يعدّ المسافة ---------- */
ITEM.travelGame = {
  make(spec) { const [a, b] = [spec.a, spec.b], hz = a[1] === b[1], A = hz ? a[0] : a[1], B = hz ? b[0] : b[1], d = Math.abs(A - B);
    /*T*/if (TESTHOOK && a[0] !== b[0] && a[1] !== b[1]) testBug('travelGame: المحطتان ليستا على خط');/*/T*/
    return { ...spec, hz, A, B, d, step: 0, vn: a4Uq([[d, 'ok'], [A + B, 'coordDistSum'], [d + 1, 'coordDistLines'], [d - 1, 'coordDistOff']]).slice(0, 3), tag: 'co-travel-' + (hz ? 'h' : 'v') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const Pl = coPlane(svg, {}), ctx = { svg, Pl }, fx = item.hz ? item.a[1] : item.a[0], at = v => item.hz ? [v, fx] : [fx, v];
    { const A = Pl.P(...item.a), B = Pl.P(...item.b); geoLine(svg, A[0], A[1], B[0], B[1], { color: CO.path, w: 4 }); }
    const side = item.hz ? 'down' : 'side';   /* تسميتا المحطّتين تحت الخطّ: المسافر ورقم القفزة فوقه */ coDot(svg, Pl, ...item.a, { name: 'a', pair: true, at: side, fs: 13, col: CO.pt2 }); coDot(svg, Pl, ...item.b, { name: 'b', pair: true, at: side, fs: 13, col: CO.pt2 });
    let tok = null, trail = null; const draw = v => { if (tok) tok.remove(); if (trail) trail.remove(); trail = el('g', { 'pointer-events': 'none', 'data-trail': 1 }, svg); c5Hops(trail, Pl, item.A, v, fx, !item.hz, { col: CO.pt }); tok = c5Token(svg, Pl, ...at(v)); ctx.v = v; };
    if (item.step === 0) { let n0 = item.vNow ?? item.A; if (TG(0)) { n0 = item.B + (item.B > item.A ? -1 : 1); c5Hops(helpG(svg), Pl, item.A, n0, fx, !item.hz, { col: THINK_INK }); await S('gen.co.together.travel'); } else gmQ(tries === 0 && item.q || 'gen.co.q.travelWalk', liveAt(0));   /* الحلّ المشترك: قطعنا الطريق إلا قفزة */
      const n = await gmStep(item, n0, 0, item.hz ? 10 : 8, item.B, item.hz ? ['htLeft', 'htRight'] : ['coStepDown', 'coStepUp'], v => { item.vNow = v; draw(v); }, { vert: !item.hz }); gmOff();
      if (n !== item.B) { live = false; return { ans: 'walk|' + n, ctx }; } item.step = 1; item.vNow = n; tapAnswered(); SFX.tick(); }
    draw(item.B);
    /* الخطوة الثانية: كم وحدةً قطع؟ */
    if (TG(1)) { ciEq(helpG(svg), 180, 36, `${Math.max(item.A, item.B)} − ${Math.min(item.A, item.B)} = ؟`, THINK_INK, 17);   /* فوق المستوى: لا على أعداد المحور */ await S('gen.co.together.dist'); } else gmQ('gen.co.q.travel', liveAt(1));
    const np = numberPick(shuffle(item.vn.map(([v]) => v)), item.d, { west: true }), k = +(await np.p); gmOff(); live = false; return { ans: k === item.d ? 'ok' : 'dist|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'walk') return { ok: false, err: 'coordDistOff' };
    return { ok: false, err: (item.vn.find(([x]) => x === +v) || [])[1] || 'coordDistOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) a4Eq(c.svg, `${Math.max(item.A, item.B)} − ${Math.min(item.A, item.B)} = ${item.d}`, 'travok', CO.ok, 36); },
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), Pl = c.Pl, fx = item.hz ? item.a[1] : item.a[0];
      if (w === 'walk') c5Hops(m, Pl, item.A, +v, fx, !item.hz, { nums: true, col: THINK_INK });   /* قفزات الطفل مرقّمةً حتى حيث وقف: أهو عند المحطة؟ */
      else for (const V of [item.A, item.B]) { const P = item.hz ? Pl.P(V, 0) : Pl.P(0, V), Q = item.hz ? [P[0], P[1] + 12] : [P[0] - 13, P[1]]; el('circle', { cx: Q[0], cy: Q[1], r: 11, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6 }, m); } }   /* عددا المحطتين على المحور معلَّمان: الفرق بينهما */
    await S(w === 'walk' ? 'gen.co.hint.travelWalk' : 'gen.co.hint.dist'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; item.vNow = item.B; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-trail],[data-token]').forEach(e => e.remove()); const fx = item.hz ? item.a[1] : item.a[0];
      c5Hops(c.svg, c.Pl, item.A, item.B, fx, !item.hz, { nums: true, col: CO.ok }).setAttribute('data-travrv', s0); c5Token(c.svg, c.Pl, ...(item.hz ? [item.B, fx] : [fx, item.B])); }   /* الكشف: القفزات كلها مرقّمة */
    if (s0 === 0) { await S('gen.co.reveal.travelWalk'); return; } await S('gen.ht.reveal.num', { noGap: true }); await S(numw(item.d), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د4 «رسّام الإحداثيات»: pts رؤوسٌ بالترتيب؛ كل رأسٍ خطوة، يُعيَّن عند تقاطعه فيُوصَل بما قبله، وبعد الأخير تُغلق الصورة ---------- */
const C5_NM = ['a', 'b', 'j', 'd', 'h', 'w'];
function c5PickPt(svg, Pl, want, o = {}) { let cur = null, dot = null, guide = null; const set = (x, y) => { cur = [x, y]; if (dot) dot.remove(); dot = coDot(svg, Pl, x, y, { r: 6, col: CO.pt2 }); dot.setAttribute('data-cur', 1); /*T*/window.__gridPt = cur;/*/T*/ };
  const guides = on => { if (guide) guide.remove(); guide = null; if (!on || !cur) return; const [px, py] = Pl.P(...cur); guide = el('g', { 'pointer-events': 'none' }, svg); geoLine(guide, px, py, px, Pl.y0, { color: css('--compass'), w: 2, dash: '4 4' }); geoLine(guide, px, py, Pl.x0, py, { color: THINK_INK, w: 2, dash: '4 4' }); };   /* أثناء السحب: إلى أيّ عددين على المحورين؟ */
  const input = fingerInput(svg, { map: e => { const q = svgPoint(svg, e); return [q.x, q.y]; }, down(q) { if (q[1] > Pl.y0 + 22 || q[1] < Pl.y0 - Pl.M * Pl.c - 20) return false; set(...Pl.snap(q)); guides(true); SFX.tick(); }, move(q) { set(...Pl.snap(q)); guides(true); }, up() { guides(false); }, lens: { Pl } });
  /*T*/window.__gridPtAt = (x, y) => { const m = svg.getScreenCTM(), [px, py] = Pl.P(x, y); return { x: m.a * px + m.e, y: m.d * py + m.f }; }; window.__gridPtWant = want;/*/T*/
  const kg = el('g', { role: 'grid', 'aria-label': labelText('coPlane') }, svg);
  for (let y = Pl.M; y >= 0; y--) { const row = el('g', { role: 'row' }, kg); for (let x = 0; x <= Pl.N; x++) { const [px, py] = Pl.P(x, y), b = el('g', { role: 'gridcell', tabindex: 0, 'aria-label': `${labelText('coRight')} ${x}، ${labelText('coUp')} ${y}` }, row); el('circle', { cx: px, cy: py, r: 8, fill: 'transparent', 'pointer-events': 'none' }, b); b.onkeydown = e => { if (isActKey(e)) { e.preventDefault(); set(x, y); SFX.tick(); } }; } }
  AUTO({ kind: 'gridPt', ok: () => { set(...want); rulDoneBtn().click(); }, wrong: () => { set(...(o.wrong || [want[1], want[0]])); rulDoneBtn().click(); } });
  return rulDone(() => { input.off(); kg.remove(); if (dot) dot.remove(); }, () => !!cur).then(() => cur); }
ITEM.painterGame = {
  make(spec) { const P = spec.pts; /*T*/if (TESTHOOK && P.some(([x, y]) => x === y || x > 10 || y > 8)) testBug('painterGame: رأسٌ إحداثياه متساويان أو خارج المستوى');/*/T*/   /* الزوج المقلوب خطأٌ يُرى */
    return { ...spec, step: 0, tag: 'co-painter-' + P.length }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const P = item.pts, Pl = coPlane(svg, { n: item.n, m: item.m, pad: P.length > 4 ? 50 : 32 }), ctx = { svg, Pl }, lay = el('g', { 'pointer-events': 'none', 'data-pic': 1 }, svg), list = el('g', { 'pointer-events': 'none' }, svg), per = P.length > 4 ? Math.ceil(P.length / 2) : P.length, W = Math.min(76, 248 / per);
    const drawList = () => { list.innerHTML = ''; P.forEach((p, i) => { const x = 332 - (i % per) * W, yy = Pl.top + 20 + Math.floor(i / per) * 19, col = i < item.step ? CO.ok : i === item.step ? CO.pt2 : CO.pt, a = el('text', { x, y: yy, 'text-anchor': 'start', 'font-size': 13, 'font-weight': 800, fill: col, direction: 'rtl' }, list); a.textContent = LTR[C5_NM[i]]; coPairText(list, x - 12, yy, p[0], p[1], 'end', 12, col); if (i === item.step) list.lastChild.setAttribute('data-now', 1); }); };   /* القائمة بالترتيب: ما عُيِّن أخضر، والجاري برتقالي */
    const drawPic = () => { lay.innerHTML = ''; const Q = P.slice(0, item.step).map(p => Pl.P(...p)); if (item.step >= P.length) { el('polygon', { points: polyStr(Q), fill: item.fill || '#f2d38a', stroke: CO.pt, 'stroke-width': 3 }, lay); lay.setAttribute('data-closed', 1); } else if (Q.length > 1) el('polyline', { points: polyStr(Q), fill: 'none', stroke: CO.pt, 'stroke-width': 3 }, lay);
      P.slice(0, item.step).forEach((p, i) => coDot(lay, Pl, ...p, { r: 5.5, name: C5_NM[i], fs: 13 })); };   /* الصورة تظهر رأساً رأساً، وتُلوَّن حين تُغلق */
    drawList(); drawPic(); const k = item.step, want = P[k];
    if (TG(k)) { ctx.walk = await coWalk(svg, Pl, ...want, { short: true }); await S('gen.co.together.paint', { noGap: true }); }   /* الحلّ المشترك: القفزات إلا آخرها */
    else gmQ(k === 0 && tries === 0 && item.q || (k === 0 ? 'gen.co.q.paint0' : 'gen.co.q.paint1'), liveAt(k));   /* الزوج في القائمة مكتوبٌ وملوّن، لا في الجملة */
    const wrong = want[1] <= Pl.N && want[0] <= Pl.M ? [want[1], want[0]] : [Math.min(Pl.N, want[0] + 1), Math.min(Pl.M, want[1] + 1)], cur = await c5PickPt(svg, Pl, want, { wrong });   /* الخطأ المقصود داخل المستوى */ live = false;
    if (!cur || cur[0] !== want[0] || cur[1] !== want[1]) return { ans: 'pt|' + (cur || [-1, -1]).join(','), ctx };
    item.step = k + 1; drawList(); drawPic(); tapAnswered(); SFX.tick(); if (item.step >= P.length) return { ans: 'ok', ctx };
    await sleep(FAST ? 10 : 250); return ITEM.painterGame.ask(item, mode, 0); },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; const b = v.split(',').map(Number), p = item.pts[item.step];
    return { ok: false, err: b[0] === p[1] && b[1] === p[0] ? 'coordSwap' : item.pts.some((q, i) => i !== item.step && q[0] === b[0] && q[1] === b[1]) ? 'coordDrawOrder' : (b[0] === p[0] + 1 && b[1] === p[1] + 1) ? 'coordFromOne' : 'coordOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const Q = item.pts.map(p => c.Pl.P(...p)), t = htLab(c.svg, [Q.reduce((a, q) => a + q[0], 0) / Q.length, Q.reduce((a, q) => a + q[1], 0) / Q.length], labelText('coPic.' + item.pic), CO.ok, 16); t.setAttribute('data-paintok', 1); } },   /* الصورة اكتملت، واسمها في وسطها */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected && w === 'pt') { const b = v.split(',').map(Number); if (b[0] >= 0) { const m = helpG(c.svg), Pl = c.Pl, Q = Pl.P(...b);
      geoLine(m, Q[0], Q[1], Q[0], Pl.y0, { color: THINK_INK, w: 2, dash: '5 4' }); geoLine(m, Q[0], Q[1], Pl.x0, Q[1], { color: THINK_INK, w: 2, dash: '5 4' }); el('circle', { cx: Q[0], cy: Q[1], r: 7, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4 }, m);
      coPairText(m, Q[0] + (Q[0] > 280 ? -34 : 34), Q[1] + (b[1] >= c.Pl.M - 1 ? 20 : -10), b[0], b[1], 'middle', 13, THINK_INK); } }   /* وفي الصفّين الأعليين تحتها، لا على القائمة */   /* نقطة الطفل بزوجها ونزولها إلى المحورين: أهو الزوج المكتوب؟ */
    await S('gen.co.hint.paint'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step, p = item.pts[s0]; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); if (c.walk) c.walk.remove(); await coWalk(c.svg, c.Pl, ...p, { ms: 140 }); coDot(c.svg, c.Pl, ...p, { r: 6.5, col: CO.ok, name: C5_NM[s0] }).setAttribute('data-paintrv', s0); }   /* الكشف: الرأس الجاري في موضعه */
    item.step = item.pts.length; await S('gen.co.reveal.place', { noGap: true }); await S(coLine(...p), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* «صحّح ثم علّل» في مغامرة فوضى الإحداثيات: ما قالته فوضى والصحيح من البند نفسه */
ITEM.coordPlace.cap = (x, err0) => err0 === 'coordSwap' || err0 === 'coordVertex' ? [coPair(x.y, x.x), coPair(x.x, x.y)] : null;
ITEM.coordRead.cap = (x, err0) => err0 === 'coordSquare' ? [coPair(x.x + 1, x.y + 1), coPair(x.x, x.y)] : null;
ITEM.coordDist.cap = (x, err0) => { if (err0 !== 'coordDistSum') return null; const [p, q] = x.hz ? [x.a[0], x.b[0]] : [x.a[1], x.b[1]], hi = Math.max(p, q), lo = Math.min(p, q); return [fwEq(`${lo} + ${hi} = ${lo + hi}`), fwEq(`${hi} − ${lo} = ${x.want}`)]; };
