/* =====================================================================
   S3-U9 «الحجم»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «امتلئ الصندوق» (fillBoxGame): يملأ الطبقة الأولى صفّاً صفّاً ثم يرصّ الطبقات، والعدّاد يعدّ؛ والثالثة: أيّ حسابٍ يعطي العدد؟
   د2 «صندوق العدّ» (countBoxGame): يحسب الحجم من الأبعاد قبل الملء، فيمتلئ الصندوق أمامه ويُقارَن بالعدّاد، ثم الوحدة
   د3 «علبة الهدية الذكية» (smartGiftGame): يلمس العلب التي تسع العدد المطلوب، ثم يختار أقلّها ورقاً فتُغلَّف وتُقارَن أوراقها
   ===================================================================== */
const VB_C = [180, 126];
function vbCnt(svg, v, y = 42) { const t = el('text', { x: 326, y, 'text-anchor': 'start', 'font-size': 18, 'font-weight': 800, fill: VO.ok, direction: 'rtl', 'pointer-events': 'none', 'data-vcnt': v }, svg); t.textContent = `${labelText('voCntL')}: ${MS(String(v))}`; return t; }
ITEM.fillBoxGame = {
  make(spec) { const { w, d, h } = spec; return { ...spec, step: 0, steps: spec.ask === 'mul' ? ['row', 'layer', 'mul'] : ['row', 'layer'], V: w * d * h,
    mul: [[`${w} × ${d} × ${h}`, 'ok'], [`${w} + ${d} + ${h}`, 'voSum'], [`${w} × ${d}`, 'voLayer']], tag: 'fill-' + (spec.ask || 'count') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const { w, d, h } = item, st = item.steps[item.step], host = el('g', { 'data-vstack': 1 }, svg), ctx = { svg }; let cnt = null;
    const draw = (rows, layers) => { host.innerHTML = ''; voStack(host, w, d, h, { cy: 124, layers: Math.max(layers, 1), only: (i, j, k) => k < layers || (k === layers && j < rows) || (layers === 0 && k === 0 && j < rows) }); if (cnt) cnt.remove(); cnt = vbCnt(svg, layers * w * d + (layers < h ? rows * w : 0)); };
    if (st === 'row' || st === 'layer') { const row = st === 'row', want = row ? d : h, lo = row ? 0 : 1, hi = row ? d : h + 1;   /* الصفوف حتى العمق، والطبقة الزائدة تُرسم فوق الصندوق */
      const redraw = n => { if (row) { draw(Math.min(n, d), 0); item.rNow = n; } else { draw(0, n); item.lNow = n; } };
      let n0 = row ? (item.rNow ?? 0) : (item.lNow ?? 1); if (TG(item.step)) { n0 = want - 1; const m = helpG(svg); ciEq(m, 180, 30, row ? `${MS(String(w))} × ${MS(String(d))} = ؟` : `${MS(String(w * d))} × ${MS(String(h))} = ؟`, VO.hl, 16); await S(row ? 'gen.vo.together.row' : 'gen.vo.together.layer'); }   /* الحلّ المشترك: على صفٍّ (أو طبقةٍ) من الامتلاء */
      else gmQ(item.step === 0 && tries === 0 && item.q || (row ? 'gen.vo.q.row' : 'gen.vo.q.layer'), liveAt(item.step));
      const n = await gmStep(item, n0, lo, hi, want, row ? ['voRowLess', 'voRowMore'] : ['voLess', 'voMore'], redraw, { vert: true }); gmOff(); live = false;
      if (n !== want) return { ans: st + '|' + n, ctx }; item.step++; tapAnswered(); SFX.tick(); if (item.step < item.steps.length) { await sleep(FAST ? 10 : 300); return ITEM.fillBoxGame.ask(item, mode, 0); } return { ans: 'ok', ctx }; }
    draw(0, h); if (TG(2)) { ciRule(helpG(svg), 180, 230, labelText('voRule'), VO.hl, 14); await S('gen.vo.together.mul'); } else gmQ('gen.vo.q.mul', liveAt(2));
    const k = await choosePick(shuffle(item.mul.map(([t]) => [t, MX(t.replace(/\d+/g, x => MS(x)))])), item.mul[0][0], { bad: item.mul[1][0] }); gmOff(); live = false;
    if (k !== item.mul[0][0]) return { ans: 'mul|' + k, ctx }; item.step = 3; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'row') return { ok: false, err: 'voRowShort' }; if (w === 'layer') return { ok: false, err: +v < item.h ? 'voFillShort' : 'voFillOver' };
    return { ok: false, err: (item.mul.find(([t]) => t === v) || [])[1] || 'voOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) ciEq(el('g', { 'pointer-events': 'none', 'data-fillok': 1 }, c.svg), 180, 232, `${MS(String(item.w))} × ${MS(String(item.d))} × ${MS(String(item.h))} = ${MS(String(item.V))}`, VO.ok, 16); },   /* العدّ يساوي الضرب */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), G = soGeom(item.w, item.h, item.d, { s: Math.min(30, soFit(item.w, item.h, item.d, 250, 160)), cx: 180, cy: 124 });
      if (w === 'row') geoLine(m, G.P.flb[0], G.P.flb[1] + 8, G.P.blb[0], G.P.blb[1] + 8, { color: THINK_INK, w: 3, dash: '6 4' });   /* عمق الصندوق: كم صفّاً يتّسع؟ */
      else if (w === 'layer') geoLine(m, G.P.flb[0] - 10, G.P.flb[1], G.P.flt[0] - 10, G.P.flt[1], { color: THINK_INK, w: 3, dash: '6 4' });   /* ارتفاعه: كم طبقةً؟ */
      else { htLab(m, [(G.P.flb[0] + G.P.frb[0]) / 2, G.P.flb[1] + 18], MS(String(item.w)), THINK_INK, 15); htLab(m, [(G.P.frb[0] + G.P.brb[0]) / 2 + 18, (G.P.frb[1] + G.P.brb[1]) / 2 + 6], MS(String(item.d)), THINK_INK, 15); htLab(m, [G.P.flb[0] - 16, (G.P.flb[1] + G.P.flt[1]) / 2], MS(String(item.h)), THINK_INK, 15); } }   /* أبعاد الصندوق على أحرفه: أيّ حسابٍ يجمعها ضرباً؟ */
    await S(w === 'row' ? 'gen.vo.hint.row' : w === 'layer' ? 'gen.vo.hint.layer' : 'gen.vo.hint.mul'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; item.step = item.steps.length; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-vstack],[data-vcnt]').forEach(e => e.remove()); const g = el('g', { 'data-fillrv': 1 }, c.svg); voStack(g, item.w, item.d, item.h, { cy: 124 }); vbCnt(c.svg, item.V); }
    await S('gen.so.reveal.count', { noGap: true }); await S(numw(item.V), { num: true, append: true }); },
  praise: () => 'praiseCount', twin(item) { return item.twin || null; },
};

/* ---------- د2 «صندوق العدّ»: w d h، u ---------- */
const VB_UNITS = u => [[u + '3', 'ok'], [u + '2', 'voUnitSq'], [u, 'voUnitLen']];
ITEM.countBoxGame = {
  make(spec) { const { w, d, h } = spec, u = spec.u || 'cm', V = w * d * h, L = [[V, 'ok'], [w + d + h, 'voSum'], [2 * (w * d + w * h + d * h), 'voSurface'], [w * d, 'voTwo']].filter(([v], i, X) => X.findIndex(y => y[0] === v) === i).slice(0, 3);
    /*T*/if (TESTHOOK && L.length < 3) testBug('countBoxGame: خياران متطابقان');/*/T*/
    return { ...spec, u, V, nums: L, step: 0, tag: 'cbox-' + u }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const { w, d, h } = item, ctx = { svg }, host = el('g', { 'data-vstack': 1 }, svg); voStack(host, w, d, h, { cy: 124, layers: item.step >= 1 ? h : 0, dims: true });
    if (item.step === 0) { if (TG(0)) { ciRule(helpG(svg), 180, 30, labelText('voRule'), VO.hl, 14); await S('gen.vo.together.cbox'); } else gmQ(tries === 0 && item.q || 'gen.vo.q.cbox', liveAt(0));   /* الحلّ المشترك: القانون مكتوباً، والضرب للطفل */
      const np = numberPick(shuffle(item.nums.map(([v]) => v)), item.V, { west: true }), v = +(await np.p); gmOff(); live = false;
      for (let k = 1; k <= h; k++) { host.innerHTML = ''; voStack(host, w, d, h, { cy: 124, layers: k, dims: true }); svg.querySelectorAll('[data-vcnt]').forEach(e => e.remove()); vbCnt(svg, k * w * d, 62); /*T*/window.__cbox = [v, k * w * d];/*/T*/ SFX.tick(); await sleep(FAST ? 4 : 260); }   /* يمتلئ الصندوق طبقةً طبقة والعدّاد يعدّ: أيساوي حسابه؟ */
      htLab(svg, [60, 62], MS(String(v)), v === item.V ? VO.ok : SO.bad, 18).setAttribute('data-cguess', v);
      if (v !== item.V) return { ans: 'v|' + v, ctx }; item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 400); return ITEM.countBoxGame.ask(item, mode, 0); }
    vbCnt(svg, item.V, 62); if (TG(1)) { ciRule(helpG(svg), 180, 30, labelText('voUnitHint'), VO.hl, 14); await S('gen.vo.together.cunit'); } else gmQ('gen.vo.q.cunit', liveAt(1));
    const U = VB_UNITS(item.u), k = await choosePick(U.map(([x]) => [x, voU(x)]), item.u + '3', { bad: item.u + '2' }); gmOff(); live = false;
    if (k !== item.u + '3') return { ans: 'u|' + k, ctx }; item.step = 2; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|'); if (w === 'v') return { ok: false, err: (item.nums.find(([x]) => x === +v) || [])[1] || 'voOff' }; return { ok: false, err: (VB_UNITS(item.u).find(([x]) => x === v) || [])[1] || 'voUnitSq' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) htLab(el('g', { 'pointer-events': 'none', 'data-cboxok': 1 }, c.svg), [180, 236], voTxt(item.V, item.u + '3'), VO.ok, 18); },
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg); if (w === 'v') { voStack(m, item.w, item.d, item.h, { cy: 124, layers: 1, box: false, colOf: () => THINK_INK }); htLab(m, [60, 98], `${MS(String(item.w))} × ${MS(String(item.d))}`, THINK_INK, 15); }   /* الطبقة الأولى مرسومةً بعددها: كم طبقةً مثلها؟ */
      else voStack(m, item.w, item.d, item.h, { cy: 124, layers: 1, box: false, only: (i, j) => i === 0 && j === 0, colOf: () => THINK_INK }); }   /* مكعبٌ واحد: الوحدة مكعّبة */
    await S(w === 'v' ? 'gen.vo.hint.cbox' : 'gen.vo.hint.cunit'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; item.step = 2; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); ciEq(el('g', { 'pointer-events': 'none', 'data-cboxrv': 1 }, c.svg), 180, 236, `${MS(String(item.w))} × ${MS(String(item.d))} × ${MS(String(item.h))} = ${MS(String(item.V))}`, VO.ok, 16); }
    await S('gen.ci.reveal.calc', { noGap: true }); await S(voLine(item.V, item.u + '3'), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د3 «علبة الهدية الذكية»: boxes [[w h d]×3]، V العدد المطلوب ---------- */
const vbSA = ([w, h, d]) => 2 * (w * h + w * d + h * d), vbV = ([w, h, d]) => w * h * d;
ITEM.smartGiftGame = {
  make(spec) { const fit = spec.boxes.map((b, i) => vbV(b) === spec.V ? i : -1).filter(i => i >= 0), sa = spec.boxes.map(vbSA), best = fit.reduce((a, i) => sa[i] < sa[a] ? i : a, fit[0]);
    /*T*/if (TESTHOOK && (fit.length < 2 || fit.filter(i => sa[i] === sa[best]).length > 1)) testBug('smartGiftGame: علبتان على الأقلّ بالعدد، وأقلّها ورقاً واحدة');/*/T*/
    return { ...spec, fit, sa, best, step: 0, tag: 'gift-' + (fit.length === 3 ? 'all' : 'decoy') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st; const ctx = { svg };
    el('rect', { x: 20, y: 14, width: 320, height: 234, rx: 14, fill: '#fffdf6', stroke: css('--line'), 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    const X = [288, 180, 72], B = item.boxes.map(([w, h, d], i) => { const cx = X[i], R = soBox(svg, w, h, d, { s: soFit(w, h, d, 84, 96), cx, cy: 118 }); htLab(svg, [cx, 190], MX([w, h, d].map(x => MS(String(x))).join(' × ')), SO.ink, 14); return { cx, R }; });
    const on = new Set(item.on || []), marks = el('g', { 'pointer-events': 'none', 'data-giftmarks': 1 }, svg), redraw = () => { marks.innerHTML = ''; for (const i of on) el('rect', { x: X[i] - 50, y: 52, width: 100, height: 150, rx: 10, fill: 'none', stroke: VO.ok, 'stroke-width': 3 }, marks); item.on = [...on]; };
    if (item.step === 0) { if (TG(0)) { item.boxes.forEach((b, i) => htLab(helpG(svg), [X[i], 214], `${MS(String(b[0]))}×${MS(String(b[1]))}×${MS(String(b[2]))} = ؟`, VO.hl, 13)); await S('gen.vo.together.gift'); } else { const say = async () => { await S(tries === 0 && item.q || 'gen.vo.q.gift', { noGap: true }); await S(numw(item.V), { num: true, append: true }); }; say(); REPLAY_HOOK = say; REPLAY_HOOK.live = liveAt(0); }   /* الحلّ المشترك: ضرب كل علبةٍ مكتوباً */
      redraw(); const T = item.boxes.map((b, i) => { const g = el('g', { 'data-giftbox': i }, svg); el('rect', { x: X[i] - 50, y: 52, width: 100, height: 150, fill: 'transparent' }, g); return { g, k: String(i) }; });
      T.forEach(t => { t.g.style.cursor = 'pointer'; t.g.setAttribute('role', 'button'); t.g.setAttribute('tabindex', 0); t.g.setAttribute('aria-label', plain(labelText('voBox.' + (+t.k + 1)))); const tog = () => { const i = +t.k; if (on.has(i)) on.delete(i); else on.add(i); SFX.tick(); redraw(); }; t.g.onclick = tog; t.g.onkeydown = e => { if (isActKey(e)) { e.preventDefault(); tog(); } }; });
      /*T*/window.__giftFit = item.fit;/*/T*/
      const fin = rulDone(() => T.forEach(t => { t.g.onclick = null; t.g.onkeydown = null; t.g.removeAttribute('role'); }), () => on.size > 0);
      AUTO({ kind: 'gift', ok: () => { on.clear(); item.fit.forEach(i => on.add(i)); redraw(); const d = rulDoneBtn(); if (d) d.click(); }, wrong: () => { on.clear(); [0, 1, 2].filter(i => !item.fit.includes(i)).concat(item.fit.slice(0, 1)).forEach(i => on.add(i)); redraw(); const d = rulDoneBtn(); if (d) d.click(); } });
      await fin; live = false; const pick = [...on].sort().join(',');
      if (pick !== [...item.fit].sort().join(',')) return { ans: 'fit|' + pick, ctx }; item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.smartGiftGame.ask(item, mode, 0); }
    item.boxes.forEach((b, i) => { if (!item.fit.includes(i)) B[i].R.g.setAttribute('opacity', .3); });   /* ما لا يسع العدد باهت */
    if (TG(1)) { item.fit.forEach(i => htLab(helpG(svg), [X[i], 214], MS(String(item.sa[i])), VO.hl, 15)); await S('gen.vo.together.gift2'); } else gmQ('gen.vo.q.gift2', liveAt(1));   /* الحلّ المشترك: ورق كل علبةٍ مكتوباً */
    const k = +(await choosePick(item.fit.map(i => [String(i), labelText('voBox.' + (i + 1)), '<i></i>', 'gen.vo.box.' + (i + 1)]), String(item.best))); gmOff(); live = false;
    await vbPaper(svg, item, X); if (k !== item.best) return { ans: 'paper|' + k, ctx }; item.step = 2; return { ans: 'ok', ctx }; },   /* ورق كل علبةٍ عموداً: أيّها أقصر؟ */
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w] = String(s).split('|'); return { ok: false, err: w === 'fit' ? 'voFitPick' : 'voMostPaper' }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg); const X = [288, 180, 72]; if (w === 'fit') { const on = new Set(item.on || []); item.boxes.forEach((b, i) => { if (on.has(i) !== item.fit.includes(i)) el('rect', { x: X[i] - 52, y: 50, width: 104, height: 154, rx: 10, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.8, 'stroke-dasharray': '7 5' }, m); }); }   /* العلب التي أخطأ فيها حكمه: يُعيد ضربها */
      else { const k = +String(r.ans).split('|')[1]; htLab(m, [X[k], 214], MS(String(item.sa[k])), THINK_INK, 15); htLab(m, [X[item.best], 214], '؟', THINK_INK, 15); } }   /* ورق ما اختاره، وأقلّها ورقاً بلا عدده */
    await S(w === 'fit' ? 'gen.vo.hint.gift' : 'gen.vo.hint.gift2'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; item.step = 2; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); el('rect', { x: [288, 180, 72][item.best] - 52, y: 50, width: 104, height: 154, rx: 10, fill: 'none', stroke: VO.ok, 'stroke-width': 4, 'stroke-dasharray': '8 5', 'data-giftrv': 1 }, c.svg); }
    await S('gen.vo.reveal.smart'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
async function vbPaper(svg, item, X) { const g = el('g', { 'pointer-events': 'none', 'data-paper': 1 }, svg), mx = Math.max(...item.fit.map(i => item.sa[i]));
  /*T*/window.__paperN = item.fit.length;/*/T*/ for (const i of item.fit) { const H = 40 * item.sa[i] / mx; el('rect', { x: X[i] - 12, y: 244 - H, width: 24, height: H, fill: '#7fb2d9', stroke: SO.edge, 'stroke-width': 1.4 }, g); htLab(g, [X[i] + 30, 238], MS(String(item.sa[i])), SO.ink, 12); SFX.tick(); await sleep(FAST ? 4 : 220); } }
