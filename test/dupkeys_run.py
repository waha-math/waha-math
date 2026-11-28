# مفتاحٌ مكرّر في قاموسٍ واحد بمولّدات المحتوى يغلب أخيرُه أوّلَه بلا خطأ: أسئلة جولات «أين المستقيم؟» محت اكتشاف درسها (ln.01–03)، و«ثلاثة مخاريط» إشعالَ درسها (th.01–03)
# (المراجع A لدفعة الألعاب U6/U5، 1 و2). يفحص كل قاموسٍ حرفيّ في tools/**.py ويخرج بـ 1 مع أي تكرار
import ast, glob, os, sys
ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '..')
bad = []
for f in sorted(glob.glob(os.path.join(ROOT, 'tools', '**', '*.py'), recursive=True)):
  try: t = ast.parse(open(f, encoding='utf8').read())
  except SyntaxError as e: bad.append('%s: لا يُقرأ (%s)' % (os.path.relpath(f, ROOT), e)); continue
  for n in ast.walk(t):
    if isinstance(n, ast.Dict):
      seen = {}
      for k in n.keys:
        if isinstance(k, ast.Constant):
          if k.value in seen: bad.append('%s:%d: المفتاح «%s» مكرّر (أوّله في السطر %d)' % (os.path.relpath(f, ROOT), k.lineno, k.value, seen[k.value]))
          else: seen[k.value] = k.lineno
# ومفتاح الجمل المشترك (gen.*) بقيمتين في مولّدين أو في موضعين: الأخير يغلب فتقول الوحدة الأولى جملة الأخرى (gen.ar.together.comp بين S2-U7 وM4-U1،
# وgen.home.askRoom بين S2-U6 وS3-U4 وM4-U2؛ المراجع A لدفعة U2/U1، 17). قاموسٌ حرفيّ، أو زوجٌ [مفتاح، نصّ]
G = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'tools', '**', '*.py'), recursive=True)):
  try: t = ast.parse(open(f, encoding='utf8').read())
  except SyntaxError: continue
  rel = os.path.relpath(f, ROOT)
  for n in ast.walk(t):
    pairs = []
    if isinstance(n, ast.Dict): pairs = [(k, v) for k, v in zip(n.keys, n.values) if isinstance(k, ast.Constant) and isinstance(k.value, str) and k.value.startswith('gen.') and isinstance(v, ast.Constant) and isinstance(v.value, str)]
    elif isinstance(n, ast.List) and len(n.elts) == 2 and all(isinstance(e, ast.Constant) and isinstance(e.value, str) for e in n.elts) and n.elts[0].value.startswith('gen.') and ' ' in n.elts[1].value: pairs = [tuple(n.elts)]
    for k, v in pairs: G.setdefault(k.value, []).append((v.value, rel, k.lineno))
for k, L in sorted(G.items()):
  if len({v for v, _, _ in L}) > 1: bad.append('الجملة «%s» بقيمتين أو أكثر: %s' % (k, '، '.join('%s:%d' % (r, l) for _, r, l in L)))
# ودالّةٌ باسمٍ مكرّر في الشيفرة: كائن جمل مهمة البيت فيه doorSay وpotAgain مرّتين، فمحت م4 فحصَي S3-U2 وS2-U9؛ وITEM.x أو SCENES.x مُسنَداً مرّتين
import re
seenG = {}
for f in sorted(glob.glob(os.path.join(ROOT, 'src', 'js', '*.js'))):
  rel = os.path.relpath(f, ROOT); seenL = None
  for i, line in enumerate(open(f, encoding='utf8'), 1):
    if re.match(r'^(const|let|var) [A-Za-z_]\w* = \{', line): seenL = {}   # كائنٌ في أول السطر حتى «};»
    elif line.startswith('};'): seenL = None
    m = re.match(r'^  ([A-Za-z_]\w*): async \(', line)
    if m and seenL is not None and rel.endswith('49_m2_home.js'):   # كائن جمل مهمة البيت (الأسماء فيه مفاتيح المحتوى)
      if m.group(1) in seenL: bad.append('%s:%d: «%s» مكرّرةٌ في الكائن (أوّلها في السطر %d)' % (rel, i, m.group(1), seenL[m.group(1)]))
      else: seenL[m.group(1)] = i
    m = re.match(r'^(ITEM|SCENES)\.([A-Za-z_]\w*) = ', line)
    if m:
      k = m.group(1) + '.' + m.group(2)
      if k in seenG: bad.append('%s:%d: «%s» مُسنَدٌ مرّتين (أوّله %s)' % (rel, i, k, seenG[k]))
      else: seenG[k] = '%s:%d' % (rel, i)
for b in bad: print('FAIL', b)
print('dupkeys: %d' % len(bad)); sys.exit(1 if bad else 0)
