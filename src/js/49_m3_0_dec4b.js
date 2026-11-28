/* =====================================================================
   S3-U0 «جسر القياس العشري»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلتين 3 و4)
   د1 «مسطرة فوضى العشرية» (decRulGame): يحرّك المؤشّر على المسطرة بأزرار السنتيمتر والملّيمتر إلى الطول المطلوب، ثم يكتبه بالطريقة الأخرى
   د2 «بنّاء السور العشري» (decFenceGame): يختار القطع، ثم يحسب طولها معاً قبل أن تُوضع، ثم تُوضع على السور فتُغلقه أو تُبقي فجوةً أو تزيد؛
      والثالثة تركيب: قطعةٌ مبنيّة، فكم بقي؟ ثم القطعة التي بهذا الطول بكتابةٍ أخرى
   ومعهما بند «صحّح ثم علّل» (fixWhy) لمغامرات فوضى في م3: «ويصحّحها الطفل ويذكر السبب» (S3-U0 وS3-U1)
   ===================================================================== */
/* ---------- أزرار المؤشّر: النقصان يساراً والزيادة يميناً كالمسطرة، رأسٌ للملّيمتر ورأسان للسنتيمتر ---------- */
function decStepBtns(get, set, lo, hi) { const box = document.createElement('div'); box.className = 'choices icons four'; box.style.direction = 'ltr'; $('#stage').appendChild(box);
  const arrow = (n, left) => { let p = ''; for (let i = 0; i < n; i++) { const x = i * 14; p += '<path d="' + (left ? 'M' + (x + 16) + ' 2 L' + (x + 4) + ' 10 L' + (x + 16) + ' 18Z' : 'M' + (x + 2) + ' 2 L' + (x + 14) + ' 10 L' + (x + 2) + ' 18Z') + '" fill="currentColor"/>'; }
    return '<svg viewBox="0 0 ' + (n * 14 + 4) + ' 20" width="' + (n * 14 + 4) + '" height="20" aria-hidden="true" style="vertical-align:middle">' + p + '</svg>'; };
  const btns = [[-10, 'decStepCmL'], [-1, 'decStepMmL'], [1, 'decStepMmR'], [10, 'decStepCmR']].map(([d, lb]) => { const b = document.createElement('button'); b.className = 'pick'; b.style.direction = 'ltr'; const n = Math.abs(d) === 10 ? 2 : 1, u = esc(U_(n === 2 ? 'cm' : 'mm'));
    b.innerHTML = `<span style="display:inline-flex;align-items:center;gap:6px;direction:ltr">${d < 0 ? arrow(n, true) + '<span>' + u + '</span>' : '<span>' + u + '</span>' + arrow(n, false)}</span>`; b.setAttribute('aria-label', plain(labelText(lb + '.a'))); b.dataset.d = d;
    b.onclick = () => { const v = Math.max(lo, Math.min(hi, get() + d)); if (v === get()) return; set(v); SFX.tick(); }; box.appendChild(b); return b; });
  return { box, btns, off() { btns.forEach(b => b.onclick = null); box.remove(); } }; }
/* المؤشّر: رأسٌ فوق المسطرة وساقٌ إلى تدريجاتها، موضعه بالملّيمتر من صفر المسطرة */
function decRgPtr(svg, R) { const g = el('g', { 'pointer-events': 'none', 'data-ptr': 1 }, svg); el('line', { x1: 0, y1: -30, x2: 0, y2: 18, stroke: DEC.ptr, 'stroke-width': 3 }, g); el('path', { d: 'M0 -30 L-11 -48 L11 -48 Z', fill: DEC.ptr, stroke: '#fff', 'stroke-width': 2 }, g);
  const put = mm => { g.setAttribute('transform', `translate(${R.X(mm / 10)} ${R.y})`); g.dataset.mm = mm; }; return { g, put }; }
/* قفزات الأعشار من السنتيمتر الكامل إلى موضع: ما يعدّه الطفل على المسطرة (numbers: أرقامها فوق التدريجات) */
function decRgHops(m, R, from, to, o = {}) { for (let t = from; t < to; t++) el('path', { d: `M${R.X(t / 10)} ${R.y - 2} Q${R.X((t + .5) / 10)} ${R.y - 16} ${R.X((t + 1) / 10)} ${R.y - 2}`, fill: 'none', stroke: o.col || THINK_INK, 'stroke-width': 2.4, 'pointer-events': 'none' }, m);
  if (o.numbers) for (let t = from + 1; t <= Math.min(to, from + 9); t++) { const tx = el('text', { x: R.X((t - .5) / 10), y: R.y - 20, 'text-anchor': 'middle', 'font-size': 11, 'font-weight': 800, fill: o.col || THINK_INK, direction: 'ltr', 'pointer-events': 'none' }, m); tx.textContent = String(t - from); } }

/* ---------- د1 «مسطرة فوضى العشرية» (decRulGame): want بالملّيمتر من الصفر، lo وhi نافذة المسطرة بالسنتيمتر، form كتابة المطلوب (dcm «4.3 سم»، cmm «8 سم 2 ملم»، mm «36 ملم»)، start موضع المؤشّر أولاً ---------- */
const decRgV = item => item.form === 'dcm' ? [item.want / 10, 'dcm'] : [item.want, item.form];
const decRgIn = (item, mm) => item.form === 'dcm' ? [mm / 10, 'dcm'] : [mm, item.form];   /* موضع المؤشّر بكتابة المطلوب: ما تقرؤه المسطرة عند مؤشّر الطفل */
ITEM.decRulGame = {
  make(spec) { const b = spec.want, c = Math.floor(b / 10), r = b % 10, form = spec.form || 'dcm';
    /*T*/if (TESTHOOK && (!r || b <= spec.lo * 10 || b >= spec.hi * 10)) testBug('decRulGame: الطول بلا ملّيمترات أو خارج نافذة المسطرة: ' + b);/*/T*/
    const ch = form === 'dcm' ? [[[b, 'cmm'], 'ok'], [[r * 10 + c, 'cmm'], 'decConv'], [[b * 10, 'mm'], 'decPlace']]   /* «8.2» بالسنتيمتر والملّيمتر: المقلوب، والملّيمترات عشرة أضعاف */
      : [[[b / 10, 'dcm'], 'ok'], [[c + r / 100, 'dcm'], 'decZero'], [[b, 'cm'], 'decPlace']];   /* بالفاصلة: «8.02» (الملّيمتر جزءٌ من مئة)، و«82 سم» */
    return { ...spec, form, c, r, step: 0, ch: ch.map(x => x[0]), errs: Object.fromEntries(ch.slice(1).map(([v, e]) => [lenKey(v), e])), wantK: lenKey(ch[0][0]), tag: 'dec-rg-' + form }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    const R = rulerAt(svg, { x: 36, y: 132, pxcm: 288 / (item.hi - item.lo), from: item.lo, to: item.hi, mm: true, broken: item.lo > 0 }), card = lenCard(svg, 180, 40, decRgV(item), { w: 176, h: 46, fs: 22 }), P = decRgPtr(svg, R), ctx = { svg, R, P, card };
    if (item.step === 0) { let pos = item.lastPos ?? item.start ?? item.lo * 10; if (TG(0)) pos = item.c * 10;   /* بعد الخطأ يبقى المؤشّر حيث تركه الطفل، فالمساعدة تشير إلى موضعه */   /* الحلّ المشترك: المؤشّر عند السنتيمترات الكاملة، وأعشار ذلك السنتيمتر مرقّمة، والخطوة الأخيرة للطفل */
      P.put(pos); if (TG(0)) { const m = helpG(svg); el('rect', { x: R.X(item.c), y: R.y, width: R.pxcm, height: 20, fill: THINK_INK, opacity: .14 }, m); decRgHops(m, R, item.c * 10, item.c * 10 + 9, { numbers: true });
        if (item.form === 'mm') hintCard(svg, 180, 214, `${item.c * 10} ${U_('mm')} = ${item.c} ${U_('cm')}`); await S('gen.dec.together.rgPtr'); }
      else { const f = async () => { await S(tries === 0 && item.q || 'gen.dec.q.rgPtr', { noGap: true }); if (isLive()) await S(lenLn(decRgV(item)), { append: true }); }; f(); REPLAY_HOOK = f; REPLAY_HOOK.live = isLive; }   /* السؤال ثم الطول المطلوب مسموعاً */
      const B = decStepBtns(() => pos, v => { pos = v; P.put(pos); }, item.lo * 10, item.hi * 10); /*T*/window.__decRgPos = () => pos;/*/T*/
      AUTO({ kind: 'decRg', ok: () => { pos = item.want; P.put(pos); rulDoneBtn().click(); }, wrong: () => { pos = item.want + (item.r === 9 ? -2 : 2); P.put(pos); rulDoneBtn().click(); } });
      await rulDone(() => { B.off(); REPLAY_HOOK = null; }); ctx.pos = pos; item.lastPos = pos;
      if (pos !== item.want) { live = false; return { ans: 'ptr|' + pos, ctx }; } item.step = 1; tapAnswered(); SFX.tick(); }
    P.put(item.want); ctx.pos = item.want;
    /* الخطوة الثانية: الطول نفسه بالطريقة الأخرى */
    let vals = item.ch; if (TG(1)) { decRgHops(helpG(svg), R, item.c * 10, item.want, { numbers: true }); vals = vals.filter(v => item.errs[lenKey(v)] !== 'decPlace'); await S(item.form === 'dcm' ? 'gen.dec.together.rgCmm' : 'gen.dec.together.rgDcm'); }   /* الأعشار معدودة على المسطرة، ومشتّتٌ واحد */
    else gmQ(item.form === 'dcm' ? 'gen.dec.q.rgCmm' : 'gen.dec.q.rgDcm', isLive);
    const k = await choosePick(shuffle(lenOpts(vals)), item.wantK); gmOff(); live = false; return { ans: k === item.wantK ? 'ok' : 'conv|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'ptr') { const k = +v, d = Math.abs(k - item.want); return { ok: false, err: d % 10 === 0 ? 'decLineCm' : Math.floor(k / 10) !== item.c ? 'decLineInt' : 'decLineTenth' }; }
    return { ok: false, err: item.errs[v] || 'decConv' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const t = el('text', { x: 180, y: 214, 'text-anchor': 'middle', 'font-size': 20, 'font-weight': 800, fill: DEC.ok, direction: 'rtl', 'data-rgok': 1 }, c.svg); t.textContent = `${lenTxt(decRgV(item))} = ${lenTxt(item.ch[0])}`; } },   /* الصواب يُري نتيجته: الطولان متساويان تحت المسطرة */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, s = item.step; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), R = c.R;
      if (s === 0) { const pos = c.pos ?? item.lo * 10, w = Math.floor(pos / 10); el('rect', { x: R.X(w), y: R.y, width: R.pxcm, height: 20, fill: THINK_INK, opacity: .14 }, m); if (pos % 10) decRgHops(m, R, w * 10, pos);   /* من مؤشّر الطفل: سنتيمتره الكامل وأعشاره بعده */
        ciRule(m, 180, 208, labelText('decRgYours') + ' ' + lenTxt(decRgIn(item, pos)), THINK_INK, 15); }
      else { decRgHops(m, R, item.c * 10, item.want); hintCard(c.svg, 180, 214, `1 ${U_('mm')} = 0.1 ${U_('cm')}`); } }   /* كل قفزةٍ ملّيمترٌ وعُشر */
    await S(s === 0 ? 'gen.dec.hint.rgPtr' : 'gen.dec.hint.rgConv'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); c.P.put(item.want); }
    item.step = 2; if (s0 === 0) { await S('gen.dec.reveal.rgPtr', { noGap: true }); await S(lenLn(decRgV(item)), { append: true }); } else { await S('gen.dec.reveal.conv', { noGap: true }); await S(lenLn(item.ch[0]), { append: true }); } },
  praise: () => 'praiseMeasure', twin(item) { return item.twin || null; },
};

/* ---------- د2 «بنّاء السور العشري» (decFenceGame): fence والقطع بالسنتيمتر، forms كتابة كل قطعة (dm «1.7 م» أو mc «2 م 20 سم»)؛ fixed: قطعةٌ مبنيّة، فكم بقي؟ ثم قطعةٌ واحدة تُكمله ---------- */
const DFV = (item, i) => (item.forms || [])[i] === 'mc' ? [item.pieces[i], 'mc'] : [item.pieces[i] / 100, 'dm'];
const DFM = cm => [cm / 100, 'dm'];
const DF_XY = i => [297 - i * 78, 172];   /* القطع صفٌّ واحد، كلٌّ 74 × 70 وحدة (56 بكسلاً على أضيق شاشة) */
/* القطعة بالسنتيمتر داخل بطاقتها تحت طولها (المساعدة والحلّ المشترك في خطوة المجموع) */
const dfConv = (m, item, i) => { const [x, y] = DF_XY(i), t = el('text', { x, y: y + 26, 'text-anchor': 'middle', 'font-size': 14, 'font-weight': 800, fill: THINK_INK, direction: 'rtl', 'pointer-events': 'none' }, m); t.textContent = '= ' + item.pieces[i] + ' ' + U_('cm'); };
/* مشتّتات المجموع من أخطاء المرجع: الأعشار بلا حمل (1.7 + 1.5 = 2.12)، وجزءٌ من مئة يُقرأ عُشراً (1.05 كأنه 1.5)، ثم عُشرٌ زائد أو ناقص */
function decFenceSums(item, sel) { const S = sel.map(i => item.pieces[i]), T = S.reduce((a, b) => a + b, 0), out = [];
  const W = S.reduce((a, c) => a + Math.floor(c / 100), 0), F = S.reduce((a, c) => a + c % 100, 0);
  if (S.every(c => c % 10 === 0) && F / 10 >= 10) out.push([W * 100 + F / 10, 'decCarry']);
  if (S.some(c => c % 100 < 10 && c % 100 > 0)) out.push([S.reduce((a, c) => a + (c % 100 < 10 && c % 100 > 0 ? Math.floor(c / 100) * 100 + (c % 100) * 10 : c), 0), 'decHund']);
  out.push([T + 10, 'decCalc'], [T - 10, 'decCalc'], [T + 100, 'decCalc']); return rkPick(T, out.filter(([v]) => v > 0), item.rk ?? 0); }
function decFenceSubs(item) { const g = item.fence, f = item.fixed, w = g - f, gd = [Math.floor(g / 100), Math.floor(g / 10) % 10, g % 10], fd = [Math.floor(f / 100), Math.floor(f / 10) % 10, f % 10];
  const dig = gd.map((x, i) => Math.abs(x - fd[i])), sub = dig[0] * 100 + dig[1] * 10 + dig[2];   /* الأصغر من الأكبر في كل خانة */
  return rkPick(w, [[sub, 'decSubDigits'], [w + 10, 'decCarry'], [w - 10, 'decCalc'], [w + 100, 'decCalc']], item.rk ?? 1); }
function decFenceDraw(svg, item, sel, o = {}) { svg.querySelectorAll('[data-built]').forEach(n => n.remove()); const g = el('g', { 'pointer-events': 'none', 'data-built': 1 }, svg), W = 280, x0 = 40, y = 70;
  const parts = [...(item.fixed ? [item.fixed] : []), ...sel.map(i => item.pieces[i])], sum = parts.reduce((a, b) => a + b, 0), kk = W / Math.max(item.fence, sum), gw = item.fence * kk;
  const box = el('rect', { x: x0 + W - gw, y, width: gw, height: 22, rx: 4, fill: 'none', stroke: o.col || css('--ink') || LENC.ink, 'stroke-width': 2, 'stroke-dasharray': o.col ? null : '6 4' }, g);
  for (const px of [x0 + W - gw, x0 + W]) el('rect', { x: px - 3, y: y - 10, width: 6, height: 42, rx: 2, fill: '#8a5a3a' }, g);   /* عمودا السور */
  let x = x0 + W; parts.forEach((c, i) => { const w = c * kk; el('rect', { x: x - w, y: y + 2, width: w, height: 18, fill: i % 2 ? '#b9794e' : '#d39a66', stroke: '#8a5a3a', 'stroke-width': 1.5, 'data-piece': c, opacity: o.faint ? .45 : null }, g); x -= w; });
  if (o.gap && parts.length && sum !== item.fence) { const a = x0 + W - Math.min(sum, item.fence) * kk, b = x0 + W - Math.max(sum, item.fence) * kk; el('rect', { x: b, y: y - 4, width: a - b, height: 30, fill: sum < item.fence ? 'none' : 'rgba(200,57,45,.18)', stroke: '#c8392d', 'stroke-width': 2.4, 'stroke-dasharray': '4 3', 'data-gap': sum < item.fence ? 'short' : 'over', opacity: o.faint ? .6 : null }, g); }
  if (o.faint) g.dataset.faint = 1; return { g, box, sum }; }
ITEM.decFenceGame = {
  make(spec) { const n = spec.pieces.length, goal = spec.fence - (spec.fixed || 0); let okMask = null, cnt = 0; for (let m = 1; m < 1 << n; m++) { if (spec.fixed && (m & (m - 1))) continue; let s = 0; for (let i = 0; i < n; i++) if (m >> i & 1) s += spec.pieces[i]; if (s === goal) { cnt++; if (okMask == null) okMask = m; } }
    /*T*/if (TESTHOOK && cnt !== 1) testBug('decFenceGame: ليس للسور قطعٌ وحيدة تُغلقه: ' + cnt);/*/T*/
    const it = { ...spec, step: 0, okMask, want: goal, tag: 'dec-fence' + (spec.fixed ? '-fix' : '') }; if (spec.fixed) { it.subs = decFenceSubs(it); it.ch = it.subs.map(([v]) => DFM(v)); } else it.ch = [DFM(goal), DFM(goal + 10), DFM(goal - 10)]; return it; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(250), t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected, ctx = { svg };
    const gl = el('text', { x: 180, y: 46, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: css('--ink') || LENC.ink, direction: 'rtl' }, svg); gl.textContent = labelText('lenGoal') + ' ' + lenTxt(DFM(item.fence));
    const okIdx = item.pieces.map((c, i) => i).filter(i => item.okMask >> i & 1);
    const cards = item.pieces.map((c, i) => { const [x, y] = DF_XY(i), g = lenCard(svg, x, y, DFV(item, i), { w: 74, h: 70, fs: 14 }); g.querySelector('text').setAttribute('y', 0); g.dataset.pc = i; return g; });   /* الطول أعلى البطاقة، وتحته مكانٌ للسنتيمتر في المساعدة */
    const mark = (i, on) => { cards[i].querySelector('rect').setAttribute('fill', on ? '#f2d38a' : '#fffdf6'); cards[i].setAttribute('aria-pressed', String(on)); };
    if (item.fixed) { decFenceDraw(svg, item, []);
      if (item.step === 0) {   /* التركيب: كم بقي من السور؟ */
        let subs = item.subs; if (TG(0)) { ciEq(helpG(svg), 180, 118, `${decFmt(item.fence / 100)} − ${decFmt(item.fixed / 100)} = ؟`, THINK_INK, 17); subs = subs.filter(([v, e]) => e !== 'decCalc'); await S('gen.dec.together.dfSub'); } else gmQ(tries === 0 ? item.q || 'gen.dec.q.dfSub' : 'gen.dec.q.dfSub', isLive);
        const k = await choosePick(shuffle(lenOpts(subs.map(([v]) => DFM(v)))), lenKey(DFM(item.want))); gmOff(); if (k !== lenKey(DFM(item.want))) { live = false; return { ans: 'sub|' + k, ctx }; } item.step = 1; tapAnswered(); SFX.tick(); }
      const gx = 40 + (280 - item.fixed * 280 / item.fence) / 2, lt = el('text', { x: gx, y: 86, 'text-anchor': 'middle', 'font-size': 15, 'font-weight': 800, fill: DEC.ok, direction: 'rtl', 'data-left': 1 }, svg); lt.textContent = labelText('lenLeft') + ' ' + lenTxt(DFM(item.want));   /* ما بقي مكتوبٌ في فراغ السور نفسه */
      if (TG(1)) { const m = helpG(svg); el('rect', { x: 40, y: 66, width: 280 - item.fixed * 280 / item.fence, height: 30, fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '5 4' }, m); await S('gen.dec.together.dfPick'); } else gmQ('gen.dec.q.dfPick', isLive);
      const T = cards.map((g, i) => ({ g, k: String(i), label: lenTxt(DFV(item, i)) })), k = +(await tapOne(T, { ok: String(okIdx[0]), pad: 56 })); tapAnswered(); mark(k, true); SFX.tick();
      const D = decFenceDraw(svg, item, [k], { gap: true }); ctx.sel = [k]; live = false; await sleep(FAST ? 20 : 600);
      if (D.sum === item.fence) return { ans: 'ok', ctx }; return { ans: 'pick|' + D.sum, ctx }; }
    /* الخطوة الأولى: يختار القطع (لمسةٌ ثانية تعيدها)، والمجموع لا يُكتب */
    const on = new Set(TG(0) ? [okIdx[0]] : item.sel || []); on.forEach(i => mark(i, true)); decFenceDraw(svg, item, item.step === 0 && item.prevSel && !TG(0) ? item.prevSel : [], { gap: true, faint: true });   /* المحاولة السابقة باهتةً على السور بفجوتها أو زيادتها، والمساعدة تشير إليها */   /* اختيار الطفل السابق باقٍ يعدّله، والحلّ المشترك بقطعةٍ صحيحة واحدة */
    if (item.step === 0) { if (TG(0)) await S('gen.dec.together.dfSel'); else gmQ(tries === 0 ? item.q || 'gen.dec.q.dfSel' : 'gen.dec.q.dfSel', isLive);
      cards.forEach((g, i) => { g.setAttribute('role', 'button'); g.setAttribute('tabindex', 0); g.setAttribute('aria-label', plain(lenTxt(DFV(item, i)))); g.setAttribute('aria-pressed', String(on.has(i))); g.style.cursor = 'pointer';
        let t1 = 0; const tog = () => { const t = performance.now(); if (t - t1 < 350) return; t1 = t; if (on.has(i)) on.delete(i); else on.add(i); mark(i, on.has(i)); SFX.tick(); }; g.onclick = tog;   /* لمستان سريعتان على قطعةٍ لا تختارانها ثم تعيدانها (X-01) */ g.onkeydown = e => { if (isActKey(e)) { e.preventDefault(); tog(); } }; });
      routeClicks(cards); /*T*/window.__dfAt = i => { const r = cards[i].getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }; window.__dfOn = () => [...on].sort(); window.__dfWant = okIdx.slice();/*/T*/
      AUTO({ kind: 'dfSel', ok: () => { item.pieces.forEach((c, i) => { if (okIdx.includes(i) !== on.has(i)) cards[i].onclick(); }); rulDoneBtn().click(); }, wrong: () => { const bad = item.pieces.map((c, i) => i).find(i => !okIdx.includes(i)); item.pieces.forEach((c, i) => { if ((i === okIdx[0] || i === bad) !== on.has(i)) cards[i].onclick(); }); rulDoneBtn().click(); } });
      await rulDone(() => { cards.forEach(g => { g.onclick = null; g.onkeydown = null; g.removeAttribute('role'); g.removeAttribute('tabindex'); g.style.cursor = ''; }); REPLAY_HOOK = null; }, () => on.size > 0);
      item.sel = [...on].sort((a, b) => a - b); item.step = 1; tapAnswered(); SFX.tick(); }
    /* الخطوة الثانية: قبل أن تُوضع القطع، كم طولها معاً؟ */
    const sel = item.sel, sums = decFenceSums(item, sel), T = sel.reduce((a, i) => a + item.pieces[i], 0); ctx.sel = sel;
    if (TG(1)) { const m = helpG(svg); sel.forEach(i => dfConv(m, item, i)); ciEq(m, 180, 118, sel.map(i => item.pieces[i]).join(' + ') + ' = ؟', THINK_INK, 17); await S('gen.dec.together.dfSum'); }   /* كل قطعةٍ بالسنتيمتر والجمع مكتوباً، والناتج للطفل */
    else gmQ('gen.dec.q.dfSum', isLive);
    item.sums = sums; const k = await choosePick(shuffle(lenOpts(sums.map(([v]) => DFM(v)))), lenKey(DFM(T))); gmOff();
    if (k !== lenKey(DFM(T))) { live = false; return { ans: 'sum|' + k, ctx }; }
    tapAnswered(); for (let n = 1; n <= sel.length; n++) { decFenceDraw(svg, item, sel.slice(0, n)); SFX.tick(); await sleep(FAST ? 10 : 380); }   /* القطع تُوضع على السور واحدةً واحدة */
    const D = decFenceDraw(svg, item, sel, { gap: true }); live = false; await sleep(FAST ? 20 : 500);
    if (D.sum === item.fence) return { ans: 'ok', ctx }; item.step = 0; item.prevSel = sel.slice(); return { ans: 'sel|' + D.sum, ctx }; },   /* السور لم يُغلق: الاختيار من جديد، والقطع على السور تُري الفجوة أو الزيادة */
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'sel' || w === 'pick') return { ok: false, err: +v < item.fence ? 'decFenceShort' : 'decFenceOver' };
    const L = w === 'sub' ? item.subs : item.sums || []; return { ok: false, err: (L.find(([x]) => lenKey(DFM(x)) === v) || [])[1] || 'decCalc' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const parts = [...(item.fixed ? [item.fixed] : []), ...(c.sel || []).map(i => item.pieces[i])]; decFenceDraw(c.svg, item, c.sel || [], { col: DEC.ok });
      c.svg.querySelectorAll('[data-left]').forEach(n => n.remove()); const t = el('text', { x: 180, y: 124, 'text-anchor': 'middle', 'font-size': 18, 'font-weight': 800, fill: DEC.ok, direction: 'ltr', 'data-dfok': 1 }, c.svg); t.textContent = `${parts.map(p => decFmt(p / 100)).join(' + ')} = ${decFmt(item.fence / 100)}`; } },   /* الصواب يُري نتيجته: السور مغلق، والجمع مكتوب */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, s = item.step, a = String(r && r.ans || ''), [w, v] = a.split('|'); if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (w === 'sel' || w === 'pick') { const got = +v; hintCard(c.svg, 180, 118, got < item.fence ? `${labelText('lenLeft')} ${lenTxt(DFM(item.fence - got))}` : `${labelText('lenOver')} ${lenTxt(DFM(got - item.fence))}`); }   /* من اختيار الطفل: ما بقي أو ما زاد */
      else if (w === 'sub') { hintCard(c.svg, 180, 118, `${decFmt(item.fence / 100)} ${U_('m')} = ${item.fence} ${U_('cm')}`); }   /* الطول كلّه بالوحدة الصغرى */
      else (c.sel || []).forEach(i => dfConv(m, item, i)); }   /* كل قطعةٍ بالسنتيمتر */
    await S(w === 'sel' || w === 'pick' ? 'gen.dec.hint.dfSel' : w === 'sub' ? 'gen.dec.hint.dfSub' : 'gen.dec.hint.dfSum'); void s; },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; if (c && c.svg && c.svg.isConnected) { c.svg.querySelectorAll('[data-help], [data-left]').forEach(e => e.remove()); const okIdx = item.pieces.map((x, i) => i).filter(i => item.okMask >> i & 1); decFenceDraw(c.svg, item, okIdx, { col: DEC.ok }); }
    item.step = 3; await S(item.fixed && s0 === 0 ? 'gen.dec.reveal.dfLeft' : 'gen.dec.reveal.dfFence', { noGap: true }); await S(lenLn(DFM(item.fixed && s0 === 0 ? item.want : item.fence)), { append: true }); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* =====================================================================
   «صحّح ثم علّل» (fixWhy): مغامرات فوضى في م3 («ويصحّحها الطفل ويذكر السبب»): fix بندٌ يصحّح به خطأ فوضى، ثم why: [السبب الصحيح، مشتّتان] بمعرّفات جملها،
   وwq سؤال السبب، وwhyErr وسوم المشتّتين. والسلّم في كل خطوة: البند نفسه بدرجاته، ثم السبب بدرجاته (المستوى الثاني: ما اختاره الطفل معلَّم، والحلّ المشترك ببطاقتين)
   ===================================================================== */
ITEM.fixWhy = {
  make(spec) { const t = itemType(spec.fix), I = ITEM[t], inner = I.make(spec.fix); inner.itype = t; inner.spec = spec.fix; return { ...spec, it: t, inner, step: 0, tag: inner.tag + '-why' }; },
  async ask(item, mode, tries) { const I = ITEM[item.it], t0 = item.step, TW = tries >= 3 && t0 === 1; item.__try = tries;
    if (item.step === 0) { const r = await I.ask(item.inner, mode, tries), j = I.judge(item.inner, r.ans); item.r0 = r; item.j0 = j; if (!j.ok) return { ans: 'fix|' + String(r.ans), ctx: r.ctx };
      if (I.onOk) await I.onOk(item.inner, r, j); item.step = 1; tapAnswered(); await sleep(FAST ? 10 : 300); }
    newStage(24, null).dataset.nodraw = 1;   /* السبب بطاقاتٌ طويلة ثلاث تحتاج المسرح كلّه (كـ«أقنعني بسببين»)، والتصحيح قيل قبلها */
    const opts = item.why.map((id, i) => ({ id, k: 'w' + i, ok: i === 0 })).filter((o, i) => !(TW && i === 2)), wq = TW ? 'gen.why.together' : item.wq || 'gen.why.q';   /* الحلّ المشترك: بطاقتان، والاختيار للطفل */
    await S(wq); const cp = cardPick(opts, { intro: wq }); fitDense();
    if (t0 === 1 && tries === 2 && item._no) for (const b of cp.btns) if (item._no.includes(b.dataset.k)) b.classList.add('no', 'tried');   /* المستوى الثاني: ما جُرِّب معلَّمٌ حتى يجيب */
    const c = await cp.p; cp.done(); return { ans: c.ok ? 'ok' : 'why|' + c.k, ctx: { cp, c } }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; if (w === 'fix') return item.j0;
    (item._no = item._no || []).push(v); return { ok: false, err: (item.whyErr || [])[+v.slice(1) - 1] || 'reasonWrong' }; },
  onOk(item, r) { SFX.good(); if (r && r.ctx && r.ctx.cp) { const b = r.ctx.cp.btns.find(x => x.dataset.k === r.ctx.c.k); if (b) b.classList.add('ok'); } },
  onWrong(item, r) { SFX.soft(); if (item.step === 0) { const I = ITEM[item.it]; if (I.onWrong) return I.onWrong(item.inner, item.r0, item.j0); } else if (r && r.ctx && r.ctx.cp) { const b = r.ctx.cp.btns.find(x => x.dataset.k === r.ctx.c.k); if (b) b.classList.add('no'); } },
  async hint2(item, r, err) { if (item.step === 0) { const I = ITEM[item.it]; return I.hint2(item.inner, item.r0, err); } await S(item.wh || 'gen.why.hint'); },
  async together(item, r, err) { if (item.step === 0) { const I = ITEM[item.it]; if (I.together) return I.together(item.inner, item.r0, err); } },
  async reveal(item, r) { const s0 = item.step; item.step = 2; if (s0 === 0) { const I = ITEM[item.it]; await I.reveal(item.inner, item.r0); }   /* التصحيح بجوابه، ثم السبب */
    if (r && r.ctx && r.ctx.cp) { const b = r.ctx.cp.btns.find(x => x.dataset.k === 'w0'); if (b) b.classList.add('ok'); } await S(item.why[0]); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
