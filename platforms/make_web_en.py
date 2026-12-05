# نسخة الويب الإنجليزية «Math Oasis» من ناتج البناء الإنجليزي (dist/math_oasis.html، نسخة الأطفال)، تطبيقاً مستقلاً عن العربية على العنوان نفسه:
#   out-en/site/: الصفحة + ملف التثبيت (manifest بالإنجليزية) + عامل خدمة ذاكرته math-oasis-* ورسالته math-oasis-voice (لا waha-math-*: فلا يحذف أحدُ العاملين
#   ذاكرةَ الآخر عند التفعيل)، والتخزين في الصفحة نفسها ببادئة mo_ (src/en/patches.mjs). ولا أصوات بشرية: فهرسٌ فارغ، والنطق بأصوات الجهاز.
# الاستعمال من جذر المستودع، بعد node build/build.mjs --lang en: python3 platforms/make_web_en.py [مجلد الإخراج=out-en]
# (أندرويد وويندوز للإنجليزية يحتاجان معرّف تطبيقٍ واسماً وأيقونةً خاصة بهما: لم يُجهَّزا بعد)
import hashlib, json, os, re, shutil, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, 'platforms')
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'out-en'))
SRC = os.path.join(ROOT, 'dist', 'math_oasis.html')
read = lambda p: open(p, encoding='utf-8', newline='').read()
def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True); open(p, 'w', encoding='utf-8', newline='').write(s)
def once(s, a, b, n=1):
    assert s.count(a) == n, ('عدد المرات', a, s.count(a)); return s.replace(a, b)

html = read(SRC)
assert 'TESTHOOK' not in html and 'hp_' not in html and '<html lang="en" dir="ltr">' in html, 'المصدر نسخة الأطفال الإنجليزية'
V = re.search(r'versionName "([^"]+)"', read(os.path.join(P, 'android', 'app', 'build.gradle'))).group(1)
H = hashlib.sha256(html.encode('utf-8')).hexdigest()[:10]
site = os.path.join(OUT, 'site'); shutil.rmtree(site, ignore_errors=True)
head = ('<link rel="manifest" href="manifest.webmanifest">\n<meta name="theme-color" content="#F6D58E">\n'
        '<link rel="icon" type="image/png" sizes="192x192" href="icons/icon-192.png">\n<link rel="apple-touch-icon" href="icons/icon-180.png">\n'
        '<meta name="mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-capable" content="yes">\n<meta name="apple-mobile-web-app-title" content="Math Oasis">\n'
        "<script>if('serviceWorker' in navigator)addEventListener('load',function(){navigator.serviceWorker.register('sw.js').catch(function(){});"
        "navigator.serviceWorker.ready.then(function(r){if(r.active)r.active.postMessage('math-oasis-voice');});});"
        "try{navigator.storage&&navigator.storage.persist&&navigator.storage.persist();}catch(e){}</script>\n")
write(os.path.join(site, 'index.html'), once(html, '</head>', head + '</head>'))
sw = read(os.path.join(P, 'web', 'sw.js'))
sw = once(sw, "'waha-math-@@BUILD@@'", "'math-oasis-@@BUILD@@'"); sw = once(sw, "k.startsWith('waha-math-')", "k.startsWith('math-oasis-')"); sw = once(sw, "e.data === 'waha-voice'", "e.data === 'math-oasis-voice'")
write(os.path.join(site, 'sw.js'), once(sw, '@@BUILD@@', V + '-' + H))
m = json.load(open(os.path.join(P, 'web', 'manifest.webmanifest'), encoding='utf-8'))
m.update(name='Math Oasis', short_name='Math Oasis', description='Math through geometry for children: interactive spoken lessons that work offline.', lang='en', dir='ltr')
write(os.path.join(site, 'manifest.webmanifest'), json.dumps(m, ensure_ascii=False, indent=2) + '\n')
os.makedirs(os.path.join(site, 'icons'))
for n in ('icon-512.png', 'icon-192.png', 'icon-180.png'): shutil.copy2(os.path.join(P, 'icon', n), os.path.join(site, 'icons', n))
write(os.path.join(site, 'voice', 'index.js'), 'window.WAHA_VOICE = {"v":1,"files":{}};\n')
open(os.path.join(site, '.nojekyll'), 'w').close()
print('Math Oasis (ويب) · النسخة', V, '· الصفحة', H, '·', site)
