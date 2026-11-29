/* =====================================================================
   S3-U3 «الارتفاع والمساحات»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «مضخة الماء» (pumpGame): يحرّك المضخة على الطريق ويرى طول الأنبوب يتغيّر حتى أقصره عند العمود؛ والطريق يُمدّ إن وقعت القدم خارجه؛
      والثالثة طريقٌ مائل وبئران على خطٍّ يوازيه: أنبوباهما الأقصران متساويان
   د2 «رافعة البناء» (craneGame): يلمس رأس المثلث المقابل للقاعدة، ثم ينقل قدم الخيط على القاعدة (أو امتدادها) حتى يصير عمودياً؛ والثالثة قائمٌ: كم الارتفاع؟
   د3 «الأراضي المائلة» (slantLandGame): يلمس الارتفاع بين ثلاث قطع، ثم المساحة؛ والثالثة السياج أيضاً (المحيط بالضلع المائل)
   د4 «قاضي المثلثات» (triJudgeGame): يلمس القاعدة التي يقع عليها الارتفاع المرسوم (داخله أو خارجه أو ضلعه)، ثم المساحة
   د5 «مهندس المساحات» (areaEngGame): يضبط الارتفاع (أو القاعدة) حتى تطابق الأرض المساحة المطلوبة، ثم يتحقّق بحساب مساحة أرضه
   ===================================================================== */
const htRot = (p, r) => { if (!r) return p; const a = r * Math.PI / 180, x = p[0] - 180, y = p[1] - 116; return [180 + x * Math.cos(a) - y * Math.sin(a), 116 + x * Math.sin(a) + y * Math.cos(a)]; };
const htR1 = v => Math.round(v * 10) / 10;
/* «مُدّ»: علامةٌ تُلمس عند طرف القطعة فيُمدّ المستقيم (الطريق أو القاعدة) متقطّعاً؛ أداةٌ على المسرح، لا زرّ تحته */
function htExtPill(svg, at, onExt, label) { const g = el('g', { 'data-extpill': 1, role: 'button' }, svg); el('rect', { x: at[0] - 26, y: at[1] - 15, width: 52, height: 30, rx: 15, fill: '#fffdf6', stroke: HT.ext, 'stroke-width': 2.4, 'stroke-dasharray': '5 4' }, g);
  const t = el('text', { x: at[0], y: at[1] + 6, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: HT.ink, direction: 'rtl', 'pointer-events': 'none' }, g); t.textContent = labelText(label || 'htExtend');
  g.setAttribute('aria-label', plain(labelText(label || 'htExtend'))); g.style.cursor = 'pointer'; hitPad(g, 56); const go = () => { g.onclick = null; g.onkeydown = null; g.remove(); SFX.tick(); onExt(); }; g.onclick = go; keyOn(g, go); return g; }

/* ---------- د1 «مضخة الماء»: wells [[x، y]…] البئر (أو بئران على موازٍ للطريق)، y صف الطريق، seg القطعة المرسومة، at بداية المضخة لكل بئر، rot ميل الطريق ---------- */
ITEM.pumpGame = {
  make(spec) { const seg = spec.seg || [1, 11], wells = spec.wells, y = spec.y ?? 1, needExt = wells.some(w => w[0] < seg[0] || w[0] > seg[1]);
    /*T*/if (TESTHOOK && wells.some((w, i) => (spec.at[i] ?? seg[0]) === w[0])) testBug('pumpGame: المضخة عند القدم من البداية');/*/T*/
    return { ...spec, seg, y, wells, needExt, step: 0, tag: 'ht-pump' + (needExt ? '-ext' : '') + (wells.length > 1 ? '-par' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const rot = item.rot || 0, W = item.wells, y = item.y, seg = item.seg, root = rot ? el('g', { transform: `rotate(${rot} 180 116)` }, svg) : svg, G = htGrid(root, 12, 7, { H: 168 }), S0 = p => htRot(p, rot);
    if (rot) G.g.setAttribute('opacity', 0);   /* المائل بلا شبكة: لا تُعدّ مربعاتٌ مائلة (المرجع: «يعدّ المربعات في الاتجاه المائل») */
    let ext = !!item.ext; const road = el('g', { 'pointer-events': 'none' }, root), lab = el('g', { 'pointer-events': 'none' }, svg), ctx = { svg, G, root };
    const drawRoad = () => { road.innerHTML = ''; if (ext) { const a = G.P([0, y]), b = G.P([12, y]); geoLine(road, a[0], a[1], b[0], b[1], { color: HT.ext, w: 2.6, dash: '6 5' }); } const a = G.P([seg[0], y]), b = G.P([seg[1], y]); geoLine(road, a[0], a[1], b[0], b[1], { color: HT.ink, w: 5 }); };
    drawRoad(); W.forEach((w, i) => { const p = G.P(w); el('circle', { cx: p[0], cy: p[1], r: 9, fill: '#5aa0c8', stroke: '#fff', 'stroke-width': 2, 'pointer-events': 'none' }, root); htLab(svg, S0([p[0], p[1] - 19]), labelText('htWell') + (W.length > 1 ? ' ' + MS(String(i + 1)) : ''), HT.side, 13); });
    const pipe = (parent, i, at, o = {}) => { const w = W[i], F = G.P([at, y]), Q = G.P(w), g = el('g', { 'pointer-events': 'none' }, parent); geoLine(g, Q[0], Q[1], F[0], F[1], { color: o.col || '#3d7cc0', w: 3.2 });
      el('rect', { x: F[0] - 9, y: F[1] - 9, width: 18, height: 18, rx: 4, fill: '#e0a32e', stroke: HT.ink, 'stroke-width': 2 }, g); const d = htR1(Math.hypot(at - w[0], y - w[1])), M = S0([(F[0] + Q[0]) / 2, (F[1] + Q[1]) / 2]), sx = at <= w[0] ? -1 : 1;
      htLab(o.labIn || lab, [M[0] + 26 * sx, M[1]], htCm(decFmt(d, 1)), o.col || '#3d7cc0', 14); return g; };
    const done = el('g', { 'pointer-events': 'none' }, root); (item.doneAt || []).forEach((a, i) => { pipe(done, i, a, { col: HT.ok }); htRight(done, G.P([a, y]), -90, 0, 10, HT.ok); });
    let live2 = null, at = 0; ctx.clr = () => { if (live2) live2.remove(); live2 = null; lab.querySelectorAll('[data-cur]').forEach(n => n.remove()); }; ctx.pipe = pipe;
    for (;;) { const i = item.step, w = W[i], want = w[0]; at = item.atNow ?? item.at[i];
      if (TG(i)) { ext = ext || item.needExt; at = want + (at < want ? -1 : 1); drawRoad(); }   /* الحلّ المشترك: الطريق ممدود، والمضخة على بعد خطوة */
      const draw = () => { if (live2) live2.remove(); lab.querySelectorAll('[data-cur]').forEach(n => n.remove()); live2 = el('g', { 'pointer-events': 'none' }, root); const before = lab.childElementCount; pipe(live2, i, at); [...lab.children].slice(before).forEach(n => n.dataset.cur = 1);
        const F = G.P([at, y]), sx = F[0] + 22 > 334 ? -22 : 22; el('path', { d: `M${F[0]} ${F[1] - 22} L${F[0]} ${F[1]} L${F[0] + sx} ${F[1]}`, fill: 'none', stroke: '#c9a54a', 'stroke-width': 2.4 }, live2);   /* ركن ورقة الزاوية القائمة عند المضخة */
        item.atNow = at; };
      draw(); if (tries >= 2 && t0 === i) { const m = helpG(root), Q = G.P(w), F = G.P([want, y]), e = [Q[0], Q[1] + (F[1] - Q[1]) * .55]; geoLine(m, Q[0], Q[1] + 10, e[0], e[1], { color: THINK_INK, w: 2.6, dash: '6 5' }); el('path', { d: `M${e[0] - 7} ${e[1] - 2} L${e[0] + 7} ${e[1] - 2} L${e[0]} ${e[1] + 10} Z`, fill: THINK_INK }, m);
        if (item.extHelpAt === i && !ext) { const a = G.P([want < seg[0] ? 0 : seg[1], y]), b = G.P([want < seg[0] ? seg[0] : 12, y]); geoLine(m, a[0], a[1], b[0], b[1], { color: THINK_INK, w: 3, dash: '4 4' }); } }   /* المستوى الثاني: خيط الشاقول من البئر نحو الطريق، ومعه الامتداد إن كان الخطأ الوقوف عند الطرف: يبقى على مسرح المحاولة التالية (المراجع A لدفعة S3-U2/U3، 10) */
      let pill = null; const addPill = () => { if (ext || !item.needExt || want >= seg[0] && want <= seg[1]) return; const P = S0(G.P([want < seg[0] ? seg[0] - .9 : seg[1] + .9, y])); pill = htExtPill(svg, [P[0], P[1] + 26], () => { ext = true; item.ext = true; drawRoad(); pill = null; tapAnswered(); }); };
      addPill();
      if (TG(i)) await S('gen.ht.together.pump'); else gmQ(i === 0 && tries === 0 && item.q || (i ? 'gen.ht.q.pump2' : item.needExt ? 'gen.ht.q.pumpExt' : 'gen.ht.q.pump'), liveAt(item.step));
      const St = dqSteps(['htLeft', 'htRight'], d => { const lo = ext ? 0 : seg[0], hi = ext ? 12 : seg[1], n = Math.max(lo, Math.min(hi, at + d)); if (n === at) return false; at = n; draw(); return true; });
      /*T*/window.__htAt = () => at; window.__htExt = () => ext;/*/T*/
      AUTO({ kind: 'htPump', ok: () => { if (pill) pill.onclick(); at = want; draw(); rulDoneBtn().click(); }, wrong: () => { at = item.needExt && !ext ? (want < seg[0] ? seg[0] : seg[1]) : want + (want < (ext ? 12 : seg[1]) ? 1 : -1); draw(); rulDoneBtn().click(); } });
      await rulDone(() => { St.off(); if (pill) pill.remove(); REPLAY_HOOK = null; });
      if (at !== want) { live = false; return { ans: 'at|' + at + '|' + (ext ? 1 : 0), ctx }; }
      (item.doneAt = item.doneAt || []).push(at); item.atNow = null; tapAnswered(); SFX.tick();
      if (live2) live2.remove(); lab.querySelectorAll('[data-cur]').forEach(n => n.remove()); pipe(done, i, at, { col: HT.ok }); htRight(done, G.P([at, y]), -90, 0, 10, HT.ok);
      item.step++; if (item.step >= W.length) { live = false; return { ans: 'ok', ctx }; } await sleep(FAST ? 10 : 300); } },
  judge(item, a) { const [w, v, e] = String(a).split('|'); if (w === 'ok') return { ok: true }; const seg = item.seg, k = +v, want = item.wells[item.step][0];
    return { ok: false, err: item.needExt && e === '0' && (want < seg[0] || want > seg[1]) && (k === seg[0] || k === seg[1]) ? 'distSegEnd' : 'pumpSlant' }; },   /* سؤال المضخة لا سؤال «أيّ القطع» (المراجع A لدفعة S3-U2/U3، 6) */
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected && item.wells.length > 1) { const L = item.wells.map(w => decFmt(htR1(Math.abs(w[1] - item.y)), 1)), t = el('text', { x: 180, y: 232, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, direction: 'rtl', 'data-pumpok': 1 }, c.svg); t.textContent = `${L[0]} ${U_('cm')} = ${L[1]} ${U_('cm')}`; } },   /* البئران على موازٍ: الأنبوبان الأقصران متساويان */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [, v, e] = String(r && r.ans || '').split('|'); if (err === 'distSegEnd') item.extHelpAt = item.step; if (c && c.svg && c.svg.isConnected && err === 'distSegEnd') { const seg = item.seg, want = item.wells[item.step][0], m = helpG(c.root), a = c.G.P([want < seg[0] ? 0 : seg[1], item.y]), b = c.G.P([want < seg[0] ? seg[0] : 12, item.y]); geoLine(m, a[0], a[1], b[0], b[1], { color: THINK_INK, w: 3, dash: '4 4' }); }   /* الطريق يمتدّ من طرفه: متقطّعٌ إلى حيث القدم */
    void v; void e; await S(err === 'distSegEnd' ? 'gen.ht.hint.pumpExt' : 'gen.ht.hint.pump'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, i = item.step; item.step = item.wells.length; item.ext = true; item.atNow = null;
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-extpill]').forEach(e => e.remove()); const G = c.G, w = item.wells[i], F = G.P([w[0], item.y]), Q = G.P(w), m = el('g', { 'pointer-events': 'none' }, c.root);
      const a = G.P([0, item.y]), b = G.P([12, item.y]); geoLine(m, a[0], a[1], b[0], b[1], { color: HT.ext, w: 2.6, dash: '6 5' }); if (c.clr) c.clr(); if (c.pipe) c.pipe(m, i, w[0], { col: HT.ok }); else geoLine(m, Q[0], Q[1], F[0], F[1], { color: HT.ok, w: 3.4 }); htRight(m, F, -90, 0, 10, HT.ok); }   /* الكشف: المضخة عند القدم والأنبوب العمودي بطوله، وأنبوب الطفل يُرفع (المراجع A لدفعة S3-U2/U3، 20) */
    await S('gen.ht.reveal.pump'); },
  praise: () => 'praiseMeasure', twin(item) { return item.twin || null; },
};

/* ---------- د2 «رافعة البناء»: base [a، b] على الصف 1، pt الرأس، at بداية قدم الخيط؛ ask: كم الارتفاع؟ (القائم) ---------- */
const CRANE_TEAL = '#3f9e93';
function craneStrHelp(m, item, G) { const C = G.P(item.pt), F = G.P([item.pt[0], 1]), [a, b] = item.base, sx = item.pt[0] < a ? 1 : item.pt[0] > b ? -1 : item.pt[0] >= (a + b) / 2 ? -1 : 1, q = 24;
  el('line', { x1: C[0], y1: C[1], x2: F[0], y2: F[1], stroke: THINK_INK, 'stroke-width': 10, 'stroke-opacity': .3, 'stroke-linecap': 'round' }, m);
  el('path', { d: `M${F[0]} ${F[1]} L${F[0]} ${F[1] - q} L${F[0] + sx * q} ${F[1] - q} L${F[0] + sx * q} ${F[1]} Z`, fill: '#fdf2c4', 'fill-opacity': .85, stroke: '#c9a54a', 'stroke-width': 2 }, m); return m; }
ITEM.craneGame = {
  make(spec) { const [a, b] = spec.base, h = spec.pt[1] - 1, needExt = spec.pt[0] < a || spec.pt[0] > b, base = b - a;
    const nums = spec.ask ? [[h, 'ok'], ...[[htR1(Math.hypot(spec.pt[0] - a, h)), 'heightSide'], [htR1(Math.hypot(spec.pt[0] - b, h)), 'heightSide'], [base, 'htBaseAsH']].filter(([v]) => v !== h && Number.isInteger(v))].filter((x, i, X) => X.findIndex(y => y[0] === x[0]) === i).slice(0, 3) : null;   /* الضلع المائل (الوتر) والقاعدة مشتّتان */
    /*T*/if (TESTHOOK && spec.ask && nums.length < 3) testBug('craneGame: مشتّتان صحيحان للارتفاع');/*/T*/
    return { ...spec, h, needExt, nums, step: 0, steps: ['apex', 'foot', ...(spec.ask ? ['h'] : [])], tag: 'ht-crane' + (needExt ? '-ext' : '') + (spec.ask ? '-h' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const G = htGrid(svg, 12, 7, { H: 168 }), [a, b] = item.base, y = 1, A = G.P([a, y]), B = G.P([b, y]), C = G.P(item.pt), ctx = { svg, G };
    let ext = !!item.ext; const road = el('g', { 'pointer-events': 'none' }, svg), drawBase = () => { road.innerHTML = ''; if (ext) geoLine(road, G.x0, A[1], G.x0 + 12 * G.c, A[1], { color: HT.ext, w: 2.6, dash: '6 5' }); };
    drawBase(); el('polygon', { points: polyStr([A, B, C]), fill: HT.fill, stroke: HT.ink, 'stroke-width': 3, 'stroke-linejoin': 'round', 'pointer-events': 'none' }, svg); geoLine(svg, A[0], A[1], B[0], B[1], { color: CRANE_TEAL, w: 6 });   /* القاعدة ملوّنة */
    htLab(svg, [(A[0] + B[0]) / 2, A[1] + 18], labelText('htBase'), CRANE_TEAL, 13);
    if (item.step === 0) {   /* الخطوة الأولى: الرأس المقابل للقاعدة */
      if (TG(0)) { const m = helpG(svg); geoLine(m, A[0], A[1] + 30, B[0], B[1] + 30, { color: THINK_INK, w: 2, dash: '4 4' }); htLab(m, [(A[0] + B[0]) / 2, A[1] + 40], labelText('htNotOnBase'), THINK_INK, 13); await S('gen.ht.together.apex'); }
      else gmQ(tries === 0 && item.q || 'gen.ht.q.apex', liveAt(item.step));
      const k = await gmSpots(svg, [['a', A], ['b', B], ['c', C]], 'c', { label: 'htVertexSpot', r: 14 }); if (k !== 'c') { live = false; return { ans: 'apex|' + k, ctx }; }
      item.step = 1; tapAnswered(); SFX.tick(); }
    el('circle', { cx: C[0], cy: C[1], r: 7, fill: HT.h, stroke: '#fff', 'stroke-width': 2, 'pointer-events': 'none' }, svg);   /* الخيط معلّقٌ من الرأس */
    if (item.step === 1) { let at = item.atNow ?? item.at, sl = null, pill = null; const want = item.pt[0];
      if (TG(1)) { ext = ext || item.needExt; at = want + (at < want ? -1 : 1); drawBase(); }
      const draw = () => { if (sl) sl.remove(); sl = el('g', { 'pointer-events': 'none' }, svg); const F = G.P([at, y]); geoLine(sl, C[0], C[1], F[0], F[1], { color: HT.h, w: 3, dash: '6 4' }); el('path', { d: `M${F[0] - 6} ${F[1] - 12} q6 8 0 12 q-6 -4 0 -12z`, fill: '#8a5a3a' }, sl);
        const sx = F[0] + 22 > 334 ? -22 : 22; el('path', { d: `M${F[0]} ${F[1] - 22} L${F[0]} ${F[1]} L${F[0] + sx} ${F[1]}`, fill: 'none', stroke: '#c9a54a', 'stroke-width': 2.4 }, sl); item.atNow = at; };   /* ركن الورقة عند القدم */
      draw(); if (tries >= 2 && t0 === 1) { const m = helpG(svg), F = G.P([want, y]), e = [C[0], C[1] + (F[1] - C[1]) * .55]; geoLine(m, C[0], C[1] + 9, e[0], e[1], { color: THINK_INK, w: 2.6, dash: '6 5' }); el('path', { d: `M${e[0] - 7} ${e[1] - 2} L${e[0] + 7} ${e[1] - 2} L${e[0]} ${e[1] + 10} Z`, fill: THINK_INK }, m);
        if (item.extHelp && !ext) { const P = G.P([want < a ? 0 : b, y]), Q = G.P([want < a ? a : 12, y]); geoLine(m, P[0], P[1], Q[0], Q[1], { color: THINK_INK, w: 3, dash: '4 4' }); } }   /* المستوى الثاني: الشاقول من الرأس، ومعه امتداد القاعدة بعد الوقوف عند طرفها */
      if (item.needExt && !ext) { const P = G.P([want < a ? a - .9 : b + .9, y]); pill = htExtPill(svg, [P[0], P[1] + 26], () => { ext = true; item.ext = true; drawBase(); pill = null; tapAnswered(); }); }
      if (TG(1)) await S('gen.ht.together.crane'); else gmQ(item.needExt ? 'gen.ht.q.craneExt' : 'gen.ht.q.crane', liveAt(item.step));
      const St = dqSteps(['htLeft', 'htRight'], d => { const lo = ext ? 0 : a, hi = ext ? 12 : b, n = Math.max(lo, Math.min(hi, at + d)); if (n === at) return false; at = n; draw(); return true; });
      /*T*/window.__htAt = () => at;/*/T*/
      AUTO({ kind: 'htCrane', ok: () => { if (pill) pill.onclick(); at = want; draw(); rulDoneBtn().click(); }, wrong: () => { at = item.needExt && !ext ? (want < a ? a : b) : want + (want < (ext ? 12 : b) ? 1 : -1); draw(); rulDoneBtn().click(); } });
      await rulDone(() => { St.off(); if (pill) pill.remove(); REPLAY_HOOK = null; });
      if (at !== want) { live = false; return { ans: 'foot|' + at + '|' + (ext ? 1 : 0), ctx }; }
      item.atNow = null; htRight(svg, G.P([want, y]), -90, want >= (a + b) / 2 && !item.needExt ? 180 : 0, 10, HT.ok); if (!item.nums) { live = false; return { ans: 'ok', ctx }; } item.step = 2; tapAnswered(); SFX.tick(); }
    /* الخطوة الثالثة (القائم): كم الارتفاع؟ */
    const F = G.P([item.pt[0], y]); geoLine(svg, C[0], C[1], F[0], F[1], { color: HT.h, w: 3, dash: '6 4' }); htRight(svg, F, -90, 180, 10, HT.ok);
    htLab(svg, [(A[0] + B[0]) / 2, A[1] - 14], htCm(item.base[1] - item.base[0]), CRANE_TEAL, 14); { const sd = item.pt[0] === b ? [A, C] : [B, C], o = item.pt[0] === b ? -22 : 22; htLab(svg, [(sd[0][0] + sd[1][0]) / 2 + o, (sd[0][1] + sd[1][1]) / 2], htCm(decFmt(htR1(Math.hypot(sd[0][0] - sd[1][0], sd[0][1] - sd[1][1]) / G.c))), HT.side, 14); }
    const nums = item.nums; if (TG(2)) { const m = helpG(svg); craneStrHelp(m, item, G); for (let j = 1; j < item.h; j++) { const P = [F[0], F[1] - j * G.c]; geoLine(m, P[0] - 8, P[1], P[0] + 8, P[1], { color: THINK_INK, w: 2.4 }); } htLab(m, [F[0] + 26, (C[1] + F[1]) / 2], labelText('htCount'), THINK_INK, 13); await S('gen.ht.together.craneH'); }   /* العدّ للحلّ المشترك */ else gmQ('gen.ht.q.craneH', liveAt(item.step));
    const np = numberPick(shuffle(nums.map(([v]) => v)), item.h, { west: true, word: halfw }), k = await np.p; gmOff(); live = false; return { ans: +k === item.h ? 'ok' : 'h|' + k, ctx }; },
  judge(item, a) { const [w, v, e] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'apex') return { ok: false, err: 'htApexBase' };
    if (w === 'h') return { ok: false, err: (item.nums.find(([x]) => x === +v) || [])[1] || 'heightSide' };
    const [p, q] = item.base, k = +v, want = item.pt[0]; return { ok: false, err: item.needExt && e === '0' && (k === p || k === q) ? 'htBaseEnd' : Math.abs(k - (p + q) / 2) < .01 ? 'heightMid' : 'heightSlant' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 232, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, direction: 'rtl', 'data-craneok': 1 }, c.svg); t.textContent = `${labelText('htHeightIs')} ${htCm(item.h)}`; } },   /* الصواب يُري نتيجته: الارتفاع بطوله */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), G = c.G, [a, b] = item.base;
      if (w === 'apex') { const A = G.P([a, 1]), B = G.P([b, 1]); for (const P of [A, B]) el('circle', { cx: P[0], cy: P[1], r: 13, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '4 3' }, m); }   /* رأسا القاعدة نفسها: ليسا المقابل */
      else if (err === 'htBaseEnd') { item.extHelp = true; const want = item.pt[0], A = G.P([want < a ? 0 : b, 1]), B = G.P([want < a ? a : 12, 1]); geoLine(m, A[0], A[1], B[0], B[1], { color: THINK_INK, w: 3, dash: '4 4' }); }
      else if (w === 'h') craneStrHelp(m, item, G); }   /* المستوى الثاني: الخيط القائم مضاءً وركن الورقة عند قدمه، والعدّ للطفل (المراجع A لدفعة S3-U2/U3، 8 (ب)) */
    await S(w === 'apex' ? 'gen.ht.hint.apex' : w === 'h' ? 'gen.ht.hint.craneH' : err === 'htBaseEnd' ? 'gen.ht.hint.craneExt' : 'gen.ht.hint.crane'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 3; item.ext = true; item.atNow = null;
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-extpill]').forEach(e => e.remove()); const G = c.G, C = G.P(item.pt), F = G.P([item.pt[0], 1]), m = el('g', { 'pointer-events': 'none' }, c.svg);
      if (s0 === 0) el('circle', { cx: C[0], cy: C[1], r: 14, fill: 'none', stroke: HT.ok, 'stroke-width': 3 }, m);
      else { geoLine(m, G.x0, F[1], G.x0 + 12 * G.c, F[1], { color: HT.ext, w: 2.6, dash: '6 5' }); geoLine(m, C[0], C[1], F[0], F[1], { color: HT.ok, w: 3.4 }); htRight(m, F, -90, 0, 10, HT.ok); }
      if (s0 === 2) { const t = el('text', { x: 180, y: 232, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, direction: 'rtl', 'data-cranerv': 1 }, c.svg); t.textContent = `${labelText('htHeightIs')} ${htCm(item.h)}`; } }   /* الكشف يُري الارتفاع بطوله */
    if (s0 === 0) await S('gen.ht.reveal.apex'); else if (s0 === 1) await S('gen.ht.reveal.crane'); else { await S('gen.ht.reveal.num', { noGap: true }); await S(halfw(item.h), { append: true }); } },
  praise: () => 'praiseMeasure', twin(item) { return item.twin || null; },
};

/* ---------- د3 «الأراضي المائلة»: b القاعدة، h الارتفاع، s الضلع المائل؛ perim: والسياج بعد المساحة ---------- */
ITEM.slantLandGame = {
  make(spec) { const off = Math.sqrt(spec.s * spec.s - spec.h * spec.h), A = spec.b * spec.h, P = 2 * (spec.b + spec.s);
    /*T*/if (TESTHOOK && (spec.s <= spec.h || A > 100)) testBug('slantLandGame: أبعاد غير صالحة');/*/T*/
    const uq = L => L.filter((x, i, X) => x[0] > 0 && (Number.isInteger(x[0]) || GL[halfw(x[0])]) && X.findIndex(y => y[0] === x[0]) === i);   /* ولكلّ خيارٍ جملته (نصفٌ بلا جملةٍ أوقف الجولة) */
    return { ...spec, off, A, P, step: 0, steps: ['pick', 'area', ...(spec.perim ? ['perim'] : [])], an: uq([[A, 'ok'], [spec.b * spec.s, 'areaSlant'], [A / 2, 'areaHalf'], [P, 'perimArea']]).slice(0, 3),
      pn: uq([[P, 'ok'], [A, 'perimArea'], [2 * (spec.b + spec.h), 'perimOff'], [spec.b + spec.s, 'perimOff']]).slice(0, 3), tag: 'ht-land' + (off > spec.b ? '-out' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const G = htGrid(svg, Math.max(12, Math.ceil(item.b + item.off) + 2), 7, { H: 168 }), T = htPara(svg, G, item.b, item.h, item.off), u = item.u || 'cm', ctx = { svg, T, G };
    G.g.setAttribute('opacity', .55); htLab(svg, [(T.A[0] + T.B[0]) / 2, T.A[1] + 16], htCm(item.b, u), HT.ink);
    const F = [T.D[0], T.A[1]], out = F[0] < T.A[0] - 1 || F[0] > T.B[0] + 1; if (out) geoLine(svg, Math.min(T.A[0], F[0]) - 12, T.A[1], Math.max(T.B[0], F[0]) + 12, T.A[1], { color: HT.ext, w: 2, dash: '6 5' });
    const Mb = [(T.A[0] + T.B[0]) / 2, T.A[1]], cands = { side: [T.A, T.D, HT.side, htCm(item.s, u)], h: [T.D, F, HT.h, htCm(item.h, u)], mid: [T.D, Mb, HT.mid, null] };
    if (item.step === 0) {   /* الخطوة الأولى: أيّ القطع الارتفاع؟ (تُلمس القطعة نفسها) */
      const T3 = Object.entries(cands).map(([k, [P, Q, col, lb]]) => { const g = el('g', { 'data-cand': k }, svg), lab = el('g', { 'pointer-events': 'none' }, svg); geoLine(g, P[0], P[1], Q[0], Q[1], { color: col, w: k === 'side' ? 4 : 3.2, dash: k === 'side' ? null : '6 4' });
        if (lb) htLab(lab, [(P[0] + Q[0]) / 2 + (k === 'side' ? -24 : 24), (P[1] + Q[1]) / 2], lb, col, 14); return { g, lab, k, seg: [P, Q], label: labelText('htSeg.' + k) }; }); ctx.T3 = T3;   /* الطول خارج الهدف: مركز القطعة عليها، فلا تأخذه جارتها (deepall: «قطعة برتقالية» أخذتها البنفسجية) */
      if (TG(0)) { htRight(helpG(svg), F, -90, out ? 180 : 0, 11, THINK_INK); await S('gen.ht.together.landPick'); } else gmQ(tries === 0 && item.q || 'gen.ht.q.landPick', liveAt(item.step));
      const k = await tapOne(T3, { ok: 'h', bad: 'side', kind: 'htLand', near: 12 }); if (k !== 'h') { live = false; return { ans: 'pick|' + k, ctx }; }
      T3.forEach(t => { if (t.k !== 'h') { t.g.remove(); t.lab.remove(); } else { t.g.onclick = null; t.g.removeAttribute('role'); t.g.removeAttribute('tabindex'); } }); item.step = 1; tapAnswered(); SFX.tick(); }
    else { const [P, Q, col, lb] = cands.h; geoLine(svg, P[0], P[1], Q[0], Q[1], { color: col, w: 3.2, dash: '6 4' }); htLab(svg, [(P[0] + Q[0]) / 2 + 24, (P[1] + Q[1]) / 2], lb, col, 14); const [P2, Q2, c2, l2] = cands.side; htLab(svg, [(P2[0] + Q2[0]) / 2 - 24, (P2[1] + Q2[1]) / 2], l2, c2, 14); }
    htRight(svg, F, -90, out ? 180 : 0, 9, HT.h);
    const st = item.steps[item.step], L = st === 'area' ? item.an : item.pn;
    if (TG(item.step)) { ciEq(helpG(svg), 180, 226, st === 'area' ? `${item.b} × ${item.h} = ؟` : `2 × (${item.b} + ${item.s}) = ؟`, THINK_INK, 17); await S(st === 'area' ? 'gen.ht.together.area' : 'gen.ht.together.perim'); }
    else gmQ(st === 'area' ? 'gen.ht.q.landArea' : 'gen.ht.q.landFence', liveAt(item.step));
    const np = numberPick(shuffle(L.map(([v]) => v)), L[0][0], { west: true, word: halfw }), k = await np.p; gmOff();
    if (+k !== L[0][0]) { live = false; return { ans: st + '|' + k, ctx }; } if (item.step + 1 >= item.steps.length) { live = false; return { ans: 'ok', ctx }; }
    if (st === 'area') { const t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, 'data-landarea': 1 }, svg); mfSet(t, `${item.b} × ${item.h} = ${item.A}`); }   /* نجاح المساحة يُري حسابه قبل السياج (المراجع B لدفعة S3-U2/U3، 6) */
    item.step++; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : st === 'area' ? 1100 : 300); return ITEM.slantLandGame.ask(item, mode, 0); },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'pick') return { ok: false, err: v === 'side' ? 'heightSide' : 'heightMid' };
    return { ok: false, err: ((w === 'area' ? item.an : item.pn).find(([x]) => x === +v) || [])[1] || 'htMulOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, 'data-landok': 1 }, c.svg); mfSet(t, item.perim ? `2 × (${item.b} + ${item.s}) = ${item.P}` : `${item.b} × ${item.h} = ${item.A}`); } },   /* الصواب يُري نتيجته: المساحة بالقاعدة والارتفاع */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const T = c.T, m = helpG(c.svg);
      if (w === 'pick') { const F = [T.D[0], T.A[1]]; for (const Q of [F, [(T.A[0] + T.B[0]) / 2, T.A[1]], T.A]) el('path', { d: `M${Q[0]} ${Q[1] - 18} L${Q[0]} ${Q[1]} L${Q[0] + 18} ${Q[1]}`, fill: 'none', stroke: '#c9a54a', 'stroke-width': 2.4 }, m); }   /* ركن الورقة عند كل قدم: أيّها على قطعته؟ */
      else if (w === 'area') el('polygon', { points: polyStr([T.A, T.B, [T.B[0], T.D[1]], [T.A[0], T.D[1]]]), fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '7 5' }, m);   /* المستطيل الذي تصير إليه بالقصّ والنقل */
      else { htLab(m, [(T.D[0] + T.C[0]) / 2, T.D[1] - 14], htCm(item.b, item.u), THINK_INK); htLab(m, [(T.B[0] + T.C[0]) / 2 + 24, (T.B[1] + T.C[1]) / 2], htCm(item.s, item.u), THINK_INK); } }   /* السياج: الأضلاع الأربعة مكتوبة */
    await S(w === 'pick' ? 'gen.ht.hint.heightPick' : w === 'area' ? 'gen.ht.hint.paraArea' : 'gen.ht.hint.perim'); },
  async together() {},
  async reveal(item, r) { const s0 = item.step, st = item.steps[s0]; item.step = item.steps.length;
    if (st === 'pick') { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); (c.T3 || []).forEach(t => { if (t.k !== 'h') { t.g.setAttribute('opacity', .15); t.lab.setAttribute('opacity', .15); } else t.g.querySelectorAll('line').forEach(l => { l.setAttribute('stroke', HT.ok); l.setAttribute('stroke-width', 5); l.removeAttribute('stroke-dasharray'); }); }); htRight(c.svg, [c.T.D[0], c.T.A[1]], -90, (c.T.A[0] + c.T.B[0]) / 2 > c.T.D[0] ? 180 : 0, 11, HT.ok); }   /* والارتفاع أخضر ثخين بطوله، وركن القائمة في الجهة البعيدة عن القطعة البنفسجية (المراجع B، 5) */ await S('gen.ht.reveal.pick'); return; }   /* الكشف: القطعتان الأخريان تبهتان، والارتفاع أخضر (المراجع A لدفعة S3-U2/U3، 20) */
    { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, 'data-landrv': 1 }, c.svg); mfSet(t, st === 'area' ? `${item.b} × ${item.h} = ${item.A}` : `2 × (${item.b} + ${item.s}) = ${item.P}`); } }   /* الكشف يُري الحساب */
    await S('gen.ht.reveal.num', { noGap: true }); await S(halfw(st === 'area' ? item.A : item.P), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* أيّ الضلعين المائلين طوله side: الأيسر (من A إلى C) أم الأيمن (من B إلى C)، بالرسم نفسه */
const triSideSeg = it => Math.abs(Math.hypot(it.foot, it.h) - it.side) <= Math.abs(Math.hypot(it.b - it.foot, it.h) - it.side) ? 'a' : 'b';
/* ---------- د4 «قاضي المثلثات»: b، h، foot قدم الارتفاع من أول القاعدة (خارجها في المنفرج)، side ضلعٌ مائل مكتوب، right: الارتفاع ضلعٌ قائم ---------- */
ITEM.triJudgeGame = {
  make(spec) { const A = spec.b * spec.h / 2, uq = L => L.filter((x, i, X) => x[0] > 0 && (Number.isInteger(x[0]) || Number.isInteger(x[0] * 2) && GL[halfw(x[0])]) && X.findIndex(y => y[0] === x[0]) === i);
    /*T*/if (TESTHOOK && (A > 100 || (spec.side && Math.abs(Math.hypot(triSideSeg(spec) === 'a' ? spec.foot : spec.b - spec.foot, spec.h) - spec.side) > .06))) testBug('triJudgeGame: مساحة فوق المئة أو ضلعٌ مكتوب لا يساوي ضلعاً في الرسم');/*/T*/
    return { ...spec, A, step: 0, an: uq([[A, 'ok'], [spec.b * spec.h, 'triNoHalf'], ...(spec.b + spec.h < A ? [[spec.b + spec.h, 'htAddBH']] : []), ...(spec.side && Number.isInteger(spec.side) ? [[spec.b * spec.side / 2, 'triSlant']] : []), [spec.b + spec.h, 'htAddBH']]).slice(0, 3), tag: 'ht-tri' + (spec.right ? '-right' : spec.foot < 0 || spec.foot > spec.b ? '-out' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const G = htGrid(svg, Math.max(12, Math.max(item.b, item.foot) - Math.min(0, item.foot) + 2), Math.max(7, item.h + 2), { H: 168 }), T = htTri(svg, G, item.b, item.h, item.foot, { fill: HT.fill }), u = item.u || 'cm', out = item.foot < 0 || item.foot > item.b, ctx = { svg, T };
    G.g.setAttribute('opacity', .55); /*T*/window.__tjC = G.c;/*/T*/
    if (item.right) { const V = item.foot === 0 ? T.A : T.B; geoLine(svg, T.C[0], T.C[1], V[0], V[1], { color: HT.h, w: 4 }); htRight(svg, V, -90, item.foot === 0 ? 0 : 180, 10, HT.h); htLab(svg, [V[0] + (item.foot === 0 ? -24 : 24), (T.C[1] + V[1]) / 2], htCm(item.h, u), HT.h, 14); }   /* القائم: الارتفاع ضلعه، ملوّناً */
    else htHeight(svg, G, T, htCm(item.h, u), { extend: out });
    if (item.side) { const S0 = triSideSeg(item) === 'a' ? [T.A, T.C] : [T.B, T.C];   /* الطول على الضلع الذي يساويه في الرسم (المراجع A لدفعة S3-U2/U3، 1: كان «٥ سم» على الضلع ٥٫٦٦) */ const near = S0[0] === T.A ? item.foot < 0 : item.foot > item.b, M = [(S0[0][0] + S0[1][0]) / 2, (S0[0][1] + S0[1][1]) / 2], Cg = [(T.A[0] + T.B[0] + T.C[0]) / 3, (T.A[1] + T.B[1] + T.C[1]) / 3], dx = S0[1][0] - S0[0][0], dy = S0[1][1] - S0[0][1], L = Math.hypot(dx, dy) || 1;
      let n = [-dy / L, dx / L]; if ((M[0] + n[0] - Cg[0]) ** 2 + (M[1] + n[1] - Cg[1]) ** 2 < (M[0] - n[0] - Cg[0]) ** 2 + (M[1] - n[1] - Cg[1]) ** 2) n = [-n[0], -n[1]]; if (near) n = [-n[0], -n[1]];
      const o = 7 + 22 * Math.abs(n[0]) + 9 * Math.abs(n[1]); htLab(svg, [M[0] + n[0] * o, M[1] + n[1] * o], htCm(decFmt(item.side), u), HT.side, 14); }   /* عمودياً على الضلع إلى خارج المثلث بقدر النصّ، فلا يقطعه الضلع (المراجع B لدفعة S3-U2/U3، 15)؛ وداخله إن كان الارتفاع الخارجي في جهته */   /* خارج المثلث، إلا إن كان الارتفاع الخارجي في جهته فداخله (RUNGG: «٣ سم» فوق «٥ سم») */
    if (item.step === 0) {   /* الخطوة الأولى: على أيّ ضلعٍ يقع هذا الارتفاع؟ (القاعدة) */
      const sides = [['ab', T.A, T.B], ['bc', T.B, T.C], ['ca', T.C, T.A]].map(([k, P, Q], i) => { const g = el('g', { 'data-side3': k }, svg); el('line', { x1: P[0], y1: P[1], x2: Q[0], y2: Q[1], stroke: 'transparent', 'stroke-width': 26 }, g); geoLine(g, P[0], P[1], Q[0], Q[1], { color: HT.ink, w: 3.4 }); return { g, k, seg: [P, Q], label: labelText('htSide3') + ' ' + MS(String(i + 1)) }; });
      if (TG(0)) { const m = helpG(svg), F = item.right ? (item.foot === 0 ? T.A : T.B) : T.F; htRight(m, F, -90, 0, 13, THINK_INK); await S('gen.ht.together.triBase'); } else gmQ(tries === 0 && item.q || 'gen.ht.q.triBase', liveAt(item.step));
      const k = await tapOne(sides, { ok: 'ab', bad: 'ca', kind: 'htTriBase', near: 9 }); if (k !== 'ab') { live = false; return { ans: 'base|' + k, ctx }; }
      sides.forEach(t => t.g.remove()); item.step = 1; tapAnswered(); SFX.tick(); }
    geoLine(svg, T.A[0], T.A[1], T.B[0], T.B[1], { color: CRANE_TEAL, w: 6 }); htLab(svg, [(T.A[0] + T.B[0]) / 2, T.A[1] + 16], htCm(item.b, u), CRANE_TEAL, 14);   /* القاعدة المختارة ملوّنة بطولها */
    if (TG(1)) { ciEq(helpG(svg), 180, 28, `${item.b} × ${item.h} ÷ 2 = ؟`, THINK_INK, 17); await S('gen.ht.together.tri'); } else gmQ('gen.ht.q.triArea2', liveAt(item.step));   /* الحلّ المشترك: الصيغة بأعدادها، والناتج للطفل */
    const np = numberPick(shuffle(item.an.map(([v]) => v)), item.A, { west: true, word: halfw }), k = await np.p; gmOff(); live = false;
    return { ans: +k === item.A ? 'ok' : 'area|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'base') return { ok: false, err: 'htBaseWrong' };
    return { ok: false, err: (item.an.find(([x]) => x === +v) || [])[1] || 'htMulOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 28, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, 'data-triok': 1 }, c.svg); mfSet(t, `${item.b} × ${item.h} ÷ 2 = ${item.A}`); } },   /* الصواب يُري نتيجته */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const T = c.T, m = helpG(c.svg);
      if (w === 'base') { const F = item.right ? (item.foot === 0 ? T.A : T.B) : T.F; el('path', { d: `M${F[0]} ${F[1] - 22} L${F[0]} ${F[1]} L${F[0] + 22} ${F[1]}`, fill: 'none', stroke: '#c9a54a', 'stroke-width': 2.6 }, m); geoLine(m, Math.max(24, F[0] - 40), F[1], Math.min(336, F[0] + 40), F[1], { color: THINK_INK, w: 2.4, dash: '4 4' }); }   /* ركن الورقة عند قدم الارتفاع: الضلع الذي يقف عليه عمودياً */
      else htCopyPara(m, T); }   /* نسخة المثلث تُكمل متوازي أضلاع */
    await S(w === 'base' ? 'gen.ht.hint.triBase' : 'gen.ht.hint.tri'); },
  async together() {},
  async reveal(item, r) { const s0 = item.step; item.step = 2; if (s0 === 0) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); geoLine(c.svg, c.T.A[0], c.T.A[1], c.T.B[0], c.T.B[1], { color: HT.ok, w: 6 }); } await S('gen.ht.reveal.triBase'); return; }
    { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const t = el('text', { x: 180, y: 28, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, 'data-trirv': 1 }, c.svg); mfSet(t, `${item.b} × ${item.h} ÷ 2 = ${item.A}`); } }   /* الكشف يُري الحساب */
    await S('gen.ht.reveal.num', { noGap: true }); await S(halfw(item.A), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د5 «مهندس المساحات»: fig para | tri، A المساحة، والمعلوم b (يُضبط الارتفاع) أو h (تُضبط القاعدة)؛ ثم التحقّق: كم مساحة أرضك؟ ---------- */
function engHelp(m, item, T, G) { const st = { fill: THINK_INK, 'fill-opacity': .14, stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '6 4', 'stroke-linejoin': 'round' }, lo = G.x0, hi = G.x0 + G.cols * G.c;
  if (item.fig === 'tri') { const R1 = [T.B[0] + T.C[0] - T.A[0], T.B[1] + T.C[1] - T.A[1]], L1 = [T.A[0] + T.C[0] - T.B[0], T.A[1] + T.C[1] - T.B[1]], rt = R1[0] <= hi + 1 || L1[0] < lo - 1;
    el('polygon', { points: polyStr(rt ? [T.B, R1, T.C] : [T.A, T.C, L1]), ...st }, m); return m; }
  const Fd = [T.D[0], T.A[1]], E = [T.B[0] + T.D[0] - T.A[0], T.B[1]];
  el('polygon', { points: polyStr([T.A, Fd, T.D]), fill: THINK_INK, 'fill-opacity': .22, stroke: 'none' }, m); geoLine(m, T.D[0], T.D[1], Fd[0], Fd[1], { color: THINK_INK, w: 2.4, dash: '4 4' });
  el('polygon', { points: polyStr([T.B, E, T.C]), ...st }, m); return m; }
ITEM.areaEngGame = {
  make(spec) { const tune = spec.h != null ? 'b' : 'h', k = spec.fig === 'tri' ? 2 : 1, want = k * spec.A / (tune === 'h' ? spec.b : spec.h);
    /*T*/if (TESTHOOK && (!Number.isInteger(want) || want > (tune === 'h' ? 6 : 12))) testBug('areaEngGame: بُعدٌ غير صالح ' + want);/*/T*/
    const b = tune === 'h' ? spec.b : want, h = tune === 'h' ? want : spec.h, uq = L => L.filter((x, i, X) => x[0] > 0 && (Number.isInteger(x[0]) || GL[halfw(x[0])]) && X.findIndex(y => y[0] === x[0]) === i);
    return { ...spec, tune, want, B: b, H: h, step: 0, vn: uq([[spec.A, 'ok'], [spec.fig === 'tri' ? b * h : b * h / 2, spec.fig === 'tri' ? 'triNoHalf' : 'areaHalf'], [b + h, 'htAddBH']]), tag: 'ht-eng-' + spec.fig + '-' + tune }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;   /* السؤال يُقرأ ما دامت خطوته: الجواب أثناءه لا يجرّ ما بعده إلى الخطوة التالية (المراجع B لدفعة ألعاب S3-U0/U1، 6) */
    const G = htGrid(svg, 14, 7, { H: 146, top: 48 }), u = item.u || 'cm'; let n = item.nNow ?? (item.tune === 'h' ? item.h0 ?? 1 : item.b0 ?? 2), sh = null;   /* الشبكة تحت سطر y=34: رأس المثلث لا يقطع ما يُكتب فوقه (المراجع B لدفعة S3-U2/U3، 8) */ const ctx = { svg, G, setN: v => { n = v; draw(); } };
    const goal = el('text', { x: 180, y: 231, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: HT.ink, direction: 'rtl' }, svg); goal.textContent = `${labelText('htGoal')} ${MS(String(item.A))} ${labelText(u === 'm' ? 'arM2' : 'arCm2')}`;   /* بأرقامي (المراجع A، 13) */
    const draw = () => { if (sh) sh.remove(); sh = el('g', {}, svg); const b = item.tune === 'h' ? item.b : n, h = item.tune === 'h' ? n : item.h, T = item.fig === 'tri' ? htTri(sh, G, b, h, Math.round(b / 2)) : htPara(sh, G, b, h, 2), top = item.fig === 'tri' ? T.C : T.D;
      htHeight(sh, G, { A: T.A, B: T.B }, htCm(h, u), { top, foot: [top[0], T.A[1]] }); htLab(sh, [(T.A[0] + T.B[0]) / 2, T.A[1] + 16], htCm(b, u), item.tune === 'b' ? HT.h : HT.ink);
      if (tries === 2 && t0 === 0 && item.step === 0) htAreaNow(sh, { fig: item.fig, b, u }, h, 38); item.nNow = n; ctx.b = b; ctx.h = h; ctx.T = T; };   /* المستوى الثاني: مساحة الأرض الآن، تتغيّر مع كل ضبط */
    if (item.step === 0) { if (TG(0)) { n = item.want + (n < item.want ? -1 : 1); draw(); hintCard(svg, 180, 34, labelText(item.fig === 'tri' ? 'htRuleTri' : 'htRulePara')); await S(item.tune === 'b' ? 'gen.ht.together.engB' : 'gen.ht.together.eng'); }
      else { draw(); gmQ(tries === 0 && item.q || (item.tune === 'b' ? 'gen.ht.q.engB' : 'gen.ht.q.engH'), liveAt(item.step)); }
      const v = await gmStep(item, n, 1, item.tune === 'h' ? 6 : 12, item.want, item.tune === 'h' ? ['htLower', 'htHigher'] : ['htNarrow', 'htWider'], x => { n = x; draw(); }, { vert: item.tune === 'h' }); gmOff();
      if (v !== item.want) { live = false; return { ans: 'tune|' + v, ctx }; } item.step = 1; item.nNow = v; tapAnswered(); SFX.tick(); }
    n = item.want; draw();
    /* الخطوة الثانية: التحقّق بالتعويض: كم مساحة الأرض التي {ضبطتَها}؟ */
    const L = item.vn; if (TG(1)) { ciEq(helpG(svg), 180, 34, item.fig === 'tri' ? `${item.B} × ${item.H} ÷ 2 = ؟` : `${item.B} × ${item.H} = ؟`, THINK_INK, 17); await S('gen.ht.together.engCheck'); } else gmQ('gen.ht.q.engCheck', liveAt(item.step));
    const np = numberPick(shuffle(L.map(([v]) => v)), item.A, { west: true, word: halfw }), k = await np.p; gmOff(); live = false; return { ans: +k === item.A ? 'ok' : 'chk|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'tune') { const k = +v, other = item.tune === 'h' ? item.b : item.h; return { ok: false, err: item.fig === 'tri' && k * other === item.A ? 'triNoDouble' : 'dimOff' }; }
    return { ok: false, err: (item.vn.find(([x]) => x === +v) || [])[1] || 'htMulOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, 'data-engok': 1 }, c.svg); mfSet(t, item.fig === 'tri' ? `${item.B} × ${item.H} ÷ 2 = ${item.A}` : `${item.B} × ${item.H} = ${item.A}`); } },   /* الصواب يُري نتيجته: التعويض صحيح */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { if (w === 'tune') { const k = +v; htAreaNow(c.svg, { fig: item.fig, b: item.tune === 'h' ? item.b : k, u: item.u }, item.tune === 'h' ? k : item.h, 38); }   /* مساحة أرض الطفل كما ضبطها */
      else if (c.T) engHelp(helpG(c.svg), item, c.T, c.G); }   /* التحقّق: نسخة المثلث تُكمل متوازي أضلاعٍ على أرض الطفل، وقطعة متوازي الأضلاع تنتقل فيصير مستطيلاً (D286 (3)؛ المراجع A لدفعة S3-U2/U3، 9) */
    await S(w === 'tune' ? (item.fig === 'tri' ? 'gen.ht.hint.missingTri' : 'gen.ht.hint.missingPara') : item.fig === 'tri' ? 'gen.ht.hint.tri' : 'gen.ht.hint.paraArea'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); if (c.setN) c.setN(item.want);   /* الكشف يُري جواب الخطوة: الأرض بالبُعد الصحيح، والتعويض */
      const t = el('text', { x: 180, y: 34, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: HT.ok, 'data-engrv': 1 }, c.svg); mfSet(t, item.fig === 'tri' ? `${item.B} × ${item.H} ÷ 2 = ${item.A}` : `${item.B} × ${item.H} = ${item.A}`); } item.nNow = item.want;
    if (s0 === 0) { await S(item.tune === 'b' ? 'gen.ht.reveal.tuneB' : 'gen.ht.reveal.tune'); return; }   /* المضبوط القاعدة أو الارتفاع (المراجع A، 15) */ await S('gen.ht.reveal.num', { noGap: true }); await S(halfw(item.A), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* «صحّح ثم علّل» في مغامرة فوضى الارتفاعات: ما قالته فوضى والصحيح من البند نفسه (المساحة بالضلع المائل، والمثلث بلا قسمة) */
const fwEq = s => MX(MS(s));   /* صيغةٌ في سطرٍ عربي (سطر فوضى والصحيح): من اليمين بالمشرقية، ومعزولةً من اليسار بالغربية (D280 (2)؛ المراجع A لدفعة S3-U2/U3، 12) */
ITEM.paraArea.cap = (x, err0) => err0 === 'areaSlant' ? [fwEq(`${x.b} × ${x.s} = ${x.b * x.s}`), fwEq(`${x.b} × ${x.h} = ${x.b * x.h}`)] : null;
ITEM.triArea.cap = (x, err0) => err0 === 'triNoHalf' ? [fwEq(`${x.b} × ${x.h} = ${x.b * x.h}`), fwEq(`${x.b} × ${x.h} ÷ 2 = ${x.b * x.h / 2}`)] : null;
