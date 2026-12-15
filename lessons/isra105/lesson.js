/* ============================================================
   isra105 — الدرس الخامس والعشرون: فضل القرآن وثمرات العلم
   سورة الإسراء ١٠٥–١١١
   ============================================================ */

// ========== 1 PLEDGE ==========
$$("#vows .vow").forEach(b => b.onclick = () => {
  if (b.classList.contains("lit")) return;
  b.classList.add("lit");
  const n = $$("#vows .lit").length, all = $$("#vows .vow").length;
  if (n === all) {
    $("#sky").classList.add("dawn");
    $("#pledgeMsg").textContent = "أضاءت النجمات الأربع — فجر الحصة قد طلع!";
    confetti(); sfx.win();
  } else {
    $("#pledgeMsg").textContent = "أضاءت " + ar(n) + " من " + ar(all);
    sfx.ok();
  }
});

// ========== 2 DAWN ==========
let dawnT = [];
function dawnPlay() {
  const d = $("#dawn");
  dawnT.forEach(clearTimeout);
  dawnT = [];
  d.classList.remove("up");
  $$(".ln", d).forEach(l => l.classList.remove("on"));
  dawnT.push(setTimeout(() => d.classList.add("up"), 120));
  $$(".ln", d).forEach((l, i) => dawnT.push(setTimeout(() => l.classList.add("on"), 800 + i * 1000)));
}
ENTER[2] = dawnPlay;
$("#dawnAgain").onclick = dawnPlay;

// ========== 3 REVIEW ==========
filmInit([
  ["الدرس ٢٤ | الإسراء ٧٨–٨٧", "ما معنى دلوك الشمس وغسق الليل؟ وما المقام المحمود؟", "دلوك الشمس: زوالها (الظهر والعصر). غسق الليل: ظلمته (المغرب والعشاء). المقام المحمود: الشفاعة العظمى."],
  ["الدرس ٢٣ | الإسراء ٣١–٣٩", "اذكري ثلاثًا من المنهيات في آيات الحقوق ومكارم الأخلاق.", "قتل الأولاد خشية إملاق، الزنا ومقدماته، القتل بغير حق، أكل مال اليتيم، نقض العهد، التطفيف، المشي مرحًا."],
  ["الدرس ٢٢ | الإسراء ٢٣–٣٠", "ما الوسطية في الإنفاق في آية ٢٩؟", "الاعتدال بين الإمساك والتبذير."],
  ["الدرس ٢١ | النحل ١٢٠–١٢٨", "ما شرط معية الله الخاصة في ختام سورة النحل؟", "التقوى والإحسان: ﴿إِنَّ اللَّهَ مَعَ الَّذِينَ اتَّقَوا وَّالَّذِينَ هُم مُّحْسِنُونَ﴾."],
  ["الدرس ٢٠ | النحل ١١٢–١١٧", "ما شروط شكر النعم؟", "الاعتراف بها، التحدث بها، وصرفها في طاعة الله، والأكل من الحلال الطيب."]
]);
mcqInit();
const prevQuiz = $("#prevQuiz");
prevQuiz.onclick = e => {
  const choice = e.target.closest(".raad-options button");
  if (!choice) return;
  const question = choice.closest(".raad-question");
  if (question.dataset.answered) return;
  const correct = choice.dataset.correct === "true";
  question.dataset.answered = "true";
  $$(".raad-options button", question).forEach(button => {
    button.disabled = true;
    if (button.dataset.correct === "true") button.classList.add("correct");
  });
  if (!correct) choice.classList.add("incorrect");
  question.querySelector(".raad-answer").hidden = false;
  const done = $$(".raad-question[data-answered]", prevQuiz).length;
  $("#prevQuizFb").textContent = done === $$(".raad-question", prevQuiz).length
    ? "أحسنتِ! اكتملت مراجعة الدرس السابق."
    : `أجبتِ عن ${ar(done)} من ${ar($$(".raad-question", prevQuiz).length)} أسئلة.`;
  correct ? sfx.ok() : sfx.no();
};

// ========== 4 HOOK ==========
$$("#topics .clue").forEach(c => c.onclick = () => {
  if (c.classList.contains("on")) return;
  c.classList.add("on");
  sfx.ok();
  if ($$("#topics .clue.on").length === $$("#topics .clue").length) {
    $("#todayBox").classList.add("open");
    sfx.win();
  }
});
keepFields(".keep-hook", "hook");
$("#suraCheck").onclick = () => {
  let score = 0;
  const fields = $$("#suraFill select");
  fields.forEach(field => {
    const correct = field.value === field.dataset.answer;
    if (correct) score++;
    field.classList.toggle("is-correct", correct);
    field.classList.toggle("is-incorrect", !correct);
  });
  $("#suraFeedback").textContent = score === fields.length
    ? "أحسنتِ! اكتملت بطاقة ثمرات العلم."
    : `إجابات صحيحة: ${ar(score)} من ${ar(fields.length)}.`;
  score === fields.length ? sfx.win() : sfx.tap();
};

// ========== 5 VERSES ==========
const AYAT = [
  [105, "[g:وَبِالْحَقِّ أَنزَلْنَاهُ وَبِالْحَقِّ نَزَلَ ۗ وَمَا أَرْسَلْنَاكَ إِلَّا مُبَشِّرًا وَنَذِيرًا]", "نزول القرآن بالحق", "ما أنزلنا هذا القرآن إلا بالحكمة والمصلحة التامة، وبعثناك يا محمد ﷺ مبشرًا الطائعين بالثواب، ونذيرًا للعاصين بالعقاب."],
  [106, "[g:وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ وَنَزَّلْنَاهُ تَنزِيلًا]", "الحكمة من نزول القرآن مفرّقًا", "فصّلنا القرآن وبيّنّاه، ونزل منجّمًا مفرّقًا على ٢٣ سنة لتقرأه على الناس على مهل وتؤدة ليتدبروه ويتفكروا في معانيه."],
  [107, "[j:قُلْ آمِنُوا بِهِ أَوْ لَا تُؤْمِنُوا ۚ إِنَّ الَّذِينَ أُوتُوا الْعِلْمَ مِن قَبْلِهِ إِذَا يُتْلَىٰ عَلَيْهِمْ يَخِرُّونَ لِلْأَذْقَانِ سُجَّدًا]", "أثر القرآن في أهل العلم", "إن الذين أوتوا العلم الصحيح إذا تُلي عليهم القرآن يسجدون على وجوههم تعظيمًا لأمر الله وخشيةً له."],
  [108, "[j:وَيَقُولُونَ سُبْحَانَ رَبِّنَا إِن كَانَ وَعْدُ رَبِّنَا لَمَفْعُولًا]", "التسبيح في السجود واليقين بوعد الله", "ينزهون ربهم عما يصفه المشركون، ويوقنون أن وعد الله بالبعث والجزاء واقع لا خلف فيه؛ وفيه مشروعية التسبيح في السجود."],
  [109, "[j:وَيَخِرُّونَ لِلْأَذْقَانِ يَبْكُونَ وَيَزِيدُهُمْ خُشُوعًا]", "البكاء والخشوع عند سماع القرآن", "من صفات الصالحين العارفين بالله البكاء من خشية الله عند سماع مواعظ القرآن، وزيادة الخشوع في قلوبهم."],
  [110, "[s:قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ ۖ أَيًّا مَّا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ ۚ وَلَا تَجْهَرْ بِصَلَاتِكَ وَلَا تُخَافِتْ بِهَا وَابْتَغِ بَيْنَ ذَٰلِكَ سَبِيلًا]", "الأسماء الحسنى والوسطية في القراءة", "ادعوا الله بأي اسم من أسمائه الحسنى فكلها لرب واحد، واعتدل في قراءتك بالصلاة فلا تجهر فيؤذي المشركون القرآن، ولا تخافت فلا يسمع أصحابك."],
  [111, "[q:وَقُلِ الْحَمْدُ لِلَّهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُن لَّهُ شَرِيكٌ فِي الْمُلْكِ وَلَمْ يَكُن لَّهُ وَلِيٌّ مِّنَ الذُّلِّ ۖ وَكَبِّرْهُ تَكْبِيرًا]", "تنزيه الله وتكبيره", "الحمد لله المنزه عن اتخاذ الولد وعن الشريك في الملك وعن الحاجة إلى نصير أو ولي من الذل، وعظّمه وكبّره تكبيرًا."]
];

const AW = {
  106: [["فرّقناه", "فصّلناه وبيّنّاه ونزّلناه مفرّقًا شيئًا بعد شيء"], ["على مكث", "على مهل وتؤدة"]],
  107: [["يخرّون للأذقان", "يسجدون على وجوههم"]],
  108: [["لمفعولًا", "كائنًا واقعًا لا خلف فيه"]],
  110: [["لا تخافت بها", "لا تسرّ بالقراءة سرًا لا يسمعه أصحابك"]]
};

versesInit(AYAT, AW, {
  g: '<span><i style="background:var(--sun)"></i>نزول القرآن</span>',
  j: '<span><i style="background:var(--rose)"></i>أهل العلم والخشوع</span>',
  s: '<span><i style="background:var(--sea)"></i>الدعاء والوسطية</span>',
  q: '<span><i style="background:var(--plum2)"></i>التنزيه والتكبير</span>'
});

// ========== 6 TOUCH-REVEAL ==========
$$(".jrow").forEach(r => r.onclick = () => {
  if (r.classList.contains("on")) return;
  r.classList.add("on");
  sfx.ok();
});

// ========== 8 VOCAB SCALE & QUIZ ==========
const VOC = [
  ["فرّقناه", "﴿وَقُرْآنًا فَرَقْنَاهُ﴾", "فصّلناه وبيّنّاه ونزّلناه شيئًا بعد شيء", ["جمعناه في وقت واحد", "أخفيناه"]],
  ["على مكث", "﴿لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ﴾", "على مهل وتؤدة", ["بسرعة شديدة", "بصوت خافت"]],
  ["يخرّون", "﴿يَخِرُّونَ لِلْأَذْقَانِ سُجَّدًا﴾", "يسجدون على وجوههم", ["يمشون بسرعة", "يتراجعون"]],
  ["تخافت", "﴿وَلَا تُخَافِتْ بِهَا﴾", "تُسرّ بالقراءة وتخفض الصوت جدًا", ["ترفع الصوت عاليًا", "تقطع القراءة"]]
];
const kr = store.get("kr", {});
$("#vscale").innerHTML = VOC.map((v, i) => `
  <div class="vcard" data-i="${i}">
    <div class="w">${v[0]}</div>
    <div class="ctx">${v[1]}</div>
    <div class="kr" role="group" aria-label="مستوى معرفتي بالكلمة ${v[0]}">
      ${["أ: أعرفها وأستعملها", "ب: أعرفها فقط", "ج: رأيتها فقط", "د: جديدة عليّ"].map((label, level) =>
        `<button type="button" data-l="${level+1}" aria-pressed="${kr[i]===String(level+1)}" class="${kr[i]===String(level+1)?"on":""}">${label}</button>`
      ).join("")}
    </div>
  </div>`).join("");
$("#vscale").onclick = e => {
  const button = e.target.closest(".kr button");
  if (!button) return;
  const card = button.closest(".vcard"), i = card.dataset.i;
  kr[i] = kr[i] === button.dataset.l ? "" : button.dataset.l;
  store.set("kr", kr);
  $$(".kr button", card).forEach(b => {
    const on = b.dataset.l === kr[i];
    b.classList.toggle("on", on);
    b.setAttribute("aria-pressed", String(on));
  });
  const rated = Object.values(kr).filter(Boolean).length;
  $("#vscaleFb").textContent = rated === VOC.length ? "اكتمل مقياس معرفتك بالكلمات." : `قيّمتِ ${ar(rated)} من ${ar(VOC.length)} كلمات.`;
  sfx.tap();
};

$("#vgrid").innerHTML = VOC.map((v, i) => {
  const opts = shuffle([v[2], ...v[3]]);
  return `<div class="vcard" data-i="${i}"><div class="w">${v[0]}</div><div class="mo">${opts.map(o => `<button data-ok="${o === v[2]}">${o}</button>`).join("")}</div></div>`;
}).join("");
$("#vgrid").onclick = e => {
  const b = e.target.closest(".mo button");
  if (!b) return;
  const card = b.closest(".vcard");
  if (card.classList.contains("done")) return;
  card.classList.add("done");
  const ok = b.dataset.ok === "true";
  $$(".mo button", card).forEach(x => {
    x.disabled = true;
    if (x.dataset.ok === "true") x.classList.add("ok");
  });
  if (!ok) b.classList.add("no");
  ok ? sfx.ok() : sfx.no();
  const done = $$("#vgrid .vcard.done").length;
  $("#vgridFb").textContent = done === VOC.length ? "أحسنتِ! أتقنتِ معاني مفردات الدرس." : `أجبتِ عن ${ar(done)} من ${ar(VOC.length)} مفردات.`;
};

function buildPairMatch(mountSel, pairs) {
  let sel = null, done = 0;
  const left = shuffle(pairs.map((p, i) => [p[0], i]));
  const right = shuffle(pairs.map((p, i) => [p[1], i]));
  $(mountSel).innerHTML = `<div class="linkpair"><div class="lk">${left.map(([t, i]) => `<button data-s="l" data-i="${i}">${t}</button>`).join("")}</div><div class="lk">${right.map(([t, i]) => `<button data-s="r" data-i="${i}">${t}</button>`).join("")}</div></div><p class="fb"></p>`;
  const box = $(mountSel);
  box.onclick = e => {
    const b = e.target.closest(".lk button");
    if (!b || b.disabled) return;
    if (!sel) { sel = b; b.classList.add("sel"); sfx.tap(); return; }
    if (sel.dataset.s === b.dataset.s) { sel.classList.remove("sel"); sel = b; b.classList.add("sel"); sfx.tap(); return; }
    if (sel.dataset.i === b.dataset.i) {
      sel.classList.remove("sel"); sel.classList.add("ok"); b.classList.add("ok");
      sel.disabled = b.disabled = true; sel = null; done++;
      sfx.ok();
      if (done === pairs.length) { $(".fb", box).textContent = "ممتاز! اكتملت المطابقة."; sfx.win(); }
    } else {
      sel.classList.remove("sel"); b.classList.add("no"); setTimeout(() => b.classList.remove("no"), 400);
      sel = null; sfx.no();
    }
  };
}

buildPairMatch("#vocabMatch", [
  ["فرّقناه", "فصّلناه وبيّنّاه شيئًا بعد شيء"],
  ["على مكث", "على مهل وتؤدة"],
  ["يخرّون للأذقان", "يسجدون على وجوههم"],
  ["تخافت", "تُسرّ بالقراءة وتخفض الصوت"]
]);

// ========== 10 REVELATION JOURNEY & MATCH ==========
rizqJourneyInit("#revelationJourney", [
  {color:"var(--plum2)", label:"اللوح المحفوظ إلى بيت العزة", ayah:"﴿إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ﴾", desc:"نزل القرآن جملةً واحدة من اللوح المحفوظ إلى بيت العزة في السماء الدنيا."},
  {color:"var(--sea)", label:"منجّمًا في ٢٣ سنة", ayah:"﴿وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ﴾", desc:"ثم نزل مفرّقًا حسب الوقائع والأحداث لتثبيت قلب النبي ﷺ وتيسير حفظه وفهمه."},
  {color:"var(--sun)", label:"التدرج في التشريع", ayah:"﴿وَرَتَّلْنَاهُ تَرْتِيلًا﴾", desc:"تربية الأمة بالتدرج في العقيدة والأحكام حتى رسخ الإيمان في القلوب."}
], () => { sfx.win(); });

buildPairMatch("#revelationMatch", [
  ["﴿وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ﴾", "تيسير حفظه وفهمه، ومعرفة أحكامه وحكمه"],
  ["﴿كَذَٰلِكَ لِنُثَبِّتَ بِهِ فُؤَادَكَ﴾", "تثبيت قلب النبي ﷺ وتقوية عزيمته"],
  ["حديث عائشة رضي الله عنها في نزول المفصّل أولًا ثم الحلال والحرام", "التدرج في التشريع وتأسيس الأمة"]
]);

// ========== 11 ABU SUUD GAP & SORT WORSHIP ==========
$("#suudGapText").innerHTML = 'قال أبو السعود رحمه الله: كرّر الله الخرور للأذقان <button class="gap" data-i="0">؟</button>؛ فإن الأول <button class="gap" data-i="1">؟</button> أو الشكر لإنجاز الوعد، والثاني <button class="gap" data-i="2">؟</button> حال كونهم <button class="gap" data-i="3">؟</button>.';
gapInit("#suudGapText", "#suudGapPool", "#suudGapFb",
  ["لاختلاف السبب", "لتعظيم أمر الله تعالى", "لما أثّر فيهم من مواعظ القرآن", "باكين من خشية الله"],
  [["لاختلاف السبب"], ["لتعظيم أمر الله تعالى"], ["لما أثّر فيهم من مواعظ القرآن"], ["باكين من خشية الله"]],
  () => { $("#suudGapFb").textContent = "أحسنتِ! اكتمل كلام أبي السعود رحمه الله."; sfx.win(); }
);

sortInit("#worshipPool", "#worshipLanes", "#worshipFb", "#worshipReset", [
  ["الخشوع عند سماع القرآن", 0],
  ["الإيمان بالقرآن واليوم الآخر", 0],
  ["الدعاء بأسماء الله الحسنى", 1],
  ["التسبيح والحمد والتكبير", 1],
  ["السجود على الأذقان", 2],
  ["إقامة الصلاة بالوسطية في القراءة", 2]
]);

// ========== 12 ASBAB AL-NUZUL SITUATIONS ==========
sitInit("#nuzulSits", "#nuzulSitsFb", [
  ["سجد النبي ﷺ بمكة وقال: «يا الله يا رحمن»، فظن أبو جهل أنه يدعو إلهين! فنزل:", 0],
  ["كان النبي ﷺ يرفع صوته بالقرآن فيسبه المشركون، وإذا خافت لم يسمعه أصحابه؛ فنزل:", 1],
  ["ادّعت اليهود والنصارى الولد، والمشركون الشريك، والصابئة الأولياء؛ فنزل:", 2]
], [
  "﴿قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ ۖ أَيًّا مَّا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ﴾",
  "﴿وَلَا تَجْهَرْ بِصَلَاتِكَ وَلَا تُخَافِتْ بِهَا وَابْتَغِ بَيْنَ ذَٰلِكَ سَبِيلًا﴾",
  "﴿وَقُلِ الْحَمْدُ لِلَّهِ الَّذِي لَمْ يَتَّخِذْ وَلَدًا وَلَمْ يَكُن لَّهُ شَرِيكٌ فِي الْمُلْكِ﴾"
], "رائع! ربطتِ كل سبب نزول بآيته بدقة.");

// ========== 13 CONSTELLATION & DUA BUILDER ==========
constellationInit("#constellation", [
  {id:"t1", label:"تنزيه عن الولد", x:50, y:20, color:"var(--rose)", ayah:"﴿الَّذِي لَمْ يَتَّخِذْ وَلَدًا﴾", detail:"هو الله الأحد الصمد لم يلد ولم يولد، وزعم الولد أشنع الزور."},
  {id:"t2", label:"تنزيه عن الشريك", x:80, y:62, color:"var(--plum)", ayah:"﴿وَلَمْ يَكُن لَّهُ شَرِيكٌ فِي الْمُلْكِ﴾", detail:"خالق الأشياء وحده ومدبرها بمشيئته لا شريك له."},
  {id:"t3", label:"تنزيه عن الذل", x:20, y:62, color:"var(--sea)", ayah:"﴿وَلَمْ يَكُن لَّهُ وَلِيٌّ مِّنَ الذُّلِّ﴾", detail:"ليس بذليل فيحتاج إلى ولي أو وزير أو معين، بل هو الغني القوي."}
], [
  ["t1", "t2"], ["t2", "t3"], ["t3", "t1"]
], "#constellationFb", () => {
  $("#constellationFb").textContent = "اكتملت كوكبة تنزيه الله وتوحيده!";
  sfx.win();
});

const duaTarget105 = [
  {text:"وقل", meaning:"وقل"},
  {text:"الحمد لله", meaning:"الحمد لله"},
  {text:"الذي لم يتخذ ولدًا", meaning:"الذي لم يتخذ ولدًا"},
  {text:"ولم يكن له شريك", meaning:"ولم يكن له شريك"},
  {text:"في الملك", meaning:"في الملك"},
  {text:"ولم يكن له ولي", meaning:"ولم يكن له ولي"},
  {text:"من الذل", meaning:"من الذل"},
  {text:"كبّره تكبيرًا", meaning:"وكبره تكبيرا"}
];
const duaWords105 = [
  {text:"وقل", meaning:"وقل"},
  {text:"الحمد لله", meaning:"الحمد لله"},
  {text:"الذي لم يتخذ ولدًا", meaning:"الذي لم يتخذ ولدًا"},
  {text:"ولم يكن له شريك", meaning:"الذي لم يتخذ ولدًا"},
  {text:"في الملك", meaning:"في الملك"},
  {text:"ولم يكن له ولي", meaning:"ولم يكن له ولي"},
  {text:"من الذل", meaning:"من الذل"},
  {text:"كبّره تكبيرًا", meaning:"وكبره تكبيرا"},
  {text:"سبحان", meaning:"سبحان"},
  {text:"ربك", meaning:"ربك"},
  {text:"رب", meaning:"رب"},
  {text:"العزة", meaning:"العزة"},
  {text:"عما", meaning:"عما"},
  {text:"يصفون", meaning:"يصفون"},
  {text:"وسلام", meaning:"وسلام"},
  {text:"على", meaning:"على"},
  {text:"المرسلين", meaning:"المرسلين"}
];
duaBuilderInit("#duaBuilder", duaTarget105, duaWords105, () => { sfx.win(); });


// ========== 15 KEYS ==========
keyLock("#keysBox", "#locksBox", "#keysFb",
  [
    ["﴿عَلَىٰ مُكْثٍ﴾", "آية ١٠٦", "قراءة القرآن بمهل للتدبر واستخراج علومه"],
    ["﴿وَيَخِرُّونَ لِلْأَذْقَانِ يَبْكُونَ﴾", "آية ١٠٩", "خشوع أهل العلم وبكاؤهم من مواعظ القرآن"],
    ["﴿لَمْ يَتَّخِذْ وَلَدًا ... وَكَبِّرْهُ تَكْبِيرًا﴾", "آية ١١١", "تنزيه الله عن النقائص وتعظيمه بالتكبير"]
  ],
  ["ترك التدبر في القراءة"],
  "أحسنتِ! فُتحت جميع أقفال التدبر."
);

// ========== 16 TAJWEED HUNT (مد البدل) ==========
huntInit("#tajHunt", "#tajCount", "#tajBar", "#tajFb", [
  ["أُوتُوا", 107, "مد بدل: تقدمت الهمزة المضمومة على الواو المدية", true],
  ["مُبَشِّرًا", 105, "مد عوض عند الوقف لا مد بدل", false],
  ["تَنزِيلًا", 106, "إخفاء حقيقي لا مد بدل", false],
  ["سُبْحَانَ", 108, "مد طبيعي وقلقلة في الباء لا مد بدل", false],
  ["الْحُسْنَىٰ", 110, "مد طبيعي لا مد بدل", false]
], "ممتاز! تعرّفتِ على موضع مد البدل في الآيات.");

// ========== 17 VALUES CARD ==========
valuesCard({
  label: "بطاقة القيمة والمبادرة",
  def: "﴿وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ﴾",
  items: [
    ["التدبر وطلب العلم", "أقرأ وردي من القرآن على مهل وأتعلم تفسير آية كل يوم", "var(--sea)", "﴿إِنَّ الَّذِينَ أُوتُوا الْعِلْمَ مِن قَبْلِهِ إِذَا يُتْلَىٰ عَلَيْهِمْ يَخِرُّونَ لِلْأَذْقَانِ سُجَّدًا﴾", ICO.bulb],
    ["الدعاء بالأسماء الحسنى", "أدعو الله بأسمائه الحسنى وألتزم الآداب الشرعية في الدعاء", "var(--sun)", "﴿قُلِ ادْعُوا اللَّهَ أَوِ ادْعُوا الرَّحْمَٰنَ ۖ أَيًّا مَّا تَدْعُوا فَلَهُ الْأَسْمَاءُ الْحُسْنَىٰ﴾", ICO.hands],
    ["التعظيم والتنزيه", "أكثر من تسبيح الله وتحميده وتكبيره في صلاتي ويومي", "var(--plum2)", "﴿وَكَبِّرْهُ تَكْبِيرًا﴾", ICO.heart]
  ]
});

// ========== 18 QUIZ ==========
quizInit(shuffle([
  ["ما معنى «على مكث» في قوله تعالى ﴿لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ﴾؟", ["على مهل وتؤدة", "بسرعة شديدة", "في سفر بعيد", "بصوت مرتفع"], 0, "على مكث: على مهل ليتدبروه ويتفكروا في معانيه."],
  ["ما الحكمة من نزول القرآن منجّمًا مفرّقًا على ٢٣ سنة؟", ["تيسير حفظه وفهمه، وتثبيت قلب النبي ﷺ، والتدرج في التشريع", "لأنه كُتب بعد الهجرة فقط", "لقلة آياته", "لأنه نزل بلغة واحدة فقط"], 0, "تيسير الحفظ والفهم، وتثبيت فؤاد النبي ﷺ، والتدرج في التشريع."],
  ["لماذا كرّر الله الخرور للأذقان في الآيتين ١٠٧ و١٠٩ عند أبي السعود؟", ["لاختلاف السبب: الأول لتعظيم الله والشكر، والثاني لبكاء الخشية من مواعظ القرآن", "لتكرار اللفظ دون معنى زائد", "لأن السجود الأول في النهار والثاني في الليل", "لأن الأول خاص بالمسافر"], 0, "الأول للتعظيم والشكر، والثاني لبكاء الخشية من مواعظ القرآن."],
  ["ما سبب نزول ﴿وَلَا تَجْهَرْ بِصَلَاتِكَ وَلَا تُخَافِتْ بِهَا﴾؟", ["كان المشركون يسبون القرآن إذا جهر النبي ﷺ، ولا يسمع أصحابه إذا خافت", "كانت الصلاة سرية دائمًا", "لأنه نسي القراءة", "لأمر خاص بالمسجد النبوي"], 0, "لئلا يسمع المشركون فيسبوا القرآن، ولا يخافت عن أصحابه فلا يسمعوه."],
  ["أيٌّ من العبادات الآتية يُصنّف ضمن العبادات القلبية في الآيات؟", ["الخشوع وخشية الله", "السجود على الأذقان", "التسبيح باللسان", "التكبير بالصوت"], 0, "الخشوع وخشية الله عبادة قلبية."],
  ["ما الأمور التي نزّه الله نفسه عنها في ختام سورة الإسراء (آية ١١١)؟", ["اتخاذ الولد، والشريك في الملك، والولي من الذل", "الخلق والرزق", "إنزال الكتب وإرسال الرسل", "إجابة الدعاء"], 0, "نزّه الله نفسه عن الولد والشريك والولي من الذل."],
  ["ما المشروعية المستفادة من قوله تعالى ﴿وَيَقُولُونَ سُبْحَانَ رَبِّنَا﴾ مع السجود؟", ["مشروعية التسبيح في السجود", "ترك القراءة في الصلاة", "صلاة العيدين فقط", "قصر الصلاة"], 0, "في الآية دليل على مشروعية التسبيح في السجود."],
  ["أي الكلمات الآتية من الآيات تمثّل «مد البدل»؟", ["أُوتُوا", "مُبَشِّرًا", "سُبْحَانَ", "الْحُسْنَىٰ"], 0, "أُوتُوا: تقدّمت الهمزة المضمومة على الواو المدية."]
]), {
  full: "ما شاء الله! إتقان رائع لدرس فضل القرآن وثمرات العلم.",
  good: "أحسنتِ! راجعي ما فاتك.",
  low: "راجعي الآيات والمفردات ثم أعيدي المحاولة."
});

// ========== 19-20 CLOSE ==========
$$("#finalStars .star-final").forEach(btn => btn.onclick = () => {
  const on = btn.getAttribute("aria-pressed") !== "true";
  btn.setAttribute("aria-pressed", String(on));
  btn.classList.toggle("lit", on);
  const n = $$("#finalStars .star-final.lit").length;
  $("#finalStarsStatus").textContent = n === 0 ? "لم تختاري أي التزام بعد." : `حققتِ ${ar(n)} من ${ar(4)} نجوم في ختام الحصة.`;
  sfx.ok();
});
keepFields("#kwlIn2", "kwl2");
$("#kwlAdd2").onclick = () => {
  const txt = $("#kwlIn2").value.trim();
  if (!txt) return;
  const kwl = store.get("kwl", {0: [], 1: [], 2: []});
  kwl[2].push({txt, time: Date.now()});
  store.set("kwl", kwl);
  $("#kwlIn2").value = "";
  renderCloseKWL();
};
function renderCloseKWL() {
  const kwl = store.get("kwl", {0: [], 1: [], 2: []});
  $("#kwl2").innerHTML = `<div class="kwl-col"><h4>ماذا تعلمتِ؟</h4><ul>${(kwl[2] || []).map(item => `<li>${esc(item.txt)}</li>`).join("")}</ul></div>`;
}
renderCloseKWL();
keepFields("#closeNotes textarea", "closeNotes");

ST.forEach((section, index) => {
  const number = section.querySelector(".kick>i");
  if (number) number.textContent = ar(index + 1);
});

boot();
