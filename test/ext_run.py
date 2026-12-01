# فحوص قبول تقرير المهندس الخصم الخارجي على v2.0.0-rc.1 (ChatGPT، 1 ديسمبر 2026، الإيداع 04d460d):
# كل فحص يخفق على 04d460d ما لم يُذكر أنه ضابط (لا أخطاء في الصفحة، والسليم يبقى سليماً).
#   W01  «الكاشف» (م4/و5/د2): السؤال المسموع قبل الجواب يذكر أن ضلعَي المثلث أفقيٌّ ورأسيٌّ، في الجولات الثلاث وسؤال الإعادة ومقدّمة اللعبة،
#        وفي كل بند c5Detect في الدروس كلها؛ والرأس المحاذي للمحورين يُقبل (ضابط).
#   W02  «تقليل الحركة» الحقيقي من المتصفح: صبّ «كوب الماء» يقفز إلى آخره (ارتفاعٌ واحد للماء بعد بدء الصبّ لا أربعة عشر)، والسؤال التالي حاضر؛
#        ودوالّ التدرّج المشتركة (symTween وaxTween) تستدعي حالها الأخيرة وحدها، وسور الدائرة وبذورها ورسم الفرجار بلا قيمٍ وسطى.
#        والمسح الكامل بكل الدروس في auto_run.py بـ RM=1 (عدّاد «reduced motion tweens»).
#   W04  وضع «الأسئلة فقط»: داخل البند يُسمع (ضابط)، وبعد الخروج من لعبة حركية إلى الخريطة، أو فقد القفل، ثم في درسٍ جديد، لا يُسمع الشرح.
#   (W03 عامل خدمة الويب في platforms/tests/test_web.py، لأنه لا يعمل من ملف.)
# الاستعمال: python3 test/ext_run.py [ملف نسخة الفحص]   (ONLY=W01,W04 لبعضها؛ يخرج بـ 1 مع أي إخفاق)
import asyncio, base64, io, json, os, re, sys, wave
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
FILE = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, '..', 'dist', 'واحة_الرياضيات.dev.html'))
ONLY = {x for x in os.environ.get('ONLY', '').split(',') if x}
FAILS = []
def on(k): return not ONLY or k in ONLY
def check(k, ok, what, info=''):
  print(('ok   ' if ok else 'FAIL ') + k + ' ' + what + ('' if ok else '  ' + json.dumps(info, ensure_ascii=False)[:900]), flush=True)
  if not ok: FAILS.append(k)
KID = {'id': 'k1', 'name': 'سلمى', 'gender': 'f', 'photo': '', 'avatar': 'f3'}
async def fresh(b, reduce=False):
  ctx = await b.new_context(viewport={'width': 393, 'height': 851}, has_touch=True, is_mobile=True, reduced_motion='reduce' if reduce else 'no-preference')
  pg = await ctx.new_page(); errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
  await pg.goto('file://' + FILE); await pg.wait_for_timeout(300)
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
    await drawCircleAnim(svg, [100, 100], 40); await new Promise(z => setTimeout(z, 0)); out.circle = ds.size; mo2.disconnect(); return out; }""")
  check('W02', u['sym'] == [1] and u['ax'] == [1], 'symTween وaxTween مع تقليل الحركة: الحال الأخيرة وحدها', u)
  check('W02', u['fence'] <= 1 and u['seed'] <= 1 and u['circle'] <= 2, 'سور الدائرة وبذورها ورسم الفرجار مع تقليل الحركة بلا قيمٍ وسطى', u)
  check('W02', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()
  # ضابط: بلا تقليل الحركة يبقى التدرّج (الصبّ يمرّ بقيمٍ كثيرة)
  ctx, pg, errs = await fresh(b)
  await pg.evaluate(START, ['m4.u7.d1', 'c7Cup', 0]); await pg.wait_for_selector('#stage .pick.done')
  await pg.evaluate("""() => { window.hs = []; window.mo = new MutationObserver(() => { const r = document.querySelector('#stage [data-jw] rect'); if (r) hs.push(+r.getAttribute('height')); });
    mo.observe(document.querySelector('#stage'), { subtree: true, childList: true, attributes: true }); }""")
  for _ in range(7): await pg.locator('#stage .choices.icons button').nth(1).click()
  await pg.click('#stage .pick.done'); await pg.wait_for_timeout(1500); n = await pg.evaluate("() => new Set(hs).size")
  check('W02', n >= 10, 'ضابط: بلا تقليل الحركة يتدرّج الصبّ (%d ارتفاعاً)' % n); await ctx.close()

async def w04(b):
  buf = io.BytesIO()
  with wave.open(buf, 'wb') as w: w.setnchannels(1); w.setsampwidth(2); w.setframerate(8000); w.writeframes(b'\0\0' * 2400)
  ctx, pg, errs = await fresh(b)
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
  check('W04', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()
  # (ج) فقد القفل أثناء بندٍ منتظر (نافذةٌ أخرى أخذت التطبيق)، في سياقٍ جديد فلا يحمل ما قبله
  ctx, pg, errs = await fresh(b); await pg.evaluate(SETUP, base64.b64encode(buf.getvalue()).decode())
  await pg.evaluate("() => openPanel()"); await pg.click('#segRead [data-m="questions"]'); await pg.click('#closePanel')
  await pg.evaluate("() => { hush(); CUR = LDATA['m4.u5.d2']; FLOW++; show('lesson'); window.__keep = runItem(LDATA['m4.u5.d2'].flow.filter(s => s.s === 'game').flatMap(s => s.items)[0], 'practice', { scene: 'practice' }).catch(() => {}); }")
  await pg.wait_for_selector('#stage [role=gridcell]'); await pg.evaluate("() => showTabLost()"); await pg.wait_for_timeout(300)
  rc = await pg.evaluate("async () => { hush(); " + PROBE[len('async () => {'):])
  check('W04', rc['quiet'] and not rc['played'], 'وبعد فقد القفل أثناء بند لا يُسمع الشرح', rc)
  check('W04', not errs, 'بلا خطأ في الصفحة', errs[:2]); await ctx.close()

async def main():
  print('file: ' + os.path.relpath(FILE, os.path.join(HERE, '..')), flush=True)
  async with async_playwright() as p:
    b = await p.chromium.launch()
    for k, f in (('W01', w01), ('W02', w02), ('W04', w04)):
      if on(k): await f(b)
    await b.close()
  print('FAILS:', len(FAILS)); sys.exit(1 if FAILS else 0)
asyncio.run(main())
