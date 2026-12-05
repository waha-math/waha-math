# تصنيف النصوص العربية في src/js للنسخة الإنجليزية

يكتبه `node build/i18n.mjs audit` من الشيفرة نفسها؛ لا يُعدَّل باليد. التصنيف آليٌّ بقواعد build/en/jscode.mjs، ويغلبه ما في i18n/js_classes.json لكل نصٍّ بعينه.

| الصنف | المواضع | النصوص المختلفة | المترجم |
|---|---|---|---|
| نصٌّ يُترجم (i18n/en/js.json) | 329 | 291 | 63 |
| صيغةٌ عربيُّها ترقيمٌ وحده (يُبدَّل آلياً: ؟ ، ٫ ← ? , .) | 328 | 159 | — |
| رمز نقطة أو مجهول (يُبدَّل آلياً من i18n/en/letters.json) | 193 | 33 | — |
| منطقٌ عربي له بديل (src/en) | 31 | 18 | — |
| لا يُعرض | 158 | 157 | — |

## كيف صُنّف

- **لا يُعرض**: خطافات الفحص بين /*T*/ و/*/T*/ (تُحذف من نسخة الأطفال)، والنصوص داخل Error(…) وtestBug(…) وconsole.…(…) وthrow (رسائل للمطوّر في سجلّ الأعطال، ولوحة الكبار تعرضها كما هي)، وما نصّ عليه i18n/js_classes.json.
- **رمز**: نصٌّ حرفيّ هو حرفٌ عربي أو حرفان رمزاً لنقطة («أ»، «ب’»، «أب») يصير لاتينياً عند البناء (A، B’، AB).
- **ترقيم**: نصٌّ عربيُّه علامات ترقيم وحدها (أكثره صيغ «… = ؟») يصير بنظائرها اللاتينية آلياً، ما لم يكن له في js.json ترجمة.
- **منطق**: التعابير النمطية بحروف عربية، وما نصّ عليه i18n/js_classes.json (جداول الحروف، والتشكيل، وأوزان الأعداد…). بديله في src/en/patches.mjs أو src/en/*.js، أو مذكورٌ أنه لم يُنجز.
- **نصّ**: كل ما سوى ذلك يُرى؛ يُترجم في i18n/en/js.json بمفتاحه الحرفي، والقالب بعناصره ${…} كما هي.

## الرقع: منطقٌ عربي له بديلٌ في البناء الإنجليزي (src/en/patches.mjs، 82)

كل رقعة استبدالٌ دقيق في ملفّها يجب أن يطابق مصدره العربي عدد مرّاته بالضبط، وإلا توقّف البناء الإنجليزي. والتصنيف أدناه على الشيفرة بعد الرقع.

| الملف | ما تفعله |
|---|---|
| 01_store.js | الأرقام غربية دائماً في النسخة الإنجليزية، أيّاً كان المحفوظ |
| 01_store.js | التاريخ بالإنجليزية |
| 75_digits.js | زرّ «أرقامي» مخفيّ: لا أرقام مشرقية في الإنجليزية (D229) |
| 10_speech.js | اختيار الصوت في 11_en_speech.js (en وar وzh-CN) |
| 10_speech.js | حال الصوت بالإنجليزية في 11_en_speech.js |
| 10_speech.js | الفقاعة بكلماتٍ لكلٍّ منها مقطعه ولغته، والمصطلح بعقدته المزيّنة (11_en_speech.js) |
| 10_speech.js | النطق مقطعاً مقطعاً في 11_en_speech.js |
| 10_speech.js | كلمات لا تسمّي شيئاً في المشهد (تمييز الشيء المذكور، D270) بالإنجليزية |
| 90_boot.js | الخطوط المضمّنة للإنجليزية تُطلب من البداية (labelFit يقيس بها) |
| 90_boot.js | التسجيلات العربية (voice/) لا تُستعمل في الإنجليزية |
| 85_panel.js | لوحة الكبار: حزمة الصوت العربية مخفيّة (الزرّان والشرح والرسالة) واستيرادها معطّل، والسطر يقول أصوات الجهاز، و |
| 85_panel.js | سطر الصوت: أصوات الجهاز الإنجليزي والعربي والصيني، لا التسجيلات العربية |
| 86_backup.js (×2) | نسخة الإنجليزية الاحتياطية لا تُستعاد في العربية ولا العكس |
| 01_store.js (×2) | MF وMX: العربي خارج بيان المصطلح وحده |
| 25_ui.js (×3) | measFix: العربي خارج بيان المصطلح وحده |
| 49_m3_e_coord.js | الإحداثيات: العربي خارج بيان المصطلح وحده |
| 49_m2_r_len.js | المسطرة: العربي خارج بيان المصطلح وحده |
| 85_panel.js | لاحقة الجنس في الفعل («تخطّت/تخطّى») لا مقابل لها في الإنجليزية: الجملة بلا العنصر، فتُترجم كاملةً في js.json |
| 20_draw.js | من اليسار: رؤوس الشكل (worldPoly) تبدأ من الأعلى على اليسار |
| 20_draw.js | من اليسار: ثم مع عقارب الساعة (نحو اليمين على الضلع الأعلى، كاتجاه القراءة): عدّ الرؤوس والأضلاع وشاراتها |
| 24_measure.js | من اليسار: لوحة الفئات (barBoardAt): الفئة الأولى على اليسار، وx0 المعطى يبقى طرف اللوحة الأيمن فلا تتحرّك الل |
| 24_measure.js | من اليسار: خط قاعدة لوحة الفئات |
| 24_measure.js | من اليسار: أعمدة لوحة الفئات |
| 24_measure.js | من اليسار: المنفردات بجانب العمود (teenAt) تُرصف من يسار حيّزها (والأعمدة على اليسار والمنفردات على اليمين كما |
| 24_measure.js | من اليسار: المنفردات المضغوطة: العمود الأول من الخمسة على اليسار |
| 24_measure.js | من اليسار: إطار العشرة يُملأ من اليسار، والصفّ الأعلى أولاً |
| 41_items_num.js | من اليسار: الصفّان المبعثران (layoutPts rows) |
| 41_items_num.js | من اليسار: صفوف الأشياء المعدودة (layoutPts) |
| 41_items_num.js | من اليسار: صفّ بطاقات الأرقام (cardRow) |
| 41_items_num.js | من اليسار: عددا القصة: الأول على اليسار كما يُقرأ |
| 49_u5_pattern.js | من اليسار: صفّ النمط (patRowAt): أوّله على اليسار (xR هنا طرف البداية) |
| 49_u5_pattern.js | من اليسار: بطاقة صفّ النمط |
| 49_u5_pattern.js | من اليسار: شريط الزينة |
| 49_u5_pattern.js | من اليسار: خيط السلسلة |
| 49_u5_pattern.js | من اليسار: عقدة الخيط عند أوّله |
| 49_u5_pattern.js | من اليسار: سهم «من هنا نبدأ» يشير إلى اليمين |
| 49_u5_pattern.js | من اليسار: حلقات الوحدات |
| 49_u5_pattern.js | من اليسار: حلقة الوحدة (patLoopAt) |
| 49_u5_pattern.js (×3) | من اليسار: صينية الخيارات تحت صفّ النمط |
| 22_chars.js | من اليسار: ضيوف الوحدة على بطاقتها (عرضها 200) |
| 41_items_num.js | من اليسار: مكعّبات الرفّ الأعلى |
| 41_items_num.js | من اليسار: مكعّبات الرفّ الأسفل |
| 43_items_place.js | من اليسار: خانات برنامج الروبوت: الأمر الأول على اليسار (أيقونات الأوامر نفسها لا تُقلب) |
| 44_items_u4.js | من اليسار: خيارات العدد عموداً ومنفردات |
| 44_items_u4.js | من اليسار: الإطارات الصغيرة لما سبق |
| 44_items_u4.js | من اليسار: العدّادات خارج الإطار (أكمل العشرة) |
| 44_items_u4.js | من اليسار: العدّادات خارج الإطار (الرجوع إلى العشرة) |
| 45_scenes.js | من اليسار: بطاقات الأرقام ٠–١٠ |
| 45_scenes.js | من اليسار: أزرار الأشكال في اللعب الحرّ |
| 45_scenes.js | من اليسار: بطاقات التذكّر في درس المراجعة |
| 45_scenes.js | من اليسار: أزرار المجسّمات في بناء البرج |
| 45_scenes.js | من اليسار: شارات العدّ من ١ إلى ٦ |
| 46_wrap.js | من اليسار: أبراج الختام تظهر من اليسار |
| 46_wrap.js | من اليسار: الجسر يُبنى من اليسار |
| 48_scenes_u4.js | من اليسار: المكعّبات على البساط: الحيّز نفسه، والأول على اليسار |
| 48_scenes_u4.js | من اليسار: صفّا العدّادات في «عدّ الكلّ» |
| 48_scenes_u4.js | من اليسار: ركّاب الحافلة خارج الإطار |
| 48_scenes_u4.js | من اليسار: العدّادات خارج الإطار (فوضى تأخذ أكثر) |
| 48_scenes_u4.js | من اليسار: والعدّاد الزائد يلحق بآخر الصفّ |
| 49_m2_r_len.js | من اليسار: جدول الوحدات |
| 49_m2_r_len.js | من اليسار: تذكّر الوحدات |
| 49_m3_0_dec4b.js | من اليسار: قطع الأطوال صفٌّ من اليسار |
| 49_u5_pattern.js | من اليسار: الإيقاع يُكتب من اليسار |
| 49_u5_pattern.js | من اليسار: بلاط الختام يظهر من اليسار |
| 62_workshop.js | من اليسار: ضيوف الورشة |
| 62_workshop.js | من اليسار: قطع الورشة |
| 63_cubes.js | من اليسار: الشبكات المكتشفة على رفّها (6–232) من اليسار |
| 70_review.js | من اليسار: دروس المراجعة |
| 49_m4_c_proof.js | رموز: pfLetters يبدّل حروف النقاط اللاتينية في جمل البرهان المترجمة (وأداة التنكير «A» لا تُمسّ)، وبحرفٍ كبير  |
| 49_m4_c_proof.js | رموز: بطاقة المستوى الثاني تُقسم عند الفاصلة اللاتينية |
| 49_m4_d_cong4b.js | رموز: الضلع الثالث المعلوم «AC = 5» بلا مسافة بين حرفيه |
| 49_m4_f_coord4.js | رموز: المعادلة y = mx + b من اليسار |
| 49_m4_j_xf9.js | رموز: قاعدة التحويل تبدأ من اليسار |
| 49_m4_j_xf9.js | رموز: كل رمزٍ في موضعه من اليسار، والسهم المرسوم إلى اليمين |
| 49_m4_j_xf9.js | رموز: والقوسان لا ينعكسان |
| 49_m3_f_xf.js | رموز: رؤوس المثلث متلاصقة «ABC» |
| 49_m3_f_xf.js | رموز: عبارة التطابق من اليسار: المثلث ورؤوسه، ثم ≅، ثم صورته |
| 49_m2_lines2_cross.js | رموز: تعبير الرموز يبدأ من اليسار |
| 49_m2_lines2_cross.js | رموز: موضع كل رمز |
| 49_m2_lines2_cross.js | رموز: والتالي على يمينه |
| 49_m4_i_trig.js | رموز: الدالة المثلثية من اليسار |
| 49_m4_b_pre.js | رموز: «sin 30° = ?» من اليسار |

ووحدات src/en/*.js تُحقن في مواضعها بترتيب أسماء الملفات: 03_en_terms.js (عرض المصطلح)، و11_en_speech.js (النطق بثلاث لغات، يحلّ محلّ pickVoice وvoiceState وspeakNow وfillBubble)، و20_en_icons.js (الأيقونات ذات الاتجاه). وبادئة التخزين hp_ ← mo_ في الشيفرة الإنجليزية كلها.

## منطقٌ عربي له بديل (src/en) (31)

| الملف:السطر | النص | ملاحظة |
|---|---|---|
| 00_core.js:110 | `/[ً-ْٰ]/g` | plain(): يحذف التشكيل؛ لا تشكيل في الإنجليزية فلا يغيّر شيئاً، ويبقى لما لم يُترجم في المسودّة |
| 01_store.js:193 | `٠١٢٣٤٥٦٧٨٩` | جدول الأرقام المشرقية (DG وMS وfmt.parse): الأرقام غربية دائماً في الإنجليزية (رقعة SET.digits = 'west')، فالج |
| 01_store.js:198 | `$1٫` | الفاصلة العشرية المشرقية في MS: لا تعمل مع الأرقام الغربية |
| 01_store.js:198 | `٠١٢٣٤٥٦٧٨٩` | جدول الأرقام المشرقية (DG وMS وfmt.parse): الأرقام غربية دائماً في الإنجليزية (رقعة SET.digits = 'west')، فالج |
| 01_store.js:198 | `\u2063٢` | الأسّ المشرقي في MS (supRaise): لا يعمل مع الأرقام الغربية |
| 01_store.js:198 | `\u2063٣` | الأسّ المشرقي في MS (supRaise): لا يعمل مع الأرقام الغربية |
| 01_store.js:200 | `/[\u0621-\u064A](?![^\u2067\u2069]*\u2069)/` | تعبير نمطي بحروف عربية |
| 01_store.js:202 | `/[\u0621-\u064A](?![^\u2067\u2069]*\u2069)/` | تعبير نمطي بحروف عربية |
| 01_store.js:209 | `/[٠-٩]/g` | قراءة الأرقام المشرقية (fmt.parse، وبرهان م4): قراءة إدخالٍ أو تحويل؛ لا يضرّ مع الغربية |
| 01_store.js:209 | `٠١٢٣٤٥٦٧٨٩` | جدول الأرقام المشرقية (DG وMS وfmt.parse): الأرقام غربية دائماً في الإنجليزية (رقعة SET.digits = 'west')، فالج |
| 01_store.js:209 | `/[۰-۹]/g` | قراءة الأرقام الفارسية في fmt.parse: تبقى |
| 01_store.js:209 | `۰۱۲۳۴۵۶۷۸۹` | الأرقام الفارسية في fmt.parse (لوحات أندرويد): قراءة إدخالٍ، تبقى |
| 10_speech.js:115 | `/[.!؟?:،…]$/` | hiliter: وقفة الترقيم في تقدير زمن الكلمة؛ فيه الترقيم اللاتيني أيضاً |
| 10_speech.js:119 | `/[.!؟?:،…«»]/g` | hiliter/named: حذف الترقيم قبل مطابقة الكلمة بالمشهد؛ يعمل باللاتيني |
| 10_speech.js:119 | `/^(و\|ف\|ب\|ل\|ك)?(ال)?/` | named(): حذف أدوات العربية قبل مطابقة الكلمة بما في المشهد؛ لا يطابق الإنجليزية فلا يضرّ (والإنجليزية تُطابَق  |
| 10_speech.js:120 | `/^(ال)/` | named(): «ال» من aria-label؛ لا يطابق الإنجليزية فلا يضرّ |
| 10_speech.js:161 | `/([.!؟?:،…])\s+/g` | speakNow العربي: تقسيم الجملة؛ في الإنجليزية مقاطع 11_en_speech.js بتعبيرها |
| 25_ui.js:32 | `/[\u0621-\u064A](?![^\u2067\u2069]*\u2069)/` | تعبير نمطي بحروف عربية |
| 25_ui.js:34 | `/[\u0621-\u064A](?![^\u2067\u2069]*\u2069)/` | تعبير نمطي بحروف عربية |
| 25_ui.js:35 | `/[\u0621-\u064A](?![^\u2067\u2069]*\u2069)/` | تعبير نمطي بحروف عربية |
| 25_ui.js:63 | `/\u2063[٢٣]/` | supRaise: الأسّ المشرقي؛ لا يعمل مع الغربية |
| 49_m2_r_len.js:60 | `/[\u0621-\u064A](?![^\u2067\u2069]*\u2069)/` | تعبير نمطي بحروف عربية |
| 49_m2_r_len.js:62 | `/[\u064B-\u0652\u0670]/g` | المسطرة (49_m2_r_len): حذف التشكيل قبل قياس النص؛ لا يضرّ |
| 49_m3_e_coord.js:11 | `/[\u0621-\u064A](?![^\u2067\u2069]*\u2069)/` | تعبير نمطي بحروف عربية |
| 49_m4_c_proof4b.js:66 | `/[٠-٩]/g` | قراءة الأرقام المشرقية (fmt.parse، وبرهان م4): قراءة إدخالٍ أو تحويل؛ لا يضرّ مع الغربية |
| 49_m4_c_proof4b.js:66 | `٠١٢٣٤٥٦٧٨٩` | جدول الأرقام المشرقية (DG وMS وfmt.parse): الأرقام غربية دائماً في الإنجليزية (رقعة SET.digits = 'west')، فالج |
| 49_m4_c_proof4b.js:69 | `/[٠-٩]/g` | قراءة الأرقام المشرقية (fmt.parse، وبرهان م4): قراءة إدخالٍ أو تحويل؛ لا يضرّ مع الغربية |
| 49_m4_c_proof4b.js:69 | `٠١٢٣٤٥٦٧٨٩` | جدول الأرقام المشرقية (DG وMS وfmt.parse): الأرقام غربية دائماً في الإنجليزية (رقعة SET.digits = 'west')، فالج |
| 75_digits.js:5 | `٠١٢٣٤٥٦٧٨٩` | جدول الأرقام المشرقية (DG وMS وfmt.parse): الأرقام غربية دائماً في الإنجليزية (رقعة SET.digits = 'west')، فالج |
| 75_digits.js:6 | `١٢٣` | نصّ زرّ «أرقامي» بالمشرقية: الزرّ مخفيّ في الإنجليزية (رقعة 75_digits.js) |
| 80_home.js:138 | `/[0-9٠-٩]/` | الخريطة: حذف الأرقام من الرسوم قبل «أرقام الواحة»؛ يعمل بالغربية |

## رمز نقطة أو مجهول (يُبدَّل آلياً من i18n/en/letters.json) (193)

| الملف:السطر | النص | ملاحظة |
|---|---|---|
| 49_m2_lines.js:8 | `أ` | → A |
| 49_m2_lines.js:8 | `ب` | → B |
| 49_m2_lines.js:8 | `ج` | → C |
| 49_m2_lines.js:8 | `د` | → D |
| 49_m2_lines.js:8 | `هـ` | → E |
| 49_m2_lines.js:8 | `م` | → M |
| 49_m2_lines.js:8 | `و` | → F |
| 49_m2_lines.js:8 | `ل` | → L |
| 49_m2_u_comp.js:77 | `ن` | → N |
| 49_m2_u_comp.js:113 | `ج` | → C |
| 49_m4_c_proof.js:26 | `أ` | → A |
| 49_m4_c_proof.js:26 | `ب` | → B |
| 49_m4_c_proof.js:26 | `ج` | → C |
| 49_m4_c_proof.js:26 | `د` | → D |
| 49_m4_c_proof.js:26 | `هـ` | → E |
| 49_m4_c_proof.js:26 | `و` | → F |
| 49_m4_c_proof.js:26 | `ل` | → L |
| 49_m4_c_proof.js:26 | `م` | → M |
| 49_m4_c_proof.js:26 | `ن` | → N |
| 49_m4_c_proof.js:26 | `س` | → x |
| 49_m4_c_proof.js:26 | `ص` | → y |
| 49_m4_c_proof.js:26 | `ع` | → z |
| 49_m4_c_proof.js:26 | `ف` | → P |
| 49_m4_c_proof.js:26 | `ق` | → Q |
| 49_m4_c_proof.js:26 | `ر` | → R |
| 49_m4_c_proof.js:27 | `ح` | → H |
| 49_m4_c_proof.js:27 | `ط` | → I |
| 49_m4_c_proof.js:27 | `ي` | → J |
| 49_m4_c_proof.js:27 | `ك` | → K |
| 49_m4_c_proof.js:27 | `ش` | → S |
| 49_m4_c_proof.js:27 | `ت` | → T |
| 49_m4_c_proof.js:27 | `ث` | → V |
| 49_m4_c_proof.js:27 | `خ` | → W |
| 49_m4_c_proof.js:27 | `ز` | → G |
| 49_m4_c_proof.js:28 | `أ` | → A |
| 49_m4_c_proof.js:28 | `ب` | → B |
| 49_m4_c_proof.js:28 | `ج` | → C |
| 49_m4_c_proof.js:28 | `د` | → D |
| 49_m4_c_proof.js:28 | `هـ` | → E |
| 49_m4_c_proof.js:28 | `و` | → F |
| 49_m4_c_proof.js:28 | `س` | → x |
| 49_m4_c_proof.js:28 | `ص` | → y |
| 49_m4_c_proof.js:28 | `ع` | → z |
| 49_m4_c_proof.js:33 | `أ` | → A |
| 49_m4_c_proof.js:33 | `ش` | → S |
| 49_m4_c_proof.js:33 | `ب` | → B |
| 49_m4_c_proof.js:33 | `ض` | → U |
| 49_m4_c_proof.js:33 | `ج` | → C |
| 49_m4_c_proof.js:33 | `ع` | → z |
| 49_m4_c_proof.js:33 | `د` | → D |
| 49_m4_c_proof.js:33 | `ل` | → L |
| 49_m4_c_proof.js:33 | `م` | → M |
| 49_m4_c_proof.js:33 | `ك` | → K |
| 49_m4_c_proof.js:33 | `ن` | → N |
| 49_m4_c_proof.js:33 | `ط` | → I |
| 49_m4_c_proof.js:33 | `ر` | → R |
| 49_m4_c_proof.js:33 | `ح` | → H |
| 49_m4_c_proof.js:33 | `ق` | → Q |
| 49_m4_c_proof.js:33 | `ف` | → P |
| 49_m4_c_proof.js:33 | `و` | → F |
| 49_m4_c_proof.js:33 | `ز` | → G |
| 49_m4_c_proof.js:34 | `أ` | → A |
| 49_m4_c_proof.js:34 | `ل` | → L |
| 49_m4_c_proof.js:34 | `ب` | → B |
| 49_m4_c_proof.js:34 | `ك` | → K |
| 49_m4_c_proof.js:34 | `ج` | → C |
| 49_m4_c_proof.js:34 | `ط` | → I |
| 49_m4_c_proof.js:34 | `د` | → D |
| 49_m4_c_proof.js:34 | `ي` | → J |
| 49_m4_c_proof.js:34 | `م` | → M |
| 49_m4_c_proof.js:34 | `ف` | → P |
| 49_m4_c_proof.js:34 | `ن` | → N |
| 49_m4_c_proof.js:34 | `ش` | → S |
| 49_m4_c_proof.js:34 | `ر` | → R |
| 49_m4_c_proof.js:34 | `ع` | → z |
| 49_m4_c_proof.js:34 | `ق` | → Q |
| 49_m4_c_proof.js:34 | `ض` | → U |
| 49_m4_c_proof.js:34 | `و` | → F |
| 49_m4_c_proof.js:34 | `ح` | → H |
| 49_m4_c_proof.js:35 | `أ` | → A |
| 49_m4_c_proof.js:35 | `ف` | → P |
| 49_m4_c_proof.js:35 | `ب` | → B |
| 49_m4_c_proof.js:35 | `ح` | → H |
| 49_m4_c_proof.js:35 | `ج` | → C |
| 49_m4_c_proof.js:35 | `ك` | → K |
| 49_m4_c_proof.js:35 | `د` | → D |
| 49_m4_c_proof.js:35 | `ط` | → I |
| 49_m4_c_proof.js:35 | `م` | → M |
| 49_m4_c_proof.js:35 | `ش` | → S |
| 49_m4_c_proof.js:35 | `ن` | → N |
| 49_m4_c_proof.js:35 | `ل` | → L |
| 49_m4_c_proof.js:35 | `ر` | → R |
| 49_m4_c_proof.js:35 | `ض` | → U |
| 49_m4_c_proof.js:35 | `ق` | → Q |
| 49_m4_c_proof.js:35 | `ع` | → z |
| 49_m4_c_proof.js:35 | `و` | → F |
| 49_m4_c_proof.js:35 | `ي` | → J |
| 49_m4_c_proof.js:36 | `أ` | → A |
| 49_m4_c_proof.js:36 | `ع` | → z |
| 49_m4_c_proof.js:36 | `ب` | → B |
| 49_m4_c_proof.js:36 | `ل` | → L |
| 49_m4_c_proof.js:36 | `ج` | → C |
| 49_m4_c_proof.js:36 | `ش` | → S |
| 49_m4_c_proof.js:36 | `د` | → D |
| 49_m4_c_proof.js:36 | `ح` | → H |
| 49_m4_c_proof.js:36 | `م` | → M |
| 49_m4_c_proof.js:36 | `ض` | → U |
| 49_m4_c_proof.js:36 | `ن` | → N |
| 49_m4_c_proof.js:36 | `ك` | → K |
| 49_m4_c_proof.js:36 | `ر` | → R |
| 49_m4_c_proof.js:36 | `ف` | → P |
| 49_m4_c_proof.js:36 | `ق` | → Q |
| 49_m4_c_proof.js:36 | `ط` | → I |
| 49_m4_c_proof.js:36 | `و` | → F |
| 49_m4_c_proof.js:36 | `ه` | → E |
| 49_m4_d_cong.js:126 | `أ` | → A |
| 49_m4_d_cong.js:126 | `ب` | → B |
| 49_m4_d_cong.js:126 | `ج` | → C |
| 49_m4_d_cong.js:126 | `د` | → D |
| 49_m4_d_cong.js:126 | `م` | → M |
| 49_m4_d_cong.js:126 | `م` | → M |
| 49_m4_d_cong.js:155 | `س` | → x |
| 49_m4_d_cong4b.js:94 | `ب` | → B |
| 49_m4_d_cong4b.js:94 | `أ` | → A |
| 49_m4_d_cong4b.js:94 | `أ` | → A |
| 49_m4_d_cong4b.js:94 | `ب` | → B |
| 49_m4_e_pyth.js:38 | `ن` | → N |
| 49_m4_e_pyth.js:38 | `ق` | → Q |
| 49_m4_e_pyth.js:38 | `ر` | → R |
| 49_m4_e_pyth.js:100 | `أ` | → A |
| 49_m4_e_pyth.js:100 | `ب` | → B |
| 49_m4_e_pyth.js:100 | `ج` | → C |
| 49_m4_e_pyth.js:104 | `ن` | → N |
| 49_m4_e_pyth.js:104 | `ق` | → Q |
| 49_m4_e_pyth.js:104 | `ر` | → R |
| 49_m4_e_pyth4b.js:122 | `ق` | → Q |
| 49_m4_g_circ4.js:40 | `م` | → M |
| 49_m4_g_circ4.js:75 | `م` | → M |
| 49_m4_g_circ4.js:76 | `ت` | → T |
| 49_m4_g_circ4.js:76 | `ن` | → N |
| 49_m4_g_circ4.js:151 | `م` | → M |
| 49_m4_g_circ4.js:153 | `أ` | → A |
| 49_m4_g_circ4.js:153 | `ب` | → B |
| 49_m4_g_circ4.js:153 | `ج` | → C |
| 49_m4_g_circ4.js:156 | `ن` | → N |
| 49_m4_g_circ4.js:156 | `أ` | → A |
| 49_m4_g_circ4.js:156 | `ب` | → B |
| 49_m4_g_circ4.js:170 | `م` | → M |
| 49_m4_g_circ4.js:175 | `م` | → M |
| 49_m4_g_circ4.js:183 | `م` | → M |
| 49_m4_g_circ4.js:185 | `ت` | → T |
| 49_m4_g_circ4.js:187 | `ق` | → Q |
| 49_m4_g_circ4.js:190 | `م` | → M |
| 49_m4_g_circ4.js:190 | `ن` | → N |
| 49_m4_g_circ4b.js:32 | `م` | → M |
| 49_m4_g_circ4b.js:76 | `م` | → M |
| 49_m4_i_trig.js:51 | `ن` | → N |
| 49_m4_i_trig.js:64 | `أ` | → A |
| 49_m4_i_trig.js:64 | `ب` | → B |
| 49_m4_i_trig.js:64 | `م` | → M |
| 49_m4_i_trig.js:72 | `ن` | → N |
| 49_m4_i_trig.js:149 | `أ` | → A |
| 49_m4_i_trig.js:154 | `ن` | → N |
| 49_m4_i_trig.js:155 | `هـ` | → E |
| 49_m4_i_trig.js:155 | `و` | → F |
| 49_m4_i_trig.js:157 | `أ` | → A |
| 49_m4_i_trig.js:157 | `ب` | → B |
| 49_m4_i_trig.js:162 | `م` | → M |
| 49_m4_i_trig.js:162 | `ن` | → N |
| 49_m4_i_trig.js:167 | `ن` | → N |
| 49_m4_i_trig.js:168 | `أ` | → A |
| 49_m4_i_trig.js:168 | `ب` | → B |
| 49_m4_i_trig.js:170 | `ن` | → N |
| 49_m4_i_trig.js:257 | `أ` | → A |
| 49_m4_i_trig.js:257 | `ب` | → B |
| 49_m4_i_trig.js:272 | `ن` | → N |
| 49_m4_i_trig.js:334 | `أ` | → A |
| 49_m4_i_trig.js:334 | `ب` | → B |
| 49_m4_j_xf9.js:148 | `م` | → M |
| 49_m4_j_xf9.js:149 | `أ` | → A |
| 49_m4_j_xf9.js:149 | `أ’` | → A’ |
| 49_m4_j_xf9.js:448 | `م` | → M |
| 49_m4_j_xf9.js:448 | `أ` | → A |
| 49_m4_j_xf9.js:452 | `أ’` | → A’ |
| 49_u6_sym.js:41 | `ا` | → A |
| 49_u6_sym.js:41 | `ب` | → B |
| 49_u6_sym.js:41 | `ح` | → H |
| 49_u6_sym.js:41 | `و` | → F |
| 85_panel.js:8 | `سم` | → xM |
| 85_panel.js:79 | `سهل` | → xEL |
| 85_panel.js:79 | `صعب` | → yzB |
| 85_panel.js:113 | `بنت` | → BNT |
| 85_panel.js:113 | `ولد` | → FLD |

## صيغةٌ عربيُّها ترقيمٌ وحده (يُبدَّل آلياً: ؟ ، ٫ ← ? , .) (328)

| الملف:السطر | النص | ملاحظة |
|---|---|---|
| 10_speech.js:138 | `؟` | → ? |
| 22_chars.js:72 | `<text x="55" y="75" text-anchor="middle" font-size="30" font-weight="800" fill="${css('--muted')}" font-family` | → <text x="55" y="75" text-anchor="middle" font-size="30" font |
| 30_tools.js:162 | `؟` | → ? |
| 31_numtools.js:73 | `؟` | → ? |
| 31_numtools.js:78 | `؟` | → ? |
| 41_items_num.js:248 | `؟` | → ? |
| 45_scenes.js:121 | `؟` | → ? |
| 45_scenes.js:367 | `؟` | → ? |
| 48_scenes_u4.js:220 | `؟` | → ? |
| 49_m2_lines.js:116 | `${labelText('geoRight')} ${DG(r)}، ${labelText('geoUp')} ${DG(u)}` | → ${labelText('geoRight')} ${DG(r)}, ${labelText('geoUp')} ${D |
| 49_m2_lines3_angles.js:263 | `؟` | → ? |
| 49_m2_poly.js:150 | `٫` | → . |
| 49_m2_poly.js:457 | `${DG(r + 1)}، ${DG(u + 1)}` | → ${DG(r + 1)}, ${DG(u + 1)} |
| 49_m2_poly.js:549 | `٫` | → . |
| 49_m2_q_axes.js:205 | `${DG(r)}، ${DG(u)}` | → ${DG(r)}, ${DG(u)} |
| 49_m2_q_axes.js:360 | `${DG(r + 1)}، ${DG(q + 1)}` | → ${DG(r + 1)}, ${DG(q + 1)} |
| 49_m2_r_len.js:110 | `${item.start + item.len} − ${item.start} = ؟` | → ${item.start + item.len} − ${item.start} = ? |
| 49_m2_r_len.js:124 | `؟ ` | → ?  |
| 49_m2_r_len.js:144 | `؟` | → ? |
| 49_m2_r_len.js:145 | `؟ ` | → ?  |
| 49_m2_r_len.js:164 | `؟` | → ? |
| 49_m2_r_len.js:234 | `؟` | → ? |
| 49_m2_r_len.js:234 | `؟` | → ? |
| 49_m2_s_area.js:43 | `؟` | → ? |
| 49_m2_s_area.js:55 | `؟` | → ? |
| 49_m2_s_area.js:55 | `؟` | → ? |
| 49_m2_s_area.js:112 | `؟ + ؟ + ؟ + ؟ = ${item.P}` | → ? + ? + ? + ? = ${item.P} |
| 49_m2_s_area.js:112 | `${item.l} + ؟ + ${item.l} + ؟ = ${item.P}` | → ${item.l} + ? + ${item.l} + ? = ${item.P} |
| 49_m2_s_area.js:145 | `${item.l} × ؟ = ${item.A}` | → ${item.l} × ? = ${item.A} |
| 49_m2_s_area.js:215 | `2 × (${item.w} + ${item.h}) = ؟` | → 2 × (${item.w} + ${item.h}) = ? |
| 49_m2_s_area.js:219 | `${item.w} + ${item.h} + ${item.w} + ${item.h} = ؟` | → ${item.w} + ${item.h} + ${item.w} + ${item.h} = ? |
| 49_m2_s_area.js:242 | `${w} × ${h} = ؟` | → ${w} × ${h} = ? |
| 49_m2_s_area.js:259 | `2 × (${w} + ${h}) = ؟` | → 2 × (${w} + ${h}) = ? |
| 49_m2_s_area.js:259 | `${w} × ${h} = ؟` | → ${w} × ${h} = ? |
| 49_m2_s_area.js:404 | `${item.w} + ${item.h} + ${item.w} + ${item.h} = ؟` | → ${item.w} + ${item.h} + ${item.w} + ${item.h} = ? |
| 49_m2_t_frac.js:119 | ` ؟` | →  ? |
| 49_m2_t_frac.js:205 | `؟/` | → ?/ |
| 49_m2_t_frac.js:268 | `${DG(item.n)} ÷ ${DG(item.f[1])} = ؟` | → ${DG(item.n)} ÷ ${DG(item.f[1])} = ? |
| 49_m2_t_frac.js:390 | `${CK.W * CK.H} ÷ ${item.n} = ؟` | → ${CK.W * CK.H} ÷ ${item.n} = ? |
| 49_m2_u_comp.js:140 | `${DG(r)}، ${DG(u)}` | → ${DG(r)}, ${DG(u)} |
| 49_m2_u_comp.js:179 | `${item.d} ÷ 2 = ؟` | → ${item.d} ÷ 2 = ? |
| 49_m2_v_calc.js:17 | `؟` | → ? |
| 49_m2_v_calc.js:49 | `؟` | → ? |
| 49_m2_v_calc.js:51 | `،` | → , |
| 49_m2_v_calc.js:51 | `؟` | → ? |
| 49_m3_0_dec.js:43 | `= ؟` | → = ? |
| 49_m3_0_dec.js:118 | `${decFmt(item.a[0], item.a[1] === 'dcm' ? 1 : 0)} ${sg} ${decFmt(item.b[0], item.b[1] === 'dcm' ? 1 : 0)} = ؟` | → ${decFmt(item.a[0], item.a[1] === 'dcm' ? 1 : 0)} ${sg} ${de |
| 49_m3_0_dec.js:158 | `1 ${U_('m')} = ؟ ${U_('cm')}` | → 1 ${U_('m')} = ? ${U_('cm')} |
| 49_m3_0_dec.js:169 | `${f(a)} ${sg} ${f(b)} = ؟ ${uu}` | → ${f(a)} ${sg} ${f(b)} = ? ${uu} |
| 49_m3_0_dec4b.js:99 | `${item.fence} − ${item.fixed} = ؟ ${U_('cm')}` | → ${item.fence} − ${item.fixed} = ? ${U_('cm')} |
| 49_m3_0_dec4b.js:118 | ` = ؟` | →  = ? |
| 49_m3_a_angsum.js:18 | `؟` | → ? |
| 49_m3_a_angsum.js:74 | `${180 - a} − ${b} = ؟` | → ${180 - a} − ${b} = ? |
| 49_m3_a_angsum.js:84 | `180 − ${item.a} − ${item.b} = ؟` | → 180 − ${item.a} − ${item.b} = ? |
| 49_m3_a_angsum.js:88 | `${item.a} + ${item.b} + ؟ = 180` | → ${item.a} + ${item.b} + ? = 180 |
| 49_m3_a_angsum.js:97 | `${item.degs.join(' + ')} = ؟` | → ${item.degs.join(' + ')} = ? |
| 49_m3_a_angsum.js:145 | `؟` | → ? |
| 49_m3_a_angsum.js:193 | `360 − ${item.degs.join(' − ')} = ؟` | → 360 − ${item.degs.join(' − ')} = ? |
| 49_m3_a_angsum.js:197 | `${item.degs.join(' + ')} + ؟ = 360` | → ${item.degs.join(' + ')} + ? = 360 |
| 49_m3_a_angsum.js:285 | `(180 − ${item.apex}) ÷ 2 = ؟` | → (180 − ${item.apex}) ÷ 2 = ? |
| 49_m3_a_angsum.js:285 | `180 − ${item.base} − ${item.base} = ؟` | → 180 − ${item.base} − ${item.base} = ? |
| 49_m3_a_angsum4b.js:23 | `؟` | → ? |
| 49_m3_a_angsum4b.js:50 | `؟` | → ? |
| 49_m3_a_angsum4b.js:52 | `180 − 90 − ${G.b} = ؟` | → 180 − 90 − ${G.b} = ? |
| 49_m3_a_angsum4b.js:52 | `180 − ${G.a} − ${G.b} = ؟` | → 180 − ${G.a} − ${G.b} = ? |
| 49_m3_a_angsum4b.js:65 | `؟` | → ? |
| 49_m3_a_angsum4b.js:109 | `360 − ${item.known.join(' − ')} = ؟` | → 360 − ${item.known.join(' − ')} = ? |
| 49_m3_a_angsum4b.js:121 | `${item.known.join(' + ')} + ؟ = 360` | → ${item.known.join(' + ')} + ? = 360 |
| 49_m3_b_diag.js:158 | `${item.ang} ÷ 2 = ؟` | → ${item.ang} ÷ 2 = ? |
| 49_m3_b_diag.js:158 | `180 − ${item.ang} = ؟` | → 180 − ${item.ang} = ? |
| 49_m3_b_diag4b.js:27 | `؟` | → ? |
| 49_m3_b_diag4b.js:78 | `، ` | → ,  |
| 49_m3_c_height.js:100 | `2 × (${item.b} + ${item.s}) = ؟` | → 2 × (${item.b} + ${item.s}) = ? |
| 49_m3_c_height.js:100 | `${item.b} × ${item.h} = ؟` | → ${item.b} × ${item.h} = ? |
| 49_m3_c_height.js:121 | `${item.b} × ${item.h} ÷ 2 = ؟` | → ${item.b} × ${item.h} ÷ 2 = ? |
| 49_m3_c_height.js:138 | `؟` | → ? |
| 49_m3_c_height.js:139 | `؟` | → ? |
| 49_m3_c_height.js:141 | `2 × ${item.A} ÷ ${item.v} = ؟` | → 2 × ${item.A} ÷ ${item.v} = ? |
| 49_m3_c_height.js:141 | `${item.A} ÷ ${item.v} = ؟` | → ${item.A} ÷ ${item.v} = ? |
| 49_m3_c_height.js:238 | `؟` | → ? |
| 49_m3_c_height.js:240 | `؟` | → ? |
| 49_m3_c_height4b.js:146 | `${item.b} × ${item.h} = ؟` | → ${item.b} × ${item.h} = ? |
| 49_m3_c_height4b.js:146 | `2 × (${item.b} + ${item.s}) = ؟` | → 2 × (${item.b} + ${item.s}) = ? |
| 49_m3_c_height4b.js:190 | `${item.b} × ${item.h} ÷ 2 = ؟` | → ${item.b} × ${item.h} ÷ 2 = ? |
| 49_m3_c_height4b.js:232 | `${item.B} × ${item.H} ÷ 2 = ؟` | → ${item.B} × ${item.H} ÷ 2 = ? |
| 49_m3_c_height4b.js:232 | `${item.B} × ${item.H} = ؟` | → ${item.B} × ${item.H} = ? |
| 49_m3_d_area2.js:53 | `${item.a} + ${item.b} + ${item.legs[0]} + ${item.legs[1]} = ؟` | → ${item.a} + ${item.b} + ${item.legs[0]} + ${item.legs[1]} =  |
| 49_m3_d_area2.js:53 | `(${item.a} + ${item.b}) × ${item.h} ÷ 2 = ؟` | → (${item.a} + ${item.b}) × ${item.h} ÷ 2 = ? |
| 49_m3_d_area2.js:100 | `${item.p} × ${item.r} ÷ 2 = ؟` | → ${item.p} × ${item.r} ÷ 2 = ? |
| 49_m3_d_area2.js:234 | `؟ ` | → ?  |
| 49_m3_d_area2.js:259 | `؟` | → ? |
| 49_m3_d_area2.js:280 | `${item.A} × 4 = ؟` | → ${item.A} × 4 = ? |
| 49_m3_d_area2.js:298 | `؟` | → ? |
| 49_m3_d_area2.js:365 | `1 ${labelText('arM2')} = 100 ${labelText('arCm2')} ؟` | → 1 ${labelText('arM2')} = 100 ${labelText('arCm2')} ? |
| 49_m3_d_area2.js:369 | `؟` | → ? |
| 49_m3_d_area4b.js:56 | `${farmEq(item)} = ؟` | → ${farmEq(item)} = ? |
| 49_m3_d_area4b.js:135 | `${planPartEq(item)} = ؟` | → ${planPartEq(item)} = ? |
| 49_m3_d_area4b.js:140 | `${item.RA} + ${item.PA} = ؟` | → ${item.RA} + ${item.PA} = ? |
| 49_m3_d_area4b.js:172 | `؟` | → ? |
| 49_m3_d_area4b.js:172 | `؟` | → ? |
| 49_m3_d_area4b.js:179 | `${item.room[0]} × ${item.room[1]} = ؟` | → ${item.room[0]} × ${item.room[1]} = ? |
| 49_m3_d_area4b.js:189 | `${item.v} ${item.op === 'mul' ? '×' : '÷'} 10000 = ؟` | → ${item.v} ${item.op === 'mul' ? '×' : '÷'} 10000 = ? |
| 49_m3_e_coord.js:12 | `\u2067(${x} ، ${y})\u2069` | → \u2067(${x}, ${y})\u2069 |
| 49_m3_e_coord.js:12 | `\u202D(${x} ، ${y})\u202C` | → \u202D(${x}, ${y})\u202C |
| 49_m3_e_coord.js:28 | `(${x} ، ${y})` | → (${x}, ${y}) |
| 49_m3_e_coord.js:44 | `(${x} ، ${y})` | → (${x}, ${y}) |
| 49_m3_e_coord.js:86 | `${labelText('coRight')} ${x}، ${labelText('coUp')} ${y}` | → ${labelText('coRight')} ${x}, ${labelText('coUp')} ${y} |
| 49_m3_e_coord.js:178 | `${labelText('coRight')} ${x}، ${labelText('coUp')} ${y}` | → ${labelText('coRight')} ${x}, ${labelText('coUp')} ${y} |
| 49_m3_e_coord.js:201 | `${item.w} × ${item.h} ÷ 2 = ؟` | → ${item.w} × ${item.h} ÷ 2 = ? |
| 49_m3_e_coord4b.js:67 | `؟` | → ? |
| 49_m3_e_coord4b.js:67 | `؟` | → ? |
| 49_m3_e_coord4b.js:106 | `${Math.max(item.A, item.B)} − ${Math.min(item.A, item.B)} = ؟` | → ${Math.max(item.A, item.B)} − ${Math.min(item.A, item.B)} =  |
| 49_m3_e_coord4b.js:136 | `${labelText('coRight')} ${x}، ${labelText('coUp')} ${y}` | → ${labelText('coRight')} ${x}, ${labelText('coUp')} ${y} |
| 49_m3_f_xf.js:70 | `، ` | → ,  |
| 49_m3_f_xf.js:96 | `${labelText('coRight')} ${x}، ${labelText('coUp')} ${y}` | → ${labelText('coRight')} ${x}, ${labelText('coUp')} ${y} |
| 49_m3_f_xf.js:296 | `؟` | → ? |
| 49_m3_f_xf4b.js:121 | `${labelText('coRight')} ${d[0]}، ${labelText('coUp')} ${d[1]}` | → ${labelText('coRight')} ${d[0]}, ${labelText('coUp')} ${d[1] |
| 49_m3_g_circ.js:65 | `؟` | → ? |
| 49_m3_g_circ.js:70 | `${item.v} ÷ 3.14 = ؟ × ؟` | → ${item.v} ÷ 3.14 = ? × ? |
| 49_m3_g_circ.js:118 | `${item.len} ÷ ${item.d} = ؟` | → ${item.len} ÷ ${item.d} = ? |
| 49_m3_g_circ.js:118 | `3.14 × ${item.d} = ؟` | → 3.14 × ${item.d} = ? |
| 49_m3_g_circ.js:140 | `3.14 × ${item.r} × ${item.r} = ؟` | → 3.14 × ${item.r} × ${item.r} = ? |
| 49_m3_h_solid.js:105 | `${item.w} ، ${item.h} ، ${item.d}` | → ${item.w}, ${item.h}, ${item.d} |
| 49_m3_h_solid.js:189 | `2 × (${item.w} × ${item.h} + ${item.w} × ${item.d} + ${item.h} × ${item.d}) = ؟` | → 2 × (${item.w} × ${item.h} + ${item.w} × ${item.d} + ${item. |
| 49_m3_h_solid.js:279 | `6 × 3 ، 4 × 3 ، 6 × 4` | → 6 × 3, 4 × 3, 6 × 4 |
| 49_m3_h_solid4b.js:50 | `؟` | → ? |
| 49_m3_i_vol.js:32 | `${item.w} × ${item.d} = ؟` | → ${item.w} × ${item.d} = ? |
| 49_m3_i_vol.js:61 | `${item.w} × ${item.d} × ${item.h} = ؟` | → ${item.w} × ${item.d} × ${item.h} = ? |
| 49_m3_i_vol.js:90 | `؟ × ؟ × ؟ = ${item.v}` | → ? × ? × ? = ${item.v} |
| 49_m3_i_vol.js:110 | `؟` | → ? |
| 49_m3_i_vol.js:119 | `3 × 2 = 6 ، 6 × 4 = 24` | → 3 × 2 = 6, 6 × 4 = 24 |
| 49_m3_i_vol.js:123 | `5 × 4 = 20 ، 20 × 3 = 60` | → 5 × 4 = 20, 20 × 3 = 60 |
| 49_m3_i_vol.js:138 | `5 × 4 × 6 ، 10 × 3 × 4` | → 5 × 4 × 6, 10 × 3 × 4 |
| 49_m3_i_vol4b.js:18 | `${MS(String(w))} × ${MS(String(d))} = ؟` | → ${MS(String(w))} × ${MS(String(d))} = ? |
| 49_m3_i_vol4b.js:18 | `${MS(String(w * d))} × ${MS(String(h))} = ؟` | → ${MS(String(w * d))} × ${MS(String(h))} = ? |
| 49_m3_i_vol4b.js:55 | `${MS(String(w * d))} × ${MS(String(h))} = ؟` | → ${MS(String(w * d))} × ${MS(String(h))} = ? |
| 49_m3_i_vol4b.js:87 | `${MS(String(b[0]))} × ${MS(String(b[1]))} × ${MS(String(b[2]))} = ؟` | → ${MS(String(b[0]))} × ${MS(String(b[1]))} × ${MS(String(b[2] |
| 49_m3_j_ratio.js:25 | `؟` | → ? |
| 49_m3_j_ratio.js:32 | `× ؟` | → × ? |
| 49_m3_j_ratio.js:40 | `؟` | → ? |
| 49_m3_j_ratio.js:40 | `؟` | → ? |
| 49_m3_j_ratio.js:41 | `${a} ${k} = ${c} ، ${b} ${k} = ؟` | → ${a} ${k} = ${c}, ${b} ${k} = ? |
| 49_m3_j_ratio.js:41 | `${b} ${k} = ${d} ، ${a} ${k} = ؟` | → ${b} ${k} = ${d}, ${a} ${k} = ? |
| 49_m3_j_ratio.js:54 | `${a} × ${k} = ${A} ، ${b} × ${k} = ${b * k}` | → ${a} × ${k} = ${A}, ${b} × ${k} = ${b * k} |
| 49_m3_j_ratio.js:59 | `؟` | → ? |
| 49_m3_j_ratio.js:59 | `= ؟` | → = ? |
| 49_m3_j_ratio.js:96 | `${item.a} × ${item.k} ، ${item.b} × ${item.k}` | → ${item.a} × ${item.k}, ${item.b} × ${item.k} |
| 49_m3_j_ratio.js:194 | `${item.n} × ${item.k} = ؟` | → ${item.n} × ${item.k} = ? |
| 49_m3_j_ratio.js:194 | `${item.n} ÷ ${item.k} = ؟` | → ${item.n} ÷ ${item.k} = ? |
| 49_m3_j_ratio.js:217 | `${item.n} ÷ ${item.k} = ؟` | → ${item.n} ÷ ${item.k} = ? |
| 49_m3_j_ratio.js:238 | `${item.a} ÷ ${item.k} ، ${item.b} ÷ ${item.k}` | → ${item.a} ÷ ${item.k}, ${item.b} ÷ ${item.k} |
| 49_m3_j_ratio.js:242 | `${item.a} ÷ ${item.k} = ${w} ، ${item.b} ÷ ${item.k} = ${h}` | → ${item.a} ÷ ${item.k} = ${w}, ${item.b} ÷ ${item.k} = ${h} |
| 49_m3_j_ratio.js:281 | `${MS('4')} ${labelText('enSqFew')}؟` | → ${MS('4')} ${labelText('enSqFew')}? |
| 49_m3_j_ratio4b.js:29 | `؟` | → ? |
| 49_m3_j_ratio4b.js:52 | `${MS(String(z))} × ؟ = ${MS(String(c))}` | → ${MS(String(z))} × ? = ${MS(String(c))} |
| 49_m3_j_ratio4b.js:68 | `${MS(String(item.b))} ÷ ${MS(String(item.g))} = ؟` | → ${MS(String(item.b))} ÷ ${MS(String(item.g))} = ? |
| 49_m3_j_ratio4b.js:132 | `${MS(String(a * k))} ÷ ${MS(String(a))} = ؟` | → ${MS(String(a * k))} ÷ ${MS(String(a))} = ? |
| 49_m3_j_ratio4b.js:176 | `؟` | → ? |
| 49_m3_j_ratio4b.js:196 | `${MS(String(item.real))} ÷ ${MS(String(k))} = ؟` | → ${MS(String(item.real))} ÷ ${MS(String(k))} = ? |
| 49_m3_j_ratio4b.js:201 | `${labelText('cmSchool')} ${labelText('scOnPaper')}: ${cmTxt(item.m2, 'cm')} = ؟` | → ${labelText('cmSchool')} ${labelText('scOnPaper')}: ${cmTxt( |
| 49_m3_j_ratio4b.js:216 | `${MS(String(item.sum))} × ${MS(String(k))} = ؟` | → ${MS(String(item.sum))} × ${MS(String(k))} = ? |
| 49_m4_a_angrel.js:58 | `؟` | → ? |
| 49_m4_a_angrel.js:61 | `، ` | → ,  |
| 49_m4_a_angrel.js:63 | `${item.kind === 'comp' ? 90 : 180} − ${item.a} = ؟` | → ${item.kind === 'comp' ? 90 : 180} − ${item.a} = ? |
| 49_m4_a_angrel.js:76 | `${item.a} + ${item.b} = ؟` | → ${item.a} + ${item.b} = ? |
| 49_m4_a_angrel.js:85 | `، ` | → ,  |
| 49_m4_a_angrel.js:89 | `؟` | → ? |
| 49_m4_a_angrel.js:90 | `: ؟` | → : ? |
| 49_m4_a_angrel.js:118 | `، ` | → ,  |
| 49_m4_a_angrel.js:121 | `؟` | → ? |
| 49_m4_a_angrel.js:122 | `: ؟` | → : ? |
| 49_m4_a_angrel.js:160 | `؟` | → ? |
| 49_m4_a_angrel.js:161 | `؟` | → ? |
| 49_m4_a_angrel.js:206 | `؟` | → ? |
| 49_m4_a_angrel4b.js:21 | `؟` | → ? |
| 49_m4_a_angrel4b.js:34 | `${G.tot} − ${item.a} = ؟` | → ${G.tot} − ${item.a} = ? |
| 49_m4_a_angrel4b.js:41 | `؟` | → ? |
| 49_m4_a_angrel4b.js:42 | `180 − ${item.a} = ؟` | → 180 − ${item.a} = ? |
| 49_m4_a_angrel4b.js:49 | `؟` | → ? |
| 49_m4_a_angrel4b.js:58 | `؟` | → ? |
| 49_m4_a_angrel4b.js:69 | `؟` | → ? |
| 49_m4_a_angrel4b.js:86 | `180 − ${180 - item.want} = ؟` | → 180 − ${180 - item.want} = ? |
| 49_m4_a_angrel4b.js:89 | `180 − ${item.want} = ؟` | → 180 − ${item.want} = ? |
| 49_m4_a_angrel4b.js:113 | `؟` | → ? |
| 49_m4_b_pre.js:87 | `؟` | → ? |
| 49_m4_b_pre.js:102 | `؟` | → ? |
| 49_m4_b_pre.js:103 | `${item.a} × ${item.a} + ${item.b} × ${item.b} = ؟` | → ${item.a} × ${item.a} + ${item.b} × ${item.b} = ? |
| 49_m4_b_pre.js:104 | `؟` | → ? |
| 49_m4_b_pre.js:105 | `${item.a} × ${item.a} + ${item.b} × ${item.b} = ؟` | → ${item.a} × ${item.a} + ${item.b} × ${item.b} = ? |
| 49_m4_b_pre.js:107 | `؟` | → ? |
| 49_m4_b_pre.js:108 | `${item.a} × ${item.a} + ${item.b} × ${item.b} = ؟` | → ${item.a} × ${item.a} + ${item.b} × ${item.b} = ? |
| 49_m4_b_pre.js:132 | `، ` | → ,  |
| 49_m4_b_pre.js:139 | `؟` | → ? |
| 49_m4_b_pre.js:141 | `${item.cen} ÷ 2 = ؟` | → ${item.cen} ÷ 2 = ? |
| 49_m4_c_proof.js:79 | `؟` | → ? |
| 49_m4_c_proof.js:109 | `؟` | → ? |
| 49_m4_c_proof.js:171 | `${a} + ${b} ؟ ${c}` | → ${a} + ${b} ? ${c} |
| 49_m4_c_proof.js:184 | `؟` | → ? |
| 49_m4_c_proof.js:200 | `${a} + ${b} ؟ ${c}` | → ${a} + ${b} ? ${c} |
| 49_m4_c_proof.js:222 | `${item.n - 2} × 180 = ؟` | → ${item.n - 2} × 180 = ? |
| 49_m4_c_proof.js:231 | `؟` | → ? |
| 49_m4_c_proof.js:232 | `؟` | → ? |
| 49_m4_c_proof.js:234 | `${(n - 2) * 180} ÷ ${n} = ؟` | → ${(n - 2) * 180} ÷ ${n} = ? |
| 49_m4_c_proof.js:234 | `180 − ${item.inn} = ؟` | → 180 − ${item.inn} = ? |
| 49_m4_c_proof.js:256 | `؟` | → ? |
| 49_m4_c_proof.js:256 | `؟` | → ? |
| 49_m4_c_proof.js:257 | `180 − ${item.a} = ؟` | → 180 − ${item.a} = ? |
| 49_m4_c_proof4b.js:55 | `؟` | → ? |
| 49_m4_c_proof4b.js:55 | `؟` | → ? |
| 49_m4_c_proof4b.js:77 | `؟` | → ? |
| 49_m4_c_proof4b.js:123 | `؟` | → ? |
| 49_m4_c_proof4b.js:175 | `${n - 2} × 180 = ؟` | → ${n - 2} × 180 = ? |
| 49_m4_d_cong.js:18 | `؟` | → ? |
| 49_m4_d_cong.js:41 | `، ` | → ,  |
| 49_m4_d_cong.js:108 | `${item.p} × ${item.r} ÷ 2 = ؟` | → ${item.p} × ${item.r} ÷ 2 = ? |
| 49_m4_d_cong4b.js:44 | `، ` | → ,  |
| 49_m4_d_cong4b.js:186 | `${item.k * item.w} ÷ ${item.w} = ؟` | → ${item.k * item.w} ÷ ${item.w} = ? |
| 49_m4_d_cong4b.js:191 | `${item.w} × ${k} = ؟` | → ${item.w} × ${k} = ? |
| 49_m4_d_cong4b.js:229 | `؟` | → ? |
| 49_m4_d_cong4b.js:232 | `؟` | → ? |
| 49_m4_e_pyth.js:28 | `؟` | → ? |
| 49_m4_e_pyth.js:30 | `${item.a * item.a} + ${item.b * item.b} = ؟` | → ${item.a * item.a} + ${item.b * item.b} = ? |
| 49_m4_e_pyth.js:39 | `؟` | → ? |
| 49_m4_e_pyth.js:42 | `؟` | → ? |
| 49_m4_e_pyth.js:45 | `؟` | → ? |
| 49_m4_e_pyth.js:46 | `؟` | → ? |
| 49_m4_e_pyth.js:66 | `؟` | → ? |
| 49_m4_e_pyth.js:68 | `؟` | → ? |
| 49_m4_e_pyth.js:85 | `${item.sq[0]} + ${item.sq[1]} ؟ ${item.sq[2]}` | → ${item.sq[0]} + ${item.sq[1]} ? ${item.sq[2]} |
| 49_m4_e_pyth.js:95 | `؟` | → ? |
| 49_m4_e_pyth4b.js:19 | `؟` | → ? |
| 49_m4_e_pyth4b.js:29 | `؟` | → ? |
| 49_m4_e_pyth4b.js:30 | `؟` | → ? |
| 49_m4_e_pyth4b.js:39 | `${item.A} − ${aa} = ؟` | → ${item.A} − ${aa} = ? |
| 49_m4_e_pyth4b.js:39 | `${aa} + ${item.b * item.b} = ؟` | → ${aa} + ${item.b * item.b} = ? |
| 49_m4_e_pyth4b.js:89 | `؟ + ؟ = ${item.t[2] ** 2}` | → ? + ? = ${item.t[2] ** 2} |
| 49_m4_e_pyth4b.js:97 | `${item.t[0] * item.t[0]} + ${item.t[1] * item.t[1]} = ؟` | → ${item.t[0] * item.t[0]} + ${item.t[1] * item.t[1]} = ? |
| 49_m4_e_pyth4b.js:135 | `؟` | → ? |
| 49_m4_e_pyth4b.js:143 | `${item.L * item.L} − ${item.h * item.h} = ؟ × ؟` | → ${item.L * item.L} − ${item.h * item.h} = ? × ? |
| 49_m4_e_pyth4b.js:143 | `${item.h * item.h} + ${item.x * item.x} = ؟ × ؟` | → ${item.h * item.h} + ${item.x * item.x} = ? × ? |
| 49_m4_f_coord4b.js:76 | `${item.dx} × ${item.dx} + ${item.dy} × ${item.dy} = ؟ × ؟` | → ${item.dx} × ${item.dx} + ${item.dy} × ${item.dy} = ? × ? |
| 49_m4_f_coord4b.js:76 | `${item.dx * item.dx} + ${item.dy * item.dy} = ؟ × ؟` | → ${item.dx * item.dx} + ${item.dy * item.dy} = ? × ? |
| 49_m4_g_circ4.js:19 | `؟` | → ? |
| 49_m4_g_circ4.js:19 | `؟` | → ? |
| 49_m4_g_circ4.js:42 | `؟` | → ? |
| 49_m4_g_circ4.js:49 | `${2 * item.h} ÷ 2 = ؟` | → ${2 * item.h} ÷ 2 = ? |
| 49_m4_g_circ4.js:81 | `؟` | → ? |
| 49_m4_g_circ4.js:97 | `؟` | → ? |
| 49_m4_g_circ4.js:98 | `180 − 90 − ${item.th} = ؟` | → 180 − 90 − ${item.th} = ? |
| 49_m4_g_circ4.js:99 | `، ` | → ,  |
| 49_m4_g_circ4.js:114 | `؟` | → ? |
| 49_m4_g_circ4.js:116 | `؟` | → ? |
| 49_m4_g_circ4.js:118 | `${item.ins} × 2 = ؟` | → ${item.ins} × 2 = ? |
| 49_m4_g_circ4.js:118 | `180 ÷ 2 = ؟` | → 180 ÷ 2 = ? |
| 49_m4_g_circ4.js:118 | `${item.cen} ÷ 2 = ؟` | → ${item.cen} ÷ 2 = ? |
| 49_m4_g_circ4.js:119 | `، ` | → ,  |
| 49_m4_g_circ4.js:140 | `${item.ang} ÷ 360 × ${item.W} = ؟` | → ${item.ang} ÷ 360 × ${item.W} = ? |
| 49_m4_g_circ4b.js:41 | `؟` | → ? |
| 49_m4_g_circ4b.js:42 | `؟` | → ? |
| 49_m4_g_circ4b.js:43 | `${item.r} + ${item.r} = ؟` | → ${item.r} + ${item.r} = ? |
| 49_m4_g_circ4b.js:43 | `${item.r} × ${item.r} − ${item.L / 2} × ${item.L / 2} = ؟ × ؟` | → ${item.r} × ${item.r} − ${item.L / 2} × ${item.L / 2} = ? ×  |
| 49_m4_g_circ4b.js:55 | `؟` | → ? |
| 49_m4_g_circ4b.js:86 | `؟` | → ? |
| 49_m4_g_circ4b.js:87 | `${item.op} × ${item.op} − ${G.r} × ${G.r} = ؟ × ؟` | → ${item.op} × ${item.op} − ${G.r} × ${G.r} = ? × ? |
| 49_m4_g_circ4b.js:107 | `؟` | → ? |
| 49_m4_h_vol4.js:16 | `٬` | → , |
| 49_m4_h_vol4.js:65 | `؟` | → ? |
| 49_m4_h_vol4.js:77 | `${c7R1(3.14 * r * r * h / 1000)} × ${it.frac} ÷ 4 = ؟` | → ${c7R1(3.14 * r * r * h / 1000)} × ${it.frac} ÷ 4 = ? |
| 49_m4_h_vol4.js:78 | `${it.V} ÷ (3.14 × ${r} × ${r}) = ؟` | → ${it.V} ÷ (3.14 × ${r} × ${r}) = ? |
| 49_m4_h_vol4.js:79 | `4 ÷ 3 × 3.14 × ${r} × ${r} × ${r} = ؟` | → 4 ÷ 3 × 3.14 × ${r} × ${r} × ${r} = ? |
| 49_m4_h_vol4.js:81 | `${B} × ${h} = ؟` | → ${B} × ${h} = ? |
| 49_m4_h_vol4.js:81 | `${B} × ${h} ÷ 3 = ؟` | → ${B} × ${h} ÷ 3 = ? |
| 49_m4_h_vol4.js:95 | `؟` | → ? |
| 49_m4_h_vol4.js:98 | `2 × 3.14 × ${item.r} × ${item.h} = ؟` | → 2 × 3.14 × ${item.r} × ${item.h} = ? |
| 49_m4_h_vol4.js:98 | `2 × 3.14 × ${item.r} = ؟` | → 2 × 3.14 × ${item.r} = ? |
| 49_m4_h_vol4.js:116 | ` = ؟ ` | →  = ?  |
| 49_m4_h_vol4.js:117 | `${item.v} ${item.from === 'cm3' ? '÷' : '×'} ${item.from === 'm3' && item.to === 'cm3' ? 1000000 : 1000} = ؟` | → ${item.v} ${item.from === 'cm3' ? '÷' : '×'} ${item.from === |
| 49_m4_h_vol4.js:156 | `؟` | → ? |
| 49_m4_h_vol4b.js:45 | `3.14 × ${G.r} × ${G.r} × ${item.h} = ؟` | → 3.14 × ${G.r} × ${G.r} × ${item.h} = ? |
| 49_m4_h_vol4b.js:95 | `؟` | → ? |
| 49_m4_h_vol4b.js:96 | `2 × 3.14 × ${item.r} = ؟` | → 2 × 3.14 × ${item.r} = ? |
| 49_m4_h_vol4b.js:99 | ` + 2 × 3.14 × ${item.r} × ${item.h} = ؟` | →  + 2 × 3.14 × ${item.r} × ${item.h} = ? |
| 49_m4_h_vol4b.js:134 | `؟` | → ? |
| 49_m4_h_vol4b.js:135 | `3 × ${item.v} = ؟` | → 3 × ${item.v} = ? |
| 49_m4_h_vol4b.js:135 | `${item.V} ÷ 3 = ؟` | → ${item.V} ÷ 3 = ? |
| 49_m4_h_vol4b.js:176 | `${T.per} × ${T.layers} = ؟` | → ${T.per} × ${T.layers} = ? |
| 49_m4_h_vol4b.js:179 | `${item.L} ÷ 1000 = ؟` | → ${item.L} ÷ 1000 = ? |
| 49_m4_h_vol4b.js:179 | `${item.L} × 1000 = ؟` | → ${item.L} × 1000 = ? |
| 49_m4_i_trig.js:33 | `؟` | → ? |
| 49_m4_i_trig.js:34 | `؟` | → ? |
| 49_m4_i_trig.js:35 | `${item.deg / 2} × 2 = ؟` | → ${item.deg / 2} × 2 = ? |
| 49_m4_i_trig.js:35 | `${item.deg} ÷ 2 = ؟` | → ${item.deg} ÷ 2 = ? |
| 49_m4_i_trig.js:52 | `${a1} ؟ ${d - a1}` | → ${a1} ? ${d - a1} |
| 49_m4_i_trig.js:71 | `؟` | → ? |
| 49_m4_i_trig.js:73 | `؟` | → ? |
| 49_m4_i_trig.js:74 | `${2 * item.half} ÷ 2 = ؟` | → ${2 * item.half} ÷ 2 = ? |
| 49_m4_i_trig.js:103 | `؟ =` | → ? = |
| 49_m4_i_trig.js:104 | `${r[0]} ÷ ${r[1]} = ؟` | → ${r[0]} ÷ ${r[1]} = ? |
| 49_m4_i_trig.js:118 | `، ` | → ,  |
| 49_m4_i_trig.js:136 | `؟` | → ? |
| 49_m4_i_trig.js:138 | `${item.dist} × ${C8_T.tan[item.deg]} = ؟` | → ${item.dist} × ${C8_T.tan[item.deg]} = ? |
| 49_m4_i_trig.js:224 | `؟` | → ? |
| 49_m4_i_trig.js:277 | `؟` | → ? |
| 49_m4_i_trig.js:306 | `؟ =` | → ? = |
| 49_m4_i_trig.js:307 | `${rr[0]} ÷ ${rr[1]} = ؟` | → ${rr[0]} ÷ ${rr[1]} = ? |
| 49_m4_i_trig.js:332 | `؟` | → ? |
| 49_m4_i_trig.js:352 | `(sin ، cos)` | → (sin, cos) |
| 49_m4_i_trig.js:362 | `؟` | → ? |
| 49_m4_i_trig.js:363 | `؟` | → ? |
| 49_m4_j_xf9.js:50 | `،` | → , |
| 49_m4_j_xf9.js:50 | `،` | → , |
| 49_m4_j_xf9.js:50 | `،` | → , |
| 49_m4_j_xf9.js:173 | `؟` | → ? |
| 49_u5_grid.js:19 | `؟` | → ? |
| 49_u5_grid.js:33 | `؟` | → ? |
| 49_u5_pattern.js:51 | `؟` | → ? |
| 49_u6_sym.js:260 | `، ` | → ,  |
| 63_cubes.js:76 | `، ` | → ,  |
| 63_cubes.js:164 | `، ` | → ,  |
| 70_review.js:137 | `؟` | → ? |
| 70_review.js:175 | `، ` | → ,  |
| 70_review.js:178 | `، ` | → ,  |
| 85_panel.js:40 | `، ` | → ,  |
| 85_panel.js:82 | `، ` | → ,  |
| 85_panel.js:82 | `، ` | → ,  |
| 85_panel.js:93 | `،` | → , |
| 85_panel.js:176 | `، ` | → ,  |
| 85_panel.js:189 | `، ` | → ,  |

## لا يُعرض (158)

| الملف:السطر | النص | ملاحظة |
|---|---|---|
| 00_core.js:77 | `anim: خفوتٌ إلى الصفر بلا fill وعقدته باقية (` | خطاف فحص (/*T*/) |
| 00_core.js:99 | `زينة` | بذرة عشوائية الزينة (hash32): معرّفٌ لا يُرى، ويبقى كما هو فلا تتغيّر القصاصات |
| 05_content.js:23 | `جملة غير موجودة: ` | رسالة للمطوّر |
| 05_content.js:23 | ` في ` | رسالة للمطوّر |
| 05_content.js:43 | `bank: لا بنك «` | خطاف فحص (/*T*/) |
| 05_content.js:51 | `مولّد غير معروف ` | رسالة للمطوّر |
| 05_content.js:52 | `مولّد غير معروف ` | رسالة للمطوّر |
| 10_speech.js:142 | `جملةٌ تبدأ والصفحة مخفية: ` | خطاف فحص (/*T*/) |
| 10_speech.js:142 | `جملةٌ لغير الغطاء الظاهر (` | خطاف فحص (/*T*/) |
| 10_speech.js:142 | `جملةٌ بعد مهلةٍ من شاشةٍ تُركت: ` | خطاف فحص (/*T*/) |
| 10_speech.js:204 | `نغمةٌ والصفحة مخفية` | خطاف فحص (/*T*/) |
| 10_speech.js:204 | `نغمةٌ بعد مهلةٍ من شاشةٍ تُركت` | خطاف فحص (/*T*/) |
| 25_ui.js:213 | `numberPick بأقلّ من ثلاثة خيارات: ` | خطاف فحص (/*T*/) |
| 40_items.js:40 | `نوع بند غير معروف: ` | رسالة للمطوّر |
| 41_items_num.js:9 | `layoutPts: لا مكان لـ ` | رسالة للمطوّر |
| 41_items_num.js:9 | ` نقاط مبعثرة` | رسالة للمطوّر |
| 41_items_num.js:13 | `layoutPts: الصف لا يسع ` | رسالة للمطوّر |
| 41_items_num.js:13 | ` أشياء` | رسالة للمطوّر |
| 43_items_place.js:533 | `roadPick: بطاقة خارج الطريق ` | خطاف فحص (/*T*/) |
| 45_scenes.js:515 | `roomHunt: الغرفة تسع ستة أشياء` | رسالة للمطوّر |
| 49_m2_lines.js:74 | `figPick: الخاصيّة ` | خطاف فحص (/*T*/) |
| 49_m2_lines.js:74 | ` ليست لرسم واحد في ` | خطاف فحص (/*T*/) |
| 49_m2_lines2_cross.js:225 | `streetPair: الأزواج المتعامدة ` | خطاف فحص (/*T*/) |
| 49_m2_lines3_angles.js:59 | `angleBig: زاويتان متساويتان` | خطاف فحص (/*T*/) |
| 49_m2_lines3_angles.js:63 | `angleBig: الزاويتان أعرض من الإطار` | خطاف فحص (/*T*/) |
| 49_m2_lines3_angles.js:129 | `angleKind: النوع الصحيح ليس بين الخيارات` | خطاف فحص (/*T*/) |
| 49_m2_lines3_angles.js:146 | `angleKindPick: النوع ` | خطاف فحص (/*T*/) |
| 49_m2_lines3_angles.js:146 | ` ليس لرسم واحد` | خطاف فحص (/*T*/) |
| 49_m2_lines3_angles.js:192 | `protRead: قياس ليس من مضاعفات 5: ` | خطاف فحص (/*T*/) |
| 49_m2_lines3_angles.js:245 | `angleEstimate: تقديران بالبعد نفسه` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:222 | `polyCount: الشكل ليس مضلعاً` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:237 | `polyFix: الشكل لا يحتاج إصلاحاً` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:260 | `triKind: ليس مثلثاً` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:295 | `quadName: الاسم الصحيح ليس بين الخيارات ` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:321 | `quadRiddle: اللغز يحقّقه ` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:321 | ` أشكال` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:386 | `polyName: العدد الصحيح ليس بين الخيارات` | خطاف فحص (/*T*/) |
| 49_m2_poly.js:410 | `concaveTap: المنبعج ليس واحداً` | خطاف فحص (/*T*/) |
| 49_m2_q_axes.js:120 | `axisHunt: شكل بلا محاور أو بلا رؤوس` | خطاف فحص (/*T*/) |
| 49_m2_q_axes.js:223 | `axisFind: المنتصف ليس على الشبكة` | خطاف فحص (/*T*/) |
| 49_m2_q_axes.js:288 | `trapLegs: ليس شبه منحرف` | خطاف فحص (/*T*/) |
| 49_m2_q_axes.js:301 | `axisRiddle: الجواب ليس واحداً ` | خطاف فحص (/*T*/) |
| 49_m2_q_axes.js:337 | `worldPick: الجواب ليس واحداً` | خطاف فحص (/*T*/) |
| 49_m2_r_len.js:128 | `convFill: الجواب ليس بين الخيارات ` | خطاف فحص (/*T*/) |
| 49_m2_r_len.js:142 | `convMachine: العامل ليس 10 ولا 100 ولا 1000` | خطاف فحص (/*T*/) |
| 49_m2_r_len.js:236 | `lenCalc: الجواب ليس بين الخيارات` | خطاف فحص (/*T*/) |
| 49_m2_r_len.js:252 | `lenSense: الجواب ليس بين الخيارات` | خطاف فحص (/*T*/) |
| 49_m2_r_len.js:283 | `fenceBuild: لا قطع مجموعها الهدف` | خطاف فحص (/*T*/) |
| 49_m2_s_area.js:127 | `areaEst بعدد فردي من الأنصاف: ` | خطاف فحص (/*T*/) |
| 49_m2_s_area.js:167 | `compPerim: ضلعان مخفيّان على جهتين متقابلتين فلا يُستنتج المحيط ` | خطاف فحص (/*T*/) |
| 49_m2_s_area.js:226 | `areaOrder: مساحتان متساويتان` | خطاف فحص (/*T*/) |
| 49_m2_s_area.js:387 | `fencePlace: المحيط لا يقسم على طول القطعة` | خطاف فحص (/*T*/) |
| 49_m2_t_frac.js:61 | `fracEqual: شكل واحد متساوي الأجزاء` | خطاف فحص (/*T*/) |
| 49_m2_t_frac.js:123 | `unitFrac: جواب واحد` | خطاف فحص (/*T*/) |
| 49_m2_t_frac.js:140 | `cellColor: الكسر لا يقسم الشبكة` | خطاف فحص (/*T*/) |
| 49_m2_t_frac.js:203 | `eqvFill: لا كسر مكافئ` | خطاف فحص (/*T*/) |
| 49_m2_t_frac.js:216 | `eqvPick: مكافئ واحد` | خطاف فحص (/*T*/) |
| 49_m2_t_frac.js:261 | `setFrac: لا يقسم` | خطاف فحص (/*T*/) |
| 49_m2_u_comp.js:195 | `transferPick: قطعة واحدة بالطول` | خطاف فحص (/*T*/) |
| 49_m2_v_calc.js:46 | `calc: الجواب عدد صحيح غير سالب: ` | خطاف فحص (/*T*/) |
| 49_m3_0_dec.js:25 | `decRuler: طول بلا ملّيمترات أو أطول من المسطرة: ` | خطاف فحص (/*T*/) |
| 49_m3_0_dec.js:57 | `decPointer: الهدف خارج الخط` | خطاف فحص (/*T*/) |
| 49_m3_0_dec.js:115 | `decCalc: الجواب لا يطابق الحساب` | خطاف فحص (/*T*/) |
| 49_m3_0_dec4b.js:28 | `decRulGame: الطول بلا ملّيمترات أو خارج نافذة المسطرة: ` | خطاف فحص (/*T*/) |
| 49_m3_0_dec4b.js:90 | `decFenceGame: ليس للسور قطعٌ وحيدة تُغلقه: ` | خطاف فحص (/*T*/) |
| 49_m3_a_angsum.js:81 | `triMissing: زوايا غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_a_angsum.js:190 | `quadMissing: رباعي لا يُرسم` | خطاف فحص (/*T*/) |
| 49_m3_a_angsum.js:281 | `isoAngle: زوايا غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_a_angsum4b.js:33 | `asMissGame: زوايا غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_a_angsum4b.js:86 | `asCourt: رباعي لا يُرسم` | خطاف فحص (/*T*/) |
| 49_m3_b_diag.js:48 | `diagProp: لا جواب لهذا النوع ` | خطاف فحص (/*T*/) |
| 49_m3_b_diag.js:71 | `diagJudge: القطران لا يناسبان الأضلاع` | خطاف فحص (/*T*/) |
| 49_m3_b_diag.js:89 | `diagHalf: طول بملّيمترات فردية ` | خطاف فحص (/*T*/) |
| 49_m3_b_diag.js:202 | `quadIs: لا جواب ` | خطاف فحص (/*T*/) |
| 49_m3_b_diag4b.js:37 | `dqCarpGame: زاوية الإطار ليست عشرات بين 50 و130: ` | خطاف فحص (/*T*/) |
| 49_m3_b_diag4b.js:103 | `dqBalGame: التقاطع في المنتصف من البداية` | خطاف فحص (/*T*/) |
| 49_m3_b_diag4b.js:139 | `dqPerpGame: زاوية البداية ` | خطاف فحص (/*T*/) |
| 49_m3_c_height.js:94 | `paraArea: أبعاد غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_c_height.js:114 | `triArea: مساحة فوق المئة` | خطاف فحص (/*T*/) |
| 49_m3_c_height.js:133 | `missingDim: جواب غير صحيح` | خطاف فحص (/*T*/) |
| 49_m3_c_height.js:159 | `areaTune: ارتفاع غير صالح` | خطاف فحص (/*T*/) |
| 49_m3_c_height4b.js:20 | `pumpGame: المضخة عند القدم من البداية` | خطاف فحص (/*T*/) |
| 49_m3_c_height4b.js:73 | `craneGame: مشتّتان صحيحان للارتفاع` | خطاف فحص (/*T*/) |
| 49_m3_c_height4b.js:128 | `slantLandGame: أبعاد غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_c_height4b.js:174 | `triJudgeGame: مساحة فوق المئة أو ضلعٌ مكتوب لا يساوي ضلعاً في الرسم` | خطاف فحص (/*T*/) |
| 49_m3_c_height4b.js:217 | `areaEngGame: بُعدٌ غير صالح ` | خطاف فحص (/*T*/) |
| 49_m3_d_area2.js:49 | `trapArea: أبعاد غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_d_area2.js:97 | `diagArea: أبعاد غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_d_area2.js:136 | `kiteTune: قطر غير صالح` | خطاف فحص (/*T*/) |
| 49_m3_d_area2.js:184 | `comp2: مساحة غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_d_area2.js:240 | `a2Conv: تحويل غير صحيح` | خطاف فحص (/*T*/) |
| 49_m3_d_area4b.js:28 | `farmTrapGame: أبعاد غير صالحة` | خطاف فحص (/*T*/) |
| 49_m3_d_area4b.js:81 | `kiteAreaGame: قطر غير صالح` | خطاف فحص (/*T*/) |
| 49_m3_d_area4b.js:124 | `planCutGame: خيارات الجزء أقلّ من ثلاثة` | خطاف فحص (/*T*/) |
| 49_m3_d_area4b.js:164 | `areaMachineGame: تحويل غير صحيح أو محيط الغرفة يساوي مساحتها` | خطاف فحص (/*T*/) |
| 49_m3_e_coord.js:72 | `coordPlace: إحداثي غير صالح` | خطاف فحص (/*T*/) |
| 49_m3_e_coord.js:132 | `coordDist: النقطتان ليستا على خط أفقي أو رأسي` | خطاف فحص (/*T*/) |
| 49_m3_e_coord.js:195 | `coordShape: جواب غير صالح` | خطاف فحص (/*T*/) |
| 49_m3_e_coord4b.js:26 | `treasureGame: زوجٌ غير صالح` | خطاف فحص (/*T*/) |
| 49_m3_e_coord4b.js:62 | `shipGame: زوجٌ غير صالح` | خطاف فحص (/*T*/) |
| 49_m3_e_coord4b.js:94 | `travelGame: المحطتان ليستا على خط` | خطاف فحص (/*T*/) |
| 49_m3_e_coord4b.js:140 | `painterGame: رأسٌ إحداثياه متساويان أو خارج المستوى` | خطاف فحص (/*T*/) |
| 49_m3_f_xf.js:83 | `xfDraw: الصورة خارج الربع أو خارج الشبكة` | خطاف فحص (/*T*/) |
| 49_m3_f_xf.js:84 | `xfDraw: الصورة الخاطئة المؤتمتة هي الصورة الصحيحة مجموعةً` | خطاف فحص (/*T*/) |
| 49_m3_f_xf.js:211 | `rotSym: لا زاوية لشكل بلا تماثل دوراني` | خطاف فحص (/*T*/) |
| 49_m3_f_xf4b.js:21 | `mirMagicGame: الصورة خارج الشبكة` | خطاف فحص (/*T*/) |
| 49_m3_f_xf4b.js:67 | `trainGame: الانسحاب بلا أحد الاتجاهين، أو قلب العددين هو هو` | خطاف فحص (/*T*/) |
| 49_m3_f_xf4b.js:116 | `rotWheelGame: الصورة خارج الشبكة، أو دبّوسٌ آخر يدير إليها، أو دبّوسان متقاربان (أقلّ من 56 بكسلاً)، أو دبّوسٌ` | خطاف فحص (/*T*/) |
| 49_m3_f_xf4b.js:160 | `luckWheelGame: شكلٌ لا ينطبق على ضغطات الثلاثين` | خطاف فحص (/*T*/) |
| 49_m3_f_xf4b.js:209 | `congCourtGame: الصورة خارج الشبكة، أو حركتان تطبقان` | خطاف فحص (/*T*/) |
| 49_m3_g_circ.js:84 | `: خياران متطابقان` | خطاف فحص (/*T*/) |
| 49_m3_g_circ4b.js:14 | `compassAimGame: فتحةٌ خارج المسطرة أو بغير نصف سنتيمتر` | خطاف فحص (/*T*/) |
| 49_m3_g_circ4b.js:91 | `gardenGame: خياران متطابقان` | خطاف فحص (/*T*/) |
| 49_m3_h_solid4b.js:123 | `foldKeyGame: المطلوب ليس بين الشبكات، أو شبكتان من نوعٍ واحد` | خطاف فحص (/*T*/) |
| 49_m3_h_solid4b.js:191 | `wrapperGame: خياران متطابقان` | خطاف فحص (/*T*/) |
| 49_m3_i_vol4b.js:51 | `countBoxGame: خياران متطابقان` | خطاف فحص (/*T*/) |
| 49_m3_i_vol4b.js:80 | `smartGiftGame: علبتان على الأقلّ بالعدد، وأقلّها ورقاً واحدة` | خطاف فحص (/*T*/) |
| 49_m3_j_ratio.js:120 | `enDraw: المكبَّر خارج الشبكة` | خطاف فحص (/*T*/) |
| 49_m3_j_ratio.js:213 | `scDraw: الطول لا ينقسم على المقياس` | خطاف فحص (/*T*/) |
| 49_m3_j_ratio4b.js:43 | `bandRecipeGame: تمرٌ بكسر أو خيارٌ مكرّر` | خطاف فحص (/*T*/) |
| 49_m3_j_ratio4b.js:123 | `lensGame: المكبَّر خارج الشبكة أو خيارٌ مكرّر` | خطاف فحص (/*T*/) |
| 49_m3_j_ratio4b.js:186 | `cityMapGame: المبنى أو المدرسة خارج الخريطة` | خطاف فحص (/*T*/) |
| 49_m3_j_ratio4b.js:188 | `cityMapGame: طريقٌ أطول من المسطرة` | خطاف فحص (/*T*/) |
| 49_m4_b_pre.js:99 | `pyHyp: الوتر ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_b_pre.js:118 | `coDist2: المسافة ليست عدداً صحيحاً أو النقطتان على خط` | خطاف فحص (/*T*/) |
| 49_m4_c_proof.js:143 | `prReason: السبب الأول ليس سبب الخطوة` | خطاف فحص (/*T*/) |
| 49_m4_c_proof.js:196 | `ineqPick: ليست ثلاثية واحدة تصنع مثلثاً` | خطاف فحص (/*T*/) |
| 49_m4_c_proof.js:265 | `polyBuild: المجموع لا يصنع مضلعاً بين 3 و10 أضلاع` | خطاف فحص (/*T*/) |
| 49_m4_c_proof4b.js:21 | `prChainGame: السبب الأول ليس سبب الخطوة` | خطاف فحص (/*T*/) |
| 49_m4_c_proof4b.js:73 | `prFixGame: السبب الأول ليس سبب الخطوة` | خطاف فحص (/*T*/) |
| 49_m4_c_proof4b.js:108 | `ineqGame: العود الثابت ليس بين الأعواد` | خطاف فحص (/*T*/) |
| 49_m4_c_proof4b.js:111 | `ineqGame: لا ثلاثية تصنع مثلثاً` | خطاف فحص (/*T*/) |
| 49_m4_c_proof4b.js:162 | `polyGame: الأضلاع بين 4 و10` | خطاف فحص (/*T*/) |
| 49_m4_d_cong.js:36 | `cgPick: ليست ثلاثية واحدة مطابقة` | خطاف فحص (/*T*/) |
| 49_m4_d_cong.js:94 | `perpArea: المساحة ليست عدداً صحيحاً حتى مئة` | خطاف فحص (/*T*/) |
| 49_m4_d_cong4b.js:37 | `cgPieceGame: المطابق ليس بترتيبٍ دوريّ أو ليس وحده` | خطاف فحص (/*T*/) |
| 49_m4_d_cong4b.js:118 | `cgAngGame: عدد المثلثات لا يوافق الحالة` | خطاف فحص (/*T*/) |
| 49_m4_d_cong4b.js:180 | `enZoomGame: الارتفاع المكبَّر ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_e_pyth.js:26 | `pySq: المربع أكبر من مئة` | خطاف فحص (/*T*/) |
| 49_m4_e_pyth.js:50 | `pyLeg: الضلع ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_e_pyth4b.js:34 | `pyGridGame: عددٌ فوق المئة` | خطاف فحص (/*T*/) |
| 49_m4_e_pyth4b.js:84 | `pyRightGame: ليس عودٌ زائدٌ واحد` | خطاف فحص (/*T*/) |
| 49_m4_e_pyth4b.js:138 | `pyPumpGame: الأعداد لا تصنع مثلثاً قائماً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_f_coord4.js:165 | `c4Dist: النقطتان على خطٍّ أفقي أو رأسي` | خطاف فحص (/*T*/) |
| 49_m4_g_circ4.js:36 | `ci4Half: نصف الوتر ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_g_circ4.js:78 | `ci4TanLen: طول المماس ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_g_circ4b.js:29 | `c6ChordGame: البعد ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_g_circ4b.js:73 | `c6TanGame: طول المماس ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_h_vol4.js:13 | `rkPick: أقلّ من مشتّتين لـ ` | خطاف فحص (/*T*/) |
| 49_m4_i_trig.js:66 | `c8Pb: ن أ ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_i_trig.js:254 | `c8PbMake: ن أ ليس عدداً صحيحاً` | خطاف فحص (/*T*/) |
| 49_m4_j_xf9.js:74 | `c9Draw: الصورة خارج المستوى` | خطاف فحص (/*T*/) |
| 49_m4_j_xf9.js:169 | `c9Rot: الشكل خارج الإطار ` | خطاف فحص (/*T*/) |
| 49_m4_j_xf9.js:272 | `c9Trs: الكنز لا تبلغه المرآتان` | خطاف فحص (/*T*/) |
| 49_m4_j_xf9.js:316 | `c9Whl: k من 1 إلى 3` | خطاف فحص (/*T*/) |
| 50_flow.js:118 | `مشهد غير معروف: ` | رسالة للمطوّر |
| 50_flow.js:125 | `مرحلة بلا مشهد: ` | رسالة للمطوّر |
| 55_chaos.js:8 | `مشهد فوضى غير معروف: ` | رسالة للمطوّر |

## نصٌّ يُترجم (i18n/en/js.json) (329)

| الملف:السطر | النص | مترجم؟ |
|---|---|---|
| 25_ui.js:89 | `الجملة السابقة` | نعم |
| 25_ui.js:89 | `تخطَّ القراءة` | نعم |
| 45_scenes.js:39 | `<span>٠</span>` | نعم |
| 45_scenes.js:45 | ` سم` | نعم |
| 49_m4_c_proof.js:104 | `المَطْلُوبُ` |  |
| 60_kids.js:41 | `تعذّر حفظ الطفل الجديد في هذا الجهاز (المساحة ممتلئة أو التصفّح خاص)، فلم يُضَف.` |  |
| 70_review.js:137 | `<div class="wrap gate"><button class="pick gateback" id="gateBack" aria-label="رجوع إلى الخريطة">${ICON.map}<s` | نعم |
| 70_review.js:144 | `الناتج غير صحيح. انتظروا لحظة ثم حاولوا من جديد.` |  |
| 70_review.js:149 | `لا ${few}` |  |
| 70_review.js:154 | `يخمّن` |  |
| 70_review.js:154 | `{أجاب\|أجابت} ${nw(quick, 'مرة واحدة', 'مرتين', 'مرات', 'مرة')} في أقل من ثانيتين {وأخطأ\|وأخطأت}. {شجّعوه\|شج` |  |
| 70_review.js:154 | `مرة واحدة` |  |
| 70_review.js:154 | `مرتين` | نعم |
| 70_review.js:154 | `مرات` | نعم |
| 70_review.js:154 | `مرة` | نعم |
| 70_review.js:157 | `عالق` |  |
| 70_review.js:157 | `ثلاثة أخطاء متتالية في «${plain(L.title)}». اجلسوا {معه\|معها} في الدرس التالي، واستعملوا بطاقة الحوار.` |  |
| 70_review.js:159 | `متوقف` | نعم |
| 70_review.js:159 | `لا نشاط منذ ${nw(gap, 'يوم واحد', 'يومين', 'أيام', 'يوماً')}. جلسة قصيرة أو «مراجعة اليوم» تكفي للعودة.` |  |
| 70_review.js:159 | `يوم واحد` | نعم |
| 70_review.js:159 | `يومين` | نعم |
| 70_review.js:159 | `أيام` | نعم |
| 70_review.js:159 | `يوماً` | نعم |
| 70_review.js:173 | `<div class="wrap report" id="report"><div class="noprint row"><button class="go" id="repPrint">طباعة</button><` |  |
| 70_review.js:175 | ` (أتقنه على الشاشة، مدخل)` |  |
| 70_review.js:175 | ` (متقن)` | نعم |
| 70_review.js:175 | ` (مدخل)` | نعم |
| 70_review.js:175 | `لا دروس جديدة هذا الأسبوع` |  |
| 70_review.js:176 | `لا محاولات هذا الأسبوع` |  |
| 70_review.js:176 | `٪ (` |  |
| 70_review.js:176 | ` من ` |  |
| 70_review.js:176 | ` · الأسبوع السابق ` |  |
| 70_review.js:176 | `٪` |  |
| 70_review.js:176 | ` · لا نعرض اتجاهاً قبل عشرين بنداً` |  |
| 70_review.js:177 | `درس واحد` | نعم |
| 70_review.js:177 | `درسان` | نعم |
| 70_review.js:177 | `دروس` | نعم |
| 70_review.js:177 | `درساً` | نعم |
| 70_review.js:177 | `ثابت` | نعم |
| 70_review.js:177 | `ثابتان` |  |
| 70_review.js:177 | `ثابتة` |  |
| 70_review.js:177 | `درس واحد` | نعم |
| 70_review.js:177 | `درسان` | نعم |
| 70_review.js:177 | `دروس` | نعم |
| 70_review.js:177 | `درساً` | نعم |
| 70_review.js:177 | `ينتظر` |  |
| 70_review.js:177 | `ينتظران` |  |
| 70_review.js:177 | `تنتظر` |  |
| 70_review.js:177 | ` <span class="muted">في المرحلة الأولى بندا مراجعة لكل مفهوم، فـ«ثابت» هنا مبدئي.</span>` | نعم |
| 70_review.js:178 | `${plain(UNITS.find(x => x.id === u).title)}: ${DG(n)} من ${DG(WS[u].puzzles.length)} ألغاز` |  |
| 70_review.js:178 | `لم تُفتح بعد` |  |
| 70_review.js:179 | `صورة صيد واحدة` |  |
| 70_review.js:179 | `صورتا صيد` |  |
| 70_review.js:179 | `صور صيد` |  |
| 70_review.js:179 | `صورة صيد` |  |
| 70_review.js:179 | `تصميم واحد` |  |
| 70_review.js:179 | `تصميمان` |  |
| 70_review.js:179 | `تصاميم` |  |
| 70_review.js:179 | `تصميماً` |  |
| 70_review.js:180 | `لا شيء يُذكر` |  |
| 70_review.js:181 | `لا شيء يدعو للقلق.` | نعم |
| 70_review.js:182 | `يظهر بعد أول درس.` |  |
| 80_home.js:218 | `الإعدادات ← اللغة والإدخال (أو الإدارة العامة) ← تحويل النص إلى كلام ← محرّك Google ← تثبيت بيانات الصوت ← الع` | نعم |
| 80_home.js:219 | `الإعدادات ← الوقت واللغة ← الكلام ← إضافة أصوات ← العربية. ثم أعيدوا فتح التطبيق.` | نعم |
| 80_home.js:220 | `الإعدادات ← تسهيلات الاستخدام ← المحتوى المنطوق ← الأصوات ← العربية. ثم أعيدوا فتح التطبيق.` | نعم |
| 80_home.js:221 | `أضيفوا صوتاً عربياً من إعدادات النطق في الجهاز، أو افتحوا التطبيق في Chrome أو Edge.` | نعم |
| 80_home.js:225 | `<p><b>للكبار:</b> لا صوت عربي في هذا الجهاز، فالطفل يرى الجمل مكتوبةً ولا يسمعها. <button class="pick" id="vnH` | نعم |
| 80_home.js:226 | ` أو استوردوا حزمة الصوت من لوحة الكبار.` | نعم |
| 80_home.js:265 | `المَرْحَلَةُ الأُولَى: البُذُورُ` | نعم |
| 85_panel.js:7 | `الأركان المتعامدة من ستة` |  |
| 85_panel.js:7 | `المسافة بين خطّي البلاط في الموضع الأول (سم)` |  |
| 85_panel.js:7 | `وفي الموضع الثاني (سم)` |  |
| 85_panel.js:7 | `وقرب الجدار (سم)` |  |
| 85_panel.js:7 | `الساعة التي تعامد فيها العقربان` |  |
| 85_panel.js:7 | `نوع الزاوية عند السادسة` |  |
| 85_panel.js:7 | `أرباع الدورة من الثالثة إلى السادسة` |  |
| 85_panel.js:7 | `عدد الأشكال المختلفة` |  |
| 85_panel.js:7 | `أضلاع نافذة الغرفة` |  |
| 85_panel.js:7 | `رؤوسها` |  |
| 85_panel.js:7 | `هل النافذة منتظمة؟` |  |
| 85_panel.js:7 | `محاور الشيء الأول` |  |
| 85_panel.js:7 | `محاور الشيء الثاني` |  |
| 85_panel.js:7 | `محاور الشيء الثالث` |  |
| 85_panel.js:7 | `محاور البلاطة المربعة` |  |
| 85_panel.js:7 | `تقدير عرض الباب (سم)` |  |
| 85_panel.js:7 | `عرض الباب بالشريط (سم)` |  |
| 85_panel.js:7 | `تقدير طول السرير (سم)` |  |
| 85_panel.js:7 | `طول السرير بالشريط (سم)` |  |
| 85_panel.js:7 | `تقدير طوله (سم)` |  |
| 85_panel.js:7 | `طوله بالشريط (سم)` |  |
| 85_panel.js:7 | `عرض الغرفة: الأمتار` |  |
| 85_panel.js:7 | `والسنتيمترات بعدها` |  |
| 85_panel.js:7 | `عرض الغرفة بالسنتيمتر وحده` |  |
| 85_panel.js:7 | `محيط السجادة (سم)` |  |
| 85_panel.js:7 | `البلاطات تحتها تقريباً` |  |
| 85_panel.js:7 | `الإطار: ماذا نحسب؟` |  |
| 85_panel.js:7 | `وحدته` |  |
| 85_panel.js:8 | `المحيط` |  |
| 85_panel.js:8 | `المساحة` |  |
| 85_panel.js:8 | `سم مربع` |  |
| 85_panel.js:8 | `حادة` |  |
| 85_panel.js:8 | `قائمة` |  |
| 85_panel.js:8 | `مستقيمة` |  |
| 85_panel.js:8 | `لا: الأضلاع غير متساوية` |  |
| 85_panel.js:8 | `لا: الزوايا غير متساوية` |  |
| 85_panel.js:8 | `نعم: منتظمة` |  |
| 85_panel.js:13 | ` <span class="muted">صيانة ${d <= 0 ? 'اليوم' : 'بعد ' + nw(d, 'يوم واحد', 'يومين', 'أيام', 'يوماً')}</span>` | نعم |
| 85_panel.js:13 | `اليوم` | نعم |
| 85_panel.js:13 | `بعد ` | نعم |
| 85_panel.js:13 | `يوم واحد` | نعم |
| 85_panel.js:13 | `يومين` | نعم |
| 85_panel.js:13 | `أيام` | نعم |
| 85_panel.js:13 | `يوماً` | نعم |
| 85_panel.js:17 | `🌳 متقن` |  |
| 85_panel.js:17 | `🌿 متقدّم` |  |
| 85_panel.js:17 | `🌱 يحتاج دعماً` |  |
| 85_panel.js:17 | `ينتظر بطاقة المعايير` |  |
| 85_panel.js:17 | `لم تكتمل الأجزاء` |  |
| 85_panel.js:18 | `<span class="pill ${LV[0]}">${LV[1]}</span> <span class="muted">أ وأ2: ${R.score ?? '—'} من ${R.of} (العتبة ${` |  |
| 85_panel.js:18 | `، أ2 بحكمكم على الورق` |  |
| 85_panel.js:18 | ` معايير 🌳` |  |
| 85_panel.js:18 | ` ومعيار 🌱` |  |
| 85_panel.js:18 | `البطاقة لم تُملأ` |  |
| 85_panel.js:18 | ` · <b>شهادة «${st === 'm3' ? 'مهندس معتمد' : 'بنّاء ماهر'}»</b>` |  |
| 85_panel.js:18 | `مهندس معتمد` |  |
| 85_panel.js:18 | `بنّاء ماهر` |  |
| 85_panel.js:21 | `<br><span class="muted">التشخيص الهندسي` |  |
| 85_panel.js:21 | ` (المختصر لمن أنهى ` |  |
| 85_panel.js:21 | `م2` |  |
| 85_panel.js:21 | `م3` |  |
| 85_panel.js:21 | `م1` |  |
| 85_panel.js:21 | ` قبل ` |  |
| 85_panel.js:22 | `جاهز للوحدة` |  |
| 85_panel.js:22 | `يبدأ الوحدة، ويُذكَّر بالحساب` |  |
| 85_panel.js:22 | `يحتاج بناءً: نشاط مع الكبار أسبوعاً ثم يعيد الإحماء` |  |
| 85_panel.js:23 | `<span class="pill ${W[0]}">${W[1]}</span> <span class="muted">${p.score} من ${p.of}${p.calc !== 'go' && L.talk` |  |
| 85_panel.js:24 | `<span class="pill good">الخريطة</span>` |  |
| 85_panel.js:25 | ` <span class="pill think">يُعاد: خطآن متتاليان في المراجعة</span>` |  |
| 85_panel.js:27 | `<span class="pill think">أتقنه على الشاشة، مدخل</span> <span class="muted">يصير تأسيساً حين يُعاد بالأشياء</sp` |  |
| 85_panel.js:27 | `<span class="pill good">متقن</span>` | نعم |
| 85_panel.js:33 | `: الحيّ التالي مفتوح` |  |
| 85_panel.js:33 | `: الحيّ التالي بقي مفتوحاً من محاولةٍ سابقة` |  |
| 85_panel.js:33 | `: الحيّ التالي مقفل` |  |
| 85_panel.js:34 | `اليوم بعد الساعة ${at(new Date(due))}` |  |
| 85_panel.js:34 | `غداً` |  |
| 85_panel.js:35 | `متقدّم مع دعم` |  |
| 85_panel.js:35 | `يحتاج دعماً` |  |
| 85_panel.js:35 | ` <span class="pill">${DG(p.score)} من ${DG(p.of)}</span>` |  |
| 85_panel.js:36 | `يُعاد الاختبار الآن` |  |
| 85_panel.js:36 | `يُعاد ${wd ? when : W ? `بعد درس «${esc(plain(W.title))}» ومرور يوم` : 'بعد مرور يوم'}` |  |
| 85_panel.js:36 | `بعد درس «${esc(plain(W.title))}» ومرور يوم` |  |
| 85_panel.js:36 | `بعد مرور يوم` |  |
| 85_panel.js:37 | `<span class="pill">توقّف في منتصفه</span>` |  |
| 85_panel.js:40 | `${redo ? ' ' : ''}<span class="pill">أُنجز</span>${p.entry ? ' <span class="pill think">مدخل: بالشاشة وحدها</s` |  |
| 85_panel.js:40 | ` <span class="pill think">مدخل: بالشاشة وحدها</span>` |  |
| 85_panel.js:40 | ` <span class="pill think">مؤجَّل إلى المراجعة: ${esc(def.join('، '))}</span>` |  |
| 85_panel.js:40 | ` <span class="pill">${DG(p.score)} من ${DG(p.of)}</span>` |  |
| 85_panel.js:54 | `🌱 بدأ` |  |
| 85_panel.js:54 | `🌿 يتقدّم` |  |
| 85_panel.js:54 | `🌳 متقن` |  |
| 85_panel.js:54 | `     <button class="pick" data-ac="${esc(L.id)}" data-i="${i}" data-v="1" aria-pressed="${saved[i] === true}">` |  |
| 85_panel.js:56 | `<span class="pill good">متقن بحكم الكبير</span>` |  |
| 85_panel.js:59 | `<span class="pill think">أتقنه على الشاشة، مدخل</span>` |  |
| 85_panel.js:59 | `<span class="pill good">متقن</span>` | نعم |
| 85_panel.js:60 | `<span class="pill good">متقن بحكم الكبير</span>` |  |
| 85_panel.js:61 | `<span class="pill good">ثابت بالمراجعة</span>` |  |
| 85_panel.js:62 | `<span class="pill think">مدخل: يحكم الكبير</span>` |  |
| 85_panel.js:62 | `<span class="pill think">مؤجَّل إلى المراجعة</span>` |  |
| 85_panel.js:62 | `<span class="pill">مدخل</span>` | نعم |
| 85_panel.js:64 | `تعذّر بدء الحذف، فلم يُحذف شيء` |  |
| 85_panel.js:64 | `تعذّر الوصول إلى صوره على هذا الجهاز، فلم يكتمل حذفه` |  |
| 85_panel.js:65 | `تعذّر حذف بعض بياناته (المساحة ممتلئة أو التصفّح الخاص)، فلم يكتمل حذفه` |  |
| 85_panel.js:65 | `تعذّر حذفه من نسخة ما قبل الاستعادة، فلم يكتمل حذفه` |  |
| 85_panel.js:66 | `تعذّر حفظ قائمة الأطفال بدونه، فلم يكتمل حذفه` |  |
| 85_panel.js:70 | `الطفل` | نعم |
| 85_panel.js:71 | `<p class="muted" id="kidDelNote">أُلغي حذف ${nm} الذي لم يكتمل لأنه اختير بعده، وقد يكون حُذف بعض بياناته قبل ` |  |
| 85_panel.js:73 | `<p class="muted" id="kidDelNote">${(st && KID_DEL_WHY[st.why]) \|\| 'حذف ' + nm + ' لم يكتمل'}: يبقى ${nm} في ` |  |
| 85_panel.js:73 | `حذف ` |  |
| 85_panel.js:73 | ` لم يكتمل` |  |
| 85_panel.js:79 | `مناسب` |  |
| 85_panel.js:80 | `<div class="wrap">     <div><h2>للكبار${PROFILE && PROFILE.name ? ': ' + esc(PROFILE.name) : ''}</h2><p class=` | نعم |
| 85_panel.js:82 | `صور الصيد في هذه الجلسة لم تُحفظ في الجهاز (تعذّر الوصول إلى مخزن الصور)، فلن تبقى بعد إغلاق التطبيق. ` |  |
| 85_panel.js:82 | `تعذّر حفظ التقدّم الأخير (المساحة ممتلئة أو التصفّح الخاص). ` |  |
| 85_panel.js:82 | `وُجدت بيانات تالفة فحُفظت نسخة منها وبدأت القيم من جديد: ` |  |
| 85_panel.js:82 | `وفي بعض البيانات أجزاءٌ تالفة فأُسقطت وحدها وبقي الباقي، وحُفظت نسخة منها كما كانت: ` |  |
| 85_panel.js:82 | `تغيّرت بنية دروس الوحدتين، ولم تتّسع مساحة الجهاز لنسخةٍ من التقدّم القديم، فبقي كما هو ولم يُكتب فوقه، ولا يُ` |  |
| 85_panel.js:82 | `تغيّرت بنية دروس الوحدتين (ستة دروس لكلٍّ منهما)، فبدأ التقدّم من جديد، وحُفظ التقدّم القديم كاملاً في الجهاز ` |  |
| 85_panel.js:82 | `لم تكتمل استعادة نسخةٍ سابقة (أُغلق التطبيق في أثنائها)، فأُرجع ما كان على الجهاز قبلها كاملاً.` |  |
| 85_panel.js:82 | `لم تكتمل استعادة نسخةٍ سابقة، وتعذّر إرجاع ما كان؛ وهو محفوظ في الجهاز (hp_before_restore). أعيدوا الاستعادة أ` |  |
| 85_panel.js:82 | `لم تكتمل استعادة نسخةٍ سابقة، ولم توجد نسخة مما كان قبلها.` |  |
| 85_panel.js:83 | `<p><b>${esc(plain(NL.title))}</b>${NL.bag && !NL.bag.screenOnly ? `: ${esc(NL.bag.adult)}` : ': لا يحتاج أشياء` | نعم |
| 85_panel.js:83 | `: لا يحتاج أشياء من البيت.` |  |
| 85_panel.js:84 | `<p>أُنجزت الدروس المتاحة.</p>` |  |
| 85_panel.js:85 | ` <span class="pill good">الشارة</span>` |  |
| 85_panel.js:89 | `<tr><td>تظهر بعد أول درس.</td></tr>` |  |
| 85_panel.js:90 | `<div class="card"><b>بطاقات يحكم بها الكبير</b> (ما لا يُتعلَّم من الشاشة):${done.filter(L => L.adultCard).map` |  |
| 85_panel.js:91 | `<br><span class="muted">مهمة البيت: ${esc(homeTask(L.id))}</span>` | نعم |
| 85_panel.js:91 | `<br>تظهر هنا بعد أول درس.` |  |
| 85_panel.js:92 | `<div class="card"><b>قياسات مهمة البيت</b> (أدخلها الطفل بنفسه، ولا صواب فيها ولا خطأ):${Object.entries(PROG.h` |  |
| 85_panel.js:92 | `${DG(x.cm)} سم${x.mm ? ' ' + DG(x.mm) + ' ملم' : ''}` |  |
| 85_panel.js:92 | ` ملم` |  |
| 85_panel.js:93 | `الشيء ${DG(i + 1)}: قدّره ${DG(x.est)} سم، وقاسه ${len(x)}` |  |
| 85_panel.js:93 | `القطعة كلها` |  |
| 85_panel.js:93 | `الجزء الأول` |  |
| 85_panel.js:93 | `الجزء الثاني` |  |
| 85_panel.js:93 | `قياس` |  |
| 85_panel.js:93 | `<br>خيط الكوب: ${DG(h.cup)} سم` |  |
| 85_panel.js:93 | `<br>سؤال المراجعة (بعد أسبوع):` |  |
| 85_panel.js:93 | `<br>قياس المراجعة (بعد أسبوع): ${len(h.again)}${h.again.zero ? `، وقال إنه وضع الصفر ${h.again.zero === 'start` |  |
| 85_panel.js:93 | `، وقال إنه وضع الصفر ${h.again.zero === 'start' ? 'عند بداية الشيء' : 'عند حافة المسطرة'}` |  |
| 85_panel.js:93 | `عند بداية الشيء` |  |
| 85_panel.js:93 | `عند حافة المسطرة` |  |
| 85_panel.js:94 | `<table><thead><tr><th>الفكرة</th><th>المرحلة</th><th>الموعد</th></tr></thead><tbody>${Object.entries(PROG.srs)` | نعم |
| 85_panel.js:96 | `<tr><td>${esc(conceptName(L, C))}</td><td>${DG(Math.min(x.step, 4))} من ${DG(4)}</td><td>${x.due == null ? '<s` | نعم |
| 85_panel.js:96 | `<span class="pill good">ثابت</span>` | نعم |
| 85_panel.js:96 | `<span class="pill think">اليوم</span>` | نعم |
| 85_panel.js:96 | `بعد ` | نعم |
| 85_panel.js:96 | `يوم واحد` | نعم |
| 85_panel.js:96 | `يومين` | نعم |
| 85_panel.js:96 | `أيام` | نعم |
| 85_panel.js:96 | `يوماً` | نعم |
| 85_panel.js:96 | `<p>تبدأ بعد أول درس.</p>` |  |
| 85_panel.js:97 | `<p>${{ glance: 'اللمحة السريعة', fluency: 'أصابعي الخمس', story: 'قصص الواحة' }[k] \|\| k}: ${DG(s.ok \|\| 0)}` | نعم |
| 85_panel.js:97 | `اللمحة السريعة` |  |
| 85_panel.js:97 | `أصابعي الخمس` |  |
| 85_panel.js:97 | `قصص الواحة` |  |
| 85_panel.js:98 | `لا شيء يدعو للقلق.` | نعم |
| 85_panel.js:99 | `<p class="muted">«كيف كان؟»: ${esc(faces.join(' · '))}</p>` | نعم |
| 85_panel.js:101 | `لا شيء بعد` | نعم |
| 85_panel.js:103 | `درس واحد` | نعم |
| 85_panel.js:103 | `درسان` | نعم |
| 85_panel.js:103 | `دروس` | نعم |
| 85_panel.js:103 | `درساً` | نعم |
| 85_panel.js:103 | `بلا حدّ` | نعم |
| 85_panel.js:104 | `درس واحد` | نعم |
| 85_panel.js:104 | `درسان` | نعم |
| 85_panel.js:104 | `دروس` | نعم |
| 85_panel.js:104 | `درساً` | نعم |
| 85_panel.js:105 | `تعمل` | نعم |
| 85_panel.js:105 | `متوقفة` | نعم |
| 85_panel.js:107 | `كل الجمل مسموعة` | نعم |
| 85_panel.js:107 | `الأسئلة فقط مسموعة` | نعم |
| 85_panel.js:107 | `مكتوبة بلا صوت` | نعم |
| 85_panel.js:108 | `تعمل` | نعم |
| 85_panel.js:108 | `متوقفة` | نعم |
| 85_panel.js:109 | `تخطّى ${esc(PROFILE && PROFILE.name \|\| 'الطفل')} القراءة ${nw(n, 'مرةً واحدة', 'مرتين', 'مرات', 'مرة')}.` | نعم |
| 85_panel.js:109 | `الطفل` | نعم |
| 85_panel.js:109 | `مرةً واحدة` | نعم |
| 85_panel.js:109 | `مرتين` | نعم |
| 85_panel.js:109 | `مرات` | نعم |
| 85_panel.js:109 | `مرة` | نعم |
| 85_panel.js:111 | `المرحلة الأولى` | نعم |
| 85_panel.js:111 | `المرحلة الثانية` | نعم |
| 85_panel.js:111 | `المرحلة الثالثة` | نعم |
| 85_panel.js:111 | `المرحلة الرابعة` | نعم |
| 85_panel.js:113 | `بلا اسم` | نعم |
| 85_panel.js:113 | `<button class="pick" data-del="${esc(k.id)}">حذف ${esc(k.name \|\| 'الطفل')}</button>` |  |
| 85_panel.js:113 | `الطفل` | نعم |
| 85_panel.js:115 | `<p class="note" id="noTts">صوت الجهاز لا يقرأ العربية الآن، فتُعرض الجمل مكتوبةً بزمن قراءتها. ${window.Androi` |  |
| 85_panel.js:115 | `لإضافة الصوت: الإعدادات ← اللغة والإدخال ← تحويل النص إلى كلام ← تثبيت بيانات الصوت العربية.` |  |
| 85_panel.js:115 | `لإضافة الصوت: ثبّتوا الصوت العربي في إعدادات الكلام في الجهاز، ثم أعيدوا فتح التطبيق.` |  |
| 85_panel.js:121 | `إعادة قفل الدروس` | نعم |
| 85_panel.js:121 | `فتح كل الدروس للتجربة` | نعم |
| 85_panel.js:122 | `<p><b>سجلّ الأعطال</b> (يُرسل عند البلاغ):</p><pre class="errlog" dir="ltr">${esc(LOG.errors.slice(-8).map(e =` |  |
| 85_panel.js:129 | `متأكد؟ يُحذف تقدّمه وصوره كلها` |  |
| 85_panel.js:146 | `متأكد؟ يُمحى التقدّم كله لهذا الطفل، وصوره` |  |
| 85_panel.js:148 | `بدء كل الدروس من جديد` | نعم |
| 85_panel.js:149 | `لم يُمحَ شيء لأن التطبيق فُتح في نافذة أخرى.` |  |
| 85_panel.js:149 | `تعذّر حذف صور هذا الطفل من الجهاز، فلم يُمحَ شيء. جرّبوا مرة أخرى.` |  |
| 85_panel.js:152 | `حُذفت الصور، لكن تعذّر حفظ البدء من جديد في الجهاز كاملاً؛ قد يعود بعض التقدّم بعد إعادة فتح التطبيق.` |  |
| 85_panel.js:156 | `يستورد…` |  |
| 85_panel.js:157 | `يستورد… ` |  |
| 85_panel.js:158 | `استُورد ${nw(r.imported, 'تسجيل واحد', 'تسجيلان', 'تسجيلات', 'تسجيلاً')}، فصارت الحزمة ${DG(r.have)} من ${DG(r` |  |
| 85_panel.js:158 | `تسجيل واحد` |  |
| 85_panel.js:158 | `تسجيلان` |  |
| 85_panel.js:158 | `تسجيلات` |  |
| 85_panel.js:158 | `تسجيلاً` |  |
| 85_panel.js:158 | `لم يُستورد أي تسجيل.` |  |
| 85_panel.js:158 | ` وأُهمل ملف واحد لا يطابق اسمه جملة في الدروس: ${r.unknown[0]}.` |  |
| 85_panel.js:158 | ` وأُهمل ${nw(r.unknown.length, 'ملف واحد', 'ملفان', 'ملفات', 'ملفاً')} لا تطابق أسماؤها جملاً في الدروس، أوّله` |  |
| 85_panel.js:158 | `ملف واحد` |  |
| 85_panel.js:158 | `ملفان` |  |
| 85_panel.js:158 | `ملفات` |  |
| 85_panel.js:158 | `ملفاً` |  |
| 85_panel.js:158 | ` وما لم يُسجَّل بعد يقرؤه صوت الجهاز.` |  |
| 85_panel.js:160 | `هذا ليس ملف zip.` |  |
| 85_panel.js:160 | `ملف zip تالف.` |  |
| 85_panel.js:160 | `هذا المتصفح لا يفتح ملفات zip المضغوطة؛ اختر الملفات الصوتية نفسها.` |  |
| 85_panel.js:160 | `تعذّر الحفظ في الجهاز (التصفّح الخاص؟).` |  |
| 85_panel.js:160 | `توقّف الاستيراد لأن التطبيق فُتح في نافذة أخرى؛ ما استُورد قبلها باقٍ.` |  |
| 85_panel.js:160 | `تعذّر الاستيراد.` |  |
| 85_panel.js:161 | `متأكد؟ يعود صوت الجهاز` |  |
| 85_panel.js:162 | `حذف الحزمة` | نعم |
| 85_panel.js:163 | `لم تُحذف الحزمة لأن التطبيق فُتح في نافذة أخرى.` |  |
| 85_panel.js:163 | `تعذّر حذف الحزمة من الجهاز، فبقيت كما هي. جرّبوا مرة أخرى.` |  |
| 85_panel.js:164 | `حُذفت الحزمة.` |  |
| 85_panel.js:168 | `حُفظ الملف في المكان الذي اخترتموه.` |  |
| 85_panel.js:168 | `لم يُحفظ الملف: أُغلقت نافذة الحفظ.` |  |
| 85_panel.js:168 | `تعذّر حفظ الملف. جرّبوا مكاناً آخر.` |  |
| 85_panel.js:168 | `اختاروا مكان حفظ الملف…` |  |
| 85_panel.js:169 | `أُرسل الملف إلى التنزيلات في هذا المتصفح. تأكّدوا من وجوده هناك قبل الاعتماد عليه.` |  |
| 85_panel.js:173 | `هذا الملف أكبر من أن يكون نسخةً من واحة الرياضيات، فلم يُفتح.` |  |
| 85_panel.js:175 | `هذا ليس ملف نسخة من واحة الرياضيات.` |  |
| 85_panel.js:175 | `هذا ليس ملف نسخة من واحة الرياضيات.` |  |
| 85_panel.js:175 | `ملف النسخة فارغ.` |  |
| 85_panel.js:175 | `ملف النسخة بلا أطفال.` |  |
| 85_panel.js:175 | `في الملف بيانات لا يعرفها التطبيق، فلم يُستعمل.` |  |
| 85_panel.js:175 | `ملف النسخة تالف، فلم يُستعمل.` |  |
| 85_panel.js:175 | `هذه النسخة من إصدارٍ آخر للتطبيق بغير بنية دروسه الحالية، فلم تُستعمل.` |  |
| 85_panel.js:175 | `ملف النسخة تالف، فلم يُستعمل.` |  |
| 85_panel.js:176 | `<p>في النسخة: ${chk.kids.map(k => esc(k.name \|\| 'بلا اسم') + ' (' + (k.done ? 'أنجز ' + nw(k.done, 'درساً وا` |  |
| 85_panel.js:176 | `بلا اسم` | نعم |
| 85_panel.js:176 | `أنجز ` |  |
| 85_panel.js:176 | `درساً واحداً` |  |
| 85_panel.js:176 | `درسين` |  |
| 85_panel.js:176 | `دروس` | نعم |
| 85_panel.js:176 | `درساً` | نعم |
| 85_panel.js:176 | `لم يبدأ` |  |
| 85_panel.js:178 | `متأكد؟ يُستبدل ما على هذا الجهاز` |  |
| 85_panel.js:184 | `استُعيدت النسخة.` |  |
| 85_panel.js:184 | ` وتعذّر حذف صور من ليس في النسخة، فبقيت على الجهاز.` |  |
| 85_panel.js:184 | ` يُعاد فتح التطبيق…` |  |
| 85_panel.js:184 | `لم تُستعَد النسخة: تعذّر أولاً حفظ نسخةٍ مما على الجهاز (المساحة ممتلئة؟)، فلم يتغيّر شيء.` |  |
| 85_panel.js:185 | `لم تُستعَد النسخة: تعذّرت كتابة بياناتها (المساحة ممتلئة؟)، فبقي ما على الجهاز كما كان.` |  |
| 85_panel.js:185 | `لم تُستعَد النسخة، وتعذّر إرجاع ما كان في الحال؛ يُعاد فتح التطبيق ليُرجعه من نسخته المحفوظة.` |  |
| 85_panel.js:189 | `في التطبيق: ${DG(VBUNDLE.n)} من ${DG(voiceIds().size)} تسجيلاً` |  |
| 85_panel.js:189 | `حزمة الصوت: ${DG(VPACK.n)} من ${DG(voiceIds().size)} تسجيلاً` |  |
| 85_panel.js:189 | `صوت الجهاز (لا حزمة مستوردة)` | نعم |
| 86_backup.js:15 | `واحة_الرياضيات_نسخة_` |  |

## الجمل المركّبة من مقاطع (235 موضعاً)

المقطع الثاني يُلحق بالأول في الفقاعة (append) ويُقال بعده، فترتيب الكلمات بالإنجليزية يتبع ترجمة كل مقطع وحده. والنمط الغالب «سؤالٌ ينتهي بنقطتين + عدد» («Touch the number card:» + «seven») يصحّ بالإنجليزية كما هو؛ والمقطع الذي يقع في وسط جملة («كَمْ يَحْتَاجُ» + العدد + «لِيَصِيرَ عَشَرَةً؟») يُترجم ليصحّ الترتيب نفسه («How many more does» + «seven» + «need to make ten?»). انظر i18n/README.md، «الجمل المركّبة».

| الموضع | الجمل |
|---|---|
| 10_speech.js:91 | — |
| 10_speech.js:198 | — |
| 31_numtools.js:84 | `gen.op.plus` `gen.op.minus` + عدد |
| 31_numtools.js:85 | `gen.op.eq` + عدد |
| 41_items_num.js:90 | `gen.produce.together` `gen.produce.ask` + عدد |
| 41_items_num.js:92 | `gen.produce.together` `gen.produce.ask` + عدد |
| 41_items_num.js:100 | `gen.produce.reveal` + عدد |
| 41_items_num.js:134 | `gen.digit.touch` + عدد |
| 41_items_num.js:173 | `gen.produce.reveal` + عدد |
| 41_items_num.js:237 | `gen.build.reveal` + عدد |
| 41_items_num.js:252 | `gen.shelves.ask` `gen.split.cover` `gen.split.white` + عدد |
| 41_items_num.js:357 | — + عدد |
| 41_items_num.js:363 | `gen.build.reveal` + عدد |
| 41_items_num.js:394 | `gen.fact.ask` |
| 41_items_num.js:413 | `gen.story.ask` |
| 41_items_num.js:414 | `gen.story.ask` |
| 44_items_u4.js:291 | `gen.lay.reveal` + عدد |
| 44_items_u4.js:534 | `gen.teen.buildTogether` + عدد |
| 44_items_u4.js:540 | `gen.teen.split` + عدد |
| 44_items_u4.js:542 | `gen.teen.reveal` + عدد |
| 44_items_u4.js:586 | `gen.teen.traceTogether` + عدد |
| 44_items_u4.js:602 | `gen.friend.together` `gen.friend.ask` `gen.friend.ten` + عدد |
| 44_items_u4.js:695 | `gen.backTen.takeOne` `gen.backTen.takeTwo` `gen.backTen.take` + عدد |
| 44_items_u4.js:696 | `gen.backTen.fromFrame` |
| 44_items_u4.js:697 | `gen.backTen.first` |
| 48_scenes_u4.js:303 | — + عدد |
| 49_m2_home.js:36 | `gen.rul.and` |
| 49_m2_lines.js:21 | `gen.geo.` `gen.ltr.` |
| 49_m2_lines.js:22 | `gen.ltr.` |
| 49_m2_lines.js:110 | `gen.geo.together.grid` `gen.geo.gridQ` `gen.geo.thenUp` + عدد |
| 49_m2_lines2_cross.js:130 | `gen.crs.together.draw` `gen.crs.drawQ` + عدد |
| 49_m2_lines2_cross.js:268 | `gen.rul.and` |
| 49_m2_lines3_angles.js:29 | — |
| 49_m2_r_len.js:77 | `gen.len.together.tool` `gen.len.th.` |
| 49_m2_r_len.js:82 | `gen.len.reveal.tool` `gen.len.tool.` |
| 49_m2_r_len.js:91 | `gen.len.th.` |
| 49_m2_r_len.js:117 | `gen.len.reveal.tape` |
| 49_m2_r_len.js:130 | `gen.len.together.conv` |
| 49_m2_r_len.js:135 | `gen.len.reveal.conv` |
| 49_m2_r_len.js:156 | `gen.len.reveal.mul` `gen.len.reveal.div` `gen.len.f.` |
| 49_m2_r_len.js:166 | — |
| 49_m2_r_len.js:171 | `gen.len.reveal.conv` |
| 49_m2_r_len.js:244 | `gen.len.reveal.calc` |
| 49_m2_r_len.js:260 | `gen.len.reveal.sense` |
| 49_m2_r_len.js:274 | `gen.len.reveal.round` |
| 49_m2_r_len.js:308 | `gen.len.together.est` `gen.len.ref.` |
| 49_m2_r_len.js:309 | `gen.len.thm.` |
| 49_m2_r_len.js:313 | `gen.len.hint.est` `gen.len.ref.` |
| 49_m2_r_len.js:314 | `gen.len.reveal.est` |
| 49_m2_ruler.js:46 | — + عدد |
| 49_m2_ruler.js:195 | `gen.rul.and` `gen.rul.reveal.near` |
| 49_m2_ruler.js:210 | `gen.rul.together.draw` `gen.rul.drawQ` `gen.rul.and` |
| 49_m2_ruler.js:219 | `gen.rul.and` |
| 49_m2_ruler.js:263 | `gen.rul.and` |
| 49_m2_s_area.js:12 | — + عدد |
| 49_m2_s_area.js:13 | `gen.ar.m.one` `gen.ar.m.two` + عدد |
| 49_m2_s_area.js:115 | `gen.ar.sqFour` `gen.ar.halfP` + عدد |
| 49_m2_s_area.js:131 | `gen.ar.halves` + عدد |
| 49_m2_s_area.js:148 | `gen.ar.rowOf` + عدد |
| 49_m2_s_area.js:201 | `gen.ar.sit.` `gen.ar.together.pa` |
| 49_m2_s_area.js:215 | `gen.ar.together.claim` `gen.ar.isRight` |
| 49_m2_s_area.js:273 | `gen.ar.together.drawP` `gen.ar.together.drawD` `gen.ar.together.drawA` `gen.cp.and` |
| 49_m2_s_area.js:285 | `gen.ar.reveal.draw` `gen.ar.andW` + عدد |
| 49_m2_s_area.js:405 | `gen.ar.reveal.fp` + عدد |
| 49_m2_s_area.js:436 | `gen.ar.reveal.tl` + عدد |
| 49_m2_t_frac.js:18 | — |
| 49_m2_t_frac.js:155 | `gen.fr.reveal.cells` + عدد |
| 49_m2_t_frac.js:269 | `gen.fr.reveal.set` + عدد |
| 49_m2_t_frac.js:292 | `gen.fr.reveal.set` + عدد |
| 49_m2_u_comp.js:50 | `gen.cp.sit.` |
| 49_m2_u_comp.js:70 | `gen.cp.task.` |
| 49_m2_u_comp.js:120 | `gen.cp.together.sas` `gen.cp.sideIs` |
| 49_m2_u_comp.js:233 | `gen.cp.together.sss` `gen.cp.and` |
| 49_m2_u_comp.js:295 | `gen.cp.together.flower` `gen.cp.hint.flower` `gen.cp.reveal.flower` + عدد |
| 49_m2_v_calc.js:56 | `gen.calc.eqHow` |
| 49_m2_v_calc.js:57 | `gen.calc.` |
| 49_m2_v_calc.js:58 | `gen.calc.seqQ` |
| 49_m2_v_calc.js:65 | `gen.calc.reveal` |
| 49_m3_0_dec.js:36 | `gen.dec.reveal.cm` |
| 49_m3_0_dec.js:46 | `gen.dec.q.conv` |
| 49_m3_0_dec.js:51 | `gen.dec.reveal.conv` |
| 49_m3_0_dec.js:62 | `gen.dec.together.ptr` `gen.dec.q.ptr` |
| 49_m3_0_dec.js:127 | `gen.dec.reveal.conv` |
| 49_m3_0_dec4b.js:37 | `gen.dec.q.rgPtr` |
| 49_m3_0_dec4b.js:60 | `gen.dec.reveal.rgPtr` `gen.dec.reveal.conv` |
| 49_m3_0_dec4b.js:100 | `gen.dec.q.dfSub` |
| 49_m3_0_dec4b.js:145 | `gen.dec.reveal.dfSum` |
| 49_m3_0_dec4b.js:147 | `gen.dec.reveal.dfLeft` |
| 49_m3_0_dec4b.js:149 | `gen.dec.reveal.dfPiece` |
| 49_m3_0_dec4b.js:150 | `gen.dec.reveal.dfFence` |
| 49_m3_a_angsum.js:89 | `gen.as.reveal.missing` |
| 49_m3_a_angsum.js:200 | `gen.as.reveal.missing` |
| 49_m3_a_angsum.js:226 | `gen.as.q.claim` `gen.as.c.` |
| 49_m3_a_angsum.js:227 | `gen.as.q.claim` `gen.as.c.` |
| 49_m3_a_angsum.js:229 | `gen.as.q.claim` `gen.as.c.` |
| 49_m3_a_angsum.js:292 | `gen.as.reveal.missing` |
| 49_m3_b_diag.js:54 | `gen.dq.together.` `gen.dq.only.` `gen.dq.n.isoTrap` `gen.poly.q.` `gen.dq.q.` |
| 49_m3_b_diag.js:99 | `gen.dec.reveal.conv` |
| 49_m3_b_diag.js:163 | `gen.as.reveal.missing` |
| 49_m3_b_diag.js:191 | `gen.dq.together.names` `gen.dq.q.names` `gen.poly.q.` |
| 49_m3_b_diag4b.js:183 | `gen.dq.fam.best` `gen.poly.q.` |
| 49_m3_c_height.js:108 | `gen.ht.reveal.num` |
| 49_m3_c_height.js:127 | `gen.ht.reveal.num` |
| 49_m3_c_height.js:146 | `gen.ht.reveal.num` |
| 49_m3_c_height4b.js:121 | `gen.ht.reveal.apex` `gen.ht.reveal.crane` `gen.ht.reveal.num` |
| 49_m3_c_height4b.js:165 | `gen.ht.reveal.num` |
| 49_m3_c_height4b.js:204 | `gen.ht.reveal.num` |
| 49_m3_c_height4b.js:245 | `gen.ht.reveal.tuneB` `gen.ht.reveal.tune` `gen.ht.reveal.num` |
| 49_m3_d_area2.js:62 | `gen.ht.reveal.num` |
| 49_m3_d_area2.js:105 | `gen.ht.reveal.num` |
| 49_m3_d_area2.js:193 | `gen.ht.reveal.num` |
| 49_m3_d_area2.js:210 | `gen.ht.reveal.num` |
| 49_m3_d_area2.js:227 | `gen.ht.reveal.num` |
| 49_m3_d_area2.js:252 | `gen.ht.reveal.num` |
| 49_m3_d_area2.js:285 | `gen.ht.reveal.num` |
| 49_m3_d_area4b.js:74 | `gen.a2.reveal.parts` `gen.ht.reveal.pick` `gen.ht.reveal.num` |
| 49_m3_d_area4b.js:156 | `gen.a2.reveal.cut` `gen.ht.reveal.num` |
| 49_m3_d_area4b.js:207 | `gen.ht.reveal.num` `gen.a2.reveal.mul` `gen.a2.reveal.div` |
| 49_m3_e_coord.js:78 | `gen.co.together.place` `gen.co.q.place` |
| 49_m3_e_coord.js:95 | `gen.co.reveal.place` |
| 49_m3_e_coord.js:119 | `gen.co.together.where` `gen.co.q.where` |
| 49_m3_e_coord.js:145 | `gen.ht.reveal.num` + عدد |
| 49_m3_e_coord.js:209 | `gen.ht.reveal.num` + عدد |
| 49_m3_e_coord4b.js:53 | `gen.co.reveal.treasX` + عدد |
| 49_m3_e_coord4b.js:54 | `gen.co.reveal.place` |
| 49_m3_e_coord4b.js:85 | `gen.co.reveal.ship` |
| 49_m3_e_coord4b.js:119 | `gen.co.reveal.travelWalk` `gen.ht.reveal.num` + عدد |
| 49_m3_e_coord4b.js:164 | `gen.co.reveal.place` |
| 49_m3_f_xf.js:77 | `gen.xf.q.tr` |
| 49_m3_f_xf.js:225 | `gen.xf.k.` `gen.ht.reveal.num` `gen.deg.` + عدد |
| 49_m3_f_xf.js:309 | `gen.xf.together.det` `gen.xf.q.det` `gen.xf.td.` |
| 49_m3_f_xf4b.js:30 | `gen.xf.q.mir.` |
| 49_m3_f_xf4b.js:102 | `gen.xf.reveal.train` `gen.xf.reveal.wagon` |
| 49_m3_f_xf4b.js:150 | `gen.xf.reveal.rotWheel` `gen.xf.rn.` |
| 49_m3_g_circ.js:86 | `gen.ci.reveal.calc` |
| 49_m3_g_circ.js:97 | — |
| 49_m3_g_circ.js:119 | `gen.ci.together.` `gen.ci.q.` |
| 49_m3_g_circ.js:126 | `gen.ci.reveal.calc` |
| 49_m3_g_circ.js:138 | `gen.ci.together.grid` `gen.ci.hint.grid` `gen.ci.reveal.calc` |
| 49_m3_g_circ4b.js:10 | — |
| 49_m3_h_solid.js:58 | `gen.so.together.count` `gen.so.hint.count` `gen.so.reveal.count` + عدد |
| 49_m3_h_solid.js:94 | `gen.so.reveal.count` + عدد |
| 49_m3_h_solid.js:186 | `gen.so.together.sa` `gen.so.hint.saC` `gen.so.hint.sa` `gen.ci.reveal.calc` |
| 49_m3_h_solid4b.js:68 | `gen.so.reveal.count` `gen.so.reveal.hidE` `gen.so.reveal.hidV` + عدد |
| 49_m3_h_solid4b.js:219 | `gen.so.reveal.wfaces` `gen.so.reveal.wrap` |
| 49_m3_i_vol.js:30 | `gen.vo.together.count` `gen.vo.hint.count` `gen.so.reveal.count` + عدد |
| 49_m3_i_vol.js:54 | `gen.so.reveal.count` + عدد |
| 49_m3_i_vol.js:59 | `gen.vo.together.calc` `gen.vo.hint.calc` `gen.ci.reveal.calc` |
| 49_m3_i_vol4b.js:39 | `gen.vo.reveal.row` + عدد |
| 49_m3_i_vol4b.js:40 | `gen.vo.reveal.layer` + عدد |
| 49_m3_i_vol4b.js:41 | `gen.so.reveal.count` + عدد |
| 49_m3_i_vol4b.js:72 | `gen.ci.reveal.calc` |
| 49_m3_i_vol4b.js:87 | `gen.vo.together.gift` `gen.vo.q.gift` + عدد |
| 49_m3_i_vol4b.js:110 | `gen.vo.reveal.fit` `gen.vo.reveal.smart` `gen.vo.box.` |
| 49_m3_j_ratio.js:37 | `gen.ra.together.table` `gen.ra.hint.table` `gen.ra.reveal.table` + عدد |
| 49_m3_j_ratio.js:56 | — |
| 49_m3_j_ratio.js:93 | — |
| 49_m3_j_ratio.js:103 | `gen.en.together.area` `gen.en.hint.area` `gen.en.reveal.area` |
| 49_m3_j_ratio.js:104 | — |
| 49_m3_j_ratio.js:188 | `gen.sc.together.conv` `gen.sc.hint.conv` `gen.sc.reveal.conv` |
| 49_m3_j_ratio.js:189 | `gen.sc.q.upEnd` `gen.sc.q.downEnd` |
| 49_m3_j_ratio.js:219 | `gen.sc.together.draw` `gen.sc.q.drawEnd` |
| 49_m3_j_ratio.js:227 | `gen.sc.reveal.conv` |
| 49_m3_j_ratio.js:233 | `gen.sc.q.roomEnd` |
| 49_m3_j_ratio4b.js:97 | `gen.rb.reveal.batch` + عدد |
| 49_m3_j_ratio4b.js:98 | `gen.rb.reveal.split` + عدد |
| 49_m3_j_ratio4b.js:99 | `gen.rb.reveal` + عدد |
| 49_m3_j_ratio4b.js:162 | `gen.lens.reveal.kA` `gen.lens.reveal.k` + عدد |
| 49_m3_j_ratio4b.js:163 | `gen.lens.reveal.copies` `gen.lens.reveal.area` + عدد |
| 49_m3_j_ratio4b.js:239 | `gen.cm.reveal.paper` |
| 49_m3_j_ratio4b.js:240 | `gen.cm.reveal.school` `gen.cm.reveal.route` `gen.cm.reveal` |
| 49_m4_a_angrel.js:61 | `gen.ar.q.compEnd` `gen.ar.q.suppEnd` |
| 49_m4_a_angrel.js:85 | `gen.ar.q.vertOpp` `gen.ar.q.vertAdj` |
| 49_m4_a_angrel.js:118 | `gen.ar.q.trCalcEnd` |
| 49_m4_b_pre.js:81 | `gen.pre.together.sim` `gen.pre.hint.sim` `gen.pre.reveal.sim` + عدد |
| 49_m4_b_pre.js:98 | `gen.pre.together.py` `gen.pre.hint.py` `gen.pre.reveal.py` + عدد |
| 49_m4_b_pre.js:116 | `gen.pre.together.dist` `gen.pre.hint.dist` `gen.pre.reveal.dist` + عدد |
| 49_m4_b_pre.js:132 | `gen.pre.q.inscEnd` |
| 49_m4_b_pre.js:157 | `gen.pre.together.cyl` `gen.pre.hint.cyl` `gen.ci.reveal.calc` |
| 49_m4_c_proof.js:178 | `gen.pf.together.range` `gen.pf.hint.range` `gen.pf.reveal.range` + عدد |
| 49_m4_c_proof.js:209 | `gen.pf.together.polyTri` `gen.pf.hint.polyTri` `gen.pf.reveal.polyTri` + عدد |
| 49_m4_c_proof.js:282 | `gen.pf.reveal.build` + عدد |
| 49_m4_c_proof4b.js:191 | `gen.pf.reveal.polyTimes` `gen.pf.reveal.polySides` `gen.pf.reveal.polyCount` + عدد |
| 49_m4_d_cong.js:93 | `gen.cg.together.perp` `gen.cg.hint.perp` `gen.cg.reveal.perp` |
| 49_m4_d_cong4b.js:211 | `gen.en.reveal.zmK` `gen.en.k.` `gen.en.reveal.zm` |
| 49_m4_e_pyth.js:25 | `gen.py.together.sq` `gen.py.hint.sq` `gen.py.reveal.sq` |
| 49_m4_e_pyth.js:49 | `gen.py.together.leg` `gen.py.hint.leg` `gen.py.reveal.leg` + عدد |
| 49_m4_e_pyth.js:61 | `gen.py.together.approx` `gen.py.hint.approx` `gen.py.reveal.approx` `gen.py.v.` |
| 49_m4_e_pyth4b.js:64 | `gen.py.reveal.grFillA` `gen.py.reveal.grFillB` + عدد |
| 49_m4_e_pyth4b.js:65 | `gen.py.reveal.grLeg` `gen.py.reveal.sq` + عدد |
| 49_m4_e_pyth4b.js:111 | `gen.py.reveal.rtOut` + عدد |
| 49_m4_e_pyth4b.js:112 | `gen.py.reveal.sq` |
| 49_m4_e_pyth4b.js:166 | `gen.py.reveal.pumpShortest` + عدد |
| 49_m4_e_pyth4b.js:167 | `gen.py.reveal.pumpLeg` `gen.py.reveal.pumpHyp` + عدد |
| 49_m4_f_coord4.js:117 | `gen.c4.pt.` `gen.c4.eq.` |
| 49_m4_f_coord4.js:135 | `gen.c4.reveal.` `gen.c4.go.` |
| 49_m4_f_coord4.js:147 | `gen.c4.pt.` |
| 49_m4_f_coord4.js:153 | `gen.c4.together.read` `gen.c4.hint.read` `gen.c4.reveal.read` `gen.c4.pt.` |
| 49_m4_f_coord4.js:163 | `gen.c4.together.dist` `gen.c4.hint.dist` `gen.c4.reveal.dist` `gen.py.v.` + عدد |
| 49_m4_f_coord4.js:186 | `gen.c4.together.slope` `gen.c4.hint.slope` `gen.c4.reveal.slope` `gen.c4.m.` |
| 49_m4_f_coord4.js:201 | `gen.c4.together.eq` `gen.c4.hint.eq` `gen.c4.reveal.eq` `gen.c4.eq.` |
| 49_m4_f_coord4.js:217 | `gen.c4.eq.` `gen.c4.q.onPt` `gen.c4.pt.` |
| 49_m4_f_coord4.js:223 | `gen.c4.together.findB` `gen.c4.hint.findB` `gen.c4.reveal.eq` `gen.c4.eq.` |
| 49_m4_f_coord4.js:230 | `gen.c4.slope.` `gen.c4.q.findBPt` `gen.c4.pt.` |
| 49_m4_f_coord4.js:236 | `gen.c4.together.perp` `gen.c4.hint.perp` `gen.c4.reveal.perp` `gen.c4.m.` |
| 49_m4_f_coord4.js:241 | `gen.c4.slope.` `gen.c4.q.perpEnd` |
| 49_m4_f_coord4b.js:4 | — |
| 49_m4_f_coord4b.js:44 | `gen.c4.reveal.pt` `gen.c4.go.` |
| 49_m4_f_coord4b.js:89 | `gen.c4.reveal.dist` `gen.py.v.` + عدد |
| 49_m4_f_coord4b.js:131 | `gen.c5.reveal.int` `gen.c5.reveal.p2` `gen.c4.reveal.pt` `gen.c4.go.` |
| 49_m4_g_circ4.js:35 | `gen.ci4.together.half` `gen.ci4.hint.half` `gen.ci4.reveal.half` + عدد |
| 49_m4_g_circ4.js:77 | `gen.ci4.together.tanLen` `gen.ci4.hint.tanLen` `gen.ci4.reveal.half` + عدد |
| 49_m4_g_circ4.js:99 | `gen.ci4.q.tanAngEnd` |
| 49_m4_g_circ4.js:119 | `gen.ci4.q.ang.` |
| 49_m4_g_circ4.js:129 | `gen.ci4.together.sector` `gen.ci4.hint.sector` `gen.ci4.reveal.` |
| 49_m4_g_circ4b.js:57 | `gen.c6.reveal.diam` `gen.c6.reveal.dist` + عدد |
| 49_m4_g_circ4b.js:109 | `gen.c6.reveal.tanLen` `gen.c6.reveal.tanMove` `gen.c6.reveal.tan` + عدد |
| 49_m4_h_vol4.js:56 | `gen.c7.together.vol` `gen.c7.hint.vol.` `gen.ci.reveal.calc` |
| 49_m4_h_vol4.js:91 | `gen.c7.together.sa` `gen.c7.hint.sa.` `gen.ci.reveal.calc` |
| 49_m4_h_vol4.js:113 | `gen.c7.together.conv` `gen.c7.hint.conv` `gen.ci.reveal.calc` |
| 49_m4_h_vol4.js:120 | `gen.c7.q.convTo.` |
| 49_m4_h_vol4b.js:59 | `gen.ci.reveal.calc` |
| 49_m4_h_vol4b.js:112 | `gen.ci.reveal.calc` |
| 49_m4_h_vol4b.js:146 | `gen.ci.reveal.calc` |
| 49_m4_h_vol4b.js:193 | `gen.ci.reveal.calc` |
| 49_m4_i_trig.js:65 | `gen.c8.together.pb` `gen.c8.hint.pb.` `gen.ci4.reveal.half` + عدد |
| 49_m4_i_trig.js:98 | `gen.c8.together.ratio` `gen.c8.hint.ratio.` `gen.c8.reveal.ratio` `gen.c8.v.` |
| 49_m4_i_trig.js:112 | `gen.c8.together.table` `gen.c8.hint.table` `gen.c8.reveal.ratio` `gen.c8.v.` |
| 49_m4_i_trig.js:118 | `gen.c8.q.tableEnd` |
| 49_m4_i_trig.js:131 | `gen.c8.together.height` `gen.c8.hint.height` `gen.c8.reveal.height` |
| 49_m4_i_trig.js:293 | `gen.ci4.reveal.half` + عدد |
| 49_m4_i_trig.js:316 | `gen.c8.reveal.ratio` `gen.c8.v.` |
| 49_m4_j_xf9.js:158 | — + عدد |
| 49_m4_j_xf9.js:197 | `gen.c9.then` `gen.c9.first` `gen.c9.tr.` `gen.c9.n.` `gen.c9.q.compEnd.` |
| 49_u5_grid.js:54 | `gen.grid.together.tap` + عدد |

## رسومٌ مرتّبة من اليمين (44 موضعاً: قُلب 31)

العنصر الأول في أقصى يمين المسرح في العربية. في الإنجليزية تُرتَّب من اليسار برقع src/en/patches_ltr.mjs (كل رقعة تطابق مصدرها وإلا توقّف البناء)، ومعها دوالّ عامة لا يكشفها هذا النمط: worldPoly (الرؤوس من الأعلى على اليسار مع عقارب الساعة)، وإطار العشرة، وcardRow، وlayoutPts، ولوحة الفئات، وصفّ النمط. ولا يُقلب ما كان حركةً نحو شيءٍ مرسوم، أو y لا x، أو هندسةً لا ترتيب قراءة (LTR_KEPT). والنصّ الإنجليزي يصف ما يفعله الرسم بعد القلب («starting with the top one on the left»).

| الموضع | النمط | في الإنجليزية |
|---|---|---|
| 22_chars.js:40 | `176 - i * 50` | قُلب |
| 41_items_num.js:246 | `300 - i * 34` | قُلب |
| 41_items_num.js:247 | `300 - i * 34` | قُلب |
| 41_items_num.js:304 | `300 - i * 10` | باقٍ: مكعّبات تطير إلى كيس فوضى المرسوم على اليمين (حركةٌ نحو شيء، لا ترتيب عدّ) |
| 42_items_shape.js:41 | `300 - i * 52` | باقٍ: شبكة نقاط «أكمل المستطيل»: موضع الشكل هندسةٌ لا ترتيب قراءة، والأركان من المحتوى بأرقامها |
| 43_items_place.js:313 | `300 - i * 62` | قُلب |
| 44_items_u4.js:550 | `300 - i * 120` | قُلب |
| 44_items_u4.js:613 | `300 - j * 120` | قُلب |
| 44_items_u4.js:655 | `300 - i * 36` | قُلب |
| 44_items_u4.js:686 | `300 - i * 36` | قُلب |
| 45_scenes.js:161 | `250 - k * 10` | باقٍ: سيّارة تمشي يساراً (حركة، والعجلات تدور معها) |
| 45_scenes.js:290 | `262 - i * 6` | باقٍ: y لا x (الشيء يُكدَّس في سلّته) |
| 45_scenes.js:321 | `330 - col * 58` | قُلب |
| 45_scenes.js:332 | `315 - i * 90` | قُلب |
| 45_scenes.js:353 | `315 - i * 90` | قُلب |
| 45_scenes.js:440 | `315 - i * 90` | قُلب |
| 45_scenes.js:487 | `300 - i * 12` | باقٍ: المكعّبات تطير إلى فوضى على اليمين |
| 45_scenes.js:510 | `330 - i * 54` | قُلب |
| 46_wrap.js:34 | `330 - i * 40` | قُلب |
| 48_scenes_u4.js:49 | `380 - j * 30` | باقٍ: الديدان تدخل من خارج المسرح إلى خط البداية (حركة؛ وخط البداية في S1-U4 على اليمين: انظر ما بقي) |
| 48_scenes_u4.js:218 | `318 - i * 22` | قُلب |
| 48_scenes_u4.js:317 | `330 - i * 34` | قُلب |
| 48_scenes_u4.js:330 | `330 - j * 30` | قُلب |
| 48_scenes_u4.js:341 | `300 - j * 36` | قُلب |
| 48_scenes_u4.js:345 | `300 - rest * 36` | قُلب |
| 49_m2_r_len.js:356 | `300 - i * 80` | قُلب |
| 49_m2_r_len.js:394 | `300 - i * 80` | قُلب |
| 49_m2_u_comp.js:321 | `210 - k * 20` | باقٍ: y لا x (المثلث القائم ينزلق إلى الأعلى على المسطرة) |
| 49_m3_0_dec4b.js:67 | `297 - i * 78` | قُلب |
| 49_m3_b_diag4b.js:57 | `180 - n * 10` | باقٍ: زاوية متوازي الأضلاع (180 − n × 10 درجة)، لا موضع |
| 49_m3_b_diag4b.js:59 | `180 - n * 10` | باقٍ: زاوية متوازي الأضلاع (180 − n × 10 درجة)، لا موضع |
| 49_m3_b_diag4b.js:60 | `180 - n * 10` | باقٍ: زاوية متوازي الأضلاع (180 − n × 10 درجة)، لا موضع |
| 49_m4_h_vol4.js:129 | `168 - i * 11` | باقٍ: y لا x (قطع النقود والطبقات) |
| 49_m4_h_vol4.js:137 | `176 - i * 20` | باقٍ: y لا x (قطع النقود والطبقات) |
| 49_u5_pattern.js:93 | `180 - tn * 48` | قُلب |
| 49_u5_pattern.js:146 | `318 - n * 40` | قُلب |
| 49_u5_pattern.js:261 | `180 - tn * 48` | قُلب |
| 49_u5_pattern.js:349 | `180 - tn * 48` | قُلب |
| 49_u5_pattern.js:451 | `306 - c * 34` | قُلب |
| 55_chaos.js:18 | `196 - same * 70` | باقٍ: y لا x (الشيء الثاني في السلّة فوق الأول) |
| 62_workshop.js:40 | `290 - i * 72` | قُلب |
| 62_workshop.js:134 | `315 - i * 90` | قُلب |
| 63_cubes.js:162 | `194 - i * 74` | قُلب |
| 70_review.js:87 | `250 - i * 70` | قُلب |
