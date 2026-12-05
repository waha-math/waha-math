// رقع البناء الإنجليزي: ما كان منطقاً عربياً لا نصّاً في src/js له هنا بديله، استبدالاً دقيقاً في ملفّه.
// كل رقعة يجب أن تطابق مصدرها العربي عدد مراتها بالضبط (n، وافتراضياً 1)، وإلا توقّف البناء الإنجليزي: فإن تغيّر المصدر العربي لاحقاً
// ظهر ذلك هنا ولم تُطبَّق الرقعة على غير ما كُتبت له. والنسخة العربية لا تقرأ هذا الملف أصلاً.
// الصيغة: { file, find, replace, n?, why }
// ورقع الاتجاه (الرسوم المرتّبة من اليمين تُرتّب من اليسار) في src/en/patches_ltr.mjs، وتُلحق هنا.
import { LTR_PATCHES } from './patches_ltr.mjs';
// ورقع الرموز (البراهين والمعادلات والإحداثيات بحروفٍ لاتينية) في src/en/patches_sym.mjs.
import { SYM_PATCHES } from './patches_sym.mjs';
export const PATCHES = [
  /* ---------- الأرقام (D229): غربية دائماً، ولا خيار «أرقامي» ---------- */
  { file: '01_store.js', find: "if (SET.digits !== 'west') SET.digits = 'east';", replace: "SET.digits = 'west';",
    why: 'الأرقام غربية دائماً في النسخة الإنجليزية، أيّاً كان المحفوظ' },
  { file: '01_store.js', find: "new Intl.DateTimeFormat(SET.digits === 'west' ? 'ar-EG-u-nu-latn' : 'ar-EG-u-nu-arab', { day: 'numeric', month: 'long' })", replace: "new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long' })",
    why: 'التاريخ بالإنجليزية' },
  { file: '75_digits.js', find: 'b.hidden = !digitsKnown();', replace: 'b.hidden = true;', why: 'زرّ «أرقامي» مخفيّ: لا أرقام مشرقية في الإنجليزية (D229)' },
  /* ---------- الصوت: أصوات الجهاز بثلاث لغات (src/en/11_en_speech.js)، ولا تسجيلات بشرية عربية ---------- */
  { file: '10_speech.js', find: 'function pickVoice() {', replace: 'function pickVoice_ar() {', why: 'اختيار الصوت في 11_en_speech.js (en وar وzh-CN)' },
  { file: '10_speech.js', find: 'function voiceState() {', replace: 'function voiceState_ar() {', why: 'حال الصوت بالإنجليزية في 11_en_speech.js' },
  { file: '10_speech.js', find: 'function fillBubble(b, text, sep) {', replace: 'function fillBubble_ar(b, text, sep) {', why: 'الفقاعة بكلماتٍ لكلٍّ منها مقطعه ولغته، والمصطلح بعقدته المزيّنة (11_en_speech.js)' },
  { file: '10_speech.js', find: 'function speakNow(who, id, text, opt = {}) {', replace: 'function speakNow_ar(who, id, text, opt = {}) {', why: 'النطق مقطعاً مقطعاً في 11_en_speech.js' },
  { file: '10_speech.js', find: "const NAMED_SKIP = new Set(['الذي', 'التي', 'هذا', 'هذه', 'هناك', 'الآن', 'كل', 'على', 'إلى', 'مثل']);",
    replace: "const NAMED_SKIP = new Set(['the', 'this', 'that', 'these', 'those', 'there', 'now', 'all', 'every', 'each', 'on', 'onto', 'into', 'like', 'which', 'what', 'and']);",
    why: 'كلمات لا تسمّي شيئاً في المشهد (تمييز الشيء المذكور، D270) بالإنجليزية' },
  { file: '90_boot.js', find: `['400 20px "Waha Naskh"', '700 20px "Waha Naskh"', '800 20px "Baloo Bhaijaan 2"']`, replace: `['400 20px "Waha Andika"', '700 20px "Waha Andika"', '400 20px "Waha Naskh"', '400 20px "Waha SC"']`,
    why: 'الخطوط المضمّنة للإنجليزية تُطلب من البداية (labelFit يقيس بها)' },
  { file: '90_boot.js', find: 'VBUNDLE.load().then(() => VPACK.load()).catch(() => {});', replace: '/* لا تسجيلات بشرية عربية في النسخة الإنجليزية */',
    why: 'التسجيلات العربية (voice/) لا تُستعمل في الإنجليزية' },
  { file: '85_panel.js', find: "$('#vpPick').onclick = () => $('#vpIn').click();", replace: "enVoiceCard(); $('#vpPick').onclick = () => {};",
    why: 'لوحة الكبار: حزمة الصوت العربية مخفيّة (الزرّان والشرح والرسالة) واستيرادها معطّل، والسطر يقول أصوات الجهاز، والتنبيه إن غاب الصوت الإنجليزي (src/en/85_en_panel.js)' },
  { file: '85_panel.js', find: 'const vpStatText = () => [VBUNDLE.n ?', replace: 'const vpStatText = () => enVoiceStat(); const vpStatText_ar = () => [VBUNDLE.n ?',
    why: 'سطر الصوت: أصوات الجهاز الإنجليزي والعربي والصيني، لا التسجيلات العربية' },
  /* ---------- التخزين والنسخة الاحتياطية: تطبيقٌ مستقلّ ---------- */
  { file: '86_backup.js', find: "'waha-math'", replace: "'math-oasis'", n: 2, why: 'نسخة الإنجليزية الاحتياطية لا تُستعاد في العربية ولا العكس' },
  /* ---------- «فيه حرفٌ عربي» يقلب اتجاه الصيغ والتسميات (MF وMX وmeasFix، D251، D280): في الإنجليزية لا يُحسب العربيُّ داخل بيان المصطلح
     (بين U+2067 وU+2069، build/en/catalog.mjs)، فتسميةٌ فيها مصطلحٌ وعدد تبقى من اليسار ---------- */
  { file: '01_store.js', find: '/[\\u0621-\\u064A]/', replace: '/[\\u0621-\\u064A](?![^\\u2067\\u2069]*\\u2069)/', n: 2, why: 'MF وMX: العربي خارج بيان المصطلح وحده' },
  { file: '25_ui.js', find: '/[\\u0621-\\u064A]/', replace: '/[\\u0621-\\u064A](?![^\\u2067\\u2069]*\\u2069)/', n: 3, why: 'measFix: العربي خارج بيان المصطلح وحده' },
  { file: '49_m3_e_coord.js', find: '/[\\u0621-\\u064A]/', replace: '/[\\u0621-\\u064A](?![^\\u2067\\u2069]*\\u2069)/', why: 'الإحداثيات: العربي خارج بيان المصطلح وحده' },
  { file: '49_m2_r_len.js', find: '/[\\u0621-\\u064A]/', replace: '/[\\u0621-\\u064A](?![^\\u2067\\u2069]*\\u2069)/', why: 'المسطرة: العربي خارج بيان المصطلح وحده' },
  /* ---------- جملٌ تُركَّب من مقاطع عربية بنحوها (الجنس) ---------- */
  { file: '85_panel.js', find: "تخطّ${PROFILE && PROFILE.gender === 'f' ? 'ت' : 'ى'} ${esc(PROFILE && PROFILE.name || 'الطفل')} القراءة", replace: "تخطّى ${esc(PROFILE && PROFILE.name || 'الطفل')} القراءة",
    why: 'لاحقة الجنس في الفعل («تخطّت/تخطّى») لا مقابل لها في الإنجليزية: الجملة بلا العنصر، فتُترجم كاملةً في js.json' },
  /* ---------- التسمية التي تُطوى سطرين (labelFit) لا تشقّ المصطلح: كانت تقسم عند المسافة في وسط «⁨balance (⁧ميزان⁩ · 天平 tiānpíng)⁩»
     فيبقى نصفا البيان في سطرين ويسقط ما بينهما، ثم يعجز عرض المصطلح عن قراءته (انهيار m1.u4.d2 في التشغيل الآلي) ---------- */
  { file: '25_ui.js', find: "const w = G(text).split(' '); if (w.length < 2) {", replace: "const w = enLabelWords(G(text)); if (!w) { t.dataset.maxw = maxW; return t; } if (w.length < 2) {",
    why: 'كلمات التسمية بلا شقّ المصطلح، والتسمية ذات المصطلح الواحد يطويها termSvg (src/en/03_en_terms.js)' },
  { file: '49_m3_b_diag4b.js', find: "const W = labelText('famReflex').split(' '),", replace: "const W = enWords(labelText('famReflex')),", why: 'تسمية «أكبر من نصف دورة» سطران بالكلمات لا يُشقّ فيهما المصطلح' },
  { file: '49_m4_c_proof.js', find: 'for (const L of [P, [P[0], ...P[1].split(/\\s+/)]]) {', replace: 'for (const L of [P, [P[0], ...enHalves(P[1])]]) {',
    why: 'بطاقة المستوى الثاني بثلاثة أسطر: شطرها الثاني نصفان بالكلمات لا كلمةٌ في كل سطر، ولا يُشقّ مصطلح (enHalves في src/en/03_en_terms.js)' },
  /* ---------- بطاقات البرهان (pfFitW): الحيّز معروف، فيعرفه عرض المصطلح (data-maxw)؛ والنصّ الذي لا يتّسع إلا بخطٍّ أصغر من 12.5 يُكتب بسطوح مصطلحاته
     (كانت «angle (زاوية · 角 jiǎo) 1 = I, and angle (…) 2 = J» تخرج من بطاقتها بخطّ 11) ---------- */
  { file: '49_m4_c_proof.js', find: "function pfFitW(t, maxW, fs) { const go = () => { let w = 0; try { w = t.getComputedTextLength(); } catch (e) {} if (w > maxW)",
    replace: "function pfFitW(t, maxW, fs) { t.dataset.maxw = maxW; const go = () => { let w = 0; try { w = t.getComputedTextLength(); } catch (e) {} if (w > maxW && fs * maxW / w < 12.5 && enShorten(t)) { try { w = t.getComputedTextLength(); } catch (e) {} } if (w > maxW)",
    why: 'نصّ بطاقة البرهان يتّسع لحيّزه بخطٍّ يُقرأ: المصطلحات بسطوحها حين لا يتّسع البيان (enShorten في src/en/03_en_terms.js)' },
  { file: '49_m4_c_proof4b.js', find: "W = lab.split(/\\s+/), h = Math.ceil(W.length / 2), L = [W.slice(0, h).join(' '), W.slice(h).join(' ')].filter(Boolean);", replace: "L = enHalves(lab).filter(Boolean);",
    why: 'بطاقات الأسباب سطران بالكلمات لا يُشقّ فيهما المصطلح' },
  /* ---------- جمل مركّبة تحتاج ترقيماً بالإنجليزية (test/en_compound.py) ---------- */
  /* «وَ» موصولةٌ بالعدد بعدها في العربية (sep: '')، و«and» في الإنجليزية كلمةٌ بينها وبين العدد مسافة: كانت «andfive millimetres» */
  ...[['49_m2_ruler.js', 4], ['49_m2_home.js', 1], ['49_m2_lines2_cross.js', 1], ['49_m2_s_area.js', 1], ['49_m2_u_comp.js', 1]].map(([file, n]) => ({ file, find: "sep: ''", replace: "sep: ' '", n,
    why: '«and» + العدد بمسافة (sayLen بعد gen.rul.and وgen.cp.and)' })),
  { file: '49_m2_r_len.js', find: "await S('gen.len.tool.' + item.want, { append: true });", replace: "await S('gen.len.tool.' + item.want, { append: true, lc: true });",
    why: '«We measure it with a ruler.»: الأداة تُقال وحدها في الخيارات بحرفٍ كبير، وتُلحق هنا بالصغير (opt.lc في src/en/11_en_speech.js)' },
  { file: '49_m2_v_calc.js', find: "else if (item.seq) { for (const x of item.seq) if (x != null) await S(calcw(x), { noGap: true, append: true }); await S('gen.calc.seqQ', { append: true }); }",
    replace: "else if (item.seq) { for (const [i, x] of item.seq.filter(v => v != null).entries()) await S(calcw(x), { noGap: true, append: true, ...(i ? { sep: ', ' } : {}) }); await S('gen.calc.seqQ', { append: true, sep: '. ' }); }",
    why: 'المتتالية في إحماء الحساب: «ten, twenty, thirty, fifty. What is the missing number?» لا «ten twenty thirty fifty What is…»' },
  ...LTR_PATCHES,
  ...SYM_PATCHES,
];
/* كلماتٌ قصيرة كلها من حروف النقاط كان يبدّلها جدول الحروف رموزاً («سهل» ← xEL، «بنت» ← BNT، «سم» ← xM): صنّفها التدقيق «رمزاً» فلم تُستخرج
   للترجمة ولا مفتاح لها في js.json. فهي هنا كلماتٌ بترجمتها، وتغلب الجدول (build/en/jscode.mjs)؛ وما في الكتالوج يغلبها إن أُضيف */
export const WORDS = { 'سم': 'cm', 'سهل': 'Easy', 'صعب': 'Hard', 'بنت': 'Girl', 'ولد': 'Boy' };
/* بادئة التخزين: hp_ ← mo_ في كل الشيفرة الإنجليزية (مفاتيح localStorage وقواعد IndexedDB والقفل)، فلا يختلط تقدّم النسختين على العنوان نفسه */
export const STORE_PREFIX = 'mo_';
