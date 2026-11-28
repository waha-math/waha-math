/* =====================================================================
   M4-U2 «البرهان والمثلث»: الألعاب الحركية (D288 (2)، خطة ألعاب المرحلة 4)
   د1 «سلسلة السبب» (prChainGame): يلمس خطوات البرهان بترتيبها (الأولى ثم الثانية)، ثم يختار سبب الخطوة المسؤولة
   د2 «أغلق البرهان» (prFixGame): البرهان مكتوبٌ وأسبابٌ منه ناقصة: يملأ كلّ ناقصٍ بترتيبه
   د3 «القطع الذكية» (ineqGame): يلمس ثلاثة أعواد فتقوم على طرفي أطولها: تلتقي أم لا، ثم يقارن مجموع القصيرين بالطويل
   د4 «بنّاء المضلعات» (polyGame): يضيف مثلثاتٍ متّصلة من رأسٍ واحد حتى ينطبق المضلع على الإطار، ثم يعدّ المثلثات، ثم يضرب في 180
   ===================================================================== */
/* بطاقات أسبابٍ على المسرح (لا HTML تحته، فلا يصغر الرسم بين الخطوات): عمودان، بين مراكزها 70 وحدةً رأسياً و168 أفقياً (أكثر من 56 بكسلاً على iPhone SE،
   المراجع B لدفعة U2/U1، 2)، والنصّ سطران؛ تُقرأ بالترتيب، ومنطقة لمسها 56 بكسلاً */
async function pfReasonChips(svg, ks, ok, y0, isLive, o = {}) { const CH = ks.map((k, i) => { const one = ks.length % 2 && i === ks.length - 1, x = one ? 102 : i % 2 ? 22 : 182, y = y0 + Math.floor(i / 2) * 70, t = el('g', { 'data-rs': k }, svg);
    el('rect', { x, y, width: 156, height: 62, rx: 10, fill: '#fff', stroke: PF.c, 'stroke-width': 2 }, t);   /* داخل الإطار الورقي (20–340) */ const lab = plain(T('gen.pf.rs.' + k)), W = lab.split(/\s+/), h = Math.ceil(W.length / 2), L = [W.slice(0, h).join(' '), W.slice(h).join(' ')].filter(Boolean);
    L.forEach((l, j) => { const tx = el('text', { x: x + 148, y: y + (L.length > 1 ? 26 + j * 21 : 37), 'text-anchor': 'start', 'font-size': 14.5, 'font-weight': 800, fill: PF.ink, direction: 'rtl', 'pointer-events': 'none' }, t); tx.textContent = l; pfFitW(tx, 140, 14.5); });
    return { g: t, k, label: lab }; });
  const p = tapOne(CH, { ok, bad: o.bad, pad: 56 }); (async () => { for (const t of CH) { if (!isLive()) return; t.g.querySelector('rect').setAttribute('stroke-width', 4); await S('gen.pf.rs.' + t.k); t.g.querySelector('rect').setAttribute('stroke-width', 2); } })();   /* تُقرأ البطاقات (الطفل قد لا يقرأ، المبدأ 8) */
  const k = await p; hush(); CH.forEach(t => t.g.remove()); return k; }

const pcCur = item => item.rsL[Math.min(item.rsL.length - 1, Math.max(0, item.step - 2))];   /* الخطوة التي يُسأل سببها الآن */
/* ---------- د1 «سلسلة السبب» (prChainGame): pf، v صورة البرهان، rs الخطوة المسؤول عن سببها، opts [الصحيح ثم مشتّتان] ---------- */
ITEM.prChainGame = {
  make(spec) { const order = shuffle([0, 1, 2]), rsL = Array.isArray(spec.rs) ? spec.rs : [spec.rs ?? 1], CD = Array.isArray(spec.cands) ? { [rsL[0]]: spec.cands } : spec.cands;   /* rs خطوةٌ أو خطوتان (الثالثة تركيب: سببان ناقصان، المراجع A لدفعة U2/U1، 10) */
    /*T*/if (TESTHOOK && rsL.some(n => !CD[n] || CD[n][0] !== PF_PROOFS[spec.pf].rs[n])) testBug('prChainGame: السبب الأول ليس سبب الخطوة');/*/T*/
    return { ...spec, step: 0, order, rsL, CD, fin: 2 + rsL.length, picked: [], filled: [], tag: 'pf-chain-g-' + spec.pf }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(390), v = item.v || 0, top = el('g', { 'pointer-events': 'none' }, svg), ctx = { svg, top }, t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    pfGiven(top, item.pf, v, 16); const fig = el('g', {}, top); pfFitFig(fig, item.pf, 74, 146, { v, sMax: .56, y0: 64, s: .48 }); ctx.fig = fig;
    const drawCards = () => item.order.map((n, i) => { const c = el('g', { 'data-step': n }, svg), y = PF_CY(i), done = item.picked.includes(n);
      const asked = item.step >= 2 && item.step < item.fin && n === pcCur(item);   /* الخطوة التي يُسأل سببها الآن: إطارها أعرض (سببان ناقصان في الثالثة) */
      el('rect', { x: 20, y, width: 320, height: 70, rx: 10, fill: done ? 'rgba(47,157,107,.10)' : PF.card, stroke: asked ? PF.c : done ? PF.ok : PF.edge, 'stroke-width': asked ? 4 : 2 }, c); pfStep(c, y + 30, item.pf, n, { x: 300, fs: 15, two: true, v, ask: item.rsL.includes(n) && !item.filled.includes(n) && item.step < item.fin });
      if (done) badge(c, 34, y + 35, item.picked.indexOf(n) + 1, PF.ok); return { g: c, n, i }; });
    let C = drawCards(); ctx.C = C;
    while (item.step < 2) { const want = item.step, tg = TG(item.step);   /* الخطوة 0 ثم 1، والثالثة تبقى وحدها فتُرقَّم */
      if (tg && want) hlRing(helpG(svg), [34, PF_CY(item.order.indexOf(0)) + 35], 13, H2C[1]);
      if (tg && !want) { const c2 = C.find(c => c.n === 2); if (c2) c2.g.setAttribute('opacity', .35); }   /* والنتيجة المُبعَدة باهتةٌ ظاهراً */   /* الحلّ المشترك: الأولى مضاءة، والثانية تُبنى عليها */
      if (tg) await S(want ? 'gen.pf.together.chainNext' : 'gen.pf.together.chainFirst'); else gmQ(want ? 'gen.pf.q.chainNext' : tries === 0 ? item.q || 'gen.pf.q.chainFirst' : 'gen.pf.q.chainFirst', isLive);
      const TT = C.filter(c => !item.picked.includes(c.n) && !(tg && !want && c.n === 2)).map(c => ({ g: c.g, k: String(c.n), label: plain(pfText(item.pf, v, c.n)) }));   /* وفي الأولى تُبعَد النتيجة */
      const k = await tapOne(TT, { ok: String(want), pad: 56 }); hush(); untarget(TT.map(t => t.g));
      if (+k !== want) { live = false; ctx.tap = +k; return { ans: 'order|' + k, ctx }; } item.picked.push(want); item.step++; SFX.tick(); if (item.step === 2) item.picked.push(2);
      svg.querySelectorAll('[data-step], [data-help]').forEach(e => e.remove()); C = drawCards(); ctx.C = C; }
    /* السبب: بطاقاته مكان المعطى والشكل (الخطوات تبقى مرقّمةً تحته)؛ وسببان ناقصان بترتيب البرهان */
    top.setAttribute('visibility', 'hidden');
    while (item.step < item.fin) { const j = item.step, n = pcCur(item), cd = item.CD[n], tg = TG(j), last = j === item.fin - 1, ks = (tg ? cd.filter((o, i) => i !== 2) : cd).slice();
      if (tg) { hlRing(helpG(svg), [34, PF_CY(item.order.indexOf(n)) + 35], 13, H2C[1]); await S('gen.pf.together.chainWhy'); } else gmQ(item.rsL.length < 2 ? 'gen.pf.q.chainWhy' : j === 2 ? 'gen.pf.q.fix' : 'gen.pf.q.fixNext', isLive);
      const k = await pfReasonChips(svg, shuffle(ks), cd[0], 18, isLive, { bad: cd[1] });
      if (k !== cd[0] || last) { top.removeAttribute('visibility'); live = false; return { ans: 'why|' + k, ctx }; }
      item.filled.push(n); item.step++; SFX.tick(); svg.querySelectorAll('[data-step], [data-help]').forEach(e => e.remove()); C = drawCards(); ctx.C = C; }
    top.removeAttribute('visibility'); live = false; return { ans: 'why|' + item.CD[pcCur(item)][0], ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'order') return { ok: false, err: +v === 2 ? 'pfJump' : 'pfOrder' };
    const cd = item.CD[pcCur(item)] || item.CD[item.rsL[0]]; return v === cd[0] ? { ok: true } : { ok: false, err: pfErrOf(item.pf, v) }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx; if (c && c.svg.isConnected) { c.svg.querySelectorAll('[data-step]').forEach(e => e.remove()); item.step = item.fin; item.order.forEach((n, i) => { const g = el('g', { 'data-step': n, 'pointer-events': 'none' }, c.svg), y = PF_CY(i); el('rect', { x: 20, y, width: 320, height: 70, rx: 10, fill: 'rgba(47,157,107,.10)', stroke: PF.ok, 'stroke-width': 2 }, g); pfStep(g, y + 30, item.pf, n, { x: 300, fs: 15, two: true, v: item.v || 0 }); badge(g, 34, y + 35, n + 1, PF.ok); }); } },
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, s = item.step; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (s < 2) { if (c.fig) pfFigGlow(m, c.fig); pfSideCard(c.svg, c.fig, labelText(s ? 'pfAskNext' : 'pfRuleChain')); }   /* الشكل والمعلوم أولاً؛ وفي الثانية: ما يُبنى على الأولى */
      else { const n = pcCur(item), dep = PF_DEP(item.pf)[n]; dep.forEach(d => hlRing(m, [34, PF_CY(item.order.indexOf(d)) + 35], 13, H2C[0]));
        if (!dep.length && item.pf === 'tri') { const y = PF_CY(item.order.indexOf(n)), A = [76, y + 18], B = [44, y + 60], C = [112, y + 60];   /* الخطوة الأولى لا تُبنى على خطوة: مثلثٌ صغير في بطاقتها ومستقيمٌ شبحٌ من رأسه موازٍ لقاعدته، وزاويتا التبادل عليه «؟» (المراجع A لدفعة U2/U1، 5 (ب)) */
          el('polygon', { points: polyStr([A, B, C]), fill: 'rgba(122,79,176,.08)', stroke: PF.ink, 'stroke-width': 2, 'pointer-events': 'none' }, m); geoLine(m, 30, A[1], 122, A[1], { color: THINK_INK, w: 2.4, dash: '5 4' });
          pfLab(m, 60, A[1] + 15, '؟', { fs: 12, col: PF.a }); pfLab(m, 93, A[1] + 15, '؟', { fs: 12, col: PF.b }); } } }   /* والخطوة التي لا تعتمد على خطوة: الصوت وحده (الشكل مخفيٌّ تحت بطاقات الأسباب) */   /* ما تعتمد عليه الخطوة مُعلَّماً (أو الشكل) */
    await S(s < 2 ? (s ? 'gen.pf.hint.chainNext' : 'gen.pf.hint.chain') : 'gen.pf.hint.reason'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step, rs0 = s0 >= 2 ? item.CD[pcCur(item)][0] : null; if (c && c.svg.isConnected) { c.svg.querySelectorAll('[data-help], [data-step]').forEach(e => e.remove()); item.step = item.fin; item.order.forEach((n, i) => { const g = el('g', { 'data-step': n, 'pointer-events': 'none' }, c.svg), y = PF_CY(i); el('rect', { x: 20, y, width: 320, height: 70, rx: 10, fill: 'rgba(47,157,107,.10)', stroke: PF.ok, 'stroke-width': 2 }, g); pfStep(g, y + 30, item.pf, n, { x: 300, fs: 15, two: true, v: item.v || 0 }); badge(g, 34, y + 35, n + 1, PF.ok); }); }
    item.step = item.fin; if (s0 < 2) await S('gen.pf.reveal.chain'); else await S('gen.pf.rs.' + rs0); },   /* الكشف بالخطوة: الترتيب، أو السبب */
  praise: () => 'praiseThink', twin(item) { return item.twin || null; } };

/* الخطوة التي لا تعتمد على خطوة: ما تقوله يُعلَّم في الشكل نفسه (أرقام زواياها)، وما تعتمد عليه صفوفها؛ وسطر «السبب قاعدةٌ لا قياس» */
const pfFixSelf = (item, n) => !PF_DEP(item.pf)[n].length && item.pf !== 'tri';
function pfFixMark(item, n, c, rule) { const R = c.rows, dep = PF_DEP(item.pf)[n]; if (!R) return;
  if (dep.length) dep.forEach(d => R.steps[d] && R.steps[d].classList.add('dep')); else if (R.given) R.given.classList.add('dep');
  if (!dep.length && c.fig && c.svg && c.svg.isConnected) pfFigNums(c.svg, c.fig, (pfText(item.pf, item.v || 0, n).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).match(/(?<![0-9])[1-8](?![0-9])/g) || []).map(Number));
  if (rule) R.rule.hidden = false; }
/* حلقاتٌ على أرقام زوايا في الشكل (في طبقة المساعدة داخل مجموعة الشكل نفسها، فتتبع مقياسه) */
function pfFigNums(svg, fig, ns) { const want = new Set(ns.map(String)), W = x => x.trim().replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), h = el('g', { 'data-help': 1, 'pointer-events': 'none' }, fig);   /* أرقام الزوايا بالمشرقية أو الغربية */
  [...fig.querySelectorAll('text')].filter(t => want.has(W(t.textContent))).forEach(t => { let b = null; try { b = t.getBBox(); } catch (e) {} if (b && b.width) el('circle', { cx: b.x + b.width / 2, cy: b.y + b.height / 2, r: Math.max(b.width, b.height) / 2 + 5, fill: 'rgba(242,201,76,.25)', stroke: PF.hl, 'stroke-width': 2.5 }, h); }); }
/* ---------- د2 «أغلق البرهان» (prFixGame): pf، v، miss [خطواتٌ أسبابها ناقصة بترتيبها]، opts {خطوة: [الصحيح ثم مشتّتان]} ---------- */
ITEM.prFixGame = {
  make(spec) { /*T*/if (TESTHOOK && spec.miss.some(n => spec.cands[n][0] !== PF_PROOFS[spec.pf].rs[n])) testBug('prFixGame: السبب الأول ليس سبب الخطوة');/*/T*/ return { ...spec, step: 0, tag: 'pf-fix-' + spec.pf + (spec.miss.length > 2 ? '-all' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const sh = motionShort(), svg = m3Stage(166), g = el('g', { 'pointer-events': 'none' }, svg), v = item.v || 0, ctx = { svg, fig: g }, t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected; svg.style.minHeight = innerHeight <= 600 ? '60px' : '90px';
    pfFitFig(g, item.pf, 18, 146, { v, sMax: .72, y0: 10, s: .72 });   /* الشاشة القصيرة: شكلٌ أصغر فتظهر البطاقات الثلاث (iPhone SE) */
    const rows = pfRows(item.pf, v, -1); ctx.rows = rows; const W = n => rows.steps[n].querySelector('.why');
    const paint = () => [0, 1, 2].forEach(n => { const mi = item.miss.indexOf(n), open = mi >= item.step, cur = mi === item.step; W(n).textContent = labelText('pfBecause') + ' ' + (open ? '؟' : labelText('pf.rs.' + PF_PROOFS[item.pf].rs[n])); rows.steps[n].classList.toggle('ask', cur); });
    paint();
    while (item.step < item.miss.length) { const n = item.miss[item.step], opts = item.cands[n], tg = TG(item.step) && item.step === t0, self = pfFixSelf(item, n);
      const qk = tg ? (self ? 'gen.pf.together.fixSelf' : 'gen.pf.together.fix') : item.step === 0 && tries === 0 ? item.q || 'gen.pf.q.fix' : item.step === 0 ? 'gen.pf.q.fix' : 'gen.pf.q.fixNext';   /* والسؤال يعود إلى الفقاعة بعد قراءة البطاقات */
      if (tg || item.h2s === item.step) pfFixMark(item, n, ctx, tries >= 2);   /* المستوى الثاني يبقى في صفوف المحاولة الجديدة (المراجع B لدفعة U2/U1، 3)، والحلّ المشترك يُضيء */
      if (tg) await S(qk); else gmQ(qk, isLive);
      const cp = cardPick(opts.filter((o, i) => !tg || i !== 2).map((o, i) => ({ id: 'gen.pf.rs.' + o, k: o, ok: i === 0 })), { intro: qk, cls: 'row3' }); const c = await cp.p; hush(); cp.done(); ctx.cp = cp; ctx.c = c;   /* hush: سؤال الخطوة التالية يُقال وإن أجاب الطفل أثناء الجملة (المراجع B لدفعة U2/U1، 13) */
      if (c.k !== opts[0]) { live = false; return { ans: 'why|' + c.k, ctx }; } item.step++; SFX.tick(); gmOff(); rows.steps.forEach(e => e.classList.remove('dep')); rows.rule.hidden = true; helpClear(); paint(); }
    live = false; return { ans: 'ok', ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true }; return { ok: false, err: pfErrOf(item.pf, v) }; },
  onOk() { SFX.good(); }, onWrong(item, r) { SFX.soft(); const c = r && r.ctx; if (c && c.cp) { const b = c.cp.btns.find(x => x.dataset.k === c.c.k); if (b) b.classList.add('no'); } },
  async hint2(item, r) { const c = r && r.ctx; if (c && c.svg && c.svg.isConnected) { const n = item.miss[item.step]; item.h2s = item.step; if (c.fig) pfFigGlow(helpG(c.svg), c.fig); pfFixMark(item, n, c, true); }   /* ما تعتمد عليه الخطوة مُعلَّماً (أو ما تقوله في الشكل)، والشكل يتوهّج، وسطر القاعدة؛ ويبقى في المحاولة التالية */
    await S('gen.pf.hint.reason'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx; if (c && c.rows) { const n = item.miss[item.step]; if (n != null) { const w = c.rows.steps[n].querySelector('.why'); w.textContent = labelText('pfBecause') + ' ' + labelText('pf.rs.' + PF_PROOFS[item.pf].rs[n]); c.rows.steps[n].classList.add('dep'); } }
    const n = item.miss[item.step]; item.step = item.miss.length; await S('gen.pf.rs.' + PF_PROOFS[item.pf].rs[n ?? 0]); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; } };

/* ---------- د3 «القطع الذكية» (ineqGame): s أطوال الأعواد، fixed [عودان ثابتان، ويُختار الثالث]، max: أطول ثالثٍ يُغلق ----------
   يختار الأعواد، ثم يقارن مجموع القصيرين بالطويل قبل أن تقوم (توقّعٌ تصدّقه الأعواد أو تكذّبه، المراجع A لدفعة U2/U1، 11)، ثم تقوم فتلتقي أو تبقى فجوة */
const INEQ_COL = [PF.b, PF.a, PF.par, PF.c, '#8a6d3b', '#c0392b'];
function ineqGeo(item) { const u = Math.min(10, 108 / Math.max(...item.s)), col = L => INEQ_COL[item.s.indexOf(L) % INEQ_COL.length];   /* عمودان من ثلاثة: خانة كل عودٍ 170 × 66 وحدة (أكثر من 56 بكسلاً على iPhone SE، المراجع B لدفعة U2/U1، 1 و2) */
  return { u, col, cell: i => { const c = i < 3 ? 0 : 1, r = i % 3; return { x0: c ? 22 : 182, x1: c ? 178 : 338, y: 72 + r * 68 }; } }; }   /* داخل الإطار الورقي */
function ineqList(g, item, G, sel, dim = []) { g.innerHTML = ''; return item.s.map((L, i) => { const C = G.cell(i), on = sel.includes(i), t = el('g', { 'data-stick': i, ...(dim.includes(i) ? { opacity: .3 } : {}) }, g), w = L * G.u, xr = C.x1 - 12;
    el('rect', { x: C.x0, y: C.y - 33, width: C.x1 - C.x0, height: 66, rx: 12, fill: on ? 'rgba(242,201,76,.30)' : 'rgba(255,255,255,.01)', stroke: on ? PF.hl : PF.edge, 'stroke-width': on ? 3 : 1.2 }, t);   /* الخانة كلها هدف: لا رسمٌ مرئيٌّ ليس هدفاً بين عودين */
    geoLine(t, xr - w, C.y, xr, C.y, { color: G.col(L), w: 8 }); pfLab(t, xr - w - 16, C.y + 6, MS(String(L)), { fs: 17 }); return { g: t, k: String(i), i }; }); }
const ineqRel = T => { const [a, b, c] = [...T].sort((x, y) => x - y); return a + b > c ? 'gt' : a + b === c ? 'eq' : 'lt'; };
function ineqTrio(g, item, G, tri) { g.innerHTML = ''; const T = [...tri].sort((x, y) => y - x), u = Math.min(20, 280 / T[0]);   /* الثلاثة المختارة ممدودةً قبل أن تقوم: الطويل أولاً */
  T.forEach((L, r) => { const y = 84 + r * 50, w = L * u; geoLine(g, 330 - w, y, 330, y, { color: G.col(L), w: 8 }); pfLab(g, 330 - w - 18, y + 6, MS(String(L)), { fs: 17 }); }); }
const ineqEq = (svg, tri, sign, col) => { const [a, b, c] = [...tri].sort((x, y) => x - y); svg.querySelectorAll('[data-ineq-eq]').forEach(e => e.remove()); const t = ciEq(svg, 180, 42, `${a} + ${b} ${sign} ${c}`, col, 18); if (t && t.setAttribute) t.setAttribute('data-ineq-eq', 1); return t; };
ITEM.ineqGame = {
  make(spec) { const fx = spec.fixed || [], idx = fx.map(v => spec.s.indexOf(v)); /*T*/if (TESTHOOK && idx.some(i => i < 0)) testBug('ineqGame: العود الثابت ليس بين الأعواد');/*/T*/
    let ok = []; const n = spec.s.length; for (let a = 0; a < n; a++) for (let b = a + 1; b < n; b++) for (let c = b + 1; c < n; c++) { const T = [a, b, c]; if (idx.every(i => T.includes(i)) && ineqOk(T.map(i => spec.s[i]))) ok.push(T); }
    const all = ok.slice(); if (spec.max && ok.length) { const m = Math.max(...ok.map(T => Math.max(...T.filter(i => !idx.includes(i)).map(i => spec.s[i])))); ok = ok.filter(T => T.some(i => !idx.includes(i) && spec.s[i] === m)); }   /* أطول ثالثٍ يُغلق */
    /*T*/if (TESTHOOK && !ok.length) testBug('ineqGame: لا ثلاثية تصنع مثلثاً');/*/T*/ return { ...spec, step: 0, fixIdx: idx, okSets: ok, closeSets: all, tag: 'ineq-game' + (spec.max ? '-max' : fx.length ? '-fix' : '') }; },
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), g = el('g', {}, svg), G = ineqGeo(item), ctx = { svg, G, g }, t0 = item.step, TG = k => tries >= 3 && t0 === k; let live = true; const isLive = () => live && svg.isConnected;
    if (item.step === 0) { const sel = item.fixIdx.slice(); let dim = [];
      if (TG(0) && !sel.length) { const T3 = item.okSets[0]; T3.slice(0, 2).forEach(i => sel.push(i)); }   /* الحلّ المشترك: عودان من ثلاثيةٍ تلتقي، والثالث للطفل */
      else if (TG(0)) { const ok3 = new Set(item.okSets.flat()), bad = item.s.map((_, i) => i).filter(i => !sel.includes(i) && !ok3.has(i)), keep = item.max ? bad.find(i => item.closeSets.some(T => T.includes(i))) : bad.find(i => { const [x, y, z] = [...sel.map(j => item.s[j]), item.s[i]].sort((p, q) => p - q); return x + y === z; }); dim = bad.filter(i => i !== (keep ?? bad[0])); }   /* وفي العودين المعلومين: تُبعَد الأعواد التي لا تُغلقه إلا واحداً (وفي الأطول: يبقى ثالثٌ يُغلق وليس الأطول) */
      if (TG(0)) await S(dim.length ? (item.max ? 'gen.pf.together.sticksMax' : 'gen.pf.together.sticksFix') : 'gen.pf.together.sticks');
      else { const q0 = item.max ? 'gen.pf.q.sticksMax' : item.fixIdx.length ? 'gen.pf.q.sticksFix' : 'gen.pf.q.sticks'; gmQ(tries === 0 ? item.q || q0 : q0, isLive); }
      while (sel.length < 3) { const L = ineqList(g, item, G, sel, dim), T = L.filter(t => !dim.includes(t.i)), okI = (item.okSets.find(S3 => sel.every(i => S3.includes(i))) || item.okSets[0]).find(i => !sel.includes(i)), badI = T.find(t => !sel.includes(t.i) && !item.okSets.some(S3 => S3.includes(t.i) && sel.every(i => S3.includes(i))));
        /*T*/window.__stickOk = okI;/*/T*/ const k = await tapOne(T.map(t => ({ g: t.g, k: t.k, label: MS(String(item.s[t.i])) })), { ok: String(okI), bad: badI ? badI.k : undefined, pad: 56 }); hush();
        if (sel.includes(+k)) { tapAnswered(); continue; }   /* لمسةٌ على عودٍ مختار (أو ثابت) لا تختار جاره (المراجع B لدفعة U2/U1، 1) */
        sel.push(+k); tapAnswered(); SFX.tick(); }
      ctx.sel = sel; item.tri = sel.map(i => item.s[i]); item.step = 1; }
    const tri = item.tri; ctx.tri = tri; ineqTrio(g, item, G, tri); ineqEq(svg, tri, '؟', PF.q);
    if (TG(1)) { const [a, b] = [...tri].sort((x, y) => x - y); ciEq(helpG(svg), 180, 230, `${a} + ${b} = ${a + b}`, PF.hl, 16); await S('gen.pf.together.cmp'); } else gmQ('gen.pf.q.cmp', isLive);
    const want = ineqRel(tri), k = await choosePick([['gt'], ['eq'], ['lt']].map(([w]) => [w, labelText('pfCmp.' + w), '<i></i>', 'gen.pf.cmp.' + w]), want); gmOff();
    if (k !== want) { live = false; return { ans: 'cmp|' + k, ctx }; }
    ineqEq(svg, tri, { gt: '>', eq: '=', lt: '<' }[want], PF.ok); SFX.tick(); g.innerHTML = ''; const res = ineqSticks(g, tri, { meet: true, arcs: true, y: 210, top: 60, u: 60, col: G.col }); await sleep(FAST ? 10 : 700);   /* تقوم الأعواد: التوقّع يُرى */
    live = false; const key = T => [...T].sort((x, y) => x - y).join(), okNow = item.okSets.some(T => key(T.map(i => item.s[i])) === key(tri));
    if (okNow) return { ans: 'ok', ctx }; item.step = 0; return { ans: 'sel|' + tri.join(','), ctx: { ...ctx, close: res.ok } }; },
  judge(item, a) { const [w, v] = String(a).split('|'); if (w === 'ok') return { ok: true };
    if (w === 'sel') { const [x, y, z] = v.split(',').map(Number).sort((p, q) => p - q); return { ok: false, err: x + y > z ? 'ineqNotMax' : x + y === z ? 'ineqEqual' : 'ineqGap' }; }
    const want = ineqRel(item.tri); return { ok: false, err: v === 'eq' || want === 'eq' ? 'ineqEqual' : 'ineqCmp' }; },
  onOk() { SFX.good(); },   /* الصواب يُري نتيجته: «٢ + ٣ > ٤» مكتوبةٌ والأعواد ملتقية (المراجع A لدفعة U2/U1، 8) */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, s = item.step; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg);
      if (s === 0 && c.tri) { const [a, b, x] = [...c.tri].sort((p, q) => p - q), u = Math.min(16, 300 / Math.max(x, a + b)), y = 238, R = 180 + x * u / 2, L = R - x * u;   /* القصيران مبسوطان على الطويل من طرفيه: فجوةٌ أو تداخل، بألوانها */
        geoLine(m, L, y, R, y, { color: c.G.col(x), w: 4 }).setAttribute('opacity', .45); geoLine(m, L, y - 6, L + a * u, y - 6, { color: c.G.col(a), w: 4 }); geoLine(m, R, y + 6, R - b * u, y + 6, { color: c.G.col(b), w: 4 }); }
      else ciRule(m, 180, [230], labelText('pfAskSum2'), PF.hl, 15); }
    await S(s === 0 ? (err === 'ineqNotMax' ? 'gen.pf.hint.sticksMax' : 'gen.pf.hint.sticks') : 'gen.pf.hint.cmp'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step; if (c && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove());
      const T = s0 === 0 ? item.okSets[0].map(i => item.s[i]) : item.tri; c.g.innerHTML = ''; ineqSticks(c.g, T, { meet: true, y: 210, top: 60, u: 60, col: c.G.col }); ineqEq(c.svg, T, { gt: '>', eq: '=', lt: '<' }[ineqRel(T)], PF.ok); item.tri = T; }
    const rel = item.tri ? ineqRel(item.tri) : 'gt'; item.step = 2; await S(s0 === 0 ? 'gen.pf.reveal.sticks' : rel === 'gt' ? 'gen.pf.reveal.cmp' : rel === 'eq' ? 'gen.pf.reveal.cmpEq' : 'gen.pf.reveal.cmpLt'); },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; } };

/* ---------- د4 «بنّاء المضلعات» (polyGame): n أضلاع الإطار، irr مضلعٌ غير منتظم، sum: المجموع المعطى (والإطار لا يُرسم، والمطلوب عدد الأضلاع) ---------- */
function polyGmPts(item, n) { const cx = 180, cy = 132, r = 84; if (!item.irr) return polyPts(n, cx, cy, r); const J = [1, .86, .97, .8, 1, .9, .84, .98, .88, .95];   /* غير منتظم: أنصاف أقطارٍ مختلفة، محدّبٌ دائماً */
  return Array.from({ length: n }, (_, i) => angP([cx, cy], 90 + 360 * (i + (i % 2 ? .12 : 0)) / n, r * J[i % J.length])); }
/* المبنيّ بعد t مثلثاتٍ متّصلة من رأسٍ واحد (المراجع A لدفعة U2/U1، 12): مروحةٌ من رأس الإطار نفسه، كل مثلثٍ في مكانه حتى يمتلئ الإطار، والزائد يخرج عنه ظاهراً؛
   وبلا إطار (المجموع) ينمو المضلع رأساً بعد رأس على دائرةٍ واحدة */
function polyGmBuilt(item, t) { if (item.sum) return Array.from({ length: t + 2 }, (_, i) => angP([180, 120], 90 + 36 * i, 76));   /* أعلى وأصغر: ترقيم الأضلاع فوق بطاقة المجموع */
  const F = polyGmPts(item, item.n), n = F.length, P = F.slice(0, Math.min(n, t + 2)); if (t + 2 <= n) return P;
  const A = F[n - 1], B = F[0], M = [(A[0] + B[0]) / 2, (A[1] + B[1]) / 2], d = Math.hypot(M[0] - 180, M[1] - 132) || 1, N = [(M[0] - 180) / d, (M[1] - 132) / d];
  for (let j = 1; j <= t + 2 - n; j++) P.push([M[0] + N[0] * 26 * j + (B[0] - A[0]) * .18 * (j % 2 ? 1 : -1), M[1] + N[1] * 26 * j + (B[1] - A[1]) * .18 * (j % 2 ? 1 : -1)]); return P; }
function polyGmDraw(h, item, t, o = {}) { h.innerHTML = ''; const P = polyGmBuilt(item, t), n = P.length;
  if (!item.sum) el('polygon', { points: polyStr(polyGmPts(item, item.n)), fill: 'none', stroke: '#8a96a0', 'stroke-width': 3, 'stroke-dasharray': '7 6', 'pointer-events': 'none' }, h);   /* الإطار المطلوب منقّطاً */
  polyFig(h, n, { pts: P, diag: true });
  if (o.sides) P.slice(0, o.all ? n : n - 1).forEach((Q, i) => { const R2 = P[(i + 1) % n], M = [(Q[0] + R2[0]) / 2, (Q[1] + R2[1]) / 2], d = Math.hypot(M[0] - 180, M[1] - 120) || 1; pfLab(o.cg || h, M[0] + (M[0] - 180) / d * 13, M[1] + (M[1] - 120) / d * 13 + 5, MS(String(i + 1)), { fs: 14, col: PF.c }); });   /* ترقيم الأضلاع خارج المضلع (خطوة الأضلاع، المراجع A لدفعة U2/U1، 15) */
  else if (o.count) P.slice(1, -1).slice(0, o.all ? n : n - 3).forEach((Q, i) => { const T = [P[0], P[i + 1], P[i + 2]], C = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3]; pfLab(o.cg || h, C[0], C[1] + 6, MS(String(i + 1)), { fs: 14, col: PF.c }); });   /* cg: العدّ في طبقة المساعدة (الحلّ المشترك) */
  if (item.sum) pfLab(h, 330, 38, labelText('pfTris') + ' ' + MS(String(t)), { fs: 15, anchor: 'start' }); else pfLab(h, 330, 38, labelText('pfSides') + ' ' + MS(String(n)), { fs: 15, anchor: 'start' }); return P; }   /* داخل الإطار الورقي بحركاته (المراجع B، 7) */   /* المطلوب لا يُكتب: في البناء عدد الأضلاع، وفي المجموع عدد المثلثات */
ITEM.polyGame = {
  make(spec) { const S2 = spec.sum, n = S2 ? S2 / 180 + 2 : spec.n; /*T*/if (TESTHOOK && (n % 1 || n < 4 || n > 10)) testBug('polyGame: الأضلاع بين 4 و10');/*/T*/
    return { ...spec, step: 0, nn: n, nums: S2 ? rkPick(n, [[n - 2, 'polySidesTri'], [n - 1, 'polySidesOff'], [n + 1, 'polySidesOff']], 0) : rkPick(n - 2, [[n, 'polyTriN'], [n - 1, 'polyTriN1'], [n - 3, 'polyTriOff']], 0),   /* خطوة الأضلاع بوسومها (المراجع A لدفعة U2/U1، 6 (ج)) */
      nums2: S2 ? null : rkPick((n - 2) * 180, [[360, 'poly360'], [n * 180, 'polyNx180'], [(n - 1) * 180, 'polyTriN1']], 0), tag: 'poly-game' + (S2 ? '-sum' : '') }; },   /* و٣٦٠ لكل مضلع: أول أخطاء الدرس (المراجع A، 7 (ج)) */
  async ask(item, mode, tries) { item.__try = tries; const svg = m3Stage(262), h = el('g', { 'pointer-events': 'none' }, svg), ctx = { svg, h }, t0 = item.step, TG = k => tries >= 3 && t0 === k, n = item.nn; let live = true; const isLive = () => live && svg.isConnected;
    if (item.sum) { el('rect', { x: 110, y: 220, width: 140, height: 25, rx: 10, fill: '#fff', stroke: PF.c, 'stroke-width': 2, 'pointer-events': 'none' }, svg); preLab(svg, 214, 238, labelText('pfSumIs'), { dir: 'rtl', fs: 15, col: PF.c }); degText(svg, 150, 238, item.sum, { size: 16, color: PF.c });   /* داخل الإطار (أسفله 248) */ }   /* المجموع المعطى */
    if (item.step === 0) { const want = n - 2, k0 = TG(0) ? want - 1 : 1;
      if (TG(0)) await S(item.sum ? 'gen.pf.together.polySumB' : 'gen.pf.together.polyBuild'); else gmQ(tries === 0 ? item.q || (item.sum ? 'gen.pf.q.polySumBuild' : 'gen.pf.q.polyBuild') : item.sum ? 'gen.pf.q.polySumBuild' : 'gen.pf.q.polyBuild', isLive);
      const k = await gmStep(item, k0, 1, 8, want, ['pfFewerTri', 'pfMoreTri'], v => { ctx.k = v; polyGmDraw(h, item, v); }, { icons: [gmIco(false), gmIco(true)] });
      if (k !== want) { live = false; return { ans: 'build|' + k, ctx }; } item.step = 1; SFX.tick(); }
    polyGmDraw(h, item, n - 2, { count: item.step === 1 && TG(1) && !item.sum, sides: item.step === 1 && TG(1) && !!item.sum, cg: item.step === 1 && TG(1) ? helpG(svg) : null });
    if (item.step === 1) { if (TG(1)) await S(item.sum ? 'gen.pf.together.polySides' : 'gen.pf.together.polyCount'); else gmQ(item.sum ? 'gen.pf.q.polySides' : 'gen.pf.q.polyCount', isLive);
      const np = numberPick(shuffle(item.nums.map(([v]) => v)), item.sum ? n : n - 2, { west: true }), k = await np.p; gmOff();
      if (+k !== (item.sum ? n : n - 2)) { live = false; return { ans: 'count|' + k, ctx }; } if (item.sum) { live = false; return { ans: 'ok', ctx }; } item.step = 2; SFX.tick(); }
    if (TG(2)) { ciEq(helpG(svg), 180, 238, `${n - 2} × 180 = ؟`, PF.hl, 17); await S('gen.pf.together.polyTimes'); } else gmQ('gen.pf.q.polyTimes', isLive);
    const np = numberPick(shuffle(item.nums2.map(([v]) => v)), (n - 2) * 180, { west: true, word: degw }), k = await np.p; gmOff(); live = false; return { ans: 'sum|' + k, ctx }; },
  judge(item, a) { const [w, v] = String(a).split('|'), n = item.nn; if (w === 'ok') return { ok: true };
    if (w === 'build') return { ok: false, err: item.sum ? 'polyBuildOff' : 'polyFrameOff' };   /* بالإطار: أضلاعه وأضلاع المبنيّ، لا مجموعٌ غير مكتوب (المراجع A، 6 (ج)) */
    if (w === 'count') return { ok: false, err: (item.nums.find(([x]) => x === +v) || [])[1] || 'polyTriN' };
    return +v === (n - 2) * 180 ? { ok: true } : { ok: false, err: (item.nums2.find(([x]) => x === +v) || [])[1] || 'polyNx180' }; },
  onOk(item, r) { SFX.good(); const c = r && r.ctx, n = item.nn; if (c && c.svg && c.svg.isConnected) { if (item.sum) pfLab(c.svg, 30, 38, labelText('pfSides') + ' ' + MS(String(n)), { fs: 15, anchor: 'end', col: PF.ok }); else ciEq(c.svg, 180, 238, `${n - 2} × 180 = ${(n - 2) * 180}`, PF.ok, 17); } },   /* الصواب يُري نتيجته (المراجع A لدفعة U2/U1، 8) */
  onWrong() { SFX.soft(); },
  async hint2(item, r, err) { const c = r && r.ctx, s = item.step; if (c && c.svg && c.svg.isConnected) { const m = helpG(c.svg), n = item.nn;
      if (s === 0 && item.sum) { const k = c.k ?? 1; ciEq(m, 104, 30, `${k} × 180 = ${k * 180}`, PF.hl, 17); }   /* بلا إطار: مجموع ما بُني الآن، لا شبح المضلع المطلوب */
      else if (s === 0) { const k = c.k ?? 1, t = n - 2, k2 = k + Math.sign(t - k || 1), P = polyGmBuilt(item, k2); el('polygon', { points: polyStr(P), fill: 'none', stroke: THINK_INK, 'stroke-width': 2.6, 'stroke-dasharray': '6 5', 'pointer-events': 'none' }, m); ciRule(m, 180, [228], labelText('pfAskFrame'), PF.hl, 14); }   /* مضلعٌ شبحٌ بمثلثٍ واحد نحو المطلوب */
      else if (s === 1) { const P = polyGmBuilt(item, n - 2); el('polygon', { points: polyStr([P[0], P[1], P[2]]), fill: 'rgba(242,201,76,.22)', stroke: PF.hl, 'stroke-width': 3, 'stroke-dasharray': '6 4', 'pointer-events': 'none' }, m); [P[0], P[1]].forEach(Q => hlRing(m, Q, 10, H2C[0])); ciRule(m, 180, [item.sum ? 52 : 228], labelText(item.sum ? 'pfAskSides' : 'pfAskFan'), PF.hl, 14); }   /* المثلث الأول: الضلعان عند الرأس لا يصنعان مثلثاً وحدهما */
      else { const P = polyGmBuilt(item, n - 2), T = [P[0], P[1], P[2]], C = [(T[0][0] + T[1][0] + T[2][0]) / 3, (T[0][1] + T[1][1] + T[2][1]) / 3]; el('polygon', { points: polyStr(T), fill: 'rgba(242,201,76,.22)', stroke: PF.hl, 'stroke-width': 3, 'stroke-dasharray': '6 4', 'pointer-events': 'none' }, m); degText(m, C[0], C[1] + 6, 180, { size: 15, color: PF.ink }); ciRule(m, 180, [228], labelText('pfRuleSum'), PF.hl, 14); } }
    await S(s === 0 ? (item.sum ? 'gen.pf.hint.polySumB' : 'gen.pf.hint.polyBuild') : s === 1 ? (item.sum ? 'gen.pf.hint.polySides' : 'gen.pf.hint.polyCount') : 'gen.pf.hint.polyTimes'); },
  async together() {},
  async reveal(item, r) { const c = r && r.ctx, s0 = item.step, n = item.nn; if (c && c.svg.isConnected) { c.svg.querySelectorAll('[data-help]').forEach(e => e.remove()); polyGmDraw(c.h, item, n - 2, { count: !(s0 === 1 && item.sum), sides: s0 === 1 && !!item.sum, all: true }); }
    item.step = 3; if (s0 === 2) { await S('gen.pf.reveal.polyTimes', { noGap: true }); await sayDeg((n - 2) * 180); } else if (s0 === 1 && item.sum) { await S('gen.pf.reveal.polySides', { noGap: true }); await S(numw(n), { append: true }); } else { await S('gen.pf.reveal.polyCount', { noGap: true }); await S(numw(n - 2), { append: true }); } },
  praise: () => 'praiseThink', twin(item) { return item.twin || null; } };
