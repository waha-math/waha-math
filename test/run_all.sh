#!/bin/sh
# مجموعة الفحص الكاملة للمحرّك v2 (بعد مراجعة الوحدتين، D216). من مجلد المشروع: sh test/run_all.sh [مجلد النتائج=test/out/all]
# تبني النسختين، ثم تشغّل: الفحص الدخاني لنسخة الأطفال، والمسارات خارج الدرس (الخروج والاستئناف، والاستراحة والبوابة، و«أرقامي»، والمعرض، واللوحة، والليلي، والأغطية على 320×568)،
# ووسوم أخطاء الفرز، و«أعد الجملة» (replay_run)، واللمس الحقيقي بالإصبع والفأرة (realtap_run)، وتخطيط الأشياء المبعثرة (layout_run)، وحزمة الصوت والنسخة الاحتياطية (backup_voice_run)، وفحص الفحوص بالطفرات (mutants_run، الدرس 98)، ثم السائق الآلي على الدروس التسعة عشر والورش الثلاث بسبعة أنماط ومساري الحقيبة والجنسين، والوضع الليلي، وشاشتين قصيرتين (360×640 و320×568)،
# ثم تقرير الجمل غير المنطوقة. كل ملف نتائج ينتهي بسطور errors / LOG.errors / FAILS / small targets / unnamed targets / tap conflicts / chaos leaks / font fallbacks (D256) / NOT in script.
# ولكل فحص حدّ زمني (timeout: نصف ساعة، وشريحة الطفرات ساعة): الفحص الذي يتجمّد إخفاقٌ تراه الخلاصة لا توقّفٌ للمجموعة (بوابة S1-U4، الدرس 173).
# وتُشغَّل على أجزاء متتابعة حين يحدّ المشغّل زمن المهمة الواحدة (ساعتان؛ والمجموعة كلها نحو ثماني ساعات منذ D266):
#   PART=a (البناءان والفحوص المنفردة) وg (فحوص الألعاب) وm (المحتوى وربع طفرات المتصفح) وn وo وp (أرباعها الأخرى) وl1 وl2 وl3 وl4 (الهاتف بالعرض بحجمين لكلٍّ، وdeep mat f في l2) وb وb2 وb3 (أنماط السائق)،
#   ثم PART=c (deepall وremedialdeep والخلاصة)، بمجلد النتائج نفسه؛ وبلا PART كلها. وPART=en فحوص النسخة الإنجليزية (test/en_run.py)، جزءٌ لا تطلبه الخلاصة. وكل جزءٍ ينتهي بملفٍّ PART_<اسمه>، والخلاصة تعدّ جزءاً بلا ملفه إخفاقاً (قطعته مهلة المهمة أو لم تُرفع نواتجه؛ المراجع B لدفعة ألعاب U9، 8).
#   وطفرات المتصفح شرائح من 15 (الدرس 299): إن انقطع m أو n أُعيد تشغيله فأكمل من حيث توقّف. وMUT_UNTIL=<ثوانٍ منذ 1970> لا يبدأ شريحةً بعده،
#   فيقف الجزء قبل حدّ المشغّل بلا عملية يقطعها الحدّ (والشرائح الباقية في FAILED حتى يُعاد الجزء).
cd "$(dirname "$0")/.." || exit 1
O="${1:-test/out/all}"; P="${PART:-all}"; mkdir -p "$O/clips"
in_part() { [ "$P" = all ] || [ "$P" = "$1" ]; }
# بصمة ما تفحصه الطفرات: نسخة الفحص وملفات الفحص. فلا تُقبل شريحةٌ من نسخةٍ أخرى (تُمحى الشرائح حين تتغيّر البصمة)
mut_stamp() { { cat "dist/واحة_الرياضيات.dev.html"; for x in test/*.py test/*.sh; do cat "$x"; done; } | sha256sum | cut -c1-16; }
mut_slices() {   # $1=1..4 ربعٌ من طفرات المتصفح (كانت نصفين فلم يتمّ أيٌّ منهما في خمس ساعات: بوابة ws67b)؛ شرائح من 15 تُتخطّى منها التي تمّت بلا إخفاق (الدرس 299)
  D="$O/mutslices"; mkdir -p "$D"; N=$(MUT_COUNT=1 timeout 600 python3 test/mutants_run.py 2>/dev/null | tail -n 1)
  case "$N" in ''|*[!0-9]*) echo mutcount >> "$O/FAILED"; return;; esac
  S="$(mut_stamp) $N"; [ "$(cat "$D/STAMP" 2>/dev/null)" = "$S" ] || { rm -f "$D"/*.txt; echo "$S" > "$D/STAMP"; }
  K=$(( (N + 3) / 4 )); a=$(( ($1 - 1) * K )); e=$(( $1 * K )); [ "$e" -gt "$N" ] && e=$N
  while [ "$a" -lt "$e" ]; do
    b=$((a + 15)); [ "$b" -gt "$e" ] && b=$e; f="$D/$(printf %03d "$a")-$(printf %03d "$b").txt"
    [ -f "$O/FAILED" ] && sed -i "/^mutslice $a\$/d" "$O/FAILED"
    if ! grep -q '^FAILS: 0$' "$f" 2>/dev/null; then
      if [ -n "$MUT_UNTIL" ] && [ "$(date +%s)" -ge "$MUT_UNTIL" ]; then echo "mutslice $a" >> "$O/FAILED"; a=$b; continue; fi
      MUT_SLICE="$a:$b" timeout 3600 python3 test/mutants_run.py > "$f.$$" 2>&1; mv -f "$f.$$" "$f"
      grep -q '^FAILS: 0$' "$f" || echo "mutslice $a" >> "$O/FAILED"
    fi
    a=$b
  done
}
if in_part a; then
rm -f "$O/FAILED" "$O/DONE" "$O/SUMMARY.txt" "$O"/PART_* "$O"/auto_*.txt "$O"/clips/*.json "$O/mutants.txt" "$O/mutants2.txt"; rm -rf "$O/mutslices"
node build/build.mjs > "$O/build_prod.txt" 2>&1 || { echo "فشل البناء الإنتاجي"; cat "$O/build_prod.txt"; exit 1; }
node build/build.mjs --dev > "$O/build_dev.txt" 2>&1 || { echo "فشل بناء الفحص"; exit 1; }
timeout 300 python3 test/dupkeys_run.py                         > "$O/dupkeys.txt" 2>&1       || echo dupkeys >> "$O/FAILED"   # مفتاحٌ مكرّر في قاموس مولّد يمحو جملةً بلا خطأ (المراجع A لدفعة U6/U5، 1)
timeout 1800 python3 test/smoke_prod.py                         > "$O/smoke_prod.txt" 2>&1    || echo smoke_prod >> "$O/FAILED"
timeout 1800 python3 test/flows_run.py                          > "$O/flows.txt" 2>&1         || echo flows >> "$O/FAILED"
timeout 1800 python3 test/sort_errors.py                        > "$O/sort_errors.txt" 2>&1   || echo sort_errors >> "$O/FAILED"   # D253 (4)
timeout 1800 python3 test/replay_run.py                         > "$O/replay.txt" 2>&1        || echo replay >> "$O/FAILED"   # «أعد الجملة»: بعد الخروج، وأثناء الجملة، وأثناء البطاقتين، وفي التعليل
timeout 1200 python3 test/replay_m3.py                          > "$O/replay_m3.txt" 2>&1     || echo replay_m3 >> "$O/FAILED"   # م3: السؤال بتتمّته يُعاد كله، والخروج أثناء البطاقات (المراجع B لبوابة S3-U0/U1)
timeout 5400 python3 test/realtap_run.py 'iPhone SE' 'Galaxy S5' 'Pixel 5' > "$O/realtap.txt" 2>&1 || echo realtap >> "$O/FAILED"   # اللمس الحقيقي بالإصبع في مركز كل هدف (D255)
MOUSE=1 timeout 1800 python3 test/realtap_run.py 'Pixel 5'      > "$O/realtap_mouse.txt" 2>&1 || echo realtap_mouse >> "$O/FAILED" # وبالفأرة
timeout 2700 python3 test/ws_tap_run.py 'iPhone SE' 'Pixel 5' 'Galaxy S5' > "$O/ws_tap.txt" 2>&1       || echo ws_tap >> "$O/FAILED"   # ألغاز الورشة باللمس: القطعة ثم ظلّها، بالترتيبين (الفحص المستقل B لبوابة S1-U4، D246)
timeout 3600 python3 test/cu_tap_run.py 'iPhone SE' 'Pixel 5' 'Galaxy S5' 'Galaxy S5 landscape' > "$O/cu_tap.txt" 2>&1       || echo cu_tap >> "$O/FAILED"   # ورشة المكعّبات في م3 وم4: كل لغز بالأصابع (وبلوحة المفاتيح على الثالث)، وأهدافها 56، والحفظ في المعرض
timeout 1800 python3 test/layout_run.py                         > "$O/layout.txt" 2>&1        || echo layout >> "$O/FAILED"   # الأشياء المبعثرة: لا تراكب، ومركز كل شيء له، و«لمس واحد» لما تحت الإصبع (D255)
timeout 1800 python3 test/backup_voice_run.py                   > "$O/backup_voice.txt" 2>&1  || echo backup_voice >> "$O/FAILED"   # حزمة الصوت والنسخة الاحتياطية (D181، D246)
timeout 1800 python3 test/quicktap_run.py                       > "$O/quicktap.txt" 2>&1      || echo quicktap >> "$O/FAILED"   # اللمس السريع على طريق الأعداد (الفحص المستقل B)
timeout 1800 python3 test/items_run.py                          > "$O/items.txt" 2>&1         || echo items >> "$O/FAILED"   # كل بند يُقيَّم أو يُراجَع صحيحاً وخطأً، والطرق المرسومة (الفحص المستقل C)
timeout 1800 python3 test/ladder_run.py                         > "$O/ladder.txt" 2>&1        || echo ladder >> "$O/FAILED"   # الحلّ المشترك باقٍ في المحاولة الرابعة (D257(5)(و))
timeout 2400 python3 test/audit_run.py                         > "$O/audit.txt" 2>&1         || echo audit >> "$O/FAILED"   # قبول تقرير المهندس الخصم A01–A08 (28 أكتوبر 2026)
SKIP=X-03,N-01 timeout 6600 python3 test/adv_run.py            > "$O/adv.txt" 2>&1           || echo adv >> "$O/FAILED"     # قبول مراجعة الخصم الشاملة (5 نوفمبر 2026)، إلا الهاتف بالعرض (الجزءان m وn)
timeout 1800 python3 test/fresh_run.py                         > "$O/fresh.txt" 2>&1         || echo fresh >> "$O/FAILED"   # قبول المراجعة بعين جديدة (13 نوفمبر 2026)
timeout 2400 python3 test/decisions_run.py                     > "$O/decisions.txt" 2>&1     || echo decisions >> "$O/FAILED"   # قبول قرارات فراس (14 نوفمبر 2026، D266)
timeout 900 python3 test/m4dec_run.py                        > "$O/m4dec.txt" 2>&1         || echo m4dec >> "$O/FAILED"   # قبول قرارات فراس (27 نوفمبر 2026): العدسة والأسّ المرفوع ولون المنشور
timeout 1800 python3 test/ext_run.py                         > "$O/ext.txt" 2>&1           || echo ext >> "$O/FAILED"     # قبول تقرير المهندس الخصم الخارجي W01 وW02 وW04 (1 ديسمبر 2026)؛ وW03 في فحص الويب
echo ok > "$O/PART_a"
fi
if in_part en; then   # النسخة الإنجليزية «Math Oasis» (test/en_run.py نحو عشر دقائق، وen_lessons.py نحو ساعة، وen_compound.py نحو ربع ساعة): التطابق العربي بايتاً بايتاً، وعلامة المصطلح، والصوت بثلاث لغات، والدرس النموذجي بلا عربية خارج المصطلحات، وبادئة التخزين mo_.
# جزءٌ مستقل لا تطلبه الخلاصة (من لا يشغّله لا يُحسب عليه)، وإخفاقه يُسجَّل في FAILED كغيره فتراه الخلاصة إن شُغّل
[ -f "$O/FAILED" ] && sed -i '/^en$/d' "$O/FAILED"
timeout 3600 python3 test/en_run.py                         > "$O/en.txt" 2>&1            || echo en >> "$O/FAILED"
# والدروس الـ228 كلها بالإنجليزية (test/en_lessons.py، نحو ساعة على متصفحَين معاً): كلها تنتهي، وعدّادات السائق صفر، ولا عربيٌّ ولا صينيٌّ ظاهر خارج المصطلحات؛
# ثم الجمل المركّبة (test/en_compound.py: الترتيب والفاصل «, » والصوت بالمحاكاة على عيّنة)
[ -f "$O/FAILED" ] && sed -i '/^en_lessons$/d; /^en_compound$/d' "$O/FAILED"
SHOTS=0 timeout 7200 python3 test/en_lessons.py "$O/en_lessons" > "$O/en_lessons.txt" 2>&1  || echo en_lessons >> "$O/FAILED"
timeout 3600 python3 test/en_compound.py                    > "$O/en_compound.txt" 2>&1   || echo en_compound >> "$O/FAILED"
echo ok > "$O/PART_en"
fi
if in_part g; then   # فحوص الألعاب في جزءٍ وحدها: تجاوزت نصف الساعة في الجزء a فقُطعت (بوابة ws67b: EPIPE؛ 44 دقيقة محلياً على 3babb96)
[ -f "$O/FAILED" ] && sed -i '/^games$/d' "$O/FAILED"
timeout 7200 python3 test/games_run.py                         > "$O/games.txt" 2>&1         || echo games >> "$O/FAILED"       # إصلاحات الألعاب بعد تجربة فراس نسخة الويب (15 نوفمبر 2026، D267)، وألعاب U9 الحركية (C9G)
echo ok > "$O/PART_g"
fi
if in_part m; then   # الطفرات على جزأين (بوابة S1-U4 بعد E: تجاوزت كلها ساعة ونصفاً): المحتوى والمولّد والكود ونصف طفرات المتصفح، ثم نصفها الثاني، شرائحَ (الدرس 299)
[ -f "$O/FAILED" ] && sed -i '/^mutants$/d; /^mutcount$/d' "$O/FAILED"
CONTENT_ONLY=1 timeout 3600 python3 test/mutants_run.py         > "$O/mutants.txt" 2>&1       || echo mutants >> "$O/FAILED"   # كل فحص جديد يخفق على الخطأ القديم (الدرس 98)
mut_slices 1
echo ok > "$O/PART_m"
fi
# الهاتف بالعرض بحجمين في كل جزء: فحصه بالأحجام الأربعة تجاوز وحده ساعتين (بوابتا ws56a وws78a)، وكان مع الطفرات في m وn فيقارب حدّ المهمة (المراجع B لدفعة ألعاب U9، 9)
# ومهلة كل نصفٍ 200 دقيقة (كانت 90، فقُطع النصف الثاني بالحجمين في بوابة ws12a بعد ألعاب م4 الحركية: EPIPE؛ ومهلة المهمة 350)
if in_part l1; then
[ -f "$O/FAILED" ] && sed -i '/^adv_land1$/d' "$O/FAILED"
LANDSHARD=0/2 ONLY=X-03,N-01 LANDVP=640x360,740x360 timeout 12000 python3 test/adv_run.py > "$O/adv_land1.txt" 2>&1 || echo adv_land1 >> "$O/FAILED"   # نصف الدروس (والنصف الآخر في l3): الحجمان على الدروس كلها تجاوزا ساعتين في l1 وحده
echo ok > "$O/PART_l1"
fi
if in_part l3; then
[ -f "$O/FAILED" ] && sed -i '/^adv_land3$/d' "$O/FAILED"
LANDSHARD=1/2 ONLY=X-03,N-01 LANDVP=640x360,740x360 timeout 12000 python3 test/adv_run.py > "$O/adv_land3.txt" 2>&1 || echo adv_land3 >> "$O/FAILED"
echo ok > "$O/PART_l3"
fi
if in_part n; then   # (و«mutants2» من الطريقة السابقة: كان النصف الثاني ملفاً واحداً)
[ -f "$O/FAILED" ] && sed -i '/^mutcount$/d; /^mutants2$/d' "$O/FAILED"
mut_slices 2
echo ok > "$O/PART_n"
fi
if in_part o; then   # الربع الثالث من طفرات المتصفح
[ -f "$O/FAILED" ] && sed -i '/^mutcount$/d' "$O/FAILED"
mut_slices 3
echo ok > "$O/PART_o"
fi
if in_part p; then   # والرابع
[ -f "$O/FAILED" ] && sed -i '/^mutcount$/d' "$O/FAILED"
mut_slices 4
echo ok > "$O/PART_p"
fi
if in_part l2; then
[ -f "$O/FAILED" ] && sed -i '/^adv_land2$/d' "$O/FAILED"
LANDSHARD=0/2 ONLY=X-03,N-01 LANDVP=844x390,412x860 timeout 12000 python3 test/adv_run.py > "$O/adv_land2.txt" 2>&1 || echo adv_land2 >> "$O/FAILED"
SHOTS=0 CLIPS_OUT="$O/clips/auto_deep_mat_f.json" timeout 3600 python3 test/auto_run.py deep mat f        > "$O/auto_deep_mat_f.txt" 2>&1   # بمهلة ساعة: قُطع بنصف الساعة في الجزء b (EPIPE، بوابة ws56a)
echo ok > "$O/PART_l2"
fi
if in_part l4; then
[ -f "$O/FAILED" ] && sed -i '/^adv_land4$/d' "$O/FAILED"
LANDSHARD=1/2 ONLY=X-03,N-01 LANDVP=844x390,412x860 timeout 12000 python3 test/adv_run.py > "$O/adv_land4.txt" 2>&1 || echo adv_land4 >> "$O/FAILED"
echo ok > "$O/PART_l4"
fi
# أنماط السائق على ثلاثة أجزاء متوازية بمهلة ساعة لكلٍّ (قُطعت كلها بنصف الساعة في بوابة ws78a: EPIPE)
if in_part b; then
SHOTS=1 CLIPS_OUT="$O/clips/auto_ok_screen_f.json" timeout 3600 python3 test/auto_run.py ok screen f       > "$O/auto_ok_screen_f.txt" 2>&1
SHOTS=0 CLIPS_OUT="$O/clips/auto_ok_mat_m.json" timeout 3600 python3 test/auto_run.py ok mat m          > "$O/auto_ok_mat_m.txt" 2>&1
SHOTS=0 CLIPS_OUT="$O/clips/auto_mixed_screen_m.json" timeout 3600 python3 test/auto_run.py mixed screen m    > "$O/auto_mixed_screen_m.txt" 2>&1
SHOTS=0 CLIPS_OUT="$O/clips/auto_failmastery_screen_f.json" timeout 3600 python3 test/auto_run.py failmastery screen f > "$O/auto_failmastery_screen_f.txt" 2>&1
echo ok > "$O/PART_b"
fi
if in_part b2; then
SHOTS=0 CLIPS_OUT="$O/clips/auto_failtest_mat_m.json" timeout 3600 python3 test/auto_run.py failtest mat m    > "$O/auto_failtest_mat_m.txt" 2>&1
SHOTS=0 CLIPS_OUT="$O/clips/auto_replay_screen_f.json" timeout 3600 python3 test/auto_run.py replay screen f   > "$O/auto_replay_screen_f.txt" 2>&1
SHOTS=0 DARK=1 CLIPS_OUT="$O/clips/auto_dark_ok_mat_f.json" timeout 3600 python3 test/auto_run.py ok mat f   > "$O/auto_dark_ok_mat_f.txt" 2>&1            # الوضع الليلي
SHOTS=0 DEVICE='Galaxy S5' CLIPS_OUT="$O/clips/auto_s5_mixed_screen_m.json" timeout 3600 python3 test/auto_run.py mixed screen m > "$O/auto_s5_mixed_screen_m.txt" 2>&1   # 360×640
echo ok > "$O/PART_b2"
fi
if in_part b3; then
SHOTS=0 CLIPS_OUT="$O/clips/auto_failreview_screen_m.json" timeout 5400 python3 test/auto_run.py failreview screen m > "$O/auto_failreview_screen_m.txt" 2>&1   # المبدأ 14
SHOTS=0 DEVICE='iPhone SE' CLIPS_OUT="$O/clips/auto_se_ok_screen_f.json" timeout 3600 python3 test/auto_run.py ok screen f > "$O/auto_se_ok_screen_f.txt" 2>&1        # 320×568، أضيق شاشة
echo ok > "$O/PART_b3"
fi
# وكل جزءٍ منفرد يخرج بـ 1 إن سُجّل إخفاق (مراجعة الخصم C-14: كانت الأجزاء a وm وn وb تخرج بـ 0 ولو امتلأ FAILED، فلا يرى الإخفاقَ إلا الجزء c)
if [ "$P" != all ] && [ "$P" != c ]; then
  if [ -s "$O/FAILED" ]; then echo "إخفاق: $(tr '\n' ' ' < "$O/FAILED")"; exit 1; fi
  exit 0
fi
# المهل: م2 بلغت 75 درساً فتجاوز اللمس الحقيقي بثلاثة أجهزة وdeepall نصف الساعة فقُطعا (EPIPE في Gate على 82d4da6)
if in_part c; then
SHOTS=0 CLIPS_OUT="$O/clips/auto_deepall_screen_f.json" timeout 5400 python3 test/auto_run.py deepall screen f > "$O/auto_deepall_screen_f.txt" 2>&1   # كل بند بمساعدة حتى الكشف، ثم توأمه (الفحص المستقل B)
SHOTS=0 CHAL=1 CLIPS_OUT="$O/clips/auto_deepall_chal_mat_m.json" timeout 5400 python3 test/auto_run.py deepall mat m > "$O/auto_deepall_chal_mat_m.txt" 2>&1   # وفرع «التحدّي»
SHOTS=0 CLIPS_OUT="$O/clips/auto_remedialdeep_screen_m.json" timeout 3600 python3 test/auto_run.py remedialdeep screen m > "$O/auto_remedialdeep_screen_m.txt" 2>&1   # وبنود العلاج
SHOTS=0 DEVICE='iPhone SE' SEED=23 ONLY='m1.u3.d5,ws:m1.u3' CLIPS_OUT="$O/clips/auto_se_remedialdeep_d5ws.json" timeout 1800 python3 test/auto_run.py remedialdeep screen m > "$O/auto_se_remedialdeep_d5ws.txt" 2>&1   # أهداف اللمس حين تظهر الخيارات تحت المسرح على أضيق شاشة (الفحصان المستقلان C وD)
timeout 1800 python3 test/unspoken.py "$O/clips" > "$O/unspoken.txt" 2>&1   # جمل في جدول التسجيل لم تُنطق في أي تشغيل (تقرير لا يوقف)
# الخلاصة (الفحص المستقل الخامس: المجموعة كانت تتجاهل رموز الخروج): كل فحص يخرج بـ 1 مع الإخفاق يُسجَّل في FAILED، وعدّادات السائق الآلي كلها صفر
# (ومنها الدروس المتوقّفة والتي لم تنتهِ، وإلا «assessment misses» في أنماط الإخفاق المقصود)؛ فتُكتب SUMMARY.txt وتخرج المجموعة بـ 1 إن أخفق شيء
python3 - "$O" "$(mut_stamp)" > "$O/SUMMARY.txt" <<'PY'
import sys, os, re, glob
O = sys.argv[1]; bad = [l.strip() for l in open(os.path.join(O, 'FAILED'))] if os.path.exists(os.path.join(O, 'FAILED')) else []
for p in ('a', 'g', 'm', 'n', 'o', 'p', 'l1', 'l2', 'l3', 'l4', 'b', 'b2', 'b3'):   # كل جزءٍ انتهى ورُفعت نواتجه (المراجع B لدفعة ألعاب U9، 8: جزءٌ قطعته مهلة المهمة أو فُقدت نواتجه كان لا يُرى)
  if not os.path.exists(os.path.join(O, 'PART_' + p)): bad.append(f'الجزء {p} لم ينتهِ أو لم تُرفع نواتجه')
for f in ('auto_ok_screen_f', 'auto_ok_mat_m', 'auto_mixed_screen_m', 'auto_failmastery_screen_f', 'auto_failtest_mat_m', 'auto_replay_screen_f', 'auto_dark_ok_mat_f', 'auto_s5_mixed_screen_m', 'auto_failreview_screen_m', 'auto_se_ok_screen_f', 'auto_deep_mat_f', 'auto_deepall_screen_f', 'auto_deepall_chal_mat_m', 'auto_remedialdeep_screen_m', 'auto_se_remedialdeep_d5ws'):
  if not os.path.exists(os.path.join(O, f + '.txt')): bad.append(f'{f}.txt مفقود')   # وأنماط السائق كلها بأسمائها، لا ما وُجد منها
for f in ('adv.txt', 'ext.txt', 'adv_land1.txt', 'adv_land2.txt', 'adv_land3.txt', 'adv_land4.txt', 'games.txt', 'items.txt', 'ladder.txt', 'realtap.txt'):   # وما ينتهي بعدّاد إخفاقاته يُقرأ لا يُكتفى بـ FAILED
  t = open(os.path.join(O, f)).read() if os.path.exists(os.path.join(O, f)) else ''
  if not re.search(r'^FAILS: 0$', t, re.M): bad.append(f'{f}: لم يتمّ أو أخفق')
for f in sorted(glob.glob(os.path.join(O, 'auto_*.txt'))):
  t = open(f).read(); name = os.path.basename(f)
  for k in ['errors', 'LOG.errors', 'small targets', 'unnamed targets', 'tap conflicts', 'chaos leaks', 'font fallbacks', 'NOT in script', 'blocked lessons', 'lessons not done', 'empty drags', 'squeezed stages', 'twins missing', 'clipped texts', 'covered badges', 'keyless targets', 'mat distractors', 'storage invalid'] + ([] if re.search(r'_(fail[a-z]*|remedialdeep)_', name) else ['assessment misses']):   # النمط كلمة بين شرطتين في اسم الملف أينما كانت (auto_se_remedialdeep_…: كان الفحص يطلبها من أوله وحده)
    v = re.findall(r'(?:^|; )' + re.escape(k) + r': (\d+)', t, re.M)
    if not v: bad.append(f'{name}: {k} مفقود')
    elif any(int(x) for x in v): bad.append(f'{name}: {k} = {v}')
t = open(os.path.join(O, 'mutants.txt')).read() if os.path.exists(os.path.join(O, 'mutants.txt')) else ''   # وطفرات المحتوى تمّت
if not re.search(r'^FAILS: 0$', t, re.M): bad.append('mutants.txt: لم يتمّ أو أخفق')
D = os.path.join(O, 'mutslices'); st = open(os.path.join(D, 'STAMP')).read().split() if os.path.exists(os.path.join(D, 'STAMP')) else []   # وشرائح المتصفح كلها، من النسخة نفسها (الدرس 299)
if len(st) != 2 or not st[1].isdigit(): bad.append('mutslices: STAMP مفقود')
elif st[0] != sys.argv[2]: bad.append('mutslices: من نسخةٍ أخرى غير المفحوصة الآن')
else:
  N = int(st[1]); K = (N + 3) // 4
  for lo, hi in ((i * K, min((i + 1) * K, N)) for i in range(4)):
    a = lo
    while a < hi:
      b = min(a + 15, hi); f = os.path.join(D, '%03d-%03d.txt' % (a, b)); t = open(f).read() if os.path.exists(f) else ''
      if not re.search(r'^FAILS: 0$', t, re.M): bad.append('mutslices/%03d-%03d.txt: لم يتمّ أو أخفق' % (a, b))
      a = b
u = os.path.join(O, 'unspoken.txt'); t = open(u).read() if os.path.exists(u) else ''; v = re.findall(r'^twin lines never spoken: (\d+)', t, re.M)   # كل توأم بلغه السائق (بوابة S1-U4)
if not v: bad.append('unspoken.txt: twin lines never spoken مفقود')
elif int(v[0]): bad.append(f'unspoken.txt: twin lines never spoken = {v[0]}')
print('FAILED:' if bad else 'كل الفحوص سليمة'); [print(' ', b) for b in bad]; sys.exit(1 if bad else 0)
PY
rc=$?
echo done > "$O/DONE"
exit $rc
fi
