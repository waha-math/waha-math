# فحص نسخة الويب (out/site) كما تُنشر على GitHub Pages تحت مسار فرعي (/waha-math/):
#   الصفحة تفتح بلا أخطاء، وملف التثبيت صالح وأيقوناته موجودة، وعامل الخدمة يعمل، ثم بلا إنترنت تفتح الصفحة من الذاكرة
#   ويُكمل الطفل منها، وعامل الخدمة لا يحذف ذاكرة تطبيق آخر على العنوان نفسه.
#   ومراجعة الخصم (C-03، C-15): اتصالٌ معلّق لا يترك الطفل أمام شاشة فارغة (المحفوظة خلال ثلاث ثوانٍ)، وصفحة دخول واي فاي
#   بنصّ 200 لا تحلّ محلّ التطبيق المحفوظ ولا يراها الطفل، وتحديثٌ حقيقي يُحفظ (ضابط).
#   وتقرير الخصم الخارجي W03: في أول فتح، صوتٌ مضمّن معلّق لا يُبقي عامل الخدمة «يُثبَّت»: يعمل خلال 4.5 ثانية ويفتح التطبيق بلا إنترنت
#   (والضابط: فهرس الصوت 404 سريعاً)؛ وصوتٌ أبطأ من مهلة التثبيت يُحفظ بعد التفعيل. والمراجع B (B7 وB8): الطلب المعلّق يُلغى بمهلة الملف فتعيده
#   رسالة الصفحة، وصوتٌ لم يُحفظ في التثبيت تحفظه رسالة الصفحة في فتحٍ تالٍ، ولا تُحفظ صفحة دخول واي فاي مكان ملف صوت، وأيقونةٌ معلّقة لا تُبقي العامل «يُثبَّت».
# الاستعمال: python3 platforms/tests/test_web.py [مجلد الإخراج=out]
import asyncio, functools, http.server, json, os, shutil, sys, tempfile, threading
from playwright.async_api import async_playwright

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'out'))
checks = []
def check(ok, msg):
    checks.append(ok); print(('OK  ' if ok else 'FAIL'), msg, flush=True)


MODE = {'m': 'normal'}   # normal | hang | portal | update | vhang | vslow | v404 | vok | vportal | shellhang (الصوت والإضافات في أول فتح، W03) | xportal (W07)
SEEN = set(); RELEASE = threading.Event(); NMP3 = [0]
SWX = []   # طلبات عامل الخدمة نفسه للإضافات (Sec-Fetch-Dest: empty)، لا طلبات المتصفح لملف التثبيت والأيقونة: تنتظرها حالات W07 قبل قراءة الذاكرة (المراجع B)
VIDX = b'window.WAHA_BUILTIN = {"files":{"sample":"sample.mp3"}};'
class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *a): pass
    def end_headers(self):   # كل طلبٍ يبلغ الخادم (لا ذاكرة HTTP بحسب تاريخ الملف)، فكلّ حالة تقيس ما تدّعيه
        self.send_header('Cache-Control', 'no-cache'); super().end_headers()
    def do_GET(self):
        path = self.path.split('?')[0]
        if MODE['m'] == 'shellhang' and path.endswith('/icons/icon-512.png'):   # أيقونةٌ معلّقة في أول فتح (B8)
            SEEN.add('icon'); RELEASE.wait(60)
            try: self.send_error(404)
            except OSError: pass
            return
        xtra = path.endswith('/manifest.webmanifest') or '/icons/' in path
        if xtra and self.headers.get('Sec-Fetch-Dest') == 'empty': SWX.append((MODE['m'], path))
        if MODE['m'] in ('xportal', 'xportal2') and xtra:   # صفحة دخول واي فاي بنصّ 200 مكان ملف التثبيت والأيقونات (W07)؛ وxportal2 بنوع الملف الصحيح (فيحكم الجسم لا النوع)
            b = b'<!doctype html><html><body>Hotel WiFi login</body></html>'; ty = 'text/html' if MODE['m'] == 'xportal' else ('application/manifest+json' if path.endswith('.webmanifest') else 'image/png')
            self.send_response(200); self.send_header('Content-Type', ty); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
        if MODE['m'] in ('vhang', 'vslow', 'v404', 'vok', 'vportal') and path.endswith('/voice/index.js'):   # فهرسٌ صالح بملفٍّ واحد، أو 404 سريع (الضابط)
            if MODE['m'] == 'v404': self.send_error(404); return
            self.send_response(200); self.send_header('Content-Type', 'text/javascript'); self.send_header('Content-Length', str(len(VIDX))); self.end_headers(); self.wfile.write(VIDX); return
        if MODE['m'] in ('vhang', 'vslow', 'vok', 'vportal') and path.endswith('/voice/sample.mp3'):
            SEEN.add('voice-mp3'); NMP3[0] += 1
            if MODE['m'] == 'vportal':   # صفحة دخول بنصّ 200 مكان الصوت
                b = b'<!doctype html><html><body>Hotel WiFi login</body></html>'; self.send_response(200); self.send_header('Content-Type', 'text/html'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
            if MODE['m'] == 'vok': b = b'ID3' + bytes(400); self.send_response(200); self.send_header('Content-Type', 'audio/mpeg'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
            if MODE['m'] == 'vhang':   # معلّقٌ حتى نهاية الحالة (وقد أغلق المتصفح طلبه بمهلته)
                RELEASE.wait(60)
                try: self.send_error(404)
                except OSError: pass
                return
            import time; time.sleep(5); b = b'ID3' + bytes(400)   # أبطأ من مهلة التثبيت (ثلاث ثوانٍ)
            self.send_response(200); self.send_header('Content-Type', 'audio/mpeg'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
        page = self.path.rstrip('/').endswith('/waha-math') or self.path.endswith('/index.html') or self.path.endswith('/waha-math/')
        if MODE['m'] == 'hang' and page:
            SEEN.add('hang-page'); import time; time.sleep(7); return super().do_GET()   # أطول من المهلة، وينتهي قبل الحالة التالية (كروم يُصفّ طلبات العنوان نفسه خلف المعلّق)
        if MODE['m'] == 'portal' and page: SEEN.add('portal-page')   # والطلب وصل الخادم فعلاً (لا مهلةٌ خلف طلبٍ معلّق)
        if MODE['m'] == 'portal':
            b = '<!doctype html><html><body><h1>Welcome to Hotel WiFi. Please log in.</h1></body></html>'.encode()
            self.send_response(200); self.send_header('Content-Type', 'text/html'); self.send_header('Content-Length', str(len(b))); self.end_headers(); self.wfile.write(b); return
        if MODE['m'] == 'update' and page:
            t = open(os.path.join(self.directory, 'waha-math', 'index.html'), encoding='utf-8').read().rstrip() + '\n<!-- update-mark -->\n'; t = t.encode()
            self.send_response(200); self.send_header('Content-Type', 'text/html; charset=utf-8'); self.send_header('Content-Length', str(len(t))); self.end_headers(); self.wfile.write(t); return
        return super().do_GET()


async def main():
    tmp = tempfile.mkdtemp(); shutil.copytree(os.path.join(OUT, 'site'), os.path.join(tmp, 'waha-math'))
    srv = http.server.ThreadingHTTPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=tmp))
    threading.Thread(target=srv.serve_forever, daemon=True).start()
    base = 'http://127.0.0.1:%d/waha-math/' % srv.server_address[1]
    man = json.load(open(os.path.join(OUT, 'site', 'manifest.webmanifest'), encoding='utf-8'))
    check(man['start_url'] == './' and man['scope'] == './' and all(os.path.exists(os.path.join(OUT, 'site', i['src'])) for i in man['icons']), 'ملف التثبيت: البداية والمجال نسبيّان، والأيقونات موجودة')
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(**p.devices['Pixel 5']); pg = await ctx.new_page()
        errs = []; pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.goto(base); await pg.wait_for_timeout(500)
        await pg.evaluate("caches.open('waha-app-other').then(c => c.put('/x', new Response('x')))")   # ذاكرة تطبيق آخر على العنوان نفسه
        ready = await pg.evaluate("async () => { const r = await navigator.serviceWorker.ready; return !!r.active && r.scope; }")
        check(bool(ready) and ready.endswith('/waha-math/'), 'عامل الخدمة يعمل على مجال التطبيق وحده (%s)' % ready)
        await pg.reload(); await pg.wait_for_timeout(800)
        keys = await pg.evaluate("caches.keys()")
        check(any(k.startswith('waha-math-') for k in keys) and 'waha-app-other' in keys, 'ذاكرة التطبيق محفوظة، وذاكرة غيره باقية %s' % keys)
        await pg.click('#startBtn'); await pg.wait_for_timeout(500)
        await pg.click('.av[data-av="f3"]'); await pg.click('#pSave'); await pg.wait_for_timeout(700)
        check(await pg.evaluate("!document.getElementById('home').hidden"), 'الطفل يصل إلى الشاشة الرئيسية على الويب')
        await ctx.set_offline(True)
        await pg.reload(); await pg.wait_for_timeout(1200)
        st = await pg.evaluate("() => ({ home: !document.getElementById('home').hidden, kids: !!localStorage.getItem('hp_kids'), title: document.title })")
        check(st['home'] and st['kids'], 'بلا إنترنت: الصفحة تفتح من الذاكرة بتقدّم الطفل %s' % st)
        await pg.click('.stop.now'); await pg.wait_for_timeout(1500)
        check(await pg.evaluate("[...document.querySelectorAll('.choices .pick')].map(b => b.dataset.k).join() === 'mat,screen'"), 'بلا إنترنت: الدرس الأول يبدأ')
        await ctx.set_offline(False)
        CACHED = "async () => { const r = await caches.match('./index.html'); return r ? (await r.text()) : ''; }"
        APP = "() => !!document.getElementById('home') && !document.body.textContent.includes('Hotel WiFi')"
        # C-03: اتصالٌ معلّق: المحفوظة خلال ثلاث ثوانٍ
        MODE['m'] = 'hang'; SEEN.clear(); t0 = asyncio.get_event_loop().time()
        try: await pg.goto(base, wait_until='domcontentloaded', timeout=8000); ok = await pg.evaluate(APP)
        except Exception as e: ok = False
        dt = asyncio.get_event_loop().time() - t0
        check(ok and dt < 4.5 and 'hang-page' in SEEN, 'C-03 اتصالٌ معلّق: يفتح التطبيق المحفوظ خلال ثلاث ثوانٍ تقريباً، لا شاشة فارغة (%.1f ث)' % dt)
        MODE['m'] = 'normal'; await pg.wait_for_timeout(7000)
        # C-15: صفحة دخول واي فاي بنصّ 200: لا يراها الطفل مكان التطبيق، ولا تُحفظ
        MODE['m'] = 'portal'; SEEN.clear()
        try: await pg.goto(base, wait_until='domcontentloaded', timeout=8000); await pg.wait_for_timeout(600); ok = await pg.evaluate(APP)
        except Exception: ok = False
        MODE['m'] = 'normal'; await pg.wait_for_timeout(300); cached = await pg.evaluate(CACHED)
        cached += await pg.evaluate("async () => { let t = ''; for (const k of await caches.keys()) { const c = await caches.open(k); for (const q of await c.keys()) if (q.url.includes('/voice/')) t += await (await c.match(q)).text(); } return t; }")   # والصوت كذلك (W03: الصفحة تطلبه عند كل فتح)
        check(ok and 'portal-page' in SEEN and 'const CONTENT = ' in cached and 'Hotel WiFi' not in cached, 'C-15 صفحة دخول واي فاي بنصّ 200: يفتح التطبيق المحفوظ، ولا تحلّ الصفحة الغريبة محلّه في الذاكرة')
        # ضابط: تحديثٌ حقيقي من الشبكة يصل ويُحفظ
        MODE['m'] = 'update'; await pg.goto(base); await pg.wait_for_timeout(4000); MODE['m'] = 'normal'; cached = await pg.evaluate(CACHED)
        check('update-mark' in cached and await pg.evaluate(APP), 'ضابط: تحديثٌ حقيقي من الشبكة يُعرض ويُحفظ')
        check(not errs, 'لا أخطاء في الصفحة %s' % errs[:3])
        # W03: أول فتحٍ في سياقٍ جديد (عامل خدمةٍ يُثبَّت من جديد) وصوتٌ مضمّن معلّق، والضابط فهرسٌ 404 سريع
        SWST = "async () => { const r = await navigator.serviceWorker.getRegistration(); return { active: r && r.active ? r.active.state : null, installing: r && r.installing ? r.installing.state : null }; }"
        for kind in ('vhang', 'v404'):
            MODE['m'] = kind; SEEN.clear(); RELEASE.clear(); c2 = await b.new_context(**p.devices['Pixel 5']); p2 = await c2.new_page(); e2 = []; p2.on('pageerror', lambda e: e2.append(str(e)))
            await p2.goto(base); await p2.wait_for_timeout(4500); st = await p2.evaluate(SWST); await c2.set_offline(True)
            try: await p2.reload(timeout=6000); await p2.wait_for_timeout(800); off = await p2.evaluate("!!document.getElementById('home') && !!document.getElementById('startBtn')")
            except Exception as e: off = False
            check(st['active'] == 'activated' and not st['installing'] and off and not e2 and (kind != 'vhang' or 'voice-mp3' in SEEN),
                  'W03 أول فتح %s: عامل الخدمة يعمل خلال 4.5 ثانية، والتطبيق يفتح بلا إنترنت %s' % ('وصوتٌ مضمّن معلّق' if kind == 'vhang' else '(ضابط: فهرس الصوت 404)', [st, off, e2[:1]]))
            if kind == 'vhang':   # مهلة الملف (20 ثانية): الطلب المعلّق يُلغى، فرسالة الصفحة بعدها تطلبه ثانيةً (لا تنتظر الوعد المعلّق نفسه)
                await c2.set_offline(False); n0 = NMP3[0]; await p2.wait_for_timeout(18000)
                await p2.evaluate("async () => { const r = await navigator.serviceWorker.getRegistration(); r.active.postMessage('waha-voice'); }"); await p2.wait_for_timeout(2500)
                check(NMP3[0] > n0, 'W03 الطلب المعلّق يُلغى بمهلة الملف، فتعيده رسالة الصفحة (%d طلباً بعد %d)' % (NMP3[0], n0))
            RELEASE.set(); await c2.close()
        HASV = "async () => { for (const k of await caches.keys()) if (k.startsWith('waha-math-')) { const r = await (await caches.open(k)).match('./voice/sample.mp3'); if (r) return /^audio\\//.test(r.headers.get('content-type') || '') ? true : 'html'; } return false; }"
        # وصوتٌ أبطأ من مهلة التثبيت: التطبيق جاهز قبله، ثم يُحفظ الصوت بعد التفعيل (رسالة الصفحة)، فلا يضيع بالمهلة
        MODE['m'] = 'vslow'; SEEN.clear(); c2 = await b.new_context(**p.devices['Pixel 5']); p2 = await c2.new_page()
        await p2.goto(base); await p2.wait_for_timeout(4500); st = await p2.evaluate(SWST); got = False
        for _ in range(30):
            got = await p2.evaluate("async () => { const r = await navigator.serviceWorker.getRegistration(); const ks = await caches.keys(); for (const k of ks) if (k.startsWith('waha-math-') && await (await caches.open(k)).match('./voice/sample.mp3')) return true; return false; }")
            if got: break
            await p2.wait_for_timeout(500)
        check(st['active'] == 'activated' and got, 'W03 صوتٌ أبطأ من مهلة التثبيت: العامل يعمل قبله، ثم يُحفظ الصوت بعد التفعيل %s' % [st, got])
        await c2.close()
        # رسالة الصفحة: صوتٌ لم يُحفظ في التثبيت (فهرسه 404 حينها) يُحفظ في الفتح التالي بلا تثبيتٍ جديد
        MODE['m'] = 'v404'; c2 = await b.new_context(**p.devices['Pixel 5']); p2 = await c2.new_page(); await p2.goto(base); await p2.wait_for_timeout(4500)
        MODE['m'] = 'vok'; await p2.reload(); got = False
        for _ in range(16):
            got = await p2.evaluate(HASV); await p2.wait_for_timeout(500)
            if got is True: break
        check(got is True, 'W03 رسالة الصفحة: صوتٌ لم يُحفظ في التثبيت يُحفظ في الفتح التالي (%s)' % got)
        # والصوت المحفوظ بغير نوع الصوت (من نسخةٍ قبل فحص النوع) يُحذف ويُطلب من جديد في الفتح التالي (المراجع B)
        await p2.evaluate("async () => { for (const k of await caches.keys()) if (k.startsWith('waha-math-')) await (await caches.open(k)).put('./voice/sample.mp3', new Response('<!doctype html><html><body>Hotel WiFi login</body></html>', { headers: { 'content-type': 'text/html' } })); }")
        h0 = await p2.evaluate(HASV); n0 = NMP3[0]; await p2.reload(); h1 = None
        for _ in range(20):
            h1 = await p2.evaluate(HASV)
            if h1 is True: break
            await p2.wait_for_timeout(500)
        check(h0 == 'html' and h1 is True and NMP3[0] > n0, 'W07 صوتٌ محفوظ بغير نوع الصوت يُحذف ويُستبدل في الفتح التالي %s' % [h0, h1, NMP3[0] - n0]); await c2.close()
        # صفحة دخول واي فاي مكان ملف الصوت: لا تُحفظ
        MODE['m'] = 'vportal'; NMP3[0] = 0; c2 = await b.new_context(**p.devices['Pixel 5']); p2 = await c2.new_page(); await p2.goto(base); await p2.wait_for_timeout(4500); await p2.reload(); await p2.wait_for_timeout(2500)
        hv = await p2.evaluate(HASV)
        check(NMP3[0] >= 1 and hv is False, 'W03 صفحة دخول واي فاي بنصّ 200 مكان ملف الصوت لا تُحفظ (%d طلباً، %s)' % (NMP3[0], hv)); await c2.close()
        # أيقونةٌ معلّقة في أول فتح لا تُبقي العامل «يُثبَّت» (B8)
        MODE['m'] = 'shellhang'; SEEN.clear(); RELEASE.clear(); c2 = await b.new_context(**p.devices['Pixel 5']); p2 = await c2.new_page(); await p2.goto(base); await p2.wait_for_timeout(4500)
        st = await p2.evaluate(SWST); await c2.set_offline(True)
        try: await p2.reload(timeout=6000); await p2.wait_for_timeout(800); off = await p2.evaluate("!!document.getElementById('home') && !!document.getElementById('startBtn')")
        except Exception: off = False
        check(st['active'] == 'activated' and off and 'icon' in SEEN, 'W03 أيقونةٌ معلّقة في أول فتح: العامل يعمل خلال 4.5 ثانية والتطبيق يفتح بلا إنترنت %s' % [st, off])
        RELEASE.set(); await c2.close(); MODE['m'] = 'normal'
        # W07 (تقرير الخصم الخارجي على rc.2): صفحة دخول واي فاي بنصّ 200 مكان ملف التثبيت والأيقونات في أول فتح لا تُحفظ، وبعد عودة الشبكة
        # تُحفظ الملفات الصحيحة في الفتح التالي؛ وما حُفظ تالفاً من نسخةٍ سابقة يُحذف ويُطلب من جديد
        XC = """async () => { const out = {}; for (const k of await caches.keys()) { if (!k.startsWith('waha-math-')) continue; const c = await caches.open(k);
          for (const f of ['manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png', 'icons/icon-180.png']) { const r = await c.match(new URL(f, location.href).href); if (!r) { out[f] = 'none'; continue; }
            const ty = r.headers.get('content-type') || '', b = new Uint8Array(await r.arrayBuffer()), t = new TextDecoder().decode(b);
            out[f] = /Hotel WiFi/.test(t) ? 'portal' : f.endsWith('.png') ? (b[0] === 0x89 && b[1] === 0x50 && b[2] === 0x4e && b[3] === 0x47 ? 'png' : 'bad') : (() => { try { return Array.isArray(JSON.parse(t).icons) ? 'json' : 'bad'; } catch (e) { return 'bad'; } })(); } } return out; }"""
        async def swx(n, t=20):   # حتى يطلب العامل نفسه n إضافة، ثم مهلةٌ لحفظها إن كان سيحفظها
            for _ in range(int(t / .25)):
                if len(SWX) >= n: break
                await asyncio.sleep(.25)
            await asyncio.sleep(.8); return len(SWX)
        for xm in ('xportal2', 'xportal'):   # والثاني يبقى مفتوحاً لما بعده
            MODE['m'] = xm; SWX.clear(); c2 = await b.new_context(**p.devices['Pixel 5']); p2 = await c2.new_page(); await p2.goto(base); n1 = await swx(4)
            await p2.reload(); n2 = await swx(n1 + 4); x1 = await p2.evaluate(XC)
            check(n1 >= 4 and n2 >= n1 + 4 and x1 and set(x1.values()) == {'none'}, 'W07 صفحة دخول واي فاي مكان ملف التثبيت والأيقونات %s في أول فتحٍ وفتحٍ تالٍ لا تُحفظ %s' % ('بنوع text/html' if xm == 'xportal' else 'بنوع الملف الصحيح (يحكم الجسم)', [n1, n2, x1]))
            if xm == 'xportal2': await c2.close()
        MODE['m'] = 'normal'; n0 = len(SWX); await p2.reload(); await swx(n0 + 4); x2 = await p2.evaluate(XC)
        check(x2.get('manifest.webmanifest') == 'json' and all(x2.get(f) == 'png' for f in x2 if f.endswith('.png')) and len(x2) == 4, 'W07 بعد عودة الشبكة: يُحفظ ملف التثبيت والأيقونات الصحيحة في الفتح التالي %s' % x2)
        await p2.evaluate("""async () => { const BAD = '<!doctype html><html><body>Hotel WiFi login</body></html>';
          for (const k of await caches.keys()) if (k.startsWith('waha-math-')) { const c = await caches.open(k); for (const f of ['manifest.webmanifest', 'icons/icon-192.png'])
            await c.put(new URL(f, location.href).href, new Response(BAD, { headers: { 'content-type': 'text/html' } })); } }""")
        x3 = await p2.evaluate(XC); n0 = len(SWX); await p2.reload(); await swx(n0 + 2); x4 = await p2.evaluate(XC)
        check(x3.get('manifest.webmanifest') == 'portal' and x4.get('manifest.webmanifest') == 'json' and x4.get('icons/icon-192.png') == 'png', 'W07 ما حُفظ تالفاً من نسخةٍ سابقة يُحذف ويُستبدل في الفتح التالي %s' % [x3, x4])
        await c2.close(); MODE['m'] = 'normal'
        await b.close()
    RELEASE.set(); srv.shutdown(); shutil.rmtree(tmp, ignore_errors=True)
    print('FAILS:', checks.count(False)); sys.exit(1 if False in checks else 0)

asyncio.run(main())
