# يجهّز ملفات النسخ الثلاث للنسخة الإنجليزية «Math Oasis» من ناتج البناء الإنجليزي (dist/math_oasis.html، نسخة الأطفال)، تطبيقاً مستقلاً عن العربية،
# ولا يمسّ ما يبنيه platforms/make_platforms.py للعربية ولا ملفاً من ملفات platforms/android وplatforms/desktop (يُنسخان إلى مجلد الإخراج ويُعدَّل النسخ):
#   out-en/site/             الويب (من make_web_en.py): يُنشر في المسار /en/ (لم يُنشر بعد؛ وانظر «قبل النشر» أدناه)
#   out-en/android-www/      صفحة أندرويد: الصفحة وفي أول <head> جسر أندرويد بثلاث لغات (shim.js بعد تحويله: أصواتٌ en وar وzh-CN، وكل جملةٍ بلغتها)
#   out-en/android/          مشروع أندرويد كاملاً (نسخة platforms/android) بمعرّف com.waha.math.en واسم «Math Oasis» والأيقونة نفسها،
#                            وصفحته في assets/www، وجسره الأصلي (NativeBridge) ينطق كل جملة بلغتها ويقول أيّ اللغات في الجهاز
#   out-en/desktop/          مشروع ويندوز (نسخة platforms/desktop) باسم «Math Oasis» ومعرّف com.waha.math.en، وصفحته في app/
# الاستعمال من جذر المستودع، بعد node build/build.mjs --lang en:  python3 platforms/make_platforms_en.py [مجلد الإخراج=out-en]
# ثم: أندرويد  cd out-en/android && gradle assembleDebug    ويندوز  cd out-en/desktop && npm install && npx electron-builder --win --x64 --publish never
#
# قبل النشر في /en/ (قرارٌ لاحق): عامل الخدمة العربي في جذر الموقع (platforms/web/sw.js) يعترض كل تنقّلٍ داخل نطاقه، و/en/ داخله:
#   أول فتحٍ لـ /en/ قبل أن يُثبَّت عامل الإنجليزية يحفظ الصفحة الإنجليزية مكان index.html العربية (فيها «const CONTENT = » علامة التطبيق)،
#   وقد يعرض العربية في /en/ إن أبطأت الشبكة. فيلزم قبل النشر أن يتخطّى العاملُ العربي ما تحت /en/ (تغييرٌ في نسخة الويب العربية، لم يُجرَ هنا).
import json, os, re, shutil, subprocess, sys

try:
    sys.stdout.reconfigure(encoding='utf-8')
except Exception:
    pass

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = os.path.join(ROOT, 'platforms')
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, 'out-en'))
SRC = os.path.join(ROOT, 'dist', 'math_oasis.html')
APP_ID, NAME, EXE = 'com.waha.math.en', 'Math Oasis', 'MathOasis'


def read(p):
    return open(p, encoding='utf-8', newline='').read()


def write(p, s):
    os.makedirs(os.path.dirname(p), exist_ok=True)
    open(p, 'w', encoding='utf-8', newline='').write(s)


def once(s, a, b, n=1):
    assert s.count(a) == n, ('عدد المرات لا يطابق (هل تغيّر المصدر العربي؟)', a[:80], s.count(a))
    return s.replace(a, b)


def edit(path, *pairs):
    s = read(path)
    for a, b in pairs:
        s = once(s, a, b)
    write(path, s)


html = read(SRC)
assert '<head>\n' in html and html.count('</head>') == 1, 'نهايات أسطر غير LF؟'
assert 'TESTHOOK' not in html and 'hp_' not in html and '<html lang="en" dir="ltr">' in html, 'المصدر نسخة الأطفال الإنجليزية'

# ---------- الويب ----------
subprocess.run([sys.executable, os.path.join(P, 'make_web_en.py'), OUT], check=True)

# ---------- أندرويد: الجسر في الصفحة (shim.js بثلاث لغات) ----------
shim = read(os.path.join(P, 'android', 'shim.js'))
shim = once(shim, "  var voices = [{ name: 'Android', lang: 'ar-SA', default: true, localService: true, voiceURI: 'android-tts' }];",
            "  /* Math Oasis: أصوات الجهاز بلغاتها (B.ttsLangs: «en-US,ar,zh-CN» ما وُجد منها)، وتتغيّر حين يجهز المحرك (__ttsReady) */\n"
            "  var vcl = [];\n"
            "  function voicesNow() { var L = ''; try { L = String(B.ttsLangs ? B.ttsLangs() : ''); } catch (e) {}\n"
            "    return L.split(',').filter(Boolean).map(function (l, i) { return { name: 'Android ' + l, lang: l, default: i === 0, localService: true, voiceURI: 'android-tts-' + l }; }); }\n"
            "  window.__ttsReady = function () { var ev = { type: 'voiceschanged' }; fire(synth, 'onvoiceschanged', ev); vcl.slice().forEach(function (f) { try { f(ev); } catch (e) {} }); };")
shim = once(shim, "try { B.speak(id, String(u.text || ''), +u.rate || 1, +u.pitch || 1); } catch (e) { delete live[id]; }",
            "try { B.speakLang(id, String(u.text || ''), +u.rate || 1, +u.pitch || 1, String(u.lang || (u.voice && u.voice.lang) || 'en-US')); } catch (e) { delete live[id]; }")
shim = once(shim, "    getVoices: function () { return voices; },\n    addEventListener: function () {}, removeEventListener: function () {}",
            "    getVoices: function () { return voicesNow(); },\n"
            "    addEventListener: function (t, f) { if (t === 'voiceschanged' && typeof f === 'function') vcl.push(f); },\n"
            "    removeEventListener: function (t, f) { vcl = vcl.filter(function (g) { return g !== f; }); }")
assert '</script' not in shim
www = os.path.join(OUT, 'android-www')
shutil.rmtree(www, ignore_errors=True)
write(os.path.join(www, 'index.html'), once(html, '<head>\n', '<head>\n<script>\n' + shim + '</script>\n'))
write(os.path.join(www, 'voice', 'index.js'), 'window.WAHA_VOICE = {"v":1,"files":{}};\n')   # لا أصوات بشرية: فهرسٌ فارغ

# ---------- أندرويد: المشروع ----------
AND = os.path.join(OUT, 'android')
shutil.rmtree(AND, ignore_errors=True)
shutil.copytree(os.path.join(P, 'android'), AND, ignore=shutil.ignore_patterns('build', '.gradle', 'www', 'local.properties'))
edit(os.path.join(AND, 'app', 'build.gradle'), ('applicationId "com.waha.math"', 'applicationId "%s"' % APP_ID),
     # مفتاح النشر للإنجليزية لم يُقرَّر بعد (MO_KEYSTORE…): بلا أسراره تُبنى نسخة الفحص وحدها بالمفتاح التجريبي
     ('def ks = System.getenv("WAHA_KEYSTORE")', 'def ks = System.getenv("MO_KEYSTORE")'),
     ('storePassword System.getenv("WAHA_KEYSTORE_PASSWORD")?.trim()', 'storePassword System.getenv("MO_KEYSTORE_PASSWORD")?.trim()'),
     ('keyAlias System.getenv("WAHA_KEY_ALIAS")?.trim()', 'keyAlias System.getenv("MO_KEY_ALIAS")?.trim()'),
     ('keyPassword System.getenv("WAHA_KEY_PASSWORD")?.trim()', 'keyPassword System.getenv("MO_KEY_PASSWORD")?.trim()'))
edit(os.path.join(AND, 'settings.gradle'), ('rootProject.name = "WahaMath"', 'rootProject.name = "%s"' % EXE))
RES = os.path.join(AND, 'app', 'src', 'main')
edit(os.path.join(RES, 'res', 'values', 'strings.xml'), ('<string name="app_name">واحة الرياضيات</string>', '<string name="app_name">%s</string>' % NAME))
# مزوّد الملفات: سلطته فريدة على الجهاز، فلا يُثبَّت تطبيقان بسلطةٍ واحدة
edit(os.path.join(RES, 'AndroidManifest.xml'), ('android:authorities="com.waha.math.files"', 'android:authorities="%s.files"' % APP_ID))
JAVA = os.path.join(RES, 'java', 'com', 'waha', 'math')
edit(os.path.join(JAVA, 'FilesProvider.java'), ('public static final String AUTH = "com.waha.math.files";', 'public static final String AUTH = "%s.files";' % APP_ID))
edit(os.path.join(JAVA, 'MainActivity.java'), ('Intent.createChooser(pick, "اختر صورة أو التقطها")', 'Intent.createChooser(pick, "Choose or take a picture")'))
edit(os.path.join(JAVA, 'NativeBridge.java'),
     # الحال: 1 صوت إنجليزي، و3 محركٌ بلا إنجليزي (العربي والصيني للمصطلح قد يوجدان)، و2 لا محرك نطق
     ('int r = tts.setLanguage(new Locale("ar"));\n                state = (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) ? 2 : 1;',
      'int r = tts.setLanguage(Locale.US);\n                state = (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) ? 3 : 1;'),
     ('for (Object[] a : w) doSpeak((String) a[0], (String) a[1], (Double) a[2], (Double) a[3]);',
      'for (Object[] a : w) doSpeakLang((String) a[0], (String) a[1], (Double) a[2], (Double) a[3], a.length > 4 ? (String) a[4] : "en-US");\n'
      '            if (!dead) web.post(() -> { if (!dead) web.evaluateJavascript("window.__ttsReady&&window.__ttsReady()", null); });'),
     ('    @JavascriptInterface\n    public int ttsState() { return state; }',
      '    @JavascriptInterface\n    public int ttsState() { return state; }\n\n'
      '    /** Math Oasis: لغات الجهاز التي يُنطق بها (en-US للجمل، وar وzh-CN للمصطلح)، مفصولةً بفاصلة */\n'
      '    @JavascriptInterface\n'
      '    public String ttsLangs() {\n'
      '        if (tts == null || state == 0 || state == 2) return "";\n'
      '        StringBuilder b = new StringBuilder();\n'
      '        for (String l : new String[]{"en-US", "ar", "zh-CN"}) {\n'
      '            int r = tts.isLanguageAvailable(Locale.forLanguageTag(l));\n'
      '            if (r >= TextToSpeech.LANG_AVAILABLE) { if (b.length() > 0) b.append(","); b.append(l); }\n'
      '        }\n'
      '        return b.toString();\n'
      '    }\n\n'
      '    /** كل جملةٍ بلغتها: الإنجليزي ثم المصطلح بالعربية ثم بالصينية (src/en/11_en_speech.js) */\n'
      '    @JavascriptInterface\n'
      '    public void speakLang(String id, String text, double rate, double pitch, String lang) {\n'
      '        act.runOnUiThread(() -> {\n'
      '            if (state == 0) { waiting.add(new Object[]{id, text, rate, pitch, lang}); return; }\n'
      '            doSpeakLang(id, text, rate, pitch, lang);\n'
      '        });\n'
      '    }\n\n'
      '    private void doSpeakLang(String id, String text, double rate, double pitch, String lang) {\n'
      '        if (tts == null || state == 2) { event("error", id); return; }\n'
      '        int r = tts.setLanguage(Locale.forLanguageTag(lang == null || lang.isEmpty() ? "en-US" : lang));\n'
      '        if (r == TextToSpeech.LANG_MISSING_DATA || r == TextToSpeech.LANG_NOT_SUPPORTED) { event("error", id); return; }\n'
      '        tts.setSpeechRate((float) Math.max(0.3, Math.min(2.0, rate)));\n'
      '        tts.setPitch((float) Math.max(0.5, Math.min(2.0, pitch)));\n'
      '        tts.speak(text, TextToSpeech.QUEUE_ADD, null, id);\n'
      '    }'),
     ('toast("تعذّر تجهيز الملف");', 'toast("Could not prepare the file");'),
     ('toast("حُفظ الملف");', 'toast("File saved");'),
     ('toast("تعذّر حفظ الملف");', 'toast("Could not save the file");'),
     ('pm.print("واحة الرياضيات", web.createPrintDocumentAdapter("waha-math")', 'pm.print("%s", web.createPrintDocumentAdapter("math-oasis")' % NAME))
shutil.copytree(www, os.path.join(RES, 'assets', 'www'))

# ---------- ويندوز ----------
DESK = os.path.join(OUT, 'desktop')
shutil.rmtree(DESK, ignore_errors=True)
shutil.copytree(os.path.join(P, 'desktop'), DESK, ignore=shutil.ignore_patterns('node_modules', 'dist', 'app'))
pkg = json.loads(read(os.path.join(DESK, 'package.json')))
V = re.search(r'versionName "([^"]+)"', read(os.path.join(P, 'android', 'app', 'build.gradle'))).group(1)
pkg.update(name='math-oasis', productName=NAME, version=V, description='Math Oasis: math through geometry for children, works offline', author=NAME)
b = pkg['build']; b.update(appId=APP_ID, productName=NAME, executableName=EXE, copyright=NAME)
b['nsis'].update(shortcutName=NAME, artifactName='math-oasis-setup-${version}.exe'); b['portable'].update(artifactName='math-oasis-portable-${version}.exe')
write(os.path.join(DESK, 'package.json'), json.dumps(pkg, ensure_ascii=False, indent=2) + '\n')
edit(os.path.join(DESK, 'main.js'), ("app.setAppUserModelId('com.waha.math');", "app.setAppUserModelId('%s');" % APP_ID), ("title: 'واحة الرياضيات',", "title: '%s'," % NAME))
write(os.path.join(DESK, 'app', 'index.html'), html)
shutil.copy2(os.path.join(P, 'icon', 'icon-512.png'), os.path.join(DESK, 'app', 'icon.png'))
shutil.copy2(os.path.join(P, 'icon', 'icon.ico'), os.path.join(DESK, 'icon.ico'))
write(os.path.join(DESK, 'app', 'voice', 'index.js'), 'window.WAHA_VOICE = {"v":1,"files":{}};\n')

print('Math Oasis · النسخة', V, '·', APP_ID, '·', OUT)
