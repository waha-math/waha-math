/* عامل خدمة «واحة الرياضيات» على الويب: يحفظ التطبيق (ملف واحد وأيقوناته) ليعمل بلا إنترنت بعد أول فتح.
   الصفحة من الشبكة أولاً (فيصل كل تحديث حين يتصل الجهاز)، ومن الذاكرة إن انقطع الاتصال أو أبطأ (C-03).
   ويحذف ذاكرته هو وحدها (waha-math-*)، فلا يمسّ تطبيقاً آخر على العنوان نفسه (C-19). */
const CACHE = 'waha-math-2.0.0-rc.3-c74af00098';
/* الصفحة وحدها شرط التثبيت (تُطلب مرةً وتُحفظ باسميها)؛ وملف التثبيت والأيقونات والصوت إضافاتٌ لا يعمل التطبيق بها (المراجع B لتقرير الخصم الخارجي، B8:
   أيقونةٌ معلّقة كانت تُبقي العامل «يُثبَّت» كالصوت، والصفحة نحو 8 ميغابايت كانت تُطلب مرتين) */
const PAGE = './index.html', EXTRA = ['./manifest.webmanifest', './icons/icon-192.png', './icons/icon-512.png', './icons/icon-180.png'];
const MARK = 'const CONTENT = ', WAIT = 2500;   // علامة التطبيق في نصّ صفحته، ومهلة الشبكة للصفحة
/* والصوت المضمّن اختياري (تقرير الخصم الخارجي W03): التثبيت ينتظره ثلاث ثوانٍ على الأكثر، وكل ملفٍّ منه عشرين ثانية، ثم يكمل بعد التفعيل حين تطلبه الصفحة.
   كان التثبيت ينتظر الأصوات كلها بلا حدّ، فطلبٌ معلّق يُبقي العامل «يُثبَّت» فلا يفتح التطبيق بلا إنترنت مع أن صفحته محفوظة */
const VOICE_WAIT = 3000, VOICE_FILE = 20000, PAGE_MS = 120000;
/* والتثبيت كذلك: الصفحة لا تُحفظ إلا وهي التطبيق نفسه، وإلا لا يُثبَّت عامل الخدمة (C-15) */
self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(async c => { const ok = await timed(PAGE, { cache: 'reload' }, PAGE_MS, async r => { if (!r.ok || !(await r.clone().text()).includes(MARK)) return false;
      await c.put('./', r.clone()); await c.put(PAGE, r); return true; }); if (!ok) throw new Error('not the app'); })
    .then(() => Promise.race([extras(CACHE), new Promise(r => setTimeout(r, VOICE_WAIT))])).then(() => self.skipWaiting()));
});
/* وما لم يُحفظ في مهلة التثبيت تطلبه الصفحة بعد التفعيل (رسالة waha-voice عند كل فتح)، فيُكمل العامل حفظه في حدثٍ ممتدّ لا يمسّ جاهزية التطبيق */
self.addEventListener('message', e => { if (e.data === 'waha-voice') e.waitUntil(extras(CACHE)); });
/* الإضافات: ملف التثبيت والأيقونات ثم الصوت، كلٌّ بمهلته. ولا يُحفظ منها إلا ما هو هو (تقرير الخصم الخارجي W07: صفحة دخول واي فاي بنصّ 200
   كانت تُحفظ مكان ملف التثبيت والأيقونات وتبقى بعد عودة الشبكة): ملف التثبيت JSON فيه اسمٌ وأيقونات، والأيقونة PNG بتوقيعه.
   وما حُفظ صالحاً لا يُطلب ثانية، وما حُفظ تالفاً (في ذاكرةٍ من نسخةٍ قبل هذا الإصلاح) يُحذف ويُطلب من جديد */
const PNG = [0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a];
async function validExtra(f, res) { try { if (!res || !res.ok || /text\/html/i.test(res.headers.get('content-type') || '')) return false;
    if (f.endsWith('.webmanifest')) { const j = JSON.parse(await res.clone().text()); return !!j && typeof j.name === 'string' && Array.isArray(j.icons); }
    if (f.endsWith('.png')) { const b = new Uint8Array(await res.clone().arrayBuffer()); return b.length > PNG.length && PNG.every((x, i) => b[i] === x); }
    return false; } catch (e) { return false; } }
/* ومرةً واحدة في كل وقت كالصوت (المراجع B): تشغيلان معاً من التثبيت ورسالة الصفحة كان الثاني منهما قد يحذف ما حفظه الأول صالحاً */
let EXTRAS = null;
const extras = name => EXTRAS || (EXTRAS = extras0(name).finally(() => { EXTRAS = null; }));
const extras0 = name => Promise.all([caches.open(name).then(c => Promise.all(EXTRA.map(async f => { const hit = await c.match(f); if (hit && await validExtra(f, hit)) return; if (hit) await c.delete(f);
  await timed(f, { cache: 'reload' }, VOICE_FILE, async r => await validExtra(f, r) ? c.put(f, r) : null); }))).catch(() => {}), voice(name)]);
/* الأصوات المضمّنة (D274): فهرسها voice/index.js وملفاتها تُحفظ عند التثبيت ليُسمع صوتها بلا إنترنت. وفقدها لا يمنع التثبيت:
   ما لم يُحفظ يُطلب من الشبكة حين يُشغَّل ويُحفظ، وبلا شبكة يقرؤه صوت الجهاز */
/* طلبٌ بمهلة: يُلغى إن لم ينته (رأسه وجسمه) خلال ms، فلا يبقى وعدٌ معلّق */
async function timed(u, o, ms, then) { const ac = new AbortController(), t = setTimeout(() => ac.abort(), ms); try { return await then(await fetch(u, { ...o, signal: ac.signal })); } catch (e) { return null; } finally { clearTimeout(t); } }
/* مرةً واحدة في كل وقت (التثبيت ورسالة الصفحة قد يتداخلان)، وما حُفظ لا يُطلب ثانية */
let VOICING = null;
const voice = name => VOICING || (VOICING = voice0(name).finally(() => { VOICING = null; }));
async function voice0(name) { try { const c = await caches.open(name);
  /* ولا يُحفظ إلا الفهرس نفسه والصوت نفسه: صفحة دخول واي فاي بنصّ 200 لا تحلّ محلّهما (C-15)، وقد صارت الصفحة تطلب الصوت عند كل فتح */
  const m = await timed('./voice/index.js', { cache: 'reload' }, VOICE_FILE, async r => { if (!r.ok) return null; const m = (await r.clone().text()).match(/=\s*(\{[\s\S]*\})\s*;?\s*$/); if (m) await c.put('./voice/index.js', r); return m; }); if (!m) return;
  const files = Object.values(JSON.parse(m[1]).files || {}).filter(f => /^[\w.\-]+\.mp3$/.test(f));
  for (let i = 0; i < files.length; i += 8) await Promise.all(files.slice(i, i + 8).map(async f => { const u = './voice/' + f, hit = await c.match(u); if (hit && AUDIO(hit)) return; if (hit) await c.delete(u);
    await timed(u, {}, VOICE_FILE, x => x.ok && AUDIO(x) ? c.put(u, x) : null); })); } catch (e) {} }
const AUDIO = res => /^audio\//i.test(res.headers.get('content-type') || '');
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('waha-math-') && k !== CACHE).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
/* الصفحة: الشبكة أولاً ما دامت تجيب خلال ثانيتين ونصف، وإلا فالمحفوظة فوراً وتُحدَّث في الخلفية (مراجعة الخصم C-03: اتصالٌ معلّق
   أو بطيء كان يترك الطفل أمام شاشة فارغة 20–35 ثانية). ولا يُحفظ إلا التطبيق نفسه (علامته في نصّه)، فصفحة دخول واي فاي
   أو خطأٌ بنصّ 200 لا تحلّ محلّه (C-15) */
const html = t => new Response(t, { headers: { 'content-type': 'text/html; charset=utf-8' } });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== self.location.origin) return;
  const page = r.mode === 'navigate' || /\/(index\.html)?$/.test(new URL(r.url).pathname);
  if (page) {
    const net = fetch(r).then(async res => {
      const t = res.ok && /text\/html/i.test(res.headers.get('content-type') || '') ? await res.text() : null;
      const app = t != null && t.includes(MARK);
      if (app) { const c = await caches.open(CACHE); await c.put('./index.html', html(t)); }
      return { app, res: t != null ? new Response(t, { status: res.status, statusText: res.statusText, headers: res.headers }) : res }; });
    e.waitUntil(net.catch(() => {}));
    e.respondWith(caches.match('./index.html').then(hit => {
      if (!hit) return net.then(x => x.res, () => Response.error());
      const late = new Promise(ok => setTimeout(() => ok(hit), WAIT));
      return Promise.race([net.then(x => x.app ? x.res : hit, () => hit), late]); }));
    return;
  }
  if (/\/voice\/[\w.\-]+\.mp3$/.test(new URL(r.url).pathname)) {   /* صوتٌ لم يُحفظ عند التثبيت: يُحفظ أول مرة يُشغَّل */
    e.respondWith(caches.match(r, { ignoreSearch: true }).then(hit => hit || fetch(r).then(async res => { if (res.ok && res.status === 200 && AUDIO(res)) { const c = await caches.open(CACHE); await c.put(r, res.clone()); } return res; }))); return; }
  e.respondWith(caches.match(r).then(hit => hit || fetch(r)));
});
