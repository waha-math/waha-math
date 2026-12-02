# فحوص قبول تقرير المهندس الخصم الخارجي على v2.0.0-rc.1 (ChatGPT، 1 ديسمبر 2026، الإيداع 04d460d):
# كل فحص يخفق على 04d460d ما لم يُذكر أنه ضابط (لا أخطاء في الصفحة، والسليم يبقى سليماً).
#   W01  «الكاشف» (م4/و5/د2): السؤال المسموع قبل الجواب يذكر أن ضلعَي المثلث أفقيٌّ ورأسيٌّ، في الجولات الثلاث وسؤال الإعادة ومقدّمة اللعبة،
#        وفي كل بند c5Detect في الدروس كلها؛ والرأس المحاذي للمحورين يُقبل (ضابط).
#   W02  «تقليل الحركة» الحقيقي من المتصفح: صبّ «كوب الماء» يقفز إلى آخره (ارتفاعٌ واحد للماء بعد بدء الصبّ لا أربعة عشر)، والسؤال التالي حاضر؛
#        ودوالّ التدرّج المشتركة (symTween وaxTween) تستدعي حالها الأخيرة وحدها، وسور الدائرة وبذورها ورسم الفرجار بلا قيمٍ وسطى.
#        وبنمط #test (وسائقه للمطلوب من الطفل) مع تقليل الحركة: مشاهد الاكتشاف التي كانت تتحرّك متدرّجة (المراجع B، B1 وB4 وB5) لا تعطي عنصراً
#        أكثر من أربع قيم لصفةٍ هندسية (وعجلة الدوران أكثر من انطباقاتها)، ولا مجموعةً تُرسم أكثر من مرتين؛ و«طيّ الشبكة» ونصف دورة الزاوية
#        والتحويل بلا قيمٍ وسطى؛ ولمسة «أدر» في عجلة م4 ربعٌ بلا إطاراتٍ بينه. والتدقيق الشامل باليد: RM=1 في auto_run.py.
#   QD   (المراجع A للإصلاح، A1 وA2؛ D290 (1)) «محقّق الرباعيات» وبند بطاقات الأقطار في M4-U3: السؤال ومقدّمة اللعبة وسؤال الإعادة والحلّ المشترك تطلب «أدقّ اسم»
#        (D284 (5))؛ ومتوازي أضلاع بعد قلب «يتناصفان» و«متعامدان» يُوسم «أعمّ» (qdGeneral) لا «منقوض»، و«مربع» بعد «غير متساويين» منقوضٌ (ضابط).
#   W04  وضع «الأسئلة فقط»: داخل البند يُسمع (ضابط)، وبعد الخروج من لعبة حركية إلى الخريطة، أو فقد القفل، ثم في درسٍ جديد، لا يُسمع الشرح.
#   (W03 عامل خدمة الويب في platforms/tests/test_web.py، لأنه لا يعمل من ملف.)
# ومن تقريره الثاني على v2.0.0-rc.2 (الإيداع 025cc02):
#   W05  عجلة الدوران (rsSpin) لكل شكلٍ في RS، مع تقليل الحركة وبدونه: العدّاد يمرّ بـ 1…الرتبة ويقف عندها، وكل عدّةٍ عند زاويتها 360×ي÷الرتبة؛
#        ومع تقليل الحركة لا إطار إلا الانطباقات، وبدونه تبقى الإطارات بينها (ضابط). كانت 72 إطاراً لا تمرّ بـ 72° فيعدّ الخماسي «١».
#   W06  النسخة الاحتياطية بعد «تخطَّ» بمسار التطبيق نفسه (skipNow ثم backupData ثم backupCheck): تُقبل وفيها skips كما هو،
#        وskips سالبٌ أو كسرٌ أو نصٌّ يُرفض (ضابط: المخطط ما زال صارماً)؛ وبعد إعادة الفتح يبقى skips بلا «إصلاح»، ونسخ «التالف» الكاذبة القديمة
#        تُحذف والتالف حقاً يبقى (المراجع B)؛ والورشة الحرّة سقفها سقف المخطط، 60 قطعة (المراجع A).
#   RMT  مع تقليل الحركة لا انتقال CSS لعنصرٍ لم يُعلن انتقالاً (المفتوح من إغلاق W01–W04: تدقيق RM=1 في م1/و1/د1 «خارج الشاشة»): قاعدة
#        الأنماط كانت تضع مدّة .01ms على كل عنصر وخاصية الانتقال الافتراضية all، فيُرسم خيار «المختلف» الجديد إطاراً في أعلى المسرح ويساره قبل مكانه.
#        والضابط: بلا تقليل الحركة كذلك لا انتقال.
#   (W07 إضافات عامل خدمة الويب في platforms/tests/test_web.py. وW08: فحص W02 لعجلة الدوران صار «انطباقاتٌ بعدد الرتبة تماماً» لا «على الأكثر».)
# الاستعمال: python3 test/ext_run.py [ملف نسخة الفحص]   (ONLY=W01,W02S,QD,W05,W06 لبعضها، وSCN_ONLY=frameHook,fold لبعض مشاهد W02S؛ يخرج بـ 1 مع أي إخفاق)
import asyncio, base64, io, json, os, re, sys, wave
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
FILE = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'dist', 'واحة_الرياضيات.dev.html'))
ONLY = {x for x in os.environ.get('ONLY', '').split(',') if x}
SCN_ONLY = {x for x in os.environ.get('SCN_ONLY', '').split(',') if x}   # W02S: مشهدٌ واحد أو أكثر (setSqShow…، half، fold، wheel)، فتقصر طفراتها
def son(k): return not SCN_ONLY or k in SCN_ONLY
FAILS = []
def on(k): return not ONLY or k in ONLY
def check(k, ok, what, info=''):
  print(('ok   ' if ok else 'FAIL ') + k + ' ' + what + ('' if ok else '  ' + json.dumps(info, ensure_ascii=False)[:900]), flush=True)
  if not ok: FAILS.append(k)
KID = {'id': 'k1', 'name': 'سلمى', 'gender': 'f', 'photo': '', 'avatar': 'f3'}
async def fresh(b, reduce=False, hash=''):
  ctx = await b.new_context(viewport={'width': 393, 'height': 851}, has_touch=True, is_mobile=True, reduced_motion='reduce' if reduce else 'no-preference')
  pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto('file://' + FILE + hash); await pg.wait_for_timeout(300)
  await pg.evaluate("""([kid]) => { localStorage.clear(); localStorage.setItem('hp_kids', JSON.stringify([kid])); localStorage.setItem('hp_kid', JSON.stringify(kid.id));
    localStorage.setItem('hp_settings:' + kid.id, JSON.stringify({ sessionMax: 0, muted: true })); localStorage.setItem('hp_prog:' + kid.id, JSON.stringify({ schema: 3, unlockAll: true })); }""", [KID])
  await pg.reload(); await pg.wait_for_timeout(400); return ctx, pg, errs
# بندٌ من لعبة الدرس بمسار التطبيق نفسه (runItem)، ونتيجته في window
START = """([lid, t, idx]) => { hush(); CUR = LDATA[lid]; FLOW++; show('lesson'); window.xSpec = CUR.flow.filter(s => s.s === 'game').flatMap(s => s.items).filter(s => s.t === t)[idx];
  window.xRes = null; window.xErr = null; runItem(xSpec, 'practice', { scene: 'practice' }).then(r => xRes = r, e => xErr = String(e)); }"""
BARE = lambda t: re.sub(r'[ً-ٰٟ]', '', t or '')
def hv(t): t = BARE(t); return 'أفقي' in t and 'رأسي' in t

async def w01(b):
  ctx, pg, errs = await fresh(b)
  # كل بند c5Detect في الدروس كلها: سؤاله الأول (q أو العامّ) وسؤال الإعادة العامّ يذكران القيد، ومقدّمة لعبته كذلك
  rows = await pg.evaluate("""() => { const out = [], tx = (id, L) => plain(G(lineOf(id, L)[2])), walk = (o, lid, L, intro) => { if (!o || typeof o !== 'object') return;
      if (Array.isArray(o)) { o.forEach(x => walk(x, lid, L, intro)); return; } const it2 = o.intro || intro; if (o.t === 'c5Detect') out.push([lid, o.q || '', tx(o.q || 'gen.c5.q.corner', L), it2 ? tx(it2, L) : '']);
      for (const v of Object.values(o)) if (v && typeof v === 'object') walk(v, lid, L, it2); };
    for (const [lid, L] of Object.entries(LDATA)) walk(L.flow, lid, L, null), walk(L.practice, lid, L, null), walk(L.mastery, lid, L, null), walk(L.review, lid, L, null);
    return [out, tx('gen.c5.q.corner')]; }""")
  items, retry = rows
  bad = [r for r in items if not hv(r[2]) or (r[3] and not hv(r[3]))]
  check('W01', len(items) >= 3 and not bad and hv(retry), 'كل بند «الكاشف» (%d) يذكر أن الضلعين أفقيٌّ ورأسيٌّ في سؤاله ومقدّمته وسؤال الإعادة' % len(items), [bad[:3], retry])
  # بالإصبع: السؤال الظاهر قبل الجواب في الجولة الأولى، ثم الرأس المحاذي للمحورين يُقبل (ضابط)
  await pg.evaluate(START, ['m4.u5.d2', 'c5Detect', 0]); await pg.wait_for_selector('#stage [role=gridcell]')
  await pg.wait_for_function("document.querySelector('#say').textContent.trim().length > 0", timeout=10000); q = await pg.locator('#say').text_content()
  check('W01', hv(q), 'السؤال الظاهر قبل الجواب في الجولة الأولى يذكر القيد', q)
  lab = await pg.evaluate("([x, y]) => plain(G(labelText('c4Cell'))).replace('X', x).replace('Y', y)", [1, 1]); box = await pg.get_by_role('gridcell', name=lab, exact=True).bounding_box()
  await pg.touchscreen.tap(box['x'] + box['width'] / 2, box['y'] + box['height'] / 2); await pg.click('#stage .pick.done'); await pg.wait_for_timeout(900)
  st = await pg.evaluate("() => ({ step: xSpec && window.__item ? window.__item.step : null, say: document.querySelector('#say').textContent, ch: document.querySelectorAll('#stage .choices .pick').length, att: LOG.attempts.slice(-1)[0] || null })")
  check('W01', st['ch'] == 3 and 'الوتر' in BARE(st['say']) and not (st['att'] and st['att'].get('ok') is False), 'ضابط: الرأس (1، 1) المحاذي للمحورين يُقبل وينتقل إلى سؤال الوتر', st)
  check('W01', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()

async def w02(b):
  ctx, pg, errs = await fresh(b, reduce=True)
  await pg.evaluate(START, ['m4.u7.d1', 'c7Cup', 0]); await pg.wait_for_selector('#stage .pick.done')
  await pg.evaluate("""() => { window.hs = []; window.mo = new MutationObserver(() => { const r = document.querySelector('#stage [data-jw] rect'); if (r) hs.push(+r.getAttribute('height')); });
    mo.observe(document.querySelector('#stage'), { subtree: true, childList: true, attributes: true }); }""")
  for _ in range(7): await pg.locator('#stage .choices.icons button').nth(1).click()
  await pg.click('#stage .pick.done'); await pg.wait_for_timeout(1100)
  r = await pg.evaluate("() => ({ RM, media: matchMedia('(prefers-reduced-motion: reduce)').matches, hs: [...new Set(hs)], say: document.querySelector('#say').textContent, err: xErr })")
  check('W02', r['RM'] and r['media'] and len(r['hs']) == 1 and 'تدريج' in BARE(r['say']) and not r['err'], 'كوب الماء مع تقليل الحركة: الماء في الكأس بارتفاعه الأخير وحده، وسؤال القراءة حاضر', r)
  # الدوالّ المشتركة وحلقاتها: عدد الحالات المرسومة مع تقليل الحركة
  u = await pg.evaluate("""async () => { const out = {}; const calls = []; await symTween(900, t => calls.push(t)); out.sym = calls.slice(); calls.length = 0; await axTween(900, t => calls.push(t)); out.ax = calls.slice();
    const svg = newStage(250, {}); const g = el('g', {}, svg); let n = 0; const mo = new MutationObserver(rs => { for (const x of rs) if (x.removedNodes.length) n++; }); mo.observe(g, { childList: true });
    await cgFenceRun(g, 1); await new Promise(z => setTimeout(z, 0)); out.fence = n; n = 0; await cgSeedRun(g, 1); await new Promise(z => setTimeout(z, 0)); out.seed = n; mo.disconnect();
    const ds = new Set(); const mo2 = new MutationObserver(rs => { for (const x of rs) if (x.attributeName === 'd') ds.add(x.target.getAttribute('d')); }); mo2.observe(svg, { subtree: true, attributes: true, attributeFilter: ['d'] });
    await drawCircleAnim(svg, [100, 100], 40); await new Promise(z => setTimeout(z, 0)); out.circle = ds.size; mo2.disconnect();
    /* فكّ المحيط (ciUnroll) وعجلة الدوران (rsSpin): قيم الرسم المتتالية */
    const s2 = newStage(250, {}), dd = new Set(); const mo3 = new MutationObserver(rs => { for (const x of rs) if (x.attributeName === 'd') dd.add(x.target.getAttribute('d')); }); mo3.observe(s2, { subtree: true, attributes: true, attributeFilter: ['d'] });
    await ciUnroll(s2, [180, 90], 40, 12.56); await new Promise(z => setTimeout(z, 0)); out.unroll = dd.size; mo3.disconnect();
    const k = Object.keys(RS).find(x => RS[x].order >= 2), s3 = newStage(250, {}), tt = new Set(); const mo4 = new MutationObserver(rs => { for (const x of rs) if (x.attributeName === 'transform') tt.add(x.target.getAttribute('transform')); });
    mo4.observe(s3, { subtree: true, attributes: true, attributeFilter: ['transform'] }); await rsSpin(s3, k, 180, 120, 50, { ms: 900 }); await new Promise(z => setTimeout(z, 0)); out.spin = [tt.size, RS[k].order]; mo4.disconnect(); return out; }""")
  check('W02', u['sym'] == [1] and u['ax'] == [1], 'symTween وaxTween مع تقليل الحركة: الحال الأخيرة وحدها', u)
  check('W02', u['fence'] <= 1 and u['seed'] <= 1 and u['circle'] <= 2, 'سور الدائرة وبذورها ورسم الفرجار مع تقليل الحركة بلا قيمٍ وسطى', u)
  check('W02', u['unroll'] <= 2 and u['spin'][0] == u['spin'][1], 'فكّ المحيط بلا قيمٍ وسطى، وعجلة الدوران تقفز من انطباقٍ إلى انطباق (إطاراتٌ بعدد الرتبة تماماً، W08)', u)
  check('W02', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()
  # ضابط: بلا تقليل الحركة يبقى التدرّج (الصبّ يمرّ بقيمٍ كثيرة)
  ctx, pg, errs = await fresh(b)
  await pg.evaluate(START, ['m4.u7.d1', 'c7Cup', 0]); await pg.wait_for_selector('#stage .pick.done')
  await pg.evaluate("""() => { window.hs = []; window.mo = new MutationObserver(() => { const r = document.querySelector('#stage [data-jw] rect'); if (r) hs.push(+r.getAttribute('height')); });
    mo.observe(document.querySelector('#stage'), { subtree: true, childList: true, attributes: true }); }""")
  for _ in range(7): await pg.locator('#stage .choices.icons button').nth(1).click()
  await pg.click('#stage .pick.done'); await pg.wait_for_timeout(1500); n = await pg.evaluate("() => new Set(hs).size")
  check('W02', n >= 10, 'ضابط: بلا تقليل الحركة يتدرّج الصبّ (%d ارتفاعاً)' % n); await ctx.close()

AT = "['x', 'y', 'x1', 'y1', 'x2', 'y2', 'cx', 'cy', 'r', 'width', 'height', 'd', 'points', 'transform', 'opacity']"
OBS = """window.__ob = { per: new Map(), reb: new Map(), tick: 0 }; window.__mo = new MutationObserver(rs => { const O = window.__ob; O.tick++; for (const r of rs) { const t = r.target; if (t.id === 'stage') continue;
    if (r.type === 'attributes') { let m = O.per.get(t); if (!m) O.per.set(t, m = {}); (m[r.attributeName] = m[r.attributeName] || new Set()).add(t.getAttribute(r.attributeName)); }
    else if (r.removedNodes.length && t.tagName !== 'text') { const q = O.reb.get(t) || new Set(); q.add(O.tick); O.reb.set(t, q); } } });
  window.__mo.observe(document.querySelector('#stage'), { subtree: true, childList: true, attributes: true, attributeFilter: """ + AT + """ });"""
OBSEND = """(() => { window.__mo.disconnect(); const O = window.__ob; let maxA = 0, at = '', maxR = 0, rt = ''; for (const [t, m] of O.per) for (const [k, s] of Object.entries(m)) if (s.size > maxA) { maxA = s.size; at = t.tagName + (t.getAttribute('data-half') ? '[half]' : '') + ':' + k; }
  for (const [t, q] of O.reb) if (q.size > maxR) { maxR = q.size; rt = t.tagName; } return { maxA, at, maxR, rt, ticks: O.tick }; })()"""
# مشهدٌ من درسه، والسائق يجيب ما يُطلب من الطفل (نمط #test)
RUNSC = """async ([lid, name]) => { hush(); CUR = LDATA[lid]; FLOW++; show('lesson'); const sc = CUR.flow.find(s => s.scene === name); """ + OBS + """
  let done = false, err = null; SCENES[name](sc, CUR).then(() => done = true, e => { done = true; err = String(e); });
  let last = null; for (let i = 0; i < 1200 && !done; i++) { const a = window.__auto; if (a && a.n !== last) { last = a.n; await new Promise(z => setTimeout(z, 60)); try { a.ok(); } catch (e) {} } await new Promise(z => setTimeout(z, 50)); }
  return { done, err, ...""" + OBSEND + """ }; }"""
SCN = [('m2.u9.d2', 'setSqShow', 4, 2), ('m3.u2.d1', 'frameHook', 4, 2), ('m4.u3.d1', 'cgHook', 4, 2), ('m3.u10.d3', 'scHook', 4, 2), ('m4.u1.d2', 'arVertShow', 4, 2), ('m4.u9.d2', 'c9RotShow', 4, 2), ('m3.u6.d4', 'rsShow', 9, 2),
       ('m3.u7.d2', 'ciStringShow', 4, 4)]   # (الدرس، المشهد، أقصى قيمٍ لصفة، أقصى رسمٍ لمجموعة): ثلاث علبٍ ثم الجدول أربع لوحاتٍ معدودة
async def w02s(b):
  ctx, pg, errs = await fresh(b, reduce=True, hash='#test')
  for lid, name, cap, rcap in SCN:
    if not son(name): continue
    r = await pg.evaluate(RUNSC, [lid, name])
    check('W02', r['done'] and not r['err'] and r['maxA'] <= cap and r['maxR'] <= rcap, 'مع تقليل الحركة: المشهد %s (%s) بلا حركةٍ متدرّجة' % (name, lid), r)
  # الدوالّ في الألعاب: نصف دورة الزاوية (arVgHalf) والتحويل (xfTween)
  if son('half'): r = await pg.evaluate("""async () => { hush(); FLOW++; show('lesson'); const svg = newStage(250, {}); """ + OBS + """
    await arVgHalf(svg, { V: [180, 120] }, [[10, 70], [70, 190]], 60); const poly = el('polygon', { points: '0,0 10,0 0,10' }, svg);
    xfTween(poly, { P: (x, y) => [100 + 20 * x, 200 - 20 * y] }, [[0, 0], [2, 0], [0, 2]], { xf: { k: 'tr', dx: 3, dy: 2 } }, 900); await new Promise(z => setTimeout(z, 1600)); return """ + OBSEND + """; }""")
  if son('half'): check('W02', r['maxA'] <= 2, 'مع تقليل الحركة: نصف دورة الزاوية والتحويل بلا قيمٍ وسطى', r)
  # «المفتاح المطوي» (م3/و8/د3): الشبكة تختفي ولا تذوب؛ وعجلة م4/و9: لمسة «أدر» ربعٌ واحد بلا إطاراتٍ بينه
  if son('fold'): r = await pg.evaluate("""async () => { hush(); CUR = LDATA['m3.u8.d3']; FLOW++; show('lesson'); const spec = CUR.flow.filter(s => s.s === 'game').flatMap(s => s.items).find(s => s.t === 'foldKeyGame');
    """ + OBS + """ window.xRes = null; runItem(spec, 'practice', { scene: 'practice' }).then(r => xRes = r); let last = null; for (let i = 0; i < 400 && !xRes; i++) { const a = window.__auto;
      if (a && a.n !== last) { last = a.n; await new Promise(z => setTimeout(z, 60)); try { a.ok(); } catch (e) {} } await new Promise(z => setTimeout(z, 50)); }
    return """ + OBSEND + """; }""")
  if son('fold'): check('W02', r['maxA'] <= 3, 'مع تقليل الحركة: «المفتاح المطوي» تختفي شبكته ولا تذوب', r)
  if son('wheel'): await wheel(pg)
  check('W02', not errs, 'بلا خطأ في الصفحة (المشاهد)', errs[:2]); await ctx.close()

async def wheel(pg):
  r = await pg.evaluate("""async () => { hush(); const L = Object.values(LDATA).find(L => L.flow.some(s => (s.items || []).some(x => x.t === 'c9Whl'))); CUR = L; FLOW++; show('lesson');
    const spec = L.flow.flatMap(s => s.items || []).find(x => x.t === 'c9Whl'); window.xRes = null; runItem(spec, 'practice', { scene: 'practice' }).then(r => xRes = r);
    let last = null; for (let i = 0; i < 200; i++) { const a = window.__auto; if (a && a.n !== last) { last = a.n; if (a.kind === 'c9Turn') break; await new Promise(z => setTimeout(z, 60)); try { a.ok(); } catch (e) {} } await new Promise(z => setTimeout(z, 50)); }
    await new Promise(z => setTimeout(z, 300)); return { kind: window.__auto && window.__auto.kind, lid: L.id }; }""")
  await pg.evaluate("() => { " + OBS + " }"); await pg.locator('#stage .choices.icons button').nth(0).click(); await pg.wait_for_timeout(1500)
  t = await pg.evaluate("() => " + OBSEND); await pg.evaluate("() => { const a = window.__auto; if (a) a.ok(); }")
  check('W02', r['kind'] == 'c9Turn' and t['ticks'] <= 3, 'مع تقليل الحركة: لمسة «أدر» في عجلة الدوران (%s) ربعٌ بلا إطاراتٍ بينه' % r['lid'], [r, t])

async def w04(b):
  buf = io.BytesIO()
  with wave.open(buf, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000); w.writeframes(b'\0\0' * 2400)
  ctx, pg, errs = await fresh(b, hash='#test')
  # تسجيلٌ صامت بطول 300 م.ث لجملةٍ غير سؤال، فيُرصد تشغيل الصوت لا صوت الجهاز (لا صوت عربي في المتصفح الآلي)
  SETUP = """async b64 => { const bytes = Uint8Array.from(atob(b64), c => c.charCodeAt(0)); await VPACK.importFiles([new File([bytes], 'gen.first.hello.wav', { type: 'audio/wav' })]); SET.muted = false;
    window.plays = 0; const p0 = HTMLMediaElement.prototype.play; HTMLMediaElement.prototype.play = function (...a) { this.addEventListener('playing', () => plays++, { once: true }); return p0.apply(this, a); }; }"""
  await pg.evaluate(SETUP, base64.b64encode(buf.getvalue()).decode())
  await pg.evaluate("() => openPanel()"); await pg.click('#segRead [data-m="questions"]'); await pg.click('#closePanel')
  PROBE = """async () => { window.qq = false; const n0 = plays; await S('gen.first.hello', { onSilent: () => qq = true }); await new Promise(z => setTimeout(z, 500)); return { quiet: qq, played: plays - n0, mode: READ.mode }; }"""
  r0 = await pg.evaluate(PROBE)
  check('W04', r0['mode'] == 'questions' and r0['quiet'] and not r0['played'], 'ضابط: في الخريطة لا يُسمع الشرح في وضع «الأسئلة فقط»', r0)
  # (أ) داخل لعبة حركية حقيقية: البند جارٍ فيُسمع (ضابط)، ثم الخروج الحقيقي بزرّ الخريطة و«نخرج»
  await pg.evaluate("""() => { hush(); CUR = LDATA['m4.u5.d2']; FLOW++; show('lesson'); window.xErr = null; const sc = CUR.flow.find(s => s.s === 'game'); SCENES[sc.scene](sc, CUR).catch(e => xErr = String(e)); }""")
  await pg.wait_for_selector('#stage [role=gridcell]'); await pg.wait_for_timeout(300)
  ri = await pg.evaluate("async () => { hush(); " + PROBE[len('async () => {'):] )
  check('W04', not ri['quiet'] and ri['played'] >= 1, 'ضابط: داخل بندٍ جارٍ يُسمع ما يقوله البند', ri)
  await pg.click('#mapBtn'); await pg.click('#exLeave'); await pg.wait_for_timeout(700)
  home = await pg.evaluate("() => !document.querySelector('#home').hidden"); ra = await pg.evaluate("async () => { hush(); " + PROBE[len('async () => {'):])
  check('W04', home and ra['quiet'] and not ra['played'], 'بعد الخروج من لعبة حركية إلى الخريطة لا يُسمع الشرح (كان البند يبقى «جارياً»)', [home, ra])
  # (ب) درسٌ جديد بعد الخروج: شرحه خارج البنود لا يُسمع
  await pg.evaluate("() => { hush(); CUR = LDATA['m1.u1.d1']; FLOW++; show('lesson'); }"); rb = await pg.evaluate("async () => { hush(); " + PROBE[len('async () => {'):])
  check('W04', rb['quiet'] and not rb['played'], 'وفي الدرس التالي لا يُسمع الشرح', rb)
  # وبعد بندٍ كاملٍ في الدرس التالي (المراجع B، B6: طفرةٌ تُسقط تصفير العدّاد كانت تنجو لأن الفحص كان قبل أي بند)
  await pg.evaluate("""async () => { hush(); const L = LDATA['m4.u5.d2'], spec = L.flow.filter(s => s.s === 'game').flatMap(s => s.items)[1]; CUR = L; FLOW++; show('lesson'); window.xRes = null;
    runItem(spec, 'practice', { scene: 'practice' }).then(r => xRes = r); let last = null; for (let i = 0; i < 300 && !xRes; i++) { const a = window.__auto; if (a && a.n !== last) { last = a.n; await new Promise(z => setTimeout(z, 80)); try { a.ok(); } catch (e) {} } await new Promise(z => setTimeout(z, 50)); } }""")
  rb2 = await pg.evaluate("async () => { hush(); " + PROBE[len('async () => {'):]); rb2['done'] = await pg.evaluate("() => !!window.xRes")
  check('W04', rb2['done'] and rb2['quiet'] and not rb2['played'], 'وبعد بندٍ كاملٍ في درسٍ جديد لا يُسمع الشرح', rb2)
  check('W04', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()
  # (ج) فقد القفل أثناء بندٍ منتظر (نافذةٌ أخرى أخذت التطبيق)، في سياقٍ جديد فلا يحمل ما قبله
  ctx, pg, errs = await fresh(b, hash='#test'); await pg.evaluate(SETUP, base64.b64encode(buf.getvalue()).decode())
  await pg.evaluate("() => openPanel()"); await pg.click('#segRead [data-m="questions"]'); await pg.click('#closePanel')
  await pg.evaluate("() => { hush(); CUR = LDATA['m4.u5.d2']; FLOW++; show('lesson'); window.__keep = runItem(LDATA['m4.u5.d2'].flow.filter(s => s.s === 'game').flatMap(s => s.items)[0], 'practice', { scene: 'practice' }).catch(() => {}); }")
  await pg.wait_for_selector('#stage [role=gridcell]'); await pg.evaluate("() => showTabLost()"); await pg.wait_for_timeout(300)
  rc = await pg.evaluate("async () => { hush(); " + PROBE[len('async () => {'):])
  check('W04', rc['quiet'] and not rc['played'], 'وبعد فقد القفل أثناء بند لا يُسمع الشرح', rc)
  check('W04', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()

async def qd(b):
  ctx, pg, errs = await fresh(b, hash='#test')
  rows = await pg.evaluate("""() => { const out = [], tx = (id, L) => plain(G(lineOf(id, L)[2])), DEF = { qdDetGame: 'gen.cg.q.qdDet', quadDiag: 'gen.cg.q.qd' };
    const walk = (o, lid, L, intro) => { if (!o || typeof o !== 'object') return; if (Array.isArray(o)) { o.forEach(x => walk(x, lid, L, intro)); return; } const it2 = o.intro || intro;
      if (DEF[o.t]) out.push([lid, o.t, o.q || '', tx(o.q || DEF[o.t], L), o.t === 'qdDetGame' && it2 ? tx(it2, L) : '']); for (const v of Object.values(o)) if (v && typeof v === 'object') walk(v, lid, L, it2); };
    for (const [lid, L] of Object.entries(LDATA)) for (const k of ['flow', 'practice', 'mastery', 'review', 'test', 'challenge']) walk(L[k], lid, L, null);
    return [out, ['gen.cg.q.qdDet', 'gen.cg.together.qdDet', 'gen.cg.q.qd'].map(k => tx(k))]; }""")
  items, gl = rows; prec = lambda t: 'أدق' in BARE(t)
  bad = [r for r in items if not prec(r[3]) or (r[4] and not prec(r[4]))]
  check('QD', len(items) >= 5 and any(r[1] == 'quadDiag' for r in items) and not bad and all(prec(t) for t in gl), 'كل بند تسمية رباعيٍّ بأقطاره (%d) وسؤال الإعادة والحلّ المشترك تطلب «أدقّ اسم»' % len(items), [bad[:3], gl])
  r = await pg.evaluate("""() => { const T = ITEM.qdDetGame, mk = rev => { const it = T.make({ info: { mid: true, eq: false, perp: true } }); it.rev = rev; return it; };
    return [T.judge(mk({ mid: true, perp: true }), 'name|para|0').err, T.judge(mk({ mid: true, eq: false }), 'name|square|0').err]; }""")
  check('QD', r[0] == 'qdGeneral', 'المحقق: «متوازي أضلاع» بعد قلب «يتناصفان» و«متعامدان» أعمّ (qdGeneral) لا منقوض', r)
  check('QD', r[1] == 'qdContra', 'ضابط: «مربع» بعد «يتناصفان» و«غير متساويين» تنقضه بطاقة', r)
  check('QD', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()

# عجلة الدوران: تسجيل الإطارات (زاوية النسخة الدائرة) والعدّاد بترتيبهما، لكل شكلٍ في RS
SPIN = r"""async () => { const out = []; for (const k of Object.keys(RS)) { const svg = newStage(250, {}), ev = [];
    const mo = new MutationObserver(rs => { for (const x of rs) { if (x.type === 'attributes') { const m = /rotate\((-?[\d.e+-]+)\)/.exec(x.target.getAttribute('transform') || ''); if (m) ev.push(['t', -parseFloat(m[1])]); }
      else if (x.target.tagName === 'text') ev.push(['c', parseInt(x.target.textContent.replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)), 10)]); } });
    mo.observe(svg, { subtree: true, childList: true, characterData: true, attributes: true, attributeFilter: ['transform'] });
    await rsSpin(svg, k, 180, 120, 50, { ms: 140 }); await new Promise(z => setTimeout(z, 0)); mo.disconnect();
    let a = null; const hits = [], frames = []; for (const [t, v] of ev) { if (t === 't') { a = v; frames.push(v); } else if (!hits.length || hits[hits.length - 1][0] !== v) hits.push([v, a]); }
    const n = RS[k].order, bad = hits.length !== n || hits.some(([c, g], j) => c !== j + 1 || g == null || Math.abs(g - 360 * (j + 1) / n) > 1e-6);
    out.push({ k, n, hits: hits.map(([c, g]) => c + '@' + (g == null ? '-' : +g.toFixed(3))).join(' '), frames: frames.length, bad }); svg.remove(); } return out; }"""

async def w05(b):
  for reduce in (True, False):
    ctx, pg, errs = await fresh(b, reduce=reduce)
    rm = await pg.evaluate('() => RM'); r = await pg.evaluate(SPIN); bad = [x for x in r if x['bad']]
    tag = 'مع تقليل الحركة' if reduce else 'بلا تقليل الحركة'
    check('W05', rm == reduce and len(r) >= 7 and not bad, 'عجلة الدوران %s: العدّاد 1…الرتبة عند 360×ي÷الرتبة لكل شكل (%d شكلاً، الرتب %s)' % (tag, len(r), sorted({x['n'] for x in r})), bad[:3] or r[:2])
    if reduce: check('W05', all(x['frames'] == x['n'] for x in r), 'مع تقليل الحركة: لا إطار إلا الانطباقات', [x for x in r if x['frames'] != x['n']][:3])
    else: check('W05', all(x['frames'] > 2 * x['n'] for x in r), 'ضابط: بلا تقليل الحركة تبقى الإطارات بين الانطباقات', [x for x in r if x['frames'] <= 2 * x['n']][:3])
    check('W05', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()

async def rmt(b):
  for reduce in (True, False):
    ctx, pg, errs = await fresh(b, reduce=reduce)
    await pg.evaluate("""() => { hush(); CUR = LDATA['m1.u1.d1']; FLOW++; show('lesson'); const spec = CUR.practice.normal.find(x => x.t === 'pick'); window.__seen = { tr: [], off: [] };
      const look = () => { for (const e of document.querySelectorAll('#stage *')) { for (const a of e.getAnimations()) if (a.constructor.name === 'CSSTransition') __seen.tr.push(e.tagName + ':' + a.transitionProperty);
        if (e.onclick && e.tagName === 'g') { const r = e.getBoundingClientRect(); if (r.width && (r.right > innerWidth + 1 || r.left < -1)) __seen.off.push(e.getAttribute('aria-label') + ':' + Math.round(r.left)); } } };
      runItem(spec, 'practice', { scene: 'practice' }); look(); let n = 0; const t = setInterval(() => { look(); if (++n > 20) clearInterval(t); }, 15); }""")
    await pg.wait_for_timeout(600); r = await pg.evaluate("() => ({ RM, tr: [...new Set(__seen.tr)].slice(0, 6), off: [...new Set(__seen.off)].slice(0, 6) })")
    check('RMT', r['RM'] == reduce and not r['tr'] and not r['off'], ('مع تقليل الحركة' if reduce else 'ضابط: بلا تقليل الحركة') + ': خيارات «المختلف» في مكانها من أول رسمها، ولا انتقال CSS على المسرح', r)
    check('RMT', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()

async def w06(b):
  ctx, pg, errs = await fresh(b)
  r = await pg.evaluate("""() => { CUR = LDATA['m1.u1.d1']; PEND_INTRO = []; skipNow(); PEND_INTRO = null; const d = backupData(), c = backupCheck(JSON.stringify(d)), key = 'hp_prog:k1';
    const p = JSON.parse(d.data[key] || '{}'), bad = v => { const e = JSON.parse(JSON.stringify(d)), q = JSON.parse(e.data[key]); q['m1.u1.d1'].skips = v; e.data[key] = JSON.stringify(q); const x = backupCheck(JSON.stringify(e)); return x.ok ? 'ok' : x.why + ':' + (x.at || ''); };
    return { skips: (p['m1.u1.d1'] || {}).skips, ok: c.ok, why: c.why, at: c.at, back: c.ok ? JSON.parse(c.d.data[key])['m1.u1.d1'] : null, neg: bad(-1), frac: bad(1.5), str: bad('1') }; }""")
  check('W06', r['skips'] == 1 and r['ok'] and (r['back'] or {}).get('skips') == 1, 'النسخة الاحتياطية بعد «تخطَّ» تُقبل وفيها skips كما هو', r)
  check('W06', all(str(r[k]).startswith('badValue:') and r[k].endswith('.skips') for k in ('neg', 'frac', 'str')), 'ضابط: skips سالبٌ أو كسرٌ أو نصٌّ يُرفض في موضعه', r)
  # وبعد إعادة الفتح يبقى skips ولا «إصلاح» (المراجع B: كان الفتح يُسقطه ويحفظ نسخة «تالف» كل جلسة)؛ ونسخ «التالف» الكاذبة القديمة تُحذف، والتالف حقاً يبقى
  await pg.evaluate("""() => { const P = JSON.parse(localStorage.getItem('hp_prog:k1')), bad = JSON.parse(JSON.stringify(P)); bad['m1.u1.d1'].foo = 1;
    localStorage.setItem('hp_corrupt:hp_prog:k1:111', JSON.stringify(P)); localStorage.setItem('hp_corrupt:hp_prog:k1:222', JSON.stringify(bad)); localStorage.setItem('hp_corrupt:hp_prog:k1:333', '{not json'); }""")
  await pg.reload(); await pg.wait_for_timeout(500)
  r = await pg.evaluate("() => ({ skips: (PROG['m1.u1.d1'] || {}).skips, repaired: STORE_ISSUES.repaired.slice(), cor: Object.keys(localStorage).filter(k => k.startsWith('hp_corrupt:')).sort() })")
  check('W06', r['skips'] == 1 and not r['repaired'], 'بعد إعادة الفتح يبقى skips ولا يُصلَح التقدّم', r)
  check('W06', r['cor'] == ['hp_corrupt:hp_prog:k1:222', 'hp_corrupt:hp_prog:k1:333'], 'نسخة «التالف» الكاذبة القديمة (skips وحده) تُحذف، والتالف حقاً يبقى (ضابط)', r)
  # وجملة لوحة الكبار (المراجع A): الفعل بجنس الطفل والعدد بتمييزه
  t = await pg.evaluate("""() => { const q = () => { openPanel(); const sr = document.getElementById('segRead'), m = sr && /تخطّ[^.]*\\./.exec(sr.parentElement.textContent); return m ? m[0] : ''; }; const a = q(); PROG['m1.u1.d1'].skips = 3; const c = q(); PROG['m1.u1.d1'].skips = 1; return [a, c]; }""")
  check('W06', t[0] == 'تخطّت سلمى القراءة مرةً واحدة.' and re.fullmatch(r'تخطّت سلمى القراءة [٣3] مرات\.', t[1]), 'لوحة الكبار: «تخطّت سلمى القراءة مرةً واحدة» و«٣ مرات»', t)
  check('W06', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()
  # الورشة الحرّة (المراجع A): سقفها سقف المخطط، فلا يصير تصميمٌ بـ 61 لمسة نسخةً «تالفة»
  ctx, pg, errs = await fresh(b)
  await pg.locator('[data-workshop="m1.u1"]').first.click(); await pg.wait_for_selector('#stage .pick[data-k="free"]', timeout=20000); await pg.locator('#stage .pick[data-k="free"]').click()
  await pg.wait_for_selector('[data-ws-spawn]', timeout=20000); sp = pg.locator('[data-ws-spawn]').first
  for _ in range(61): await sp.click(force=True)
  await pg.locator('#wsSave').click(); await pg.wait_for_timeout(300)
  r = await pg.evaluate("() => { const d = JSON.parse(localStorage.getItem('hp_designs:k1') || '[]'); const c = backupCheck(JSON.stringify(backupData())); return { n: d[0] && d[0].pieces.length, max: typeof DESIGN_PIECES === 'number' ? DESIGN_PIECES : null, ok: c.ok, why: c.why, at: c.at }; }")
  await pg.reload(); await pg.wait_for_timeout(500); rep2 = await pg.evaluate("() => STORE_ISSUES.repaired.slice()")
  check('W06', r['n'] == r['max'] == 60 and r['ok'] and not rep2, 'الورشة الحرّة: 61 لمسة تعطي 60 قطعة، والنسخة الاحتياطية تُقبل، ولا إصلاح عند الفتح', [r, rep2])
  check('W06', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()

async def main():
  print('file: ' + os.path.relpath(FILE, os.path.join(HERE, '..')), flush=True)
  async with async_playwright() as p:
    b = await p.chromium.launch()
    for k, f in (('W01', w01), ('W02', w02), ('W02S', w02s), ('QD', qd), ('W04', w04), ('W05', w05), ('W06', w06), ('RMT', rmt)):
      if on(k): await f(b)
    await b.close()
  print('FAILS:', len(FAILS)); sys.exit(1 if FAILS else 0)
asyncio.run(main())
