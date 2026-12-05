# الدروس الـ228 كلها بالإنجليزية (dist/math_oasis.dev.html) بالسائق الآلي test/auto_run.py، على متصفحَين معاً لا أكثر:
#   A: المسار الطبيعي للمرحلتين 1 و2 (113 درساً، بمراجعاتها وورشها واختبارات وحداتها)
#   B: دروس المرحلتين 3 و4 وورشهما بالترتيب (ONLY، والدروس مفتوحة)
# ومع كلٍّ test/en_trace.js: ما يُرى في الصفحة بحرفٍ عربي أو صيني خارج بيان المصطلح.
# ثم الفحص: كل درسٍ من الـ228 انتهى (done) في أحد التشغيلين، ولا درس انهار أو توقّف أو دار في حلقة، وعدّادات السائق كلها صفر
# (أخطاء الصفحة، والسجلّ، والنصوص المقصوصة، والأهداف الصغيرة، والمتجاورة الملتبسة لا تُعدّ…)، ولا نصّ عربيٌّ أو صينيٌّ ظاهر خارج المصطلحات.
# الاستعمال: python3 test/en_lessons.py [مجلد النتائج=test/out/en_lessons]   (FILE= ملفٌ آخر؛ SKIP_RUN=1 يفحص نتيجة تشغيلٍ سابق في المجلد)
# يخرج بـ 1 مع أي إخفاق، وآخر سطر FAILS: N
import json, os, re, subprocess, sys
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.abspath(os.path.join(HERE, '..'))
O = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else os.path.join(HERE, 'out', 'en_lessons')); os.makedirs(O, exist_ok=True)
FILE = os.path.abspath(os.environ.get('FILE', os.path.join(ROOT, 'dist', 'math_oasis.dev.html')))
FAILS = []
def check(name, ok, detail=''):
    print(('ok   ' if ok else 'FAIL ') + name + ((' — ' + str(detail)[:700]) if detail else ''))
    if not ok: FAILS.append(name)
s = open(FILE, encoding='utf-8').read(); i = s.find('const CONTENT = ') + len('const CONTENT = '); C = json.loads(s[i:s.find(';\n', i)])
ALL = [L['id'] for u in C['units'] for L in u['lessons']]
N12 = sum(len(u['lessons']) for u in C['units'] if u['id'].split('.')[0] in ('m1', 'm2'))
ONLY34 = []
for u in C['units']:
    if u['id'].split('.')[0] in ('m3', 'm4'):
        ONLY34 += [L['id'] for L in u['lessons']] + (['ws:' + u['id']] if u.get('workshop') else [])
RUNS = {'A': (['ok', 'screen', 'f', str(N12)], {}), 'B': (['ok', 'screen', 'm', '999'], {'ONLY': ','.join(ONLY34)})}
if os.environ.get('SKIP_RUN') != '1':
    procs = {}
    for k, (args, extra) in RUNS.items():
        d = os.path.join(O, k); os.makedirs(d, exist_ok=True)
        env = dict(os.environ, FILE=FILE, OUT=d, SHOTS=os.environ.get('SHOTS', '1'), INIT_JS=os.path.join(HERE, 'en_trace.js'), TRACE_OUT=os.path.join(d, 'trace.json'), **extra)
        procs[k] = subprocess.Popen(['timeout', os.environ.get('EN_TIMEOUT', '6600'), sys.executable, os.path.join(HERE, 'auto_run.py'), *args], cwd=ROOT, env=env,
                                    stdout=open(os.path.join(O, k + '.txt'), 'w'), stderr=subprocess.STDOUT)
    for p in procs.values(): p.wait()
done, bad_rep = set(), []
KEYS = ['errors', 'LOG.errors', 'small targets', 'unnamed targets', 'tap conflicts', 'chaos leaks', 'font fallbacks', 'NOT in script', 'blocked lessons', 'empty drags',
        'squeezed stages', 'twins missing', 'clipped texts', 'covered badges', 'keyless targets', 'mat distractors', 'storage invalid', 'assessment misses', 'text overlaps/out of frame']
for k in RUNS:
    t = open(os.path.join(O, k + '.txt'), encoding='utf-8', errors='replace').read() if os.path.exists(os.path.join(O, k + '.txt')) else ''
    check('التشغيل %s انتهى وطبع خلاصته' % k, 'blocked lessons:' in t, t[-300:])
    done |= set(re.findall(r'^(m\d\.u\d+\.d\d+) done ', t, re.M))
    bad_rep += [(k, l) for l in re.findall(r'^(m\d\.u\d+\.d\d+ (?:CRASH|LOOP|STUCK|stuck).*)$', t, re.M)]
    for key in KEYS:
        v = re.findall(r'^' + re.escape(key) + r': (\d+)', t, re.M) or re.findall(r'; ' + re.escape(key) + r': (\d+)', t)   # «NOT in script» في آخر سطر الجمل المنطوقة
        if not v: check('%s: %s' % (k, key), False, 'مفقود'); continue
        if int(v[0]):
            m = re.search(r'^' + re.escape(key) + r': \d+.*?\n((?:  .*\n){0,12})', t, re.M)
            check('%s: %s = 0' % (k, key), False, v[0] + '\n' + (m.group(1) if m else ''))
        else: check('%s: %s = 0' % (k, key), True)
    tr = os.path.join(O, k, 'trace.json'); T = json.load(open(tr, encoding='utf-8')) if os.path.exists(tr) else None
    seen = (T or {}).get('seen') or {}
    check('%s: لا نصّ عربيٌّ أو صينيٌّ ظاهر خارج المصطلحات' % k, T is not None and not seen and not (T or {}).get('err'),
          'لا أثر' if T is None else [(x, v['scene'], v['where']) for x, v in list(seen.items())[:12]] or T.get('err'))
    check('%s: لا عرض ولا ارتفاع سالب في الرسم' % k, not (T or {}).get('neg'), (T or {}).get('neg', [])[:6])
    check('%s: المصطلحات ظهرت (الالتقاط يعمل)' % k, bool(T) and T.get('terms', 0) > 0, (T or {}).get('terms'))
miss = [x for x in ALL if x not in done]
print('الدروس: %d من %d انتهت؛ A (المرحلتان 1 و2) وB (3 و4)' % (len(set(ALL) & done), len(ALL)))
check('كل الدروس الـ%d انتهت' % len(ALL), not miss, miss[:30])
check('لا درس انهار أو توقّف أو دار في حلقة', not bad_rep, bad_rep[:10])
print('FAILS: %d' % len(FAILS)); sys.exit(1 if FAILS else 0)
