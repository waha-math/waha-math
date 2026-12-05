#!/bin/sh
# التطابق العربي (شرط النسخة الإنجليزية الأول): البناءان العربيان (الأطفال والفحص) يُنتجان dist كما هو مودَعٌ في git بايتاً بايتاً.
# يبني ثم يقارن كل ملفٍّ عربي في dist (واحة_الرياضيات.html و.dev.html وscript_m1.*) بنسخته في HEAD، ويفشل إن تغيّر شيء أو بقي ملفٌّ جديد غير مودَع.
#   sh test/ar_identity.sh            ← يقارن بـ HEAD
#   REF=main sh test/ar_identity.sh   ← يقارن بمرجعٍ آخر
cd "$(dirname "$0")/.." || exit 1
REF="${REF:-HEAD}"
node build/build.mjs > /tmp/ar_identity_prod.$$ 2>&1 || { echo "فشل البناء العربي الإنتاجي"; cat /tmp/ar_identity_prod.$$; rm -f /tmp/ar_identity_*.$$; exit 1; }
node build/build.mjs --dev > /tmp/ar_identity_dev.$$ 2>&1 || { echo "فشل البناء العربي للفحص"; cat /tmp/ar_identity_dev.$$; rm -f /tmp/ar_identity_*.$$; exit 1; }
rm -f /tmp/ar_identity_*.$$
bad=0
for f in "dist/واحة_الرياضيات.html" "dist/واحة_الرياضيات.dev.html" dist/script_m1.json dist/script_m1.xlsx dist/script_m1.xlsx.ids.json; do
  a=$(git show "$REF:$f" 2>/dev/null | sha256sum | cut -c1-64); b=$(sha256sum < "$f" | cut -c1-64)
  if [ "$a" = "$b" ]; then echo "مطابق: $f ($(echo "$b" | cut -c1-12))"; else echo "تغيّر: $f (git $(echo "$a" | cut -c1-12) ← الآن $(echo "$b" | cut -c1-12))"; bad=1; fi
done
# ولا ملفّ عربي جديد في dist غير مودَع (الإنجليزية math_oasis.* خارج هذا الفحص)
new=$(git status --porcelain --untracked-files=all -- dist | grep -v 'math_oasis' || true)
[ -n "$new" ] && { echo "في dist ما ليس في git:"; echo "$new"; bad=1; }
[ $bad = 0 ] && echo "التطابق العربي: سليم" || echo "التطابق العربي: أخفق"
exit $bad
