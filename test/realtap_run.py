# اللمس الحقيقي (D255، الدرس 106): السائق الآلي يجيب بخطّاف البند (dispatchEvent بلا موضع)، فلا يمرّ بتوجيه اللمس ولا بما يحجب الهدف بعد وضع قطعة.
# هذا الفحص يلمس بإصبع حقيقي (touchscreen.tap) في المركز المرئي لكل هدف، ويتحقق أن الانتظار انتهى:
#   - tapAll (العدّ، والأضلاع، والوجوه…): يلمس كل هدف مرة، فيجب أن ينتهي الانتظار.
#   - tap (اختيار واحد): يلمس الهدف الصحيح، فيجب أن ينتهي.
#   - house (بيت الأشكال): يلمس القطعة ثم مكانها، بالترتيبين (الجدار قبل النافذة، والنافذة قبل الجدار)، فيجب أن يتقدّم بعد كل وضع.
#   - sort (الفرز): يسحب الشيء بالإصبع (أحداث لمس حقيقية عبر CDP) أو بالفأرة إلى سلّته، فيجب أن ينتهي الانتظار وأن يُحسب الجواب صحيحاً.
#   - produce وfill (ضع العدد): يلمس القطع واحدة واحدة ثم «تمّ»؛ وsplitMake (لوّن البرج بطريقة جديدة): يلمس المكعبات ثم «تمّ»؛ ويجب أن يُحسب الجواب صحيحاً.
#   - S1-U3: place (ضع الشيء: لمس الحلقة على شاشة، وسحب الشيء إليها على أخرى)، وprog (أزرار الروبوت ثم «انطلق»)، وroad (لمس البلاطات بالترتيب ثم «تمّ»)،
#     وpaint (لوّن العربات ثم «تمّ»)؛ وما خرج من نافذة القطار أو الطريق يُظهَر أولاً بلمس زرّ التحريك (لا يُلمس ما لا يُرى)، ويجب أن يُحسب الجواب صحيحاً.
#   - S1-U4: align (سحب الشريط إلى خط البداية بالإصبع، وزرّ «حاذِ البدايات» على Pixel 5)، وorder (لمس الأشياء بالترتيب ثم «تمّ»)، وweighPut (الشيئان إلى الكفّتين)،
#     وlay وlayAll (أضف حتى النهاية)، وbarBuild (لمس الأعمدة)، وrods (عمود ومكعبات)، وframePaint وframeFill وframeMove وframeTake (الإطار)، وrodFill (المكعبات إلى العمود)،
#     وstrip (شريط الوحدات)، وtapCount (لمس الصفّ مرة لكل وحدة)؛ ولمس التوقّع بلا جواب صحيح (الإشعال) يلمس أول الأهداف
#   والسحب في «قارن الطولين» (S1-U1 د3) بالإصبع إلى خطّه، ولمسته البديلة (بوابة S1-U4)؛ وبناء الروبوت فُحص يدوياً في الفحص المستقل الرابع (v6) ولا يغطّيه هذا الفحص.
#   والأنواع المشتركة بين الوحدات (align وtapCount) يلمسها المعالج في كل منتجيها: ما لا يجده إخفاقٌ يُسجَّل لا توقّف (البوابة نفسها: كان tapCount يفترض صفّ الوحدات فتوقّف عند برج S1-U2)
# وبالفأرة أيضاً (MOUSE=1): الكبير الذي يجرّب على حاسوب. ويخرج بـ 1 إن كان فيه إخفاق.
# python3 test/realtap_run.py [جهاز…]   (FILE=نسخة أخرى، كالنسخة التي فيها الخطأ القديم: الدرس 98)
import asyncio, os, sys
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__))
FILE = os.environ.get('FILE', os.path.join(HERE, '..', 'dist', 'واحة_الرياضيات.dev.html'))
DEVICES = sys.argv[1:] or ['iPhone SE', 'Pixel 5']
MOUSE = os.environ.get('MOUSE') == '1'; DRAG_PAUSE = int(os.environ.get('DRAG_PAUSE', '0'))
# السحب بسرعة إصبع (16 جزءاً من الثانية بين خطوة وأخرى) ويقف على السلّة قبل الرفع: إصبع يُرفع وهو يتحرّك «رمية»، والمتصفح نفسه يُسقط click
# للمسة تليها بأقل من نحو 350 جزءاً من الثانية (صفحة صغيرة بلا كود التطبيق: 20 من 20 بعد الرمية، و0 من 20 بعد الوقوف؛ الفحص المستقل الخامس، ن5)
STATE = """() => { const a = window.__auto; const q = s => document.querySelector(s);
  return { scene: window.__scene || '', n: a ? a.n : null, kind: a ? a.kind : null, go: !!(q('#go') && !q('#go').disabled && !q('#go').classList.contains('idle')),
    home: !q('#home').hidden, covers: [...document.querySelectorAll('.cover')].filter(c => !c.hidden).map(c => c.id) }; }"""
# المركز المرئي لكل هدف: إطار ما يُرسم فيه (لا منطقة اللمس)، ومنتصف الخطّ للخطوط
CENTRES = """(sel) => { const svg = document.querySelector('#stage svg'); if (!svg) return [];
  const vis = g => (g.onclick || g.dataset.press) && +getComputedStyle(g).opacity >= .5 && getComputedStyle(g).pointerEvents !== 'none' && !g.closest('[hidden]');
  const box = g => { if (g.tagName === 'line') { const b = g.getBoundingClientRect(); return b; } let r = null;
    for (const c of g.querySelectorAll('circle,ellipse,rect,polygon,path,line,polyline')) { if (c.matches('rect.hit')) continue; const f = c.getAttribute('fill'), s = c.getAttribute('stroke'); if ((f === 'transparent' || f === 'none') && (!s || s === 'none')) continue;
      const b = c.getBoundingClientRect(); if (!b.width && !b.height) continue; r = r ? { left: Math.min(r.left, b.left), top: Math.min(r.top, b.top), right: Math.max(r.right, b.right), bottom: Math.max(r.bottom, b.bottom) } : { left: b.left, top: b.top, right: b.right, bottom: b.bottom }; }
    return r || g.getBoundingClientRect(); };
  return [...svg.querySelectorAll(sel)].filter(vis).map(g => { const r = box(g); return { x: (r.left + r.right) / 2, y: (r.top + r.bottom) / 2, ok: g.dataset.ok, k: g.dataset.id || g.dataset.k || '', slot: g.dataset.slot || '', label: g.getAttribute('aria-label') || g.tagName }; }); }"""
LESSONS = ['m1.u1.d1', 'm1.u1.d2', 'm1.u1.d3', 'm1.u1.d4', 'm1.u1.d5', 'm1.u1.d6', 'm1.u2.d1', 'm1.u2.d2', 'm1.u2.d3', 'm1.u2.d4', 'm1.u2.d5', 'm1.u2.d6',
           'm1.u3.d1', 'm1.u3.d2', 'm1.u3.d3', 'm1.u3.d4', 'm1.u3.d5', 'm1.u3.d6', 'm1.u3.d7',
           'm1.u4.d1', 'm1.u4.d2', 'm1.u4.d3', 'm1.u4.d4', 'm1.u4.d5', 'm1.u4.d6', 'm1.u4.d7', 'm1.u4.d8',
           'm1.u5.d1', 'm1.u5.d2', 'm1.u5.d3', 'm1.u5.d4', 'm1.u5.d5', 'm1.u5.d6',
           'm1.u6.d1', 'm1.u6.d2', 'm1.u6.d3', 'm1.u6.d4', 'm1.u6.d5',
           'm2.u0.d1', 'm2.u0.d2', 'm2.u0.d3', 'm2.u0.d4',
           'm2.u1.d1', 'm2.u1.d2', 'm2.u1.d3', 'm2.u1.d4', 'm2.u1.d5', 'm2.u1.d6', 'm2.u1.d7',
           'm2.u2.d1', 'm2.u2.d2', 'm2.u2.d3', 'm2.u2.d4', 'm2.u2.d5',
           'm2.u3.d1', 'm2.u3.d2', 'm2.u3.d3', 'm2.u3.d4', 'm2.u3.d5', 'm2.u3.d6', 'm2.u3.d7', 'm2.u3.d8',
           'm2.u4.d1', 'm2.u4.d2', 'm2.u4.d3', 'm2.u4.d4', 'm2.u4.d5', 'm2.u4.d6', 'm2.u4.d7', 'm2.u4.d8',
           'm2.u5.d1', 'm2.u5.d2', 'm2.u5.d3', 'm2.u5.d4', 'm2.u5.d5',
           'm2.u6.d1', 'm2.u6.d2', 'm2.u6.d3', 'm2.u6.d4', 'm2.u6.d5', 'm2.u7.d1', 'm2.u7.d2', 'm2.u7.d3', 'm2.u7.d4', 'm2.u7.d5', 'm2.u7.d6', 'm2.u7.d7', 'm2.u7.d8',
           'm2.u8.d1', 'm2.u8.d2', 'm2.u8.d3', 'm2.u8.d4', 'm2.u8.d5', 'm2.u8.d6', 'm2.u8.d7', 'm2.u8.d8', 'm2.u8.d9',
           'm2.u0.d0', 'm2.u3.d0', 'm2.u6.d0', 'm2.u7.d0', 'm2.u8.d0', 'm2.u9.d1', 'm2.u9.d2', 'm2.u9.d3', 'm2.u9.d4', 'm2.u9.d5', 'm2.u9.d6', 'm2.u9.d7',
           'm2.u10.d1', 'm2.u10.d2', 'm2.u10.d3', 'm2.u10.d4',
           'm3.u0.d0', 'm3.u0.d1', 'm3.u0.d2', 'm3.u0.d3', 'm3.u1.d1', 'm3.u1.d2', 'm3.u1.d3', 'm3.u1.d4', 'm3.u1.d5',
           'm3.u2.d1', 'm3.u2.d2', 'm3.u2.d3', 'm3.u2.d4', 'm3.u2.d5', 'm3.u3.d1', 'm3.u3.d2', 'm3.u3.d3', 'm3.u3.d4', 'm3.u3.d5', 'm3.u3.d6',
           'm3.u4.d1', 'm3.u4.d2', 'm3.u4.d3', 'm3.u4.d4', 'm3.u4.d5', 'm3.u4.d6',
           'm3.u5.d1', 'm3.u5.d2', 'm3.u5.d3', 'm3.u5.d4', 'm3.u5.d5',
           'm3.u6.d1', 'm3.u6.d2', 'm3.u6.d3', 'm3.u6.d4', 'm3.u6.d5', 'm3.u6.d6',
           'm3.u7.d1', 'm3.u7.d2', 'm3.u7.d3', 'm3.u7.d4', 'm3.u7.d5',
           'm3.u8.d1', 'm3.u8.d2', 'm3.u8.d3', 'm3.u8.d4', 'm3.u8.d5', 'm3.u8.d6',
           'm3.u9.d1', 'm3.u9.d2', 'm3.u9.d3', 'm3.u9.d4', 'm3.u9.d5',
           'm3.u10.d1', 'm3.u10.d2', 'm3.u10.d3', 'm3.u10.d4', 'm3.u10.d5', 'm3.u11.d1', 'm3.u11.d2',   # والختامي في سياقه (المراجع B لبوابة S3-U10، 12 (ج))
           'm4.u1.d1', 'm4.u1.d2', 'm4.u1.d3', 'm4.u1.d4', 'm4.u1.d5', 'm4.u1.d6', 'm4.u2.d1', 'm4.u2.d2', 'm4.u2.d3', 'm4.u2.d4', 'm4.u2.d5', 'm4.u3.d1', 'm4.u3.d2', 'm4.u3.d3', 'm4.u3.d4', 'm4.u3.d5', 'm4.u3.d6', 'm4.u3.d7', 'm4.u4.d1', 'm4.u4.d2', 'm4.u4.d3', 'm4.u4.d4', 'm4.u4.d5', 'm4.u5.d1', 'm4.u5.d2', 'm4.u5.d3', 'm4.u5.d4', 'm4.u5.d5', 'm4.u6.d1', 'm4.u6.d2', 'm4.u6.d3', 'm4.u6.d4', 'm4.u6.d5', 'm4.u7.d1', 'm4.u7.d2', 'm4.u7.d3', 'm4.u7.d4', 'm4.u7.d5', 'm4.u8.d1', 'm4.u8.d2', 'm4.u8.d3', 'm4.u8.d4', 'm4.u8.d5', 'm4.u9.d1', 'm4.u9.d2', 'm4.u9.d3', 'm4.u9.d4', 'm4.u9.d5']
if os.environ.get('ONLY'): LESSONS = [l for l in LESSONS if l in os.environ['ONLY'].split(',')]   # تشغيل جزئي أثناء التطوير
# ما خرج من نافذة الشريط (القطار، الطريق) مخفيّ لا يُلمس: يُلمس زرّ التحريك نحوه حتى يظهر
REVEAL = """(sel) => { const g = document.querySelector(sel); if (!g || getComputedStyle(g).visibility !== 'hidden') return null;
  const r = g.getBoundingClientRect(), w = document.querySelector('#stage svg').getBoundingClientRect(); const k = (r.left + r.right) / 2 < (w.left + w.right) / 2 ? 'back' : 'fwd';
  const b = document.querySelector('#stage svg [data-panbtn=' + k + ']'); if (!b || getComputedStyle(b).visibility === 'hidden') return 'stuck'; const q = b.getBoundingClientRect(); return [q.left + q.width / 2, q.top + q.height / 2]; }"""
CENTER_OF = """(sel) => { const e = document.querySelector(sel); if (!e) return null; let r = null;
  for (const c of e.querySelectorAll('circle,ellipse,rect,polygon,path,text')) { if (c.matches('rect.hit')) continue; const f = c.getAttribute('fill'); if (f === 'transparent') continue; const b = c.getBoundingClientRect(); if (!b.width) continue;
    r = r ? { l: Math.min(r.l, b.left), t: Math.min(r.t, b.top), r: Math.max(r.r, b.right), b: Math.max(r.b, b.bottom) } : { l: b.left, t: b.top, r: b.right, b: b.bottom }; }
  if (!r) { const b = e.getBoundingClientRect(); r = { l: b.left, t: b.top, r: b.right, b: b.bottom }; } return [(r.l + r.r) / 2, (r.t + r.b) / 2]; }"""

HTMLK = ('pick', 'card', 'num'); FACEK = ('c7Wrap',); STEPK = {'dqBal': '__dqS', 'dqPerp': '__dqTh', 'htFoot': '__htAt', 'htTune': '__htH', 'kiteTune': '__a2R', 'c9Turn': '__c9K', 'c9Prot': ('__c9B', 'zero'), 'c7Fill': ('__c7N', 'fillN'), 'c7Pour': ('__c7N', 'pourN'), 'c7Tank': ('__c7N', 'tankN'), 'c6Move': ('__c6K', 'moveN'), 'gmStep': ('__gmN', 'stepN')}   # (المُحدِّد، وحقل الهدف في البند إن لم يكن want)   # وطائرة المعيّن (المراجع B لبوابة S3-U4/U5، 11)، وزرّا «عجلة الدوران» والمنقلة في «الباب الدوّار» (المراجع B لدفعة ألعاب U9، 7)
PICK_OK = """() => { const b = [...document.querySelectorAll('#stage .choices .pick')].filter(x => !x.disabled && x.offsetParent && !x.classList.contains('done')); const e = b.find(x => x.dataset.ok === 'true') || b[0]; if (!e) return null;
  e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"""
STEP_BTN = "(i) => { const e = document.querySelectorAll('#stage .choices.icons .pick')[i]; if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
DONE_BTN = "() => { const e = document.querySelector('#stage .pick.done'); if (!e) return null; e.scrollIntoView({ block: 'nearest' }); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
async def run(p, dev):
  b = await p.chromium.launch(); ctx = await b.new_context(**p.devices[dev]); pg = await ctx.new_page(); errs = []
  pg.on('pageerror', lambda e: errs.append('pageerror: ' + str(e)))
  await pg.goto('file://' + os.path.abspath(FILE) + '#fast&seed=7'); await pg.wait_for_timeout(300)
  await pg.evaluate("""() => { localStorage.clear(); localStorage.setItem('hp_kids', JSON.stringify([{ id: 'k1', name: 'سلمى', gender: 'f' }])); localStorage.setItem('hp_kid', JSON.stringify('k1'));
    localStorage.setItem('hp_settings:k1', JSON.stringify({ sessionMax: 0 })); localStorage.setItem('hp_prog:k1', JSON.stringify({ schema: 3, unlockAll: true })); }""")
  await pg.reload(); await pg.wait_for_timeout(500)
  tap = (lambda x, y: pg.mouse.click(x, y)) if MOUSE else (lambda x, y: pg.touchscreen.tap(x, y))
  cdp = await ctx.new_cdp_session(pg)
  async def drag(x0, y0, x1, y1, steps=10):
    if MOUSE:
      await pg.mouse.move(x0, y0); await pg.mouse.down(); await pg.mouse.move(x1, y1, steps=steps); await pg.mouse.up(); return
    await cdp.send('Input.dispatchTouchEvent', {'type': 'touchStart', 'touchPoints': [{'x': x0, 'y': y0}]})
    for i in range(1, steps + 1): await cdp.send('Input.dispatchTouchEvent', {'type': 'touchMove', 'touchPoints': [{'x': x0 + (x1 - x0) * i / steps, 'y': y0 + (y1 - y0) * i / steps}]}); await pg.wait_for_timeout(16)   # بسرعة إصبع لا قفزة واحدة
    await pg.wait_for_timeout(100); await cdp.send('Input.dispatchTouchEvent', {'type': 'touchEnd', 'touchPoints': []})   # يقف الإصبع على السلّة ثم يُرفع (يضع لا يرمي)
    if DRAG_PAUSE: await pg.wait_for_timeout(DRAG_PAUSE)
  LASTOK = "() => { const k = Object.keys(localStorage).find(k => k.startsWith('hp_log:')); const a = (JSON.parse(localStorage.getItem(k) || '{}').attempts || []); return a.length ? a[a.length - 1].ok : null; }"
  CENTER = "(e) => { const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
  bad = []; tried = {}; htmln = {}
  async def reveal(sel):
    for _ in range(14):
      xy = await pg.evaluate(REVEAL, sel)
      if xy is None: return True
      if xy == 'stuck': return False
      await tap(*xy); await pg.wait_for_timeout(520)
    return False
  async def tap_sel(sel):
    if not await reveal(sel): return False
    xy = await pg.evaluate(CENTER_OF, sel)
    if xy: await tap(*xy)
    return bool(xy)
  async def gone(n0):
    for _ in range(30):
      s = await pg.evaluate(STATE)
      if s['n'] != n0 or s['kind'] is None: return True
      await pg.wait_for_timeout(60)
    return False
  BTN = "(k) => { const b = [...document.querySelectorAll('#stage .choices .pick')].find(x => (k === 'done' ? (x.classList.contains('done') || x.dataset.k === 'done') : x.dataset.k === k) && getComputedStyle(x.parentNode).visibility !== 'hidden'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
  async def btn(k, times=1):
    for _ in range(times):
      xy = await pg.evaluate(BTN, k)
      if not xy: return False
      await tap(*xy); await pg.wait_for_timeout(70)
    return True
  async def tap_first(sel, times, n0=None):   # يلمس أول ما يطابق كل مرة (ما لُمس يُزال أو يُعلَّم)
    for _ in range(times):
      if n0 is not None and (await pg.evaluate(STATE))['n'] != n0: return
      xy = await pg.evaluate(CENTER_OF, sel)
      if not xy: return
      await tap(*xy); await pg.wait_for_timeout(90)
  async def u4tap(k, n0):
    if k == 'align':   # بالإصبع على الأجهزة إلا Pixel 5 فبالزرّ (البديل، D246)
      if dev == 'Pixel 5' and await btn('align'): return
      # ما يُحاذى في S1-U4 (dragAlign) وعود «قارن الطولين» في S1-U1 د3: data-align وخطّه data-align-x (كان الفحص يفترض خط S1-U4 فلم يجد عود S1-U1)
      d = await pg.evaluate("""() => { const svg = document.querySelector('#stage svg'), g = svg.querySelector('g[data-align=no]'); if (!g) return null; const m = svg.getScreenCTM(), t = g.getAttribute('transform').match(/translate\\(([-\\d.]+)/);
        const r = g.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2, (+g.dataset.alignX - +t[1]) * m.a]; }""")
      if not d: return   # حاذاه فحص بديل السحب قبله بلمسة (align_alt)؛ وإلا فالانتظار باقٍ ويُسجَّل
      await drag(d[0], d[1], d[0] + d[2], d[1], 14)
    elif k == 'order':
      want = await pg.evaluate("() => window.__item.want.split(',').map(Number)")
      for i in want: xy = await pg.evaluate("(i) => { const e = document.querySelectorAll('#stage svg [data-order]')[i]; let r = null; for (const c of e.querySelectorAll('rect,path,polygon,circle')) { if (c.matches('rect.hit')) continue; const b = c.getBoundingClientRect(); if (!b.width) continue; r = r ? { l: Math.min(r.l, b.left), t: Math.min(r.t, b.top), r: Math.max(r.r, b.right), b: Math.max(r.b, b.bottom) } : { l: b.left, t: b.top, r: b.right, b: b.bottom }; } return [(r.l + r.r) / 2, (r.t + r.b) / 2]; }", i); await tap(*xy); await pg.wait_for_timeout(80)
      await btn('done')
    elif k == 'weighPut': await tap_first('#stage svg [data-put]', 2)
    elif k == 'lay': n = await pg.evaluate("() => window.__item.n"); await btn('plus', n); await btn('done')
    elif k == 'layAll':
      for _ in range(12):
        if (await pg.evaluate(STATE))['n'] != n0: break
        await btn('plus')
    elif k == 'barBuild':
      cats, counts = await pg.evaluate("() => [window.__item.cats, window.__item.counts]")
      for c, m in zip(cats, counts):
        for _ in range(m): xy = await pg.evaluate(CENTER_OF, '#stage svg g[data-col="%s"]' % c); await tap(*xy); await pg.wait_for_timeout(70)
      await btn('done')
    elif k == 'rods': n = await pg.evaluate("() => window.__item.n"); await btn('rod', n // 10); await btn('one', n % 10); await btn('done')
    elif k == 'framePaint':
      kk = await pg.evaluate("() => { const av = (window.__item.avoid || []).map(p => Math.min(...p)); return [1, 2, 3, 4, 5].find(k => !av.includes(k)) || 1; }")
      for i in range(kk): xy = await pg.evaluate("(i) => { const e = document.querySelector('#stage svg [data-cell=\"' + i + '\"]'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }", i); await tap(*xy); await pg.wait_for_timeout(70)
      await btn('done')
    elif k == 'frameMove': await tap_first('#stage svg [data-move]', 10, n0)
    elif k == 'frameTake':
      b = await pg.evaluate("() => window.__item ? window.__item.b : 5")
      await tap_first('#stage svg [data-take]:not([opacity])', b, n0)
    elif k == 'frameFill':
      for _ in range(10):
        if (await pg.evaluate(STATE))['n'] != n0: break
        await btn('put')
    elif k == 'rodFill': await tap_first('#stage svg [data-rodin]', 10, n0)
    elif k == 'strip': await btn('plus', 7); await btn('done')
    elif k == 'tapCount':   # عدّ صفّ الوحدات (S1-U4) أو البرج (S1-U1، S1-U2) باللمس: هدف واحد يُلمس مرة لكل وحدة، وعدده في data-tapcount
      n = await pg.evaluate("() => { const g = document.querySelector('#stage svg [data-tapcount]'); return g ? +g.dataset.tapcount : null; }")
      if n is None: return False
      for _ in range(n): xy = await pg.evaluate(CENTER_OF, '#stage svg [data-tapcount]'); await tap(*xy); await pg.wait_for_timeout(70)
  # D246: كل ما يُسحب له بديل لمسٍ: زرّ «حاذِ البدايات» تحت المسرح، أو لمسة الشيء نفسه (الشبر) تحاذيه
  ALIGN_ALT = """() => { const svg = document.querySelector('#stage svg'); if (!svg) return null; const g = svg.querySelector('g[data-align=no]'); if (!g) return null;
    if ([...document.querySelectorAll('#stage .choices .pick[data-k=align]')].some(b => getComputedStyle(b).visibility !== 'hidden')) return 'button';
    let r = null; for (const c of g.querySelectorAll('rect,path,polygon,circle')) { if (c.matches('rect.hit')) continue; const f = c.getAttribute('fill'); if (f === 'transparent') continue; const b = c.getBoundingClientRect(); if (!b.width) continue;
      r = r ? { l: Math.min(r.l, b.left), t: Math.min(r.t, b.top), r: Math.max(r.r, b.right), b: Math.max(r.b, b.bottom) } : { l: b.left, t: b.top, r: b.right, b: b.bottom }; }
    g.dataset.altprobe = 1; return r ? [(r.l + r.r) / 2, (r.t + r.b) / 2] : null; }"""
  async def align_alt(scene):
    xy = await pg.evaluate(ALIGN_ALT)
    if not xy or xy == 'button': return
    tried['alignTap'] = tried.get('alignTap', 0) + 1; await tap(*xy); await pg.wait_for_timeout(900)
    if await pg.evaluate("() => { const g = document.querySelector('#stage svg g[data-altprobe]'); return !!g && g.dataset.align !== 'yes'; }"):
      bad.append((dev, scene, 'drag without tap alternative (D246)')); await pg.screenshot(path=os.path.join(HERE, 'out', 'realtap_%s_%s_align.png' % (dev.replace(' ', ''), scene.replace(':', '_').replace('.', '_'))))
  for lid in LESSONS:
    await pg.evaluate("(id) => { runLesson(id); }", lid); last = -1
    for _ in range(5000):
      st = await pg.evaluate(STATE)
      if (st['home'] and not st['covers']) or 'crashCover' in st['covers']: break
      if st['n'] is not None and st['n'] != last:
        last = st['n']; k = st['kind']
        await align_alt(st['scene'])
        if k == 'pick' and st['scene'].endswith(':bag'): await pg.evaluate("() => { const b = [...document.querySelectorAll('.choices .pick')]; (b.find(x => x.dataset.k === 'screen') || b[0]).click(); }"); await pg.wait_for_timeout(40); continue
        # «لوّن» بالإصبع في «لوّن العربات ثم المس» وحده (kamAyn، S1-U3)؛ وبند التلوين بالأوعية (paint، S1-U1) بخطّافه كما كان
        kam = k == 'paint' and await pg.evaluate("() => !!(window.__item && window.__item.ask === 'kamAyn')")
        U4 = ('align', 'order', 'weighPut', 'lay', 'layAll', 'barBuild', 'rods', 'framePaint', 'frameMove', 'frameTake', 'frameFill', 'rodFill', 'strip', 'tapCount')
        if k in ('mirgrid', 'mirror', 'blot'):   # S1-U6: لمس حقيقي لخانات الشبكة، وسحب حقيقي للمرآة إلى خط التماثل، وبقع الطلاء؛ ثم «تمّ»
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          if k == 'mirgrid':
            for q in await pg.evaluate('() => window.__mirWant()'): await tap(q['x'], q['y']); await pg.wait_for_timeout(60)
            if not await pg.evaluate('() => window.__mirState()'): tried['mir-miss'] = tried.get('mir-miss', 0) + 1; print('  mirror grid miss', st['scene'])
          elif k == 'mirror':
            q = await pg.evaluate('() => window.__mirrorAt()'); await tap(q['x'], q['y'])
            dx = await pg.evaluate('() => window.__mirrorDx()')
            if abs(dx) > 8: tried['mir-miss'] = tried.get('mir-miss', 0) + 1; print('  mirror miss dx', dx, st['scene'])
          else:
            for q in await pg.evaluate('() => window.__blot()'): await tap(q['x'], q['y']); await pg.wait_for_timeout(60)
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k == 'numPad':   # إحماء الحساب: لمسات حقيقية على مفاتيح لوحة الأرقام ثم «تمّ»
          await pg.wait_for_timeout(120); tried[k] = tried.get(k, 0) + 1
          w = await pg.evaluate('() => window.__auto && window.__auto.want')
          KEY = "(d) => { const e = document.querySelector('.numpad .npk[data-k=\"' + d + '\"]'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          for ch in str(w): xy = await pg.evaluate(KEY, ch); await tap(*xy); await pg.wait_for_timeout(50)
          if await pg.evaluate('() => window.__npV') != str(w): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  keypad miss', w, st['scene'])
          xy = await pg.evaluate(KEY, 'ok'); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k in ('slide', 'compass', 'hex', 'paraC', 'consOrder', 'sas', 'sss'):   # S2-U9: لمسات حقيقية على زرّي الأداة (مثلّث الرسم والفرجار)، ورأس متوازي الأضلاع، وبطاقات الخطوات، ومدرّجي الزاوية والطول والقوسين
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          STEPAT = "(s) => { const e = document.querySelector('#stage svg [data-step=\"' + s + '\"] circle'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }"
          if k in ('slide', 'compass', 'hex'):
            key, vv, ww = {'slide': ('sq', '__slideV', '__slideWant'), 'compass': ('cd', '__cdV', '__cdWant'), 'hex': ('hx', '__hxV', '__hxWant')}[k]
            for _ in range(30):
              v, w = await pg.evaluate('() => [window.%s, window.%s]' % (vv, ww))
              if v == w: break
              q = await pg.evaluate(STEPAT, '%s:%d' % (key, 1 if v < w else -1)); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
            if await pg.evaluate('() => window.%s !== window.%s' % (vv, ww)): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  %s miss' % k, st['scene'])
          elif k == 'paraC':
            w = await pg.evaluate('() => window.__pcWant'); q = await pg.evaluate('([r, u]) => window.__pcAt(r, u)', w); await tap(q['x'], q['y']); await pg.wait_for_timeout(90)
            if await pg.evaluate('() => window.__pcCur') != ','.join(map(str, w)): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  parallelogram corner miss', st['scene'])
          elif k == 'consOrder':
            for i in await pg.evaluate('() => window.__coWant'): q = await pg.evaluate('(i) => window.__coAt(i)', i); await tap(q['x'], q['y']); await pg.wait_for_timeout(90)
            await pg.wait_for_timeout(60); continue
          else:
            it = await pg.evaluate('() => window.__item'); want = [it['deg'], it['ac']] if k == 'sas' else [it['a'], it['b']]
            for row, w in enumerate(want):
              for _ in range(40):
                v = await pg.evaluate('(i) => +document.querySelectorAll(".steppers .stp")[i].querySelector(".stpv").dataset.v', row)
                if v == w: break
                q = await pg.evaluate('([i, d]) => { const b = document.querySelectorAll(".steppers .stp")[i].querySelectorAll(".stpb")[d > 0 ? 1 : 0]; const r = b.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }', [row, 1 if v < w else -1]); await tap(q['x'], q['y']); await pg.wait_for_timeout(50)
            got = await pg.evaluate('() => [...document.querySelectorAll(".steppers .stp .stpv")].map(e => +e.dataset.v)')
            if got != want: tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  stepper miss', k, want, got, st['scene'])
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k in ('lenOrder', 'fence', 'track'):   # S2-U6: لمسات حقيقية على بطاقات الأطوال بالترتيب، وقطع السور، وزرّي كل مقطع في المضمار
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          if k == 'lenOrder':
            for i in await pg.evaluate('() => window.__ordWant'): q = await pg.evaluate('(i) => window.__ordAt(i)', i); await tap(q['x'], q['y']); await pg.wait_for_timeout(90)
            await pg.wait_for_timeout(120); xy = await pg.evaluate(DONE); await tap(*xy)   # «تمّ» بعد الأربع (مراجعة B لبوابة U6/U7، 8)
            await pg.wait_for_timeout(60); continue
          if k == 'fence':
            for i in await pg.evaluate('() => window.__fenceWant'): q = await pg.evaluate('(i) => window.__fenceAt(i)', i); await tap(q['x'], q['y']); await pg.wait_for_timeout(90)
            want = await pg.evaluate('() => window.__auto && window.__item ? window.__item.goal : null')
            if want is not None and await pg.evaluate('() => window.__fenceSum') != want: tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  fence sum miss', st['scene'])
          else:
            cur = await pg.evaluate('() => window.__track'); goal = [400, 300, 200, 100] if len(cur) == 4 else [500, 300, 200]
            for i, (c, g2) in enumerate(zip(cur, goal)):
              d = 50 if g2 > c else -50
              for _ in range(abs(g2 - c) // 50):
                q = await pg.evaluate("(s) => { const e = document.querySelector('#stage svg [data-step=\"' + s + '\"] circle'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }", '%d:%d' % (i, d)); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
            if await pg.evaluate('() => window.__track') != goal: tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  track miss', st['scene'])
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k in ('fenceP', 'tiles', 'bestFarm'):   # S2-U7: قطع السياج بزرّي − و+، والبلاط بلمس مربعاته، وعرض الأرض في «أفضل مزرعة»
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          STEP = "(s) => { const e = document.querySelector('#stage svg [data-step=\"' + s + '\"] circle'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }"
          if k == 'fenceP':
            for _ in range(30):
              n, w = await pg.evaluate('() => [window.__fpN, window.__fpWant]')
              if n == w: break
              q = await pg.evaluate(STEP, '1' if n < w else '-1'); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
            if await pg.evaluate('() => window.__fpN !== window.__fpWant'): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  fence pieces miss', st['scene'])
          elif k == 'tiles':
            for x, y, s in await pg.evaluate('() => window.__tlSol'):
              have = await pg.evaluate('([x, y, s]) => (window.__tiles || []).some(t => t[0] === x && t[1] === y && t[2] === s)', [x, y, s])
              if have: continue
              q = await pg.evaluate('(s) => window.__tlPal(s)', s); await tap(q['x'], q['y']); await pg.wait_for_timeout(60)
              q = await pg.evaluate('([x, y]) => window.__tlAt(x, y)', [x, y]); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
            if len(await pg.evaluate('() => window.__tiles')) != len(await pg.evaluate('() => window.__tlSol')): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  tiles miss', st['scene'])
          else:
            made = await pg.evaluate('() => window.__bfMade'); want = next(v for v in (2, 4, 6) if v not in made and 12 - v not in made)
            for _ in range(15):
              w = await pg.evaluate('() => window.__bfW')
              if w == want: break
              q = await pg.evaluate(STEP, '1' if w < want else '-1'); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k == 'flowerC':   # S2-U9 د6: تلوين بتلات الزهرة باللمس
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          want = await pg.evaluate('() => window.__flwWant'); cur = await pg.evaluate('() => window.__flw || [0, 0, 0, 0, 0, 0]')
          for i in range(6):
            if cur[i] != want[i]: q = await pg.evaluate('(i) => window.__flwAt(i)', i); await tap(q['x'], q['y']); await pg.wait_for_timeout(80)
          if (await pg.evaluate('() => window.__flw || [0, 0, 0, 0, 0, 0]')) != want: tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  flower color miss', st['scene'])
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k == 'cake':   # S2-U8 د8: قسمة الكعكة باللمس: مربعات كل قطعة واحداً واحداً، ثم لمسة ثانية على آخرها تغلقها
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          sol = await pg.evaluate('() => window.__ckSol')
          for p in sol:
            for i in p + [p[-1]]: q = await pg.evaluate('(i) => window.__ckAt(i)', i); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
          own = await pg.evaluate('() => window.__cakeOwner')
          if not own or -1 in own or len(set(own)) != len(sol): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  cake split miss', st['scene'])
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k in ('rectDraw', 'maxArea'):   # S2-U7: لمسة حقيقية على ركن المستطيل في الشبكة، ولمسات على زرّي عرض المزرعة
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          if k == 'rectDraw':
            w, h = await pg.evaluate('() => window.__rdWant'); q = await pg.evaluate('([w, h]) => window.__rdAt(w, h)', [w, h]); await tap(q['x'], q['y']); await pg.wait_for_timeout(90)
            if await pg.evaluate('() => window.__rdCur') != [w, h]: tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  rect corner miss', st['scene'])
          else:
            for _ in range(30):
              cw, tw = await pg.evaluate('() => [window.__maxW, window.__maxWant]')
              if cw == tw: break
              q = await pg.evaluate("(s) => { const e = document.querySelector('#stage svg [data-step=\"' + s + '\"] circle'); const r = e.getBoundingClientRect(); return { x: r.left + r.width / 2, y: r.top + r.height / 2 }; }", '1' if cw < tw else '-1'); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
            if await pg.evaluate('() => window.__maxW !== window.__maxWant'): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  farm width miss', st['scene'])
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k in ('axPts', 'axHunt', 'dsg'):   # S2-U5: لمسات حقيقية على تقاطعات الشبكة (الصورة)، وعلى طرفي كل محور (عدّاد المحاور)، وعلى خانات التصميم
          await pg.wait_for_timeout(500 if k == 'axPts' else 150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"   # بعد خطوةٍ لُمست للتوّ: لمسةٌ قريبة قبل 450 م.ث لمسةٌ مزدوجة يبتلعها الحارس (X-01، المراجع B لدفعة U6/U5، 3)
          if k == 'axPts':
            want = await pg.evaluate('() => window.__axWant')
            for i, (r, u) in enumerate(want):   # لمسةٌ مزاحة 0.4 خطوة عن التقاطع (لا في مركزه تماماً): الإلصاق بأقرب تقاطع (المراجع B لبوابة S3-U6/U7، 18)
              q = await pg.evaluate('([r, u]) => window.__axAt(r, u)', [r, u]); q1 = await pg.evaluate('([r, u]) => window.__axAt(r + 1, u)', [r, u]); stp = abs(q1['x'] - q['x']) * .4; sg = 1 if i % 2 else -1
              await tap(q['x'] + sg * stp, q['y'] - sg * stp); await pg.wait_for_timeout(120)
            placed_n = await pg.evaluate('() => window.__axPlaced')   # النقاط كلها موضوعة قبل «تمّ» (والبند يُسلَّم بها؛ مراجعة B لبوابة U4/U5، 9)
            xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(150)
            moved = (await pg.evaluate(STATE))['n'] != st['n']   # في السرعة يبدأ البند التالي قبل الفحص فيُصفَّر العدّاد: يُحكم حينئذ بآخر محاولة في السجل
            if (await pg.evaluate(LASTOK) is not True) if moved else (placed_n != len(want)): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  image points miss', st['scene'], want, await pg.evaluate('() => [window.__axPlaced, window.__item && window.__item.id, window.__item && JSON.stringify(window.__item.pts)]'))
            await pg.wait_for_timeout(60); continue
          if k == 'axHunt':
            want = await pg.evaluate('() => window.__axHuntWant')
            for pair in want:
              for sid in pair:
                spots = await pg.evaluate('() => window.__axSpots()'); sp = next(x for x in spots if x['id'] == sid); await tap(sp['x'], sp['y']); await pg.wait_for_timeout(120)
              await pg.wait_for_timeout(700)
            if await pg.evaluate('() => window.__axFound') != len(want): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  axis hunt miss', st['scene'])
          else:
            mid = await pg.evaluate('() => !!window.__dsgMid')   # «صائد الأحرف»: منتصف الحرف الظاهر (لا أفضل نقطة)، والمخفيّ في موضعه البعيد عن الظاهر (المراجع B لبوابة S3-U8/U9، 2 و11)
            for kk in await pg.evaluate('() => window.__dsgWant'):
                q = await pg.evaluate('(k) => window.__dsgMid(k)', kk) if mid else None
                if not q or q.get('hid'): q = await pg.evaluate('(k) => window.__dsgCell(k)', kk)
                await tap(q['x'], q['y']); await pg.wait_for_timeout(80)
            if not set(await pg.evaluate('() => window.__dsgWant')) <= set(await pg.evaluate('() => window.__dsgOn') or []): tried['ax-miss'] = tried.get('ax-miss', 0) + 1; print('  design cells miss', st['scene'])
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k in ('rulAlign', 'rulDraw', 'gridPt', 'midMark', 'paraDraw', 'perpTurn', 'angMatch', 'angDraw', 'polyDraw', 'plyTilt'):   # S2-U0: سحب حقيقي للمسطرة حتى الصفر، ولمسة حقيقية عند طول الخط المطلوب؛ ثم «تمّ»
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1; DONE = "() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"
          if k == 'rulAlign':
            q = await pg.evaluate('() => window.__rulAt()'); off = await pg.evaluate('() => window.__rulOff'); await drag(q['x'], q['y'], q['x'] + off * q['k'], q['y'], 14)
            off = await pg.evaluate('() => window.__rulOff')
            if abs(off) > .1: tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  ruler align miss: off', off, st['scene'])
          elif k == 'gridPt':   # S2-U1: لمسة حقيقية عند تقاطع الشبكة المطلوب
            w = await pg.evaluate('() => window.__gridPtWant'); q = await pg.evaluate('([r, u]) => window.__gridPtAt(r, u)', w); await tap(q['x'], q['y']); got = await pg.evaluate('() => window.__gridPt')
            if got != w: tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  grid point miss: wanted', w, 'got', got, st['scene'])
          elif k == 'paraDraw':   # S2-U2: لمسة حقيقية عند خطّ الشبكة المطلوب
            w = await pg.evaluate('() => window.__paraWant'); q = await pg.evaluate('(n) => window.__paraAt(n)', w); await tap(q['x'], q['y']); got = await pg.evaluate('() => window.__paraK')
            if got != w: tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  para miss: wanted', w, 'got', got, st['scene'])
          elif k == 'perpTurn':   # ولمسات حقيقية على زرّي التدوير حتى 90
            for _ in range(12):
              a = await pg.evaluate('() => window.__perpAng')
              if a == 90: break
              q = await pg.evaluate('(s) => window.__perpBtn(s)', 1 if a > 90 else -1); await tap(q['x'], q['y']); await pg.wait_for_timeout(80)
            if await pg.evaluate('() => window.__perpAng') != 90: tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  turn miss', st['scene'])
          elif k == 'polyDraw':   # S2-U4: لمسات حقيقية على نقاط الشبكة بالترتيب، والأخيرة تعود إلى الأولى فتغلق المضلع
            for r, u in await pg.evaluate('() => window.__polyDrawWant'):
              q = await pg.evaluate('([r, u]) => window.__polyDrawAt(r, u)', [r, u]); await tap(q['x'], q['y']); await pg.wait_for_timeout(70)
            if not (await pg.evaluate('() => window.__polyDraw') or {}).get('closed'): tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  polygon not closed', st['scene'])
          elif k == 'plyTilt':   # ولمسات حقيقية على زرّ الإمالة
            for _ in range(3): q = await pg.evaluate('() => window.__tiltBtn()'); await tap(q['x'], q['y']); await pg.wait_for_timeout(80)
            if not await pg.evaluate('() => window.__tilt()'): tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  tilt miss', st['scene'])
          elif k == 'angMatch':   # S2-U3: لمسات حقيقية على زرّي الباب حتى انفتاح النموذج
            w = await pg.evaluate('() => window.__auto && window.__auto.want')
            for _ in range(14):
              a = await pg.evaluate('() => window.__angMatch'); w = await pg.evaluate('() => window.__angMatchWant')
              if a == w: break
              q = await pg.evaluate('(s) => window.__angBtn(s)', -1 if a < w else 1); await tap(q['x'], q['y']); await pg.wait_for_timeout(80)
            if await pg.evaluate('() => window.__angMatch') != await pg.evaluate('() => window.__angMatchWant'): tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  door miss', st['scene'])
          elif k == 'angDraw':   # ولمسة حقيقية على المنقلة عند القياس المطلوب
            w = await pg.evaluate('() => window.__angDrawWant'); q = await pg.evaluate('(n) => window.__angDrawAt(n)', w); await tap(q['x'], q['y']); got = await pg.evaluate('() => window.__angDraw')
            if got != w: tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  angle draw miss: wanted', w, 'got', got, st['scene'])
          elif k == 'midMark':   # ولمسة حقيقية عند منتصف القطعة
            want = await pg.evaluate('() => window.__midWant'); q = await pg.evaluate('(n) => window.__midAt(n)', want); await tap(q['x'], q['y']); got = await pg.evaluate('() => window.__midV')
            if abs(got - want) > 1: tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  mid miss: wanted', want, 'got', got, st['scene'])
          else:
            want = await pg.evaluate('() => window.__drawWant'); q = await pg.evaluate('(n) => window.__drawAt(n)', want); await tap(q['x'], q['y']); got = await pg.evaluate('() => window.__drawV')
            if abs(got - want) > 1: tried['rul-miss'] = tried.get('rul-miss', 0) + 1; print('  draw miss: wanted', want, 'got', got, st['scene'])
          xy = await pg.evaluate(DONE); await tap(*xy); await pg.wait_for_timeout(60); continue
        if k.startswith('grid'):   # شبكة المئة (D275): لمسة حقيقية في مركز البلاطة الصحيحة، والعدسة تختار برفع الإصبع
          await pg.wait_for_timeout(150); tried['grid'] = tried.get('grid', 0) + 1; xy = await pg.evaluate('() => window.__grid && window.__grid()')
          if xy:
            await tap(xy['x'], xy['y']); got = await pg.evaluate('() => window.__gridPicked')
            if got != xy['n']: tried['grid-miss'] = tried.get('grid-miss', 0) + 1; print('  grid miss: wanted', xy['n'], 'picked', got, st['scene'])
          else: await pg.evaluate('() => { const a = window.__auto; if (a) a.ok(); }')
          await pg.wait_for_timeout(60); continue
        if k in ('tapAll', 'diagFit', 'tap', 'house', 'sort', 'produce', 'fill', 'splitMake', 'place', 'prog', 'road') + U4 or kam:
          await pg.wait_for_timeout(150); tried[k] = tried.get(k, 0) + 1
          if k == 'tapAll':
            for c in await pg.evaluate(CENTRES, '[role=button]'): await tap(c['x'], c['y']); await pg.wait_for_timeout(80)
          elif k == 'diagFit':   # S3-U4: لمسات حقيقية على الأشكال التي قطراها متعامدان، ثم «تمّ»
            for c in await pg.evaluate(CENTRES, '[role=button]'):
              if c['ok'] == 'true': await tap(c['x'], c['y']); await pg.wait_for_timeout(80)
            xy = await pg.evaluate("() => { const e = document.querySelector('.pick.done'); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }")
            if xy: await tap(*xy)
          elif k == 'tap':
            if await pg.evaluate("() => !!document.querySelector('#stage svg [data-car][data-ok=true], #stage svg [data-n][data-ok=true]')"): await reveal('#stage svg [role=button][data-ok=true]')   # عربة أو بلاطة خارج النافذة
            cs = [c for c in await pg.evaluate(CENTRES, '[role=button]') if c['ok'] == 'true']
            if cs: await tap(cs[0]['x'], cs[0]['y'])
            else:   # زرّ تحت المسرح («أبقى مكاني»، وأوامر الروبوت في الاكتشاف وفوضى)
              xy = await pg.evaluate("() => { const b = document.querySelector('#stage .choices .pick[data-ok=true]') || document.querySelector('#stage .choices.build .pick'); if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }")
              if xy: await tap(*xy)
              else:   # توقّع بلا جواب صحيح (الإشعال في S1-U4): أيّ هدف
                cs = await pg.evaluate(CENTRES, '[role=button]')
                if cs: await tap(cs[0]['x'], cs[0]['y'])
          elif k == 'sort':   # الفرز بالسحب إلى السلّة الصحيحة (ولغز المتجر بلمس الرفّ)
            info = await pg.evaluate("""() => { const it = window.__item; const ok = [it.kind, ...(it.accept || [])]; const b = [...document.querySelectorAll('.bins .bin')].find(x => ok.includes(x.dataset.k)); const rb = b.getBoundingClientRect();
              const g = [...document.querySelectorAll('#stage svg g')].find(x => x.style.cursor === 'grab' && x.getBBox().width > 4); const r = g && g.getBoundingClientRect();
              return { riddle: !!it.riddle || !g, x0: r ? r.left + r.width / 2 : 0, y0: r ? r.top + r.height / 2 : 0, x1: rb.left + rb.width / 2, y1: rb.top + rb.height / 2 }; }""")
            if info['riddle']: await tap(info['x1'], info['y1'])
            else: await drag(info['x0'], info['y0'], info['x1'], info['y1'])
          elif k in ('produce', 'fill'):   # ضع العدد: لمس القطع ثم «تمّ»
            need = await pg.evaluate("() => window.__item.n - document.querySelectorAll('#stage svg [data-twin=in]').length")
            for _ in range(max(0, need)):
              xy = await pg.evaluate("(c) => { const e = document.querySelector('#stage svg [data-twin=out]'); if (!e) return null; return (" + CENTER + ")(e); }", None)
              if not xy: break
              await tap(*xy); await pg.wait_for_timeout(60)
            xy = await pg.evaluate("() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"); await tap(*xy)
          elif k == 'splitMake':   # لوّن البرج بطريقة لم ترها: يلمس أول k مكعبات (k تفكيك غير المعروض)، ثم «تمّ»
            kk = await pg.evaluate("() => { const it = window.__item, n = it.n, av = (it.avoid || []).map(p => Math.min(...p)); for (let k = 1; k <= n; k++) if (!av.includes(Math.min(k, n - k))) return k; return n; }")
            for i in range(kk):
              xy = await pg.evaluate("(i) => { const e = document.querySelectorAll('#stage svg [data-routed]')[i]; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }", i); await tap(*xy); await pg.wait_for_timeout(60)
            xy = await pg.evaluate("() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"); await tap(*xy)
          elif k == 'place':   # ضع الشيء: لمس الحلقة الصحيحة (Pixel 5)، أو سحب الشيء إليها بالإصبع (غيره)
            ring = await pg.evaluate(CENTER_OF, '#stage svg [data-spot][data-ok=true]')
            thing = await pg.evaluate("() => { const g = [...document.querySelectorAll('#stage svg g[role=button]')].find(x => x.style.cursor === 'grab'); if (!g) return null; const r = g.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }")
            if dev == 'Pixel 5' or not thing: await tap(*ring)
            else: await drag(thing[0], thing[1], ring[0], ring[1])
          elif k == 'prog':   # الروبوت: أوامر البند بالترتيب (بعد ما ملأه الحلّ المشترك)، ثم «انطلق»
            prog = await pg.evaluate("() => window.__item.prog")
            for c in prog:
              xy = await pg.evaluate("(c) => { const b = document.querySelector('.rbbar .pick[data-k=' + c + ']'); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }", c); await tap(*xy); await pg.wait_for_timeout(60)
            xy = await pg.evaluate("() => { const b = document.querySelector('.rbbar .pick[data-k=G]'); const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"); await tap(*xy)
          elif k == 'road':   # الطريق: البلاطات بالترتيب (يُحرَّك الطريق حين تخرج البلاطة من النافذة)، ثم «تمّ»
            rd = await pg.evaluate("() => window.__road")   # البلاطات الباقية إلى الهدف (في البنود والمشاهد)، و«تمّ» بعدها إلا في «اسمع البلاطات»
            for m in rd['seq']: await tap_sel('#stage svg g[data-n="%d"]' % m); await pg.wait_for_timeout(560)
            if rd['done']: xy = await pg.evaluate("() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"); await tap(*xy)
          elif k == 'paint':   # لوّن العربات الأولى بعدد البند، ثم «تمّ»
            kk = await pg.evaluate("() => window.__item.k")
            for i in range(kk): await tap_sel('#stage svg g[data-car="%d"]' % i); await pg.wait_for_timeout(80)
            xy = await pg.evaluate("() => { const e = document.querySelector('.pick.done'); const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }"); await tap(*xy)
          elif k in U4:   # هدف لا يجده الفحص إخفاقٌ يُسجَّل لا توقّفٌ للتشغيل كله (كان tapCount يفترض صفّ الوحدات فتوقّف عند برج S1-U1)
            if await u4tap(k, st['n']) is False: bad.append((dev, st['scene'], k + ': target not found'))
          else:   # البيت: أكبر قطعة باقية (الجدار قبل النافذة)، ثم مكانها
            pieces = await pg.evaluate(CENTRES, 'g[data-k]'); slots = await pg.evaluate(CENTRES, 'g[data-slot]')
            area = await pg.evaluate("() => Object.fromEntries([...document.querySelectorAll('#stage svg g[data-k]')].map(g => [g.dataset.id, g.getBBox().width * g.getBBox().height]))")
            pieces.sort(key=lambda c: area.get(c['k'], 0) * (1 if dev == 'Pixel 5' else -1))   # الأكبر أولاً على SE، والأصغر أولاً على Pixel 5: الترتيبان
            if pieces:
              pc = pieces[0]; sl = [s for s in slots if s['slot'] == pc['k']]
              await tap(pc['x'], pc['y']); await pg.wait_for_timeout(80)
              if sl: await tap(sl[0]['x'], sl[0]['y'])
          ok = await gone(st['n'])
          if ok and k in ('sort', 'produce', 'fill', 'splitMake', 'place', 'prog', 'road', 'order', 'lay', 'barBuild', 'rods', 'framePaint') and await pg.evaluate("() => !!window.__item"): await pg.wait_for_timeout(100); ok = (await pg.evaluate(LASTOK)) is True   # وأن يُحسب الجواب صحيحاً
          if not ok:
            bad.append((dev, st['scene'], k)); await pg.screenshot(path=os.path.join(HERE, 'out', 'realtap_%s_%s.png' % (dev.replace(' ', ''), st['scene'].replace(':', '_').replace('.', '_'))))
            await pg.evaluate("() => { const a = window.__auto; if (a) a.ok(); }")   # يكمل بخطّاف البند ليتابع الدرس
          continue
        # م3 وم4: أزرار HTML (الخيارات والبطاقات والأعداد) تُلمس في مركز الصحيح منها، وأزرار الضبط تُلمس حتى القيمة المطلوبة ثم «تمّ» (المراجع B لبوابة S3-U2/U3، 11: كانت تُجاب كلها بالخطّاف)
        if lid.startswith('m3.') and k in ('decRg', 'dfSel') and htmln.setdefault((lid, k), [0])[0] < 4 and not htmln[(lid, k)].__setitem__(0, htmln[(lid, k)][0] + 1):   # ألعاب S3-U0: أزرار المؤشّر الأربعة بالإصبع حتى الطول، وقطع السور المطلوبة (لمسة ثانية تعيد القطعة)، ثم «تمّ»
          await pg.wait_for_timeout(120); tried[k] = tried.get(k, 0) + 1
          if k == 'decRg':
            for _ in range(40):
              v, w = await pg.evaluate("() => [window.__decRgPos(), window.__item.want]")
              if v == w: break
              d = w - v; i = (3 if d > 0 else 0) if abs(d) >= 10 else (2 if d > 0 else 1)
              xy = await pg.evaluate("(i) => { const b = document.querySelectorAll('#stage .choices.icons.four .pick')[i]; if (!b) return null; const r = b.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }", i)
              if not xy: break
              await tap(*xy); await pg.wait_for_timeout(60)
            if await pg.evaluate("() => window.__decRgPos()") != await pg.evaluate("() => window.__item.want"): bad.append((dev, st['scene'], 'decRg miss'))
          else:
            on = await pg.evaluate("() => window.__dfOn()"); want = await pg.evaluate("() => window.__dfWant")
            for i in sorted(set(on) ^ set(want)): q = await pg.evaluate('(i) => window.__dfAt(i)', i); await tap(q['x'], q['y']); await pg.wait_for_timeout(120)
            if sorted(await pg.evaluate("() => window.__dfOn()")) != sorted(want): bad.append((dev, st['scene'], 'dfSel miss'))
          xy = await pg.evaluate(DONE_BTN)
          if xy: await tap(*xy)
          if not await gone(st['n']): bad.append((dev, st['scene'], k + ' (not gone)'))
          continue
        if lid.startswith(('m3.', 'm4.')) and (k in HTMLK or k in STEPK or k in FACEK) and htmln.setdefault((lid, k), [0])[0] < 4 and not htmln[(lid, k)].__setitem__(0, htmln[(lid, k)][0] + 1):   # أربعة انتظارات من كل نوع في كل درس: يكفي اللمس الحقيقي، ولا يطول التشغيل
          await pg.wait_for_timeout(120); tried[k] = tried.get(k, 0) + 1
          if k in HTMLK:
            xy = await pg.evaluate(PICK_OK)
            if xy: await tap(*xy)
          elif k in FACEK:   # «غلّف العلبة»: يلمس بالإصبع كل وجهٍ لم يُغلَّف (مركز رسمه) ثم «تمّ» (المراجع B لدفعة ألعاب U8/U7، 14)
            for _ in range(6):
              miss = await pg.evaluate("() => { const on = String(window.__c7W || '').split(',').filter(Boolean); const all = [...document.querySelectorAll('#stage svg [role=button][data-face][data-need=\"1\"]')]; const e = all.find(x => !on.includes(x.dataset.face)); if (!e) return null; const r = e.getBoundingClientRect(); return [r.left + r.width / 2, r.top + r.height / 2]; }")
              if not miss: break
              await tap(*miss); await pg.wait_for_timeout(120)
            xy = await pg.evaluate(DONE_BTN)
            if xy: await tap(*xy)
          else:
            for _ in range(40):
              g, wf = STEPK[k] if isinstance(STEPK[k], tuple) else (STEPK[k], 'want')
              v, w = await pg.evaluate("([g, wf]) => [window[g](), window.__item && window.__item[wf]]", [g, wf])
              if v == w: break
              xy = await pg.evaluate(STEP_BTN, 0 if v > w else 1)
              if not xy: break
              await tap(*xy); await pg.wait_for_timeout(60)
            xy = await pg.evaluate(DONE_BTN)
            if xy: await tap(*xy)
          if not await gone(st['n']):
            bad.append((dev, st['scene'], k + ' (html)')); await pg.screenshot(path=os.path.join(HERE, 'out', 'realtap_%s_%s.png' % (dev.replace(' ', ''), st['scene'].replace(':', '_').replace('.', '_'))))
            await pg.evaluate("() => { const a = window.__auto; if (a) a.ok(); }")
          elif k in ('c7Fill', 'c7Pour', 'c7Tank', 'c6Move', 'c7Wrap'):   # والملء بالزرّين يمضي إلى الخطوة التالية (الكأس أو الحساب) لا إلى خطأ
            await pg.wait_for_timeout(600); r2 = await pg.evaluate("() => [LOG.attempts.length ? LOG.attempts[LOG.attempts.length - 1].ok : null, window.__auto ? window.__auto.kind : null]")
            if r2[1] not in ('num', 'pick') and r2[0] is not True: bad.append((dev, st['scene'], k + ' (not ok: %s)' % r2))
          elif k == 'gmStep':   # زرّا ألعاب U3/U4: يمضيان إلى خطوةٍ تالية (عددٌ أو خيارٌ أو لمسٌ أو ضبطٌ آخر) أو إلى جوابٍ صحيح
            await pg.wait_for_timeout(600); r2 = await pg.evaluate("() => [LOG.attempts.length ? LOG.attempts[LOG.attempts.length - 1].ok : null, window.__auto ? window.__auto.kind : null]")
            if r2[1] not in ('num', 'pick', 'gmStep', 'tap') and r2[0] is not True: bad.append((dev, st['scene'], k + ' (not ok: %s)' % r2))
          elif k in ('c9Turn', 'c9Prot'):   # والزرّان أوصلا إلى الجواب حقاً: العجلة صحيحة في السجل، والمنقلة تمضي إلى القراءة (المراجع B لإغلاق ألعاب U9، 2)
            await pg.wait_for_timeout(500); r2 = await pg.evaluate("() => [LOG.attempts.length ? LOG.attempts[LOG.attempts.length - 1].ok : null, window.__auto ? window.__auto.kind : null]")
            if (k == 'c9Turn' and r2[0] is not True) or (k == 'c9Prot' and r2[1] != 'num'): bad.append((dev, st['scene'], k + ' (not ok: %s)' % r2))
          continue
        await pg.evaluate("() => { const a = window.__auto; if (a) a.ok(); }"); await pg.wait_for_timeout(40); continue
      if st['go']: await pg.click('#go'); await pg.wait_for_timeout(30); continue
      await pg.wait_for_timeout(50)
  await b.close()
  return bad, tried, errs

async def main():
  os.makedirs(os.path.join(HERE, 'out'), exist_ok=True); allbad = []
  async with async_playwright() as p:
    for dev in DEVICES:
      bad, tried, errs = await run(p, dev); allbad += bad
      print(dev, ('mouse' if MOUSE else 'touch'), 'waits tried:', tried, '| incomplete:', bad, '| errors:', errs[:3])
      allbad += [('errors', dev)] if errs else []
      allbad += [('grid-miss', dev)] if tried.get('grid-miss') or tried.get('mir-miss') or tried.get('rul-miss') or tried.get('ax-miss') else []   # شبكة المئة: اللمسة الحقيقية في مركز البلاطة تختارها هي (D275)
  print('FAILS:', len(allbad))
  sys.exit(1 if allbad else 0)
asyncio.run(main())
