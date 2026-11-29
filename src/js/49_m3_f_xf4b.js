/* =====================================================================
   S3-U6 «التحويلات والتطابق»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «مرآة السحر» (mirMagicGame): يلمس صورة كل رأسٍ على الجهة الأخرى من الخطّ، فتعبر النقطة عموديةً إليها؛ وبعد الثلاثة تنقلب الورقة على الصورة
   د2 «قطار الانسحاب» (trainGame): يحرّك القطار يميناً أو يساراً ثم لأعلى أو لأسفل حتى المحطة، ثم يقول الانسحاب (أو يلمس موضع العربة: كل النقاط تتحرّك المسافة نفسها)
   د3 «عجلة الدوران» (rotWheelGame): يثبّت الدبّوس على المركز، ثم يدير نسخة الشكل ربعاً ربعاً حتى تنطبق على الصورة، ثم يسمّي الدوران
   د4 «عجلة الحظ» (luckWheelGame): يدير الشكل دورةً كاملة ويضغط «انطبق!» كلما انطبق على نفسه، ثم يكتب العدد (وأصغر زاوية)
   د5 «قاضي التطابق» (congCourtGame): يحكم، ثم يحرّك الورقة الشفّافة بالحركة التي تطبق الشكل على الآخر، أو يقول لماذا لا يتطابقان
   ===================================================================== */
const XM_AX = xf => xf.axis === 'v' ? 0 : 1;   /* الإحداثي الذي يعبر الخطّ */
/* قفزاتٌ عموديةٌ على الخطّ من النقطة (العدّ للمستوى الثاني والحلّ المشترك) */
function xmHops(m, Pl, xf, from, to, fixed, o = {}) { return c5Hops(m, Pl, from, to, fixed, xf.axis === 'h', { nums: true, col: o.col || THINK_INK, below: o.below, right: o.right }); }
/* أرقام القفزات في الجهة البعيدة عن اسم الرأس (والاسم خارج الشكل من مركزه) */
const xmSide = (item, p) => { const c = [0, 1].map(k => item.pts.reduce((a, q) => a + q[k], 0) / item.pts.length); return { below: p[1] >= c[1], right: p[0] <= c[0] }; };
function xmWrong(item, i) { const xf = item.xf, a = XM_AX(xf), p = item.pts[i], w = item.img[i], d = Math.abs(p[a] - xf.at), top = a ? (item.m || 8) : (item.n || 10), s = Math.sign(w[a] - xf.at) || 1, q = [...w];
  q[a] = xf.at + s * (d + 1); if (q[a] < 0 || q[a] > top) q[a] = xf.at + s * Math.max(0, d - 1); if (q[a] === w[a]) q[a] = p[a] + (p[a] < top ? 1 : -1); return q; }   /* بعدٌ زائد في الجهة الأخرى، وإلا ناقص */
const xmErrOf = (item, i, q) => { const xf = item.xf, a = XM_AX(xf), o = 1 - a, p = item.pts[i], dp = p[a] - xf.at, dq = q[a] - xf.at, P0 = item.pts[0], W0 = item.img[0];
  if (i > 0 && q[0] === W0[0] + p[0] - P0[0] && q[1] === W0[1] + p[1] - P0[1]) return 'refCopy';   /* نسخٌ من صورة الرأس الأول بالاتجاه نفسه */
  if (q[o] !== p[o]) return 'mirSlant'; if (!dp) return 'mirOnLine'; if (!dq || Math.sign(dq) === Math.sign(dp)) return 'mirSide'; return 'refDist'; };
ITEM.mirMagicGame = {
  make(spec) { const img = spec.pts.map(p => xfApply(spec.xf, p)), n = spec.n || 10, m = spec.m || 8;
    /*T*/if (TESTHOOK && img.concat(spec.pts).some(([x, y]) => x < 0 || y < 0 || x > n || y > m)) testBug('mirMagicGame: الصورة خارج الشبكة');/*/T*/
    return { ...spec, img, step: 0, tag: 'mir-' + spec.xf.axis + (spec.pts.some(p => p[XM_AX(spec.xf)] === spec.xf.at) ? '-on' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    const Pl = coPlane(svg, { n: item.n, m: item.m, pad: 34 }), ctx = { svg, Pl }, xf = item.xf, a = XM_AX(xf), i = item.step, p = item.pts[i], w = item.img[i];
    xfMark(svg, Pl, xf); ctx.org = xfPoly(svg, Pl, item.pts); const lay = el('g', { 'pointer-events': 'none', 'data-mirimg': i }, svg); if (i) { xfPoly(lay, Pl, item.img.slice(0, i), { col: XF.img, fill: 'none', img: true, names: false }); item.img.slice(0, i).forEach((q, j) => { const Q = Pl.P(...q); htLab(lay, [Q[0] + 13, Q[1] - 11], xfName(j, true), XF.img, 14); }); }   /* اسم صورة الرأس بجانب نقطتها لا فوقها (المراجع B لدفعة U6/U7، 5 (ب)) */
    const P = Pl.P(...p), ring = el('circle', { cx: P[0], cy: P[1], r: 8, fill: 'none', stroke: XF.org, 'stroke-width': 2.6, 'stroke-dasharray': '4 3', 'pointer-events': 'none', 'data-mirnow': i }, svg); void ring;   /* الرأس المسؤول عنه */
    if (TG(i)) { const m = helpG(svg), fx = p[1 - a]; if (p[a] !== xf.at) { const sd = xmSide(item, p); xmHops(m, Pl, xf, p[a], xf.at, fx, sd); const s = Math.sign(w[a] - xf.at); if (Math.abs(w[a] - xf.at) > 1) xmHops(m, Pl, xf, xf.at, w[a] - s, fx, { col: css('--compass'), ...sd }); }   /* الحلّ المشترك: البعد إلى الخطّ معدوداً، ومثله في الجهة الأخرى إلا القفزة الأخيرة */
      else { const A0 = a === 0 ? Pl.P(xf.at, 0) : Pl.P(0, xf.at), A1 = a === 0 ? Pl.P(xf.at, item.m || 8) : Pl.P(item.n || 10, xf.at); geoLine(m, A0[0], A0[1], A1[0], A1[1], { color: THINK_INK, w: 7, dash: '10 6' }); }   /* الرأس على الخطّ: الخطّ كلّه مُبرَز، لا حلقةٌ على الجواب (المراجع A، 8 (ب)) */
      await S(p[a] === xf.at ? 'gen.xf.together.mirOn' : 'gen.xf.together.mir'); }
    else { const say = async () => { if (i === 0 && tries === 0) { await S(item.q || `gen.xf.${xf.axis}line.${xf.at}`, { noGap: true }); await S('gen.xf.q.mir.' + i, { append: true }); } else await S('gen.xf.q.mir.' + i); };
      say(); REPLAY_HOOK = say; REPLAY_HOOK.live = () => isLive() && item.step === i; }
    const q = await c5PickPt(svg, Pl, w, { wrong: xmWrong(item, i) }); live = false; REPLAY_HOOK = null; hush();
    if (q[0] !== w[0] || q[1] !== w[1]) return { ans: 'pt|' + q.join(',') + '|' + i, ctx };
    svg.querySelectorAll('[data-cur]').forEach(e => e.remove()); const W = Pl.P(...w), dot = el('circle', { cx: P[0], cy: P[1], r: 5, fill: XF.img, 'pointer-events': 'none' }, svg);
    await gmTween(420, t => { dot.setAttribute('cx', P[0] + (W[0] - P[0]) * t); dot.setAttribute('cy', P[1] + (W[1] - P[1]) * t); });   /* النقطة تعبر عموديةً إلى صورتها */
    item.step = i + 1; tapAnswered(); SFX.tick(); if (item.step < item.pts.length) { await sleep(FAST ? 10 : 200); return ITEM.mirMagicGame.ask(item, mode, 0); }
    lay.innerHTML = ''; svg.querySelectorAll('[data-mirnow]').forEach(e => e.remove()); xfPoly(lay, Pl, item.img, { col: XF.img, fill: XF.imgF, img: true }); return { ans: 'ok', ctx }; },   /* الصورة كاملةً بأسمائها مرّةً واحدة (المراجع A، 12 (أ)) */
  judge(item, s) { if (s === 'ok') return { ok: true }; const [, q, i] = String(s).split('|'); return { ok: false, err: xmErrOf(item, +i, q.split(',').map(Number)) }; },
  async onOk(item, r) { SFX.good(); const c = r && r.ctx; if (!c || !c.svg || !c.svg.isConnected) return; const Pl = c.Pl, xf = item.xf, X = Pl.P(xf.at, xf.at), g = xfPoly(c.svg, Pl, item.pts, { names: false, fill: 'none', op: .85 }).g; g.setAttribute('data-mirflip', 1);
    await gmTween(700, t => { const s = 1 - 2 * t; g.setAttribute('transform', xf.axis === 'v' ? `translate(${X[0]} 0) scale(${s} 1) translate(${-X[0]} 0)` : `translate(0 ${X[1]}) scale(1 ${s}) translate(0 ${-X[1]})`); }); },   /* الورقة تنقلب على الخطّ فتنطبق على الصورة */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, [, qs, is] = String(r && r.ans || '').split('|'), i = +is, xf = item.xf, a = XM_AX(xf);
    if (c && c.svg && c.svg.isConnected && qs) { const Pl = c.Pl, m = helpG(c.svg), p = item.pts[i], q = qs.split(',').map(Number), fx = p[1 - a];
      if (p[a] !== xf.at) xmHops(m, Pl, xf, p[a], xf.at, fx, xmSide(item, p));   /* بُعد الرأس عن الخطّ معدوداً */
      if (err === 'mirSlant' || err === 'refCopy') { const [A, B] = a ? [Pl.P(p[0], 0), Pl.P(p[0], Pl.M)] : [Pl.P(0, p[1]), Pl.P(Pl.N, p[1])]; geoLine(m, A[0], A[1], B[0], B[1], { color: THINK_INK, w: 2, dash: '6 4' }); }   /* الصورة على الخطّ العمودي على المرآة من الرأس */
      else if (q[a] !== xf.at) xmHops(m, Pl, xf, xf.at, q[a], fx, { col: css('--compass'), ...xmSide(item, p) }); }   /* وبُعد نقطة الطفل عنه: أيتساويان؟ */
    await S('gen.xf.hint.mir'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-cur],[data-mirimg],[data-mirnow]').forEach(e => e.remove());   /* الصورة كاملةً بأسمائها، لا فوق ما وُضع */
      const g = xfPoly(c.svg, c.Pl, item.img, { col: XF.ok, fill: 'none', dash: '7 5', img: true }).g; g.setAttribute('data-mirrv', 1); }
    item.step = item.pts.length; await S('gen.xf.reveal.mir'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د2 «قطار الانسحاب»: a القاطرة، b المحطة، wagon عربةٌ خلفها (الجولة الثالثة) ---------- */
function xmTrain(parent, Pl, x, y, o = {}) { const [px, py] = Pl.P(x, y), g = el('g', { 'pointer-events': 'none', 'data-train': o.wagon ? 'w' : 'e' }, parent), col = o.wagon ? '#6d8fb3' : '#c0504d';
  if (o.wagon) el('rect', { x: px - 11, y: py - 17, width: 22, height: 13, rx: 3, fill: col, stroke: '#2b3a46', 'stroke-width': 1.4 }, g);
  else { el('rect', { x: px - 13, y: py - 18, width: 26, height: 14, rx: 3, fill: col, stroke: '#2b3a46', 'stroke-width': 1.4 }, g); el('rect', { x: px + 2, y: py - 27, width: 9, height: 10, fill: col, stroke: '#2b3a46', 'stroke-width': 1.4 }, g); el('rect', { x: px - 10, y: py - 24, width: 5, height: 7, fill: '#2b3a46' }, g); }
  for (const dx of [-7, 7]) el('circle', { cx: px + dx, cy: py - 3, r: 3.2, fill: '#2b3a46' }, g);
  el('circle', { cx: px, cy: py, r: 2.6, fill: CO.ink }, g); return g; }
function xmStation(parent, Pl, x, y) { const [px, py] = Pl.P(x, y), g = el('g', { 'pointer-events': 'none', 'data-station': 1 }, parent);
  el('rect', { x: px - 15, y: py - 3, width: 30, height: 6, rx: 2, fill: '#b9a26a', stroke: '#7d6a3c', 'stroke-width': 1.2 }, g); el('path', { d: `M${px + 12} ${py - 3} L${px + 12} ${py - 26} L${px + 1} ${py - 21} L${px + 12} ${py - 17}`, fill: '#f2c14e', stroke: '#7d6a3c', 'stroke-width': 1.4 }, g);
  el('circle', { cx: px, cy: py, r: 3.2, fill: CO.ink }, g); return g; }
const xmTrOpts = (dx, dy) => [[dx, dy, 'ok'], [dy, dx, 'trSwap'], [-dx, -dy, 'trBack']].filter(([u, v], i, X) => X.findIndex(z => z[0] === u && z[1] === v) === i);
ITEM.trainGame = {
  make(spec) { const [ax, ay] = spec.a, [bx, by] = spec.b, dx = bx - ax, dy = by - ay;
    /*T*/if (TESTHOOK && (!dx || !dy || Math.abs(dx) === Math.abs(dy))) testBug('trainGame: الانسحاب بلا أحد الاتجاهين، أو قلب العددين هو هو');/*/T*/
    return { ...spec, dx, dy, step: 0, steps: spec.wagon ? ['h', 'v', 'w'] : ['h', 'v', 'p'], tr: xmTrOpts(dx, dy), wantW: spec.wagon ? [spec.wagon[0] + dx, spec.wagon[1] + dy] : null, tag: 'xf-train' + (spec.wagon ? '-wagon' : '') + (dx < 0 ? '-left' : '') + (dy < 0 ? '-down' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const Pl = coPlane(svg, { pad: 34 }), ctx = { svg, Pl }, k = item.steps[item.step], [ax, ay] = item.a, [bx, by] = item.b; xmStation(svg, Pl, bx, by); ctx.trail = el('g', { 'pointer-events': 'none', 'data-trail': 1 }, svg);
    const X = item.step >= 1 ? bx : (item.lastX ?? ax), Y = item.step >= 2 ? by : item.step === 1 ? (item.lastY ?? ay) : ay; if (X !== ax) c5Hops(ctx.trail, Pl, ax, X, ay, false, { col: '#c9a8a7' }); if (Y !== ay) c5Hops(ctx.trail, Pl, ay, Y, bx, true, { col: '#c9a8a7' });
    const W = item.wagon; if (W) ctx.wag = xmTrain(svg, Pl, ...(item.step >= 3 ? item.wantW : W), { wagon: true }); ctx.tok = xmTrain(svg, Pl, X, Y);
    if (k === 'h' || k === 'v') { const vert = k === 'v', tgt = vert ? by : bx, from = vert ? Y : X, lo = 0, hi = vert ? Pl.M : Pl.N, s = Math.sign(tgt - (vert ? ay : ax));
      let n0 = from; if (TG(item.step)) { n0 = tgt - s; const m = helpG(svg), B = Pl.P(bx, by); if (vert) geoLine(m, Pl.x0, B[1], Pl.x0 + Pl.N * Pl.c, B[1], { color: THINK_INK, w: 2.2, dash: '6 4' }); else geoLine(m, B[0], B[1], B[0], Pl.P(0, ay)[1], { color: THINK_INK, w: 2.2, dash: '6 4' }); await S(vert ? 'gen.xf.together.trainV' : 'gen.xf.together.trainH'); }   /* الحلّ المشترك: القطار على قفزةٍ من عمود المحطة (أو صفّها) */
      else gmQ(item.step === 0 && tries === 0 && item.q || (vert ? 'gen.xf.q.trainV' : 'gen.xf.q.trainH'), liveAt(item.step));
      const at = n => vert ? [bx, n] : [n, ay], redraw = n => { ctx.tok.remove(); ctx.tok = xmTrain(svg, Pl, ...at(n)); const tr = ctx.trail; tr.innerHTML = ''; if ((vert ? bx : n) !== ax) c5Hops(tr, Pl, ax, vert ? bx : n, ay, false, { col: '#c9a8a7' }); if (vert && n !== ay) c5Hops(tr, Pl, ay, n, bx, true, { col: '#c9a8a7' }); };
      const n = await gmStep(item, n0, lo, hi, tgt, vert ? ['xfDown', 'xfUp'] : ['xfLeft', 'xfRight'], redraw, { vert }); gmOff(); live = false;
      if (n !== tgt) { if (vert) item.lastY = n; else item.lastX = n; return { ans: k + '|' + n, ctx }; }
      item.step++; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 250); return ITEM.trainGame.ask(item, mode, 0); }
    if (k === 'w') { if (TG(2)) { const m = helpG(svg), sy = Math.sign(item.dy); c5Hops(m, Pl, W[0], W[0] + item.dx, W[1], false, { nums: true }); if (Math.abs(item.dy) > 1) c5Hops(m, Pl, W[1], W[1] + item.dy - sy, W[0] + item.dx, true, { nums: true }); await S('gen.xf.together.wagon'); }   /* طريق العربة إلا قفزته الأخيرة (المراجع A، 8 (أ)) */ else gmQ('gen.xf.q.wagon', liveAt(2));   /* الحلّ المشترك: طريق القاطرة نفسه من العربة بلا طرفه */
      const q = await c5PickPt(svg, Pl, item.wantW, { wrong: [...W] }); live = false; if (q[0] !== item.wantW[0] || q[1] !== item.wantW[1]) return { ans: 'w|' + q.join(','), ctx };
      ctx.wag.remove(); ctx.wag = xmTrain(svg, Pl, ...item.wantW, { wagon: true }); svg.querySelectorAll('[data-cur]').forEach(e => e.remove()); item.step = 3; return { ans: 'ok', ctx }; }
    if (TG(2)) { const m = helpG(svg); c5Hops(m, Pl, ax, bx, ay, false, { nums: true }); c5Hops(m, Pl, ay, by, bx, true, { nums: true }); await S('gen.xf.together.trainP'); } else gmQ('gen.xf.q.train', liveAt(2));   /* الحلّ المشترك: القفزات معدودةً على الطريق */
    const L = item.tr.map(([u, v]) => xfTrText(u, v)), key = (u, v) => u + ',' + v, kk = await choosePick(shuffle(item.tr.map(([u, v], j) => [key(u, v), L[j]])), key(item.dx, item.dy), { bad: key(item.tr[1][0], item.tr[1][1]) }); gmOff(); live = false;
    if (kk !== key(item.dx, item.dy)) return { ans: 'p|' + kk, ctx }; item.step = 3; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'h' || w === 'v') return { ok: false, err: w === 'h' ? 'trainStopH' : 'trainStopV' };
    if (w === 'w') { const q = v.split(',').map(Number), W = item.wagon; return { ok: false, err: q[0] === W[0] && q[1] === W[1] ? 'wagonStay' : q[0] === W[0] + item.dy && q[1] === W[1] + item.dx ? 'trSwap' : 'trOff' }; }
    const [u, z] = v.split(',').map(Number); return { ok: false, err: (item.tr.find(([a, b]) => a === u && b === z) || [])[2] || 'trOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 40, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: XF.ok, direction: 'rtl', stroke: '#fff', 'stroke-width': 4, 'paint-order': 'stroke', 'pointer-events': 'none', 'data-trainok': 1 }, c.svg); t.textContent = xfTrText(item.dx, item.dy); } },   /* الانسحاب مكتوباً فوق الطريق */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), Pl = c.Pl, B = Pl.P(...item.b);
      if (w === 'h') geoLine(m, B[0], B[1], B[0], Pl.P(0, item.a[1])[1], { color: THINK_INK, w: 2.4, dash: '6 4' });   /* عمود المحطة نازلاً إلى صفّ القطار */
      else if (w === 'v') geoLine(m, Pl.x0, B[1], Pl.x0 + Pl.N * Pl.c, B[1], { color: THINK_INK, w: 2.4, dash: '6 4' });   /* صفّ المحطة */
      else if (w === 'w') xfHalf(c.svg, Pl, { k: 'tr', dx: item.dx, dy: item.dy }, item.wagon, false);   /* الجزء الأفقي من الطريق من العربة */
      else { c5Hops(m, Pl, item.a[0], item.b[0], item.a[1], false, { nums: true }); } }   /* القفزات الأفقية معدودة */
    await S(w === 'h' ? 'gen.xf.hint.trainH' : w === 'v' ? 'gen.xf.hint.trainV' : w === 'w' ? 'gen.xf.hint.wagon' : 'gen.xf.hint.trainP'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 3; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-cur]').forEach(e => e.remove()); const Pl = c.Pl; c.trail.innerHTML = ''; c5Hops(c.trail, Pl, item.a[0], item.b[0], item.a[1], false, { col: XF.ok }); c5Hops(c.trail, Pl, item.a[1], item.b[1], item.b[0], true, { col: XF.ok });
      if (item.wagon && s0 === 2) { const W = item.wagon; c5Hops(c.trail, Pl, W[0], W[0] + item.dx, W[1], false, { col: XF.img }); c5Hops(c.trail, Pl, W[1], W[1] + item.dy, W[0] + item.dx, true, { col: XF.img }); item.wagonRv = 1; }   /* وطريق العربة بلونها: الانسحاب نفسه (المراجع A، 15 (ج)) */
      c.tok.remove(); c.tok = xmTrain(c.svg, Pl, ...item.b); c.tok.setAttribute('data-trainrv', 1); if (item.wagon && c.wag) { c.wag.remove(); c.wag = xmTrain(c.svg, Pl, ...item.wantW, { wagon: true }); } }
    await S('gen.xf.reveal.train', { noGap: true }); await S(xfTrLine(item.dx, item.dy), { append: true }); if (item.wagonRv) await S('gen.xf.reveal.wagon'); },
  praise: () => 'praisePlace', twin(item) { return item.twin || null; },
};

/* ---------- د3 «عجلة الدوران»: pts الشكل، c المركز، q الأرباع، cw، pins دبّوسان آخران ---------- */
const XM_ICO = cw => { const c = 12, r = 7.5, A = a => [c + r * Math.cos(a * Math.PI / 180), c + r * Math.sin(a * Math.PI / 180)], [x0, y0] = A(200), [x1, y1] = A(65), t = [-Math.sin(65 * Math.PI / 180), Math.cos(65 * Math.PI / 180)], n = [Math.cos(65 * Math.PI / 180), Math.sin(65 * Math.PI / 180)], f = v => v.toFixed(1);
  const tip = [x1 + 4.2 * t[0], y1 + 4.2 * t[1]], b1 = [x1 + 3.6 * n[0] - .8 * t[0], y1 + 3.6 * n[1] - .8 * t[1]], b2 = [x1 - 3.6 * n[0] - .8 * t[0], y1 - 3.6 * n[1] - .8 * t[1]];   /* قوسٌ مع العقارب من أعلى اليسار إلى أسفل اليمين، ورأسه على مماسّ نهايته؛ والعكس مرآةُ المجموعة كلّها (المراجع A لدفعة U6/U7، 3) */
  return `<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true" style="vertical-align:middle" data-rotico="${cw ? 'cw' : 'ccw'}"><g${cw ? '' : ' transform="translate(24 0) scale(-1 1)"'}><path d="M${f(x0)} ${f(y0)}A${r} ${r} 0 1 1 ${f(x1)} ${f(y1)}" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/><path d="M${f(tip[0])} ${f(tip[1])}L${f(b1[0])} ${f(b1[1])}L${f(b2[0])} ${f(b2[1])}Z" fill="currentColor"/></g></svg>`; };
const xmRotOf = (c, n, p) => xfApply({ k: 'rot', c, q: ((n % 4) + 4) % 4 }, p);   /* n أرباعٌ عكس عقارب الساعة (سالبها معها) */
function xmRotCirc(m, Pl, item) { const p = item.pts.find(q => q[0] !== item.c[0] || q[1] !== item.c[1]), C = Pl.P(...item.c), A = Pl.P(...p), B = Pl.P(...xfApply(item.xf, p)); gmArcIn(m, C, Math.hypot(A[0] - C[0], A[1] - C[1]), { col: THINK_INK, w: 2, dash: '5 4' }); for (const Q of [A, B]) el('circle', { cx: Q[0], cy: Q[1], r: 9, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4 }, m); }
const xmRotMark = (svg, Pl, xf) => { const g = xfMark(svg, Pl, xf); g.querySelectorAll('[data-ctr]').forEach(t => t.remove()); return g; };   /* الدبّوس علامة المركز: بلا «م» فوق اسم رأس */
const XM_NM = ['1cw', '1ccw', '2'], xmNmLab = k => k === '2' ? labelText('xf.rot.2') : labelText('xf.rot.1') + ' ' + labelText(k === '1cw' ? 'xf.cw' : 'xf.ccw');
ITEM.rotWheelGame = {
  make(spec) { const xf = { k: 'rot', c: spec.c, q: spec.q, cw: !!spec.cw }, img = spec.pts.map(p => xfApply(xf, p)), tgt = ((spec.cw ? -spec.q : spec.q) % 4 + 4) % 4, pins = [spec.c, ...spec.pins].sort((u, v) => u[0] - v[0] || u[1] - v[1]);
    /*T*/if (TESTHOOK && (img.some(([x, y]) => x < 0 || y < 0 || x > 10 || y > 8) || spec.q === 3 || spec.pins.some(d => [1, 2, 3].some(n => xfSame(spec.pts.map(p => xmRotOf(d, n, p)), img))) || pins.some((d, i) => pins.some((e, j) => i < j && Math.hypot(d[0] - e[0], d[1] - e[1]) < 3.3)) || spec.pins.some(d => spec.pts.some(p => p[0] === d[0] && p[1] === d[1])))) testBug('rotWheelGame: الصورة خارج الشبكة، أو دبّوسٌ آخر يدير إليها، أو دبّوسان متقاربان (أقلّ من 56 بكسلاً)، أو دبّوسٌ على رأس');/*/T*/
    return { ...spec, xf, img, tgt, pins, chLab: XM_NM.map(xmNmLab), chCls: '', ci: pins.findIndex(d => d[0] === spec.c[0] && d[1] === spec.c[1]), name: spec.q === 2 ? '2' : spec.cw ? '1cw' : '1ccw', step: 0, tag: 'rot-' + spec.q + (spec.q === 2 ? '' : spec.cw ? 'cw' : 'ccw') + (spec.pts.some(p => p[0] === spec.c[0] && p[1] === spec.c[1]) ? '-vx' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const Pl = coPlane(svg, { pad: 34 }), ctx = { svg, Pl }, fixed = i => item.pts[i][0] === item.c[0] && item.pts[i][1] === item.c[1]; xfPoly(svg, Pl, item.img, { col: XF.img, fill: 'none', dash: '7 5', img: true, label: i => fixed(i) ? '' : xfName(i, true) }); xfPoly(svg, Pl, item.pts); const pinL = el('g', {}, svg);   /* الرأس الثابت (المركز رأسٌ) باسمه في الأصل وحده؛ والدبابيس فوق المضلّعين (المراجع B لدفعة U6/U7، 1) */
    const pinAt = (parent, d, on) => { const [px, py] = Pl.P(...d), g = el('g', { 'pointer-events': on ? null : 'none' }, parent); el('circle', { cx: px, cy: py, r: on ? 12 : 6, fill: on ? '#fff' : XF.ctr, stroke: XF.ctr, 'stroke-width': 3 }, g); return g; };
    if (item.step === 0) { const T = item.pins.map((d, j) => ({ g: pinAt(pinL, d, true), k: String(j), label: `${labelText('coRight')} ${d[0]}، ${labelText('coUp')} ${d[1]}` }));
      if (item.lastPin != null) { const [px, py] = Pl.P(...item.pins[item.lastPin]); el('circle', { cx: px, cy: py, r: 18, fill: 'none', stroke: SO.bad, 'stroke-width': 2.4, 'stroke-dasharray': '5 4', 'pointer-events': 'none', 'data-lastpin': 1 }, pinL); }   /* الدبّوس الذي جرّبه باقٍ معلَّماً: «هذا الدبّوس» */
      if (TG(0)) { const m = helpG(svg), A = Pl.P(...item.pts.find(p => p[0] !== item.c[0] || p[1] !== item.c[1])); item.pins.forEach(d => { const D = Pl.P(...d); gmArcIn(m, D, Math.hypot(A[0] - D[0], A[1] - D[1]), { col: THINK_INK, w: 1.8, dash: '5 4' }); }); await S('gen.xf.together.pin'); }   /* الحلّ المشترك: من كل دبّوسٍ دائرةٌ تمرّ بالرأس: أيّها تمرّ بصورته؟ */
      else gmQ('gen.xf.q.pin', liveAt(0));   /* q هنا أرباع الدوران لا جملة */
      const k = await tapOne(T, { ok: String(item.ci), pad: 72, kind: 'pin' }); live = false; T.forEach(t => t.g.remove()); if (+k !== item.ci) { item.lastPin = +k; return { ans: 'pin|' + k, ctx }; }
      item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 250); return ITEM.rotWheelGame.ask(item, mode, 0); }
    pinAt(pinL, item.c, false).setAttribute('data-pin', 1);   /* الدبابيس تحت الأسماء */
    if (item.step === 1) { const cp = el('polygon', { fill: 'rgba(61,124,192,.18)', stroke: XF.org, 'stroke-width': 2.4, 'stroke-dasharray': '3 3', 'pointer-events': 'none', 'data-copy': 1 }, svg), want = item.cw ? -item.q : item.q;
      const redraw = n => { cp.setAttribute('points', polyStr(item.pts.map(p => Pl.P(...xmRotOf(item.c, n, p))))); item.nNow = n; };
      let n0 = item.nNow ?? 0; if (TG(1)) { n0 = want - Math.sign(want); xmRotCirc(helpG(svg), Pl, item); await S('gen.xf.together.turn'); } else gmQ('gen.xf.q.turn', liveAt(1));   /* الحلّ المشترك: النسخة على ربعٍ من الصورة */
      const n = await gmStep(item, n0, -3, 3, want, ['xf.cw', 'xf.ccw'], redraw, { icons: [XM_ICO(true), XM_ICO(false)], iconOnly: true });   /* السهمان وحدهما: الكلمات في خطوة التسمية (المراجع A، 14) */ gmOff(); live = false; const e = ((n % 4) + 4) % 4;
      if (e !== item.tgt) return { ans: 'turn|' + n, ctx }; item.step = 2; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.rotWheelGame.ask(item, mode, 0); }
    xfPoly(svg, Pl, item.img, { col: XF.img, fill: XF.imgF, img: true, names: false });
    if (TG(2)) { xfHalf(svg, Pl, item.xf, item.pts.find(p => p[0] !== item.c[0] || p[1] !== item.c[1]), false); await S('gen.xf.together.rotName'); }   /* القوس للحلّ المشترك وحده */ else gmQ('gen.xf.q.rotName', liveAt(2));   /* الحلّ المشترك: قوس الدوران من رأسٍ بسهمه */
    const k = await choosePick(XM_NM.map(x => [x, xmNmLab(x)]), item.name, { bad: item.q === 2 ? '1cw' : item.cw ? '1ccw' : '1cw' }); gmOff(); live = false;
    if (k !== item.name) return { ans: 'name|' + k, ctx }; item.step = 3; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'pin') return { ok: false, err: 'rotPin' };
    if (w === 'turn') { const e = ((+v % 4) + 4) % 4; return { ok: false, err: !e ? 'rotNone' : (4 - e) % 4 === item.tgt ? 'rotDir' : 'rotAmount' }; }
    return { ok: false, err: (v === '2') !== (item.name === '2') ? 'rotNameAmt' : 'rotDir' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) xmRotMark(c.svg, c.Pl, item.xf).setAttribute('data-rotok', 1); },   /* الدوران مكتوباً بقوسه عند المركز */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), Pl = c.Pl, p = item.pts.find(q => q[0] !== item.c[0] || q[1] !== item.c[1]);
      if (w === 'pin') { const D = Pl.P(...item.pins[+v]), A = Pl.P(...p); gmArcIn(m, D, Math.hypot(A[0] - D[0], A[1] - D[1]), { col: THINK_INK, w: 2, dash: '5 4' }); el('circle', { cx: A[0], cy: A[1], r: 8, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4 }, m); }   /* فرجارٌ من دبّوسه يمرّ بالرأس: أيمرّ بصورته؟ */
      else if (w === 'turn') xmRotCirc(m, Pl, item);   /* دائرةٌ من الدبّوس تمرّ بالرأس وبصورته: أين الصورة عليها؟ */
      else { const C = Pl.P(...item.c), A = Pl.P(...p), B = Pl.P(...xfApply(item.xf, p)); geoLine(m, C[0], C[1], A[0], A[1], { color: THINK_INK, w: 2.6 }); geoLine(m, C[0], C[1], B[0], B[1], { color: THINK_INK, w: 2.6 }); } }   /* ركن الورقة عند الدبّوس بين رأسٍ وصورته: كم زاويته؟ */
    await S(w === 'pin' ? 'gen.xf.hint.pin' : w === 'turn' ? 'gen.xf.hint.turn' : 'gen.xf.hint.rotName'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; item.step = 3; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-copy]').forEach(e => e.remove()); xmRotMark(c.svg, c.Pl, item.xf).setAttribute('data-rotrv', 1); xfPoly(c.svg, c.Pl, item.img, { col: XF.ok, fill: 'none', dash: '7 5', img: true, names: false }); }
    await S('gen.xf.reveal.rotWheel', { noGap: true }); await S('gen.xf.rn.' + item.name, { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د4 «عجلة الحظ»: k شكلٌ من RS، ask count (العدد) | angle (والزاوية) ---------- */
const XM_STEP = 30, XM_C = [180, 132], XM_S = 70;
function xmLuckNums(D) { const n = D.order, L = [[n, 'ok'], [D.axes, 'rsAxes'], [n + 1, 'rsFull'], [n * 2, 'rsCount'], [n - 1, 'rsCount']]; return L.filter(([v], i, X) => v >= 0 && X.findIndex(y => y[0] === v) === i).slice(0, 3); }
function xmAngNums(D) { const A = 360 / D.order, L = [[A, 'ok'], [A / 2, 'rsAngle'], [A * 2, 'rsAngle'], [360, 'rsFull']]; return L.filter(([v], i, X) => Number.isInteger(v) && v <= 360 && X.findIndex(y => y[0] === v) === i).slice(0, 3); }
ITEM.luckWheelGame = {
  make(spec) { const D = RS[spec.k], per = 360 / D.order;
    /*T*/if (TESTHOOK && (!D || per % XM_STEP || D.order < 2)) testBug('luckWheelGame: شكلٌ لا ينطبق على ضغطات الثلاثين');/*/T*/
    return { ...spec, n: D.order, per, step: 0, steps: spec.ask === 'angle' ? ['spin', 'count', 'angle'] : ['spin', 'count'], nums: xmLuckNums(D), angs: xmAngNums(D), tag: 'luck-' + spec.k }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const ctx = { svg }, st = item.steps[item.step], [cx, cy] = XM_C; el('rect', { x: 40, y: 26, width: 280, height: 214, rx: 14, fill: '#fffdf6', stroke: CO.grid, 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    rsDraw(svg, item.k, cx, cy, XM_S, { fill: 'none', col: XF.ghost, mark: false }); const top = rsDraw(svg, item.k, cx, cy, XM_S, { fill: 'rgba(61,124,192,.22)' }); ctx.top = top; if (RS[item.k].fan) el('circle', { cx: XM_S * .26, cy: -XM_S * .78, r: 3.5, fill: '#f2c14e' }, top.inner);   /* علامة المروحة الصفراء على ريشتها الأولى */   /* الورقة الشفّافة الثابتة، والشكل فوقها يدور */
    const cnt = item.cnt || (item.cnt = []), ticks = el('g', { 'pointer-events': 'none', 'data-ticks': 1 }, svg), tick = a => { const P = angP([cx, cy], 90 - a, XM_S + 22); el('circle', { cx: P[0], cy: P[1], r: 6, fill: XF.ok, stroke: '#fff', 'stroke-width': 2 }, ticks); }; cnt.forEach(tick);   /* علامةٌ عند كل انطباقٍ ضغطه */
    const setA = a => { item.aNow = a; top.inner.setAttribute('transform', `rotate(${a})`); }; setA(item.resetTo ?? item.aNow ?? 0); item.resetTo = undefined;
    if (st === 'spin') { const isM = a => a > 0 && a % item.per === 0;
      if (TG(0)) { const nx = cnt.length ? Math.max(...cnt) + item.per : item.per; setA(nx - XM_STEP); const P = angP([cx, cy], 90 - nx, XM_S + 22); el('circle', { cx: P[0], cy: P[1], r: 8, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '4 3' }, helpG(svg)); await S('gen.xf.together.spin'); } else gmQ(tries === 0 && item.q || 'gen.xf.q.spin', liveAt(0));   /* الحلّ المشترك: الشكل على ضغطةٍ من الانطباق التالي */
      const box = document.createElement('div'); box.className = 'choices icons'; $('#stage').appendChild(box); const mk = (k, html) => { const b = document.createElement('button'); b.className = 'pick'; b.dataset.k = k; b.innerHTML = html; box.appendChild(b); return b; };
      const bT = mk('turn', `<span style="display:inline-flex;align-items:center;gap:6px">${XM_ICO(true)}<span>${esc(G(labelText('xfTurn')))}</span></span>`), bM = mk('match', `<span>${esc(labelText('xfMatch'))}</span>`); fitDense();
      /*T*/window.__luckA = () => item.aNow;/*/T*/
      const T0 = { t: 0, m: 0 }; const res = await gate(new Promise(done => { const turn = () => { const a = item.aNow, t = performance.now(); if (a >= 360) return; if (isM(a) && !cnt.includes(a)) { if (t - T0.t < 400) return; return done('miss|' + a); } T0.t = t;   /* لمستان سريعتان: الثانية بعد بلوغ الانطباق لا تُعدّ تجاوزاً (المراجع B، 6) */ setA(a + XM_STEP); SFX.tick(); bT.disabled = item.aNow >= 360; };
        const match = () => { const a = item.aNow, t = performance.now(); if (!isM(a) || cnt.includes(a)) { if (t - T0.m < 400) return; return done('false|' + a); } T0.m = t; cnt.push(a); tick(a); SFX.good(); top.inner.setAttribute('opacity', .45); psleep(FAST ? 10 : 220).then(() => top.inner.setAttribute('opacity', 1)); if (a >= 360) done('ok'); };
        bT.onclick = turn; bM.onclick = match; bT.disabled = item.aNow >= 360;
        AUTO({ kind: 'luck', ok: () => { (async () => { while (item.aNow < 360 || !cnt.includes(360)) { if (isM(item.aNow) && !cnt.includes(item.aNow)) match(); else turn(); await sleep(5); } })(); }, wrong: () => { if (isM(item.aNow)) turn(); else match(); } }); }));
      box.remove(); live = false; hush(); const [w, v] = res.split('|');
      if (w !== 'ok') { if (w === 'false') item.resetTo = cnt.length ? Math.max(...cnt) : 0; return { ans: res, ctx: { ...ctx, at: +v } }; }   /* الشكل حيث ضغط حتى المحاولة التالية (المراجع B، 7) */
      item.step = 1; tapAnswered(); await sleep(FAST ? 10 : 300); return ITEM.luckWheelGame.ask(item, mode, 0); }
    const L = st === 'count' ? item.nums : item.angs, want = st === 'count' ? item.n : item.per;
    if (TG(item.step)) { if (st === 'count') { const hm = helpG(svg); ticks.querySelectorAll('circle').forEach((e, j) => { const t = el('text', { x: +e.getAttribute('cx'), y: +e.getAttribute('cy') + 5, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 800, fill: '#fff', 'pointer-events': 'none' }, hm); if (j < cnt.length - 1) t.textContent = MS(String(j + 1)); }); await S('gen.xf.together.lcount'); }   /* الحلّ المشترك: العلامات معدودةً إلا الأخيرة */
      else { const m = helpG(svg), P0 = angP([cx, cy], 90, XM_S + 22), P1 = angP([cx, cy], 90 - item.per, XM_S + 22); geoLine(m, cx, cy, P0[0], P0[1], { color: THINK_INK, w: 2.4 }); geoLine(m, cx, cy, P1[0], P1[1], { color: THINK_INK, w: 2.4 }); await S('gen.xf.together.langle'); } }   /* بين أول علامتين: الزاوية للطفل */
    else gmQ(st === 'count' ? 'gen.xf.q.sym.count' : 'gen.xf.q.sym.angle', liveAt(item.step));
    const np = numberPick(shuffle(L.map(([v]) => v)), want, st === 'angle' ? { west: true, word: degw } : { west: true }), v = +(await np.p); gmOff(); live = false;
    if (v !== want) return { ans: st + '|' + v, ctx }; item.step++; if (item.step < item.steps.length) { tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 250); return ITEM.luckWheelGame.ask(item, mode, 0); } return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'miss') return { ok: false, err: 'rsMissed' }; if (w === 'false') return { ok: false, err: +v % 360 === 0 && !item.cnt.length ? 'rsStart' : 'rsFalse' };
    return { ok: false, err: ((w === 'count' ? item.nums : item.angs).find(([x]) => x === +v) || [])[1] || (w === 'count' ? 'rsCount' : 'rsAngle') }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected && c.top) { const m = helpG(c.svg), [cx, cy] = XM_C;
      if (w === 'miss' || w === 'false') { const a = w === 'miss' ? +v : (item.cnt.length ? Math.max(...item.cnt) : 0) + item.per; rsDraw(m, item.k, cx, cy, XM_S, { fill: 'none', col: THINK_INK, mark: false }).inner.setAttribute('transform', `rotate(${a})`); const P = angP([cx, cy], 90 - a, XM_S + 22); el('circle', { cx: P[0], cy: P[1], r: 8, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '4 3' }, m); }   /* الشبح عند موضع الانطباق التالي، بعلامته */
      else if (w === 'angle') { const P0 = angP([cx, cy], 90, XM_S + 22); geoLine(m, cx, cy, P0[0], P0[1], { color: THINK_INK, w: 2.2, dash: '5 4' }); }
      else { const t = c.svg.querySelector('[data-ticks]'); if (t) t.querySelectorAll('circle').forEach(e => el('circle', { cx: +e.getAttribute('cx'), cy: +e.getAttribute('cy'), r: 11, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4 }, m)); } }   /* العلامات محاطةً: كم مرّةً انطبق قبل أن يرجع؟ */
    await S(w === 'miss' || w === 'false' ? 'gen.xf.hint.spin' : w === 'count' ? 'gen.xf.hint.sym' : 'gen.xf.hint.angle'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const t = c.svg.querySelector('[data-ticks]'); if (t) { t.innerHTML = ''; for (let a = item.per; a <= 360; a += item.per) { const P = angP(XM_C, 90 - a, XM_S + 22); el('circle', { cx: P[0], cy: P[1], r: 6, fill: XF.ok, stroke: '#fff', 'stroke-width': 2 }, t); } } c.svg.setAttribute('data-luckrv', 1); }
    const s0 = item.steps[Math.min(item.step, item.steps.length - 1)]; item.step = item.steps.length; await S(s0 === 'angle' ? 'gen.xf.reveal.langle.' + item.per : 'gen.xf.reveal.lcount.' + item.n); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د5 «قاضي التطابق»: pts الأزرق، mv tr | ref | rot (بـ xf) أو scale (بـ s وat) ---------- */
const XM_MV = ['tr', 'ref', 'rot'];
function xmMoveXf(a, b, k) { const [p, q] = [a[0], b[0]];   /* الحركة المختارة التي تنقل الرأس الأول إلى نظيره */
  if (k === 'tr') return { k: 'tr', dx: q[0] - p[0], dy: q[1] - p[1] };
  if (k === 'ref') return p[1] === q[1] ? { k: 'ref', axis: 'v', at: (p[0] + q[0]) / 2 } : p[0] === q[0] ? { k: 'ref', axis: 'h', at: (p[1] + q[1]) / 2 } : { k: 'ref', axis: 'v', at: (p[0] + q[0]) / 2 };
  return { k: 'rot', c: [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2], q: 2 }; }
const XM_WHY = [['size', 'xfW.size'], ['ang', 'xfW.ang'], ['place', 'xfW.place']];
ITEM.congCourtGame = {
  make(spec) { const [a, b] = cgTris(spec), cong = spec.mv !== 'scale';
    /*T*/if (TESTHOOK && (b.some(([x, y]) => x < 0 || y < 0 || x > 10 || y > 8) || cong && XM_MV.filter(k => xfSame(a.map(p => xfApply(xmMoveXf(a, b, k), p)), b)).length !== 1)) testBug('congCourtGame: الصورة خارج الشبكة، أو حركتان تطبقان');/*/T*/
    return { ...spec, A: a, B: b, cong, chLab: cong ? XM_MV.map(x => labelText('xf.n.' + x)) : XM_WHY.map(([, l]) => labelText(l)), step: 0, steps: ['yn', cong ? 'move' : 'why'], tag: 'cg-' + spec.mv }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const Pl = coPlane(svg, { pad: 34 }), ctx = { svg, Pl }, st = item.steps[item.step]; xfPoly(svg, Pl, item.A, { names: false }); xfPoly(svg, Pl, item.B, { col: XF.img, fill: XF.imgF, names: false, img: true });
    const copy = () => { const g = el('polygon', { points: polyStr(item.A.map(p => Pl.P(...p))), fill: 'rgba(61,124,192,.16)', stroke: XF.org, 'stroke-width': 2.4, 'stroke-dasharray': '3 3', 'pointer-events': 'none', 'data-paper': 1 }, svg); return g; };
    if (st === 'yn') { if (TG(0)) { const cp = copy(); helpG(svg).appendChild(cp); xfTween(cp, Pl, item.A, item); await sleep(FAST ? 30 : 1800); await S('gen.xf.together.cong'); } else gmQ(tries === 0 && item.q || 'gen.xf.q.cong', liveAt(0));   /* الحلّ المشترك: الورقة الشفّافة تُنقل بحركتها */
      const k = await choosePick([['cy', labelText('xfC.yes')], ['cn', labelText('xfC.no')]], item.cong ? 'cy' : 'cn'); gmOff(); live = false; if ((k === 'cy') !== item.cong) return { ans: 'yn|' + k, ctx };   /* بلا أيقونتي ✓ و✗ على الحكم */
      item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 250); return ITEM.congCourtGame.ask(item, mode, 0); }
    if (st === 'move') { const ok = XM_MV.find(k => xfSame(item.A.map(p => xfApply(xmMoveXf(item.A, item.B, k), p)), item.B));
      if (TG(1)) { const m = helpG(svg); item.A.forEach((p, j) => { const P = Pl.P(...p), Q = Pl.P(...item.B[j]); geoLine(m, P[0], P[1], Q[0], Q[1], { color: THINK_INK, w: 2, dash: '5 4' }); }); await S('gen.xf.together.paper'); } else gmQ('gen.xf.q.paper', liveAt(1));   /* الحلّ المشترك: كل رأسٍ موصولٌ بنظيره */
      const k = await choosePick(XM_MV.map(x => [x, labelText('xf.n.' + x)]), ok); gmOff(); live = false; const cp = copy(); xfTween(cp, Pl, item.A, { xf: xmMoveXf(item.A, item.B, k) }); await sleep(FAST ? 40 : 1900);   /* الورقة تتحرّك بالحركة المختارة: تنطبق أو لا */
      if (!xfSame(item.A.map(p => xfApply(xmMoveXf(item.A, item.B, k), p)), item.B)) return { ans: 'mv|' + k, ctx }; cp.setAttribute('data-paperok', 1); item.step = 2; return { ans: 'ok', ctx }; }
    const cp = copy(); xfTween(cp, Pl, item.A, item); await sleep(FAST ? 40 : 1900);   /* غير المتطابقين: الورقة إلى الكبير بحجمها فلا تغطّيه */
    if (TG(1)) { const m = helpG(svg); [item.A, item.B].forEach(T => { const P = Pl.P(...T[0]), Q = Pl.P(...T[1]); htLab(m, [(P[0] + Q[0]) / 2, (P[1] + Q[1]) / 2 + 17], MS(String(Math.hypot(T[1][0] - T[0][0], T[1][1] - T[0][1]))), THINK_INK, 14); }); await S('gen.xf.together.why'); } else gmQ('gen.xf.q.congWhy', liveAt(1));   /* الحلّ المشترك: طولا ضلعين متناظرين */
    const k = await choosePick(XM_WHY.map(([x, l]) => [x, labelText(l)]), 'size', { bad: 'ang' }); gmOff(); live = false; if (k !== 'size') return { ans: 'why|' + k, ctx }; item.step = 2; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'yn') return { ok: false, err: item.cong ? (item.mv === 'ref' ? 'congFlip' : 'congMoved') : 'congSize' };
    if (w === 'mv') return { ok: false, err: { tr: 'congNotTr', ref: 'congNotRef', rot: 'congNotRot' }[v] || 'congMove' }; return { ok: false, err: v === 'ang' ? 'congAngSame' : 'congPlace' }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), Pl = c.Pl;
      if (w === 'yn') [item.A, item.B].forEach(T => { const P = Pl.P(...T[0]), Q = Pl.P(...T[1]); geoLine(m, P[0], P[1] + 9, Q[0], Q[1] + 9, { color: THINK_INK, w: 2.4 }); });   /* ضلعان متناظران مُبرَزان يُقارَنان، والانطباق للحلّ المشترك (المراجع A، 7 (ب)) */
      else if (w === 'mv') item.A.forEach((p, j) => { const P = Pl.P(...p), Q = Pl.P(...item.B[j]); geoLine(m, P[0], P[1], Q[0], Q[1], { color: THINK_INK, w: 2, dash: '5 4' }); });   /* كل رأسٍ بنظيره: أمتوازيةٌ؟ أعموديةٌ على خطّ؟ */
      else [item.A, item.B].forEach(T => { const P = Pl.P(...T[0]), Q = Pl.P(...T[1]); geoLine(m, P[0], P[1] + 9, Q[0], Q[1] + 9, { color: THINK_INK, w: 2.4 }); }); }   /* ضلعان متناظران تحت المثلثين: أيتساويان؟ */
    await S(w === 'yn' ? 'gen.xf.hint.cong' : w === 'mv' ? 'gen.xf.hint.paper' : 'gen.xf.hint.congWhy'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.steps[Math.min(item.step, 1)]; item.step = 2; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-paper]').forEach(e => e.remove()); const g = el('polygon', { points: polyStr(item.A.map(p => c.Pl.P(...p))), fill: 'none', stroke: XF.ok, 'stroke-width': 2.6, 'stroke-dasharray': '6 4', 'pointer-events': 'none', 'data-cgrv': 1 }, c.svg); xfTween(g, c.Pl, item.A, item); }
    await S(item.cong ? 'gen.xf.reveal.cong.' + item.mv : 'gen.xf.reveal.scale'); void s0; },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
