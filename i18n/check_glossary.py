#!/usr/bin/env python3
"""فحص مسرد المصطلحات i18n/glossary.json.

يتحقق من:
  1. وجود كل الحقول وأنواعها، وأن المعرّف فريد وبصيغة صحيحة.
  2. pinyin بعلامات النبرة، بلا أرقام نبرة ولا حروف غريبة.
  3. zh حروف صينية فقط.
  4. ar (وar_pl إن لم يكن فارغاً) مشكول: في كل كلمة حركة واحدة على الأقل.
  5. stage وseen متسقان، والدروس في seen موجودة في content/.
  6. ar_variants بلا تشكيل.
  7. لا يتكرّر الزوج (zh، en) في معرّفين إلا إذا ذكرت note كلٍّ منهما معرّف الآخر أو سبب التكرار.

التشغيل: python3 i18n/check_glossary.py  (يعود بـ 0 عند النجاح)
"""
import json
import os
import re
import sys
from collections import defaultdict

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
PATH = os.path.join(ROOT, "i18n", "glossary.json")

FIELDS = {
    "en": str, "en_pl": str, "ar": str, "ar_pl": str, "zh": str, "py": str,
    "stage": str, "seen": list, "ar_variants": list, "note": str,
}
ID_RX = re.compile(r"^[a-z][a-z0-9_]*$")
HARAKAT = re.compile("[ً-ْ]")
ARABIC_WORD = re.compile("[ء-يً-ْٰ]+")
TONED = set("āáǎàēéěèīíǐìōóǒòūúǔùǖǘǚǜ")
PY_OK = re.compile(r"^[a-zü" + "".join(sorted(TONED)) + r" '\-]+$")
NEUTRAL = {"de", "le", "zhe", "ge", "men", "zi"}  # مقاطع خفيفة النبرة تُكتب بلا علامة
ZH_RX = re.compile(r"^[一-鿿]+$")
LESSON_RX = re.compile(r"^m([1-4])\.u(\d+)\.d(\d+)$")


def no_dup_keys(pairs):
    seen, out = set(), {}
    for k, v in pairs:
        if k in seen:
            raise ValueError(f"معرّف مكرّر: {k}")
        seen.add(k)
        out[k] = v
    return out


def main():
    errs = []
    try:
        with open(PATH, encoding="utf-8") as f:
            data = json.load(f, object_pairs_hook=no_dup_keys)
    except ValueError as e:
        print(f"✗ {e}")
        return 1
    if data.get("version") != 1 or not isinstance(data.get("terms"), dict):
        print("✗ البنية العليا يجب أن تكون {version: 1, terms: {...}}")
        return 1
    terms = data["terms"]
    pairs = defaultdict(list)
    for tid, t in terms.items():
        def err(msg):
            errs.append(f"{tid}: {msg}")
        if not ID_RX.match(tid):
            err("المعرّف ليس إنجليزياً صغيراً بشرطة سفلية")
        missing = [k for k in FIELDS if k not in t]
        extra = [k for k in t if k not in FIELDS]
        if missing:
            err(f"حقول ناقصة: {missing}")
            continue
        if extra:
            err(f"حقول زائدة: {extra}")
        for k, typ in FIELDS.items():
            if not isinstance(t[k], typ):
                err(f"نوع الحقل {k} غير صحيح")
        if not t["en"].strip():
            err("en فارغ")
        # pinyin
        py = t["py"]
        if not py or re.search(r"\d", py):
            err(f"py فارغ أو فيه أرقام نبرة: {py!r}")
        elif not PY_OK.match(py):
            err(f"py فيه حروف غير مقبولة: {py!r}")
        else:
            for w in py.split():
                if not (set(w) & TONED) and w not in NEUTRAL:
                    err(f"كلمة pinyin بلا علامة نبرة: {w!r}")
        if "v" in py:
            err("py فيه v بدل ü")
        # zh
        if not ZH_RX.match(t["zh"]):
            err(f"zh ليس حروفاً صينية فقط: {t['zh']!r}")
        # ar
        for k in ("ar", "ar_pl"):
            val = t[k]
            if k == "ar" and not val:
                err("ar فارغ")
            for w in ARABIC_WORD.findall(val):
                if not HARAKAT.search(w):
                    err(f"{k} غير مشكول في الكلمة {w!r}")
            if val and not ARABIC_WORD.search(val):
                err(f"{k} ليس عربياً")
        for v in t["ar_variants"]:
            if not isinstance(v, str) or HARAKAT.search(v):
                err(f"صيغة في ar_variants مشكولة أو ليست نصاً: {v!r}")
        # stage / seen
        if t["stage"] not in ("m1", "m2", "m3", "m4"):
            err(f"stage غير صالح: {t['stage']}")
        if not 1 <= len(t["seen"]) <= 3:
            err("seen يجب أن يحوي من درس إلى ثلاثة")
        for lid in t["seen"]:
            m = LESSON_RX.match(lid)
            if not m:
                err(f"معرّف درس غير صالح: {lid}")
                continue
            p = os.path.join(ROOT, "content", f"m{m.group(1)}", f"u{m.group(2)}", f"d{m.group(3)}.json")
            if not os.path.exists(p):
                err(f"الدرس غير موجود: {lid}")
        if t["seen"] and not t["seen"][0].startswith(t["stage"] + "."):
            err("stage لا يطابق أول درس في seen")
        pairs[(t["zh"], t["en"].lower())].append(tid)
    # تكرار zh+en
    for (zh, en), ids in pairs.items():
        if len(ids) < 2:
            continue
        for tid in ids:
            note = terms[tid]["note"]
            others = [o for o in ids if o != tid]
            if not (any(o in note for o in others) or "مقصود" in note):
                errs.append(f"{tid}: يتكرّر ({zh}، {en}) مع {others} بلا سبب مكتوب في note")
    if errs:
        print(f"✗ {len(errs)} خطأ:")
        for e in errs:
            print("  -", e)
        return 1
    by = defaultdict(int)
    for t in terms.values():
        by[t["stage"]] += 1
    print(f"✓ المسرد سليم: {len(terms)} مصطلحاً · " + " · ".join(f"{k}: {by[k]}" for k in sorted(by)))
    return 0


if __name__ == "__main__":
    sys.exit(main())
