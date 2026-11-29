/* =====================================================================
   S3-U2 «القطران يكشفان الرباعي»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «نجّار فوضى» (dqCarpGame): يقيس القطرين بالمسطرة، ثم يحكم: مستطيل أم مائل؟ ثم يدفع الإطار المائل حتى يتساوى قطراه
   د2 «ميزان الأقطار» (dqBalGame): ينقل التقاطع على العود الأزرق ثم البرتقالي حتى يصير في منتصف كلٍّ منهما فيتحوّل إلى متوازي أضلاع؛
      والثالثة بعودين متساويين، ثم يسمّي ما صار إليه
   د3 «حارس التقاطع» (dqPerpGame): يدير العود البرتقالي حتى ينطبق على حافة ورقة الزاوية القائمة، ثم يسمّي ما صار إليه (معيّن، طائرة، مربع)
   د4 «شجرة العائلة الكبيرة» (famTreeGame): يضع كل شكلٍ في أصغر صندوقٍ يحويه بلمس اسمه في أزرارٍ تحت المخطط، فتُضاء صناديقه كلها ويُقال أدقّ أسمائه
   ===================================================================== */
/* ---------- د1 «نجّار فوضى»: إطارٌ ضلعاه a (القاعدة) وb، وزاويته عند الرأس الأيسر السفلي ph؛ rot ميل الإطار كلّه ---------- */
const DCP_CY = 126;   /* مركز الإطار: بين سطور النصّ العليا (y ≤ 40) وقراءتي القطرين (y 220)، ومعه أطوال الأعواد خارجه */
const DCP = { wood: '#b07a43', nail: '#5d4630', rul: '#fdf2c4', rulE: '#c9a54a' };
const dcpLen = (a, b, ph) => { const c = Math.cos(ph * Math.PI / 180); return [Math.round(Math.sqrt(a * a + b * b + 2 * a * b * c) * 10) / 10, Math.round(Math.sqrt(a * a + b * b - 2 * a * b * c) * 10) / 10]; };   /* [الأزرق من الرأس الأيسر السفلي، البرتقالي]: قراءة المسطرة بالملّيمتر */
function dcpGeo(item, ph, k) { const r = (item.rot || 0) * Math.PI / 180, c = Math.cos(ph * Math.PI / 180), s = Math.sin(ph * Math.PI / 180), a = item.a, b = item.b;
  const P0 = [[0, 0], [a, 0], [a + b * c, -b * s], [b * c, -b * s]], cx = (Math.min(0, b * c) + Math.max(a, a + b * c)) / 2, cy = -b * s / 2;   /* الإطار حول مركزه، فيبقى في الصندوق إذا دُفع */
  return P0.map(([x, y]) => { const X = (x - cx) * k, Y = (y - cy) * k; return [180 + X * Math.cos(r) - Y * Math.sin(r), DCP_CY + X * Math.sin(r) + Y * Math.cos(r)]; }); }
function dcpFrame(parent, item, ph, k, o = {}) { const Q = dcpGeo(item, ph, k), g = el('g', { 'data-frame': 1 }, parent), [A, B, C, D] = Q, L = dcpLen(item.a, item.b, ph);
  el('polygon', { points: polyStr(Q), fill: o.fill || '#f7efe2', stroke: 'none', 'pointer-events': 'none' }, g);
  const diag = [[A, C, DQ.d1, 'd1'], [B, D, DQ.d2, 'd2']], dg = {};
  for (const [P, R, col, key] of diag) { const on = o.meas && o.meas.includes(key), q = el('g', { 'data-diag': key }, g); geoLine(q, P[0], P[1], R[0], R[1], { color: col, w: on ? 3.4 : 2.4, dash: on ? null : '6 5' }); const E = angP(R, dirOf(P, R), 12); el('circle', { cx: E[0], cy: E[1], r: 5, fill: col, stroke: '#fff', 'stroke-width': 1.5 }, q); dg[key] = q; q.seg = [P, R]; }   /* طرف المسطرة: نقطةٌ بلون القطر بعد رأسه، فمركز القطر ليس نقطة تقاطعهما (كان اللمس في مركز الأزرق يقيس البرتقالي) */
  const sides = [[A, B, 'sa'], [B, C, 'sb'], [C, D, 'sc'], [D, A, 'sd']], sg = {};
  for (const [P, R, key] of sides) { const q = el('g', { 'data-stick': key }, g); geoLine(q, P[0], P[1], R[0], R[1], { color: DCP.wood, w: 8 }); sg[key] = q; q.seg = [P, R]; }
  for (const P of Q) el('circle', { cx: P[0], cy: P[1], r: 5, fill: DCP.nail, stroke: '#fff', 'stroke-width': 1.5, 'pointer-events': 'none' }, g);
  const sl = (P, R, v) => { const m = [(P[0] + R[0]) / 2, (P[1] + R[1]) / 2], cen = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], a = dirOf(P, R) + 90, p1 = angP(m, a, 17), p2 = angP(m, a + 180, 17), p = Math.hypot(p1[0] - cen[0], p1[1] - cen[1]) > Math.hypot(p2[0] - cen[0], p2[1] - cen[1]) ? p1 : p2; htLab(g, p, lenTxt([v, 'cm']), '#7a5a35', 14); };   /* عموديّاً على الضلع إلى خارج الإطار */
  sl(A, B, item.a); sl(C, D, item.a); sl(B, C, item.b); sl(D, A, item.b);
  if (o.meas) for (const key of o.meas) dcpRead(g, key === 'd1' ? A : B, key === 'd1' ? C : D, key === 'd1' ? DQ.d1 : DQ.d2);
  /* القراءتان تحت الإطار بلونيهما (كـ«نجّار فوضى» البند، المراجع B لبوابة S3-U2/U3، 4): لا تتراكبان عند التقاطع، و«؟» لما لم يُقَس */
  for (const [x, key, v, col, lb] of [[254, 'd1', L[0], DQ.d1, 'dqBlue'], [106, 'd2', L[1], DQ.d2, 'dqOrange']]) { const t = el('text', { x, y: 220, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: col, direction: 'rtl', 'pointer-events': 'none', 'data-read': key }, g); t.textContent = `${labelText(lb)} ${o.meas && o.meas.includes(key) ? lenTxt([v, 'dcm']) : '؟'}`;
    let w = 0; try { w = t.getComputedTextLength(); } catch (e) {} if (w > 136) t.setAttribute('font-size', Math.max(11, 15 * 136 / w).toFixed(1)); }   /* كلٌّ في نصف الإطار (36..324) */
  return { g, Q, L, dg, sg }; }
/* القراءة: مسطرةٌ شفّافة على القطر المقيس (والطول تحت الإطار) */
function dcpRead(g, P, R, col) { const d = dirOf(P, R), L = Math.hypot(R[0] - P[0], R[1] - P[1]), n = [Math.cos((d + 90) * Math.PI / 180), Math.sin((d + 90) * Math.PI / 180)], w = 7;
  const q = el('g', { 'pointer-events': 'none', 'data-read': 1 }, g); el('polygon', { points: polyStr([[P[0] + n[0] * w, P[1] + n[1] * w], [R[0] + n[0] * w, R[1] + n[1] * w], [R[0] - n[0] * w, R[1] - n[1] * w], [P[0] - n[0] * w, P[1] - n[1] * w]]), fill: DCP.rul, 'fill-opacity': .55, stroke: DCP.rulE, 'stroke-width': 1.4 }, q);
  geoLine(q, P[0], P[1], R[0], R[1], { color: col, w: 3.4 }); void L; return q; }
ITEM.dqCarpGame = {
  make(spec) { let W = 0, H = 0; for (const ph of spec.ph === 90 ? [90] : [50, 60, 70, 80, 90, 100, 110, 120, 130]) for (const [x, y] of dcpGeo(spec, ph, 1)) { W = Math.max(W, 2 * Math.abs(x - 180)); H = Math.max(H, 2 * Math.abs(y - DCP_CY)); }
    const k = Math.min(270 / W, 120 / H, 26), L = dcpLen(spec.a, spec.b, spec.ph);   /* المقياس بصندوق الإطار بعد الدوران ولكل دفعةٍ ممكنة: يبقى بين y 66 و186 فأطوال الأعواد خارجه تحت سطور النصّ العليا (المراجع B لدفعة S3-U2/U3، 7) */
    /*T*/if (TESTHOOK && (spec.ph % 10 || spec.ph < 50 || spec.ph > 130)) testBug('dqCarpGame: زاوية الإطار ليست عشرات بين 50 و130: ' + spec.ph);/*/T*/
    return { ...spec, k, step: 0, want: spec.ph === 90 ? 'rect' : 'lean', L0: L, tag: 'dq-carp-' + (spec.ph === 90 ? 'rect' : 'lean') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const ctx = { svg }; let F = null; const draw = (ph, meas, fill) => { if (F) F.g.remove(); F = dcpFrame(svg, item, ph, item.k, { meas, fill }); ctx.F = F; return F; };
    /* الخطوة الأولى: يقيس القطرين (لمسٌ على كلٍّ منهما)، وما قاسه باقٍ بعد الخطأ */
    if (item.step === 0) { const meas = new Set(item.meas || []); if (TG(0) && !meas.size) meas.add('d1');   /* الحلّ المشترك: الأزرق مقيس، والبرتقالي للطفل */
      draw(item.ph, [...meas]); if (TG(0)) await S('gen.dq.together.carpMeas'); else gmQ(tries === 0 && item.q || 'gen.dq.q.carpMeas', liveAt(item.step));
      while (meas.size < 2) { const T = [...['d1', 'd2'].filter(x => !meas.has(x)).map(x => ({ g: F.dg[x], k: x, label: labelText(x === 'd1' ? 'dqBlue' : 'dqOrange') })), ...['sa', 'sb', 'sc', 'sd'].map((x, i) => ({ g: F.sg[x], k: x, label: labelText('dqStick') + ' ' + MS(String(i + 1)) }))];
        T.forEach(t => { t.seg = t.g.seg; });   /* كلها قطع: اللمسة لأقربها إلى الإصبع، فالقطر لا يأخذ داخل الإطار كلّه */
        const k = await tapOne(T, { ok: T.filter(t => t.k[0] === 'd').map(t => t.k), bad: 'sa', pad: 40, kind: 'dqMeas', near: 9 });
        if (k[0] === 's') { item.meas = [...meas]; live = false; return { ans: 'meas|' + k, ctx }; }
        meas.add(k); item.meas = [...meas]; SFX.tick(); tapAnswered(); draw(item.ph, [...meas]); }
      item.step = 1; tapAnswered(); await sleep(FAST ? 10 : 300); }
    else draw(item.step === 3 ? 90 : item.lastPh ?? item.ph, ['d1', 'd2']);
    /* الخطوة الثانية: الحكم بالقطرين */
    if (item.step === 1) { if (TG(1)) { hintCard(svg, 180, 32, labelText('dqRectEq')); await S('gen.dq.together.judge'); } else gmQ('gen.dq.q.carpJudge', liveAt(item.step));
      const k = await choosePick([['rect', labelText('ply.q.rect'), '<i></i>', 'gen.poly.q.rect'], ['lean', labelText('dqLean'), '<i></i>', 'gen.dq.lean']], item.want); gmOff();
      if (k !== item.want) { live = false; return { ans: 'judge|' + k, ctx }; } if (item.want === 'rect') { live = false; return { ans: 'ok', ctx }; } item.step = 2; tapAnswered(); SFX.tick(); }
    /* الخطوة الثالثة: يدفع الإطار بعشر درجات حتى يتساوى القطران، والطولان يتغيّران أمامه */
    let ph = item.lastPh ?? item.ph; if (TG(2)) ph = 90 + (ph < 90 ? -10 : 10);   /* الحلّ المشترك: دفعةٌ واحدة باقية */
    const redraw = n => { ph = 180 - n * 10; draw(ph, ['d1', 'd2']); ctx.ph = ph; if (tries >= 2 && t0 === 2) { const m = helpG(F.g), [A, B, , D] = F.Q; dqPaper(m, A, dirOf(A, B)); } };   /* المستوى الثاني: ورقة الزاوية القائمة عند الرأس، تتحرّك مع كل دفعة */
    if (TG(2)) await S('gen.dq.together.carpPush'); else gmQ('gen.dq.q.carpPush', liveAt(item.step));
    const n = await gmStep(item, (180 - ph) / 10, 5, 13, 9, ['dqMoveL', 'dqMoveR'], redraw); item.lastPh = 180 - n * 10; gmOff(); live = false;
    return { ans: n === 9 ? 'ok' : 'push|' + (180 - n * 10), ctx }; },
  judge(item, a) { const [w] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'meas') return { ok: false, err: 'dqMeasSide' }; if (w === 'judge') return { ok: false, err: item.want === 'lean' ? 'dqSidesOnly' : 'dqEqMissed' };
    return { ok: false, err: 'dqCarpLean' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { if (c.F && item.want === 'lean') { c.F.g.remove(); c.F = dcpFrame(c.svg, item, 90, item.k, { meas: ['d1', 'd2'], fill: '#e3f3ea' }); }
      const L = dcpLen(item.a, item.b, 90), t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DQ.ok, direction: 'rtl', 'data-carpok': 1 }, c.svg); t.textContent = `${lenTxt([L[0], 'dcm'])} = ${lenTxt([L[1], 'dcm'])}: ${labelText('ply.q.rect')}`; } },   /* الصواب يُري نتيجته: القطران متساويان، فهو مستطيل */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected && c.F) { const m = helpG(c.svg), [A, B, C, D] = c.F.Q;
      if (w === 'meas') { const k = String(r.ans).split('|')[1], sg = c.F.sg && c.F.sg[k], Q = c.F.Q, [P, R] = sg ? sg.seg : [A, B], O = Q[(Q.findIndex(q => q === P) + 2) % 4] || C, d = dirOf(P, R), Mc = [(A[0] + C[0]) / 2, (A[1] + C[1]) / 2], md = [(P[0] + R[0]) / 2, (P[1] + R[1]) / 2], out = q => Math.hypot(q[0] - Mc[0], q[1] - Mc[1]), n = out(angP(md, d - 90, 10)) >= out(angP(md, d + 90, 10)) ? d - 90 : d + 90, L = Math.hypot(R[0] - P[0], R[1] - P[1]);   /* المسطرة خارج الإطار */   /* المسطرة على العود الذي لمسه الطفل: تصل رأسين متجاورين؛ ثم سهمٌ من رأسه إلى الرأس المقابل، حيث القطر (D286 (3)؛ المراجع A لدفعة S3-U2/U3، 9) */
        const p1 = angP(P, n, 10), p2 = angP(R, n, 10), p3 = angP(p2, n, 14), p4 = angP(p1, n, 14); el('polygon', { points: polyStr([p1, p2, p3, p4]), fill: '#fdf2c4', 'fill-opacity': .9, stroke: '#c9a54a', 'stroke-width': 2 }, m);
        for (let i = 1; i < Math.floor(L / 12); i++) { const t = angP(p1, d, i * 12); geoLine(m, ...t, ...angP(t, n, i % 5 ? 5 : 9), { color: '#a8873a', w: 1.4 }); }
        for (const X of [P, R]) el('circle', { cx: X[0], cy: X[1], r: 11, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '4 3' }, m);
        const e = angP(O, dirOf(O, P), 14); geoLine(m, P[0], P[1], e[0], e[1], { color: THINK_INK, w: 2.6, dash: '6 5' }); el('path', { d: `M${e[0]} ${e[1]} L${angP(e, dirOf(O, P) + 150, 11)} L${angP(e, dirOf(O, P) - 150, 11)} Z`, fill: THINK_INK }, m); }
      else if (w === 'judge') { const k = item.k; [[c.F.L[0], DQ.d1, 18], [c.F.L[1], DQ.d2, 34]].forEach(([L, col, y]) => { const x0 = 180 - Math.max(...c.F.L) * k / 2; geoLine(m, x0, y, x0 + L * k, y, { color: col, w: 6 }); }); }   /* المستوى الثاني: القطران مسطَّران جنباً إلى جنب من بدايةٍ واحدة، فيُرى أيتساويان (المراجع A لدفعة ألعاب S3-U0/U1، 9: حركة أداةٍ لا بطاقة) */
      else dqPaper(m, A, dirOf(A, B)); }   /* ورقة الزاوية القائمة عند رأس الإطار الذي تركه الطفل: الفجوة بينها وبين العود */
    await S(w === 'meas' ? 'gen.dq.hint.carpMeas' : w === 'judge' ? 'gen.dq.hint.judge' : 'gen.dq.hint.carpPush'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 3; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); if (c.F) c.F.g.remove(); c.F = dcpFrame(c.svg, item, s0 === 2 ? 90 : item.ph, item.k, { meas: ['d1', 'd2'] }); }
    if (c && c.svg && c.svg.isConnected && s0 >= 1) { const L = dcpLen(item.a, item.b, s0 === 2 ? 90 : item.ph), eq = s0 === 2 || item.want === 'rect', t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DQ.ok, direction: 'rtl', 'data-carprv': 1 }, c.svg); t.textContent = `${lenTxt([L[0], 'dcm'])}${eq ? ' = ' : '، '}${lenTxt([L[1], 'dcm'])}: ${labelText(eq ? 'ply.q.rect' : 'dqLean')}`; }   /* الكشف يُري جواب الخطوة: القطران وحكمهما */
    if (s0 === 0) await S('gen.dq.reveal.carpMeas'); else if (s0 === 1) await S(item.want === 'rect' ? 'gen.dq.reveal.rect' : 'gen.dq.reveal.lean'); else await S('gen.dq.reveal.carpPush'); },
  praise: () => 'praiseMeasure', twin(item) { return item.twin || null; },
};

/* ---------- د2 «ميزان الأقطار»: عودان p (أزرق) وr (برتقالي) بزاوية th؛ s0 وu0 موضع التقاطع على كلٍّ منهما بالأعشار (u0 غائبٌ: البرتقالي منصَّف)؛ name: يسمّي في الختام ---------- */
function dqMidMark2(R, which) { if (which === 'p') return dqMidMark(R); const m = helpG(R.g), a = R.Q[1], c = R.Q[3], x = (a[0] + c[0]) / 2, y = (a[1] + c[1]) / 2, d = dirOf(a, c) + 90;
  el('circle', { cx: x, cy: y, r: 9, fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '4 3' }, m); geoLine(m, ...angP([x, y], d, 13), ...angP([x, y], d, -13), { color: THINK_INK, w: 3 }); return m; }
/* المستوى الثاني لخطوة الميزان: يُطوى الجزء الأقصر على الأطول عند مسمار الطفل، فتبقى الزيادة ظاهرة؛ ولا علامة على المنتصف (هو للكشف) (المراجع A لدفعة S3-U2/U3، 8 (أ)) */
function dqFold(R, which) { const m = helpG(R.g), a = which === 'p' ? R.Q[0] : R.Q[1], c = which === 'p' ? R.Q[2] : R.Q[3], M = R.M, la = Math.hypot(a[0] - M[0], a[1] - M[1]), lc = Math.hypot(c[0] - M[0], c[1] - M[1]); if (Math.abs(la - lc) < 1) return m;
  const [sh, lo, L] = la < lc ? [a, c, la] : [c, a, lc], d = dirOf(M, lo), P = q => angP(q, d + 90, 9), f = angP(M, d, L), k = angP(M, d + 90, 9 + L * .55);
  el('path', { d: `M${sh[0]} ${sh[1]} Q${k[0]} ${k[1]} ${P(f)[0]} ${P(f)[1]}`, fill: 'none', stroke: THINK_INK, 'stroke-width': 2, 'stroke-dasharray': '3 4' }, m);
  geoLine(m, ...P(M), ...P(f), { color: THINK_INK, w: 3, dash: '6 4' }); geoLine(m, ...P(f), ...P(lo), { color: THINK_INK, w: 6 }); return m; }
/* المستوى الثاني لاسم الرباعي رسمٌ بخاصية ما نقص (D286 (3)): العودان جنباً إلى جنب، أو ركن الورقة عند التقاطع، أو منتصفا العودين */
function dqSide(m, R) { const lp = Math.hypot(R.Q[2][0] - R.Q[0][0], R.Q[2][1] - R.Q[0][1]), lr = Math.hypot(R.Q[3][0] - R.Q[1][0], R.Q[3][1] - R.Q[1][1]), x0 = 180 - Math.max(lp, lr) / 2;
  geoLine(m, x0, 206, x0 + lp, 206, { color: DQ.d1, w: 5 }); geoLine(m, x0, 220, x0 + lr, 220, { color: DQ.d2, w: 5 }); geoLine(m, x0, 198, x0, 228, { color: THINK_INK, w: 2, dash: '3 3' }); return m; }
const DQ_NAME_ERR = { 'para|rect': 'dqNotEq', 'para|kite': 'dqNotPerp', 'rect|para': 'dqGenEq', 'rect|square': 'dqNotPerp',
  'rhom|kite': 'dqBothMid', 'rhom|para': 'dqGenPerp', 'kite|rhom': 'dqNotBothMid', 'kite|para': 'dqNotBothMid', 'square|rhom': 'dqGenEq', 'square|rect': 'dqGenPerp' };
const dqNameErr = (want, k) => DQ_NAME_ERR[want + '|' + k] || 'dqMakeWrong';   /* د2 ود3 بتعريفات م2: لا مخطط صناديق قبل د4 (المراجع A لدفعة S3-U2/U3، 4 و5) */
const dqNameHelp = (svg, R, err, all) => { if (!R) return; const m = helpG(svg), eq = /Eq$/.test(err), pp = /Perp$/.test(err);
  if (all || eq) dqSide(m, R); if (all || pp) dqPaper(m, R.M, dirOf(R.M, R.Q[2])); if (all || !(eq || pp)) { dqMidMark2(R, 'p'); dqMidMark2(R, 'r'); } };
const dqNameHint = err => /Eq$/.test(err) ? 'gen.dq.hint.nameEq' : /Perp$/.test(err) ? 'gen.dq.hint.namePerp' : 'gen.dq.hint.nameMid';
const DQB_NAMES = { para: ['para', 'rect', 'kite'], rect: ['rect', 'para', 'square'] };
ITEM.dqBalGame = {
  make(spec) { const both = spec.u0 != null, want = Math.abs(spec.p - spec.r) < .01 ? 'rect' : 'para';
    /*T*/if (TESTHOOK && (spec.s0 === 5 || spec.u0 === 5)) testBug('dqBalGame: التقاطع في المنتصف من البداية');/*/T*/
    return { ...spec, both, step: 0, want, steps: [both || spec.s0 != null ? 'p' : null, both ? 'r' : null, spec.name ? 'name' : null].filter(Boolean), tag: 'dq-bal' + (both ? '2' : '') + (spec.name ? '-name' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const S0 = item.steps, cur = () => S0[item.step]; let s = item.sNow ?? item.s0, u = item.uNow ?? (item.both ? item.u0 : 5), R = null; const ctx = { svg, R: () => R };
    const draw = () => { if (R) R.g.remove(); R = dqDraw(svg, { p: item.p, r: item.r, s: s / 10, u: u / 10, th: item.th, rot: item.rot || 0 }, [180, 110, 250, 164], { parts: item.both ? true : 'p', ticks: true, maxK: 22, fill: s === 5 && u === 5 ? '#e3f3ea' : 'none' });
      if (!(s === 5 && u === 5)) R.g.querySelector('polygon').setAttribute('stroke', '#b7c4cb'); if (tries >= 2 && (cur() === 'p' || cur() === 'r') && S0.indexOf(cur()) === t0) dqFold(R, cur()); };   /* المستوى الثاني: الطيّ عند مسمار الطفل، يُرسم مع كل ضبط */
    for (;;) { const c = cur();
      if (c === 'p' || c === 'r') { const isP = c === 'p', two = item.both, k0 = isP ? s : 10 - u; let n0 = k0; if (TG(item.step)) n0 = 5 + (k0 < 5 ? -1 : 1);
        if (isP) s = n0; else u = 10 - n0; draw();
        if (TG(item.step)) await S(isP ? 'gen.dq.together.balance' : 'gen.dq.together.balance2'); else gmQ(item.step === 0 && tries === 0 && item.q || (isP ? (two ? 'gen.dq.q.balP' : 'gen.dq.q.balance') : 'gen.dq.q.balR'), liveAt(item.step));
        const n = await gmStep(item, n0, 1, 9, 5, isP ? ['dqMoveL', 'dqMoveR'] : ['dqMoveDown', 'dqMoveUp'], v => { if (isP) s = v; else u = 10 - v; item.sNow = s; item.uNow = u; draw(); }, { vert: !isP }); gmOff();
        if (n !== 5) { live = false; return { ans: 'mid|' + c + '|' + n, ctx }; } item.step++; tapAnswered(); SFX.tick(); if (!cur()) { live = false; return { ans: 'ok', ctx }; } continue; }
      /* الختام: ما اسم الرباعي الآن؟ (العودان متساويان في الثالثة: مستطيل) */
      draw(); let opts = DQB_NAMES[item.want].map(dqName); if (TG(item.step)) { opts = opts.filter(o => o[0] !== DQB_NAMES[item.want][2]); dqNameHelp(svg, R, 'dqNotEq', true); await S('gen.dq.together.balName'); } else gmQ('gen.dq.q.balName', liveAt(item.step));
      const k = await choosePick(shuffle(opts), item.want); gmOff(); live = false; return { ans: k === item.want ? 'ok' : 'name|' + k, ctx }; } },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'mid') return { ok: false, err: 'dqMidMissed' };   /* «name|k»: الاسم في الموضع الثاني */
    return { ok: false, err: dqNameErr(item.want, v) }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 228, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DQ.ok, direction: 'rtl', 'data-balok': 1 }, c.svg); t.textContent = labelText('dqBec.' + (item.want === 'rect' ? 'rect' : 'para')); } },
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, k] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const R = c.R();
      if (w === 'mid' && R) dqFold(R, k); else dqNameHelp(c.svg, R, err); }   /* الاسم: رسمُ الخاصية التي نقصت */
    await S(w === 'mid' ? (k === 'p' ? 'gen.dq.hint.balance' : 'gen.dq.hint.balance2') : dqNameHint(err)); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step, k = item.steps[s0]; item.step = item.steps.length;
    if (k === 'p') item.sNow = 5; if (k === 'r') item.uNow = 5;
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const R = c.R(); if (R) R.g.remove(); const s = item.sNow ?? item.s0, u = item.uNow ?? (item.both ? item.u0 : 5);
      dqDraw(c.svg, { p: item.p, r: item.r, s: s / 10, u: u / 10, th: item.th, rot: item.rot || 0 }, [180, 110, 250, 164], { parts: item.both ? true : 'p', ticks: true, maxK: 22, fill: s === 5 && u === 5 ? '#e3f3ea' : 'none' }); }
    if (k === 'name' && c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 228, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DQ.ok, direction: 'rtl', 'data-balrv': 1 }, c.svg); t.textContent = labelText('dqBec.' + (item.want === 'rect' ? 'rect' : 'para')); }   /* الكشف يُري الاسم */
    await S(k === 'p' || k === 'r' ? 'gen.dq.reveal.balMid' : dqName(item.want)[3]); },
  praise: () => 'praiseMeasure', twin(item) { return item.twin || null; },
};

/* ---------- د3 «حارس التقاطع»: عودان p وr، s موضع التقاطع على الأزرق (0.5 منصَّف، 0.4 طائرة)، th0 الزاوية بينهما أولاً؛ ثم الاسم ---------- */
const DQP_NAMES = { rhom: ['rhom', 'para', 'kite'], kite: ['kite', 'rhom', 'para'], square: ['square', 'rhom', 'rect'] };   /* الثالث يُحذف في الحلّ المشترك: للمعيّن الطائرةُ، فيبقى متوازي الأضلاع (المراجع A لدفعة S3-U2/U3، 4) */
ITEM.dqPerpGame = {
  make(spec) { const s = spec.s ?? .5, want = s !== .5 ? 'kite' : Math.abs(spec.p - spec.r) < .01 ? 'square' : 'rhom';
    /*T*/if (TESTHOOK && (spec.th0 % 10 || spec.th0 === 90)) testBug('dqPerpGame: زاوية البداية ' + spec.th0);/*/T*/
    return { ...spec, s, step: 0, want, tag: 'dq-perp-' + want }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    let th = item.thNow ?? item.th0, R = null, paper = null; const ctx = { svg, R: () => R, paper: () => paper };
    const draw = () => { if (R) R.g.remove(); R = dqDraw(svg, { p: item.p, r: item.r, s: item.s, u: .5, th, rot: item.rot ?? 90 }, [180, 112, 230, 160], { maxK: 14, fill: th === 90 ? '#e3f3ea' : 'none', ticks: item.step >= 1, right: th === 90 });
      if (th !== 90) R.g.querySelector('polygon').setAttribute('stroke', '#b7c4cb'); if (tries >= 2 && t0 === 0 && item.step === 0) dqAngRead(R, th);   /* قراءة الزاوية لخطوتها وحدها: لا تبقى في خطوة الاسم (HELPG) */
      if (paper) paper.remove(); paper = el('g', { 'pointer-events': 'none', opacity: .85 }, svg); dqPaper(paper, R.M, dirOf(R.M, R.Q[2])); };   /* ورقة الزاوية القائمة على العود الأزرق عند التقاطع */
    if (item.step === 0) { let n0 = th / 10; if (TG(0)) n0 = 9 + (th < 90 ? -1 : 1);
      if (TG(0)) { th = n0 * 10; draw(); await S('gen.dq.together.perp2'); } else { draw(); gmQ(tries === 0 && item.q || 'gen.dq.q.perp2', liveAt(item.step)); }
      const n = await gmStep(item, n0, 3, 15, 9, ['dqTurnL', 'dqTurnR'], v => { th = v * 10; item.thNow = th; draw(); }); gmOff();
      if (n !== 9) { live = false; return { ans: 'perp|' + n * 10, ctx }; } item.step = 1; tapAnswered(); SFX.tick(); }
    th = 90; draw();
    let opts = DQP_NAMES[item.want].map(dqName); if (TG(1)) { opts = opts.filter(o => o[0] !== DQP_NAMES[item.want][2]); dqNameHelp(svg, R, '', true); await S('gen.dq.together.perpName'); } else gmQ('gen.dq.q.perpName', liveAt(item.step));
    const k = await choosePick(shuffle(opts), item.want); gmOff(); live = false; return { ans: k === item.want ? 'ok' : 'name|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'perp') return { ok: false, err: 'dqPerpMissed' };
    return { ok: false, err: dqNameErr(item.want, v) }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 228, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DQ.ok, direction: 'rtl', 'data-perpok': 1 }, c.svg); t.textContent = labelText('dqBec.' + item.want); } },
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const R = c.R();
      if (w === 'perp' && R) dqAngRead(R, +v); else dqNameHelp(c.svg, R, err); }
    await S(w === 'perp' ? 'gen.dq.hint.perp2' : dqNameHint(err)); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; item.thNow = 90; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const R = c.R(); if (R) R.g.remove(); const P = c.paper && c.paper(); if (P) P.remove();   /* وورقة الزاوية القديمة (المراجع B لدفعة S3-U2/U3، 13) */
      dqDraw(c.svg, { p: item.p, r: item.r, s: item.s, u: .5, th: 90, rot: item.rot ?? 90 }, [180, 112, 230, 160], { maxK: 14, fill: '#e3f3ea', ticks: true, right: true }); }
    if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 228, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DQ.ok, direction: 'rtl', 'data-perprv': 1 }, c.svg); t.textContent = labelText('dqBec.' + item.want); }   /* الكشف يُري ما صار إليه */
    await S(s0 === 0 ? (item.want === 'kite' ? 'gen.dq.reveal.perpKite' : 'gen.dq.reveal.perpRhom') : dqName(item.want)[3]); },
  praise: () => 'praiseMeasure', twin(item) { return item.twin || null; },
};

/* ---------- د4 «شجرة العائلة الكبيرة»: shapes [{k، rot، s}]؛ يلمس اسم أصغر صندوقٍ يحوي الشكل ---------- */
/* المخطط بأسماءٍ تُلمس (لا بمساحاتٍ متداخلة ضيّقة): الرباعيات ⊃ شبه المنحرف ⊃ متوازي الأضلاع ⊃ المستطيل والمعيّن، والمربع تقاطعهما؛ والطائرة تحوي المعيّن.
   الشكل في عمود الرباعيات على اليسار، وما وُضع يبقى اسمُ صندوقه أخضر */
const FAM_BOX = { other: [22, 18, 338, 302, '#9fb4c0', 300, 36], trap: [96, 52, 332, 230, '#5aa0c8', 284, 72], para: [104, 92, 326, 222, '#8aa040', 260, 112],   /* داخل إطار المسرح (20..340، 14..) */
  rect: [214, 132, 322, 214, '#e0a32e', 292, 152], kite: [112, 168, 282, 296, '#c98a5a', 196, 278], rhom: [112, 168, 282, 214, '#a77bc6', 158, 192], square: [214, 168, 282, 214, '#3f9e93', 248, 192] };
const FAM_ORDER = ['other', 'trap', 'para', 'rect', 'rhom', 'square', 'kite'];   /* ترتيب الأزرار: من الأوسع إلى الأدقّ، ثم الطائرة */
const FAM_BAD = { square: 'rect', rhom: 'para', rect: 'para', para: 'trap', kite: 'other', trap: 'other', other: 'kite' };   /* الخطأ الآلي: صندوقٌ يحويه أوسع (والسهم: الطائرة) */
const FAM_IN = { square: ['other', 'trap', 'para', 'rect', 'rhom', 'kite', 'square'], rhom: ['other', 'trap', 'para', 'rhom', 'kite'], rect: ['other', 'trap', 'para', 'rect'], para: ['other', 'trap', 'para'], kite: ['other', 'kite'], trap: ['other', 'trap'], other: ['other'] };
const FAM_SH = { square: [[-30, -30], [30, -30], [30, 30], [-30, 30]], rect: [[-36, -20], [36, -20], [36, 20], [-36, 20]], para: [[-24, -22], [36, -22], [24, 22], [-36, 22]], rhom: [[0, -36], [24, 0], [0, 36], [-24, 0]],
  kite: [[0, -34], [22, -14], [0, 38], [-22, -14]], trap: [[-16, -22], [22, -22], [36, 22], [-36, 22]], other: [[0, -36], [28, 30], [0, 10], [-28, 30]] };   /* other: رأس السهم (مقعّر) */
const famName = k => labelText(k === 'other' ? 'ply.q.other' : 'ply.q.' + k);
const FAM_SAY = { square: ['square', 'rect', 'rhom', 'para', 'kite', 'trap', 'other'], rhom: ['rhom', 'para', 'kite', 'trap', 'other'], rect: ['rect', 'para', 'trap', 'other'], para: ['para', 'trap', 'other'], kite: ['kite', 'other'], trap: ['trap', 'other'] };
/* بعد الصواب والكشف: صناديق الشكل كلها مُضاءة، وأدقّ أسمائه منطوقٌ */
async function famSay(svg, ctx, done, want) { if (want === 'other') { await S('gen.dq.fam.other'); return; }
  /* صناديقه كلها تُضاء معاً، ويُقال أدقّ اسمٍ وحده: عدّ الأسماء لتمرين الدرس واختبار الوحدة بعده (D253؛ قرار فراس (أ)، دفعة S3-U2/U3) */
  let on = true; const say = async () => { await S('gen.dq.fam.best', { noGap: true }); await S('gen.poly.q.' + want, { append: true }); };
  REPLAY_HOOK = () => say(); REPLAY_HOOK.live = () => on && svg.isConnected;   /* «أعد الجملة» يعيد الاسم، لا سؤال الشكل الذي وُضع (المراجع B لدفعة S3-U2/U3، 11) */
  svg.querySelectorAll('[data-fam]').forEach(e => e.remove()); ctx.F = famGameAt(svg, { done, hi: FAM_SAY[want] }); await say(); on = false; if (REPLAY_HOOK && !REPLAY_HOOK.live()) REPLAY_HOOK = null; }
function famGameAt(parent, o = {}) { const g = el('g', { 'data-fam': 1 }, parent), pills = {}, on = o.hi || null, done = o.done || [];
  for (const k of ['other', 'trap', 'para', 'kite', 'rect', 'rhom', 'square']) { const [x0, y0, x1, y1, col] = FAM_BOX[k], dim = on && !on.includes(k);
    el('rect', { x: x0, y: y0, width: x1 - x0, height: y1 - y0, rx: k === 'square' ? 8 : 12, fill: col, 'fill-opacity': dim ? .04 : on ? .28 : k === 'square' ? .3 : .16, stroke: col, 'stroke-width': on && !dim ? 3.4 : 2.4, 'stroke-opacity': dim ? .35 : 1, 'pointer-events': 'none' }, g); }
  for (const k of ['other', 'trap', 'para', 'rect', 'kite', 'rhom', 'square']) { const [, , , , col, lx, ly] = FAM_BOX[k], q = el('g', { 'data-fbox': k }, g), t0 = famName(k), ok = done.includes(k);
    const t = el('text', { x: lx, y: ly + 6, 'text-anchor': 'middle', 'font-size': k === 'square' ? 14 : 15, 'font-weight': 800, fill: ok ? '#fff' : DQ.ink, direction: 'rtl', 'pointer-events': 'none' }, q); t.textContent = t0;
    let w = 0; try { w = t.getComputedTextLength(); } catch (e) {} if (!w) w = 8.4 * plain(t0).length; w = Math.max(44, w + 18);
    const rr = el('rect', { x: lx - w / 2, y: ly - 13, width: w, height: 28, rx: 14, fill: ok ? DQ.ok : '#fffdf6', stroke: ok ? DQ.ok : col, 'stroke-width': 2.2 }, q); q.insertBefore(rr, t); pills[k] = { g: q, k, label: t0 }; }
  return { g, pills }; }
function famPts(sh, o = {}) { const P = FAM_SH[sh.k], r = (sh.rot || 0) * Math.PI / 180, s = sh.s || .82, C = o.at || [56, 160]; return P.map(([x, y]) => [C[0] + (x * Math.cos(r) - y * Math.sin(r)) * s, C[1] + (x * Math.sin(r) + y * Math.cos(r)) * s]); }
function famReflex(m, sh) { const Q = famPts(sh), V = Q[2], an = q => Math.atan2(q[1] - V[1], q[0] - V[0]), T = 2 * Math.PI, nm = x => ((x % T) + T) % T, a1 = an(Q[1]), d13 = nm(an(Q[3]) - a1), dir = nm(an(Q[0]) - a1) < d13 ? 1 : -1, span = dir > 0 ? d13 : T - d13, r = 11;
  const pts = Array.from({ length: 25 }, (_, i) => { const a = a1 + dir * span * i / 24; return [V[0] + r * Math.cos(a), V[1] + r * Math.sin(a)]; });
  el('path', { d: `M${V[0]} ${V[1]} L${pts.map(p => p.join(' ')).join(' L')} Z`, fill: THINK_INK, 'fill-opacity': .22, stroke: THINK_INK, 'stroke-width': 2.4 }, m);
  const W = labelText('famReflex').split(' '), h = Math.ceil(W.length / 2);   /* سطران في عمود الشكل (22..96): لا يخرج عن الإطار ولا يدخل صندوق شبه المنحرف (RUNGG) */
  [W.slice(0, h).join(' '), W.slice(h).join(' ')].forEach((x, i) => { const t = el('text', { x: 58, y: 220 + i * 16, 'text-anchor': 'middle', 'font-size': 12, 'font-weight': 800, fill: THINK_INK, direction: 'rtl', stroke: '#fff', 'stroke-width': 3, 'paint-order': 'stroke' }, m); t.textContent = x; }); return m; }
function famShapeAt(parent, sh, o = {}) { const C = o.at || [56, 160], Q = famPts(sh, o);
  const g = el('g', { 'pointer-events': 'none', 'data-famsh': sh.k }, parent); polyAt(g, { p: Q.map(([x, y]) => [x - C[0], y - C[1]]) }, C, { marks: sh.k === 'other' ? ['eq'] : ['eq', 'right'], fill: '#fff', dots: false }); return g; }   /* العلامات من الخصائص: الأضلاع المتساوية والزوايا القائمة */
ITEM.famTreeGame = {
  make(spec) { const sh = spec.shapes.map(x => typeof x === 'string' ? { k: x } : x); return { ...spec, shapes: sh, step: 0, chLab: FAM_ORDER.map(famName), chCls: 'four fam', tag: 'fam-tree' }; },   /* الحجز بالأسماء السبعة (HOLDG) */
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(320), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const done = (item.placed || []).slice(); let F = famGameAt(svg, { done }); const ctx = { svg, F };
    while (item.step < item.shapes.length) { const sh = item.shapes[item.step], want = sh.k, IN = FAM_IN[want];
      const S1 = famShapeAt(svg, sh); ctx.S1 = S1; ctx.sh = sh;
      if (TG(item.step)) { svg.querySelectorAll('[data-fam]').forEach(e => e.remove()); F = famGameAt(svg, { done, hi: want === 'other' ? ['other', 'kite'] : IN }); ctx.F = F; svg.appendChild(S1); if (want === 'other') famReflex(helpG(svg), sh); await S(want === 'other' ? 'gen.dq.together.famArrow' : 'gen.dq.together.fam'); }   /* الحلّ المشترك: الصناديق التي تحويه مُبرزة، والطفل يلمس أصغرها؛ ولرأس السهم صندوقا الطائرة والرباعيات لا الجواب وحده (المراجع A لدفعة S3-U2/U3، 8 (ج)) */
      else gmQ(item.step === 0 && tries === 0 && item.q || 'gen.dq.q.fam', liveAt(item.step));
      /* الأسماء أزرارٌ تحت المخطط (56 بكسلاً فأكثر)، وأسماء الصناديق في المخطط تسمياتٌ لا أهداف: كانت 22–44 بكسلاً متلاصقة (المراجع B لدفعة S3-U2/U3، 2) */
      const lit = TG(item.step) ? (want === 'other' ? ['other', 'kite'] : IN) : null, P = choosePick(FAM_ORDER.map(x => [x, famName(x), '<i></i>']), want, { cls: 'four fam', bad: lit ? lit.find(x => x !== want) : FAM_BAD[want] });
      if (lit) document.querySelectorAll('#stage .choices.fam .pick').forEach(b => { if (!lit.includes(b.dataset.k)) { b.disabled = true; b.style.opacity = '.3'; } });   /* الحلّ المشترك: الأسماء السبعة في مواضعها (فلا يقفز الرسم، HOLDG)، وما لا يحويه معطَّل */
      const k = await P; gmOff();
      if (k !== want) { live = false; return { ans: 'put|' + k, ctx }; }
      SFX.tick(); done.push(want); item.placed = done.slice(); S1.remove(); svg.querySelectorAll('[data-fam]').forEach(e => e.remove()); F = famGameAt(svg, { done, hi: IN }); ctx.F = F;   /* الصواب يُري نتيجته: صناديقه كلها مُضاءة */
      item.step++; tapAnswered(); await famSay(svg, ctx, done, want); F = ctx.F; await sleep(FAST ? 10 : 400);
      if (item.step < item.shapes.length) { svg.querySelectorAll('[data-fam]').forEach(e => e.remove()); F = famGameAt(svg, { done }); ctx.F = F; } }
    live = false; return { ans: 'ok', ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; const want = item.shapes[item.step].k;
    if (want === 'other' && v === 'kite') return { ok: false, err: 'famArrow' }; return { ok: false, err: FAM_IN[want].includes(v) ? 'famGeneral' : 'famWrong' }; },
  onOk() { SFX.good(); },
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, want = item.shapes[item.step] && item.shapes[item.step].k; if (c && c.svg && c.svg.isConnected && want) { const m = helpG(c.svg);
      if (want === 'other') famReflex(m, c.sh || item.shapes[item.step]);   /* رأس السهم: قوس الزاوية الداخلية عند الرأس المنبعج أكبر من نصف دورة (D286 (3)) */
      else for (const k of FAM_IN[want]) { const [x0, y0, x1, y1] = FAM_BOX[k]; if (k === want) continue; el('rect', { x: x0 + 2, y: y0 + 2, width: x1 - x0 - 4, height: y1 - y0 - 4, rx: 11, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, m); } }   /* الصناديق التي تحويه: أيّها أصغر؟ */
    await S(want === 'other' ? 'gen.dq.hint.famArrow' : 'gen.dq.hint.fam'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, want = item.shapes[item.step].k; (item.placed = item.placed || []).push(want); item.step = item.shapes.length;
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-fam],[data-famsh]').forEach(e => e.remove()); famGameAt(c.svg, { done: item.placed, hi: FAM_IN[want] }); await famSay(c.svg, c, item.placed, want); } },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
