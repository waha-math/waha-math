# فحوص النسخة الإنجليزية «Math Oasis» (البنية التقنية: build/en، src/en، i18n/):
#   (أ) التطابق العربي: البناءان العربيان كما في git بايتاً بايتاً (test/ar_identity.sh)
#   (ب) علامة المصطلح بأشكالها الثلاثة ([[id]] و[[id|surface]] و[[id|surface|pl]]) وTERM_REPEAT (every وfirst) في التوسيع عند البناء،
#       ثم في الصفحة: المصطلح في الفقاعة span.term بعربيٍّ dir="rtl" بخطّ القراءة وصينيٍّ بخطّه، وفي الرسم سطرٌ أو سطران بلا قصّ
#   (ج) الصوت بمحاكاة speechSynthesis تلتقط المقاطع: اللغة والصوت والنص والترتيب (en ثم ar ثم zh-CN ثم en…)، والتلوين يتبع المقطع الجاري،
#       وغياب صوتٍ للغةٍ يُتخطّى مقطعها صامتاً ويبقى العرض، و«تخطَّ» يقطع ما بقي من المقاطع
#   (د) بعد تشغيل الدرس النموذجي m1.u1.d1 كاملاً (السائق الآلي بمسارين): لا عربيٌّ ولا صينيٌّ في نصوص الصفحة الظاهرة إلا داخل المصطلحات
#   (هـ) لا مفتاح hp_ في dist الإنجليزي (الإنتاج والفحص)، ولا في التخزين بعد الدرس (كل المفاتيح mo_)
#   (و) لوحة الكبار والصوت: حزمة الصوت العربية مخفيّة (زرّاها وشرحها)، وسطر الصوت يسمّي أصوات الجهاز الثلاثة،
#       وبلا صوتٍ إنجليزي تنبيهٌ (#noTts) يقول إن الجمل تُقرأ مكتوبةً والمصطلح يُنطق بالعربية والصينية؛ ومع الصوت الإنجليزي لا تنبيه
#   (ز) الرموز والاتجاه: حروف البرهان اللاتينية (pfLetters، وأداة التنكير «A» لا تُمسّ)، والمعادلة y = −2x + 3 من اليسار، والمحوران x وy،
#       ونصوص الرسم مرتّبةٌ بحرفها الأول (unicode-bidi: plaintext)، والرسوم من اليسار: رؤوس الشكل من الأعلى على اليسار مع عقارب الساعة،
#       وإطار العشرة، وبطاقات الأرقام، وصفّ النمط
#   (ح) المنصّات (platforms/make_platforms_en.py): أندرويد بمعرّف com.waha.math.en واسم Math Oasis وسلطة ملفاتٍ مستقلة، وويندوز بمعرّفه واسمه،
#       وجسر أندرويد الإنجليزي (بجسرٍ أصليٍّ مُحاكى): كل مقطعٍ بلغته (en-US ثم ar ثم zh-CN)، وبلا إنجليزي (الحال 3) يُنطق المصطلح وحده
#   ولقطات: الخريطة، ووسط الدرس (المصطلح في الرسم)، وآخره، ولوحة الكبار ← test/out/en/
# الاستعمال: python3 test/en_run.py   (SKIP_BUILD=1 لا يبني؛ EN_ONLY=a,b,c,d,e,f,g,h لبعضها). يخرج بـ 1 مع أي إخفاق، وآخر سطر FAILS: N
import json as _json
GL = _json.load(open(__import__('os').path.join(__import__('os').path.dirname(__file__), '..', 'i18n', 'glossary.json'), encoding='utf-8'))['terms']
import asyncio, json, os, re, subprocess, sys
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..'))
DEV = os.path.join(ROOT, 'dist', 'math_oasis.dev.html'); PROD = os.path.join(ROOT, 'dist', 'math_oasis.html')
OUT = os.path.join(HERE, 'out', 'en'); os.makedirs(OUT, exist_ok=True)
ONLY = {x for x in os.environ.get('EN_ONLY', '').split(',') if x}
FAILS = []
def check(name, ok, detail=''):
    print(('ok   ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:400]) if detail else ''))
    if not ok: FAILS.append(name)
def run(cmd, **kw): return subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True, **kw)
want = lambda k: not ONLY or k in ONLY

# (أ) التطابق العربي
if want('a'):
    r = run(['sh', 'test/ar_identity.sh'], timeout=900)
    check('(أ) التطابق العربي: dist العربي كما في git', r.returncode == 0, (r.stdout + r.stderr).strip().splitlines()[-1] if (r.stdout + r.stderr).strip() else '')
# البناء الإنجليزي (المسودّة: ما لم يُترجم من غير الدرس النموذجي يبقى عربياً)
if os.environ.get('SKIP_BUILD') != '1':
    for args in (['--draft', '--dev'], ['--draft']):
        r = run(['node', 'build/build.mjs', '--lang', 'en', *args], timeout=900)
        check('البناء الإنجليزي ' + ' '.join(args), r.returncode == 0, (r.stderr or r.stdout).strip().splitlines()[-1:] if r.returncode else '')
    # والبناء الكامل (بلا --draft) ينجح بالكتالوج الحقيقي، وقد اكتملت الترجمة
    for args in (['--dev'], []):
        r = run(['node', 'build/build.mjs', '--lang', 'en', *args], timeout=900)
        check('البناء الإنجليزي الكامل ' + ' '.join(args), r.returncode == 0, (r.stderr or r.stdout).strip().splitlines()[-1:] if r.returncode else '')
    # وبلا --draft يتوقّف البناء عند نصٍّ بلا ترجمة: بكتالوجٍ مؤقت (EN_CATALOG، نسخةٌ من i18n/en) ينقصه مفتاحٌ من الدرس النموذجي، لا بالكتالوج الحقيقي.
    # والبناء يُكتب في مجلّدٍ مؤقت (EN_DIST) فلا يمسّ dist إن نجح خطأً
    import shutil, tempfile
    with tempfile.TemporaryDirectory() as tmp:
        cat = os.path.join(tmp, 'en'); shutil.copytree(os.path.join(ROOT, 'i18n', 'en'), cat)
        pf = os.path.join(cat, 'content', 'm1.u1.json'); part = json.load(open(pf, encoding='utf-8'))
        gone = next(k for k, v in part.items() if isinstance(v, str) and v and 'دَائِرَة' in k); del part[gone]
        json.dump(part, open(pf, 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
        env = dict(os.environ, EN_CATALOG=cat, EN_DIST=os.path.join(tmp, 'dist'))
        r = run(['node', 'build/build.mjs', '--lang', 'en', '--dev'], timeout=900, env=env)
        check('البناء بلا --draft يتوقّف عند نصٍّ بلا ترجمة (كتالوجٌ مؤقت ينقصه مفتاح)', r.returncode != 0 and 'بلا ترجمة: 1' in (r.stderr + r.stdout), (r.stderr + r.stdout).strip().splitlines()[-1:])
        r = run(['node', 'build/build.mjs', '--lang', 'en', '--draft', '--dev'], timeout=900, env=env)
        check('والمسودّة بالكتالوج نفسه تنجح وتعدّ ما بقي (1)', r.returncode == 0 and 'بلا ترجمة: 1' in r.stdout, (r.stderr or r.stdout).strip().splitlines()[-1:])

# (ب1) التوسيع عند البناء
if want('b'):
    js = r"""
import { expandTerms, TERM_RX } from './build/en/catalog.mjs';
const G = { file: 't', terms: { triangle: { en: 'triangle', en_pl: 'triangles', ar: 'مُثَلَّث', ar_pl: 'مُثَلَّثَات', zh: '三角形', py: 'sānjiǎoxíng' } } };
const F = '⁨', R = '⁧', P = '⁩', g = (s, a) => `${F}${s} (${R}${a}${P} · 三角形 sānjiǎoxíng)${P}`;
const out = {
  one: expandTerms('A [[triangle]].', G) === `A ${g('triangle', 'مُثَلَّث')}.`,
  surf: expandTerms('Two [[triangle|triangles]].', G) === `Two ${g('triangles', 'مُثَلَّث')}.`,
  pl: expandTerms('Two [[triangle|triangles|pl]].', G) === `Two ${g('triangles', 'مُثَلَّثَات')}.`,
  every: expandTerms('[[triangle]] and [[triangle|triangles|pl]]', G, 'every') === `${g('triangle', 'مُثَلَّث')} and ${g('triangles', 'مُثَلَّثَات')}`,
  first: expandTerms('[[triangle]] and [[triangle|triangles|pl]]', G, 'first') === `${g('triangle', 'مُثَلَّث')} and triangles`,
  unknown: (() => { const b = []; expandTerms('[[nope]]', G, 'every', b); return b.length === 1; })() };
console.log(JSON.stringify(out));"""
    r = run(['node', '--input-type=module', '-e', js]); res = json.loads(r.stdout or '{}') if r.returncode == 0 else {}
    for k in ('one', 'surf', 'pl', 'every', 'first', 'unknown'): check('(ب) التوسيع: ' + k, res.get(k) is True, r.stderr[-300:])
    dev = open(DEV, encoding='utf-8').read() if os.path.exists(DEV) else ''
    check('(ب) TERM_REPEAT في البناء الإنجليزي', "const TERM_REPEAT = \"every\";" in dev or "const TERM_REPEAT = 'every';" in dev)

# (هـ1) لا hp_ في dist الإنجليزي
if want('e'):
    for f in (DEV, PROD):
        t = open(f, encoding='utf-8').read() if os.path.exists(f) else 'hp_'
        check('(هـ) لا hp_ في ' + os.path.basename(f), 'hp_' not in t, len(re.findall(r'hp_', t)))
    arv = open(os.path.join(ROOT, 'dist', 'واحة_الرياضيات.dev.html'), encoding='utf-8').read()
    check('(هـ) والعربي ما زال بـ hp_ (ضابط)', "'hp_kids'" in arv)

# محاكاة الصوت: أصواتٌ لكل لغة، وكل نطقٍ يُسجَّل (اللغة والصوت والنص) ثم يبدأ وينتهي بعد مدّةٍ قصيرة؛ والكلمة الملوّنة عند بدء كل مقطع
MOCK = r"""
(() => {
  const V = (name, lang) => ({ name, lang, voiceURI: name, default: false, localService: true });
  const ALL = { en: V('Test English', 'en-US'), ar: V('Test Arabic', 'ar-SA'), zh: V('Test Chinese', 'zh-CN') };
  const want = (window.name.match(/voices=([a-z,]*)/) || [, 'en,ar,zh'])[1].split(',').filter(Boolean);
  const voices = want.map(k => ALL[k]);
  const log = window.__speech = [];
  let queue = [], cur = null, timer = null;
  const next = () => { if (cur || !queue.length) return; cur = queue.shift(); const u = cur;
    setTimeout(() => { if (cur !== u) return; u.onstart && u.onstart({}); setTimeout(() => { const on = [...document.querySelectorAll('#say .w.on')].map(w => w.closest('.t-ar') ? 'ar' : w.closest('.t-zh') ? 'zh' : 'en'); log.push({ lang: u.lang, voice: u.voice && u.voice.name, text: u.text, hl: on[0] || '', rate: u.rate }); }, 40);
      timer = setTimeout(() => { if (cur !== u) return; cur = null; u.onend && u.onend({}); next(); }, 260); }, 10); };
  window.SpeechSynthesisUtterance = function (t) { this.text = t; this.lang = ''; this.voice = null; this.rate = 1; this.pitch = 1; };
  const S = { getVoices: () => voices, speak(u) { queue.push(u); next(); }, cancel() { const q = [cur, ...queue].filter(Boolean); queue = []; cur = null; clearTimeout(timer); q.forEach(u => u.onerror && u.onerror({ error: 'interrupted' })); },
    get speaking() { return !!cur; }, get pending() { return queue.length > 0; }, addEventListener() {}, removeEventListener() {}, pause() {}, resume() {} };
  Object.defineProperty(window, 'speechSynthesis', { value: S, configurable: true });
})();
"""
async def new_page(p, voices='en,ar,zh', fast=False):
    b = await p.chromium.launch(); ctx = await b.new_context(**p.devices['Pixel 5']); pg = await ctx.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.add_init_script("window.name = 'voices=%s';" % voices); await pg.add_init_script(MOCK)
    await pg.goto('file://' + DEV + ('#fast&test&seed=7' if fast else '#test&seed=7')); await pg.wait_for_timeout(600)
    await pg.click('#startBtn'); await pg.wait_for_timeout(200); await pg.click('.av[data-av="f3"]'); await pg.click('#pSave'); await pg.wait_for_timeout(400)
    return b, pg, errs
SAY = """async (id) => { hush(); CUR = { id: 'm1.u1.d1' }; $('#home').hidden = true; $('#lesson').hidden = false; window.__speech.length = 0; const [w, i, t] = lineOf(id, LDATA['m1.u1.d1']);
  await say(w, i, t, { free: true }); await new Promise(r => setTimeout(r, 50)); return { log: window.__speech.slice(), bubble: $('#say').textContent, text: G(t) }; }"""

async def speech_and_terms():
    async with async_playwright() as p:
        b, pg, errs = await new_page(p)
        # (ب2) المصطلح في الفقاعة: exp.03 فيه أربعة مصطلحات (circle وedge وcurved وvertices)
        r = await pg.evaluate(SAY, 'exp.03')
        dom = await pg.evaluate("""() => { const T = [...document.querySelectorAll('#say .term')]; return { n: T.length, rtl: T.every(t => t.querySelector('.t-ar') && t.querySelector('.t-ar').getAttribute('dir') === 'rtl'),
          arFont: T.length ? getComputedStyle(T[0].querySelector('.t-ar')).fontFamily : '', zhFont: T.length ? getComputedStyle(T[0].querySelector('.t-zh')).fontFamily : '', py: T.length ? T[0].querySelector('.t-py').textContent : '',
          same: $('#say').textContent === G(lineOf('exp.03', LDATA['m1.u1.d1'])[2]) }; }""")
        check('(ب) المصطلحات في الفقاعة span.term', dom['n'] == 4, dom)
        check('(ب) العربي dir="rtl" بخطّ القراءة', dom['rtl'] and 'Waha Naskh' in dom['arFont'], dom['arFont'])
        check('(ب) الصيني بخطّه، وpinyin مكتوب', 'Waha SC' in dom['zhFont'] and dom['py'] == GL['circle']['py'], (dom['zhFont'], dom['py']))
        check('(ب) نصّ الفقاعة كما هو (textContent)', dom['same'])
        # (ج) الترتيب: en (حتى circle) ← ar ← zh ← en …
        seq = [x['lang'] for x in r['log']]
        check('(ج) المقاطع بترتيبها en ثم ar ثم zh-CN', seq[:4] == ['en-US', 'ar-SA', 'zh-CN', 'en-US'], seq)
        check('(ج) كل مقطع بصوت لغته', all((x['lang'], x['voice']) in (('en-US', 'Test English'), ('ar-SA', 'Test Arabic'), ('zh-CN', 'Test Chinese')) for x in r['log']), r['log'][:6])
        ar = [x['text'] for x in r['log'] if x['lang'] == 'ar-SA']; zh = [x['text'] for x in r['log'] if x['lang'] == 'zh-CN']
        check('(ج) العربي والصيني نصّ المصطلح وحده (بلا pinyin)', ar[:1] == ['دَائِرَة'] and zh[:1] == [GL['circle']['zh']] and not any('yuán' in x['text'] for x in r['log']), (ar, zh))
        check('(ج) لا مقطع إنجليزيٌّ بلا حرف (فاصلةٌ وحدها)', all(re.search(r'[A-Za-z0-9]', x['text']) for x in r['log'] if x['lang'] == 'en-US'), [x['text'] for x in r['log'] if x['lang'] == 'en-US'])
        check('(ج) الإنجليزي بلا علامات العزل ولا بيان', all(not re.search(r'[⁦-⁩؀-ۿ一-鿿]', x['text']) for x in r['log'] if x['lang'] == 'en-US'), [x['text'] for x in r['log'] if x['lang'] == 'en-US'][:3])
        hl = [(x['lang'][:2], x['hl']) for x in r['log']]
        check('(ج) التلوين يتبع المقطع الجاري', all(a == h for a, h in hl if h), hl)
        # «تخطَّ» أثناء العربي: لا يُنطق ما بعده
        await pg.evaluate("""() => { window.__speech.length = 0; const [w, i, t] = lineOf('exp.04', LDATA['m1.u1.d1']); say(w, i, t, { free: true });
          const iv = setInterval(() => { if (window.__speech.some(x => x.lang === 'ar-SA')) { clearInterval(iv); skipNow(); } }, 5); }""")
        await pg.wait_for_timeout(2500); after = await pg.evaluate("() => window.__speech.map(x => x.lang)")
        check('(ج) «تخطَّ» يقطع ما بقي من المقاطع', 'ar-SA' in after and after.index('ar-SA') >= len(after) - 2, after)
        # إيقاف الدرس (غطاء الخروج) أثناء العربي ثم «نبقى»: الجملة تُعاد من أوّلها (en أولاً)
        await pg.evaluate("""() => { hush(); window.__speech.length = 0; const [w, i, t] = lineOf('exp.03', LDATA['m1.u1.d1']); say(w, i, t, { free: true });
          const iv = setInterval(() => { if (window.__speech.some(x => x.lang === 'ar-SA')) { clearInterval(iv); pauseLesson(); window.__mark = window.__speech.length; setTimeout(() => resumeLesson(), 300); } }, 5); }""")
        await pg.wait_for_timeout(9000); L = await pg.evaluate("() => ({ all: window.__speech.map(x => x.lang + ':' + x.text), mark: window.__mark })")
        rest = L['all'][L['mark']:]
        check('(ج) الإيقاف ثم «نبقى»: الجملة تُعاد من أوّلها', rest[:2] == ['en-US:On the circle', 'ar-SA:دَائِرَة'], (L['all'][:L['mark']], rest[:3]))
        # القراءة الأبطأ: كل مقطع بمعدّل 0.72
        await pg.evaluate("() => { SET.slow = true; }"); r3 = await pg.evaluate(SAY, 'why.c'); await pg.evaluate("() => { SET.slow = false; }")
        check('(ج) القراءة الأبطأ في كل المقاطع', r3['log'] and all(abs(x['rate'] - .72) < 1e-6 for x in r3['log']), [(x['lang'], x['rate']) for x in r3['log']])
        # TERM_REPEAT=every: جملةٌ فيها المصطلح مرتين تُبيّنه مرتين (mat.01: edge)
        r2 = await pg.evaluate(SAY, 'mat.01'); n = await pg.evaluate("() => document.querySelectorAll('#say .term[data-term=\"edge\"]').length")
        check('(ب) TERM_REPEAT=every: البيان في كل مرة', n == 2, n)
        await b.close()
        # (ج) بلا صوتٍ صيني: مقاطع zh تُتخطّى صامتة، والعرض باقٍ
        b, pg, errs2 = await new_page(p, voices='en,ar')
        r = await pg.evaluate(SAY, 'exp.03'); seq = [x['lang'] for x in r['log']]
        check('(ج) بلا صوتٍ صيني: لا مقطع zh، والباقي بترتيبه', 'zh-CN' not in seq and seq[:3] == ['en-US', 'ar-SA', 'en-US'], seq)
        check('(ج) بلا صوتٍ صيني: الصيني ما زال معروضاً', GL['circle']['zh'] in r['bubble'])
        await b.close()
        b, pg, errs3 = await new_page(p, voices='en')
        r = await pg.evaluate(SAY, 'exp.03'); seq = [x['lang'] for x in r['log']]
        check('(ج) بالإنجليزي وحده: كل المقاطع en', set(seq) == {'en-US'} and len(seq) >= 2, seq)
        await b.close()
        b, pg, errs4 = await new_page(p, voices='ar,zh')
        r = await pg.evaluate(SAY, 'exp.03'); st = await pg.evaluate("() => voiceState()"); seq = [x['lang'] for x in r['log']]
        check('(ج) بلا صوتٍ إنجليزي: الإنجليزي صامتٌ والمصطلح بعربيّه وصينيّه، وحال الصوت «none» للكبار', seq[:2] == ['ar-SA', 'zh-CN'] and 'en-US' not in seq and st == 'none', (seq, st))
        await b.close()
        check('(ج) لا أخطاء في الصفحة', not (errs + errs2 + errs3 + errs4), (errs + errs2 + errs3 + errs4)[:3])

async def shots_and_panel():
    """لقطات: الخريطة، ووسط الدرس (المصطلح في الرسم)، وآخره، ولوحة الكبار؛ والمصطلح في الرسم لا يُقصّ"""
    async with async_playwright() as p:
        b, pg, errs = await new_page(p, fast=True)
        await pg.screenshot(path=os.path.join(OUT, 'en_1_map.png'))
        await pg.click('.stop[data-lesson="m1.u1.d1"]'); await pg.wait_for_timeout(300)
        last = -1; mid = False; end = False; svgterm = None
        for _ in range(3000):
            st = await pg.evaluate("""() => ({ home: !$('#home').hidden && ![...document.querySelectorAll('.cover')].some(c => !c.hidden), scene: window.__scene || '', n: window.__auto ? window.__auto.n : -1,
              go: !$('#go').disabled && !$('#go').classList.contains('idle'), exit: !$('#exitCover').hidden, term: !!document.querySelector('#stage svg tspan.t-arw') })""")
            if st['home']: break
            if st['term'] and not mid:
                await pg.wait_for_timeout(250); await pg.screenshot(path=os.path.join(OUT, 'en_2_mid.png')); mid = True
                svgterm = await pg.evaluate("""() => { const svg = document.querySelector('#stage svg'), vb = svg.viewBox.baseVal, s = svg.getCTM(); return [...svg.querySelectorAll('text')].filter(t => t.querySelector('.t-arw')).map(t => {
                  const b = t.getBBox(), m = t.getCTM(), k = m.a / s.a, dx = (m.e - s.e) / s.a; return { t: t.textContent.replace(/[\\u2066-\\u2069]/g, ''), lines: t.querySelectorAll('tspan[dy]').length || 1, inside: b.x * k + dx >= vb.x - .5 && (b.x + b.width) * k + dx <= vb.x + vb.width + .5 }; }); }""")
            if st['scene'].endswith(':wrap') and not end: await pg.wait_for_timeout(400); await pg.screenshot(path=os.path.join(OUT, 'en_3_end.png')); end = True
            if st['exit']: await pg.click('#rsGo'); continue
            if st['n'] != last and st['n'] >= 0: last = st['n']; await pg.evaluate("() => { try { window.__auto && window.__auto.ok(); } catch (e) {} }"); await pg.wait_for_timeout(60); continue
            if st['go']: await pg.click('#go'); await pg.wait_for_timeout(40); continue
            await pg.wait_for_timeout(60)
        check('لقطة وسط الدرس فيها مصطلحٌ في الرسم', mid, svgterm)
        check('(ب) المصطلح في الرسم داخل المسرح (لا يُقصّ)', bool(svgterm) and all(x['inside'] for x in svgterm), svgterm)
        check('لقطة آخر الدرس', end)
        done = await pg.evaluate("() => { const k = Object.keys(localStorage).find(k => k.startsWith('mo_prog:')); const P = k ? JSON.parse(localStorage.getItem(k)) : {}; return !!(P['m1.u1.d1'] && P['m1.u1.d1'].done); }")
        check('الدرس النموذجي انتهى وحُفظ تقدّمه (mo_prog)', done)
        keys = await pg.evaluate("() => Object.keys(localStorage)")
        check('(هـ) مفاتيح التخزين كلها mo_ (لا hp_)', keys and all(k.startswith('mo_') for k in keys), keys)
        await pg.screenshot(path=os.path.join(OUT, 'en_4_map_after.png'))
        await pg.click('#adultBtn'); await pg.wait_for_timeout(200); ans = await pg.evaluate("() => window.__gateAns")
        await pg.screenshot(path=os.path.join(OUT, 'en_5_gate.png'))
        await pg.fill('#gateIn', str(ans)); await pg.click('#gateGo'); await pg.wait_for_timeout(500)
        await pg.screenshot(path=os.path.join(OUT, 'en_6_panel.png'), full_page=False)
        await pg.evaluate("() => { const p = $('#panel'); p.scrollTop = p.scrollHeight * .45; }"); await pg.wait_for_timeout(200); await pg.screenshot(path=os.path.join(OUT, 'en_7_panel_mid.png'))
        check('لوحة الكبار انفتحت', await pg.evaluate("() => !$('#panel').hidden"))
        # ما بقي عربياً في اللوحة (للعلم: اللوحة للكبار، ونصوصها في i18n/en/js.json لم تُترجم كلها بعد)
        par = await pg.evaluate(r"""() => { const out = new Set(), w = document.createTreeWalker($('#panel'), NodeFilter.SHOW_TEXT); for (let n = w.nextNode(); n; n = w.nextNode()) if (/[\u0600-\u06FF]/.test(n.data)) out.add(n.data.trim()); return [...out]; }""")
        json.dump(par, open(os.path.join(OUT, 'panel_ar.json'), 'w'), ensure_ascii=False, indent=1); print('     (للعلم) نصوص عربية باقية في لوحة الكبار:', len(par))
        check('لا أخطاء في الصفحة (اللقطات)', not errs, errs[:3])
        await b.close()

async def open_panel(pg):
    await pg.click('#adultBtn'); await pg.wait_for_timeout(200); ans = await pg.evaluate("() => window.__gateAns")
    await pg.fill('#gateIn', str(ans)); await pg.click('#gateGo'); await pg.wait_for_timeout(500)

async def panel_voice():
    """(و) لوحة الكبار: لا حزمة صوت عربية، والتنبيه إن غاب الصوت الإنجليزي"""
    async with async_playwright() as p:
        Q = """() => { const c = document.querySelector('[data-en-voice]'), vis = e => !!e && !e.hidden && !e.closest('[hidden]') && e.offsetParent !== null;
          return { card: !!c, pick: vis($('#vpPick')), del: vis($('#vpDel')), packText: [...(c ? c.querySelectorAll('p.muted') : [])].some(vis), stat: ($('#vpStat') || {}).textContent || '',
            note: vis($('#noTts')) ? $('#noTts').textContent : '' }; }"""
        b, pg, errs = await new_page(p, voices='ar,zh'); await open_panel(pg); r = await pg.evaluate(Q)
        await pg.screenshot(path=os.path.join(OUT, 'en_8_panel_novoice.png'))
        check('(و) بلا صوتٍ إنجليزي: حزمة الصوت مخفيّة (الاستيراد والحذف والشرح)', r['card'] and not r['pick'] and not r['del'] and not r['packText'], r)
        check('(و) بلا صوتٍ إنجليزي: تنبيهٌ في اللوحة، والمصطلح بالعربية والصينية', 'no English voice' in r['note'] and 'Arabic and Chinese' in r['note'], r['note'])
        check('(و) سطر الصوت يسمّي أصوات الجهاز', 'English: none' in r['stat'] and 'Arabic: Test Arabic' in r['stat'], r['stat'])
        await b.close()
        b, pg, errs2 = await new_page(p); await open_panel(pg); r = await pg.evaluate(Q)
        check('(و) مع الصوت الإنجليزي: لا تنبيه، والحزمة مخفيّة', not r['note'] and not r['pick'] and 'English: Test English' in r['stat'], r)
        await b.close()
        check('(و) لا أخطاء في الصفحة', not (errs + errs2), (errs + errs2)[:3])

async def symbols_ltr():
    """(ز) الرموز والاتجاه"""
    async with async_playwright() as p:
        b, pg, errs = await new_page(p, fast=True)
        r = await pg.evaluate("""() => { $('#home').hidden = true; $('#lesson').hidden = false; const out = {};
          out.pf = ['A triangle ABC has AB = AC.', 'In ABCD, AD ∥ BC.', 'A'].map(s => pfLetters(s, 1));
          out.eq = c4EqVis(-2, 3); out.ax = [labelText('coX'), labelText('coY')];
          const s = newStage(270, { oasis: false, ground: 0 }); const t = el('text', { x: 300, y: 40, direction: 'rtl' }, s); t.textContent = 'Given: AB = CD.';
          out.bidi = getComputedStyle(t).unicodeBidi;
          const P = worldPoly({ type: 'rect', size: 100, w: 120, h: 80, x: 180, y: 130 }); out.poly = P.map(p => p.map(Math.round));
          const F = frameAt(s, 180, 80); out.frame = [F.pos(0).x, F.pos(4).x, F.pos(5).x];
          const C = cardRow(s, [1, 2, 3], 200); out.cards = C.map(c => c.x);
          const R = patRowAt(s, ['tri', 'cir', 'sq'], { slots: 1 }); out.pat = [R.X(0), R.X(3)];
          return out; }""")
        exp_pf = ['A triangle SUZ has SU = SZ.', 'In SUZL, SL ∥ UZ.', 'S']
        check('(ز) حروف البرهان اللاتينية (pfLetters)، و«A» أداة التنكير لا تُمسّ', r['pf'] == exp_pf, r['pf'])
        check('(ز) المعادلة من اليسار y = −2x + 3، والمحوران x وy', r['eq'] == 'y = −2x + 3' and r['ax'] == ['x', 'y'], (r['eq'], r['ax']))
        check('(ز) نصوص الرسم مرتّبةٌ بحرفها الأول (plaintext)', r['bidi'] == 'plaintext', r['bidi'])
        P = r['poly']; tl = min(P, key=lambda q: (q[1], q[0]))
        check('(ز) رؤوس الشكل: الأولى أعلى اليسار، والثانية على يمينها (مع عقارب الساعة)', P[0] == tl and P[1][0] > P[0][0] and abs(P[1][1] - P[0][1]) < 2 and P[2][1] > P[1][1], P)
        check('(ز) إطار العشرة يُملأ من اليسار', r['frame'][0] < r['frame'][1] and r['frame'][2] == r['frame'][0], r['frame'])
        check('(ز) بطاقات الأرقام وصفّ النمط من اليسار', r['cards'] == sorted(r['cards']) and r['pat'][0] < r['pat'][1], (r['cards'], r['pat']))
        check('(ز) لا أخطاء في الصفحة', not errs, errs[:3])
        await b.close()

def platforms_en():
    """(ح) ملفات المنصّات الإنجليزية"""
    import tempfile; out = tempfile.mkdtemp(prefix='mo_plat_')
    r = run(['python3', 'platforms/make_platforms_en.py', out], timeout=600)
    check('(ح) make_platforms_en.py', r.returncode == 0, (r.stderr or r.stdout)[-400:])
    if r.returncode: return None
    rd = lambda *a: open(os.path.join(out, *a), encoding='utf-8').read()
    g = rd('android', 'app', 'build.gradle'); man = rd('android', 'app', 'src', 'main', 'AndroidManifest.xml'); st = rd('android', 'app', 'src', 'main', 'res', 'values', 'strings.xml')
    check('(ح) أندرويد: com.waha.math.en واسم Math Oasis وسلطة ملفاتٍ مستقلة', 'applicationId "com.waha.math.en"' in g and '>Math Oasis<' in st and 'com.waha.math.en.files' in man and 'com.waha.math.files"' not in man, '')
    check('(ح) أندرويد: الصفحة الإنجليزية في assets/www', '<html lang="en" dir="ltr">' in rd('android', 'app', 'src', 'main', 'assets', 'www', 'index.html'))
    pk = json.loads(rd('desktop', 'package.json'))
    check('(ح) ويندوز: appId واسمٌ مستقلان', pk['build']['appId'] == 'com.waha.math.en' and pk['productName'] == 'Math Oasis' and pk['name'] == 'math-oasis', (pk['build']['appId'], pk['productName']))
    check('(ح) الويب: صفحة وعامل خدمة math-oasis', "'math-oasis-" in rd('site', 'sw.js') and os.path.exists(os.path.join(out, 'site', 'index.html')))
    ar = [l for l in run(['git', 'status', '--porcelain', '--', 'platforms/android', 'platforms/desktop', 'platforms/web']).stdout.splitlines() if l.strip()]
    check('(ح) ملفات المنصّات العربية لم تتغيّر', not ar, ar[:5])
    return os.path.join(out, 'android-www', 'index.html')

BRIDGE = """(cfg) => { const log = window.__bl = []; let q = [], cur = null;
  const ev = (t, id) => window.__ttsEvent && window.__ttsEvent(t, id);
  const next = () => { if (cur || !q.length) return; cur = q.shift(); const c = cur; setTimeout(() => { ev('start', c.id); setTimeout(() => { cur = null; ev('end', c.id); next(); }, 60); }, 10); };
  window.AndroidBridge = { ttsState: () => cfg.state, ttsLangs: () => cfg.langs,
    speak(id, text) { log.push(['speak', text]); setTimeout(() => ev('error', id), 5); },
    speakLang(id, text, rate, pitch, lang) { log.push([lang, text]); if (!cfg.langs.split(',').some(l => lang.startsWith(l.slice(0, 2)))) { setTimeout(() => ev('error', id), 5); return; } q.push({ id }); next(); },
    cancel() { q = []; cur = null; }, saveFile() {}, printPage() {} }; }"""

async def android_en(page):
    async with async_playwright() as p:
        res = {}
        for name, cfg in (('all', {'state': 1, 'langs': 'en-US,ar,zh-CN'}), ('noen', {'state': 3, 'langs': 'ar,zh-CN'})):
            b = await p.chromium.launch(); ctx = await b.new_context(**p.devices['Pixel 5']); pg = await ctx.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)))
            await pg.add_init_script('(' + BRIDGE + ')(' + json.dumps(cfg) + ')')
            await pg.goto('file://' + page); await pg.wait_for_timeout(700)
            await pg.click('#startBtn'); await pg.wait_for_timeout(200); await pg.click('.av[data-av="f3"]'); await pg.click('#pSave'); await pg.wait_for_timeout(400)
            r = await pg.evaluate("""async () => { hush(); CUR = { id: 'm1.u1.d1' }; $('#home').hidden = true; $('#lesson').hidden = false; window.__bl.length = 0;
              const [w, i, t] = lineOf('exp.03', LDATA['m1.u1.d1']); await say(w, i, t, { free: true }); return { log: window.__bl.slice(), st: voiceState() }; }""")
            res[name] = (r, errs); await b.close()
        L = [x[0][:2] for x in res['all'][0]['log']]
        check('(ح) جسر أندرويد الإنجليزي: كل مقطعٍ بلغته (en-US ثم ar ثم zh-CN)', L[:4] == ['en', 'ar', 'zh', 'en'] and 'sp' not in L, L)
        L2 = [x[0][:2] for x in res['noen'][0]['log']]
        check('(ح) جسر أندرويد بلا إنجليزي (الحال 3): المصطلح يُنطق بالعربية والصينية، والإنجليزي صامت، وحال الصوت «none»',
              L2[:2] == ['ar', 'zh'] and 'en' not in L2 and res['noen'][0]['st'] == 'none', (L2, res['noen'][0]['st']))
        check('(ح) لا أخطاء في صفحة أندرويد', not (res['all'][1] + res['noen'][1]), (res['all'][1] + res['noen'][1])[:3])

if want('b') or want('c'): asyncio.run(speech_and_terms())
if want('f'): asyncio.run(panel_voice())
if want('g'): asyncio.run(symbols_ltr())
if want('h'):
    _pg = platforms_en()
    if _pg: asyncio.run(android_en(_pg))
if want('d') or want('e'): asyncio.run(shots_and_panel())

# (د) الدرس النموذجي بالسائق الآلي بمسارين، وما يُرى بالعربية أو الصينية خارج المصطلحات
if want('d'):
    for mode, path, g in (('ok', 'screen', 'f'), ('mixed', 'mat', 'm')):
        tr = os.path.join(OUT, f'trace_{mode}_{path}.json'); log = os.path.join(OUT, f'auto_{mode}_{path}.txt')
        env = dict({k: v for k, v in os.environ.items() if k not in ('ONLY', 'EN_ONLY')}, FILE=DEV, SHOTS='0', OUT=os.path.join(OUT, 'auto'), INIT_JS=os.path.join(HERE, 'en_trace.js'), TRACE_OUT=tr)
        r = subprocess.run(['python3', 'test/auto_run.py', mode, path, g, '1'], cwd=ROOT, env=env, capture_output=True, text=True, timeout=1800); open(log, 'w').write(r.stdout + r.stderr)
        T = json.load(open(tr)) if os.path.exists(tr) else {'seen': {'(لا تتبّع)': {}}, 'terms': 0}
        done = re.search(r'^m1\.u1\.d1 done', r.stdout, re.M) is not None
        check(f'(د) {mode} {path}: الدرس انتهى بالسائق', done, r.stdout[-300:] if not done else '')
        check(f'(د) {mode} {path}: لا عربي ولا صيني خارج المصطلحات', not T['seen'], list(T['seen'])[:8])
        check(f'(د) {mode} {path}: المصطلحات ظهرت', T.get('terms', 0) > 0, T.get('terms'))
        for k in ('errors', 'LOG.errors', 'small targets', 'clipped texts'):
            v = re.findall(r'^' + re.escape(k) + r': (\d+)', r.stdout, re.M); check(f'(د) {mode} {path}: {k} = 0', v and v[0] == '0', v)

print('لقطات:', OUT)
print('FAILS:', len(FAILS)); [print(' ', f) for f in FAILS]
sys.exit(1 if FAILS else 0)
