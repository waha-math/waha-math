# الجمل المركّبة في النسخة الإنجليزية (سؤال + عدد + تتمّة، يُلحق كلٌّ بما قبله؛ قائمتها في آخر i18n/js_audit.md):
#   (1) يشغّل السائق الآلي (test/auto_run.py، نمط deepall فيبلغ «معاً» والكشف حيث تُركَّب الجمل) على عيّنةٍ من دروس الألعاب في المراحل الأربع،
#       ويلتقط test/en_compound.js كل جملةٍ مركّبة: مقاطعها والفاصل بينها ونصّ الفقاعة بعد آخرها
#   (2) الترقيم: لا فاصلة عربية «،» ولا علامة استفهام عربية في الفقاعة خارج بيان المصطلح، والفاصل «، » في الشيفرة صار «, »،
#       ولا ترقيمٌ مكرّر عند الوصل (« ,» «,,» «:.» «..»)، ولا كلمتان ملتصقتان عند الوصل
#   (3) الصوت بمحاكاة speechSynthesis (كما في test/en_run.py): تُعاد كل جملةٍ مركّبة مقطعاً مقطعاً، فيُنطق كل مقطعٍ بلغته وبترتيب الفقاعة
#       (الإنجليزي بالإنجليزية، والمصطلح بعربيّه ثم صينيّه)، ونصّ الإنجليزي المنطوق هو نصّ الفقاعة نفسه بترتيبه
#   والجمل كلها في test/out/en_compound/chains.txt للقراءة (هل الترتيب إنجليزيٌّ صحيح؟)
# الاستعمال: python3 test/en_compound.py   (FILE= الملف الإنجليزي، وافتراضياً dist/math_oasis.dev.html؛ SKIP_RUN=1 يقرأ نتيجة تشغيلٍ سابق)
import asyncio, json, os, re, subprocess, sys
from playwright.async_api import async_playwright
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..'))
FILE = os.environ.get('FILE', os.path.join(ROOT, 'dist', 'math_oasis.dev.html'))
OUT = os.path.join(HERE, 'out', 'en_compound'); os.makedirs(OUT, exist_ok=True)
# عيّنة: دروسٌ فيها ألعابٌ تركّب جملها (العدّ والإنتاج، والعشرة وما بعدها، والمسطرة والأطوال، والمحيط والمساحة، والكسور، والعشري،
# ومجموع الزوايا، والارتفاع، وعلاقات الزوايا (الفاصل «، »)، والدائرة، والمثلثات)
SAMPLE = os.environ.get('ONLY', 'm1.u1.d6,m1.u2.d2,m1.u4.d5,m1.u4.d6,m2.u0.d1,m2.u0.d2,m2.u2.d1,m2.u6.d1,m2.u6.d2,m2.u7.d1,m2.u7.d3,m2.u8.d1,m2.u9.d1,'
                      'm3.u0.d1,m3.u0.d3,m3.u1.d3,m3.u3.d1,m3.u3.d2,m4.u1.d1,m4.u2.d1,m4.u2.d2,m4.u6.d1,m4.u6.d2,m4.u8.d1,m4.u8.d3')
FAILS = []
def check(name, ok, detail=''):
    print(('ok   ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:600]) if detail else ''))
    if not ok: FAILS.append(name)
TRACE = os.path.join(OUT, 'chains.json')
if os.environ.get('SKIP_RUN') != '1':
    env = dict(os.environ, FILE=FILE, OUT=os.path.join(OUT, 'auto'), SHOTS='0', ONLY=SAMPLE, INIT_JS=os.path.join(HERE, 'en_compound.js'), TRACE_OUT=TRACE)
    r = subprocess.run([sys.executable, os.path.join(HERE, 'auto_run.py'), 'deepall', 'screen', 'f'], cwd=ROOT, env=env, capture_output=True, text=True, timeout=5400)
    open(os.path.join(OUT, 'auto.txt'), 'w').write(r.stdout + r.stderr)
    nd = re.findall(r'^lessons not done: (\d+)', r.stdout, re.M); er = re.findall(r'^errors: (\d+)', r.stdout, re.M)
    check('العيّنة انتهت بلا خطأ في الصفحة', nd == ['0'] and er == ['0'], (nd, er, r.stdout[-400:]))
T = json.load(open(TRACE, encoding='utf-8')) if os.path.exists(TRACE) else {}
chains = list((T or {}).get('chains', {}).values())
check('جملٌ مركّبة التُقطت', len(chains) >= 40, len(chains))
GLOSS = re.compile(r'⁨[^⁨⁩]*? \(⁧[^⁩]*⁩ · \S+ [^)⁩]*\)⁩')
plain = lambda s: re.sub(r'[⁦-⁩]', '', s)
bad_ar, bad_join, bad_sep, glued, nobreak, nocomma, nocap = [], [], [], [], [], [], []
NUMW = r'(?:zero|one|two|three|four|five|six|seven|eight|nine|ten|eleven|twelve|\w+teen|twenty|thirty|forty|fifty|sixty|seventy|eighty|ninety|hundred|thousand)'
with open(os.path.join(OUT, 'chains.txt'), 'w', encoding='utf-8') as f:
    for c in sorted(chains, key=lambda c: c['parts'][0][0]):
        b = c['bubble']; out = GLOSS.sub(' TERM ', b)
        f.write(' + '.join(p[0] for p in c['parts']) + '\n    ' + plain(b) + '\n')
        if re.search(r'[؀-ۿ]', out): bad_ar.append(plain(b))
        if re.search(r' [,.;:?!]|,,|[,:;]\.|\.\.(?!\.)|[:;,][,:;]', plain(b)): bad_join.append(plain(b))
        for p in c['parts'][1:]:
            if p[2] is not None and re.search(r'[؀-ۿ]', p[2]): bad_sep.append((p[0], p[2]))
        # كلمتان ملتصقتان عند الوصل: آخر حرفٍ من مقطعٍ وأوّل حرفٍ من التالي حرفان بلا مسافة (والفاصل '' مقصودٌ في بعض المواضع: «AB»)
        acc = ''
        for i, p in enumerate(c['parts']):
            t = plain(p[1]); sep = p[2] if p[2] is not None else ' '
            if i and acc and t and re.match(r'[A-Za-z]', t[0]) and re.search(r'[a-z]$', acc) and sep == '': glued.append(plain(b))
            # جملةٌ جديدة بلا نقطة قبلها («fifty What is…»)، وعددان متتاليان بلا فاصلة («ten twenty thirty»)
            if i and acc and t and re.search(r'[a-z0-9]$', acc) and re.match(r'(?!I\b)[A-Z][a-z]', t) and sep.strip() == '' and (acc.split()[-1] + sep + t.split()[0]) in plain(b): nobreak.append(plain(b))
            if i and acc and t and re.search(r'[.!?][”’")]?$', acc.strip()) and re.match(r'[a-z]', t.lstrip(' ⁦⁧⁨⁩')): nocap.append(plain(b))
            if i and acc and t and re.search(NUMW + r'$', acc) and re.match(NUMW, t) and sep.strip() == '': nocomma.append(plain(b))
            acc = t
check('لا عربيٌّ في الفقاعة خارج بيان المصطلح (والفاصلة «،» صارت «,»)', not bad_ar, bad_ar[:5])
check('الفاصل بين المقاطع لا عربيّ فيه (sep: «، » ← «, »)', not bad_sep, bad_sep[:5])
check('لا ترقيمٌ مكرّر أو مفصولٌ عند الوصل', not bad_join, bad_join[:8])
check('لا كلمتان ملتصقتان عند الوصل', not glued, glued[:5])
check('لا جملةٌ جديدة بلا نقطةٍ قبلها عند الوصل', not nobreak, sorted(set(nobreak))[:8])
check('لا أعدادٌ متتالية بلا فاصلة عند الوصل', not nocomma, sorted(set(nocomma))[:8])
check('المقطع الملحق بعد جملةٍ تامّة يبدأ بحرفٍ كبير (في الفقاعة)', not [x for x in nocap if re.search(r'[.!?][”’")]? [a-z]', x)], sorted(set(nocap))[:8])
seps = sorted({p[2] for c in chains for p in c['parts'][1:] if p[2] is not None})
print('الفواصل المستعملة:', seps)
check('الفاصل «, » مستعمَل في العيّنة (علاقات الزوايا والدائرة)', ', ' in seps, seps)

# (3) الصوت: إعادة الجمل بمحاكاة speechSynthesis
MOCK = open(os.path.join(HERE, 'en_run.py'), encoding='utf-8').read().split('MOCK = r"""', 1)[1].split('"""', 1)[0]
REPLAY = """async (c) => { const T0 = Date.now(); hush(); CUR = { id: c.lesson || 'm1.u1.d1' }; $('#home').hidden = true; $('#lesson').hidden = false; window.__speech.length = 0;
  for (const [i, p] of c.parts.entries()) { const o = i ? { free: true, append: true, ...(p[2] != null ? { sep: p[2] } : {}) } : { free: true };
    const r = await Promise.race([say(c.who || 'compass', p[0], p[1], o).then(() => 'ok'), new Promise(res => setTimeout(() => res('timeout'), 12000))]); if (r === 'timeout') return { timeout: p[0], log: [], bubble: '' }; }
  await new Promise(r => setTimeout(r, 30)); return { log: window.__speech.map(x => [x.lang, x.text]), bubble: termPlain($('#say').textContent) }; }"""
async def replay():
    async with async_playwright() as p:
        b = await p.chromium.launch(); ctx = await b.new_context(**p.devices['Pixel 5']); pg = await ctx.new_page(); errs = []
        pg.on('pageerror', lambda e: errs.append(str(e)))
        await pg.add_init_script("window.name = 'voices=en,ar,zh';"); await pg.add_init_script(MOCK)
        await pg.goto('file://' + os.path.abspath(FILE) + '#test&seed=7'); await pg.wait_for_timeout(600)
        await pg.click('#startBtn'); await pg.wait_for_timeout(200); await pg.click('.av[data-av="f3"]'); await pg.click('#pSave'); await pg.wait_for_timeout(400)
        order, langs, n, hung = [], [], 0, []
        for c in chains[:int(os.environ.get('REPLAY_MAX', '120'))]:
            c = dict(c, lesson=(c.get('scene') or '').split(':')[0] or None)
            r = await pg.evaluate(REPLAY, c); n += 1
            if r.get('timeout'): hung.append((c['parts'][0][0], r['timeout'])); continue
            # كل مقطعٍ منطوق في الفقاعة بالترتيب نفسه: نصّه الإنجليزي (بلا ترقيمٍ في طرفيه) ثم العربي ثم الصيني
            at, ok = 0, True
            for lang, t in r['log']:
                core = t.strip().strip(' ,.;:?!…“”"\'')
                k = r['bubble'].find(core, at) if core else at
                if k < 0: ok = False; break
                at = k + len(core)
            if not ok: order.append((r['bubble'], r['log']))
            en = [t for l, t in r['log'] if l == 'en-US']
            if any(re.search(r'[؀-ۿ一-鿿⁦-⁩]', t) for t in en): langs.append(en)
        await b.close()
        return n, order, langs, errs, hung
n, order, langs, errs, hung = asyncio.run(replay()) if chains else (0, [], [], [], [])
check('الصوت: لا جملةٌ علقت في الإعادة', not hung, hung[:5])
check('الصوت: كل جملةٍ مركّبة نُطقت مقاطعها بترتيب الفقاعة (%d جملة)' % n, n and not order, order[:3])
check('الصوت: المقاطع الإنجليزية بلا عربيٍّ ولا صينيّ ولا علامات عزل', not langs, langs[:3])
check('الصوت: لا أخطاء في الصفحة', not errs, errs[:3])
print('الجمل:', os.path.join(OUT, 'chains.txt'))
print('FAILS: %d' % len(FAILS)); sys.exit(1 if FAILS else 0)
