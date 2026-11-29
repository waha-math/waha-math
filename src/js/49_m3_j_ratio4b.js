/* =====================================================================
   S3-U10 «النسبة والتكبير ومقياس الرسم»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «وصفة الفرقة» (bandRecipeGame): الوصفة جدولٌ «أعضاء : تمر»؛ يضيف دفعاتٍ من الأعضاء حتى تمتلئ أماكن الفرقة، أو يقسم الوصفة أقساماً متساوية، ثم يحسب التمر
   د2 «عدسة المكبّر» (lensGame): يضبط معامل العدسة فيكبر الشكل من ركنه وأطواله مكتوبة، حتى يملأ الإطار، ثم مساحته؛ والثالثة: المعامل من المساحة المطلوبة، ثم كم نسخةً تغطّيه
   د3 «خريطة المدينة» (cityMapGame): بمقياس ١ سم : ١٠ م، يضع المبنى على الخريطة أو يقيس الطريق بالمسطرة، ثم الوحدة أو الطول الحقيقي
   ===================================================================== */

/* ---------- د1 «وصفة الفرقة»: a b (الوصفة: أعضاء وتمر)، c أعضاء الفرقة الجديدة ---------- */
const RB = { slot: '#4f6d80', over: SO.bad, frame: '#b9a46e' }, RB_GAP = 10, RB_Y = 156, RB_YT = 108, RB_YD = 200;
const rbGcd = (x, y) => y ? rbGcd(y, x % y) : x;
function rbPerson(g, x, y, col, dash) { const o = dash ? { fill: 'none', stroke: col, 'stroke-width': 2, 'stroke-dasharray': '3 2' } : { fill: col, stroke: 'none' };
  el('circle', { cx: x, cy: y - 10, r: 5.6, ...o }, g); el('path', { d: `M${x - 7.5} ${y + 9} Q${x} ${y - 8} ${x + 7.5} ${y + 9} Z`, ...o }, g); }   /* أكبر (المراجع B لدفعة U10، 10 (ب)) */
function rbDate(g, x, y, dash) { el('ellipse', { cx: x, cy: y, rx: 4, ry: 6.2, fill: dash ? 'none' : '#8a4b1f', stroke: dash ? THINK_INK : '#5a2e10', 'stroke-width': 1.4, 'stroke-dasharray': dash ? '3 2' : null }, g); }
/* صفٌّ من اليمين بمجموعاتٍ أحجامها sizes، بينها فراغ؛ s ثابتةٌ في البند فلا يتحرّك الصفّ وهو يُضبط */
function rbXs(sizes, s) { const X = []; let x = 324 - s / 2; sizes.forEach((z, j) => { for (let i = 0; i < z; i++) { X.push(x); x -= s; } x -= RB_GAP; }); return X; }
const rbS = (n, groups) => Math.min(17, (300 - RB_GAP * Math.max(groups - 1, 0)) / n);
const rbSizes = (n, z) => Array.from({ length: Math.ceil(n / z) }, (v, j) => Math.min(z, n - j * z));
const rbSplit = (a, n) => Array.from({ length: n }, (v, j) => Math.floor(a / n) + (j < a % n ? 1 : 0));
/* إطار مجموعةٍ من i0 إلى i1 (حول الشخص ومكانه) */
function rbFrame(g, X, i0, i1, s, y, col, dash) { const xr = X[i0] + s / 2 + 2, xl = X[i1] - s / 2 - 2; return el('rect', { x: xl, y: y - 23, width: xr - xl, height: 37, rx: 8, fill: 'none', stroke: col, 'stroke-width': dash ? 2.4 : 1.6, 'stroke-dasharray': dash ? '6 4' : null }, g); }
/* التمر تحت المجموعة من i0 إلى i1 */
function rbDates(g, X, i0, i1, d, dash) { const xr = X[i0], xl = X[i1], w = Math.min(11, Math.max(xr - xl, 10) / Math.max(d - 1, 1)), mid = (xr + xl) / 2; for (let i = 0; i < d; i++) rbDate(g, mid + (i - (d - 1) / 2) * w, RB_YD, dash); }
/* الجدول: صفّا «أعضاء الفرقة» و«حبّات التمر» من اليمين، وعمودٌ لكل نسبة؛ null خانةٌ ناقصة */
function rbTable(g, cols) { const hw = 96, cw = 46, x1 = 334, y0 = 22, rh = 26;
  [0, 1].forEach(r => { const y = y0 + r * rh; el('rect', { x: x1 - hw, y, width: hw, height: rh, fill: r ? '#fdf1e2' : '#e8f1fb', stroke: RA.ink, 'stroke-width': 1.4 }, g);
    const t = el('text', { x: x1 - 6, y: y + 18, 'text-anchor': 'start', 'font-size': 12.5, 'font-weight': 800, fill: r ? RA.b : RA.a, direction: 'rtl' }, g); t.textContent = raLab('band', r ? 'b' : 'a'); });
  const cells = cols.map((c, i) => { const xr = x1 - hw - i * cw; return [0, 1].map(r => { const y = y0 + r * rh, miss = c[r] == null;
    el('rect', { x: xr - cw, y, width: cw, height: rh, fill: miss ? '#fff6d8' : '#fff', stroke: RA.ink, 'stroke-width': 1.4 }, g);
    const t = el('text', { x: xr - cw / 2, y: y + 19, 'text-anchor': 'middle', 'font-size': 17, 'font-weight': 800, fill: miss ? RA.hl : r ? RA.b : RA.a, 'data-rbcell': `${i}.${r}` }, g); t.textContent = miss ? '؟' : MS(String(c[r])); return t; }); });
  return { cells, cx: i => x1 - hw - (i + .5) * cw, y0, rh }; }
function rbCount(svg, key, n) { svg.querySelectorAll('[data-rbcnt]').forEach(e => e.remove()); const t = el('text', { x: 180, y: 240, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: RA.a, direction: 'rtl', 'pointer-events': 'none', 'data-rbcnt': n }, svg); t.textContent = `${labelText(key)} ${MS(String(n))}`; return t; }
/* الفرقة الجديدة كما تُبنى: K مجموعة من z، وتمر d تحت كلٍّ منها (dash: مقطّعاً) */
function rbBand(g, K, z, d, o = {}) { const sizes = Array(K).fill(z), s = rbS(K * z, K), X = rbXs(sizes, s); let i0 = 0;
  sizes.forEach((q, j) => { rbFrame(g, X, i0, i0 + q - 1, s, RB_Y, RB.frame); for (let i = i0; i < i0 + q; i++) rbPerson(g, X[i], RB_Y, RA.a); if (d != null && (o.dates ?? true) && !(o.skipLast && j === K - 1)) rbDates(g, X, i0, i0 + q - 1, d); else if (o.skipLast && j === K - 1) rbDates(g, X, i0, i0 + q - 1, d, true); i0 += q; });
  return { X, s }; }
ITEM.bandRecipeGame = {
  make(spec) { const { a, b, c } = spec, ans = b * c / a; let steps, g = 1, u = a, k = 1;
    if (c > a && c % a === 0) { steps = ['batch', 'qty']; k = c / a; }
    else if (c < a && a % c === 0) { steps = ['split', 'qty']; g = a / c; u = c; }
    else { u = rbGcd(a, c); g = a / u; k = c / u; steps = ['unit', 'batch', 'qty']; }   /* التركيب: القسم الذي يبني الفرقة دفعاتٍ كاملة، ثم الدفعات */
    const ub = b / g, ch = [[ans, 'ok'], [b + (c - a), c < a ? 'rbSub' : 'raAdd'], steps[0] === 'unit' ? [b * k, 'raSkipDiv'] : [b, 'raOneSide']];   /* في القسمة طرحٌ لا جمع (المراجع A لدفعة U10، 5 (ب)) */
    const evenQ = v => rbSplit(a, v).every(q => q === Math.ceil(a / v)), topN = steps[0] === 'split' ? Math.max(c, a) : steps[0] === 'unit' ? Math.max(c, ...Array.from({ length: Math.min(4, a) }, (x, i) => i + 1).filter(evenQ).map(v => Math.ceil(c / (a / v)) * (a / v))) : c;   /* صفّ الأماكن يسع قسم الطفل أو دفعاته كلّها (المستوى الثاني) */
    /*T*/if (TESTHOOK && (!Number.isInteger(ans) || !Number.isInteger(ub) || new Set(ch.map(x => x[0])).size < 3 || ch.some(x => x[0] <= 0))) testBug('bandRecipeGame: تمرٌ بكسر أو خيارٌ مكرّر');/*/T*/
    return { ...spec, ans, steps, g, u, k, ub, ch, topN, step: 0, tag: 'band-' + steps[0] }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const { a, b, c } = item, st = item.steps[item.step], unitDone = item.steps[0] === 'unit' && item.step > 0, ctx = { svg, st };
    const cols = [[a, b], ...(unitDone ? [[item.u, item.ub]] : []), [c, null]], T = rbTable(el('g', { 'pointer-events': 'none', 'data-rbtab': 1 }, svg), cols); ctx.T = T; ctx.ci = cols.length - 1;
    const host = el('g', { 'pointer-events': 'none', 'data-rbrow': 1 }, svg);
    if (st === 'batch') { const z = item.u, want = item.k, hi = want + 1, N = Math.max(hi * z, c), s = rbS(N, Math.ceil(N / z)), X = rbXs(rbSizes(N, z), s); Object.assign(ctx, { X, s, z });
      const redraw = n => { host.innerHTML = ''; for (let i = 0; i < c; i++) rbPerson(host, X[i], RB_Y, RB.slot, true);   /* أماكن الفرقة الجديدة */
        for (let j = 0; j < n; j++) rbFrame(host, X, j * z, j * z + z - 1, s, RB_Y, RB.frame); for (let i = 0; i < n * z; i++) rbPerson(host, X[i], RB_Y, i < c ? RA.a : RB.over); rbCount(svg, 'rbNow', n * z); item.bNow = n; };
      let n0 = item.bNow ?? 1; if (TG(item.step)) { n0 = want - 1; const m = helpG(svg); rbFrame(m, X, n0 * z, n0 * z + z - 1, s, RB_Y, THINK_INK, true); ciEq(m, 180, 104, `${MS(String(z))} × ؟ = ${MS(String(c))}`, THINK_INK, 15); await S('gen.rb.together.batch'); }   /* والضرب بلا عدد الدفعات: أقوى من الثاني (المراجع A، 7) */   /* الحلّ المشترك: دفعةٌ واحدة باقية، مكانها محاط */
      else gmQ(item.step === 0 && tries === 0 && item.q || 'gen.rb.q.batch', liveAt(item.step));
      const n = await gmStep(item, n0, 1, hi, want, ['rbLess', 'rbMore'], redraw, { atLeast: true, icons: [gmIco(false), gmIco(true)] }); gmOff(); live = false;   /* «تمّ» قبل أوّل ضغطةٍ لا يُحسب (المراجع A، 9) */
      if (n !== want) return { ans: 'batch|' + n, ctx }; item.step++; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.bandRecipeGame.ask(item, mode, 0); }
    if (st === 'split' || st === 'unit') { const want = item.g, hi = Math.min(st === 'unit' ? 4 : 6, a), s = rbS(a, hi), sT = rbS(item.topN, 1), XT = rbXs([c], sT), top = el('g', { 'pointer-events': 'none', 'data-rbtarget': 1 }, svg); Object.assign(ctx, { XT, sT });
      for (let i = 0; i < c; i++) rbPerson(top, XT[i], RB_YT, RB.slot, true);   /* أماكن الفرقة الجديدة فوق، والوصفة كلّها تحت */
      const redraw = n => { host.innerHTML = ''; const sz = rbSplit(a, n), X = rbXs(sz, s), even = sz.every(q => q === sz[0]); let i0 = 0;
        sz.forEach(q => { rbFrame(host, X, i0, i0 + q - 1, s, RB_Y, even ? RB.frame : RB.over); htLab(host, [(X[i0] + X[i0 + q - 1]) / 2, RB_Y + 31], MS(String(q)), even ? RA.ink : RB.over, 14); for (let i = i0; i < i0 + q; i++) rbPerson(host, X[i], RB_Y, RA.a); i0 += q; });
        rbCount(svg, 'rbParts', n); item.gNow = n; ctx.X = X; };
      let n0 = item.gNow ?? 1; if (TG(item.step)) { n0 = want - 1; const m = helpG(svg), X = rbXs(rbSplit(a, want), s); rbFrame(m, X, 0, a / want - 1, s, RB_Y, THINK_INK, true); await S(st === 'unit' ? 'gen.rb.together.unit' : 'gen.rb.together.split'); }   /* الحلّ المشترك: القسم المطلوب محاطٌ في الوصفة */
      else gmQ(item.step === 0 && tries === 0 && item.q || (st === 'unit' ? 'gen.rb.q.unit' : 'gen.rb.q.split'), liveAt(item.step));
      const n = await gmStep(item, n0, 1, hi, want, ['rbFewer', 'rbMoreParts'], redraw, { atLeast: true, icons: [gmIco(false), gmIco(true)] })   /* «+» و«−» لا سهمان: الصفّ ينمو من اليمين إلى اليسار (المراجع B، 10 (أ)) */; gmOff(); live = false;
      if (n !== want) return { ans: st + '|' + n, ctx }; item.step++; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.bandRecipeGame.ask(item, mode, 0); }
    /* التمر: الفرقة الجديدة مبنيّةً، وتمرها مخفيّ حتى يُجاب */
    const K = item.steps.includes('batch') ? item.k : 1, z = K === 1 ? c : item.u, B = rbBand(host, K, z, null); Object.assign(ctx, B, { K, z });
    if (TG(item.step)) { const m = helpG(svg); if (K > 1) rbBand(m, K, z, item.ub, { skipLast: true });   /* الحلّ المشترك: تمر الدفعات إلا آخرها */
      else { const X = rbXs([item.b], rbS(item.b, 1)); for (let i = 0; i < item.b; i++) rbDate(m, X[i], RB_YD, true); ciEq(m, 180, 236, `${MS(String(item.b))} ÷ ${MS(String(item.g))} = ؟`, THINK_INK, 15); }   /* أو تمر الوصفة كلّه والقسمة مكتوبةً بلا ناتجها */
      await S(K > 1 ? 'gen.rb.together.qty' : 'gen.rb.together.qtyDiv'); }
    else gmQ(item.step === 0 && tries === 0 && item.q || 'gen.rb.q.qty', liveAt(item.step));
    const np = numberPick(shuffle(item.ch.map(([v]) => v)), item.ans), v = +(await np.p); gmOff(); live = false;
    const cell = T.cells[ctx.ci][1]; cell.textContent = MS(String(v)); cell.setAttribute('fill', v === item.ans ? RA.ok : SO.bad); cell.setAttribute('data-rbguess', v);
    if (v !== item.ans) return { ans: 'qty|' + v, ctx }; tapAnswered();   /* أُجيب: «أعد الجملة» لا تعيد السؤال والتمر يوضع (المراجع B، 9) */
    const dg = el('g', { 'pointer-events': 'none', 'data-rbdates': 1 }, svg); let i0 = 0; for (let j = 0; j < K; j++) { rbDates(dg, B.X, i0, i0 + z - 1, item.ub); i0 += z; SFX.tick(); await sleep(FAST ? 4 : 240); }   /* التمر يوضع دفعةً دفعة: أيساوي الحساب؟ */
    item.step = item.steps.length; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'batch') return { ok: false, err: +v < item.k ? 'rbBatchShort' : 'rbBatchOver' };
    if (w === 'split' || w === 'unit') { const sz = rbSplit(item.a, +v); return { ok: false, err: sz.some(q => q !== sz[0]) ? 'rbSplitUneven' : w === 'split' ? 'rbSplitOff' : 'rbUnitOff' }; }   /* أقسامٌ غير متساوية، أو متساويةٌ بغير الفرقة (المراجع A، 5 (أ)) */
    return { ok: false, err: (item.ch.find(([x]) => x === +v) || [])[1] || 'raOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) ciEq(el('g', { 'pointer-events': 'none', 'data-rbok': 1 }, c.svg), 180, 96, `${MS(String(item.a))} : ${MS(String(item.b))} = ${MS(String(item.c))} : ${MS(String(item.ans))}`, RA.ok, 15); },   /* النسبتان متكافئتان مكتوبتين */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (w === 'batch') { const n = +v; if (n < item.k) rbFrame(m, c.X, n * c.z, n * c.z + c.z - 1, c.s, RB_Y, THINK_INK, true);   /* دفعةٌ أخرى مكانها هنا */
        else geoLine(m, c.X[item.c] + c.s / 2, RB_Y - 22, c.X[item.c] + c.s / 2, RB_Y + 14, { color: THINK_INK, w: 3, dash: '5 4' }); }   /* آخر أماكن الفرقة: ما بعده زائد */
      else if (w === 'split' || w === 'unit') { const sz = rbSplit(item.a, +v);
        if (sz.some(q => q !== sz[0])) { const X = c.X, s = rbS(item.a, Math.min(item.steps[0] === 'unit' ? 4 : 6, item.a)); let i0 = 0; sz.forEach(q => { if (q !== sz[0]) rbFrame(m, X, i0, i0 + q - 1, s, RB_Y, THINK_INK, true); i0 += q; }); }   /* غير المتساوية: الأقسام التي تخالف الأوّل محاطة */
        else { const q = sz[0], n = w === 'split' ? q : Math.ceil(item.c / q) * q, X = rbXs([n], c.sT); for (let i = 0; i < n; i++) rbPerson(m, X[i], RB_YT, i < item.c ? THINK_INK : RB.over, true); for (let i0 = 0; i0 < n; i0 += q) rbFrame(m, X, i0, i0 + q - 1, c.sT, RB_YT, THINK_INK, true); } }   /* قسمه بأشخاصه على الأماكن (أو دفعاته منه): ما زاد عنها أحمر، وما نقص فارغ (المراجع A، 6) */
      else { const T = c.T, x0 = T.cx(0), x1 = T.cx(c.ci), y = T.y0 + 2 * T.rh + 14; if (item.steps[0] === 'unit') { const xu = T.cx(1); ciEq(m, (xu + x1) / 2, y + 22, `× ${MS(String(item.k))}`, THINK_INK, 15); geoLine(m, xu - 10, y - 8, x1 + 12, y - 8, { color: THINK_INK, w: 2.4 }); geoArrow(m, x1 + 12, y - 8, 180, THINK_INK, 6); }
        else { ciEq(m, (x0 + x1) / 2, y + 22, `${item.c > item.a ? '×' : '÷'} ${MS(String(item.c > item.a ? item.k : item.g))}`, THINK_INK, 15); geoLine(m, x0 - 10, y - 8, x1 + 12, y - 8, { color: THINK_INK, w: 2.4 }); geoArrow(m, x1 + 12, y - 8, 180, THINK_INK, 6); } } }   /* ما فُعل بالأعضاء مكتوبٌ تحت الجدول: يُفعل بالتمر */
    await S('gen.rb.hint.' + ((w === 'split' || w === 'unit') && (() => { const sz = rbSplit(item.a, +v); return sz.some(q => q !== sz[0]); })() ? 'uneven' : w || 'qty')); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, st = c && c.st || 'qty'; item.step = item.steps.length;   /* الكشف بالخطوة التي أُخفقت: الدفعات، أو الأقسام، أو التمر */
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-rbrow],[data-rbcnt],[data-rbdates]').forEach(e => e.remove()); const g = el('g', { 'pointer-events': 'none', 'data-rbrv': st }, c.svg);
      if (st === 'batch') { rbBand(g, item.k, item.u, null); rbCount(c.svg, 'rbBatches', item.k); }   /* المكتوب يقول ما يُقال: عدد الدفعات (المراجع A، 11 (و)) */
      else if (st === 'split' || st === 'unit') { const sz = rbSplit(item.a, item.g), X = rbXs(sz, rbS(item.a, item.g)); let i0 = 0; sz.forEach(q => { rbFrame(g, X, i0, i0 + q - 1, rbS(item.a, item.g), RB_Y, RA.ok); htLab(g, [(X[i0] + X[i0 + q - 1]) / 2, RB_Y + 31], MS(String(q)), RA.ok, 14); for (let i = i0; i < i0 + q; i++) rbPerson(g, X[i], RB_Y, RA.a); i0 += q; }); rbCount(c.svg, 'rbParts', item.g); }
      else { c.svg.querySelectorAll('[data-rbtarget]').forEach(e => e.remove()); const K = item.steps.includes('batch') ? item.k : 1; rbBand(g, K, K === 1 ? item.c : item.u, item.ub); const cell = c.T && c.T.cells[c.ci][1]; if (cell) { cell.textContent = MS(String(item.ans)); cell.setAttribute('fill', RA.ok); } } }
    if (st === 'batch') { await S('gen.rb.reveal.batch', { noGap: true }); await S(numw(item.k), { num: true, append: true }); }
    else if (st === 'split' || st === 'unit') { await S('gen.rb.reveal.split', { noGap: true }); await S(numw(item.g), { num: true, append: true }); }
    else { await S('gen.rb.reveal', { noGap: true }); await S(numw(item.ans), { num: true, append: true }); } },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د2 «عدسة المكبّر»: fig rect|tri، a b، k؛ byArea: المساحة المطلوبة مكتوبةً بدل الإطار ---------- */
const LN_TOP = 40, LN_W = 12, LN_H = 7;
/* المكبَّر بمعاملٍ أكبر من الشبكة يُقصّ عندها وحافّتا القصّ حمراوان، وأطواله الكاملة مكتوبةٌ بالأحمر: «أكبر من الإطار» داخل المسرح (RUNGG) */
function lnShape(g, Pl, fig, W, H, o = {}) { if (W <= LN_W && H <= LN_H) return enShape(g, Pl, fig, 0, 0, W, H, o);
  const cx = Math.min(W, LN_W), cy = Math.min(H, LN_H); let P;
  if (fig !== 'tri') P = [[0, 0], [cx, 0], [cx, cy], [0, cy]];
  else { P = [[0, 0], [cx, 0]]; if (W > LN_W) P.push([LN_W, H * (1 - LN_W / W)]); const yr = W > LN_W ? H * (1 - LN_W / W) : 0; if (H > LN_H) { if (yr < LN_H) P.push([W * (1 - LN_H / H), LN_H]); P.push([0, LN_H]); } else P.push([0, H]); }
  el('polygon', { points: polyStr(P.map(p => Pl.P(...p))), fill: o.fill || RA.big, 'fill-opacity': o.op ?? .6, stroke: o.stroke || RA.ink, 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'data-lnover': 1 }, g);
  if (W > LN_W) { const [X, Y0] = Pl.P(LN_W, 0), [, Y1] = Pl.P(LN_W, fig === 'tri' ? H * (1 - LN_W / W) : cy); geoLine(g, X, Y0, X, Y1, { color: SO.bad, w: 4, dash: '6 4' }); }
  if (H > LN_H) { const [X0, Y] = Pl.P(0, LN_H), [X1] = Pl.P(fig === 'tri' ? W * (1 - LN_H / H) : cx, LN_H); geoLine(g, X0, Y, X1, Y, { color: SO.bad, w: 4, dash: '6 4' }); }
  if (o.dims) { const [X0, Y0] = Pl.P(0, 0), [X1] = Pl.P(cx, 0), [, Y1] = Pl.P(0, cy); htLab(g, [(X0 + X1) / 2, Y0 + 13], MS(String(W)), W > LN_W ? SO.bad : RA.ink, 15); htLab(g, [X0 - 12, (Y0 + Y1) / 2], MS(String(H)), H > LN_H ? SO.bad : RA.ink, 15); } return P; }
/* موضع رقم النسخة: مركز ثقل المثلث، أو مركز الخلية الأولى في المستطيل، فلا يقع على خطّ الشبكة */
const lnLabAt = (Pl, t) => { const P = (t.getAttribute('points') || '').trim().split(/\s+/).map(q => q.split(',').map(Number)).filter(q => q.length === 2 && isFinite(q[0])); const u = Math.abs(Pl.P(1, 0)[0] - Pl.P(0, 0)[0]);
  if (P.length === 3) { const G = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], bb = t.getBBox(), cr = (o, p, q) => (p[0] - o[0]) * (q[1] - o[1]) - (p[1] - o[1]) * (q[0] - o[0]);
    const inT = q => { const d = [cr(P[0], P[1], q), cr(P[1], P[2], q), cr(P[2], P[0], q)]; return d.every(v => v > 0) || d.every(v => v < 0); }; let best = null;
    for (let i = 0; (i + .5) * u < bb.width; i++) for (let j = 0; (j + .5) * u < bb.height; j++) { const q = [bb.x + (i + .5) * u, bb.y + (j + .5) * u]; if (!inT(q)) continue; const dd = Math.hypot(q[0] - G[0], q[1] - G[1]); if (!best || dd < best[1]) best = [q, dd]; }
    return best ? [best[0][0], best[0][1] + 4] : [G[0], G[1] + 5]; }   /* مركز خليةٍ داخل المثلث قريبٍ من مركزه: لا يقع الرقم على خطّ الشبكة */ const bb = t.getBBox(), w = Math.round(bb.width / u), h = Math.round(bb.height / u); return [bb.x + (Math.floor(w / 2) + .5) * u, bb.y + bb.height - (Math.floor(h / 2) + .5) * u + 4]; };   /* خليةٌ في وسط النسخة، بعيدةً عن حوافّها */
ITEM.lensGame = {
  make(spec) { const { fig, a, b, k } = spec, A0 = enAreaOf(fig, a, b), byArea = !!spec.byArea, steps = ['k', byArea ? 'copies' : 'area'];
    const ch = byArea ? [[k * k, 'ok'], [k * k * k, 'enCopiesCube'], [k * a !== k * k ? k * a : k * b, 'enCopiesSide']] : [[k * k * A0, 'ok'], [k * A0, 'enAreaK'], fig === 'tri' ? [a * k * b * k, 'enAreaTriHalf'] : k === 2 ? (8 * A0 <= 100 ? [8 * A0, 'enAreaCube'] : [(a + k) * (b + k), 'enAreaAddK']) : [2 * k * A0, 'enAreaOff']];   /* والمكعّب حين يكبر يُبدَّل بجمع المعامل إلى الضلعين */   /* المثلث: نسيان النصف (المراجع A لدفعة U10، 10) */
    /*T*/if (TESTHOOK && (a * k > 12 || b * k > 7 || new Set(ch.map(x => x[0])).size < 3)) testBug('lensGame: المكبَّر خارج الشبكة أو خيارٌ مكرّر');/*/T*/
    return { ...spec, A0, byArea, steps, ch, hi: Math.min(4, k + 1), step: 0, tag: 'lens-' + (byArea ? 'area' : fig) }; },   /* المعامل ليس طرف المدى (المراجع A، 8) */
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const { fig, a, b, k } = item, Pl = enPlane(svg, 262, 12, 7, LN_TOP), st = item.steps[item.step], ctx = { svg, Pl, st };
    if (!item.byArea) enShape(el('g', { 'pointer-events': 'none', 'data-lensframe': 1 }, svg), Pl, fig, 0, 0, a * k, b * k, { fill: 'none', stroke: RA.hl, dash: '8 5', w: 3, right: false });   /* الإطار: حيث يجب أن ينتهي المكبَّر */
    else htLab(el('g', { 'pointer-events': 'none', 'data-lenstarget': 1 }, svg), [236, 32], `${labelText('enTargetA')} ${MS(String(k * k * item.A0))}`, RA.hl, 16);
    const host = el('g', { 'pointer-events': 'none', 'data-lensshape': 1 }, svg); let badge = null;
    const redraw = n => { host.innerHTML = ''; lnShape(host, Pl, fig, a * n, b * n, { fill: RA.big, op: .6, dims: true }); enShape(host, Pl, fig, 0, 0, a, b, { fill: RA.old, op: .95, right: false }); if (badge) badge.remove(); badge = enBadge(svg, MS(String(n)), 66, 36); badge.setAttribute('data-lensk', n); item.kNow = n; };
    if (st === 'k') { const want = k; let n0 = item.kNow ?? 1; if (TG(0)) { n0 = want - 1; const m = helpG(svg), n1 = want - 1;
        if (!item.byArea) { enShape(m, Pl, fig, 0, 0, a * k, b * k, { fill: 'none', stroke: THINK_INK, dash: '8 5', w: 4, right: false }); for (let i = n1; i < k; i++) { const [X0, Y0] = Pl.P(i * a, 0), [X1] = Pl.P((i + 1) * a, 0); geoLine(m, X0 + 2, Y0 - 5, X1 - 2, Y0 - 5, { color: THINK_INK, w: 4, dash: '6 4' }); } ciEq(m, 180, 246, `${MS(String(a * k))} ÷ ${MS(String(a))} = ؟`, THINK_INK, 15); }   /* الإطار، وما بقي من ضلعه، والقسمة بلا ناتجها */
        else { enTiles(m, Pl, fig, 0, 0, a, b, n1).forEach(t => { t.setAttribute('fill', 'none'); t.setAttribute('stroke', THINK_INK); t.setAttribute('stroke-dasharray', '4 3'); }); enShape(m, Pl, fig, 0, 0, a * k, b * k, { fill: 'none', stroke: THINK_INK, dash: '8 5', w: 3, right: false }); }   /* نسخ المعامل الأصغر، وحدّ المطلوب محاطاً (المراجع A، 7) */
        await S(item.byArea ? 'gen.lens.together.kA' : 'gen.lens.together.k'); }   /* الحلّ المشترك: على خطوةٍ من المعامل */
      else gmQ(tries === 0 && item.q || (item.byArea ? 'gen.lens.q.kA' : 'gen.lens.q.k'), liveAt(0));
      const n = await gmStep(item, n0, 1, item.hi, want, ['enLensLess', 'enLensMore'], redraw, { atLeast: true }); gmOff(); live = false;
      if (n !== want) return { ans: 'k|' + n, ctx }; item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.lensGame.ask(item, mode, 0); }
    redraw(k);
    if (TG(1)) { const m = helpG(svg), Tt = enTiles(m, Pl, fig, 0, 0, a, b, k); Tt[Tt.length - 1].setAttribute('fill-opacity', 0); Tt[Tt.length - 1].setAttribute('stroke-dasharray', '4 3'); Tt.slice(0, -1).forEach((t, i) => htLab(m, lnLabAt(Pl, t), MS(String(st === 'area' ? item.A0 : i + 1)), RA.ink, 13)); await S(st === 'area' ? 'gen.lens.together.area' : 'gen.lens.together.copies'); }   /* الحلّ المشترك: النسخ إلا آخرها */
    else gmQ(st === 'area' ? 'gen.lens.q.area' : 'gen.lens.q.copies', liveAt(1));
    const np = numberPick(shuffle(item.ch.map(([v]) => v)), item.ch[0][0]), v = +(await np.p); gmOff(); live = false;
    if (v !== item.ch[0][0]) { htLab(svg, [180, 240], `${labelText(st === 'area' ? 'enAreaIs' : 'enCopiesIs')} ${MS(String(v))}`, SO.bad, 17).setAttribute('data-lensguess', v);   /* بعنوانه: لا يُقرأ بُعداً للشكل (المراجع B، 11 (ب)) */ return { ans: st + '|' + v, ctx }; }
    tapAnswered(); const tg = el('g', { 'pointer-events': 'none', 'data-lenstiles': 1 }, svg); await enTileShow(tg, Pl, fig, 0, 0, a, b, k, null);   /* النسخ تملأ المكبَّر واحدةً واحدة */
    htLab(tg, [180, 240], st === 'area' ? `${labelText('enAreaIs')} ${MS(String(item.ch[0][0]))}` : `${labelText('enCopiesIs')} ${MS(String(k * k))}`, RA.ok, 17);
    item.step = 2; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v] = String(s).split('|');
    if (w === 'k') return { ok: false, err: item.byArea ? 'enLensArea' : +v < item.k ? 'enLensShort' : 'enLensOver' };
    return { ok: false, err: (item.ch.find(([x]) => x === +v) || [])[1] || 'enAreaOff' }; },
  onOk() { SFX.good(); },
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w, v] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), Pl = c.Pl, { fig, a, b, k } = item;
      if (w === 'k' && item.byArea) { const n = +v; enTiles(m, Pl, fig, 0, 0, a, b, n).forEach(t => { t.setAttribute('fill', 'none'); t.setAttribute('stroke', THINK_INK); t.setAttribute('stroke-dasharray', '4 3'); }); ciEq(m, 180, 236, `${MS(String(n * a))} × ${MS(String(n * b))} = ${MS(String(n * n * item.A0))}`, THINK_INK, 15); }   /* مساحة ما اختاره مرسومةً بنسخها ومحسوبة: أهي المطلوبة؟ */
      else if (w === 'k') { const n = +v; if (n < k) for (let i = n; i < k; i++) { const [X0, Y0] = Pl.P(i * a, 0), [X1] = Pl.P((i + 1) * a, 0); geoLine(m, X0 + 2, Y0 - 5, X1 - 2, Y0 - 5, { color: THINK_INK, w: 4, dash: '6 4' }); geoLine(m, X1, Y0 - 12, X1, Y0 + 2, { color: THINK_INK, w: 2.4 }); }   /* ما بقي من ضلع الإطار بطول ضلع الأصل */
        else { const [X1, Y0] = Pl.P(k * a, 0); geoLine(m, X1, Y0 + 4, X1, Pl.P(0, Math.min(7, n * b))[1] - 4, { color: THINK_INK, w: 3, dash: '6 4' }); } }   /* حافّة الإطار: ما بعدها خارجه */
      else enTiles(m, Pl, fig, 0, 0, a, b, k).forEach((t, i) => { if (fig === 'tri' ? i >= 2 * k - 1 : i >= k) { t.remove(); return; } t.setAttribute('fill', 'none'); t.setAttribute('stroke', THINK_INK); t.setAttribute('stroke-width', 2.2); t.setAttribute('stroke-dasharray', '5 3'); t.setAttribute('data-lensrow', 1); }); }   /* الصفّ الأوّل وحده لا النسخ كلّها (المراجع A، 2) */   /* صفٌّ من نسخ الأصل على الضلع السفلي: كم صفّاً مثله؟ */
    await S('gen.lens.hint.' + (w === 'k' && item.byArea ? 'kA' : w === 'area' && item.fig === 'tri' ? 'areaTri' : w)); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, st = c && c.st || 'area'; item.step = 2;   /* الكشف بالخطوة التي أُخفقت: المعامل، أو النسخ ومساحتها */
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-lensguess],[data-lensshape]').forEach(e => e.remove()); const g = el('g', { 'pointer-events': 'none', 'data-lensrv': st }, c.svg);
      enShape(g, c.Pl, item.fig, 0, 0, item.a * item.k, item.b * item.k, { fill: RA.big, op: .6, dims: true }); enShape(g, c.Pl, item.fig, 0, 0, item.a, item.b, { fill: RA.old, op: .95, right: false }); c.svg.querySelectorAll('[data-lensk]').forEach(e => e.remove()); enBadge(c.svg, MS(String(item.k)), 66, 36).setAttribute('data-lensk', item.k);
      if (st !== 'k') { enTiles(g, c.Pl, item.fig, 0, 0, item.a, item.b, item.k); htLab(g, [180, 240], item.byArea ? `${labelText('enCopiesIs')} ${MS(String(item.k * item.k))}` : `${labelText('enAreaIs')} ${MS(String(item.ch[0][0]))}`, RA.ok, 17); } }
    if (st === 'k') { await S(item.byArea ? 'gen.lens.reveal.kA' : 'gen.lens.reveal.k', { noGap: true }); await S(numw(item.k), { num: true, append: true }); return; }
    await S(item.byArea ? 'gen.lens.reveal.copies' : 'gen.lens.reveal.area', { noGap: true }); await S(item.byArea ? numw(item.k * item.k) : `gen.en.sq.${item.ch[0][0]}`, { num: !!item.byArea, append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د3 «خريطة المدينة»: k أمتار السنتيمتر؛ place: real (م) وbld؛ road: n (سم)؛ route: segs [سم، سم] ---------- */
const CM_X0 = 36, CM_U = 24, CM_BLD = { bakery: '#d9822b', mosque: '#2f9d6b', school: '#2f7fc1', park: '#5aa02c' };
function cmBld(g, x, y, kind) { const col = CM_BLD[kind] || RA.a, b = el('g', { 'pointer-events': 'none', 'data-cmbld': kind }, g);
  if (kind === 'mosque') { el('rect', { x: x - 9, y: y - 15, width: 18, height: 15, fill: '#fff', stroke: col, 'stroke-width': 2 }, b); el('path', { d: `M${x - 9} ${y - 15} A9 9 0 0 1 ${x + 9} ${y - 15} Z`, fill: col }, b); el('rect', { x: x + 11, y: y - 27, width: 4, height: 27, fill: col }, b); }
  else { el('rect', { x: x - 10, y: y - 15, width: 20, height: 15, fill: '#fff', stroke: col, 'stroke-width': 2 }, b); el('path', { d: `M${x - 13} ${y - 14} L${x} ${y - 26} L${x + 13} ${y - 14} Z`, fill: col }, b); el('rect', { x: x - 3, y: y - 8, width: 6, height: 8, fill: col }, b); }
  return b; }
function cmGate(g, y) { geoLine(g, CM_X0, y - 48, CM_X0, y + 8, { color: RA.ink, w: 3 }); el('path', { d: `M${CM_X0} ${y - 48} L${CM_X0 - 13} ${y - 43} L${CM_X0} ${y - 38} Z`, fill: SO.bad, 'data-cmflag': 1 }, g); }   /* الراية خارج الطريق وفوق سقف المبنى: لا تقع تحت أمتار السنتيمتر الأوّل، ولا يغطّيها المبنى عند البوابة (المراجع B، 6 (ب)) */
/* أمتار كل سنتيمتر فوق الطريق (أو مجموعها حتى كل سنتيمتر: cum)، بعيداً عن المباني avoid؛ lastQ: «؟» مكان الأخير (المراجع A لدفعة U10، 12 (أ)) */
function cmPerCm(g, y, n, k, avoid = [], o = {}) { for (let i = 0; i < n; i++) { let x = CM_X0 + (i + .5) * CM_U; for (const b of avoid) { const d = x - b; if (Math.abs(d) < 22) x += Math.sign(d || -1) * Math.min(9, 22 - Math.abs(d)); }
  htLab(g, [x, y], o.lastQ && i === n - 1 ? '؟' : MS(String(o.cum ? (i + 1) * k : k)), RA.hl, o.cum ? 11 : 12).setAttribute('data-cmper', i + 1); } }
function cmRoad(g, y, n, x0 = CM_X0) { el('rect', { x: x0, y: y - 8, width: n * CM_U, height: 16, rx: 3, fill: '#a7a197', stroke: '#6d675e', 'stroke-width': 1.6 }, g); if (n > .4) geoLine(g, x0 + 4, y, x0 + n * CM_U - 4, y, { color: '#fff', w: 2, dash: '8 6' }); }
function cmMap(g, y0, y1) { el('rect', { x: CM_X0 - 14, y: y0, width: 12 * CM_U + 28, height: y1 - y0, rx: 8, fill: '#fbf7ea', stroke: RA.grid, 'stroke-width': 1.4 }, g); for (let i = 0; i <= 12; i++) geoLine(g, CM_X0 + i * CM_U, y0 + 3, CM_X0 + i * CM_U, y1 - 3, { color: '#ece3cb', w: 1 }); }
function cmMark(g, y, m) { const x = CM_X0 + m * CM_U; el('path', { d: `M${x - 7} ${y - 12} L${x + 7} ${y - 12} L${x} ${y - 1} Z`, fill: RA.hl, stroke: '#8a6a1a', 'stroke-width': 1.2 }, g); }
const cmLab = (svg, y, txt, col = RA.a) => { const t = el('text', { x: 180, y, 'text-anchor': 'middle', 'font-size': 16, 'font-weight': 800, fill: col, direction: 'rtl', 'pointer-events': 'none', 'data-cmlab': 1 }, svg); t.textContent = txt; return t; };
const cmTxt = (v, u) => `${MS(String(v))} ${labelText(u === 'm' ? 'lenM' : 'rulCm')}`;
/* الصفوف: الطريق، ثم مسطرته تحته */
const CM_ROWS = { place: [118], road: [118], route: [92, 174] }, CM_LY = { place: 212, road: 212, route: 242 };
ITEM.cityMapGame = {
  make(spec) { const k = spec.k || 10, mode = spec.mode, base = { ...spec, k, step: 0, tag: 'cmap-' + mode };
    if (mode === 'place') { const want = spec.real / k, m2 = spec.m2; /*T*/if (TESTHOOK && (!Number.isInteger(want) || want > 12 || !m2 || m2 === want || m2 > 12)) testBug('cityMapGame: المبنى أو المدرسة خارج الخريطة');/*/T*/ return { ...base, want, m2, steps: ['place', 'unit'], opts: [[`${m2 * k}|m`, 'ok'], [`${m2 * k}|cm`, 'scUnit'], [`${m2}|m`, 'scNoScale']] }; }   /* الخطوة الثانية مدرسةٌ على الورق: جوابها غير مكتوب (المراجع A، 1) */
    const segs = mode === 'road' ? [spec.n] : spec.segs, S0 = segs.reduce((x, y) => x + y, 0);
    /*T*/if (TESTHOOK && segs.some(n => n > 12)) testBug('cityMapGame: طريقٌ أطول من المسطرة');/*/T*/
    return { ...base, segs, sum: S0, steps: [...segs.map((n, i) => 'm' + i), 'real'], opts: mode === 'road' ? [[`${S0 * k}|m`, 'ok'], [`${S0 + k}|m`, 'scAdd'], [`${S0 * k * k}|m`, 'scTwice']] : [[`${S0 * k}|m`, 'ok'], [`${segs[0] * k + segs[1]}|m`, 'scOneSeg'], [`${S0 * k}|cm`, 'scUnit']] }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, liveAt = st => () => isLive() && item.step === st;
    const { k } = item, st = item.steps[item.step], rows = CM_ROWS[item.mode], ctx = { svg, st, rows }, base = el('g', { 'pointer-events': 'none' }, svg);
    scBadge(base, 180, 32, k); cmMap(base, rows[0] - 34, rows[rows.length - 1] + 56);
    const host = el('g', { 'pointer-events': 'none', 'data-cmhost': 1 }, svg);
    if (item.mode === 'place') { const y = rows[0]; cmRoad(base, y, 12); cmGate(base, y); scRuler(base, y + 16, 12, CM_X0, CM_U); { const t = cmLab(base, 38, `${labelText('cmFromGate')} ${cmTxt(item.real, 'm')}`, RA.ink); t.setAttribute('x', 66); t.setAttribute('font-size', 13); }   /* المعطى أعلى اليسار بجانب المقياس: لا تقع تحته أمتار السنتيمترات */
      const redraw = n => { host.innerHTML = ''; cmBld(host, CM_X0 + n * CM_U, y - 9, item.bld || 'bakery'); geoLine(host, CM_X0 + n * CM_U, y - 6, CM_X0 + n * CM_U, y + 16, { color: RA.hl, w: 2, dash: '3 3' }); svg.querySelectorAll('[data-cmcnt]').forEach(e => e.remove()); cmLab(svg, 212, `${labelText('scOnPaper')}: ${cmTxt(n, 'cm')}`).setAttribute('data-cmcnt', n); item.pNow = n; };
      if (st === 'place') { let n0 = item.pNow ?? 0; if (TG(0)) { n0 = item.want - 1; const m = helpG(svg); cmPerCm(m, y - 22, item.want - 1, k, [CM_X0 + n0 * CM_U], { cum: true }); ciEq(m, 290, 36, `${MS(String(item.real))} ÷ ${MS(String(k))} = ؟`, THINK_INK, 14); await S('gen.cm.together.place'); }   /* الأمتار متراكمةً والقسمة بلا ناتجها (المراجع A، 7) */   /* الحلّ المشترك: أمتار كل سنتيمترٍ مكتوبةٌ إلا الأخير */
        else gmQ(tries === 0 && item.q || 'gen.cm.q.place', liveAt(0));
        const n = await gmStep(item, n0, 0, 12, item.want, ['cmNear', 'cmFar'], redraw, { atLeast: true }); gmOff(); live = false;
        if (n !== item.want) return { ans: 'place|' + n, ctx }; item.step = 1; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.cityMapGame.ask(item, mode, 0); }
      redraw(item.want); svg.querySelectorAll('[data-cmcnt]').forEach(e => e.remove()); cmBld(base, CM_X0 + item.m2 * CM_U, y - 9, 'school'); const aw = [CM_X0 + item.want * CM_U, CM_X0 + item.m2 * CM_U];
      const ql = cmLab(svg, 212, `${labelText('cmSchool')} ${labelText('scOnPaper')}: ${cmTxt(item.m2, 'cm')} = ؟`); ql.setAttribute('data-cmq', 1); ctx.ql = ql;   /* المدرسة على الورق، وبعدها في الواقع هو المسؤول عنه */
      const opts = item.opts.filter(o => !(TG(1) && o[1] === 'scNoScale')); if (TG(1)) { cmPerCm(helpG(svg), y - 22, item.m2, k, aw, { cum: true, lastQ: true }); await S('gen.cm.together.unit'); } else gmQ('gen.cm.q.unit', liveAt(1));   /* الحلّ المشترك: الأمتار متراكمةً إلا عند المدرسة، وخياران */
      const key = await choosePick(shuffle(opts.map(([x]) => { const [v, u] = x.split('|'); return [x, cmTxt(+v, u), null, scLine$(+v, u)]; })), item.opts[0][0], { bad: item.opts[1][0] }); gmOff(); live = false;
      if (key !== item.opts[0][0]) { const [v, u] = key.split('|'); ql.textContent = `${labelText('cmSchool')} ${labelText('scOnPaper')}: ${cmTxt(item.m2, 'cm')} = ${cmTxt(+v, u)}`; ql.setAttribute('fill', SO.bad); return { ans: 'unit|' + key, ctx }; } item.step = 2; return { ans: 'ok', ctx }; }   /* ما اختاره مكتوبٌ بالأحمر ساعة السؤال (المراجع A، 5 (ج)) */
    /* الطريق أو الطريقان: كلٌّ بمسطرته، والسهم يقيس */
    item.segs.forEach((n, i) => { const y = rows[i]; cmRoad(base, y, n); if (i === 0) cmGate(base, y); else cmBld(base, CM_X0 - 2, y - 9, 'bakery'); cmBld(base, CM_X0 + n * CM_U, y - 9, i === item.segs.length - 1 ? 'mosque' : 'bakery'); scRuler(base, y + 16, 12, CM_X0, CM_U); });
    const done = item.steps.slice(0, item.step).filter(s => s[0] === 'm').map(s => +s.slice(1)); done.forEach(i => cmMark(base, rows[i] + 16, item.segs[i]));
    if (st[0] === 'm') { const i = +st.slice(1), y = rows[i], want = item.segs[i];
      const redraw = n => { host.innerHTML = ''; cmMark(host, y + 16, n); geoLine(host, CM_X0 + n * CM_U, y - 8, CM_X0 + n * CM_U, y + 5, { color: RA.hl, w: 2, dash: '3 3' }); svg.querySelectorAll('[data-cmcnt]').forEach(e => e.remove()); cmLab(svg, CM_LY[item.mode], `${labelText('scOnPaper')}: ${cmTxt(n, 'cm')}`).setAttribute('data-cmcnt', n); item.mNow = n; };
      let n0 = item.mNow ?? 0; if (TG(item.step)) { const m = helpG(svg); n0 = want - 1; geoLine(m, CM_X0 + want * CM_U, y - 10, CM_X0 + want * CM_U, y + 16, { color: THINK_INK, w: 3, dash: '5 3' }); await S('gen.cm.together.measure'); }   /* الحلّ المشترك: آخر الطريق موصولٌ بالمسطرة، والسهم قبله بسنتيمتر */
      else gmQ(item.step === 0 && tries === 0 && item.q || (i ? 'gen.cm.q.measure2' : 'gen.cm.q.measure'), liveAt(item.step));
      const n = await gmStep(item, n0, 0, 12, want, ['scLess', 'scMore'], redraw, { atLeast: true }); gmOff(); live = false; item.mNow = null;
      if (n !== want) { item.mNow = n; return { ans: 'm|' + n + '|' + i, ctx }; } item.step++; tapAnswered(); SFX.tick(); await sleep(FAST ? 10 : 300); return ITEM.cityMapGame.ask(item, mode, 0); }
    const ql = cmLab(svg, CM_LY[item.mode], item.segs.length > 1 ? `${cmTxt(item.segs[0], 'cm')} + ${cmTxt(item.segs[1], 'cm')} ${labelText('scOnPaper')}` : `${cmTxt(item.sum, 'cm')} ${labelText('scOnPaper')}`); ql.setAttribute('data-cmq', 1);
    const ends = (i) => [CM_X0 + item.segs[i] * CM_U, ...(i ? [CM_X0 - 2] : [])];
    if (TG(item.step)) { const m = helpG(svg); item.segs.forEach((n, i) => cmPerCm(m, rows[i] - 22, n, k, ends(i))); ciEq(m, 290, 36, `${MS(String(item.sum))} × ${MS(String(k))} = ؟`, THINK_INK, 14); await S('gen.cm.together.real'); }   /* الحلّ المشترك: أمتار كل سنتيمترٍ، والضرب مكتوباً بلا ناتجه */
    else gmQ(item.segs.length > 1 ? 'gen.cm.q.realR' : 'gen.cm.q.real', liveAt(item.step));
    const key = await choosePick(shuffle(item.opts.map(([x]) => { const [v, u] = x.split('|'); return [x, cmTxt(+v, u), null, scLine$(+v, u)]; })), item.opts[0][0], { bad: item.opts[1][0] }); gmOff(); live = false;
    if (key !== item.opts[0][0]) { const [v, u] = key.split('|'); ql.textContent += ` = ${cmTxt(+v, u)}`; ql.setAttribute('fill', SO.bad); return { ans: 'real|' + key, ctx }; } item.step = item.steps.length; return { ans: 'ok', ctx }; },
  judge(item, s) { if (s === 'ok') return { ok: true }; const [w, v, x] = String(s).split('|');
    if (w === 'place') return { ok: false, err: +v < item.want ? 'scPlaceShort' : 'scPlaceOver' };
    if (w === 'm') return { ok: false, err: +v < item.segs[+x] ? 'scMeasShort' : 'scMeasOver' };
    return { ok: false, err: (item.opts.find(([o]) => o === v + '|' + x) || [])[1] || 'scOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-cmlab]').forEach(e => { if (+e.getAttribute('y') > 150) e.remove(); });
      const [v, u] = item.opts[0][0].split('|'), paper = item.mode === 'place' ? item.m2 : item.sum; cmLab(c.svg, CM_LY[item.mode], `${cmTxt(paper, 'cm')} ${labelText('scOnPaper')} = ${cmTxt(+v, u)} ${labelText('scReal')}`, RA.ok).setAttribute('data-cmok', 1); } },   /* الطولان بوحدتيهما */
  onWrong() { SFX.soft(); },
  async hint2(item, r) { const c = r && r.ctx, [w, v, x] = String(r && r.ans || '').split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), rows = c.rows, k = item.k;
      if (w === 'place') cmPerCm(m, rows[0] - 22, Math.max(+v, 1), k, [CM_X0 + +v * CM_U]);   /* أمتار كل سنتيمترٍ حتى حيث وضعه: كم صارت؟ */
      else if (w === 'unit') { cmPerCm(m, rows[0] - 22, item.m2, k, [CM_X0 + item.want * CM_U, CM_X0 + item.m2 * CM_U]); el('rect', { x: 118, y: 15, width: 124, height: 34, rx: 10, fill: 'none', stroke: THINK_INK, 'stroke-width': 3, 'stroke-dasharray': '6 4' }, m); }   /* المقياس محاط، وأمتار السنتيمترات حتى المدرسة */
      else if (w === 'm') { const i = +x, y = rows[i], X = CM_X0 + item.segs[i] * CM_U, Xv = CM_X0 + +v * CM_U; if (Xv !== X) { geoLine(m, Math.min(X, Xv), y + 13, Math.max(X, Xv), y + 13, { color: THINK_INK, w: 3.4 }); [X, Xv].forEach(q => geoLine(m, q, y + 9, q, y + 17, { color: THINK_INK, w: 2.4 })); } }   /* ما بين السهم وآخر الطريق: كم بقي أو زاد؟ والحلّ المشترك يصل آخره بالمسطرة (المراجع A، 7) */
      else item.segs.forEach((n, i) => cmPerCm(m, rows[i] - 22, n, k, [CM_X0 + n * CM_U, ...(i ? [CM_X0 - 2] : [])])); }   /* أمتار كل سنتيمترٍ من الطريق */
    await S('gen.cm.hint.' + (w === 'm' ? 'measure' : w)); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, st = c && c.st || 'real', meas = st[0] === 'm' && st !== 'm', i = meas ? +st.slice(1) : 0; item.step = item.steps.length;   /* الكشف بالخطوة التي أُخفقت: الموضع، أو القياس، أو الطول الحقيقي */
    if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help],[data-cmhost]').forEach(e => e.remove()); c.svg.querySelectorAll('[data-cmlab]').forEach(e => { if (+e.getAttribute('y') > 150) e.remove(); }); const g = el('g', { 'pointer-events': 'none', 'data-cmrv': st }, c.svg);
      if (item.mode === 'place') { cmBld(g, CM_X0 + item.want * CM_U, c.rows[0] - 9, item.bld || 'bakery'); if (st !== 'place') cmPerCm(g, c.rows[0] - 22, item.m2, item.k, [CM_X0 + item.want * CM_U, CM_X0 + item.m2 * CM_U], { cum: true }); } else item.segs.forEach((n, j) => { if (!meas || j <= i) cmMark(g, c.rows[j] + 16, n); });
      const [v, u] = item.opts[0][0].split('|'), paper = item.mode === 'place' ? item.m2 : item.sum;
      cmLab(g, CM_LY[item.mode], st === 'place' || meas ? `${labelText('scOnPaper')}: ${cmTxt(st === 'place' ? item.want : item.segs[i], 'cm')}` : `${cmTxt(paper, 'cm')} ${labelText('scOnPaper')} = ${cmTxt(+v, u)} ${labelText('scReal')}`, RA.ok); }
    if (st === 'place' || meas) { await S('gen.cm.reveal.paper', { noGap: true }); await S(scLine$(st === 'place' ? item.want : item.segs[i], 'cm'), { append: true }); return; }
    const [v, u] = item.opts[0][0].split('|'); await S(item.mode === 'place' ? 'gen.cm.reveal.school' : item.mode === 'route' ? 'gen.cm.reveal.route' : 'gen.cm.reveal', { noGap: true }); await S(scLine$(+v, u), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
