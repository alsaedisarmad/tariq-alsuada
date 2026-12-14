"""يبني موقع الدروس: الصفحة الرئيسة index.html وصفحة لكل درس في مجلده (hud/ raad/ ibrahim/ ibrahim42/ hijr/ hijr85/).

كل درس ملف واحد مستقل يعمل بدون إنترنت: تُدمج فيه الخطوط والصور والصوت.
الهيكل المشترك (الرأس، شريط التنقل، لوحة الأستاذة، المؤقت، التقويم والشهادة) في shared/،
ومحتوى كل درس في lessons/<id>/: lesson.html (المحطات وخطة الحصة) و lesson.js و lesson.css.

الاستخدام:
    python build.py
"""
import base64
import os
import re
import sys

ROOT = os.path.dirname(os.path.abspath(__file__))

FONTS = {
    "__F_PLEX_R__": ("fonts/IBMPlexSansArabic-Regular.ttf", "font/ttf"),
    "__F_PLEX_S__": ("fonts/IBMPlexSansArabic-SemiBold.ttf", "font/ttf"),
    "__F_PLEX_B__": ("fonts/IBMPlexSansArabic-Bold.ttf", "font/ttf"),
    "__F_MESSIRI__": ("fonts/ElMessiri[wght].ttf", "font/ttf"),
    "__F_AMIRI__": ("fonts/AmiriQuran-Regular.ttf", "font/ttf"),
    "__LOGO__": ("assets/moe_mask.png", "image/png"),
    "__SIGN__": ("assets/signature.png", "image/png"),
    "__BELL__": ("assets/bell.m4a", "audio/mp4"),
}

TEAMS = "الصابرات,الذاكرات,الواصلات,المنفقات,الموفيات,المحسنات"

LESSONS = [
    dict(
        id="hud", key="hud10", name="طريق الاستقامة",
        title="طريق الاستقامة | سورة هود ١١٢–١٢٣",
        sub="تفسير سورة هود ١١٢–١٢٣ | الوحدة الرابعة | الدرس العاشر",
        desc="طريق الاستقامة: درس تفاعلي في تفسير سورة هود من الآية ١١٢ إلى ١٢٣. إعداد الأستاذة فاطمة الطلحي.",
        chaps="تهيئة:sun,نتلو ونفهم:sea,نتدبر:plum2,نطبّق:rose,نختم:ash",
        teams="الثابتات,المحسنات,المصلحات,الذاكرات,الصابرات,المتوكلات",
        media={"__AUDIO1__": ("recite.m4a", "audio/mp4"), "__AUDIO2__": ("recite114.m4a", "audio/mp4"),
               "__VIDEO__": ("path.mp4", "video/mp4"), "__POSTER__": ("poster.jpg", "image/jpeg")},
        unit="الوحدة الرابعة", lesson="الدرس العاشر", sura="سورة هود", ayat="الآيات ١١٢–١٢٣",
        verse="﴿فَاسْتَقِمْ كَمَا أُمِرْتَ﴾", color="sea", desktop="طريق_الاستقامة_سورة_هود_112-123.html",
    ),
    dict(
        id="raad", key="raad14", name="طريق السعداء وطريق الأشقياء",
        title="طريق السعداء وطريق الأشقياء | سورة الرعد ١٩–٢٩",
        sub="تفسير سورة الرعد ١٩–٢٩ | الوحدة السادسة | الدرس الرابع عشر",
        desc="طريق السعداء وطريق الأشقياء: درس تفاعلي في تفسير سورة الرعد من الآية ١٩ إلى ٢٩. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,الطريقان:plum2,الأثر:rose,الختام:ash",
        teams=TEAMS,
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة السادسة", lesson="الدرس الرابع عشر", sura="سورة الرعد", ayat="الآيات ١٩–٢٩",
        verse="﴿طُوبَىٰ لَهُمْ وَحُسْنُ مَآبٍ﴾", color="sun", desktop="طريق_السعداء_والأشقياء_سورة_الرعد_19-29.html",
    ),
    dict(
        id="ibrahim", key="ibr15", name="الكلمة الطيبة والكلمة الخبيثة",
        title="الكلمة الطيبة والكلمة الخبيثة | سورة إبراهيم ٢٤–٣١",
        sub="تفسير سورة إبراهيم ٢٤–٣١ | الوحدة السابعة | الدرس الخامس عشر",
        desc="الكلمة الطيبة والكلمة الخبيثة: درس تفاعلي في تفسير سورة إبراهيم من الآية ٢٤ إلى ٣١. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,المثلان:plum2,الأثر:rose,الختام:ash",
        teams="الطيبات,الثابتات,الشاكرات,المنفقات,الذاكرات,المخلصات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة السابعة", lesson="الدرس الخامس عشر", sura="سورة إبراهيم", ayat="الآيات ٢٤–٣١",
        verse="﴿كَشَجَرَةٍ طَيِّبَةٍ أَصْلُهَا ثَابِتٌ وَفَرْعُهَا فِي السَّمَاءِ﴾", color="rose",
        desktop="الكلمة_الطيبة_والكلمة_الخبيثة_سورة_إبراهيم_24-31.html",
    ),
    dict(
        id="ibrahim42", key="ibr16", name="تهديد الظالمين وبيان عقوبتهم",
        title="تهديد الظالمين وبيان عقوبتهم | سورة إبراهيم ٤٢–٥٢",
        sub="تفسير سورة إبراهيم ٤٢–٥٢ | الوحدة السابعة | الدرس السادس عشر",
        desc="تهديد الظالمين وبيان عقوبتهم: درس تفاعلي في تفسير سورة إبراهيم من الآية ٤٢ إلى ٥٢. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,الظالمون:plum2,يوم القيامة:rose,الختام:ash",
        teams="الخاشعات,المتقيات,الصابرات,الذاكرات,المحسنات,الصادقات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة السابعة", lesson="الدرس السادس عشر", sura="سورة إبراهيم", ayat="الآيات ٤٢–٥٢",
        verse="﴿وَلَا تَحْسَبَنَّ اللَّهَ غَافِلًا عَمَّا يَعْمَلُ الظَّالِمُونَ﴾", color="plum2",
        desktop="تهديد_الظالمين_وبيان_عقوبتهم_سورة_إبراهيم_42-52.html",
    ),
    dict(
        id="hijr", key="hijr17", name="قصة خلق آدم عليه السلام وعداوة إبليس له",
        title="قصة خلق آدم عليه السلام وعداوة إبليس له | سورة الحجر ٢٨–٥٠",
        sub="تفسير سورة الحجر ٢٨–٥٠ | الوحدة الثامنة | الدرس السابع عشر",
        desc="قصة خلق آدم عليه السلام وعداوة إبليس له: درس تفاعلي في تفسير سورة الحجر من الآية ٢٨ إلى ٥٠. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,آدم وإبليس:plum2,الغواية والنجاة:rose,نعيم المتقين:plum,الختام:ash",
        teams="المخلصات,المتواضعات,المتقيات,الصابرات,الذاكرات,الشاكرات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة الثامنة", lesson="الدرس السابع عشر", sura="سورة الحجر", ayat="الآيات ٢٨–٥٠",
        verse="﴿إِنَّ عِبَادِي لَيْسَ لَكَ عَلَيْهِمْ سُلْطَانٌ﴾", color="plum",
        desktop="قصة_خلق_آدم_وعداوة_إبليس_له_سورة_الحجر_28-50.html",
    ),
    dict(
        id="hijr85", key="hijr18", kit=True, name="فضل الله على نبيه محمد ﷺ والآداب التي أمره بها وأتباعه",
        title="فضل الله على نبيه محمد ﷺ والآداب التي أمره بها وأتباعه | سورة الحجر ٨٥–٩٩",
        sub="تفسير سورة الحجر ٨٥–٩٩ | الوحدة الثامنة | الدرس الثامن عشر",
        desc="فضل الله على نبيه محمد ﷺ والآداب التي أمره بها وأتباعه: درس تفاعلي في تفسير سورة الحجر من الآية ٨٥ إلى ٩٩. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,الصفح والتواضع:plum2,الصدع بالحق:rose,التسبيح والعبادة:plum,الختام:ash",
        teams="الداعيات,الصافحات,المتواضعات,الشاكرات,الساجدات,الصابرات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة الثامنة", lesson="الدرس الثامن عشر", sura="سورة الحجر", ayat="الآيات ٨٥–٩٩",
        verse="﴿وَلَقَدْ آتَيْنَاكَ سَبْعًا مِّنَ الْمَثَانِي وَالْقُرْآنَ الْعَظِيمَ﴾", color="sea",
        desktop="فضل_الله_على_نبيه_والآداب_سورة_الحجر_85-99.html",
    ),
    dict(
        id="nahl10", key="nahl19", kit=True, name="نعم الله التي لا تُحصى",
        title="نعم الله التي لا تُحصى | سورة النحل ١٠–١٨",
        sub="تفسير سورة النحل ١٠–١٨ | الوحدة التاسعة | الدرس التاسع عشر",
        desc="نعم الله التي لا تُحصى: درس تفاعلي في تفسير سورة النحل من الآية ١٠ إلى ١٨. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,نعم السماء والبر:plum2,نعم البحر والأرض:rose,الشكر والتفكر:plum,الختام:ash",
        teams="الشاكرات,الذاكرات,المتفكرات,المتأملات,الحامدات,القانتات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة التاسعة", lesson="الدرس التاسع عشر", sura="سورة النحل", ayat="الآيات ١٠–١٨",
        verse="﴿وَإِن تَعُدُّوا نِعْمَةَ اللَّهِ لَا تُحْصُوهَا﴾", color="sun",
        desktop="نعم_الله_التي_لا_تحصى_سورة_النحل_10-18.html",
    ),    dict(
        id="nahl112", key="nahl20", kit=True, name="امتنان الله على عباده بالنعم والتحذير من كفرها وجحودها",
        title="امتنان الله على عباده بالنعم والتحذير من كفرها وجحودها | سورة النحل ١١٢–١١٧",
        sub="تفسير سورة النحل ١١٢–١١٧ | الوحدة التاسعة | الدرس العشرون",
        desc="امتنان الله على عباده بالنعم والتحذير من كفرها وجحودها: درس تفاعلي في تفسير سورة النحل من الآية ١١٢ إلى ١١٧. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,كفر النعمة:rose,الحلال والحرام:plum2,الصدق مع الله:plum,الختام:ash",
        teams="الشاكرات,الحامدات,الصادقات,المتثبتات,القانعات,الذاكرات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة التاسعة", lesson="الدرس العشرون", sura="سورة النحل", ayat="الآيات ١١٢–١١٧",
        verse="﴿فَكُلُوا مِمَّا رَزَقَكُمُ اللَّهُ حَلَالًا طَيِّبًا وَاشْكُرُوا نِعْمَتَ اللَّهِ﴾", color="rose",
        desktop="امتنان_الله_بالنعم_والتحذير_من_كفرها_سورة_النحل_112-117.html",
    ),    dict(
        id="nahl120", key="nahl21", kit=True, name="الثناء على إبراهيم عليه السلام والملة الحنيفية وأساليب الدعوة",
        title="الثناء على إبراهيم عليه السلام والملة الحنيفية وأساليب الدعوة | سورة النحل ١٢٠–١٢٨",
        sub="تفسير سورة النحل ١٢٠–١٢٨ | الوحدة التاسعة | الدرس الحادي والعشرون",
        desc="الثناء على إبراهيم عليه السلام والملة الحنيفية وأساليب الدعوة: درس تفاعلي في تفسير سورة النحل من الآية ١٢٠ إلى ١٢٨. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,إبراهيم وملّته:plum2,أساليب الدعوة:rose,الصبر والمعية:plum,الختام:ash",
        teams="القانتات,الحنيفيات,الداعيات,الصابرات,المحسنات,الشاكرات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة التاسعة", lesson="الدرس الحادي والعشرون", sura="سورة النحل", ayat="الآيات ١٢٠–١٢٨",
        verse="﴿ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ﴾", color="plum2",
        desktop="الثناء_على_إبراهيم_والملة_الحنيفية_وأساليب_الدعوة_سورة_النحل_120-128.html",
    ),
    dict(
        id="isra23", key="isra22", kit=True, name="بيان الحقوق والواجبات",
        title="بيان الحقوق والواجبات | سورة الإسراء ٢٣–٣٠",
        sub="تفسير سورة الإسراء ٢٣–٣٠ | الوحدة العاشرة | الدرس الثاني والعشرون",
        desc="بيان الحقوق والواجبات: درس تفاعلي في تفسير سورة الإسراء من الآية ٢٣ إلى ٣٠. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,الحقوق:plum2,التدبر:rose,التطبيق:plum,الختام:ash",
        teams="البارّات,الوصلات,المنفقات,القوّمات,الذاكرات,الشاكرات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة العاشرة", lesson="الدرس الثاني والعشرون", sura="سورة الإسراء", ayat="الآيات ٢٣–٣٠",
        verse="﴿وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا﴾", color="plum2",
        desktop="بيان_الحقوق_والواجبات_سورة_الإسراء_23-30.html",
    ),
    dict(
        id="isra31", key="isra23", kit=True, name="تابع آيات الحقوق والواجبات ومكارم الأخلاق",
        title="تابع آيات الحقوق والواجبات ومكارم الأخلاق | سورة الإسراء ٣١–٣٩",
        sub="تفسير سورة الإسراء ٣١–٣٩ | الوحدة العاشرة | الدرس الثالث والعشرون",
        desc="تابع آيات الحقوق والواجبات ومكارم الأخلاق: درس تفاعلي في تفسير سورة الإسراء من الآية ٣١ إلى ٣٩. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,المكارم:plum2,التدبر:rose,التطبيق:plum,الختام:ash",
        teams="البارّات,الوصلات,المنفقات,القوّمات,الذاكرات,الشاكرات",
        media={"__AUDIO__": ("recite.m4a", "audio/mp4")},
        unit="الوحدة العاشرة", lesson="الدرس الثالث والعشرون", sura="سورة الإسراء", ayat="الآيات ٣١–٣٩",
        verse="﴿ذَٰلِكَ مِمَّا أَوْحَىٰ إِلَيْكَ رَبُّكَ مِنَ الْحِكْمَةِ﴾", color="plum2",
        desktop="تابع_آيات_الحقوق_والواجبات_ومكارم_الأخلاق_سورة_الإسراء_31-39.html",
    ),
    dict(
        id="isra78", key="isra24", kit=True, name="وصايا وتوجيهات للرسول ﷺ وعظم قدر الصلاة والقرآن",
        title="وصايا وتوجيهات للرسول ﷺ وعظم قدر الصلاة والقرآن | سورة الإسراء ٧٨–٨٧",
        sub="تفسير سورة الإسراء ٧٨–٨٧ | الوحدة العاشرة | الدرس الرابع والعشرون",
        desc="وصايا وتوجيهات للرسول ﷺ وعظم قدر الصلاة والقرآن: درس تفاعلي في تفسير سورة الإسراء من الآية ٧٨ إلى ٨٧. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,الصلاة والقرآن:plum2,التدبر:rose,التطبيق:plum,الختام:ash",
        teams="القانتات,المسبّحات,الشاكرات,الصابرات,الذاكرات,المتأملات",
        media={"__AUDIO__": ("recite.mp4", "video/mp4")},
        unit="الوحدة العاشرة", lesson="الدرس الرابع والعشرون", sura="سورة الإسراء", ayat="الآيات ٧٨–٨٧",
        verse="﴿وَنُنَزِّلُ مِنَ الْقُرْآنِ مَا هُوَ شِفَاءٌ وَرَحْمَةٌ لِّلْمُؤْمِنِينَ﴾", color="sea",
        desktop="وصايا_وتوجيهات_للرسول_وعظم_قدر_الصلاة_والقرآن_سورة_الإسراء_78-87.html",
    ),
    dict(
        id="isra105", key="isra25", kit=True, name="فضل القرآن وثمرات العلم",
        title="فضل القرآن وثمرات العلم | سورة الإسراء ١٠٥–١١١",
        sub="تفسير سورة الإسراء ١٠٥–١١١ | الوحدة العاشرة | الدرس الخامس والعشرون",
        desc="فضل القرآن وثمرات العلم: درس تفاعلي في تفسير سورة الإسراء من الآية ١٠٥ إلى ١١١. إعداد الأستاذة فاطمة الطلحي.",
        chaps="البداية:sun,الآيات:sea,القرآن والعلم:plum2,التدبر:rose,التطبيق:plum,الختام:ash",
        teams="العالمات,الخاشعات,الساجدات,الشاكرات,الذاكرات,المتدبرات",
        media={"__AUDIO__": ("recite.mp4", "video/mp4")},
        unit="الوحدة العاشرة", lesson="الدرس الخامس والعشرون", sura="سورة الإسراء", ayat="الآيات ١٠٥–١١١",
        verse="﴿وَبِالْحَقِّ أَنزَلْنَاهُ وَبِالْحَقِّ نَزَلَ﴾", color="sun",
        desktop="فضل_القرآن_وثمرات_العلم_سورة_الإسراء_105-111.html",
    ),
]


def read(rel):
    with open(os.path.join(ROOT, rel), encoding="utf-8") as f:
        return f.read()


def data_uri(path, mime):
    with open(os.path.join(ROOT, path), "rb") as f:
        return "data:%s;base64,%s" % (mime, base64.b64encode(f.read()).decode())


def parts(text):
    """lesson.html: <!--@sections--> … <!--@plan--> … <!--@extra--> …"""
    out, key = {}, None
    for line in text.split("\n"):
        s = line.strip()
        if s.startswith("<!--@") and s.endswith("-->"):
            key = s[5:-3]
            out[key] = []
        elif key:
            out[key].append(line)
    return {k: "\n".join(v).strip("\n") for k, v in out.items()}


def inline(html, assets):
    for key, (path, mime) in assets.items():
        if key in html:
            html = html.replace(key, data_uri(path, mime))
    return html


def write(rel, html):
    path = os.path.join(ROOT, rel)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    with open(path, "w", encoding="utf-8") as f:
        f.write(html)
    print("built", rel, len(html) // 1024, "KB")


def add_cert(sections):
    """يضيف محطة الشهادة المشتركة بعد محطة التقويم مباشرة."""
    q = sections.index('id="quiz"')
    start = sections.rindex("<section", 0, q)
    chap = re.search(r'data-chap="([^"]+)"', sections[start:q]).group(1)
    end = sections.index("</section>", q) + len("</section>")
    return sections[:end] + "\n" + read("shared/cert.html").replace("{{CHAP}}", chap) + sections[end:]


def add_sources(sections, plan):
    """يعرض سطر المصادر (من ملاحظة «مصدر المحتوى» في خطة الحصة) أسفل محطة غلق الدرس."""
    m = re.search(r'<p class="note">مصدر المحتوى: (.*?)</p>', plan)
    if not m:
        return sections
    end = sections.rindex("</section>")
    cut = sections.rindex("</div>", 0, end)
    return sections[:cut] + '  <p class="srcline">المصادر: ' + m.group(1) + "</p>" + chr(10) + sections[cut:]


def build_lesson(L):
    d = "lessons/" + L["id"] + "/"
    p = parts(read(d + "lesson.html"))
    p["sections"] = add_sources(add_cert(p["sections"]), p.get("plan", ""))
    css = read("shared/base.css")
    if L.get("kit"):  # مكوّنات مشتركة لدروس الحجر والنحل الجديدة
        css += "\n" + read("shared/kit.css")
    if os.path.exists(os.path.join(ROOT, d + "lesson.css")):
        css += "\n" + read(d + "lesson.css")
    js = read("shared/core.js") + "\n" + (read("shared/kit.js") + "\n" if L.get("kit") else "") + read(d + "lesson.js")
    html = read("shared/page.html")
    for k, v in {"{{TITLE}}": L["title"], "{{DESC}}": L["desc"], "{{KEY}}": L["key"], "{{CHAPS}}": L["chaps"],
                 "{{TEAMS}}": L["teams"], "{{NAME}}": L["name"], "{{HEAD}}": L["name"], "{{SUB}}": L["sub"],
                 "{{FILE}}": L["desktop"],
                 "{{SECTIONS}}": p["sections"], "{{PLAN}}": p.get("plan", ""), "{{EXTRA}}": p.get("extra", "")}.items():
        html = html.replace(k, v)
    html = html.replace("/*__CSS__*/", css).replace("/*__JS__*/", js)
    for key, (f, mime) in L["media"].items():
        if key not in html:
            sys.exit(L["id"] + ": placeholder missing " + key)
        html = html.replace(key, data_uri(d + f, mime))
    html = inline(html, FONTS)
    if "__" in html.replace("__proto__", "") and any(t in html for t in ("__AUDIO", "__VIDEO", "__F_", "__LOGO", "__SIGN")):
        sys.exit(L["id"] + ": unreplaced placeholder")
    write(L["id"] + "/index.html", html)
    return html


def build_hub():
    cards = []
    arabic_nums = ["١", "٢", "٣", "٤", "٥", "٦", "٧", "٨", "٩", "١٠", "١١", "١٢", "١٣", "١٤", "١٥"]
    for i, L in enumerate(LESSONS):
        cards.append(
            '<a class="lcard" href="%(id)s/" style="--c:var(--%(color)s)"><span class="num">%(n)s</span>'
            '<div class="row"><span class="tag">%(unit)s</span><span class="tag sun">%(lesson)s</span></div>'
            '<h2>%(name)s</h2><p class="q">%(verse)s</p>'
            '<div class="meta"><b>%(sura)s</b><span>%(ayat)s</span></div>'
            '<span class="go">افتحي الدرس <svg><use href="#i-next"/></svg></span></a>'
            % dict(L, n=arabic_nums[i] if i < len(arabic_nums) else str(i+1)))
    html = read("shared/hub.html").replace("{{CARDS}}", "\n".join(cards))
    css = read("shared/base.css") + "\n" + read("shared/hub.css")
    html = inline(html.replace("/*__CSS__*/", css), FONTS)
    write("index.html", html)


def main():
    built = {L["id"]: build_lesson(L) for L in LESSONS}
    build_hub()
    if "--desktop" in sys.argv:
        desk = os.path.dirname(ROOT)
        for L in LESSONS:
            with open(os.path.join(desk, L["desktop"]), "w", encoding="utf-8") as f:
                f.write(built[L["id"]])
            print("copied", L["desktop"])


if __name__ == "__main__":
    main()
