# يُعِدّ خطوط النسخة الإنجليزية «Math Oasis» المضمَّنة (D256: كل حرفٍ يغطّيه خطٌّ مضمَّن، لا خطّ بديل ولا شبكة):
#   python3 -I tools/fonts/make_fonts_en.py <مجلد حزمة @fontsource/andika> <مجلد حزمة @fontsource/noto-sans-sc>
#   (المجلدان من npm: npm pack @fontsource/andika @fontsource/noto-sans-sc ثم فكّ كلٍّ منهما؛ المجلد المقصود هو package/ فيه files/ وLICENSE)
# الناتج في assets/fonts/en/: الخطوط المقتطَعة woff، وfonts.json (الأوجه والحروف المغطّاة، يقرؤه build/en/build_en.mjs ويفحص به التغطية)، ونصّا الترخيص.
# - الخط اللاتيني: Andika (SIL International، OFL 1.1) بوزنين 400 و700، مقروءٌ للأطفال (a وg بشكل الكتابة اليدوية) ويغطّي نبرات pinyin.
#   وحزمة fontsource تقسمه ملفّين: latin وlatin-ext (فيه ǎ ǐ ǒ ǔ ǚ ā…)، فيُقتطع كلٌّ ويُضمَّن وجهاً مستقلاً بمداه (unicode-range) في العائلة نفسها.
#   ويُسمّى المقتطَع «Waha Andika»: الاقتطاع تعديلٌ في نظر الترخيص، والاسم الجديد يتّقي أي اسمٍ محجوز (OFL، البند 3)، ونصّ الحقوق والترخيص باقٍ فيه.
# - الخط الصيني: Noto Sans SC (Google، OFL 1.1) بوزن 400، مقتطعٌ بحروف المسرد وحدها (i18n/glossary.json، وإلا glossary.sample.json)،
#   فإن زاد المسرد حرفاً صينياً أوقف فحصُ التغطية البناءَ الإنجليزي حتى تُعاد هذه الأداة. ويُسمّى «Waha SC».
# - العربي في المصطلحات بخطّ القراءة الحالي (Waha Naskh، assets/fonts/)، يذكره fonts.json هنا ولا يُنسخ.
import json, os, sys, shutil
from fontTools import subset
from fontTools.ttLib import TTFont

if len(sys.argv) < 3: sys.exit('الاستعمال: python3 -I tools/fonts/make_fonts_en.py <@fontsource/andika/package> <@fontsource/noto-sans-sc/package>')
ANDIKA, NOTO = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__)); ROOT = os.path.join(HERE, '..', '..')
OUT = os.path.join(ROOT, 'assets', 'fonts', 'en')
# اللاتيني: كل ما يغطّيه Andika من هذه المديات (والفحص في البناء يقول ما نقص)
LAT = [(0x20, 0x7E), (0xA0, 0xFF), (0x100, 0x17F), (0x180, 0x24F), (0x2B0, 0x2FF), (0x300, 0x36F), (0x2010, 0x2027), (0x2030, 0x205E), (0x20AC, 0x20AC), (0x2190, 0x21FF), (0x2200, 0x22FF), (0x25A0, 0x25FF)]
LATW = sorted({c for a, b in LAT for c in range(a, b + 1)})

gp = os.path.join(ROOT, 'i18n', 'glossary.json')
if not os.path.exists(gp): gp = os.path.join(ROOT, 'i18n', 'glossary.sample.json')
G = json.load(open(gp, encoding='utf-8'))['terms']
ZH = sorted({ord(ch) for t in G.values() for ch in (t.get('zh') or '') if ord(ch) >= 0x2E80})

def rename(font, family, style, src):
  n = font['name']; full = family if style == 'Regular' else f'{family} {style}'; ps = family.replace(' ', '') + '-' + style
  for rec in list(n.names):
    if rec.nameID in (1, 2, 3, 4, 6, 16, 17, 21, 22): n.removeNames(nameID=rec.nameID)
  for pid, eid, lid in ((3, 1, 0x409), (1, 0, 0)):
    n.setName(family, 1, pid, eid, lid); n.setName(style, 2, pid, eid, lid); n.setName(f'{ps};waha-subset', 3, pid, eid, lid)
    n.setName(full, 4, pid, eid, lid); n.setName(ps, 6, pid, eid, lid)
    n.setName(f'Subset of {src}, renamed under OFL 1.1 section 3 for embedding in the Math Oasis app.', 10, pid, eid, lid)

def ranges(cps):
  out = []
  for c in cps:
    if out and out[-1][1] == c - 1: out[-1][1] = c
    else: out.append([c, c])
  return out

def make(src, want, family, weight, style, file, role, srcname):
  font = TTFont(src); cmap = font.getBestCmap(); have = [c for c in want if c in cmap]
  opts = subset.Options(); opts.layout_features = ['*']; opts.name_IDs = ['*']; opts.name_languages = ['*']; opts.notdef_outline = True
  opts.glyph_names = False; opts.hinting = False; opts.flavor = 'woff'; opts.drop_tables += ['DSIG']
  s = subset.Subsetter(options=opts); s.populate(unicodes=have); s.subset(font)
  rename(font, family, style, srcname); path = os.path.join(OUT, file); font.flavor = 'woff'; font.save(path)
  cov = sorted(c for c in font.getBestCmap() if c in set(want))
  print(f'{file}: {os.path.getsize(path) // 1024} KB، يغطّي {len(cov)} حرفاً')
  return dict(family=family, weight=weight, file=file, format='woff', role=role, source=srcname, license='OFL-1.1', covers=ranges(cov), glyphs=len(font.getGlyphOrder()))

os.makedirs(OUT, exist_ok=True); faces = []
for w, st in (('400', 'Regular'), ('700', 'Bold')):
  for sub in ('latin', 'latin-ext'):
    f = os.path.join(ANDIKA, 'files', f'andika-{sub}-{w}-normal.woff')
    faces.append(make(f, LATW, 'Waha Andika', w, st, f'WahaAndika-{sub}-{w}.woff', 'latin', f'Andika by SIL International (@fontsource/andika, {sub})'))
# الصيني: من ملفات الحزمة (fontsource تقسم Noto Sans SC شرائحَ بمدى كلٍّ منها؛ «chinese-simplified» فيه نحو ثمانية آلاف حرف، والرموز في شرائح مرقّمة)،
# مقتطعاً بحروف المسرد. والرموز التي ليست في Andika ولا في خطّ القراءة العربي (الأسهم ← → ↔، وبعض رموز الرياضيات والأشكال) تؤخذ منه أيضاً،
# فلا يبقى رمزٌ يُرسم بخطّ الجهاز. ولكل شريحةٍ يُؤخذ منها وجهٌ في العائلة «Waha SC» بمداه
import glob
SRCS = [os.path.join(NOTO, 'files', 'noto-sans-sc-chinese-simplified-400-normal.woff')] + sorted(glob.glob(os.path.join(NOTO, 'files', 'noto-sans-sc-[0-9]*-400-normal.woff')), key=lambda f: int(os.path.basename(f).split('-')[3]))
CM = [(f, TTFont(f).getBestCmap()) for f in SRCS]
SYM = [(0x2010, 0x2027), (0x2030, 0x205E), (0x2190, 0x21FF), (0x2200, 0x22FF), (0x25A0, 0x25FF), (0xA0, 0xFF)]
have = set()
for sub in ('latin', 'latin-ext'): have |= set(TTFont(os.path.join(ANDIKA, 'files', f'andika-{sub}-400-normal.woff')).getBestCmap())
for f in json.load(open(os.path.join(ROOT, 'assets', 'fonts', 'fonts.json'), encoding='utf-8'))['faces']:
  if f['role'] == 'read':
    for a, b in f['covers']: have |= set(range(a, b + 1))
WANTZ = sorted(set(ZH) | {c for a, b in SYM for c in range(a, b + 1) if c not in have})
byfile = {}
for c in WANTZ:
  src = next((f for f, cm in CM if c in cm), None)
  if src: byfile.setdefault(src, []).append(c)
  elif c in ZH: sys.exit('حرف في المسرد ليس في Noto Sans SC: ' + chr(c))
for i, (f, cs) in enumerate(sorted(byfile.items(), key=lambda kv: SRCS.index(kv[0]))):
  faces.append(make(f, cs, 'Waha SC', '400', 'Regular', f'WahaSC-{i}.woff', 'zh', 'Noto Sans SC by Google (@fontsource/noto-sans-sc, ' + os.path.basename(f) + ')'))
# العربي: خطّ القراءة نفسه من assets/fonts/fonts.json (لا يُنسخ)
ar = json.load(open(os.path.join(ROOT, 'assets', 'fonts', 'fonts.json'), encoding='utf-8'))['faces']
for f in ar:
  if f['role'] == 'read': faces.append(dict(f, file='../' + f['file'], role='ar'))
shutil.copy(os.path.join(ANDIKA, 'LICENSE'), os.path.join(OUT, 'OFL_andika.txt'))
shutil.copy(os.path.join(NOTO, 'LICENSE'), os.path.join(OUT, 'OFL_notosanssc.txt'))
json.dump(dict(note='يكتبه tools/fonts/make_fonts_en.py؛ لا يُعدَّل باليد', glossary=os.path.relpath(gp, ROOT), zh=''.join(chr(c) for c in ZH), faces=faces),
          open(os.path.join(OUT, 'fonts.json'), 'w', encoding='utf-8'), ensure_ascii=False, indent=1)
print('fonts.json:', len(faces), 'وجهاً؛ الصيني', len(ZH), 'حرفاً من', os.path.relpath(gp, ROOT))
