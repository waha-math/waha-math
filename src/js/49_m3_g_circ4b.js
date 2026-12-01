/* =====================================================================
   S3-U7 «الدائرة»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «رامي الهدف» (compassAimGame): يضبط فتحة الفرجار بنصف سنتيمتر للدائرة المطلوبة، فيرسم، وتقيس المسطرة قطر ما رسمه أمام الهدف (وإن أُعطي نصف القطر: كم القطر؟)
   د2 «ساعي الخيط» (stringGame): يتوقّع طول الخيط بالقطر، ثم يلفّه حول العلبة ربعاً ربعاً فيُفرد على المسطرة، ثم يختار الحساب الذي يعطي طوله
   د3 «مهندس الحدائق» (gardenGame): السياج بالمحيط فيُمدّ حول الحديقة بطوله (يُغلق أو لا)، والبذور بالمساحة فتغطّي القرص بقدرها (وإن أُعطي القطر: نصف القطر أولاً)
   ===================================================================== */
const r1x = v => Math.round(v * 10 + 1e-9) / 10, r2x = v => Math.round(v * 100 + 1e-9) / 100;
const CA_C = [180, 138], CA_K = 18;   /* المسطرة إلى 8 سم: الفتحة بالقطر ممكنةٌ في كل جولة (المراجع A لدفعة U6/U7، 10 (ب)) */   /* مركز الهدف، وبكسلاتٌ لكل سنتيمتر */
const caPick = (L, u) => L.map(([v]) => [String(ciR(v)), ciTxt(v, u), '<i></i>', ciLine(v, u)]);
const caSay = async (q, v, u) => { await S(q, { noGap: true }); await S(ciLine(v, u), { append: true }); };
function caDiaAside(m, item) { const D = (item.d || 2 * item.r) * CA_K, x0 = 40, y = 66; geoLine(m, x0, y, x0 + D, y, { color: THINK_INK, w: 3 }); for (const x of [x0, x0 + D / 2, x0 + D]) geoLine(m, x, y - 7, x, y + 7, { color: THINK_INK, w: 2.4 }); el('path', { d: `M${x0} ${y + 12} q${D / 4} 12 ${D / 2} 0`, fill: 'none', stroke: THINK_INK, 'stroke-width': 2, 'stroke-dasharray': '4 3' }, m); }   /* القطر جانباً بطوله، ونصفه بقوسٍ تحته */
ITEM.compassAimGame = {
  make(spec) { const want = spec.r || spec.d / 2;
    /*T*/if (TESTHOOK && ((want * 2) % 1 || want > 4.5 || want < 1)) testBug('compassAimGame: فتحةٌ خارج المسطرة أو بغير نصف سنتيمتر');/*/T*/
    return { ...spec, want, step: 0, steps: spec.r ? ['open', 'dia'] : ['open'], nums: spec.r ? [[2 * spec.r, 'ok'], [spec.r, 'ciRadAsDia'], [spec.r / 2, 'ciHalfAgain']] : null, tag: 'aim-' + (spec.r ? 'r' : 'd') + (want % 1 ? '-half' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const ctx = { svg }, st = item.steps[item.step], [cx, cy] = CA_C; el('rect', { x: 20, y: 14, width: 320, height: 234, rx: 14, fill: '#fffdf6', stroke: css('--line'), 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    htLab(svg, [92, 36], `${labelText(item.r ? 'cpPart.radius' : 'cpPart.diameter')}: ${ciTxt(item.r || item.d, 'cm')}`, item.r ? CI.r : CI.d, 15).setAttribute('data-aimgiven', 1);   /* المعطى أعلى اليسار: الفرجار المضموم يرتفع فوق المركز */ for (const [r, c] of [[16, '#f6d2cc'], [8, '#e9877a']]) el('circle', { cx, cy, r, fill: c, 'pointer-events': 'none' }, svg); el('circle', { cx, cy, r: 3, fill: CI.ink, 'pointer-events': 'none' }, svg);   /* مركز الهدف */
    if (st === 'open') { const rul = rulerAt(svg, { x: cx, y: cy + 8, pxcm: CA_K, from: 0, to: 8, mm: false }), tool = el('g', { 'pointer-events': 'none' }, svg); void rul; const lab = el('text', { x: 180, y: 238, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: CPC.arc, direction: 'rtl', 'pointer-events': 'none' }, svg);
      const redraw = n => { tool.innerHTML = ''; cpCompassAt(tool, CA_C, [cx + n / 2 * CA_K, cy]); lab.textContent = `${labelText('cpOpen')} ${ciTxt(n / 2, 'cm')}`; item.nNow = n; };
      let n0 = item.nNow ?? 2; if (TG(0)) { n0 = 2 * item.want - 1; const m = helpG(svg); caDiaAside(m, item); await S('gen.ci.together.aim'); } else { const say = () => caSay(tries === 0 && item.q || (item.r ? 'gen.ci.q.aimR' : 'gen.ci.q.aim'), item.r || item.d, 'cm'); say(); REPLAY_HOOK = say; REPLAY_HOOK.live = liveAt(0); }   /* الحلّ المشترك: الفتحة على نصف سنتيمترٍ من الهدف */
      const n = await gmStep(item, n0, 2, 16, 2 * item.want, ['cpClose', 'cpOpenMore'], redraw); gmOff(); live = false; const v = n / 2;
      await drawCircleAnim(svg, CA_C, v * CA_K, CPC.arc); svg.lastElementChild.setAttribute('data-aimcirc', 1); const m = el('g', { 'pointer-events': 'none', 'data-aim': v }, svg); ctx.tool = tool; ctx.lab = lab; geoLine(m, cx - v * CA_K, cy - 3, cx + v * CA_K, cy - 3, { color: CPC.arc, w: 2.4 }); htLab(m, [cx, Math.min(cy + v * CA_K + 18, 236)], `${labelText('cpPart.diameter')} ${ciTxt(2 * v, 'cm')}`, CPC.arc, 14);   /* الدقة: المسطرة تقيس قطر ما رُسم */
      /*T*/window.__aimLab = [v, m.textContent];/*/T*/
      if (v !== item.want) return { ans: 'open|' + v, ctx };
      item.step++; tapAnswered(); SFX.tick(); if (item.step < item.steps.length) { await sleep(FAST ? 10 : 400); return ITEM.compassAimGame.ask(item, mode, 0); } return { ans: 'ok', ctx }; }
    const R = item.want * CA_K; el('circle', { cx, cy, r: R, fill: 'none', stroke: CPC.arc, 'stroke-width': 3, 'pointer-events': 'none' }, svg); geoLine(svg, cx, cy, cx + R, cy, { color: CI.r, w: 3 }); htLab(svg, [cx + R / 2, cy - 12], ciTxt(item.r, 'cm'), CI.r, 14);
    if (TG(1)) { const m = helpG(svg); geoLine(m, cx - R, cy + 3, cx + R, cy + 3, { color: THINK_INK, w: 3, dash: '6 4' }); htLab(m, [cx - R / 2, cy + 20], ciTxt(item.r, 'cm'), THINK_INK, 14); htLab(m, [cx + R / 2, cy + 20], ciTxt(item.r, 'cm'), THINK_INK, 14); await S('gen.ci.together.aimDia'); }   /* الحلّ المشترك: القطر بنصفين معدودين، والعدد للطفل */ else gmQ('gen.ci.q.aimDia', liveAt(1));   /* الحلّ المشترك: نصف القطر الثاني إلى الجهة الأخرى */
    const k = await choosePick(shuffle(caPick(item.nums, 'cm')), String(ciR(2 * item.r))); gmOff(); live = false; if (k !== String(ciR(2 * item.r))) return { ans: 'dia|' + k, ctx };
    item.step = 2; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'open') return { ok: false, err: item.d && +v === item.d || item.r && +v === 2 * item.r ? 'openIsDia' : 'openOff' };
    return { ok: false, err: (item.nums.find(([x]) => String(ciR(x)) === v) || [])[1] || 'ciOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const g = el('circle', { cx: CA_C[0], cy: CA_C[1], r: item.want * CA_K + 6, fill: 'none', stroke: CI.ok, 'stroke-width': 3, 'stroke-dasharray': '8 5', 'pointer-events': 'none', 'data-aimok': 1 }, c.svg); void g; } },   /* حلقة الهدف حول ما رُسم */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), [cx, cy] = CA_C, D = (item.d || 2 * item.r) * CA_K;
      if (w === 'open') caDiaAside(m, item);   /* القطر بطوله جانباً ونصفه معلَّم، لا على علامات المسطرة */
      else { const R = item.want * CA_K; geoLine(m, cx - R, cy, cx, cy, { color: THINK_INK, w: 3, dash: '6 4' }); } }   /* نصف القطر الثاني إلى الجهة الأخرى */
    await S(w === 'open' ? 'gen.ci.hint.aim' : 'gen.ci.hint.aimDia'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.steps[Math.min(item.step, item.steps.length - 1)]; item.step = item.steps.length; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); const m = el('g', { 'pointer-events': 'none', 'data-aimrv': 1 }, c.svg); const [cx, cy] = CA_C, R = item.want * CA_K;
      if (s0 === 'open') { c.svg.querySelectorAll('[data-aimcirc],[data-aim]').forEach(e => e.remove()); if (c.tool) { c.tool.innerHTML = ''; cpCompassAt(c.tool, CA_C, [cx + R, cy]); } if (c.lab) c.lab.textContent = `${labelText('cpOpen')} ${ciTxt(item.want, 'cm')}`; await drawCircleAnim(m, CA_C, R, CI.ok); }   /* الفرجار على الجواب ودائرة الطفل ممحوّة */
      else { geoLine(m, cx - R, cy + 3, cx + R, cy + 3, { color: CI.ok, w: 3.4 }); htLab(m, [cx, cy + 22], ciTxt(2 * item.r, 'cm'), CI.ok, 15); } }   /* القطر مرسوماً بطوله */
    if (s0 === 'open') await caSay('gen.ci.reveal.aim', item.want, 'cm'); else await caSay('gen.ci.reveal.aimDia', 2 * item.r, 'cm'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د2 «ساعي الخيط»: d القطر أو r نصف القطر ---------- */
const CS_P = [['3', 'ciP.3'], ['1', 'ciP.1'], ['2', 'ciP.2']];
function csDias(m, item) { const k = csK(item.len), x0 = 36, y = 204; for (let i = 0; i < 3; i++) geoLine(m, x0 + i * item.D * k, y, x0 + (i + 1) * item.D * k, y, { color: i % 2 ? THINK_INK : CI.d, w: 4 }); }   /* ثلاثة أقطارٍ بمقياس الخيط المفرود تحته */
ITEM.stringGame = {
  make(spec) { const D = spec.d || 2 * spec.r, len = spec.r ? r1x(6.28 * spec.r) : r1x(3.14 * D);
    const calc = spec.r ? [[`2 × 3.14 × ${spec.r}`, 'ok'], [`3.14 × ${spec.r}`, 'piNoTwo'], [`3 × ${D}`, 'piThree']] : [[`3.14 × ${D}`, 'ok'], [`3 × ${D}`, 'piThree'], [`2 × ${D}`, 'ciPred2']];
    return { ...spec, D, len, step: 0, steps: ['pred', 'wrap', 'calc'], calc, tag: 'str-' + (spec.r ? 'r' : 'd') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const st = item.steps[item.step], C = [180, 96], R = Math.min(50, item.D * 6.5), ctx = { svg, C, R }; el('rect', { x: 20, y: 14, width: 320, height: 234, rx: 14, fill: '#fffdf6', stroke: css('--line'), 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    el('circle', { cx: C[0], cy: C[1], r: R, fill: CI.can, stroke: CI.canEdge, 'stroke-width': 3, 'pointer-events': 'none' }, svg); el('circle', { cx: C[0], cy: C[1], r: R - 7, fill: 'none', stroke: CI.canEdge, 'stroke-width': 1.5, opacity: .6, 'pointer-events': 'none' }, svg);
    if (item.r) { geoLine(svg, C[0], C[1], C[0] + R, C[1], { color: CI.r, w: 3.4 }); htLab(svg, [C[0] + R / 2, C[1] - 13], ciTxt(item.r, 'cm'), CI.r, 15); } else { geoLine(svg, C[0] - R, C[1], C[0] + R, C[1], { color: CI.d, w: 3.4 }); htLab(svg, [C[0], C[1] - 13], ciTxt(item.d, 'cm'), CI.d, 15); }
    const str = el('path', { d: '', fill: 'none', stroke: CI.str, 'stroke-width': 5, 'stroke-linecap': 'round', 'pointer-events': 'none', 'data-string': 1 }, svg), wrapTo = n => str.setAttribute('d', n >= 4 ? `M${C[0] - R - 4} ${C[1]} a${R + 4} ${R + 4} 0 1 0 ${2 * R + 8} 0 a${R + 4} ${R + 4} 0 1 0 ${-2 * R - 8} 0` : n ? arcPath(C, R + 4, 270, 270 + 90 * n) : '');
    if (st === 'pred') { if (TG(0)) { const m = helpG(svg), Lp = 2 * R; [[0, 0], [1, 0], [0, 1]].forEach(([i, j]) => geoLine(m, 180 - Lp + i * (Lp + 4), 176 + j * 22, 180 - Lp + i * (Lp + 4) + Lp, 176 + j * 22, { color: (i + j) % 2 ? THINK_INK : CI.d, w: 4 }));   /* ثلاث قطعٍ بطول قطر العلبة نفسه، على سطرين */ await S('gen.ci.together.pred'); } else { const say = () => caSay(tries === 0 && item.q || (item.r ? 'gen.ci.q.predR' : 'gen.ci.q.pred'), item.r || item.d, 'cm'); say(); REPLAY_HOOK = say; REPLAY_HOOK.live = liveAt(0); }   /* الحلّ المشترك: ثلاثة أقطارٍ متتالية على السطر */
      const k = await choosePick(CS_P.map(([x, l]) => [x, labelText(l)]), '3', { bad: '1' }); gmOff(); live = false; if (k !== '3') return { ans: 'pred|' + k, ctx };
      item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 250); return ITEM.stringGame.ask(item, mode, 0); }
    if (st === 'wrap') { let n0 = item.wNow ?? 0; if (TG(1)) { n0 = 3; el('path', { d: arcPath(C, R + 4, 270 + 270, 270 + 359.9), fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, helpG(svg)); await S('gen.ci.together.wrap'); } else gmQ('gen.ci.q.wrap', liveAt(1));   /* الحلّ المشترك: ثلاثة أرباعٍ ملفوفة */
      const n = await gmStep(item, n0, 0, 4, 4, ['ciUnwrap', 'ciWrap'], n => { wrapTo(n); item.wNow = n; }); gmOff(); live = false;
      if (n < 4) return { ans: 'wrap|' + n, ctx }; str.remove(); (await ciUnroll(svg, C, R + 4, item.len, { y: 190, k: csK(item.len) })).setAttribute('data-strun', 1); item.step = 2; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 500); return ITEM.stringGame.ask(item, mode, 0); }   /* الخيط يُفرد على المسطرة: هذا المحيط مقيساً */
    csStatic(svg, item.len, 190);   /* الخيط مفروداً كما قاسه */
    if (TG(2)) { const m = helpG(svg); csDias(m, item); if (item.r) ciRule(m, 180, 36, `${labelText('cpPart.diameter')} = ${MS('2')} × ${MS(String(item.r))} = ${MS(String(item.D))}`, CI.think, 15); await S('gen.ci.together.scalc'); } else gmQ('gen.ci.q.scalc', liveAt(2));   /* الحلّ المشترك: الأقطار الثلاثة تحت الخيط، وخيارٌ أقلّ (ولا حرف عربي في ciEq) */   /* الحلّ المشترك: القطر من نصفه، أو «نحو ثلاثة أضعافه» */
    const kk = await choosePick(shuffle(item.calc.filter((x, i) => !(TG(2) && i === 2)).map(([t]) => [t, t.replace(/ /g, '\u00a0')])), item.calc[0][0], { bad: item.calc[1][0] }); gmOff(); live = false; if (kk !== item.calc[0][0]) return { ans: 'calc|' + kk, ctx };
    item.step = 3; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'pred') return { ok: false, err: v === '1' ? 'ciPredOne' : 'ciPred2' }; if (w === 'wrap') return { ok: false, err: 'ciWrapShort' };
    return { ok: false, err: (item.calc.find(([t]) => t === v) || [])[1] || 'ciOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) ciEq(el('g', { 'pointer-events': 'none', 'data-strok': 1 }, c.svg), 180, 28, `${item.calc[0][0]} = ${MS(String(item.len))}`, CI.ok, 17); },   /* الحساب يساوي الخيط */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), { C, R } = c;
      if (w === 'pred') { el('circle', { cx: C[0], cy: C[1], r: R + 4, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.4, 'stroke-dasharray': '6 4' }, m); geoLine(m, C[0] - R, C[1] + 4, C[0] + R, C[1] + 4, { color: THINK_INK, w: 3 }); }   /* الحافّة كلّها والقطر عرضها: أيّهما أطول بكثير؟ */
      else if (w === 'wrap') { const a = 90 * (item.wNow || 0); if (a < 360) el('path', { d: arcPath(C, R + 4, 270 + a, 270 + 359.9), fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, m); }   /* ما بقي من الحافّة بلا خيط */
      else csDias(m, item); }   /* الخيط المفرود فوق ثلاثة أقطارٍ بطولها الحقيقي: الزائد ظاهر */
    await S(w === 'pred' ? 'gen.ci.hint.pred' : w === 'wrap' ? 'gen.ci.hint.wrap' : item.r ? 'gen.ci.hint.scalcR' : 'gen.ci.hint.scalc'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; item.step = 3; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); if (!c.svg.querySelector('[data-strout]') && !c.svg.querySelector('[data-strun]')) { const s = c.svg.querySelector('[data-string]'); if (s) s.remove(); await ciUnroll(c.svg, c.C, c.R + 4, item.len, { y: 190, k: csK(item.len) }); } ciEq(el('g', { 'pointer-events': 'none', 'data-strrv': 1 }, c.svg), 180, 28, `${item.calc[0][0]} = ${MS(String(item.len))}`, CI.ok, 17); }
    if (s0 === 0) await S('gen.ci.reveal.pred'); else await caSay('gen.ci.reveal.calc', item.len, 'cm'); },   /* كشف التوقّع بالتوقّع (المراجع A، 15 (د)) */
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د3 «مهندس الحدائق»: r أو d بالمتر ---------- */
const CG_R = 66, CG_C = [180, 120];
ITEM.gardenGame = {
  make(spec) { const r = spec.r || spec.d / 2, P = r1x(6.28 * r), A = r2x(3.14 * r * r), u = spec.u || 'm';
    const fence = r >= 10 ? [[P, 'ok'], [A, 'perimArea'], [r1x(12.56 * r), 'ciDoubleD']] : [[P, 'ok'], [A, 'perimArea'], [r1x(3.14 * r), 'piNoTwo']], seeds = r >= 10 && 2 * A < 1000 ? [[A, 'ok'], [P, 'areaPerim'], [r2x(6.28 * r * r), 'areaDiaOnce']] : [[A, 'ok'], [P, 'areaPerim'], [r2x(3.14 * r), 'areaOneR']],   /* رتبة الجواب تتغيّر بين الجولات (المراجع B، 13) */ rad = spec.d ? [[r, 'ok'], [spec.d, 'ciDiaAsRad'], [2 * spec.d, 'ciDoubleDia']] : null;
    /*T*/if (TESTHOOK && [fence, seeds, rad].filter(Boolean).some(L => new Set(L.map(([v]) => String(ciR(v)))).size < 3)) testBug('gardenGame: خياران متطابقان');/*/T*/
    return { ...spec, rr: r, P, A, u, fence, seeds, rad, step: 0, steps: spec.d ? ['rad', 'fence', 'seeds'] : ['fence', 'seeds'], tag: 'garden-' + (spec.d ? 'd' : 'r') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const st = item.steps[item.step], [cx, cy] = CG_C, ctx = { svg }; el('rect', { x: 20, y: 14, width: 320, height: 234, rx: 14, fill: '#fffdf6', stroke: css('--line'), 'stroke-width': 2, 'pointer-events': 'none' }, svg);
    el('circle', { cx, cy, r: CG_R, fill: '#e9dcc0', stroke: CI.edge, 'stroke-width': 2, 'pointer-events': 'none', 'data-soil': 1 }, svg); ctx.grass = el('g', { 'pointer-events': 'none', 'data-grass': 1 }, svg); ctx.fence = el('g', { 'pointer-events': 'none', 'data-fence': 1 }, svg);
    if (item.step > (item.d ? 1 : 0)) cgFence(ctx.fence, 1);   /* السياج مبنيّاً بعد خطوته */
    const showR = item.step > 0 || !item.d; if (showR) { geoLine(svg, cx, cy, cx + CG_R, cy, { color: CI.r, w: 3.4 }); htLab(svg, [cx + CG_R / 2, cy - 13], ciTxt(item.rr, item.u), CI.r, 15); } else { geoLine(svg, cx - CG_R, cy, cx + CG_R, cy, { color: CI.d, w: 3.4 }); htLab(svg, [cx, cy - 13], ciTxt(item.d, item.u), CI.d, 15); }
    el('circle', { cx, cy, r: 3.5, fill: CI.ink, 'pointer-events': 'none' }, svg);
    const L = item[st], want = L[0][0], unit = st === 'seeds' ? item.u + '2' : item.u, qid = { rad: 'gen.ci.q.grad', fence: 'gen.ci.q.gfence', seeds: 'gen.ci.q.gseeds' }[st];
    if (TG(item.step)) { const m = helpG(svg); ciEq(m, 180, 36, st === 'rad' ? `${item.d} ÷ 2` : st === 'fence' ? `2 × 3.14 × ${item.rr}` : `3.14 × ${item.rr} × ${item.rr}`, CI.think, 16); await S({ rad: 'gen.ci.together.grad', fence: 'gen.ci.together.gfence', seeds: 'gen.ci.together.gseeds' }[st]); }   /* الحلّ المشترك: الحساب مكتوباً، والناتج للطفل */
    else { const say = () => tries === 0 && item.step === 0 && item.q ? caSay(item.q, item.d || item.rr, item.u) : S(qid); say(); REPLAY_HOOK = say; REPLAY_HOOK.live = liveAt(item.step); }
    const k = await choosePick(shuffle(caPick(L, unit)), String(ciR(want)), { bad: String(ciR(L[1][0])) }); gmOff(); live = false; const v = +k;
    if (st === 'fence') await cgFenceRun(ctx.fence, v / item.P); else if (st === 'seeds') await cgSeedRun(ctx.grass, v / item.A);   /* السياج بطوله: يُغلق أو لا؛ والبذور بقدرها: تغطّي أو لا */
    if (String(ciR(v)) !== String(ciR(want))) return { ans: st + '|' + k, ctx };
    item.step++; tapAnswered(); SFX.tick(); if (item.step < item.steps.length) { await sleep(FAST ? 10 : 450); return ITEM.gardenGame.ask(item, mode, 0); } return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|'); return { ok: false, err: (item[w].find(([x]) => String(ciR(x)) === v) || [])[1] || 'ciOff' }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), [cx, cy] = CG_C;
      if (w === 'rad') geoLine(m, cx - CG_R, cy + 5, cx, cy + 5, { color: THINK_INK, w: 3, dash: '6 4' });   /* نصف القطر: من الحافّة إلى المركز */
      else { const f = +String(r.ans).split('|')[1] / (w === 'fence' ? item.P : item.A);   /* ما اختاره الطفل: الفتحة الباقية أو الزائد */
        if (w === 'fence') { if (f < 1) el('path', { d: arcPath(CG_C, CG_R + 9, 270 + 360 * f, 270 + 359.9), fill: 'none', stroke: THINK_INK, 'stroke-width': 3.4, 'stroke-dasharray': '6 4' }, m); else el('path', { d: arcPath(CG_C, CG_R + 18, 270, 270 + Math.min(359.9, 360 * (f - 1))), fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, m); }
        else { if (f < 1) { const P = angP(CG_C, 90 - 360 * f, CG_R - 2), Q = angP(CG_C, 90, CG_R - 2); el('path', { d: `M${cx} ${cy} L${P[0]} ${P[1]} A${CG_R - 2} ${CG_R - 2} 0 ${f < .5 ? 1 : 0} 1 ${Q[0]} ${Q[1]}Z`, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '6 4' }, m); } else el('rect', { x: 282, y: 192, width: 36, height: 42, rx: 6, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '5 4' }, m); } } }
    await S(w === 'rad' ? 'gen.ci.hint.grad' : w === 'fence' ? 'gen.ci.hint.gfence' : 'gen.ci.hint.gseeds'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.steps[Math.min(item.step, item.steps.length - 1)]; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); if (s0 === 'rad') geoLine(c.svg, CG_C[0] - CG_R, CG_C[1] + 6, CG_C[0], CG_C[1] + 6, { color: CI.ok, w: 4 });   /* نصف القطر أخضر بطوله (المراجع B، 15) */ if (s0 === 'fence') { c.fence.innerHTML = ''; await cgFenceRun(c.fence, 1); } else if (s0 === 'seeds') { c.grass.innerHTML = ''; await cgSeedRun(c.grass, 1); } c.svg.setAttribute('data-gardenrv', s0); }
    item.step = item.steps.length; const v = s0 === 'rad' ? item.rr : s0 === 'fence' ? item.P : item.A; await caSay('gen.ci.reveal.calc', v, s0 === 'seeds' ? item.u + '2' : item.u); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
function cgFence(g, f) { const [cx, cy] = CG_C, a1 = 360 * Math.min(1, f); if (a1 > 0) el('path', { d: a1 >= 359.9 ? `M${cx - CG_R - 9} ${cy} a${CG_R + 9} ${CG_R + 9} 0 1 0 ${2 * CG_R + 18} 0 a${CG_R + 9} ${CG_R + 9} 0 1 0 ${-2 * CG_R - 18} 0` : arcPath(CG_C, CG_R + 9, 270, 270 + a1), fill: 'none', stroke: CI.fence, 'stroke-width': 3 }, g);
  for (let a = 0; a < a1; a += 15) { const P = angP(CG_C, 90 - a, CG_R + 5), Q = angP(CG_C, 90 - a, CG_R + 13); geoLine(g, P[0], P[1], Q[0], Q[1], { color: CI.fence, w: 3 }); }
  if (f > 1.02) { const t = el('g', {}, g); el('circle', { cx: 300, cy: 214, r: 13, fill: '#d9b48a', stroke: CI.fence, 'stroke-width': 2.4 }, t); el('circle', { cx: 300, cy: 214, r: 5, fill: 'none', stroke: CI.fence, 'stroke-width': 2 }, t); }   /* سياجٌ زائد: لفّةٌ باقية */
  else if (f < .98) { const P = angP(CG_C, 90 - a1, CG_R + 9), Q = angP(CG_C, 90, CG_R + 9); for (const X of [P, Q]) el('circle', { cx: X[0], cy: X[1], r: 6, fill: 'none', stroke: CI.bad, 'stroke-width': 2.6 }, g); } }   /* ناقص: فتحةٌ بين الطرفين */
async function cgFenceRun(g, f) { const N = FAST ? 2 : 18; for (let i = RM ? N : 1; i <= N; i++) { g.innerHTML = ''; cgFence(g, Math.min(f, 1) * i / N + (i === N && f > 1 ? f - 1 : 0)); if (i < N) await sleep(FAST ? 4 : 40); } }
function cgSeed(g, f) { const [cx, cy] = CG_C, a1 = 360 * Math.min(1, f); if (a1 >= 359.9) el('circle', { cx, cy, r: CG_R - 2, fill: '#9fd38a' }, g); else if (a1 > 0) { const P = angP(CG_C, 90, CG_R - 2), Q = angP(CG_C, 90 - a1, CG_R - 2); el('path', { d: `M${cx} ${cy} L${P[0]} ${P[1]} A${CG_R - 2} ${CG_R - 2} 0 ${a1 > 180 ? 1 : 0} 1 ${Q[0]} ${Q[1]}Z`, fill: '#9fd38a' }, g); }
  if (f > 1.02) { el('rect', { x: 286, y: 196, width: 28, height: 34, rx: 6, fill: '#e3c27a', stroke: '#8a6a1e', 'stroke-width': 2 }, g); } }   /* بذورٌ زائدة في كيسٍ باقٍ */
async function cgSeedRun(g, f) { const N = FAST ? 2 : 16; for (let i = RM ? N : 1; i <= N; i++) { g.innerHTML = ''; cgSeed(g, Math.min(f, 1) * i / N + (i === N && f > 1 ? f - 1 : 0)); if (i < N) await sleep(FAST ? 4 : 45); } }
const csK = len => Math.min(11, 262 / Math.ceil(len));   /* المسطرة بإطارها داخل الورقة */
function csStatic(svg, len, y) { const g = el('g', { 'pointer-events': 'none', 'data-strout': 1 }, svg), x0 = 36, k = csK(len), rul = rulerAt(g, { x: x0, y: y + 6, pxcm: k, from: 0, to: Math.ceil(len), mm: false });
  for (const [v, t] of Object.entries(rul.labels)) if (+v % (k < 16 ? 5 : 1)) t.remove(); geoLine(g, x0, y, x0 + len * k, y, { color: CI.str, w: 5 }); el('circle', { cx: x0 + len * k, cy: y, r: 5, fill: CI.str }, g); labFit(htLab(g, [x0 + len * k, y - 18], ciTxt(len, 'cm'), CI.str, 15)); return g; }   /* كما يتركه ciUnroll */
