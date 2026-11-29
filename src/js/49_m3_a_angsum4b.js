/* =====================================================================
   S3-U1 «مجموع الزوايا»: الألعاب (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «الزاوية الناقصة» (asMissGame، حركية): يمزّق الزاويتين المعلومتين فتتجاوران على المستقيم، ثم يكتب الفجوة الباقية، فتُمزَّق المخفيّة وتنطبق عليها
   د2 «محكمة الأشكال المنبعجة» (asCourt): يحكم محدّبٌ أم مقعّر، ويعلّل بالقوس (يلمس الرأس الذي قوسه الداخلي أكبر من نصف دورة، أو «لا يوجد»)، ثم الزاوية الناقصة
   د3 «قاضي الزوايا»: claimJudge بخطوة السبب (why) في 49_m3_a_angsum.js
   ===================================================================== */
/* زاوية الرأس V بين ضلعيه إلى P وQ: الاتجاه الأول والفتحة (كما يرسمها triCorner) */
function asCornerOf(V, P, Q) { let d1 = dirOf(V, P), d2 = dirOf(V, Q); let sw = ((d2 - d1) % 360 + 360) % 360; if (sw > 180) { [d1, d2] = [d2, d1]; sw = 360 - sw; } return { d1, sw }; }
const asWedgeD = (V, a1, sw, r) => `M${V[0]} ${V[1]} L${angP(V, a1, r)} A${r} ${r} 0 ${sw > 180 ? 1 : 0} 0 ${angP(V, a1 + sw, r)} Z`;
const AS_P0 = [180, 210], AS_R = 34;

/* ---------- د1 «الزاوية الناقصة» (asMissGame): a وb المعلومتان (a عند الرأس الأيسر)، right: a قائمةٌ بمربّعها بلا عدد، rot دوران الشكل ---------- */
function asMissGeo(item) { const a = item.right ? 90 : item.a, b = item.b, c = 180 - a - b, box = [86, 22, 188, 116], [A, B, C] = item.rot ? rotFit(triFromAngles(a, b, box), item.rot, box) : triFromAngles(a, b, box);
  return { a, b, c, A, B, C, cs: [asCornerOf(A, B, C), asCornerOf(B, C, A), asCornerOf(C, A, B)] }; }
function asMissBase(svg, item, G, o = {}) { const g = el('g', { 'pointer-events': 'none' }, svg); el('polygon', { points: polyStr([G.A, G.B, G.C]), fill: '#fdf7e8', stroke: GEO.ink, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  const corner = (i, V, show) => { const { d1, sw } = G.cs[i], cg = el('g', { 'data-corner': i }, g);
    if (i === 0 && item.right) { const s = 16, A1 = angP(V, d1, s), A2 = angP(V, d1 + sw, s), M = angP(A1, d1 + sw, s); el('path', { d: `M${A1[0]} ${A1[1]} L${M[0]} ${M[1]} L${A2[0]} ${A2[1]}`, fill: 'none', stroke: TRI_COL[0], 'stroke-width': 3 }, cg); }   /* القائمة بمربّعها: تُعرف ولا يُكتب عددها */
    else { const r = sw > 100 ? 20 : 26; el('path', { d: angArc(V, r, d1, d1 + sw), fill: 'none', stroke: TRI_COL[i], 'stroke-width': 3 }, cg); if (show != null) { const m = angP(V, d1 + sw / 2, r + 18); degText(alabG(cg, V, d1 + sw / 2), m[0], m[1] + 6, show, { size: 18, color: TRI_COL[i] }); } }
    return cg; };
  const K = [corner(0, G.A, item.right ? null : G.a), corner(1, G.B, G.b)];
  /* بقعة حبر فوضى على الرأس الثالث: الزاوية المخفيّة */
  const m = angP(G.C, G.cs[2].d1 + G.cs[2].sw / 2, 14), blot = el('g', { 'data-blot': 1 }, g); el('path', { d: `M${m[0] - 20} ${m[1] - 4} q4 -16 18 -14 q14 -6 20 8 q10 8 0 18 q-6 12 -20 8 q-16 4 -18 -8 q-8 -6 0 -12z`, fill: '#3d3550', opacity: .92 }, blot);
  const q = el('text', { x: m[0], y: m[1] + 8, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#fff' }, blot); q.textContent = '؟';
  geoLine(svg, 40, AS_P0[1], 320, AS_P0[1], { color: GEO.ink, w: 2.4, dash: o.line ? null : '6 5' });   /* المستقيم الذي تتجاور عليه الزوايا الممزّقة */
  return { g, K, blot }; }
/* الزاوية الممزّقة على المستقيم: من start بفتحة sw؛ والقائمة بمربّعها لا بعددها */
function asMissPut(svg, item, G, i, start, o = {}) { const sw = G.cs[i].sw, col = o.col || TRI_COL[i], g = el('g', { 'pointer-events': 'none', 'data-torn': i }, svg);
  el('path', { d: asWedgeD(AS_P0, start, sw, AS_R), fill: col, stroke: '#7a4a2a', 'stroke-width': 1.2, opacity: .9 }, g);
  const md = start + sw / 2; if (i === 0 && item.right) { const s = 12, A1 = angP(AS_P0, start, s), A2 = angP(AS_P0, start + sw, s), M = angP(A1, start + sw, s); el('path', { d: `M${A1[0]} ${A1[1]} L${M[0]} ${M[1]} L${A2[0]} ${A2[1]}`, fill: 'none', stroke: '#fff', 'stroke-width': 2.4 }, g); }
  else { const p = angP(AS_P0, md, AS_R + 16); degText(g, p[0], p[1] + 6, i === 2 ? G.c : i ? G.b : G.a, { size: 15, color: o.col ? DEC.ok : GEO.ink }); }
  return g; }
ITEM.asMissGame = {
  make(spec) { const a = spec.right ? 90 : spec.a, c = 180 - a - spec.b; /*T*/if (TESTHOOK && (c <= 0 || [a, spec.b].some(v => v % 5))) testBug('asMissGame: زوايا غير صالحة');/*/T*/
    const P = [...(spec.right ? [[180 - spec.b, 'sumForgot'], [180 - a, 'sumForgot']] : [[180 - a, 'sumForgot'], [180 - spec.b, 'sumForgot']]),   /* القائمة: نسيانها أولاً (١٤٠ في الثالثة)، فهو خطأ الجولة */ [a + spec.b, 'sumAdded'], [360 - a - spec.b, 'sum360'], [c - 10, 'sumOff']].filter(([v]) => v < 360),   /* وأصغر من الجواب، فلا يكون أصغرَ الخيارات دائماً (B، 14) */ nums = rkPick(c, spec.d360 ? [P[3], ...P.slice(0, 3)] : P, spec.rk ?? 0);   /* d360: الطرح من 360 بين الخيارات (خطأ المرجع الأول؛ المراجع A لدفعة ألعاب S3-U0/U1، 14) */
    return { ...spec, step: 0, torn: [], want: c, nums, tag: 'as-miss' + (spec.right ? '-right' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), G = asMissGeo(item), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    const B = asMissBase(svg, item, G), ctx = { svg, G, B }; let start = 0;
    const tear = async (i, anim) => { B.K[i].setAttribute('opacity', .25); const sw = G.cs[i].sw;
      if (anim) { const w = wedgeAt(svg, sw, AS_R, TRI_COL[i]), V = i ? G.B : G.A; w.setAttribute('data-step', 'tear'); w.setAttribute('transform', `translate(${V[0]} ${V[1]}) rotate(${-G.cs[i].d1})`); await wedgeMove(w, [V, G.cs[i].d1], [AS_P0, start], 700); w.remove(); }
      asMissPut(svg, item, G, i, start); start += sw; SFX.tick(); };
    for (const i of item.torn) await tear(i, false);   /* ما مُزِّق باقٍ على المستقيم بعد الخطأ */
    if (item.step === 0) { if (TG(0) && !item.torn.length) { item.torn.push(0); await tear(0, true); }   /* الحلّ المشترك: الأولى ممزّقة، والثانية للطفل */
      if (TG(0)) await S('gen.as.together.mgTear'); else gmQ(tries === 0 && !item.torn.length ? item.q || 'gen.as.q.mgTear' : 'gen.as.q.mgTear', isLive);
      while (item.torn.length < 2) { const left = [0, 1].filter(i => !item.torn.includes(i)), cand = [...left.map(i => [String(i), angP(i ? G.B : G.A, G.cs[i].d1 + G.cs[i].sw / 2, 6)]), ['2', angP(G.C, G.cs[2].d1 + G.cs[2].sw / 2, 14)]];   /* الحلقة على الرأس، لا على عدد زاويته */
        const k = await gmSpots(svg, cand, left.map(String), { label: 'asCornerSpot', r: 15 }); if (k === '2') { live = false; return { ans: 'tear|C', ctx }; }
        item.torn.push(+k); tapAnswered(); await tear(+k, true); }
      item.step = 1; SFX.tick(); }
    /* الخطوة الثانية: الفجوة الباقية على المستقيم */
    const gap = el('g', { 'pointer-events': 'none', 'data-gap': 1 }, svg); el('path', { d: angArc(AS_P0, AS_R, start, 180), fill: 'none', stroke: '#8a96a0', 'stroke-width': 2.4, 'stroke-dasharray': '4 4' }, gap);
    { const p = angP(AS_P0, (start + 180) / 2, AS_R + 16), t = el('text', { x: p[0], y: p[1] + 8, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#c8392d' }, gap); t.textContent = '؟'; }
    ctx.start = start; ctx.gap = gap;
    if (TG(1)) { ciEq(helpG(svg), 180, 236, item.right ? `180 − 90 − ${G.b} = ؟` : `180 − ${G.a} − ${G.b} = ؟`, THINK_INK, 17); await S('gen.as.together.mgGap'); } else gmQ('gen.as.q.mgGap', isLive);
    const np = numberPick(shuffle(item.nums.map(([v]) => v)), item.want, { west: true, word: degw }), k = await np.p; gmOff(); live = false;
    return { ans: +k === item.want ? 'ok' : 'gap|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'tear') return { ok: false, err: 'asTearHidden' };
    return { ok: false, err: (item.nums.find(([x]) => x === +v) || [])[1] || 'sumOff' }; },
  async onOk(item, r) { SFX.good(); const c = r && r.ctx; if (!(c && c.svg && c.svg.isConnected)) return; const G = c.G;   /* الصواب يُري نتيجته: البقعة تُرفع، والمخفيّة تُمزَّق فتنطبق على الفجوة */
    c.B.blot.remove(); if (c.gap) c.gap.remove(); const cg = el('g', { 'pointer-events': 'none' }, c.B.g), { d1, sw } = G.cs[2], rr = sw > 100 ? 20 : 26; el('path', { d: angArc(G.C, rr, d1, d1 + sw), fill: 'none', stroke: DEC.ok, 'stroke-width': 3.2 }, cg);
    const mm = angP(G.C, d1 + sw / 2, rr + 18); degText(alabG(cg, G.C, d1 + sw / 2), mm[0], mm[1] + 6, G.c, { size: 18, color: DEC.ok });
    const w = wedgeAt(c.svg, sw, AS_R, DEC.ok); w.setAttribute('transform', `translate(${G.C[0]} ${G.C[1]}) rotate(${-d1})`); await wedgeMove(w, [G.C, d1], [AS_P0, c.start], 700); w.remove(); asMissPut(c.svg, item, G, 2, c.start, { col: DEC.ok });
    const t = el('text', { x: 180, y: 240, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DEC.ok, direction: 'ltr', 'data-mgok': 1 }, c.svg); t.textContent = `${G.a} + ${G.b} + ${G.c} = 180`; },
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (w === 'tear') { const G = c.G, { d1, sw } = G.cs[2], s0 = (item.torn || []).reduce((a, i) => a + G.cs[i].sw, 0), wd = wedgeAt(c.svg, sw, AS_R, '#3d3550'); wd.setAttribute('transform', `translate(${G.C[0]} ${G.C[1]}) rotate(${-d1})`); wd.dataset.help = 1;   /* المستوى الثاني حركة الأداة من موضع الخطأ: المخفيّة تُمزَّق إلى المستقيم بلا عدد، فلا شيء يُطرح، ثم تعود (المراجع A لدفعة ألعاب S3-U0/U1، 9) */
        await wedgeMove(wd, [G.C, d1], [AS_P0, s0], 700); const q = el('text', { x: angP(AS_P0, s0 + sw / 2, AS_R + 16)[0], y: angP(AS_P0, s0 + sw / 2, AS_R + 16)[1] + 8, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: '#c8392d', 'data-help': 1 }, m); q.textContent = '؟'; await sleep(FAST ? 10 : 700); q.remove();
        if (c.svg.isConnected) await wedgeMove(wd, [AS_P0, s0], [G.C, d1], 600); wd.remove(); ciRule(m, 180, 236, labelText('asTearKnown'), THINK_INK, 15); }
      else { const k = +v; el('path', { d: asWedgeD(AS_P0, c.start, Math.min(k, 359), c.start + k > 180 ? 30 : AS_R + 8), fill: 'rgba(154,95,8,.12)', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '5 4' }, m);   /* زاوية الطفل في الفجوة: تزيد عليها أو تنقص */
        el('path', { d: angArc(AS_P0, AS_R + 32, 0, 180), fill: 'none', stroke: THINK_INK, 'stroke-width': 2, 'stroke-dasharray': '3 4' }, m); degText(m, AS_P0[0] - AS_R - 54, AS_P0[1] - 8, 180, { size: 16, color: THINK_INK }); } }   /* المستقيمة كلّها ١٨٠: القوس فوق أعداد الممزّقة، والعدد عند طرفه الأيسر فوق المستقيم (B، 10) */
    await S(w === 'tear' ? 'gen.as.hint.mgTear' : 'gen.as.hint.mgGap'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove());
      if (s0 === 0) { let s = 0; c.svg.querySelectorAll('[data-torn]').forEach(e => e.remove()); [0, 1].forEach(i => { asMissPut(c.svg, item, c.G, i, s); s += c.G.cs[i].sw; }); }
      else { if (c.gap) c.gap.remove(); asMissPut(c.svg, item, c.G, 2, c.start, { col: DEC.ok }); c.B.blot.remove(); const G = c.G, cg = el('g', { 'pointer-events': 'none' }, c.B.g), { d1, sw } = G.cs[2], rr = sw > 100 ? 20 : 26; el('path', { d: angArc(G.C, rr, d1, d1 + sw), fill: 'none', stroke: DEC.ok, 'stroke-width': 3.2 }, cg); const mm = angP(G.C, d1 + sw / 2, rr + 18); degText(alabG(cg, G.C, d1 + sw / 2), mm[0], mm[1] + 6, G.c, { size: 18, color: DEC.ok }); } }   /* كالصواب: البقعة تُرفع والعدد على الرأس (16) */
    if (s0 === 0) await S('gen.as.reveal.mgTear'); else { await S('gen.as.reveal.missing', { noGap: true }); await sayDeg(item.want); } },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د2 «محكمة الأشكال المنبعجة» (asCourt): degs زوايا الرباعي الأربع بترتيب رؤوسه، والرابعة مخفيّة ---------- */
const AS_SPOT = 76, AS_CBOX = [54, 24, 252, 162];   /* أعرض: الرباعي المقعّر يحدّه عرضه، ورؤوسه المتقاربة كانت دون 56 بكسلاً بين المراكز على SE (B، 3؛ 54 بعد التوسيع الأول) */
function asCtArc(g, D, i, col, o = {}) { const V = D.P[i], N = D.P[(i + 1) % D.P.length], d1 = dirOf(V, N), sw = D.ang[i], r = sw > 180 ? 16 : 22, cg = el('g', { 'pointer-events': 'none', 'data-arc': i }, g);
  el('path', { d: `M${angP(V, d1, r)} A${r} ${r} 0 ${sw > 180 ? 1 : 0} 0 ${angP(V, d1 + sw, r)}`, fill: 'none', stroke: col, 'stroke-width': sw > 180 ? 4 : 3.2, 'stroke-dasharray': o.dash || null }, cg); return cg; }
const asCtCol = sw => sw > 180 ? '#c8392d' : '#4f9a6a';
function asCtShow(item, c) { if (!(c && c.D && c.D.cs && c.D.cs[3] && c.svg && c.svg.isConnected)) return; const q = c.D.cs[3]; q.g.querySelectorAll('[data-alab]').forEach(t => t.remove()); const r0 = q.sw > 180 ? 16 : 22, m = angP(q.V, q.d1 + q.sw / 2, r0 + 18);
  q.g.querySelector('path').setAttribute('stroke', ARC.ok); degText(alabG(q.g, q.V, q.d1 + q.sw / 2), m[0], m[1] + 6, item.want, { size: 17, color: ARC.ok }); angDeclutter(c.svg); }
ITEM.asCourt = {
  make(spec) { const pts = quadFromAngles(spec.degs); /*T*/if (TESTHOOK && (!pts || spec.degs.reduce((a, b) => a + b, 0) !== 360 || spec.degs.some(v => v % 5))) testBug('asCourt: رباعي لا يُرسم');/*/T*/
    const known = spec.degs.slice(0, 3), s = known.reduce((a, b) => a + b, 0), want = 360 - s, [a, b, c] = known, rx = spec.degs.findIndex(d => d > 180);
    return { ...spec, pts, step: 0, known, want, rx, kind: rx >= 0 ? 'concave' : 'convex', nums: rkPick(want, [[180 - s, 'quad180'], [s, 'quadAdded'], [360 - a - b, 'quadForgot'], [360 - b - c, 'quadForgot'], [360 - a - c, 'quadForgot']].filter(([v]) => v < 360 && v % 5 === 0), spec.rk ?? 1).map(([v]) => v),   /* ثابتةٌ بالجولة لا عشوائية: حجز الأعداد تحت الرسم يُقاس بها نفسها، فلا يقفز الرسم حين تظهر (HOLDG 393×851) */
      ch: [['convex'], ['concave']], tag: 'as-court-' + (rx >= 0 ? 'concave' : 'convex') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(290), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    const D = polyDraw(svg, item.pts, AS_CBOX, {}), ctx = { svg, D }, n = D.P.length;
    if (item.step === 0) { if (TG(0)) { const m = helpG(svg); for (let i = 0; i < n; i++) asCtArc(m, D, i, THINK_INK); await S('gen.as.together.ctJudge'); } else gmQ(tries === 0 ? item.q || 'gen.as.q.ctJudge' : 'gen.as.q.ctJudge', isLive);   /* الحلّ المشترك: الأقواس الداخلية مرسومة بلا لون حكم */
      const k = await choosePick(item.ch.map(([w]) => [w, labelText(w === 'convex' ? 'asConvex' : 'asConcave'), '<i></i>', w === 'convex' ? 'gen.as.convex' : 'gen.as.concave']), item.kind); gmOff();
      if (k !== item.kind) { live = false; return { ans: 'judge|' + k, ctx }; } item.step = 1; tapAnswered(); SFX.tick(); }
    if (item.step === 1) {   /* التعليل بالقوس: الرأس الذي قوسه الداخلي أكبر من نصف دورة، أو «لا يوجد» */
      const done = new Set(item.tried || []); done.forEach(i => asCtArc(svg, D, i, asCtCol(D.ang[i])));   /* ما لمسه من الرؤوس باقٍ بقوسه */
      if (TG(1)) { const m = helpG(svg), skip = item.rx >= 0 ? item.rx : n - 1; for (let i = 0; i < n; i++) if (i !== skip) asCtArc(m, D, i, asCtCol(D.ang[i])); await S(item.rx >= 0 ? 'gen.as.together.ctWhy' : 'gen.as.together.ctWhyAll'); } else gmQ('gen.as.q.ctWhy', isLive);   /* الحلّ المشترك: أقواس الرؤوس الأخرى (وفي المحدّب ثلاثة)، والأخير للطفل (15 ج) */
      const pill = el('g', { 'data-none': 1 }, svg); el('rect', { x: 110, y: 226, width: 140, height: 38, rx: 19, fill: '#fffdf6', stroke: GEO.ink, 'stroke-width': 2 }, pill); const pt = el('text', { x: 180, y: 251, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: GEO.ink, direction: 'rtl', 'pointer-events': 'none' }, pill); pt.textContent = labelText('asNoReflex');
      const SP = D.P.map((V, i) => angP(V, dirOf(V, D.P[(i + 1) % n]) + D.ang[i] / 2, 3));
      for (let r = 0; r < 4; r++) for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const dx = SP[j][0] - SP[i][0], dy = SP[j][1] - SP[i][1], d = Math.hypot(dx, dy) || 1, e = (AS_SPOT - d) / 2; if (e > 0) { SP[i] = [SP[i][0] - dx / d * e, SP[i][1] - dy / d * e]; SP[j] = [SP[j][0] + dx / d * e, SP[j][1] + dy / d * e]; } }   /* رأسان متقاربان في رأس سهمٍ ضيّق: الحلقتان تتباعدان قليلاً على الخطّ بينهما حتى 56 بكسلاً بين المراكز (B، 3) */
      SP.forEach(P => { P[1] = Math.max(P[1], 29); });   /* حلقة الرأس الأعلى داخل الإطار (y 14)، والرأس داخلها (Pixel 5 بالصرامة) */
      const spots = SP.map((P, i) => { const t = el('g', { 'data-spot': i }, svg); el('circle', { cx: P[0], cy: P[1], r: 12, fill: 'none', stroke: GEO.ink, 'stroke-width': 2.4 }, t); return { g: t, k: String(i), label: labelText('asVertexSpot') + ' ' + MS(String(i + 1)) }; });
      const ok = item.rx >= 0 ? String(item.rx) : 'none', T = [...spots, { g: pill, k: 'none', label: labelText('asNoReflex') }];
      const k = await tapOne(T, { ok, pad: 56 }); spots.forEach(s => s.g.remove()); pill.remove(); tapAnswered();
      if (k !== 'none') { const i = +k; asCtArc(svg, D, i, asCtCol(D.ang[i])); (item.tried = item.tried || []).includes(i) || item.tried.push(i); SFX.tick(); }   /* اللمسة ترسم قوس الرأس: يُرى أكبر من نصف دورة أو أصغر */
      if (k !== ok) { live = false; await sleep(FAST ? 10 : 400); return { ans: 'why|' + k, ctx }; } item.step = 2; SFX.tick(); await sleep(FAST ? 10 : 300); }
    /* الخطوة الثالثة: الزاوية الناقصة، والأقواس كلها بلونها */
    D.g.remove(); svg.querySelectorAll('[data-arc]').forEach(e => e.remove()); const D2 = polyDraw(svg, item.pts, AS_CBOX, { arcs: true, labels: true, show: [...item.known, null], arcCol: (q, sw) => asCtCol(sw) }); angDeclutter(svg); ctx.D = D2;
    if (TG(2)) { ciEq(helpG(svg), 180, 212, `360 − ${item.known.join(' − ')} = ؟`, THINK_INK, 17); await S('gen.as.together.quad'); } else gmQ('gen.as.q.ctMiss', isLive);
    const np = numberPick(shuffle(item.nums), item.want, { west: true, word: degw }), k = await np.p; gmOff(); live = false; return { ans: +k === item.want ? 'ok' : 'miss|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'judge') return { ok: false, err: item.kind === 'concave' ? 'dentMissed' : 'dentFalse' };
    if (w === 'why') return { ok: false, err: v === 'none' ? 'dentNone' : item.rx >= 0 ? 'dentVertex' : 'dentPhantom' };
    const s = item.known.reduce((x, y) => x + y, 0), k = +v; return { ok: false, err: k === 180 - s ? 'quad180' : k === s ? 'quadAdded' : 'quadForgot' }; },   /* quadAdded: سؤالاه بالرباعي (4) */
  onOk(item, r) { SFX.good(); asCtShow(item, r && r.ctx); },   /* الصواب يُري نتيجته: الزاوية الرابعة مكتوبة */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) {
      if (w === 'judge') { hintCard(c.svg, 180, 214, labelText('asHintConvex')); const m = helpG(c.svg); for (let i = 0; i < c.D.P.length && c.svg.isConnected; i++) { const a = asCtArc(m, c.D, i, THINK_INK); await sleep(FAST ? 10 : 450); a.remove(); } }   /* المستوى الثاني حركة: قوسٌ داخلي يمرّ على الرؤوس واحداً واحداً ثم يُمحى، والحلّ المشترك يبقيها (9 ب) */
      else if (w === 'why') { const m = helpG(c.svg);         if (v === 'none') { const near = c.D.P.map((P, i) => [i, Math.hypot(P[0] - 180, P[1] - 245)]).filter(([i]) => i !== item.rx).sort((a, b) => a[1] - b[1])[0][0]; asCtArc(m, c.D, near, THINK_INK, { dash: '4 3' }); ciRule(m, 180, 204, labelText('asAskBig'), THINK_INK, 15); }   /* «لا يوجد» في المقعّر: قوس رأسٍ واحدٍ غير المنبعج (أقربها إلى «لا يوجد»)، والأقواس كلها للحلّ المشترك (11) */
        else ciRule(m, 180, 204, labelText('asArcSmall'), THINK_INK, 15); }   /* قوس الرأس الذي لمسه مرسوم: أصغر من نصف دورة */
      else hintCard(c.svg, 180, 214, `${item.known.join(' + ')} + ؟ = 360`); }
    await S(w === 'judge' ? 'gen.as.hint.convex' : w === 'why' ? 'gen.as.hint.ctWhy' : 'gen.as.hint.quad'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 3; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove());
      if (s0 < 2) for (let i = 0; i < c.D.P.length; i++) asCtArc(c.svg, c.D, i, asCtCol(c.D.ang[i])); else asCtShow(item, c); }
    if (s0 === 0) await S(item.kind === 'convex' ? 'gen.as.reveal.convex' : 'gen.as.reveal.concave'); else if (s0 === 1) await S(item.rx >= 0 ? 'gen.as.reveal.ctRfx' : 'gen.as.reveal.ctNone');
    else { await S('gen.as.reveal.missing', { noGap: true }); await sayDeg(item.want); } },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
