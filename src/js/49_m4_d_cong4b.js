/* =====================================================================
   M4-U3 «التطابق والتشابه»: الألعاب الحركية (D288 (2))، وأدوات ألعاب U3 وU4 المشتركة
   د1 «القطع المتطابقة» (cgPieceGame): يلمس القطعة المطابقة، ثم يديرها حتى توافق الأصل فتُنقل فوقه، ثم السبب
   د2 «أين الزاوية؟» (cgAngGame): يضع الفرجار حيث يبدأ الضلع الثالث، ثم يلمس ما يقطعه القوس من الشعاع، ثم يعلن التطابق أو عدمه
   د3 «مكبّر الصور» (enZoomGame): يختار المعامل (أو يستنتجه من ضلعٍ كبُر)، ثم يمدّ العرض والارتفاع، والقطر من الركن يتحقّق
   د5 «محقّق الرباعيات» (qdDetGame): يقلب بطاقات القطرين واحدةً واحدة، ويسمّي الرباعي حين تكفي، ثم السبب
   ===================================================================== */
const gmQ = (id, live) => { const f = () => S(id); f(); REPLAY_HOOK = f; REPLAY_HOOK.live = live; };
const gmOff = () => document.querySelectorAll('#stage .choices').forEach(x => x.remove());
const gmIco = plus => `<svg viewBox="0 0 20 20" width="20" height="20" aria-hidden="true" style="vertical-align:middle"><path d="${plus ? 'M3 8.5h5.5V3h3v5.5H17v3h-5.5V17h-3v-5.5H3z' : 'M3 8.5h14v3H3z'}" fill="currentColor"/></svg>`;
/* زرّا ضبطٍ و«تمّ»: n من lo إلى hi، والهدف في item.stepN (للّمس الحقيقي، __gmN)، وAUTO بنوع gmStep؛ atLeast: «تمّ» لا يُقبل قبل أول ضغطة فوق lo */
async function gmStep(item, n0, lo, hi, want, labels, redraw, o = {}) { let n = n0; redraw(n); item.stepN = want;
  const St = dqSteps(labels, d => { const v = Math.max(lo, Math.min(hi, n + d)); if (v === n) return false; n = v; redraw(n); return true; }, { vert: !!o.vert, icons: o.icons, iconOnly: o.iconOnly });
  /*T*/window.__gmN = () => n;/*/T*/
  AUTO({ kind: 'gmStep', ok: () => { n = want; redraw(n); rulDoneBtn().click(); }, wrong: () => { n = want > lo + (o.atLeast ? 1 : 0) ? want - 1 : want + 1; redraw(n); rulDoneBtn().click(); } });
  await rulDone(() => { St.off(); REPLAY_HOOK = null; }, o.atLeast ? () => n > lo : null); hush(); return n; }
/* أهدافٌ حلقاتٌ بلا تعبئة على المسرح (data-spot) */
/* gmSpots في 49_m4_b_pre.js (للألعاب كلها) */
const gmTween = (ms, fn) => symTween(FAST ? 20 : ms, fn);
/* دائرةٌ بما يقع منها داخل الإطار الورقي وحده (بلا clip-path: مساعدةٌ تُحمل إلى المسرح التالي تفقد مرجع القصّ) */
function gmArcIn(g, C, r, o = {}) { const sv = g.ownerSVGElement || g, vb = sv.viewBox && sv.viewBox.baseVal, H = vb && vb.height ? vb.height : 262, inF = P => P[0] > 22 && P[0] < 338 && P[1] > 16 && P[1] < H - 16; let d = '', on = false;
  for (let a = 0; a <= 360; a += 2) { const P = angP(C, a, r); if (inF(P)) { d += (on ? 'L' : 'M') + P[0].toFixed(1) + ' ' + P[1].toFixed(1); on = true; } else on = false; }
  return el('path', { d, fill: 'none', stroke: o.col || CG.b, 'stroke-width': o.w || 2.4, 'stroke-dasharray': o.dash || null, 'pointer-events': 'none' }, g); }

/* ---------- د1 «القطع المتطابقة» (cgPieceGame): orig، cands [المطابق بترتيبٍ دوريّ، ثم مشتّتان]، rots (دوران المشتّتين في بطاقتيهما)، kw ضغطات الدوران ---------- */
/* زاوية الدوران التي تجعل المطابقَ على وضع الأصل: الضلع الأول منه على ضلع الأصل الذي يساويه (بلا انعكاس: الترتيب دوريّ) */
function cgPcTheta(orig, cand) { const s = [0, 1, 2].find(i => cand.every((v, j) => v === orig[(j + i) % 3])); if (s == null) return null;
  const P = cgTriPts(orig, { u: 10, cx: 0, y: 0 }), Q = cgTriPts(cand, { u: 10, cx: 0, y: 0 }), A = (X, Y) => Math.atan2(Y[1] - X[1], Y[0] - X[0]) * 180 / Math.PI;
  return A(P[s], P[(s + 1) % 3]) - A(Q[0], Q[1]); }
const cgPcRot = (item, k) => item.th - 30 * (k - item.kw);
const cgPcU = item => Math.min(10, 80 / Math.max(...item.cands.flat()));
/* موضع القطعة المدارة دوراناً صحيحاً بحيث تقع رؤوسها على رؤوس الأصل: cgTri يضع المثلث بإطاره، فتُنقل بفرق المركزين (مثلثان متطابقان بالاتجاه نفسه بعد الدوران) (المراجع A لدفعة U4/U3، 1) */
function cgPcLand(svg, item, Po, u2, at) { const t = el('g', { visibility: 'hidden' }, svg), P = cgTri(t, item.cands[0], { cx: at[0], y: at[1], u: u2, rot: cgPcRot(item, item.kw), col: CG.b, fill: CG.fb }); t.remove();
  const c = Q => [(Q[0][0] + Q[1][0] + Q[2][0]) / 3, (Q[0][1] + Q[1][1] + Q[2][1]) / 3], a = c(Po), b = c(P); return [at[0] + a[0] - b[0], at[1] + a[1] - b[1]]; }
const cgPcFit = (P, Po) => Math.max(...P.map(p => Math.min(...Po.map(q => Math.hypot(p[0] - q[0], p[1] - q[1])))));   /* أبعد رأسٍ من القطعة عن أقرب رأسٍ من الأصل */
ITEM.cgPieceGame = {
  make(spec) { const th = cgPcTheta(spec.orig, spec.cands[0]); /*T*/if (TESTHOOK && (th == null || spec.cands.filter(c => cgRel(spec.orig, c) === 'cong').length !== 1)) testBug('cgPieceGame: المطابق ليس بترتيبٍ دوريّ أو ليس وحده');/*/T*/
    const order = shuffle([0, 1, 2]), whys = shuffle(['sss', 'looks', 'ang']); return { ...spec, step: 0, th, order, want: String(order.indexOf(0)), whys, ch: whys.map(k => [k]), chLab: whys.map(k => labelText('cgWhy.' + k)), tag: 'cg-piece' }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(284), g = el('g', { 'pointer-events': 'none' }, svg), ctx = { svg, g }, t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    const u = cgPcU(item), X = [284, 180, 76];   /* مسرح 284 كـ cgPick: الأطوال المرتّبة تحت البطاقات في الحلّ المشترك */
    if (item.step === 0) { const Po = cgTri(g, item.orig, { cx: 196, y: 86, u, col: CG.c, fill: CG.fc, fs: 17 }); preLab(g, 318, 40, labelText('cgOrig'), { dir: 'rtl', fs: 15, anchor: 'start' }); ctx.Po = Po; ctx.Pc = [];
      const T = item.order.map((ci, pos) => { const t = el('g', { 'data-card': pos }, svg); el('rect', { x: X[pos] - 50, y: 112, width: 100, height: 118, rx: 12, fill: CG.card, stroke: CG.edge, 'stroke-width': 2 }, t);
        const rot = ci === 0 ? cgPcRot(item, 0) : (item.rots || [30, -20])[ci - 1], P = cgTri(t, item.cands[ci], { cx: X[pos], y: 198, u, rot, col: CG.a, fill: CG.fa, fs: 17, fit: [X[pos] - 38, X[pos] + 38], fitY: [132, 210] });   /* أطوال القطع بخطٍّ 17: 11.6 بكسلاً على أضيق شاشة لا 8.9 (المراجع B لدفعة U4/U3، 9) */ ctx.Pc.push([P, item.cands[ci]]); return { g: t, k: String(pos), label: labelText('pfSet.' + pos) }; });
      if (TG(0)) { const m = helpG(svg), srt = s => cgSorted(s).map(v => MS(String(v))).join('، '); preLab(m, 92, 40, srt(item.orig), { col: CG.hl, fs: 15 });   /* يسار الأصل لا فوق رأسه */ item.order.forEach((ci, pos) => preLab(m, X[pos], 262, srt(item.cands[ci]), { col: CG.hl, fs: 14 }));   /* تحت البطاقات لا على أعداد قطعها */ await S('gen.cg.together.pcPick'); }   /* الأطوال مرتّبة، والمقارنة للطفل */
      else gmQ(tries === 0 ? item.q || 'gen.cg.q.pcPick' : 'gen.cg.q.pcPick', isLive);
      const k = await tapOne(T, { ok: item.want, pad: false }); hush(); T.forEach(t => { t.g.onclick = null; t.g.removeAttribute('role'); t.g.removeAttribute('tabindex'); });
      if (k !== item.want) { live = false; ctx.pick = +k; return { ans: 'pick|' + k, ctx }; } item.step = 1; SFX.tick(); }
    svg.querySelectorAll('[data-card]').forEach(e => e.remove()); g.innerHTML = '';
    const u2 = Math.min(13, 118 / Math.max(...item.orig)), O = [262, 168], L = [96, 168], Po = cgTri(g, item.orig, { cx: O[0], y: O[1], u: u2, col: CG.c, fill: CG.fc }); preLab(g, O[0], 258, labelText('cgOrig'), { dir: 'rtl', fs: 15 }); ctx.Po = Po;
    const lo = item.orig.indexOf(Math.max(...item.orig)), lc = item.cands[0].indexOf(Math.max(...item.cands[0])), pc = el('g', { 'pointer-events': 'none' }, svg); ctx.pc = pc;
    const draw = (k, at = L, hl, nolab) => { pc.innerHTML = ''; ctx.P = cgTri(pc, item.cands[0], { cx: at[0], y: at[1], u: u2, rot: cgPcRot(item, k), col: CG.b, fill: CG.fb, labels: !nolab }); if (hl) hlSeg(pc, ctx.P[lc], ctx.P[(lc + 1) % 3], H2C[2]); };   /* hl: الأطول ملوّناً يدور معها */
    if (item.step === 1) { const tg = TG(1), k0 = tg ? item.kw - 1 : 0;
      if (tg) { draw(k0, L, true); hlSeg(helpG(svg), Po[lo], Po[(lo + 1) % 3], H2C[2]); await S('gen.cg.together.pcRot'); }   /* الأطولان بلونٍ واحد، وبقيت ضغطةٌ واحدة */
      else gmQ('gen.cg.q.pcRot', isLive);
      const hl = tg || !!item.hlRot, k = await gmStep(item, k0, item.kw - 5, item.kw + 6, item.kw, ['c9TurnCw', 'c9TurnCcw'], v => draw(v, L, hl), { icons: [c9TurnIcon(-1), c9TurnIcon(1)] });   /* بعد المستوى الثاني: الأطول ملوّناً يدور معها */
      if (k !== item.kw) { live = false; ctx.k = k; return { ans: 'rot|' + k, ctx }; }
      const D = cgPcLand(svg, item, Po, u2, L); item.step = 2; SFX.tick(); await gmTween(700, t => draw(item.kw, [L[0] + (D[0] - L[0]) * t, L[1] + (D[1] - L[1]) * t], false, t >= 1)); }   /* تُنقل فوق الأصل فتنطبق رؤوسها على رؤوسه */
    else draw(item.kw, cgPcLand(svg, item, Po, u2, L), false, true);   /* منطبقةً: أعدادها أعداد الأصل، فلا تُكتب مرّتين */
    /*T*/if (TESTHOOK) window.__pcFit = cgPcFit(ctx.P, Po);/*/T*/
    cgPcTicks(g, Po); ctx.done = true;
    if (TG(2)) { const m = helpG(svg), C = [(Po[0][0] + Po[1][0] + Po[2][0]) / 3, (Po[0][1] + Po[1][1] + Po[2][1]) / 3];   /* الحلّ المشترك: «الطول = الطول» جنب كل ضلع، والسبب للطفل */
      [0, 1, 2].forEach(i => { const A = Po[i], B = Po[(i + 1) % 3], v = MS(String(item.orig[i])), t = Po.labs && Po.labs[i]; hlSeg(m, A, B, H2C[i]); if (t) { t.textContent = v + ' = ' + v; t.setAttribute('fill', H2C[i]); const x = +t.getAttribute('x'); t.setAttribute('x', Math.max(46, Math.min(314, x))); } });   /* «الطول = الطول» في موضع عدد كل ضلعٍ نفسه، داخل الإطار */
      await S('gen.cg.together.pcWhy'); } else gmQ('gen.cg.q.pcWhy', isLive);
    const k = await choosePick(item.whys.map(w => [w, labelText('cgWhy.' + w), '<i></i>', 'gen.cg.why.' + w]), 'sss'); live = false; gmOff(); return { ans: 'why|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|');
    if (w === 'pick') return { ok: false, err: cgRel(item.orig, item.cands[item.order[+v]]) === 'sim' ? 'cgSimAsCong' : 'cgSideOff' }; if (w === 'rot') return { ok: false, err: 'cgRotOff' };
    return v === 'sss' ? { ok: true } : { ok: false, err: v === 'ang' ? 'preCaseAaa' : 'cgLooks' }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (err === 'cgRotOff') { const lo = item.orig.indexOf(Math.max(...item.orig)); hlSeg(m, c.Po[lo], c.Po[(lo + 1) % 3], H2C[2]); item.hlRot = true; ciRule(m, 180, [36, 70], labelText('cgAskRot'), CG.hl, 15); }   /* الأطول في الأصل، وفي القطعة يدور معها من المحاولة التالية */
      else if (!c.done && c.Pc) { const col = v => { const i = item.orig.indexOf(v); return i < 0 ? '#9aa7b0' : H2C[i]; };   /* طول الأصل بلونه في كل قطعة، وما ليس من أطواله رماديّ: المطابق بألوان الأصل الثلاثة */
        const thin = (P, s) => [[0, 1, s[0]], [1, 2, s[1]], [2, 0, s[2]]].forEach(([i, j, v]) => hlSeg(m, P[i], P[j], col(v), { w: 5 })); thin(c.Po, item.orig); c.Pc.forEach(([P, s]) => thin(P, s)); }
      else if (c.Po) { [0, 1, 2].forEach(i => hlSeg(m, c.Po[i], c.Po[(i + 1) % 3], H2C[i], { w: 5 })); ciRule(m, 180, [36, 70], labelText('cgAskSame'), CG.hl, 15); } }   /* السبب: الأضلاع المنطبقة ملوّنة، وسؤالٌ لا جواب */
    await S(err === 'cgRotOff' ? 'gen.cg.hint.pcRot' : err === 'cgLooks' || err === 'preCaseAaa' ? 'gen.cg.hint.pcWhy' : 'gen.cg.hint.pick'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; if (c && c.svg.isConnected) { c.svg.querySelectorAll('[data-card], [data-help]').forEach(e => e.remove()); if (c.pc) c.pc.remove(); c.g.innerHTML = '';
      const u2 = Math.min(13, 118 / Math.max(...item.orig)), Po = cgTri(c.g, item.orig, { cx: 262, y: 168, u: u2, col: CG.c, fill: CG.fc }); preLab(c.g, 262, 258, labelText('cgOrig'), { dir: 'rtl', fs: 15 });
      const D = cgPcLand(c.svg, item, Po, u2, [96, 168]), P = cgTri(c.g, item.cands[0], { cx: D[0], y: D[1], u: u2, rot: cgPcRot(item, item.kw), col: CG.b, fill: CG.fb }); cgPcTicks(c.g, Po); /*T*/if (TESTHOOK) window.__pcFit = cgPcFit(P, Po);/*/T*/ }
    item.step = 3; await S('gen.cg.reveal.pc'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
function cgPcTicks(g, P) { [0, 1, 2].forEach(i => preTicks(g, P[i], P[(i + 1) % 3], i + 1, CG.ok)); }

/* ---------- د2 «أين الزاوية؟» (cgAngGame): cs sas | ssa | asa، p القاعدة، th الزاوية عند رأسها V؛ L الضلع الثالث المعلوم (sas وssa)، th2 الزاوية الثانية عند W (asa)؛ mir: V عند ب ---------- */
/* sas: الضلع الثالث من V على الشعاع (الزاوية بين الضلعين) فمثلثٌ واحد؛ ssa: من W فقد يقطع الشعاع مرتين؛ asa: شعاعٌ ثانٍ من W بالزاوية الثانية يلتقي الأول مرةً واحدة
   الخطوات: 0 الفرجار (أو رأس الزاوية الثانية)، 1 التقاطع ثم «نقطةٌ أخرى / لا غيرها» بعد كل تقاطع، 2 أين الزاوية من الضلعين (أو الضلع من الزاويتين)، 3 كم مثلثاً وهل تكفي
   (المراجع A لدفعة U4/U3، 4: الحكم الذي هو درس اللعبة للطفل؛ وASA جولةً ثالثة) */
function cgAgRoots(it) { const p = it.p, c = Math.cos(it.th * Math.PI / 180), s = Math.sin(it.th * Math.PI / 180);
  if (it.cs === 'asa') return [p * Math.sin(it.th2 * Math.PI / 180) / Math.sin((it.th + it.th2) * Math.PI / 180)];
  const q = it.L; if (it.cs === 'sas') return [q]; const D = q * q - p * p * s * s; if (D < 0) return []; const r = Math.sqrt(D); return [p * c - r, p * c + r].filter(t => t > .2); }
function cgAgGeo(it) { const R = cgAgRoots(it), Lr = Math.max(...R, it.L || 0) + 1.6, c = Math.cos(it.th * Math.PI / 180), s = Math.sin(it.th * Math.PI / 180);
  const xl = Math.min(0, Lr * c), xr = Math.max(it.p, Lr * c), u = Math.min(26, 262 / (xr - xl), 114 / (Lr * s)), sg = it.mir ? -1 : 1, x0 = it.mir ? 316 + xl * u : 44 - xl * u;
  const V = [x0, 180], W = [x0 + sg * it.p * u, 180], dir = it.mir ? 180 - it.th : it.th, at = t => angP(V, dir, t * u), dir2 = it.cs === 'asa' ? (it.mir ? it.th2 : 180 - it.th2) : null;
  return { u, V, W, dir, dir2, at, R, Lr, Cn: it.cs === 'sas' ? V : W, nV: it.mir ? 'ب' : 'أ', nW: it.mir ? 'أ' : 'ب' }; }
/* مرشّحات الخطوة: التقاطعات، ومشتّتان على أحد الخطّين وحده، كلٌّ على 52 وحدةً على الأقل من التقاطعات ومن غيره (40 بكسلاً على أضيق شاشة؛ المراجع B لدفعة U4/U3، 2 و4) */
function cgAgSpots(it, G) { const T = G.R.map((t, i) => ['x' + i, G.at(t)]), dist = (P, L) => Math.min(...L.map(([, Q]) => Math.hypot(P[0] - Q[0], P[1] - Q[1]))), D = [];
  const inF = P => P[0] > 34 && P[0] < 326 && P[1] > 28 && P[1] < 236 && Math.hypot(P[0] - G.V[0], P[1] - G.V[1]) > 40 && Math.hypot(P[0] - G.W[0], P[1] - G.W[1]) > 40, pool1 = [], pool2 = [];   /* لا على الرأسين ولا عند حرفيهما */
  for (let t = .4; t <= G.Lr + 1e-6; t += .2) pool1.push(G.at(t));   /* على الشعاع الأول وحده */
  if (it.cs === 'asa') for (let t = .4; t <= G.Lr + 1e-6; t += .2) pool2.push(angP(G.W, G.dir2, t * G.u));   /* على الثاني وحده */
  else for (let a = 4; a <= 176; a += 4) pool2.push(angP(G.Cn, a, it.L * G.u));   /* على القوس وحده */
  for (const pool of [pool1, pool2]) { const ok = pool.filter(inF).map(P => [P, dist(P, T.concat(D))]).filter(([, d]) => d >= 52).sort((x, y) => y[1] - x[1]); if (ok.length) D.push(['d' + D.length, ok[0][0]]); }   /* أبعدها عن التقاطعات: 52 وحدةً على الأقل (40 بكسلاً على أضيق شاشة) */
  return T.concat(D); }
function cgAgBase(svg, it, G) { const g = el('g', { 'pointer-events': 'none' }, svg), E = G.at(G.Lr);
  geoLine(g, G.V[0], G.V[1], E[0], E[1], { color: CG.q, w: 3 }); geoLine(g, G.V[0], G.V[1], G.W[0], G.W[1], { color: CG.a, w: 4.4 });
  arArc(g, G.V, it.mir ? 180 - it.th : 0, it.mir ? 180 : it.th, { r: 30, col: CG.c, deg: it.th, dl: it.cs === 'asa' ? 14 : 30, fs: 14, fill: true });   /* عدد الزاوية أبعد عن الرأس (وفي ASA قرب قوسه: لا يلتقي عدد الزاوية الأخرى وسط المثلث): لا تقطعه حلقة التقاطع (المراجع B، 12) */
  [G.V, G.W].forEach(P => pfDot(g, P)); const clx = x => Math.max(30, Math.min(330, x)); G.lV = [clx(G.V[0] + (it.mir ? 22 : -22)), G.V[1] + 22]; G.lW = [clx(G.W[0] + (it.mir ? -22 : 22)), G.W[1] + 22]; pfLab(g, G.lV[0], G.lV[1], G.nV, { fs: 15 }); pfLab(g, G.lW[0], G.lW[1], G.nW, { fs: 15 });   /* الحرفان أبعد من حلقتي النقطتين */
  preLab(g, (G.V[0] + G.W[0]) / 2, G.V[1] + 22, MS(String(it.p)), { fs: 15, col: CG.a });
  const cx = it.mir ? 82 : 278, card = el('g', { 'data-card3': 1 }, g); el('rect', { x: cx - 56, y: 22, width: 112, height: 34, rx: 9, fill: CG.card, stroke: CG.edge, 'stroke-width': 2 }, card);
  if (it.cs === 'asa') { preLab(card, cx + 18, 45, labelText('cgAngAt') + ' ' + G.nW + ' =', { dir: 'rtl', fs: 15, col: CG.b }); degText(card, cx - 34, 45, it.th2, { size: 16, color: CG.b }); }   /* الزاوية الثانية باسم رأسها */
  else { const sd = it.cs === 'sas' ? G.nV : G.nW; preLab(card, cx, 45, sd + ' ج = ' + MS(String(it.L)), { dir: 'rtl', fs: 16, col: CG.b }); }   /* الضلع الثالث المعلوم: اسمه يقول من أين يبدأ */
  G.card = [cx - 56, 22, 112, 34]; return g; }
function cgAgArc(svg, it, G, Cn, col = CG.b, dash) { const g = el('g', { 'pointer-events': 'none' }, svg);
  if (it.cs === 'asa') { const E = angP(G.W, G.dir2, G.Lr * G.u); geoLine(g, G.W[0], G.W[1], E[0], E[1], { color: col, w: 3, dash }); arArc(g, G.W, it.mir ? 0 : 180 - it.th2, it.mir ? it.th2 : 180, { r: 26, col: CG.b, deg: it.th2, dl: 14, fs: 14, fill: true }); return g; }   /* الشعاع الثاني بزاويته */
  gmArcIn(g, Cn, it.L * G.u, { col, dash }).setAttribute('data-arc', it.L * G.u); pfDot(g, Cn); return g; }   /* data-arc: نصف القطر المرسوم (فحص C34G) */
function cgAgTri(svg, G, X, col) { const g = el('g', { 'pointer-events': 'none' }, svg); el('polygon', { points: polyStr([G.V, G.W, X]), fill: col, opacity: .22, stroke: 'none' }, g); geoLine(g, G.Cn[0], G.Cn[1], X[0], X[1], { color: CG.b, w: 3.6 }); el('circle', { cx: X[0], cy: X[1], r: 6, fill: CG.b, stroke: '#fff', 'stroke-width': 2 }, g); return g; }
const cgAgWant = it => ({ where: it.cs === 'ssa' ? 'out' : 'in', say: it.cs === 'ssa' ? 'two' : 'one' });
ITEM.cgAngGame = {
  make(spec) { const R = cgAgRoots(spec); /*T*/if (TESTHOOK && R.length !== (spec.cs === 'ssa' ? 2 : 1)) testBug('cgAngGame: عدد المثلثات لا يوافق الحالة');/*/T*/
    return { ...spec, step: 0, found: [], ph: 'tap', want: cgAgWant(spec).say, ch: [['one'], ['two']], chLab: ['one', 'two'].map(k => labelText('cgAg.' + k)), tag: 'cg-ang-' + spec.cs }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), G = cgAgGeo(item), ctx = { svg, G }, t0 = item.step, TG = k => tries >= 3 && t0 === k, asa = item.cs === 'asa'; let live = true; const isLive = () => live && svg.isConnected;
    cgAgBase(svg, item, G); const TC = [H2C[1], H2C[2]], Z = G.at(G.Lr * .55);   /* نقطةٌ ثالثة على الشعاع: لا يُحلّ الفرجار بالاستبعاد (المراجع A، 19) */
    if (item.step === 0) { const want = asa || G.Cn === G.W ? 'W' : 'V';
      if (TG(0)) { const m = helpG(svg), [x, y, w, h] = G.card, P = want === 'W' ? G.W : G.V; el('rect', { x: x - 4, y: y - 4, width: w + 8, height: h + 8, rx: 11, fill: 'none', stroke: H2C[1], 'stroke-width': 2.8 }, m); const lp = P === G.V ? G.lV : G.lW; hlRing(m, [Math.max(34, Math.min(326, lp[0])), lp[1] - 5], 12, H2C[1]); await S(asa ? 'gen.cg.together.asaAt' : 'gen.cg.together.agCenter'); }   /* البطاقة والحرف نفسه على القاعدة بلونٍ واحد، واللمس للطفل */
      else gmQ(tries === 0 ? item.q || (asa ? 'gen.cg.q.asaAt' : 'gen.cg.q.agCenter') : asa ? 'gen.cg.q.asaAt' : 'gen.cg.q.agCenter', isLive);
      const k = await gmSpots(svg, [['V', G.V], ['W', G.W], ['Z', Z]], want, { label: asa ? 'cgSpotA' : 'cgSpotC' }); hush();
      if (k !== want) { live = false; ctx.wrongC = k === 'V' ? G.V : k === 'W' ? G.W : Z; return { ans: 'center|' + k, ctx }; } item.step = 1; SFX.tick();
      if (!FAST && !asa) { const a = await c8Sweep(svg, G.Cn, item.L * G.u, 0, 180, true); a.remove(); } }   /* نصف القوس فوق القاعدة داخل الإطار، ثم الدائرة مقصوصةً عليه */
    cgAgArc(svg, item, G, G.Cn); item.found.forEach(i => cgAgTri(svg, G, G.at(G.R[i]), TC[i]));
    while (item.step === 1) { const tg = TG(1), m = tg ? helpG(svg) : null;
      if (item.ph === 'more') {   /* بعد كل تقاطع: الطفل يحكم أبقي غيره */
        const wantM = item.found.length < G.R.length ? 'more' : 'none';
        if (tg) { const E = G.at(G.Lr); hlSeg(m, G.V, E, H2C[0], { w: 7 }); if (asa) hlSeg(m, G.W, angP(G.W, G.dir2, G.Lr * G.u), H2C[0], { w: 7 }); item.found.forEach(i => hlRing(m, G.at(G.R[i]), 14, H2C[1])); await S(asa ? 'gen.cg.together.asaMore' : 'gen.cg.together.agMore'); }
        else gmQ(asa ? 'gen.cg.q.asaMoreQ' : 'gen.cg.q.agMoreQ', isLive);
        const k = await choosePick([['more', labelText('cgAgMoreL'), '<i></i>', 'gen.cg.ag.more'], ['none', labelText('cgAgNoneL'), '<i></i>', 'gen.cg.ag.none']], wantM); gmOff();
        if (k !== wantM) { live = false; return { ans: 'more|' + k, ctx }; } if (k === 'none') { item.step = 2; SFX.tick(); break; } item.ph = 'tap'; SFX.tick(); gmQ('gen.cg.q.agMore', isLive); continue; }
      if (tg) { hlSeg(m, G.V, G.at(G.Lr), H2C[0], { w: 7 }); if (asa) hlSeg(m, G.W, angP(G.W, G.dir2, G.Lr * G.u), H2C[0], { w: 7 }); await S(asa ? 'gen.cg.together.asaCut' : 'gen.cg.together.agCut'); }   /* الخطّان ملوّنان، والمشتّتان أُبعدا: يلمس الطفل الملتقى */
      else if (!item.found.length) gmQ(asa ? 'gen.cg.q.asaCut' : 'gen.cg.q.agCut', isLive); else if (t0 === 1 && tries > 0) gmQ('gen.cg.q.agMore', isLive);   /* المحاولة التالية بعد خطأ: السؤال يُعاد */
      const S0 = cgAgSpots(item, G).filter(([k]) => !(k[0] === 'x' && item.found.includes(+k.slice(1))) && !(tg && k[0] === 'd')), ok = S0.filter(([k]) => k[0] === 'x').map(([k]) => k);
      const k = await gmSpots(svg, S0, ok, { bad: S0.find(([q]) => q[0] === 'd') ? S0.find(([q]) => q[0] === 'd')[0] : undefined }); hush();
      if (k[0] !== 'x') { live = false; ctx.dec = S0.find(x => x[0] === k)[1]; return { ans: 'cut|' + k, ctx }; }
      const i = +k.slice(1); item.found.push(i); cgAgTri(svg, G, G.at(G.R[i]), TC[i]); SFX.tick(); tapAnswered(); item.ph = 'more'; }   /* قبولٌ داخل الخطوة يسلّح حارس X-01 (المراجع B لدفعة U4/U3، 2) */
    const W2 = cgAgWant(item);
    if (item.step === 2) { if (TG(2)) { const m = helpG(svg); if (asa) { hlRing(m, G.V, 22, H2C[1]); hlRing(m, G.W, 22, H2C[1]); hlSeg(m, G.V, G.W, H2C[0], { w: 7 }); } else { hlSeg(m, G.V, G.W, H2C[0], { w: 7 }); hlSeg(m, G.Cn, G.at(G.R[0]), H2C[2], { w: 7 }); } await S(asa ? 'gen.cg.together.asaWhere' : 'gen.cg.together.agWhere'); }   /* المعلومان ملوّنان: الضلعان (أو الزاويتان والضلع) */
      else gmQ(asa ? 'gen.cg.q.asaWhere' : 'gen.cg.q.agWhere', isLive);
      const k = await choosePick([['in', labelText('cgAgIn'), '<i></i>', 'gen.cg.ag.in'], ['out', labelText('cgAgOut'), '<i></i>', 'gen.cg.ag.out']], W2.where); gmOff();
      if (k !== W2.where) { live = false; return { ans: 'where|' + k, ctx }; } item.step = 3; SFX.tick(); }
    if (TG(3)) { ciRule(helpG(svg), 180, [236], labelText(asa ? 'cgRuleAsa' : 'cgRulePost'), CG.hl, 15); await S('gen.cg.together.agSay'); } else gmQ('gen.cg.q.agSay', isLive);
    const k = await choosePick(item.ch.map(([w]) => [w, labelText('cgAg.' + w), '<i></i>', 'gen.cg.ag.' + w]), item.want); live = false; gmOff(); return { ans: 'say|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'), asa = item.cs === 'asa';
    if (w === 'center') return { ok: false, err: asa ? 'cgAsaAt' : 'cgAgCenter' }; if (w === 'cut') return { ok: false, err: asa ? 'cgAsaNotOn' : 'cgAgNotOn' };
    if (w === 'more') return { ok: false, err: v === 'more' ? (asa ? 'cgAsaExtra' : 'cgAgExtra') : 'cgAgMissed' };
    if (w === 'where') return { ok: false, err: asa ? 'cgAsaWhere' : 'cgAgWhere' };
    return v === item.want ? { ok: true } : { ok: false, err: v === 'one' ? 'cgAgSay1' : 'cgAgSay2' }; },   /* الإعلان بغير ما رُسم: مثلثان وقال واحداً، أو العكس */
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), G = c.G, asa = item.cs === 'asa';
      if ((err === 'cgAgCenter' || err === 'cgAsaAt') && c.wrongC) { if (!asa) gmArcIn(m, c.wrongC, item.L * G.u, { col: THINK_INK, w: 2.2, dash: '6 5' }); hlRing(m, c.wrongC, 16, THINK_INK); ciRule(m, 180, [236], labelText(asa ? 'cgAsaAskName' : 'cgAgAskName'), CG.hl, 14); }   /* قوسٌ شبحٌ من النقطة التي اختارها، وسؤالٌ عن اسم الضلع لا جوابه (المراجع A، 2 (أ)) */
      else if (err === 'cgAgNotOn' || err === 'cgAsaNotOn') { hlSeg(m, G.V, G.at(G.Lr), H2C[0]); if (asa) hlSeg(m, G.W, angP(G.W, G.dir2, G.Lr * G.u), H2C[0]); if (c.dec) hlRing(m, c.dec, 14, THINK_INK); ciRule(m, 180, [236], labelText(asa ? 'cgAsaAskOn' : 'cgAgAskOn'), CG.hl, 14); }   /* على الخطّين معاً */
      else if (err === 'cgAgExtra' || err === 'cgAgMissed' || err === 'cgAsaExtra') { if (!asa) gmArcIn(m, G.Cn, item.L * G.u, { col: H2C[2], w: 4 }); hlSeg(m, G.V, G.at(G.Lr), H2C[0]); ciRule(m, 180, [236], labelText('cgAgAskCount'), CG.hl, 14); }   /* القوس كلّه والشعاع: كم مرةً يلتقيان؟ */
      else if (err === 'cgAgWhere' || err === 'cgAsaWhere') { pfDot(m, asa ? G.W : G.Cn); ciRule(m, 180, [236], labelText(asa ? 'cgAsaAskBetween' : 'cgAgAskBetween'), CG.hl, 14); }
      else { G.R.forEach((t, i) => hlRing(m, G.at(t), 14, H2C[1 + i])); ciRule(m, 180, [236], labelText('cgAgAskTris'), CG.hl, 14); } }   /* المثلثات المرسومة معلَّمة */
    await S(err === 'cgAgCenter' ? 'gen.cg.hint.agCenter' : err === 'cgAsaAt' ? 'gen.cg.hint.asaAt' : err === 'cgAgNotOn' ? 'gen.cg.hint.agCut' : err === 'cgAsaNotOn' ? 'gen.cg.hint.asaCut'
      : err === 'cgAgExtra' || err === 'cgAgMissed' ? 'gen.cg.hint.agMore' : err === 'cgAsaExtra' ? 'gen.cg.hint.asaMore' : err === 'cgAgWhere' ? 'gen.cg.hint.agWhere' : err === 'cgAsaWhere' ? 'gen.cg.hint.asaWhere' : 'gen.cg.hint.agSay'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step, asa = item.cs === 'asa'; if (c && c.svg.isConnected) { const G = c.G; c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); cgAgArc(c.svg, item, G, G.Cn); G.R.forEach((t, i) => { if (!item.found.includes(i)) cgAgTri(c.svg, G, G.at(t), [H2C[1], H2C[2]][i]); }); if (s0 === 0) hlRing(c.svg, asa ? G.W : G.Cn, 16, CG.ok); }
    item.step = 4; await S(s0 === 0 ? (asa ? 'gen.cg.reveal.asaAt' : 'gen.cg.reveal.agFrom') : s0 === 1 ? 'gen.cg.reveal.agCut.' + item.cs : 'gen.cg.reveal.ag.' + item.cs); },   /* الكشف بالخطوة المخفقة */
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د3 «مكبّر الصور» (enZoomGame): fig rect | tri، w، h؛ ks معاملان يختار أحدهما، أو k وW (العرض كبُر، فالمعامل يُستنتج)، والمكبَّر من الركن نفسه ---------- */
function enZmGeo(it) { const kmax = it.ks ? Math.max(...it.ks) : it.k, Wm = kmax * it.w + 2, Hm = kmax * it.h + 2, u = Math.min(26, 260 / Wm, 172 / Hm); return { u, O: [44, 222], Wm, Hm, kmax }; }   /* الشبكة بأكبر ما تبلغه الأزرار، وأعداد الأبعاد داخل الإطار */
const enZmPts = (G, w, h, fig) => { const O = G.O, u = G.u, X = O[0] + w * u, Y = O[1] - h * u; return fig === 'tri' ? [O, [X, O[1]], [X, Y]] : [O, [X, O[1]], [X, Y], [O[0], Y]]; };
function enZmGrid(g, G) { for (let i = 0; i <= G.Wm; i++) geoLine(g, G.O[0] + i * G.u, G.O[1], G.O[0] + i * G.u, G.O[1] - G.Hm * G.u, { color: '#dbe5ec', w: 1 }); for (let j = 0; j <= G.Hm; j++) geoLine(g, G.O[0], G.O[1] - j * G.u, G.O[0] + G.Wm * G.u, G.O[1] - j * G.u, { color: '#dbe5ec', w: 1 }); }
function enZmDraw(g, G, it, W, H) { g.innerHTML = ''; const P = enZmPts(G, W, H, it.fig); el('polygon', { points: polyStr(P), fill: 'rgba(217,130,43,.10)', stroke: CG.b, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  preLab(g, (G.O[0] + P[1][0]) / 2, G.O[1] + 18, MS(String(W)), { fs: 15, col: CG.b }).setAttribute('data-zw', W); preLab(g, Math.max(P[1][0], G.O[0] + it.w * G.u) + 9, (G.O[1] + P[2][1]) / 2 + 5, MS(String(H)), { fs: 15, col: CG.b, anchor: 'start' }); }   /* أبعاد المكبَّر خارجه: تحته ويمينه، ويمين الأصل إن صغُر دونه (المراجع B، 11) */
function enZmOrig(g, G, it) { const P = enZmPts(G, it.w, it.h, it.fig); el('polygon', { points: polyStr(P), fill: CG.fa, stroke: CG.a, 'stroke-width': 3, 'stroke-linejoin': 'round' }, g);
  preLab(g, (G.O[0] + P[1][0]) / 2 + (it.fig === 'tri' ? G.u * it.w / 6 : 0), G.O[1] - 7, MS(String(it.w)), { fs: 15, col: CG.a }); preLab(g, it.fig === 'tri' ? P[1][0] - 7 : G.O[0] - 8, (G.O[1] + P[2][1]) / 2 + (it.fig === 'tri' ? 12 : 5), MS(String(it.h)), { fs: 15, col: CG.a, anchor: 'end' }); return P; }   /* أبعاد الأصل داخله (وارتفاع المستطيل يساره) */
function enZmDiag(g, G, it, col, solid) { const C = [G.O[0] + it.w * G.u, G.O[1] - it.h * G.u], t = Math.min((G.Wm * G.u) / (C[0] - G.O[0]), (G.Hm * G.u) / (G.O[1] - C[1])), E = [G.O[0] + (C[0] - G.O[0]) * t, G.O[1] - (G.O[1] - C[1]) * t]; geoLine(g, G.O[0], G.O[1], E[0], E[1], { color: col, w: 2.6, dash: solid ? null : '7 5' }).setAttribute('data-diag', solid ? 'ok' : 'ghost'); }   /* القطر من الركن عبر رأس الأصل: يمرّ برأس المكبَّر إن تناسبت الأضلاع */
ITEM.enZoomGame = {
  make(spec) { const ded = spec.k != null, ks = ded ? null : spec.ks, ch = ded ? rkPick(spec.k, [[spec.k * spec.w - spec.w, 'enAdd'], [Math.round(spec.k * spec.w / spec.h * 100) / 100, 'enCross'], [spec.k + 1, 'enOff']], spec.rk ?? 0) : ks.map(k => [k]);
    /*T*/if (TESTHOOK && ded && !Number.isInteger(spec.k * spec.h)) testBug('enZoomGame: الارتفاع المكبَّر ليس عدداً صحيحاً');/*/T*/
    return { ...spec, step: 0, kk: ded ? spec.k : null, ch, tag: 'en-zoom-' + (ded ? 'ded' : 'pick') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), G = enZmGeo(item), g0 = el('g', { 'pointer-events': 'none' }, svg), ctx = { svg, G }, t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    enZmGrid(g0, G); const ge = el('g', { 'pointer-events': 'none' }, svg); ctx.ge = ge; enZmOrig(svg, G, item); const ded = item.k != null;
    const kTxt = v => '× ' + MS(String(v)), kLab = el('g', { 'pointer-events': 'none' }, svg), showK = () => { kLab.innerHTML = ''; if (item.kk != null) preLab(kLab, 300, 40, kTxt(item.kk), { fs: 18, col: CG.c, dir: 'rtl' }); };   /* بالاتجاه نفسه الذي في الأزرار (المراجع A، 20) */
    if (item.step === 0) { if (ded) enZmDraw(ge, G, item, item.k * item.w, item.h);
      if (TG(0)) { ciEq(helpG(svg), 170, 40, `${item.k * item.w} ÷ ${item.w} = ؟`, CG.hl, 16); await S('gen.en.together.zmK'); }   /* القسمة مكتوبة، والناتج للطفل */
      else gmQ(ded ? (tries === 0 ? item.q || 'gen.en.q.zmDed' : 'gen.en.q.zmDed') : tries === 0 ? item.q || 'gen.en.q.zmPick' : 'gen.en.q.zmPick', isLive);
      const k = await choosePick((ded ? shuffle(item.ch) : item.ch).map(([v]) => [String(v), kTxt(v), '<i></i>', 'gen.en.k.' + v]), ded ? String(item.k) : null); gmOff();
      if (ded && +k !== item.k) { live = false; return { ans: 'k|' + k, ctx }; } item.kk = +k; item.step = ded ? 2 : 1; SFX.tick(); }   /* بالاستنتاج: العرض مكبَّرٌ، فالارتفاع بعده */
    showK(); const k = item.kk, Wt = k * item.w, Ht = k * item.h; let W = ded || item.step > 1 ? Wt : item.w, H = item.h;
    if (item.step === 1) { const tg = TG(1); if (tg) { enZmDiag(helpG(svg), G, item, THINK_INK); ciEq(helpG(svg), 170, 40, `${item.w} × ${k} = ؟`, CG.hl, 16); await S('gen.en.together.zmW'); } else gmQ('gen.en.q.zmW', isLive);
      const n = await gmStep(item, tg ? Wt - 1 : item.w, 1, Math.round(G.kmax * item.w) + 2, Wt, ['enNarrow', 'enWider'], v => { W = v; enZmDraw(ge, G, item, v, H); });
      if (n !== Wt) { live = false; ctx.W = n; return { ans: 'w|' + n, ctx }; } item.step = 2; SFX.tick(); }
    W = Wt; const tg = TG(2); if (tg) { enZmDiag(helpG(svg), G, item, THINK_INK); await S('gen.en.together.zmH'); } else gmQ('gen.en.q.zmH', isLive);
    const n = await gmStep(item, tg ? Ht - 1 : item.h, 1, Math.round(G.kmax * item.h) + 2, Ht, ['enLower', 'enTaller'], v => { H = v; enZmDraw(ge, G, item, W, v); }, { vert: true });
    live = false; ctx.W = W; ctx.H = n; return { ans: 'h|' + n, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'), n = +v, k = item.kk;
    if (w === 'k') return { ok: false, err: (item.ch.find(([x]) => String(x) === v) || [])[1] || 'enOff' };
    if (w === 'w') return { ok: false, err: n === item.w ? 'enLenSame' : n === item.w + k ? 'enAdd' : 'enOff' };
    return n === k * item.h ? { ok: true } : { ok: false, err: n === item.h ? 'enOneSide' : n - item.h === k * item.w - item.w ? 'enAdd' : 'enOff' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg.isConnected) { enZmDiag(c.svg, c.G, item, CG.ok, true); ciEq(c.svg, 170, 40, `${c.W} ÷ ${item.w} = ${c.H} ÷ ${item.h}`, CG.ok, 15); } },   /* القطر يمرّ بالرأسين: الأضلاع متناسبة */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      const G = c.G, u = G.u, O = G.O, ow = item.w * u;
      if (item.step === 1) { hlSeg(m, O, [O[0] + ow, O[1]], H2C[1], { w: 7 }); ciRule(m, 170, [36], labelText('enAskTimes'), CG.hl, 14); }   /* العرض الأصل ملوّناً وسؤال الضرب: لا قطر يقع على الجواب (المراجع A، 2 (ب)) */
      else if (item.step === 2) { const Wt = item.kk * item.w; hlSeg(m, O, [O[0] + ow, O[1]], H2C[1], { w: 7 }); hlSeg(m, [O[0], O[1] + 6], [O[0] + Wt * u, O[1] + 6], H2C[2], { w: 4 }); ciEq(m, 170, 62, `${item.w} × ${item.kk} = ${Wt}`, CG.hl, 15); ciRule(m, 170, [36], labelText('enAskSameK'), CG.hl, 14); }   /* العرضان القديم والجديد بعدديهما، والارتفاع للطفل */
      else { const n = Math.floor(item.k), f = item.k - n; for (let i = 0; i < n; i++) hlSeg(m, [O[0] + i * ow + 2, O[1] - 7], [O[0] + (i + 1) * ow - 2, O[1] - 7], H2C[1 + (i % 2)], { w: 6 }); if (f) hlSeg(m, [O[0] + n * ow + 2, O[1] - 7], [O[0] + (n + f) * ow - 2, O[1] - 7], H2C[1 + (n % 2)], { w: 6, dash: '5 4' }); ciRule(m, 170, [36], labelText('enAskCopies'), CG.hl, 14); } }   /* العرض القديم يُعدّ في الجديد: مرتان ونصف (A، 9 (أ)) */
    await S(item.step === 0 ? 'gen.en.hint.zmK' : 'gen.en.hint.zm'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; if (item.kk == null) item.kk = item.k ?? item.ks[0]; if (c && c.svg.isConnected) { enZmDraw(c.ge, c.G, item, item.kk * item.w, item.kk * item.h); enZmDiag(c.svg, c.G, item, CG.ok, true); if (s0 === 0 && item.k != null) preLab(c.svg, 300, 40, '× ' + MS(String(item.k)), { fs: 18, col: CG.ok, dir: 'rtl' }); }
    item.step = 3; if (s0 === 0 && item.k != null) { await S('gen.en.reveal.zmK', { noGap: true }); await S('gen.en.k.' + item.k, { append: true }); } else await S('gen.en.reveal.zm'); },   /* الكشف بالخطوة: المعامل حين أُخفق فيه (A، 7 (ب)) */
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};

/* ---------- د5 «محقّق الرباعيات» (qdDetGame): info { mid، eq، perp }، order ترتيب البطاقات؛ يقلب ما يشاء منها ويسمّي حين تكفي، ثم السبب ---------- */
const QD_NAMES = ['para', 'rect', 'rhom', 'square', 'other'];
const qdNm = i => i.mid ? QD_OF(i) : 'other';
function qdCan(rev) { const S2 = new Set(); for (const mid of [false, true]) for (const eq of [false, true]) for (const perp of [false, true]) { const i = { mid, eq, perp }; if (Object.keys(rev).every(k => rev[k] === i[k])) S2.add(qdNm(i)); } return S2; }   /* الأسماء الممكنة بما قُلب */
/* الاسم بالتعريف الشمولي (D241): المربع مستطيلٌ ومعيّن، وكلّها متوازيات أضلاع؛ وqdSure: يصدق الاسم في كل رباعيٍّ يوافق ما قُلب */
const QD_IS = { para: i => i.mid, rect: i => i.mid && i.eq, rhom: i => i.mid && i.perp, square: i => i.mid && i.eq && i.perp, other: i => !i.mid };
function qdSure(rev, k) { for (const mid of [false, true]) for (const eq of [false, true]) for (const perp of [false, true]) { const i = { mid, eq, perp }; if (Object.keys(rev).every(x => rev[x] === i[x]) && !QD_IS[k](i)) return false; } return true; }
const QD_DEC = { other: ['mid'], para: ['mid'], rect: ['mid', 'eq'], rhom: ['mid', 'perp'], square: ['mid', 'eq', 'perp'] };   /* البطاقات التي يقوم عليها الاسم */
const QD_WHY = { rect: ['rect', 'eqOnly', 'looks'], other: ['other', 'eqRect', 'looks'], square: ['square', 'perpOnly', 'looks'], rhom: ['rhom', 'perpOnly', 'looks'], para: ['para', 'eqOnly', 'looks'] };
ITEM.qdDetGame = {
  make(spec) { const want = qdNm(spec.info), need = want === 'other' ? 1 : 3; return { ...spec, step: 0, rev: {}, flips: 0, want, need, whys: shuffle(QD_WHY[want].slice()), ch: QD_WHY[want].map(k => [k]), chLab: QD_WHY[want].map(k => labelText('qdWhy.' + k)), tag: 'qd-det-' + want }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(286), ctx = { svg }, t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    const order = item.order || ['mid', 'eq', 'perp'], sk = el('g', { 'pointer-events': 'none', 'data-qdsk': 1 }, svg), cards = el('g', {}, svg), CY = i => 14 + i * 56;   /* بطاقاتٌ بارتفاع 48 وفراغٍ بينها (المراجع B، 4) */
    const sketch = () => { sk.innerHTML = ''; if (qdCan(item.rev).size === 1 && order.every(k => k in item.rev || qdNm(item.info) === 'other')) { const i = { mid: !!item.info.mid, eq: !!item.info.eq, perp: !!item.info.perp }; qdSketch(sk, i, [80, 96], true); return; }
      const C = [80, 96]; geoLine(sk, C[0] - 40, C[1], C[0] + 40, C[1], { color: H2C[0], w: 3.4, dash: '7 5' }); geoLine(sk, C[0] - 22, C[1] + 34, C[0] + 22, C[1] - 34, { color: H2C[1], w: 3.4, dash: '7 5' }); preLab(sk, C[0] + 26, C[1] + 34, '؟', { fs: 20, col: CG.q }); };   /* قطران بلا علامة حتى تكفي البطاقات: ما لم يُقلب لا يُرسم «لا» (المراجع A، 8 (أ)) */
    const drawCards = () => { cards.innerHTML = ''; const T = []; order.forEach((k, i) => { const y = CY(i), on = k in item.rev, t = el('g', { 'data-qd': k }, cards);
      el('rect', { x: 146, y, width: 186, height: 48, rx: 10, fill: on ? (item.rev[k] ? 'rgba(47,157,107,.10)' : '#f6f2ea') : '#e9eef3', stroke: on ? (item.rev[k] ? CG.ok : CG.edge) : '#9fb3c2', 'stroke-width': 2 }, t);
      pfFitW(preLab(t, 322, y + 30, labelText('qdAsk.' + k), { dir: 'rtl', fs: 16, anchor: 'start' }), 120, 16); preLab(t, 166, y + 31, on ? labelText(item.rev[k] ? 'qdYes' : 'qdNo') : '؟', { dir: 'rtl', fs: on ? 16 : 20, col: on ? (item.rev[k] ? CG.ok : '#8a7f6e') : CG.q });
      T.push({ g: t, k: (on ? 'f:' : 'c:') + k, label: labelText('qdAsk.' + k) }); }); return T; };   /* والمقلوبة هدفٌ لا يفعل شيئاً: لمستها لا تذهب إلى جارتها (المراجع B، 3) */
    const chips = () => QD_NAMES.map((k, i) => { const row = i < 3 ? 0 : 1, w = row ? 150 : 100, x = row ? 22 + (i - 3) * 160 : 22 + i * 108, y = row ? 232 : 188, t = el('g', { 'data-qn': k }, svg);
      el('rect', { x, y, width: w, height: 38, rx: 9, fill: CG.card, stroke: CG.a, 'stroke-width': 2 }, t); pfFitW(preLab(t, x + w / 2, y + 25, labelText('qdName.' + k), { dir: 'rtl', fs: 16 }), w - 10, 16); return { g: t, k: 'n:' + k, label: labelText('qdName.' + k) }; });   /* الأسماء بخطٍّ 16 (المراجع B، 9) */
    if (item.step === 0) { if (TG(0)) order.forEach(k => { if (!(k in item.rev)) item.rev[k] = !!item.info[k]; });   /* الحلّ المشترك: البطاقات كلها مقلوبة، والقاعدة في الجملة */
      sketch(); let C = chips(); if (TG(0)) await S('gen.cg.together.qdDet'); else gmQ(tries === 0 ? item.q || 'gen.cg.q.qdDet' : 'gen.cg.q.qdDet', isLive);
      for (;;) { const T = drawCards(), can = qdCan(item.rev), done = can.size === 1, need = order.filter(k => !(k in item.rev));
        const ok = done ? 'n:' + item.want : 'c:' + (item.want === 'other' && need.includes('mid') ? 'mid' : need[0]), bad = 'n:' + (item.want === 'para' ? 'rect' : 'para');   /* السائق: يقلب ما يلزم ثم يسمّي، ويخطئ باسمٍ */
        const k = await tapOne(T.concat(C), { ok, bad, pad: 56 }); hush();   /* منطقة لمسٍ 56 بكسلاً، واللمسة لما تحت الإصبع (tapRoute) */
        if (k.startsWith('f:')) { tapAnswered(); S(item.rev[k.slice(2)] ? 'gen.cg.qdDet.yes' : 'gen.cg.qdDet.no'); C.forEach(t => t.g.remove()); C = chips(); continue; }   /* المقلوبة تُقرأ ولا تُحسب */
        if (k.startsWith('c:')) { const kk = k.slice(2); item.rev[kk] = !!item.info[kk]; item.flips++; SFX.tick(); tapAnswered(); sketch(); C.forEach(t => t.g.remove()); C = chips(); continue; }   /* القلب قبولٌ داخل الخطوة: يسلّح حارس X-01 */
        const nm = k.slice(2); C.forEach(t => t.g.remove()); cards.querySelectorAll('[data-qd]').forEach(e => { e.onclick = null; e.removeAttribute('role'); });
        if (nm !== item.want || !done) { live = false; ctx.nm = nm; ctx.early = nm === item.want || can.has(nm); return { ans: 'name|' + nm + '|' + (done ? 1 : 0), ctx }; }
        break; }
      item.step = 1; SFX.tick(); if (item.flips > item.need) await S('gen.cg.qdDet.fewer'); }
    order.forEach(k => { if (!(k in item.rev)) item.rev[k] = !!item.info[k]; }); sketch();   /* السبب بعد أن تُقلب البطاقات كلها: مشتّتاته عمّا يراه الطفل (المراجع A، 8 (ج)) */
    drawCards().forEach(t => { t.g.onclick = null; }); preLab(svg, 180, 214, labelText('qdName.' + item.want), { dir: 'rtl', fs: 18, col: CG.ok });
    if (TG(1)) { const dec = QD_DEC[item.want]; order.forEach((k, i) => { if (dec.includes(k)) hlRing(helpG(svg), [166, CY(i) + 24], 18, item.rev[k] ? CG.ok : THINK_INK); }); await S('gen.cg.together.qdWhy'); } else gmQ('gen.cg.q.qdWhy', isLive);   /* البطاقات الحاسمة للاسم (A، 8 (ب)) */
    const k = await choosePick(item.whys.map(w => [w, labelText('qdWhy.' + w), '<i></i>', 'gen.cg.qdWhy.' + w]), item.want); live = false; gmOff(); return { ans: 'why|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|');
    if (w === 'name') { const k = v, want = item.want; if (k === want || qdCan(item.rev).has(k)) return { ok: false, err: 'qdEarly' };
      if (+String(a).split('|')[2] !== 1) return { ok: false, err: qdSure(item.rev, k) ? 'qdGeneral' : 'qdContra' };   /* قبل أن تكفي البطاقات: اسمٌ تنقضه بطاقةٌ مقلوبة (A، 10 (د))؛ واسمٌ تثبته المقلوبة وفيها ما يخصّصه (متوازي أضلاع بعد «يتناصفان» و«متعامدان») أعمّ لا منقوض (المراجع A لتقرير الخصم الخارجي، A2) */
      return { ok: false, err: want === 'other' ? (k === 'rect' ? 'qdEqOnly' : k === 'rhom' ? 'qdPerpOnly' : 'qdNoMid') : k === 'para' ? 'qdMissProp' : k === 'other' ? 'qdNoConv' : want === 'square' && (k === 'rect' || k === 'rhom') ? 'qdGeneral' : 'qdWrongName' }; }
    return v === item.want ? { ok: true } : { ok: false, err: v === 'looks' ? 'cgLooks' : v === 'perpOnly' ? 'qdPerpOnly' : 'qdEqOnly' }; },
  onOk() { SFX.good(); }, onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), order = item.order || ['mid', 'eq', 'perp'];
      if (err === 'qdEarly') order.forEach((k, i) => { if (!(k in item.rev)) hlRing(m, [166, 14 + i * 56 + 24], 18, THINK_INK); });   /* البطاقات المقلوبة بعد */
      else if (item.step >= 1) ciRule(m, 180, [252], labelText('cgRuleQd'), CG.hl, 13);
      else order.forEach((k, i) => { if (k in item.rev) hlRing(m, [166, 14 + i * 56 + 24], 18, item.rev[k] ? CG.ok : THINK_INK); }); }   /* ما قُلب: نعم ولا */
    await S(err === 'qdEarly' ? 'gen.cg.hint.qdEarly' : item.step >= 1 ? 'gen.cg.hint.qdWhy' : 'gen.cg.hint.qd'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; (item.order || ['mid', 'eq', 'perp']).forEach(k => { item.rev[k] = !!item.info[k]; });
    if (c && c.svg.isConnected) { c.svg.querySelectorAll('[data-qn]').forEach(e => e.remove()); preLab(c.svg, 180, 214, labelText('qdName.' + item.want), { dir: 'rtl', fs: 18, col: CG.ok }); }
    item.step = 2; await S('gen.cg.reveal.qdDet.' + item.want); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; },
};
