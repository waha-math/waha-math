/* =====================================================================
   S3-U8 «المجسّمات»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «صائد الأحرف» (edgeHunterGame): يلمس الأحرف (أو الرؤوس) الظاهرة واحداً واحداً وتعدّ اللعبة، ثم: كم حرفاً (أو رأساً) لا نراه خلف المجسّم؟ فيظهر المخفيّ متقطّعاً
   د2 «علبة مجهولة» (mysteryBoxGame): يقيس كل وجهٍ من الأوجه الثلاثة المعروضة بالمسطرة، ثم يحكم: مكعبٌ أم منشورٌ مستطيل؟
   د3 «المفتاح المطوي» (foldKeyGame): يختار شبكة المجسّم المطلوب فتُطوى أمامه مجسّماً يُقارَن بالمطلوب، ثم يلمس الوجه المقابل للمعلَّم (أو يعدّ أوجه الهرم)
   د4 «مغلّف المجسّمات» (wrapperGame): يلمس أوجه الشبكة فيُكتب لكلٍّ مساحتها، ثم يختار الورقة فتغلّف الشبكة أو تقصر أو تزيد
   ===================================================================== */
const SH_C = [180, 128];
function shBox(svg, dims, o = {}) { const [w, h, d] = dims, k = .8, an = 38 * Math.PI / 180, s = Math.min(o.W || 280 / (w + d * k * Math.cos(an)), (o.H || 190) / (h + d * k * Math.sin(an))); return soBox(svg, w, h, d, { s, cx: SH_C[0], cy: o.cy || SH_C[1], k, hidden: o.hidden }); }
const SH_VERTS = ['flb', 'frb', 'frt', 'flt', 'blb', 'brb', 'brt', 'blt'];
/* موضع رقم الحرف: بجانب منتصفه في الجهة الأبعد عن الأحرف الأخرى، فلا يقطعه خطّ (المراجع B لدفعة U8/U9، strokeov) */
const shEdgeLab = (G, e, o = 14) => { const L = Math.hypot(e.B[0] - e.A[0], e.B[1] - e.A[1]) || 1, n = [-(e.B[1] - e.A[1]) / L, (e.B[0] - e.A[0]) / L], S = G.E.map(f => [f.A, f.B]);
  const score = P => Math.min(...[[0, 0], [0, -8], [0, 8], [-5, 0], [5, 0]].flatMap(([dx, dy]) => S.map(sg => shSegD(P[0] + dx, P[1] + dy, sg))));   /* بعد الرقم عن أقرب خطّ (بحجم الرقم) */
  let best = null; for (const t of [.5, .35, .65, .25, .75]) for (const k of [1, -1]) for (const d of [o, o + 8]) { const P = [e.A[0] + (e.B[0] - e.A[0]) * t + k * d * n[0], e.A[1] + (e.B[1] - e.A[1]) * t + k * d * n[1]], v = score(P); if (!best || v > best[1] + .5) best = [P, v]; }
  return [best[0][0], best[0][1] + 5]; };
/* أهدافٌ متقاربة صغيرة (أحرفٌ ورؤوس، وأوجهُ شبكةٍ ضيّقة): لوحٌ شفّاف فوقها يختار أقربها إلى اللمسة، ولكلٍّ عنصرٌ يُبلغ بالمفتاح (D246: المنطقة الفعلية لا العنصر) */
const shSegD = (x, y, [A, B]) => { const dx = B[0] - A[0], dy = B[1] - A[1], L = dx * dx + dy * dy, t = L ? Math.max(0, Math.min(1, ((x - A[0]) * dx + (y - A[1]) * dy) / L)) : 0; return Math.hypot(x - A[0] - t * dx, y - A[1] - t * dy); };
const shRectD = (x, y, [rx, ry, rw, rh]) => Math.hypot(Math.max(rx - x, 0, x - rx - rw), Math.max(ry - y, 0, y - ry - rh));
function shNear(svg, C, fn, o = {}) { const D = (c, x, y) => c.pt ? Math.hypot(x - c.pt[0], y - c.pt[1]) : c.seg ? shSegD(x, y, c.seg) : shRectD(x, y, c.rect);
  const dup = C.filter(c => plain(c.label) === plain(C[0].label)).length > 1;   /* أسماءٌ مميّزة بالرقم حين تتشابه («حرفٌ ٣») (المراجع B لدفعة U8/U9، 3) */
  C.forEach((c, i) => { c.g.classList.add('fz'); c.g.setAttribute('role', 'button'); c.g.setAttribute('tabindex', 0); c.g.setAttribute('aria-label', plain(c.label) + (dup ? ' ' + MS(String(i + 1)) : '')); c.g.style.pointerEvents = 'none'; c.g.onkeydown = e => { if (isActKey(e)) { e.preventDefault(); fn(c.k); } }; });
  const R = o.box || [20, 14, 320, 234], ov = el('rect', { x: R[0], y: R[1], width: R[2], height: R[3], fill: 'transparent', 'data-near': 1 }, svg); ov.style.cursor = 'pointer';
  ov.onclick = e => { const p = svgPoint(svg, e); let best = null, bd = Infinity; for (const c of C) { if (o.skip && o.skip(c.k)) continue; const d = D(c, p.x, p.y); if (d < bd) { bd = d; best = c; } } if (best && bd <= (o.max || 30)) fn(best.k); };   /* o.skip: في «علِّم الكل» تعلّم اللمسة أقرب ما لم يُعلَّم بعد، فما عُلّم لا يحجب جاره (D289) */
  /*T*/window.__NR = { ov, C, o, D };/*/T*/
  return { off() { ov.onclick = null; ov.remove(); C.forEach(c => { c.g.onkeydown = null; c.g.removeAttribute('role'); c.g.removeAttribute('tabindex'); }); } }; }
ITEM.edgeHunterGame = {
  make(spec) { const ed = spec.what !== 'verts', total = ed ? 12 : 8, vis = ed ? 9 : 7, hid = total - vis;   /* الخطوة الثانية عدد المخفيّ لا العدد كلّه: العدد كلّه تمرين الدرس وإتقانه واختباره (المراجع A لدفعة U8/U9، 2) */
    const nums = ed ? (spec.rk === 2 ? [[hid, 'ok'], [4, 'soHidFace'], [6, 'soHidHalf']] : [[hid, 'ok'], [0, 'soNoHidden'], [1, 'soHidCorner']]) : [[hid, 'ok'], [0, 'soNoHidden'], [4, 'soHidFace']];   /* رتبة الجواب تتبدّل بين الجولات (المراجع A، 8) */
    return { ...spec, total, vis, hid, step: 0, nums, tag: 'hunt-' + (ed ? 'edges' : 'verts') + (spec.dims[0] === spec.dims[1] && spec.dims[1] === spec.dims[2] ? '-cube' : '-box') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const ed = item.what !== 'verts', ctx = { svg };
    if (item.step === 0) { const B = shBox(svg, item.dims, { hidden: false }), G = B.G; ctx.G = G; const on = new Set(item.on || []), marks = el('g', { 'pointer-events': 'none', 'data-huntmarks': 1 }, svg);
      const T = ed ? G.E.filter(e => !e.hid).map(e => { const g = el('g', { 'data-hunt': 'e' + e.i }, svg); el('line', { x1: e.A[0], y1: e.A[1], x2: e.B[0], y2: e.B[1], stroke: 'transparent', 'stroke-width': 26 }, g); return { g, k: 'e' + e.i, seg: [e.A, e.B], label: labelText('soEdge') }; })
        : SH_VERTS.filter(v => v !== 'blb').map(v => { const P = G.P[v], g = el('g', { 'data-hunt': v }, svg); el('circle', { cx: P[0], cy: P[1], r: 16, fill: 'transparent' }, g); return { g, k: v, label: labelText('soVert') }; });
      const cnt = el('text', { x: 40, y: 44, 'text-anchor': 'start', direction: 'ltr', 'font-size': 24, 'font-weight': 800, fill: SO.hl, 'pointer-events': 'none', 'data-huntcnt': 1 }, svg);
      const redraw = () => { marks.innerHTML = ''; for (const k of on) { if (ed) { const e = G.E[+k.slice(1)]; geoLine(marks, e.A[0], e.A[1], e.B[0], e.B[1], { color: SO.ok, w: 6 }); } else { const P = G.P[k]; el('circle', { cx: P[0], cy: P[1], r: 7, fill: SO.ok, stroke: '#fff', 'stroke-width': 2 }, marks); } } cnt.textContent = MS(String(on.size)); item.on = [...on]; /*T*/window.__huntOn = [...on];/*/T*/ };
      if (TG(0)) { const last = T.slice().reverse().find(t => !on.has(t.k)) || T[T.length - 1]; T.forEach(t => { if (t !== last) on.add(t.k); }); const m = helpG(svg);   /* ويبقى غير معلَّمٍ هدفٌ لم يلمسه الطفل (المراجع B، 6) */ if (ed) { const [A, B2] = last.seg; geoLine(m, A[0], A[1], B2[0], B2[1], { color: THINK_INK, w: 3, dash: '6 4' }); } else { const P = G.P[last.k]; el('circle', { cx: P[0], cy: P[1], r: 12, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '4 3' }, m); } await S(ed ? 'gen.so.together.huntE' : 'gen.so.together.huntV'); }   /* الحلّ المشترك: كلها معلَّمة إلا واحداً */
      else gmQ(tries === 0 && item.q || (ed ? 'gen.so.q.huntE' : 'gen.so.q.huntV'), liveAt(0));
      redraw();
      const NR = shNear(svg, T.map(t => ({ ...t, ...(ed ? {} : { pt: G.P[t.k] }) })), k => { if (on.has(k)) return; on.add(k); SFX.tick(); redraw(); }, { max: ed ? 26 : 38, box: [0, 0, 360, 262], skip: k => on.has(k) });   /* الرأس دائرةٌ قطرها 60 بكسلاً على 320×568، واللوح على المسرح كلّه (المراجع B، 1) */
      /*T*/window.__huntT = T.map(t => t.k);/*/T*/
      const fin = rulDone(() => NR.off(), () => on.size > 0);   /* «تمّ» قبل أيّ لمسةٍ لا يُحسب جواباً (المراجع B، 5) */
      AUTO({ kind: 'hunt', ok: () => { T.forEach(t => on.add(t.k)); redraw(); const d = rulDoneBtn(); if (d) d.click(); }, wrong: () => { T.filter(t => !on.has(t.k)).slice(0, -2).forEach(t => on.add(t.k)); redraw(); const d = rulDoneBtn(); if (d) d.click(); } });
      await fin; live = false; if (on.size < T.length) return { ans: 'tap|' + on.size, ctx };
      item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.edgeHunterGame.ask(item, mode, 0); }
    const B = shBox(svg, item.dims, { hidden: false }), G = B.G; ctx.G = G; const vl = el('g', { 'pointer-events': 'none', 'data-huntmarks': 1 }, svg);   /* المخفيّ لا يُرسم وهو المسؤول عنه */
    if (ed) G.E.filter(e => !e.hid).forEach(e => geoLine(vl, e.A[0], e.A[1], e.B[0], e.B[1], { color: SO.ok, w: 5 })); else SH_VERTS.filter(v => v !== 'blb').forEach(v => el('circle', { cx: G.P[v][0], cy: G.P[v][1], r: 6, fill: SO.ok, stroke: '#fff', 'stroke-width': 2 }, vl));   /* ما لمسه معلَّماً، والمخفيّ لا يُرى */
    htLab(svg, [56, 44], MS(String(item.vis)), SO.ok, 18).setAttribute('data-huntvis', 1);   /* عدد الظاهر */
    if (TG(1)) { const m = helpG(svg), H = G.E.filter(e => e.hid); if (ed) H.slice(0, H.length - 1).forEach((e, j) => { geoLine(m, e.A[0], e.A[1], e.B[0], e.B[1], { color: THINK_INK, w: 3, dash: '6 4' }); htLab(m, shEdgeLab(G, e), MS(String(j + 1)), THINK_INK, 14); });
      else { H.forEach(e => geoLine(m, e.A[0], e.A[1], e.B[0], e.B[1], { color: THINK_INK, w: 2.4, dash: '6 4' })); htLab(m, [G.P.blb[0] + 16, G.P.blb[1] - 10], '؟', THINK_INK, 15); } await S(ed ? 'gen.so.together.hidE' : 'gen.so.together.hidV'); }   /* الحلّ المشترك: المخفيّ مرسومٌ مرقّماً إلا آخره (وللرؤوس: الأحرف المخفيّة تلتقي في رأسٍ واحد) */
    else gmQ(ed ? 'gen.so.q.hidE' : 'gen.so.q.hidV', liveAt(1));
    const np = numberPick(shuffle(item.nums.map(([v]) => v)), item.hid, { west: true }), v = +(await np.p); gmOff(); live = false;
    if (v !== item.hid) return { ans: 'all|' + v, ctx }; item.step = 2; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|'); if (w === 'tap') return { ok: false, err: item.what !== 'verts' ? 'soEdgeMiss' : 'soVertMiss' }; return { ok: false, err: (item.nums.find(([x]) => x === +v) || [])[1] || 'soCountOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected && c.G) { const g = el('g', { 'pointer-events': 'none', 'data-huntok': 1 }, c.svg); if (item.what !== 'verts') c.G.E.filter(e => e.hid).forEach(e => geoLine(g, e.A[0], e.A[1], e.B[0], e.B[1], { color: SO.ok, w: 3.4, dash: '6 5' })); else el('circle', { cx: c.G.P.blb[0], cy: c.G.P.blb[1], r: 7, fill: 'none', stroke: SO.ok, 'stroke-width': 3, 'stroke-dasharray': '3 3' }, g);
    c.svg.querySelectorAll('[data-huntvis]').forEach(e => e.remove()); ciEq(g, 66, 40, `${MS(String(item.vis))} + ${MS(String(item.hid))} = ${MS(String(item.total))}`, SO.ok, 15); } },   /* مكان عدد الظاهر أعلى اليسار، لا على أحرف المجسّم ولا رؤوسه، ومن اليسار مع الغربية */   /* الصواب: المخفيّ يظهر متقطّعاً أخضر، والظاهر والمخفيّ معاً (المراجع A، 15 (ج)) */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected && c.G) { const m = helpG(c.svg), G = c.G;
      if (w === 'tap') for (const f of ['front', 'right', 'top']) el('polygon', { points: polyStr(G.F[f].map(v => G.P[v])), fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '7 5' }, m);   /* وجهاً وجهاً: أحرف كل وجهٍ ظاهر */
      else if (item.what !== 'verts') { const P = G.P.blb; el('circle', { cx: P[0], cy: P[1], r: 9, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '4 3' }, m); }   /* الركن المخفيّ: كم حرفاً يلتقي فيه؟ */
      else for (const f of ['front', 'right', 'top']) el('polygon', { points: polyStr(G.F[f].map(v => G.P[v])), fill: 'none', stroke: THINK_INK, 'stroke-width': 2.2, 'stroke-dasharray': '6 4' }, m); }   /* الرؤوس: الأوجه الظاهرة الثلاثة ورؤوسها: أيّ رأسٍ لا نراه؟ */
    await S(w === 'tap' ? (item.what !== 'verts' ? 'gen.so.hint.huntE' : 'gen.so.hint.huntV') : item.what !== 'verts' ? 'gen.so.hint.hidE' : 'gen.so.hint.hidV'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step, ed = item.what !== 'verts'; item.step = 2;   /* الكشف بالخطوة التي أُخفقت: الظاهر كلّه معلَّماً والعدّاد عليه، أو المخفيّ متقطّعاً بعدده (المراجع A، 7 (أ)) */
    if (c && c.svg && c.svg.isConnected && c.G) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const g = el('g', { 'pointer-events': 'none', 'data-huntrv': s0 }, c.svg);
      if (s0 === 0) { if (ed) c.G.E.filter(e => !e.hid).forEach(e => geoLine(g, e.A[0], e.A[1], e.B[0], e.B[1], { color: SO.ok, w: 5 })); else SH_VERTS.filter(v => v !== 'blb').forEach(v => el('circle', { cx: c.G.P[v][0], cy: c.G.P[v][1], r: 6, fill: SO.ok }, g)); c.svg.querySelectorAll('[data-huntcnt]').forEach(t => { t.textContent = MS(String(item.vis)); }); }
      else if (ed) c.G.E.filter(e => e.hid).forEach(e => geoLine(g, e.A[0], e.A[1], e.B[0], e.B[1], { color: SO.ok, w: 3.4, dash: '6 5' })); else el('circle', { cx: c.G.P.blb[0], cy: c.G.P.blb[1], r: 7, fill: 'none', stroke: SO.ok, 'stroke-width': 3, 'stroke-dasharray': '3 3' }, g); }
    await S(s0 === 0 ? 'gen.so.reveal.count' : ed ? 'gen.so.reveal.hidE' : 'gen.so.reveal.hidV', { noGap: true }); await S(numw(s0 === 0 ? item.vis : item.hid), { num: true, append: true }); },
  praise: () => 'praiseCount', twin(item) { return item.twin || null; },
};

/* ---------- د2 «علبة مجهولة»: dims ---------- */
const SH_FR = [['front', 0, 1, 'soF.front'], ['right', 2, 1, 'soF.right'], ['top', 0, 2, 'soF.top']];
function shFaces(svg, dims, meas, o = {}) { const s = Math.min(26, 80 / Math.max(...dims)), out = [];   /* أكبر قليلاً: الأسماء والأبعاد تُقرأ على 320×568 (المراجع B، 17) */
  if (o.geom) return SH_FR.map(([k, a, b], i) => ({ k, cx: [282, 180, 78][i], cy: 128, W: dims[a] * s, H: dims[b] * s }));   /* المواضع وحدها: المساعدة والكشف لا يعيدان رسم الأوجه فوق أسمائها (المراجع B، TEXTOV) */
  const g = el('g', { 'pointer-events': 'none', 'data-faces': 1 }, svg);
  SH_FR.forEach(([k, a, b, lab], i) => { const cx = [282, 180, 78][i], W = dims[a] * s, H = dims[b] * s, cy = 128; el('rect', { x: cx - W / 2, y: cy - H / 2, width: W, height: H, fill: [SO.face, SO.side, SO.top][i], stroke: SO.edge, 'stroke-width': 2.5 }, g); htLab(g, [cx, cy - H / 2 - 14], labelText(lab), SO.edge, 13);
    if (meas.includes(k)) { const r = el('g', { 'data-meas': k }, g); geoLine(r, cx - W / 2, cy + H / 2 + 6, cx + W / 2, cy + H / 2 + 6, { color: CPC.arc, w: 2.4 }); geoLine(r, cx + W / 2 + 6, cy - H / 2, cx + W / 2 + 6, cy + H / 2, { color: CPC.arc, w: 2.4 }); htLab(r, [cx, cy + H / 2 + 22], voTxt(dims[a], 'cm'), CPC.arc, 13); htLab(r, [cx + W / 2 - 21, cy + 4], voTxt(dims[b], 'cm'), CPC.arc, 11); }   /* بوحدته، داخل الوجه بجانب المسطرة لا عند حافّة الإطار (المراجع B، 17) */   /* المسطرة على الضلعين */
    out.push({ k, cx, cy, W, H }); }); return out; }
const SH_KIND = [['cube', 'soK.cube'], ['box', 'soK.box']];
/* علامة تساوي الأضلاع: شَرطةٌ عموديةٌ في منتصف كل ضلعٍ من الوجه */
function shTicks(g, f, col) { const { cx, cy, W, H } = f; for (const [x1, y1, x2, y2] of [[cx, cy - H / 2 - 6, cx, cy - H / 2 + 6], [cx, cy + H / 2 - 6, cx, cy + H / 2 + 6], [cx - W / 2 - 6, cy, cx - W / 2 + 6, cy], [cx + W / 2 - 6, cy, cx + W / 2 + 6, cy]]) geoLine(g, x1, y1, x2, y2, { color: col, w: 2.6 }); }
ITEM.mysteryBoxGame = {
  make(spec) { const cube = spec.dims[0] === spec.dims[1] && spec.dims[1] === spec.dims[2]; return { ...spec, cube, step: 0, steps: ['meas', 'kind'], tag: 'mbox-' + (cube ? 'cube' : spec.dims.filter((x, i, X) => X.indexOf(x) !== i).length ? 'sq' : 'box') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const st = item.steps[item.step], meas = item.meas || (item.meas = []), ctx = { svg }; el('rect', { x: 20, y: 14, width: 320, height: 222, rx: 14, fill: '#fffdf6', stroke: css('--line'), 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    let F = shFaces(svg, item.dims, meas);
    if (st === 'meas') { gmQ(tries === 0 && item.q || 'gen.so.q.measure', liveAt(0));
      const T = F.filter(f => !meas.includes(f.k)).map(f => { const g = el('g', { 'data-face': f.k, class: 'fz' }, svg); el('rect', { x: f.cx - f.W / 2, y: f.cy - f.H / 2, width: f.W, height: f.H, fill: 'transparent' }, g); return { g, k: f.k, label: labelText('soF.' + f.k) }; });
      /*T*/window.__mboxT = T.map(t => t.k);/*/T*/
      while (meas.length < 3) { const left = T.filter(t => !meas.includes(t.k)); const k = await tapOne(left, { ok: left.map(t => t.k), pad: 60, kind: 'mface' }); meas.push(k); left.find(t => t.k === k).g.remove(); svg.querySelectorAll('[data-faces]').forEach(e => e.remove()); F = shFaces(svg, item.dims, meas); T.filter(t => !meas.includes(t.k)).forEach(t => svg.appendChild(t.g)); SFX.tick(); if (meas.length === 3) tapAnswered(); }   /* السؤال قائمٌ حتى الوجه الثالث: «أعد الجملة» يعيده (المراجع B، 15) */   /* المسطرة على كل وجهٍ يلمسه */
      live = false; item.step = 1; await sleep(FAST ? 10 : 300); return ITEM.mysteryBoxGame.ask(item, mode, 0); }
    if (st === 'kind') { if (TG(1)) { const m = helpG(svg); F.forEach(f => { { const sq = Math.abs(f.W - f.H) <= 1; el('rect', { x: f.cx - f.W / 2 - 4, y: f.cy - f.H / 2 - 4, width: f.W + 8, height: f.H + 8, fill: 'none', stroke: THINK_INK, 'stroke-width': sq ? 2.2 : 3.4, ...(sq ? { 'stroke-dasharray': '5 4' } : {}) }, m); } if (Math.abs(f.W - f.H) <= 1) shTicks(m, f, THINK_INK); }); await S('gen.so.together.kind3'); } else gmQ('gen.so.q.kind3', liveAt(1));   /* الحلّ المشترك (أقوى من الثاني): الأوجه الثلاثة محاطة، والمربع بعلامات تساوي أضلاعه وإطارٍ متقطّع، وغير المربّع بإطارٍ عريض (بلا تظليلٍ يغطّي أبعاده، المراجع B) */
      const k = await choosePick(SH_KIND.map(([x, l]) => [x, labelText(l)]), item.cube ? 'cube' : 'box'); gmOff(); live = false;
      if ((k === 'cube') !== item.cube) return { ans: 'kind|' + k, ctx }; item.step = 2; return { ans: 'ok', ctx }; } return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; return { ok: false, err: item.cube ? 'soCubeNo' : 'soAllCube' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-faces],[data-meas],[data-help]').forEach(e => e.remove()); const B = soBox(el('g', { 'data-mboxok': 1 }, c.svg), ...[item.dims[0], item.dims[1], item.dims[2]], { s: Math.min(16, 90 / Math.max(...item.dims)), cx: 180, cy: 132 }); void B; } },   /* العلبة نفسها مركّبةً من أوجهها */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), F = shFaces(m, item.dims, [], { geom: true });
      if (item.cube) F.forEach(f => shTicks(m, f, THINK_INK));   /* المكعب: علامات تساوي الأضلاع على الأوجه الثلاثة (لا وجه غير مربّعٍ يُحاط، المراجع A لدفعة U8/U9، 4 (أ)) */
      else { const f = F.find(x => Math.abs(x.W - x.H) > 1); el('rect', { x: f.cx - f.W / 2, y: f.cy - f.H / 2, width: f.W, height: f.H, fill: 'none', stroke: THINK_INK, 'stroke-width': 3 }, m); } }   /* العلبة: وجهٌ واحد ضلعاه مختلفان محاطاً */
    await S(item.cube ? 'gen.so.hint.kind3c' : 'gen.so.hint.kind3'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; item.step = item.steps.length; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); c.svg.setAttribute('data-mboxrv', 1); const g = el('g', { 'pointer-events': 'none', 'data-mboxrvg': 1 }, c.svg);
      shFaces(g, item.dims, [], { geom: true }).forEach(f => { if (Math.abs(f.W - f.H) <= 1) shTicks(g, f, SO.ok); else el('rect', { x: f.cx - f.W / 2, y: f.cy - f.H / 2, width: f.W, height: f.H, fill: 'none', stroke: SO.ok, 'stroke-width': 3.4 }, g); }); htLab(g, [180, 44], labelText(item.cube ? 'soK.cube' : 'soK.box'), SO.ok, 17).setAttribute('data-mboxkind', 1); }   /* والحكم مكتوباً (المراجع B، 9 (ب)). الكشف مرسوماً: أضلاع الأوجه متساويةً أو لا (المراجع A، 7 (هـ)) */
    await S(item.cube ? 'gen.so.reveal.mcube' : 'gen.so.reveal.mbox'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د3 «المفتاح المطوي» (المرجع: «يختار الطفل شبكةً يُطوى منها مجسّمٌ ليطابق المجسّم المطلوب»): solid المطلوب، order ثلاث شبكات بأنواعها،
   ثم للمكعب والعلبة: الوجه المقابل للمعلَّم mark (خانةٌ من شبكة المكعب، أو اسم وجهٍ من شبكة العلبة dims)، وللهرم: كم وجهاً؟ ---------- */
const shOpp = (net, i) => { const F = soFold(net), n = F.face[i].split(',').map(Number), o = n.map(x => -x).join(','); return F.face.findIndex(f => f === o); };
const FK_OPP = { top: 'bottom', bottom: 'top', left: 'right', right: 'left', front: 'back', back: 'front' }, FK_MID = { top: 'front', bottom: 'front', left: 'front', right: 'front', front: 'right', back: 'right' };   /* الوجه بين المتقابلين في شبكة الحزام */
const FK_X = [290, 180, 70], FK_PF = { sqPyr: [[60, 45], [60, 16], [60, 74], [31, 45], [89, 45]], triPyr: [[60, 57], [60, 31], [38, 69], [82, 69]] };   /* مراكز أوجه شبكة الهرم في soNetIcon */
function fkFaces(m, solid, cx, y) {   /* أشكال أوجه المجسّم صغيرةً في صفّ: مربعات المكعب الستة، ومستطيلات العلبة أزواجاً، وقاعدة الهرم ومثلثاته */
  const L = solid === 'cube' ? Array(6).fill(['sq', 14, 14]) : solid === 'box' ? [['r', 22, 12], ['r', 22, 12], ['r', 14, 12], ['r', 14, 12], ['r', 22, 14], ['r', 22, 14]] : [['sq', 16, 16]].concat(Array(solid === 'sqPyr' ? 4 : 3).fill(['tri', 16, 14]));
  const W = L.reduce((a, [, w]) => a + w + 6, -6); let x = cx + W / 2;
  for (const [k, w, h] of L) { x -= w; if (k === 'tri') el('polygon', { points: polyStr([[x, y + h / 2], [x + w, y + h / 2], [x + w / 2, y - h / 2]]), fill: SO.side, stroke: THINK_INK, 'stroke-width': 1.8 }, m); else el('rect', { x, y: y - h / 2, width: w, height: h, fill: SO.face, stroke: THINK_INK, 'stroke-width': 1.8 }, m); x -= 6; } }
const fkIcon = (svg, k, cx, cy, sc) => { const g = el('g', { transform: `translate(${cx - 60 * sc} ${cy - 45 * sc}) scale(${sc})`, 'pointer-events': 'none', 'data-fknet': k }, svg); soNetIcon(k, g); return g; };
ITEM.foldKeyGame = {
  make(spec) { const want = spec.order.indexOf(spec.solid), pyr = spec.solid.endsWith('Pyr'), box = spec.solid === 'box', dims = spec.dims || [4, 2, 3], mark = spec.mark ?? (box ? 'top' : 0), net = SO_NETS.cube;
    const opp = pyr ? null : box ? FK_OPP[mark] : shOpp(net, mark), nf = SO_NF[spec.solid], nums = pyr ? [[nf, 'ok'], [nf - 1, 'soPyrBase'], [nf + 1, 'soPyrOver']] : null;
    /*T*/if (TESTHOOK && (want < 0 || new Set(spec.order).size !== 3 || (!pyr && !box && opp < 0))) testBug('foldKeyGame: المطلوب ليس بين الشبكات، أو شبكتان من نوعٍ واحد');/*/T*/
    return { ...spec, want, pyr, box, dims, mark, net, opp, nf, nums, step: 0, tag: 'fold-' + spec.solid }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st; const ctx = { svg };
    if (item.step === 0) { const top = el('g', { transform: 'translate(99 -6) scale(.45)', 'pointer-events': 'none', 'data-fkwant': item.solid }, svg); soSolid(top, item.solid, { cy: item.pyr ? 196 : 112, sc: .9, s: 26, dims: item.dims });
      const G = item.order.map((k, i) => { const g = fkIcon(svg, k, FK_X[i], 146, .72); badge(svg, FK_X[i], 194, i + 1); return g; }); ctx.G = G;
      if (TG(0)) { const m = helpG(svg); item.order.forEach((k, i) => htLab(m, [FK_X[i], 106], MS(String(SO_NF[k])), SO.hl, 15)); ciRule(m, 180, 228, labelText('soMatch.' + item.solid), SO.hl, 13); await S('gen.so.together.fold'); }   /* الحلّ المشترك: عدد أوجه كل شبكةٍ وقاعدة المطلوب، والاختيار للطفل */
      else gmQ(tries === 0 && item.q || 'gen.so.q.fold', liveAt(0));
      const k = await choosePick(item.order.map((x, i) => ['p' + i, labelText('soNet.' + (i + 1)), '<i></i>', 'gen.so.net.' + (i + 1)]), 'p' + item.want); gmOff(); live = false; const i = +k.slice(1); if (i === item.want) tapAnswered();   /* القبول لحظة الاختيار قبل الطيّ: «أعد الجملة» لا يعيد سؤالاً أُجيب (المراجع B، 15) */
      svg.querySelectorAll('[data-help]').forEach(e => e.remove());
      for (let a = RM ? 0 : 1; a >= 0; a -= .25) { G[i].setAttribute('opacity', a); await sleep(FAST ? 2 : RM ? 300 : 90); }   /* الطيّ: تذوب الشبكة فيظهر ما يُطوى منها في مكانها */
      const made = el('g', { transform: `translate(${FK_X[i] - 40.5} ${item.order[i].endsWith('Pyr') ? 80 : 96}) scale(.45)`, 'pointer-events': 'none', 'data-fkmade': item.order[i] }, svg); soSolid(made, item.order[i], { cy: item.order[i].endsWith('Pyr') ? 196 : 112, cx: 90, sc: .9, s: 26, dims: item.dims }); /*T*/window.__fkMade = made.querySelector('polygon,path,rect,line') ? item.order[i] : null;/*/T*/ await sleep(FAST ? 10 : 700);
      if (i !== item.want) return { ans: 'net|' + i, ctx }; item.step = 1; tapAnswered(); SFX.tick(); return ITEM.foldKeyGame.ask(item, mode, 0); }
    if (item.pyr) { const g = fkIcon(svg, item.solid, 180, 118, 1.9); ctx.g = g;   /* الهرم: الشبكة كبيرةً، والطفل يعدّ أوجهها */
      if (TG(1)) { const m = helpG(svg); FK_PF[item.solid].slice(0, -1).forEach(([x, y], j) => htLab(m, [180 + (x - 60) * 1.9, 118 + (y - 45) * 1.9 + 6], MS(String(j + 1)), SO.hl, 18)); await S('gen.so.together.pyrF'); } else gmQ('gen.so.q.pyrF', liveAt(1));
      const np = numberPick(shuffle(item.nums.map(([v]) => v)), item.nf, { west: true }), v = +(await np.p); gmOff(); live = false;
      if (v !== item.nf) return { ans: 'nf|' + v, ctx }; FK_PF[item.solid].forEach(([x, y], j) => htLab(el('g', { 'pointer-events': 'none', 'data-pyrok': 1 }, svg), [180 + (x - 60) * 1.9, 118 + (y - 45) * 1.9 + 6], MS(String(j + 1)), SO.ok, 18)); item.step = 2; return { ans: 'ok', ctx }; }   /* الصواب: الأوجه مرقّمة */
    let T, at, N;
    if (item.box) { N = shNet(svg, item.dims, { belt: true, cy: 128, W: 312, H: 222, s: 40 });   /* الأوجه كبيرةً للّمس (56 بكسلاً على 320×568، المراجع B، 1) */ const F = k => N.R.find(f => f.k === k); at = k => { const f = F(k); return [f.x + f.W / 2, f.y + f.H / 2]; }; ctx.N = N;
      { const f = F(item.mark); el('rect', { x: f.x + 2, y: f.y + 2, width: f.W - 4, height: f.H - 4, fill: SO.pair[0], 'fill-opacity': .45, 'pointer-events': 'none' }, svg); }   /* الوجه المعلَّم ملوّنٌ بنجمته */
      if (item.lastK) { const f = F(item.lastK); el('rect', { x: f.x + 3, y: f.y + 3, width: f.W - 6, height: f.H - 6, fill: 'none', stroke: SO.bad, 'stroke-width': 2.4, 'stroke-dasharray': '5 4', 'pointer-events': 'none', 'data-lastk': 1 }, svg); }   /* ما لمسه قبلُ باقٍ معلَّماً: «هذا الوجه» */
      htLab(svg, at(item.mark), '★', SO.hl, Math.min(26, F(item.mark).H * .9)).setAttribute('data-mark', 1);
      if (TG(1)) { const m = helpG(svg), f = F(FK_MID[item.mark]), o = F(item.opp); el('rect', { x: f.x - 3, y: f.y - 3, width: f.W + 6, height: f.H + 6, fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, m); el('rect', { x: o.x + 3, y: o.y + 3, width: o.W - 6, height: o.H - 6, fill: THINK_INK, 'fill-opacity': .14 }, m); await S('gen.so.together.opp2'); }   /* الحلّ المشترك: الوجه الذي بينهما محاط، وما بعده في الخطّ مظلَّلٌ للّمس (المراجع A، 6 (ج)) */
      else gmQ('gen.so.q.opp2', liveAt(1));
      T = N.R.filter(f => f.k !== item.mark).map(f => { const g = el('g', { 'data-cell': f.k }, svg); el('rect', { x: f.x, y: f.y, width: f.W, height: f.H, fill: 'transparent' }, g); return { g, k: f.k, rect: [f.x, f.y, f.W, f.H], label: labelText('soF.' + f.k) }; }); }
    else { N = soNetDraw(svg, item.net, { cx: 180, cy: 128, s: 74 });   /* خانة 74 وحدة: 58 بكسلاً على 320×568 (المراجع B، 1) */ const c0 = Math.min(...item.net.map(p => p[0])), r0 = Math.min(...item.net.map(p => p[1])); at = i => [N.x0 + (item.net[i][0] - c0 + .5) * N.s, N.y0 + (item.net[i][1] - r0 + .5) * N.s]; ctx.N = N;
      { const P = at(item.mark); el('rect', { x: P[0] - N.s / 2 + 2, y: P[1] - N.s / 2 + 2, width: N.s - 4, height: N.s - 4, fill: SO.pair[0], 'fill-opacity': .45, 'pointer-events': 'none' }, svg); }
      if (item.lastK != null) { const P = at(+item.lastK); el('rect', { x: P[0] - N.s / 2 + 3, y: P[1] - N.s / 2 + 3, width: N.s - 6, height: N.s - 6, fill: 'none', stroke: SO.bad, 'stroke-width': 2.4, 'stroke-dasharray': '5 4', 'pointer-events': 'none', 'data-lastk': 1 }, svg); }
      htLab(svg, at(item.mark), '★', SO.hl, Math.min(26, N.s * .55)).setAttribute('data-mark', 1);
      if (TG(1)) { const m = helpG(svg), A0 = item.net[item.mark], B0 = item.net[item.opp], j = item.net.findIndex(p => p[0] * 2 === A0[0] + B0[0] && p[1] * 2 === A0[1] + B0[1]), Q = at(item.opp);
        if (j >= 0) { const P = at(j); el('rect', { x: P[0] - N.s / 2 - 2, y: P[1] - N.s / 2 - 2, width: N.s + 4, height: N.s + 4, fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, m); }
        el('rect', { x: Q[0] - N.s / 2 + 3, y: Q[1] - N.s / 2 + 3, width: N.s - 6, height: N.s - 6, fill: THINK_INK, 'fill-opacity': .14 }, m); await S('gen.so.together.opp2'); }   /* الحلّ المشترك: الوجه الذي بينهما في الخطّ محاط، وما بعده مظلَّل */
      else gmQ('gen.so.q.opp2', liveAt(1));
      T = item.net.map((p, i) => i).filter(i => i !== item.mark).map(i => { const P = at(i), g = el('g', { 'data-cell': i }, svg); el('rect', { x: P[0] - N.s / 2, y: P[1] - N.s / 2, width: N.s, height: N.s, fill: 'transparent' }, g); return { g, k: String(i), rect: [P[0] - N.s / 2, P[1] - N.s / 2, N.s, N.s], label: labelText('soFace') }; }); }
    const k = await new Promise(res => { const NR = shNear(svg, T, x => { NR.off(); AUTO_CLEAR(); res(x); }, { max: 22 }); AUTO({ kind: 'cell', ok: () => { NR.off(); res(String(item.opp)); }, wrong: () => { NR.off(); res(T.find(t => t.k !== String(item.opp)).k); } }); });   /* أوجهٌ صغيرة متلاصقة: أقربها إلى اللمسة */
    T.forEach(t => t.g.remove()); live = false; ctx.at = at;
    if (k !== String(item.opp)) { item.lastK = k; const R = item.box ? N.R.find(f => f.k === k) : null, P = item.box ? null : at(+k);   /* «هذا الوجه» معلَّمٌ لحظة السؤال (المراجع A، 3 (ب)) */
      el('rect', R ? { x: R.x + 3, y: R.y + 3, width: R.W - 6, height: R.H - 6, fill: 'none', stroke: SO.bad, 'stroke-width': 2.4, 'stroke-dasharray': '5 4', 'pointer-events': 'none', 'data-lastk': 1 } : { x: P[0] - N.s / 2 + 3, y: P[1] - N.s / 2 + 3, width: N.s - 6, height: N.s - 6, fill: 'none', stroke: SO.bad, 'stroke-width': 2.4, 'stroke-dasharray': '5 4', 'pointer-events': 'none', 'data-lastk': 1 }, svg); return { ans: 'opp|' + k, ctx }; } htLab(svg, at(item.box ? k : +k), '★', SO.ok, 24).setAttribute('data-oppok', 1); item.step = 2; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'net') return { ok: false, err: 'netMatchOff' }; if (w === 'nf') return { ok: false, err: (item.nums.find(([x]) => x === +v) || [])[1] || 'soCountOff' }; return { ok: false, err: 'soAdjacent' }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (w === 'net') fkFaces(m, item.solid, 180, 228);   /* أوجه المطلوب بأشكالها وعددها، مرسومةً تحت الشبكات */
      else if (w === 'nf' && c.g) { const sc = 1.9, v = +String(r.ans).split('|')[1]; if (v > item.nf) FK_PF[item.solid].slice(1).forEach(([x, y], j) => htLab(m, [180 + (x - 60) * sc, 118 + (y - 45) * sc + 6], MS(String(j + 1)), THINK_INK, 16));   /* للزيادة: المثلّثات مرقّمة (المراجع A، 15 (هـ)) */
        else { const [x, y] = FK_PF[item.solid][0]; el('circle', { cx: 180 + (x - 60) * sc, cy: 118 + (y - 45) * sc, r: item.solid === 'sqPyr' ? 30 : 22, fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, m); } }   /* وللنقص: القاعدة وجهٌ أيضاً */
      else if (item.box && c.N) { const pr = ['top', 'left', 'front'].find(k => k !== item.mark && k !== item.opp && FK_OPP[k] !== item.mark); [pr, FK_OPP[pr]].forEach(k => { const f = c.N.R.find(x => x.k === k); el('rect', { x: f.x + 3, y: f.y + 3, width: f.W - 6, height: f.H - 6, fill: SO.pair[1], 'fill-opacity': .55, stroke: THINK_INK, 'stroke-width': 2.4 }, m); }); }   /* المستوى الثاني: زوجٌ متقابلٌ آخر مثالاً (والوجه الأوسط للحلّ المشترك، المراجع A، 6 (ج)) */
      else if (c.N && c.at) { const j = item.net.findIndex((_, x) => x !== item.mark && x !== item.opp), q = shOpp(item.net, j); [j, q].forEach(x => { const P = c.at(x); el('rect', { x: P[0] - c.N.s / 2 + 4, y: P[1] - c.N.s / 2 + 4, width: c.N.s - 8, height: c.N.s - 8, fill: SO.pair[1], 'fill-opacity': .55, stroke: THINK_INK, 'stroke-width': 2.4 }, m); }); } }
    await S(w === 'net' ? 'gen.so.hint.fold' : w === 'nf' ? 'gen.so.hint.pyrF' : 'gen.so.hint.opp2'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; item.step = 2; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const g = el('g', { 'pointer-events': 'none', 'data-foldrv': 1 }, c.svg);
      if (c.at && item.opp != null) htLab(g, c.at(item.box ? item.opp : +item.opp), '★', SO.ok, 24);
      else if (c.G) { el('rect', { x: FK_X[item.want] - 48, y: 108, width: 96, height: 76, rx: 10, fill: 'none', stroke: SO.ok, 'stroke-width': 4, 'stroke-dasharray': '8 5' }, g); }
      else if (item.pyr && c.g) FK_PF[item.solid].forEach(([x, y], j) => htLab(g, [180 + (x - 60) * 1.9, 118 + (y - 45) * 1.9 + 6], MS(String(j + 1)), SO.ok, 18)); }   /* أوجه الهرم مرقّمة (المراجع A، 7 (و)) */
    await S(item.pyr && c && c.g ? 'gen.so.reveal.pyr.' + item.solid : 'gen.so.reveal.fold'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د4 «مغلّف المجسّمات»: dims، u ---------- */
function shNet(svg, dims, o = {}) { const [w, h, d] = dims, B = !!o.belt, nc = B ? 2 * d + 2 * w : 2 * d + w, nr = B ? h + 2 * d : 2 * d + 2 * h, s = Math.min(o.s || 26, (o.W || 300) / nc, (o.H || 176) / nr), cx = 180, x0 = cx - nc * s / 2, y0 = (o.cy || 118) - nr * s / 2, g = el('g', { 'pointer-events': 'none', 'data-net': 1 }, svg);
  const L = B ? [['top', d, 0, w, d], ['left', 0, d, d, h], ['front', d, d, w, h], ['right', d + w, d, d, h], ['back', 2 * d + w, d, w, h], ['bottom', d, d + h, w, d]] : [['top', d, 0, w, d], ['left', 0, d, d, h], ['front', d, d, w, h], ['right', d + w, d, d, h], ['bottom', d, d + h, w, d], ['back', d, 2 * d + h, w, h]];   /* belt: الأوجه الجانبية صفّاً (المراجع B لدفعة U8/U9، 1) */
  const R = L.map(([k, c, r, a, b]) => ({ k, x: x0 + c * s, y: y0 + r * s, W: a * s, H: b * s, a, b }));
  R.forEach(f => el('rect', { x: f.x, y: f.y, width: f.W, height: f.H, fill: ['front', 'back'].includes(f.k) ? SO.face : ['top', 'bottom'].includes(f.k) ? SO.top : SO.side, stroke: SO.edge, 'stroke-width': 2.2 }, g)); return { g, R, s }; }
const shArea = f => f.a * f.b;
function shLab(g, f, txt, col) { const thin = f.W < 30 && f.H > f.W, cy = f.y + f.H / 2, side = f.k === 'left' ? -1 : 1, cx = thin ? (side < 0 ? f.x - 22 : f.x + f.W + 22) : f.x + f.W / 2;   /* الوجه الضيّق: الاسم خارجه بخطٍّ إليه (المراجع A لدفعة U8/U9، 15 (ب)) */
  if (thin) geoLine(g, side < 0 ? f.x - 8 : f.x + f.W + 8, cy, side < 0 ? f.x + 4 : f.x + f.W - 4, cy, { color: col, w: 1.6 });
  const t = htLab(g, [cx, cy + 4], '', col, thin ? 12 : Math.min(13, f.H * .72, f.W * .32)); mfSet(t, txt); if (!thin) { const b = t.getBBox(); if (b.width > f.W - 6) t.setAttribute('font-size', Math.max(9, +t.getAttribute('font-size') * (f.W - 6) / b.width)); labFit(t); } return t; }   /* الصيغة داخل وجهها: لا تقع على صيغة الوجه المجاور (بوابة ws810a: «٩ = ٣ × ٣» على المكعّب) */   /* الصيغة من اليسار مع الغربية (المراجع A، 10) */
ITEM.wrapperGame = {
  make(spec) { const [w, h, d] = spec.dims, SA = 2 * (w * h + w * d + h * d), u = spec.u || 'cm', rk = spec.rk ?? 0;   /* رتبة الجواب تتبدّل: الورقة الزائدة من خطأ حقيقي (المراجع A، 8) */
    const P = rk === 1 ? [[SA, 'ok'], [SA - w * h, 'soaMissFace'], [SA + w * h, 'soaExtraFace']] : rk === 2 ? [[SA, 'ok'], [SA + w * h, 'soaExtraFace'], [2 * SA, 'soaDouble']] : [[SA, 'ok'], [SA / 2, 'soaHalf'], [SA - w * h, 'soaMissFace'], [w * h * d, 'soaVolume']], L = P.filter(([v], i, X) => X.findIndex(y => y[0] === v) === i).slice(0, 3);
    /*T*/if (TESTHOOK && L.length < 3) testBug('wrapperGame: خياران متطابقان');/*/T*/
    return { ...spec, SA, u, sheets: L, step: 0, tag: 'wrap-' + (w === h && h === d ? 'cube' : 'box') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    el('rect', { x: 20, y: 14, width: 320, height: 234, rx: 14, fill: '#fffdf6', stroke: css('--line'), 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    const N = shNet(svg, item.dims), ctx = { svg, N }, done = new Set(item.faces || []), labs = el('g', { 'pointer-events': 'none', 'data-alabs': 1 }, svg);
    let ah = null; const lab = f => { if (item.areaHint && item.step === 1) { ah = ah && ah.isConnected ? ah : helpG(svg); shLab(ah, f, `${MS(String(f.a))} × ${MS(String(f.b))} = ${MS(String(f.a * f.b))}`, THINK_INK).setAttribute('data-arealab', 1); } else shLab(labs, f, `${MS(String(f.a))} × ${MS(String(f.b))}`, SO.ink); };   /* بعد المستوى الثاني تبقى المساحة على كل وجهٍ في المحاولات التالية (المراجع B، 10 (أ)) */   /* والمستوى الثاني كتب البعدين ومساحتهما مكانهما */
    const redraw = () => { labs.innerHTML = ''; if (ah) ah.innerHTML = ''; N.R.forEach(f => { if (done.has(f.k)) { el('rect', { x: f.x + 2, y: f.y + 2, width: f.W - 4, height: f.H - 4, fill: SO.ok, 'fill-opacity': .25 }, labs); lab(f); } }); item.faces = [...done]; /*T*/window.__wrapOn = [...done];/*/T*/ };
    if (item.step === 0) { if (TG(0)) { const f = N.R.slice().reverse().find(x => !done.has(x.k)) || N.R[5], m = helpG(svg); N.R.forEach(x => { if (x !== f) done.add(x.k); }); el('rect', { x: f.x + 3, y: f.y + 3, width: f.W - 6, height: f.H - 6, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '5 4' }, m);   /* السادس وجهٌ لم يلمسه الطفل (المراجع B، 6) */ await S('gen.so.together.wfaces'); } else gmQ(tries === 0 && item.q || 'gen.so.q.wfaces', liveAt(0));   /* الحلّ المشترك: خمسة أوجهٍ محسوبة والسادس محاط */
      redraw(); const T = N.R.map(f => { const g = el('g', { 'data-wface': f.k }, svg); el('rect', { x: f.x, y: f.y, width: f.W, height: f.H, fill: 'transparent' }, g); return { g, k: f.k, rect: [f.x, f.y, f.W, f.H], label: labelText('soF.' + f.k) }; });
      const NR = shNear(svg, T, k => { if (done.has(k)) return; done.add(k); SFX.tick(); redraw(); }, { max: 24, skip: k => done.has(k) });   /* D289 */
      const fin = rulDone(() => NR.off(), () => done.size > 0);   /* «تمّ» بلا وجهٍ لا يُحسب (المراجع B، 5) */
      AUTO({ kind: 'wface', ok: () => { N.R.forEach(f => done.add(f.k)); redraw(); const d = rulDoneBtn(); if (d) d.click(); }, wrong: () => { N.R.slice(0, 3).forEach(f => done.add(f.k)); redraw(); const d = rulDoneBtn(); if (d) d.click(); } });
      await fin; live = false; if (done.size < 6) return { ans: 'faces|' + done.size, ctx };
      item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.wrapperGame.ask(item, mode, 0); }
    N.R.forEach(f => done.add(f.k)); redraw();
    if (TG(1)) { const [w, h, d] = item.dims; ciEq(helpG(svg), 180, 240, `2 × (${MS(String(w * h))} + ${MS(String(w * d))} + ${MS(String(h * d))})`, CI.think, 15); await S('gen.so.together.wsheet'); } else gmQ('gen.so.q.wsheet', liveAt(1));   /* الحلّ المشترك: المساحات الثلاث مرّتين، والناتج للطفل */
    const unit = item.u + '2', k = await choosePick(shuffle(item.sheets.map(([v]) => [String(v), voTxt(v, unit), '<i></i>', soLine(v, unit)])), String(item.SA), { bad: String(item.sheets[1][0]) }); gmOff(); live = false; const v = +k; if (v === item.SA) tapAnswered();
    await shWrapRun(svg, N, v / item.SA); if (v !== item.SA) return { ans: 'sheet|' + k, ctx }; item.step = 2; return { ans: 'ok', ctx }; },   /* الورقة تغطّي الشبكة بقدرها */
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|'); if (w === 'faces') return { ok: false, err: 'soaMissFace' }; return { ok: false, err: (item.sheets.find(([x]) => String(x) === v) || [])[1] || 'soaOff' }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected && c.N) { const m = helpG(c.svg);
      if (w === 'faces') c.N.R.filter(f => !(item.faces || []).includes(f.k)).forEach(f => el('rect', { x: f.x + 3, y: f.y + 3, width: f.W - 6, height: f.H - 6, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '5 4' }, m));   /* الأوجه التي لم تُحسب */
      else { item.areaHint = true; c.svg.querySelectorAll('[data-alabs] text').forEach(t => t.remove()); c.N.R.forEach(f => shLab(m, f, `${MS(String(f.a))} × ${MS(String(f.b))} = ${MS(String(f.a * f.b))}`, THINK_INK).setAttribute('data-arealab', 1)); } }   /* بُعدا كل وجهٍ ومساحته مكتوبةً عليه مكانهما: الورقة مجموعها */
    await S(w === 'faces' ? 'gen.so.hint.wfaces' : 'gen.so.hint.wsheet'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 2; if (c && c.svg && c.svg.isConnected && c.N) { c.svg.querySelectorAll('[data-help],[data-wrap]').forEach(e => e.remove()); c.svg.setAttribute('data-wraprv', s0);   /* الكشف بالخطوة التي أُخفقت: الأوجه الستة، أو الورقة (المراجع A، 7 (ج)) */
      if (s0 === 0) { const g = el('g', { 'pointer-events': 'none', 'data-wfacesrv': 1 }, c.svg); c.N.R.forEach(f => { el('rect', { x: f.x + 2, y: f.y + 2, width: f.W - 4, height: f.H - 4, fill: SO.ok, 'fill-opacity': .25 }, g); shLab(g, f, `${MS(String(f.a))} × ${MS(String(f.b))}`, SO.ink); }); }
      else await shWrapRun(c.svg, c.N, 1); }
    if (s0 === 0) { await S('gen.so.reveal.wfaces'); return; } await S('gen.so.reveal.wrap', { noGap: true }); await S(soLine(item.SA, item.u + '2'), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
async function shWrapRun(svg, N, f) { const g = el('g', { 'pointer-events': 'none', 'data-wrap': f.toFixed(2) }, svg), tot = N.R.reduce((a, x) => a + shArea(x), 0), want = Math.min(1, f) * tot; let acc = 0;
  for (const x of N.R) { const take = Math.max(0, Math.min(shArea(x), want - acc)); acc += shArea(x); /*T*/window.__wrapF = f;/*/T*/ if (take <= 0) continue; const part = take / shArea(x); el('rect', { x: x.x, y: x.y, width: x.W, height: x.H * part, fill: '#7fb2d9', 'fill-opacity': .42 }, g);   /* الورقة شفيفة: أبعاد الأوجه تُقرأ تحتها */ SFX.tick(); await sleep(FAST ? 4 : 120); }
  if (f > 1.02) { el('rect', { x: 290, y: 196, width: 34, height: 36, rx: 4, fill: '#7fb2d9', 'fill-opacity': .42, stroke: SO.edge, 'stroke-width': 1.6 }, g); }   /* ورقٌ زائد */
  else if (f < .98) N.R.filter((x, i) => N.R.slice(0, i + 1).reduce((a, y) => a + shArea(y), 0) > want).forEach(x => el('rect', { x: x.x + 3, y: x.y + 3, width: x.W - 6, height: x.H - 6, fill: 'none', stroke: SO.bad, 'stroke-width': 3 }, g)); }   /* ما بقي عارياً */
