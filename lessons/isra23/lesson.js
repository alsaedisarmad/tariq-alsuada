/* ============================================================
   isra23 — الدرس الثاني والعشرون: بيان الحقوق والواجبات
   سورة الإسراء ٢٣–٣٠
   يستخدم أدوات kit.js المشتركة + مكونات جديدة مبتكرة
   ============================================================ */

// ========== 0 COVER ==========
// SVG animations handled by CSS (drawLantern, risePillar, popIn)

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

// ========== 3 REVIEW (film strip) ==========
filmInit([
  ["الدرس ٢١ | النحل ١٢٠–١٢٨", "اذكري صفتين لإبراهيم عليه السلام، وما أسلوب الدعوة الذي أمرت به الآيات.", "كان إبراهيم أمة قانتًا لله حنيفًا شاكرًا لأنعمه، وأُمر النبي ﷺ بالدعوة بالحكمة والموعظة الحسنة والجدال بالتي هي أحسن."],
  ["الدرس ٢٠ | النحل ١١٢–١١٧", "بيّني معاني: رغدًا، باغ، عاد. واجمعي الأطعمة المحرّمة.", "رغدًا: واسعًا هنيئًا. غير باغ: غير طالب للمحرّم. ولا عاد: ولا متجاوز قدر الضرورة. المحرّمات: الميتة، والدم المسفوح، ولحم الخنزير، وما أُهلّ لغير الله به."],
  ["الدرس ١٩ | النحل ١٠–١٨", "بيّني معاني: تُسيمون، حِلية، مواخر، رواسي، تَميد. واستخلصي نعم الله.", "تُسيمون: ترعون أنعامكم. حِلية: ما يُتزيّن به. مواخر: تشق الماء. رواسي: الجبال. تميد: تميل وتضطرب. النعم: المطر، الزروع، تسخير الليل والنهار، البحر، الجبال، الأنهار، النجوم."],
  ["الدرس ١٨ | الحجر ٨٥–٩٩", "بيّني معاني: الصفح الجميل، سبعًا من المثاني، عِضين، اليقين. واجمعي آداب الداعي.", "الصفح الجميل: الذي لا أذى فيه. سبعًا من المثاني: سورة الفاتحة. عِضين: أقسامًا. اليقين: الموت. آداب الداعي: الصفح الجميل، التواضع، الإعراض عن المستهزئين، الاستعانة بالتسبيح والصلاة."],
  ["الدرس ١٧ | الحجر ٢٨–٥٠", "بيّني معاني: صلصال، رجيم، غِلّ، نَصَب. وعدّدي مظاهر نعيم المؤمنين.", "صلصال: طين يابس له صلصلة. رجيم: مطرود. غِلّ: عداوة. نَصَب: تعب. نعيمهم: جنات وعيون، سلام وأمن، قلوب خالية من الغل، لا تعب، لا خروج منها."],
  ["الدرس ١٦ | إبراهيم ٤٢–٥٢", "بيّني معاني: تشخص، مهطعين، أفئدتهم هواء، مقرّنين في الأصفاد. مظاهر عذاب الكفار.", "تشخص: ترتفع الأبصار من الخوف. مهطعين: مسرعين. أفئدتهم هواء: قلوبهم خاوية من الفزع. مظاهر العذاب: مقيّدون بالسلاسل، تُطلى أجسادهم بالقطران، تعلو وجوههم النار."],
  ["الدرس ١٥ | إبراهيم ٢٤–٣١", "بيّني معاني: كلمة طيبة، كلمة خبيثة، اجتُثّت، دار البوار، خِلال. فضل كلمة التوحيد.", "كلمة طيبة: لا إله إلا الله. كلمة خبيثة: كلمة الكفر. اجتُثّت: اقتُلعت. دار البوار: جهنم. خِلال: صداقة. كلمة التوحيد مفتاح الجنة، وموجبة الشفاعة."]
]);
mcqInit();
const nahlQuiz = $("#nahlQuiz");
nahlQuiz.onclick = e => {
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
  const done = $$(".raad-question[data-answered]", nahlQuiz).length;
  $("#nahlQuizFb").textContent = done === $$(".raad-question", nahlQuiz).length
    ? "أحسنتِ! اكتملت مراجعة سورة النحل."
    : `أجبتِ عن ${ar(done)} من ${ar($$(".raad-question", nahlQuiz).length)} أسئلة.`;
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
    field.setAttribute("aria-invalid", String(!correct));
  });
  $$("#suraFill label").forEach(label => {
    const missed = $$("select", label).filter(field => field.value !== field.dataset.answer);
    let answer = label.querySelector(".fill-answer");
    if (!answer || !answer.classList.contains("fill-answer")) {
      answer = document.createElement("small");
      answer.className = "fill-answer";
      label.append(answer);
    }
    answer.textContent = missed.length ? "راجعي الإجابة الصحيحة: " + missed.map(field => field.dataset.answer).join("، ") : "";
    answer.hidden = missed.length === 0;
  });
  $("#suraFeedback").textContent = score === fields.length
    ? "أحسنتِ! اكتملت بطاقة سورة الإسراء."
    : `إجابات صحيحة: ${ar(score)} من ${ar(fields.length)}. راجعي الفراغات المظللة وأعيدي المحاولة.`;
  score === fields.length ? sfx.win() : sfx.tap();
};

// ========== 5 VERSES ==========
const T23 = "أوجب الله تعالى عبادته وحده لا شريك له، وأوجب الإحسان إلى الوالدين. فإذا بلغ أحد الكبر أو كلاهما، فلا تقل لهما كلمة تأفف، ولا تنهرهما، وقل لهما قولًا كريمًا طيبًا.";
const T24 = "واخفض لهما جناح الذل والخضوع من الرحمة، وادعُ الله لهما: رب ارحمهما كما ربياني صغيرًا. هذا هو الإحسان بالفعل والدعاء.";
const T25 = "ربكم أعلم بما في نفوسكم من نوايا. إن تكونوا صالحين مصلحين، فهو غفور للرجاعين إليه التائبين.";
const T26 = "وأعطِ ذا القربى حقه من الصلة والنفقة، وأعطِ المسكين وابن السبيل حقهما. ولا تُبذّر تبذيرًا — أي لا تسرف في الإنفاق.";
const T27 = "شُبّه المبذرون بإخوان الشياطين، ووُصف الشيطان بأنه كفور لربه جاحد لنعمه.";
const T28 = "وإن تُعرض عن العطاء طلبًا لرزق من الله ترجوه، فقل لهم قولًا ميسورًا طيبًا لينًا.";
const T29 = "لا تمسك يدك عن الإنفاق، ولا تبسطها كل البسط؛ فتقعد ملومًا محسورًا، نادمًا أو منقطعًا عن النفقة.";
const T30 = "إن ربك يبسط الرزق لمن يشاء ويقدر على من يشاء، إنه كان بعباده خبيرًا بصيرًا.";

const AYAT = [
  [23, "[g:وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ] [j:وَبِالْوَالِدَيْنِ إِحْسَانًا] ۚ [j:إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًا كَرِيمًا]", "حق الوالدين — الإحسان بالقول", T23],
  [24, "[j:وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا]", "حق الوالدين — الإحسان بالفعل والدعاء", T24],
  [25, "[g:رَّبُّكُمْ أَعْلَمُ بِمَا فِي نُفُوسِكُمْ ۚ إِن تَكُونُوا صَالِحِينَ فَإِنَّهُ كَانَ لِلْأَوَّابِينَ غَفُورًا]", "علم الله بنيات العباد", T25],
  [26, "[s:وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ وَالْمِسْكِينَ وَابْنَ السَّبِيلِ] [q:وَلَا تُبَذِّرْ تَبْذِيرًا]", "حقوق ذوي القربى والمساكين وابن السبيل — النهي عن التبذير", T26],
  [27, "[q:إِنَّ الْمُبَذِّرِينَ كَانُوا إِخْوَانَ الشَّيَاطِينِ وَكَانَ الشَّيْطَانُ لِرَبِّهِ كَفُورًا]", "عاقبة المبذرين", T27],
  [28, "[q:وَإِمَّا تُعْرِضَنَّ عَنْهُمُ ابْتِغَاءَ رَحْمَةٍ مِّن رَّبِّكَ تَرْجُوهَا فَقُل لَّهُمْ قَوْلًا مَّيْسُورًا]", "القول الميسور عند العجز عن العطاء", T28],
  [29, "[q:وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلَى عُنُقِكَ وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ فَتَقْعُدَ مَلُومًا مَحْسُورًا]", "النهي عن الإمساك والإسراف", T29],
  [30, "[g:إِنَّ رَبُّكَ يَبْسُطُ الرِّزْقَ لِمَن يَشَاءُ وَيَقْدِرُ ۚ إِنَّهُ كَانَ بِعِبَادِهِ خَبِيرًا بَصِيرًا]", "الرزق بيد الله — البسط والقدر", T30]
];

const AW = {
  23: [["قضى", "أوجب وحتم"], ["إحسانًا", "الإكرام والبر"], ["أف", "كلمة تأفف"], ["تنهرهما", "تزجرهما"], ["قولًا كريمًا", "كلامًا طيبًا"]],
  24: [["اخفض", "ألن وأذل"], ["جناح الذل", "جانب التواضع"], ["من الرحمة", "برحمة وشفقة"], ["رب ارحمهما", "دعاء لهما"], ["كما ربياني صغيرًا", "كما ربياني في صغري"]],
  25: [["الأوابين", "التائبين الراجعين إلى الله"]],
  26: [["آتِ", "أعطِ وأوصل"], ["ذا القربى", "القريب ذو الرحم"], ["حقه", "حق الصلة والنفقة"], ["المسكين", "من لا يجد كفايته"], ["ابن السبيل", "المسافر المنقطع"], ["تبذيرًا", "إسرافًا في الإنفاق"]],
  27: [["المبذرين", "المسرفين"], ["إخوان الشياطين", "أشباههم في الإفساد"], ["كفورًا", "جاحدًا لنعمة ربه"]],
  28: [["تعرضن عنهم", "تمتنع عن إعطائهم"], ["ابتغاء رحمة", "طلبًا لرزق من الله"], ["ترجوها", "تنتظرها"], ["قولًا ميسورًا", "كلامًا طيبًا سهلًا"]],
  29: [["مغلولة", "مقبوضة، كناية عن الإمساك"], ["تبسطها كل البسط", "تنفق المال كله دون اعتدال"], ["ملومًا", "مذمومًا"], ["محسورًا", "نادمًا أو منقطعًا عما يحتاج إليه"]],
  30: [["يبسط الرزق", "يوسعه ويكثره"], ["يقدر", "يضيقه ويقلله"], ["خبيرًا", "عالمًا ببواطن الأمور"], ["بصيرًا", "مطلعًا على ظواهرها"]]
};

versesInit(AYAT, AW, {
  g: '<span><i style="background:var(--sun)"></i>حق الله</span>',
  j: '<span><i style="background:var(--rose)"></i>حق الوالدين</span>',
  s: '<span><i style="background:var(--sea)"></i>حق الأقارب والمساكين</span>',
  q: '<span><i style="background:var(--plum2)"></i>الوسطية</span>'
});

// ========== 6 MEANING (Touch-Reveal) ==========
$$(".jrow").forEach(r => r.onclick = () => {
  if (r.classList.contains("on")) return;
  r.classList.add("on");
  sfx.ok();
});

// ========== 7 VOCAB ==========
const VOC = [
  ["قضى", "﴿وَقَضَىٰ رَبُّكَ﴾", "أوجب وأمر أمرًا مؤكدًا"],
  ["الأوابين", "﴿لِلْأَوَّابِينَ غَفُورًا﴾", "التائبين الراجعين إلى الله"],
  ["ابن السبيل", "﴿وَابْنَ السَّبِيلِ﴾", "المسافر المنقطع عن ماله في سفره"],
  ["مغلولة", "﴿مَغْلُولَةً إِلَىٰ عُنُقِكَ﴾", "مقبوضة؛ كناية عن الإمساك والبخل"],
  ["يقدر", "﴿يَبْسُطُ الرِّزْقَ لِمَن يَشَاءُ وَيَقْدِرُ﴾", "يضيّق الرزق بحكمة"],
  ["ذا القربى", "﴿وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ﴾", "القريب صاحب الرحم"],
  ["تبذيرًا", "﴿وَلَا تُبَذِّرْ تَبْذِيرًا﴾", "إنفاق المال في غير حقه أو الإسراف فيه"],
  ["محسورًا", "﴿مَلُومًا مَحْسُورًا﴾", "نادمًا أو منقطعًا عما يحتاج إليه"],
  ["خبيرًا", "﴿خَبِيرًا بَصِيرًا﴾", "عالمًا بخفايا الأمور"],
  ["بصيرًا", "﴿خَبِيرًا بَصِيرًا﴾", "مطلعًا على أحوال عباده"]
];

const kr = store.get("kr", {});
Object.keys(kr).forEach(i => {
  if (kr[i] === "أ") kr[i] = "1";
  else if (kr[i] === "ب") kr[i] = "2";
  else if (kr[i] === "ج" || kr[i] === "د") kr[i] = "3";
});
$("#vscale").innerHTML = VOC.map((v, i) => `
  <div class="vcard" data-i="${i}">
    <div class="w">${v[0]}</div>
    <div class="ctx">${v[1]}</div>
    <div class="kr" role="group" aria-label="مستوى معرفتي بالكلمة ${v[0]}">
      ${["لا أعرفها","سمعتها","أعرفها"].map((label, level) => `<button type="button" data-l="${level+1}" aria-pressed="${kr[i]===String(level+1)}" class="${kr[i]===String(level+1)?"on":""}">${label}</button>`).join("")}
    </div>
  </div>`).join("");
$("#vscale").onclick = e => {
  const button = e.target.closest(".kr button");
  if (!button) return;
  const card = button.closest(".vcard"), i = card.dataset.i;
  kr[i] = kr[i] === button.dataset.l ? "" : button.dataset.l;
  store.set("kr", kr);
  $$(".kr button", card).forEach(item => {
    const active = item.dataset.l === kr[i];
    item.classList.toggle("on", active);
    item.setAttribute("aria-pressed", String(active));
  });
  const rated = Object.values(kr).filter(Boolean).length;
  $("#vscaleFb").textContent = rated === VOC.length
    ? "اكتمل تقييمك لمستوى معرفتك بكل الكلمات."
    : `قيّمتِ ${ar(rated)} من ${ar(VOC.length)} كلمات.`;
  sfx.tap();
};
$("#vscaleFb").textContent = Object.values(kr).filter(Boolean).length
  ? `قيّمتِ ${ar(Object.values(kr).filter(Boolean).length)} من ${ar(VOC.length)} كلمات.`
  : "اختاري مستوى معرفتك بكل كلمة.";

$("#vgrid").innerHTML = VOC.map((v, i) => {
  const others = shuffle(VOC.map((_, k) => k).filter(k => k !== i)).slice(0, 2);
  return `<div class="vcard" data-i="${i}">
    <div class="w">${v[0]}</div>
    <div class="ctx">${v[1]}</div>
    <div class="opts">${shuffle([i, ...others]).map(k => `<button data-k="${k}">${VOC[k][2]}</button>`).join("")}</div>
    <div class="mean">${v[2]}</div>
  </div>`;
}).join("");

$("#vgrid").onclick = e => {
  const b = e.target.closest(".opts button");
  if (!b) return;
  const c = b.closest(".vcard");
  if (c.classList.contains("done")) return;
  $$(".opts button", c).forEach(option => option.classList.remove("ok", "no"));
  if (b.dataset.k === c.dataset.i) {
    b.classList.add("ok");
    sfx.ok();
    setTimeout(() => {
      c.classList.add("done");
      if ($$("#vgrid .done").length === VOC.length) {
        $("#vFb").textContent = "أحسنتنّ! اكتملت معاني الكلمات";
        confetti(); sfx.win();
      }
    }, 350);
  } else {
    b.classList.add("no");
    c.classList.add("shake");
    setTimeout(() => c.classList.remove("shake"), 400);
    sfx.no();
  }
};

// ========== 8 GOALS ==========
$$(".goal").forEach(btn => btn.onclick = () => {
  const target = ST.findIndex(section => section.dataset.title === btn.dataset.target);
  if (target < 0) {
    toast("تعذّر العثور على محطة هذا الهدف.");
    return;
  }
  go(target);
});
keepFields("#kwlIn, #kwlCol", "kwl");
keepFields(".parent-idea", "parentIdeas");
keepFields(".rizq-recall", "rizqRecall");
keepFields(".drop-action", "dropAction");
$("#kwlAdd").onclick = () => {
  const txt = $("#kwlIn").value.trim();
  const col = +$("#kwlCol").value;
  if (!txt) return;
  const kwl = store.get("kwl", {0: [], 1: [], 2: []});
  kwl[col].push({txt, time: Date.now()});
  store.set("kwl", kwl);
  $("#kwlIn").value = "";
  renderKWL();
};
function renderKWL() {
  const kwl = store.get("kwl", {0: [], 1: [], 2: []});
  const labels = ["ماذا أعرف؟", "ماذا أريد أن أعرف؟", "ماذا تعلمت؟"];
  $("#kwl").innerHTML = labels.map((l, i) => `
    <div class="kwl-col"><h4>${l}</h4>
    <ul>${kwl[i].map((item, idx) => `<li>${item.txt} <button class="del" data-col="${i}" data-idx="${idx}">×</button></li>`).join("")}</ul>
    </div>`).join("");
  $$("#kwl .del").forEach(btn => btn.onclick = () => {
    const col = +btn.dataset.col, idx = +btn.dataset.idx;
    const kwl = store.get("kwl", {0: [], 1: [], 2: []});
    kwl[col].splice(idx, 1);
    store.set("kwl", kwl);
    renderKWL();
  });
}
renderKWL();

// ========== 9 RIGHTS BALANCE SCALE (NEW) ==========
rightsScaleInit("#rightsScale",
  [ // left items (already in HTML)
    {id:0, text:"حق الله: العبادة وحدها", ayah:"﴿أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ﴾"},
    {id:1, text:"حق الوالدين: الإحسان بالقول", ayah:"﴿قَوْلًا كَرِيمًا﴾"},
    {id:2, text:"حق الوالدين: الإحسان بالفعل", ayah:"﴿اخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ﴾"},
    {id:3, text:"حق الوالدين: الدعاء", ayah:"﴿رَبِّ ارْحَمْهُمَا﴾"}
  ],
  [ // right items (already in HTML)
    {id:0, text:"حق ذوي القربى: الصلة والنفقة", ayah:"﴿وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ﴾"},
    {id:1, text:"حق المسكين: الإطعام والكفاية", ayah:"﴿وَالْمِسْكِينَ﴾"},
    {id:2, text:"حق ابن السبيل: الإيواء والنفقة", ayah:"﴿وَابْنَ السَّبِيلِ﴾"},
    {id:3, text:"القول الميسور عند العجز", ayah:"﴿فَقُل لَّهُمْ قَوْلًا مَّيْسُورًا﴾"}
  ],
  "#scaleResult",
  () => {} // onBalanced
);

// ========== 10 CONSTELLATION MAP (NEW) ==========
const constellationNodes = [
  {id:"allah", label:"حق الله", x:400, y:80, color:"var(--plum2)", detail:"العبادة وحدها لا شريك له", ayah:"﴿أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ﴾"},
  {id:"parents", label:"حق الوالدين", x:400, y:220, color:"var(--sea)", detail:"الإحسان بالقول والفعل والدعاء", ayah:"﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾"},
  {id:"relatives", label:"ذوو القربى", x:200, y:360, color:"var(--sun)", detail:"صلة الرحم وأداء ما يلزم من حق بحسب الحال", ayah:"﴿وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ﴾"},
  {id:"poor", label:"المساكين", x:400, y:360, color:"var(--rose)", detail:"الكفاية والإطعام", ayah:"﴿وَالْمِسْكِينَ﴾"},
  {id:"traveler", label:"ابن السبيل", x:600, y:360, color:"var(--plum)", detail:"الإيواء والنفقة في السفر", ayah:"﴿وَابْنَ السَّبِيلِ﴾"},
  {id:"moderation", label:"الوسطية", x:400, y:500, color:"var(--sea)", detail:"تجنب الإمساك عن الإنفاق والإسراف فيه", ayah:"﴿وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً ... وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ﴾"},
  {id:"rizq", label:"الرزق بيد الله", x:600, y:500, color:"var(--plum2)", detail:"بسط وقدر بحكمة إلهية", ayah:"﴿يَبْسُطُ الرِّزْقَ لِمَن يَشَاءُ وَيَقْدِرُ﴾"}
];

const constellationEdges = [
  ["allah","parents"],
  ["parents","relatives"],
  ["parents","poor"],
  ["parents","traveler"],
  ["relatives","moderation"],
  ["poor","moderation"],
  ["traveler","moderation"],
  ["moderation","rizq"]
];

constellationInit("#constellation", constellationNodes, constellationEdges, "#constellationFb", () => {});

// ========== 11 INTENTION MIRROR (NEW) ==========
intentionMirrorInit("#intentionMirror", {
  pure:["لله","وجه الله","إخلاص","نية صالحة","ابتغاء الأجر","رضا الرب"],
  mixed:["الناس","السمعة","الرياء","المدح","الشكر","المصلحة"],
  showoff:["تفاخر","تكبر","استعلاء","مباهاة","رياء محض"]
});

// ========== 12 DUA BUILDER (NEW) ==========
const duaTarget = [
  {text:"رَبِّ", meaning:"يا رب"},
  {text:"ارْحَمْهُمَا", meaning:"ارحمهما"},
  {text:"كَمَا", meaning:"كما"},
  {text:"رَبَّيَانِي", meaning:"ربّاني"},
  {text:"صَغِيرًا", meaning:"صغيرًا"}
];

const duaWords = [
  {text:"رَبِّ", meaning:"يا رب"},
  {text:"ارْحَمْهُمَا", meaning:"ارحمهما"},
  {text:"كَمَا", meaning:"كما"},
  {text:"رَبَّيَانِي", meaning:"ربّاني"},
  {text:"صَغِيرًا", meaning:"صغيرًا"},
  {text:"اللَّهُمَّ", meaning:"يا الله"},
  {text:"وَ", meaning:"و"},
  {text:"اغْفِرْ", meaning:"اغفر"},
  {text:"لِي", meaning:"لي"},
  {text:"وَلِوَالِدَيَّ", meaning:"ولوالدي"}
];

duaBuilderInit("#duaBuilder", duaTarget, duaWords, () => {});

// ========== 13 SPENDING SPECTRUM (NEW) ==========
const spendingZones = [
  {title:"إقتار / بخل", desc:"الإمساك عن أداء الحقوق الواجبة", color:"var(--rose)", icon:'<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.4 0-8-3.6-8-8s3.6-8 8-8 8 3.6 8 8-3.6 8-8 8zm-1-13h2v6h-2zm0 8h2v2h-2z"/>', range:[0,30], verdict:"iqtar", verdictText:"إقتار: الإمساك عن أداء الحقوق الواجبة."},
  {title:"قوام / وسطية", desc:"أداء الحقوق، ثم الإنفاق المستحب بحسب الاستطاعة", color:"var(--sea)", icon:'<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm-2 15l-5-5 1.4-1.4L10 14.2l7.6-7.6L19 8l-9 9z"/>', range:[30,70], verdict:"qawam", verdictText:"قوام: أداء الحقوق من غير إمساك ولا إسراف."},
  {title:"إسراف / تبذير", desc:"تجاوز الحد في الإنفاق أو صرف المال في غير حقه", color:"var(--sun)", icon:'<path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm1 17h-2v-2h2zm0-4h-2V7h2z"/>', range:[70,100], verdict:"israf", verdictText:"إسراف أو تبذير: احذري تجاوز الحد وصرف المال في غير حقه."}
];

spendingSpectrumInit("#spendingSpectrum", spendingZones, (zone) => {
  // onVerdict callback
});

// ========== 14 RIZQ JOURNEY (NEW) ==========
const rizqStages = [
  {label:"السعي", desc:"السعي المشروع سبب من أسباب الرزق — ﴿فَامْشُوا فِي مَنَاكِبِهَا وَكُلُوا مِن رِّزْقِهِ﴾", ayah:"الملك ١٥", color:"var(--sea)"},
  {label:"التوكل", desc:"الثقة بالله بعد الأخذ بالأسباب — ﴿وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ﴾", ayah:"الطلاق ٣", color:"var(--sun)"},
  {label:"البسط", desc:"الله يبسط الرزق لمن يشاء ابتلاء بالشكر — ﴿إِنَّ رَبَّكَ يَبْسُطُ الرِّزْقَ لِمَن يَشَاءُ﴾", ayah:"الإسراء ٣٠", color:"var(--plum2)"},
  {label:"القدر", desc:"الله يقدر الرزق على من يشاء ابتلاء بالصبر — ﴿وَيَقْدِرُ﴾", ayah:"الإسراء ٣٠", color:"var(--rose)"},
  {label:"الحكمة", desc:"﴿وَلَوْ بَسَطَ اللَّهُ الرِّزْقَ لِعِبَادِهِ لَبَغَوْا فِي الْأَرْضِ﴾ — الشورى ٢٧", ayah:"الشورى ٢٧", color:"var(--sea)"}
];

rizqJourneyInit("#rizqJourney", rizqStages, () => {});

// ========== 15 CONSEQUENCE CHAIN (NEW) ==========
const consequenceLinks = [
  {cause:"التبذير", effect:"شُبّه المبذرون بإخوان الشياطين", evidence:"الإسراء: ٢٧", color:"var(--rose)"},
  {cause:"حال الشيطان", effect:"وصفه الله بأنه كفور لربه", evidence:"الإسراء: ٢٧", color:"var(--plum2)"},
  {cause:"الإمساك عن الإنفاق", effect:"قد يفضي إلى الملامة", evidence:"الإسراء: ٢٩", color:"var(--sun)"},
  {cause:"بسط اليد كل البسط", effect:"يعقبه الندم أو الانقطاع عن النفقة", evidence:"﴿فَتَقْعُدَ مَلُومًا مَحْسُورًا﴾ — الإسراء: ٢٩", color:"var(--rose)"},
  {cause:"تعذر العطاء", effect:"يُقال للمحتاج قول لين سهل", evidence:"﴿فَقُل لَّهُمْ قَوْلًا مَّيْسُورًا﴾ — الإسراء: ٢٨", color:"var(--sea)"}
];

consequenceChainInit("#consequenceChain", consequenceLinks, () => {});

// ========== 16 PARENT RIGHTS (Sort) ==========
sortInit("#parentPool", "#parentSort", "#parentFb", "#resetParent", [
  ["قولًا كريمًا — لا أف، لا تنهر", "speech"],
  ["اخفض لهما جناح الذل من الرحمة", "action"],
  ["رب ارحمهما كما ربياني صغيرًا", "dua"],
  ["الإنصات لهما وعدم مقاطعتهما", "speech"],
  ["تلبية طلباتهما ما لم تكن معصية", "action"],
  ["الدعاء لهما في حياتهما وبعد مماتهما", "dua"]
]);

// ========== 17 RELATIVES & POOR ==========
// VS2 and Flip2 handled by core.js

// ========== 18 SPENDING ETIQUETTE (Sort 3 Lanes) ==========
sortInit("#spendPool", "#spendRoads", "#spendFb", "#resetSpend", [
  ["الزكاة عند وجوبها", "required"],
  ["نفقة من تلزم نفقته عند تحقق الشروط", "required"],
  ["نفقة الوالدين عند تحقق شروط وجوبها", "required"],
  ["صدقة التطوع بعد أداء الواجب", "recommended"],
  ["هدية غير واجبة لقريب", "recommended"],
  ["إطعام مسكين صدقة تطوع", "recommended"],
  ["إنفاق المال في معصية", "forbidden"],
  ["منع الزكاة الواجبة", "forbidden"],
  ["التقتير في النفقة الواجبة", "forbidden"],
  ["التبذير وصرف المال في غير حقه", "forbidden"]
]);

// ========== 19 IDEAS ==========
// Handled by CSS

// ========== 20 BASIRA ==========
$$(".jrow").forEach(r => r.onclick = () => {
  if (r.classList.contains("on")) return;
  r.classList.add("on");
  sfx.ok();
});

// ========== 21 KHASHYA (Situations) ==========
sitInit("#fearHope", "#khashyaFb", [
  ["تنفقين بسخاء في غير طاعة، وتخافين أن تكوني من إخوان الشياطين", 0],
  ["تمنعين النفقة الواجبة عن والديكِ، وتخافين الملامة والحظر", 0],
  ["تسرفي في مالِكِ كلّه، وتخافين أن تذهبي بركة رزقكِ", 0],
  ["تتصدقين سرًا لوجه الله، وترجين أن يتقبل الله ويبارك في رزقكِ", 1],
  ["تصلين رحمكِ بالنفقة، وترجين أن يبسط الله لكِ في الرزق والعمر", 1],
  ["تلتزمين القوام في ميزانيتكِ، وترجين الثبات على الوسطية", 1]
], ["خوف", "رجاء"], "أحسنتِ! الخوف والرجاء جناحا المؤمن في باب الإنفاق.");

// ========== 22 DALALA ==========
// Flip2 handled by core.js

// ========== 23 DOORS (Key-Lock) ==========
keyLock("#doorKeys", "#doorLocks", "#doorFb", [
  ["الإحسان بالقول والفعل والدعاء لمن ربّياك", "الإسراء: ٢٣–٢٤", "بر الوالدين"],
  ["وصل القريب وأداء ما يلزم من حقه", "الإسراء: ٢٦", "صلة الرحم"],
  ["إعانة المحتاج الذي لا يجد كفايته", "الإسراء: ٢٦", "إطعام المسكين"],
  ["مساعدة المسافر المنقطع في سفره", "الإسراء: ٢٦", "إيواء ابن السبيل"],
  ["قول لين عند تعذر العطاء", "الإسراء: ٢٨", "القول الميسور"],
  ["إخراج ما وجب من زكاة أو نفقة عند تحقق الشروط", "من الحقوق التي راعتها الآيات", "الإنفاق الواجب"],
  ["صدقة تطوع أو هدية غير واجبة بعد أداء الحقوق", "من وجوه الإحسان المستحبة", "الإنفاق المستحب"]
], [], "أحسنتِ! فتحتِ أبواب البر السبعة.");

// ========== 24 RAHIM (Values Card) ==========
valuesCard({
  label: "بطاقة القيمة والمبادرة",
  def: "﴿وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ وَالْمِسْكِينَ وَابْنَ السَّبِيلِ﴾",
  items: [
    ["البر والإحسان", "زيارة أسبوعية لجد/جدة أو قريب كبير، أو التبرع عبر منصة إحسان للمساكين وابن السبيل", "var(--sea)", "﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾", ICO.heart],
    ["الصلة والعطاء", "المشاركة في حملة مدرسية لجمع التبرعات عبر منصة إحسان", "var(--sun)", "﴿وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ﴾", ICO.hands],
    ["الوسطية في الإنفاق", "وضع ميزانية شخصية توازن بين الواجب والمستحب، بلا إسراف ولا تقتير", "var(--plum2)", "﴿وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا﴾ [الفرقان: ٦٧]", ICO.bulb]
  ]
});

// ========== 25 KEYS (Key-Lock) ==========
keyLock("#keyKeys", "#keyLocks", "#keyFb", [
  ["تبدأ الآيات بحق العبادة، ثم تذكر حقوق الأسرة وذوي القربى والمحتاجين.", "ما السمة التي يكشفها سياق الآيات؟", "التقديم والتأخير"],
  ["يُنفق المسلم في حقوقه وحاجاته من غير إسراف أو تقتير.", "ما المنهج الذي يضبط هذا السلوك؟", "الوسطية"],
  ["يعمل المسلم ابتغاء رضا الله، لا طلبًا لثناء الناس.", "ما الذي يضبط مقصد العمل؟", "النية"]
], [], "أحسنتِ! المفاتيح الثلاثة للتدبر في يدك.");

// ========== 26 DHIKR ==========
// Flip2 handled by core.js

// ========== 27 IMAN (Gears + Flist) ==========
$$(".gear").forEach(g => g.onclick = () => {
  if (g.classList.contains("on")) return;
  g.classList.add("on");
  sfx.ok();
  if ($$(".gear.on").length === $$(".gear").length) {
    confetti(); sfx.win();
  }
});
keepFields(".flist textarea", "imanList");

// ========== 28 CONNECT (Key-Lock) ==========
keyLock("#connectKeys", "#connectLocks", "#connectFb", [
  ["﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾", "الآية ٢٣", "بر الوالدين"],
  ["﴿وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ﴾", "الآية ٢٦", "صلة الرحم"],
  ["﴿وَالْمِسْكِينَ﴾", "الآية ٢٦", "إطعام المسكين"],
  ["﴿وَابْنَ السَّبِيلِ﴾", "الآية ٢٦", "إيواء ابن السبيل"],
  ["﴿فَقُل لَّهُمْ قَوْلًا مَّيْسُورًا﴾", "الآية ٢٨", "القول الميسور"],
  ["﴿وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً ... وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ﴾", "الآية ٢٩", "الوسطية في الإنفاق"]
], [], "أحسنتِ! ربطتِ كل حق بآيته.");

// ========== 29 QALQALA (Hunt) ==========
huntInit("#qHunt", "#qCount", "#qBar", "#qFb", [
  ["ابْنَ", 26, "الباء ساكنة، وهي من حروف القلقلة", true],
  ["ابْتِغَاءَ", 28, "الباء ساكنة، وهي من حروف القلقلة", true],
  ["تَبْسُطْهَا", 29, "الطاء ساكنة في الفعل المجزوم", true],
  ["تَقْعُدَ", 29, "القاف ساكنة، وهي من حروف القلقلة", true],
  ["يَقْدِرُ", 30, "الدال ساكنة، وهي من حروف القلقلة", true],
  ["قَضَىٰ", 23, "القاف متحركة، فلا قلقلة فيها", false],
  ["تَعْبُدُوا", 23, "الباء متحركة بالضم، فلا قلقلة فيها", false],
  ["الرَّحْمَةِ", 24, "لا يوجد فيها حرف من قطب جد ساكن", false],
  ["الْمُبَذِّرِينَ", 27, "الباء متحركة، وليست ساكنة", false],
  ["مَغْلُولَةً", 29, "لا يوجد فيها حرف من قطب جد ساكن", false],
  ["كَفُورًا", 27, "لا يوجد فيها حرف من قطب جد ساكن", false]
], "أحسنتِ! أتقنتِ حروف القلقلة في آيات الدرس.");

// ========== 30 RESEARCH ==========
// Static content

// ========== 31 ATHAR ==========
// Static content

// ========== 32 QUIZ ==========
const isra23Quiz = [
  ["ما العبادة التي بدأ بها التوجيه في الآية ٢٣؟", ["إفراد الله بالعبادة", "عبادة الوالدين", "الإنفاق في كل حال", "ترك السعي للرزق"], 0, "افتتحت الآية بالنهي عن عبادة غير الله: ﴿أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ﴾."],
  ["أي عمل يعبّر عن بر الوالدين كما في الآيتين ٢٣–٢٤؟", ["الإحسان إليهما والدعاء لهما بالرحمة", "رفع الصوت عند الاختلاف", "تأخير حاجتهما بلا سبب", "ترك الدعاء لهما"], 0, "تأمر الآيتان بالقول الكريم والتواضع للوالدين والدعاء لهما."],
  ["ما المقصود بإيتاء ذي القربى حقه؟", ["صلة الأقارب وأداء ما يلزم من حقوقهم", "إعطاء المال للأغنياء فقط", "ترك زيارة الأقارب", "تقديم الهدايا على الحقوق الواجبة"], 0, "تذكر الآية ٢٦ حق ذي القربى والمسكين وابن السبيل."],
  ["إذا تعذّر العطاء، فبم توجّه الآية ٢٨ المسلم؟", ["أن يردّ بقول لين ميسور", "أن يزجر المحتاج", "أن يعده بما لا يستطيع", "أن يتجاهل حاجته"], 0, "تأمر الآية بقول ميسور عند تعذّر العطاء."],
  ["بم وصف القرآن المبذرين في الآية ٢٧؟", ["إخوان الشياطين", "أهل الصبر", "أهل التوكل", "أصحاب القناعة"], 0, "قال تعالى: ﴿إِنَّ الْمُبَذِّرِينَ كَانُوا إِخْوَانَ الشَّيَاطِينِ﴾."],
  ["ما التوجيه الذي ترشد إليه الآية ٢٩ في الإنفاق؟", ["الاعتدال بين الإمساك والإسراف", "إنفاق المال كله فورًا", "منع كل نفقة", "الإنفاق للتفاخر"], 0, "نهت الآية عن جعل اليد مغلولة وعن بسطها كل البسط."],
  ["ماذا تعلّمنا الآية ٣٠ عن الرزق؟", ["أن الله يبسطه ويقدّره بحكمة", "أن المال يزداد بلا سعي", "أن الرزق متساوٍ في كل حال", "أن الإنفاق يضمن الغنى"], 0, "تختم الآيات بأن الله خبير بصير بعباده، يبسط الرزق ويقدره."],
  ["ما الترتيب الأنسب للإنفاق وفق معاني الدرس؟", ["أداء الحقوق الواجبة ثم المستحب بحسب الاستطاعة", "البدء بالكماليات وتأجيل الحقوق", "الإنفاق بلا مراعاة للحاجة", "الامتناع عن كل صدقة"], 0, "أداء الحقوق أولًا يحفظ حق أصحابها، ثم يكون التطوع بحسب الاستطاعة."]
];
quizInit(shuffle(isra23Quiz).map(([question, options, answer, why]) => {
  const shuffledOptions = shuffle(options.map((text, index) => ({text, index})));
  return [question, shuffledOptions.map(option => option.text), shuffledOptions.findIndex(option => option.index === answer), why];
}), {
  full: "إتقان رائع لآيات الحقوق والإنفاق.",
  good: "أحسنتِ! راجعي ما فاتك.",
  low: "راجعي الآيات ومعانيها ثم أعيدي الاختبار."
});

// ========== 33 TAAMMUL ==========
// Handled by HTML onclick

// ========== 34 STARS ==========
const finalStars = $("#finalStars");
const finalStarButtons = $$("#finalStars .star-final");
finalStars.onclick = e => {
  const star = e.target.closest(".star-final");
  if (!star) return;
  const lit = star.classList.toggle("lit");
  star.setAttribute("aria-pressed", String(lit));
  const count = $$("#finalStars .star-final.lit").length;
  const total = finalStarButtons.length;
  $("#finalStarsStatus").textContent = count === total
    ? "أضاءت النجوم الأربع. واصلي هذه السلوكيات."
    : count === 0
      ? "لم تختاري أي التزام بعد."
      : `أضاءت ${ar(count)} من ${ar(total)} نجوم.`;
  lit ? sfx.ok() : sfx.tap();
};

// ========== 35 CLOSE ==========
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
  $("#kwl2").innerHTML = `<div class="kwl-col"><h4>ماذا تعلمتِ؟</h4><ul>${kwl[2].map(item => `<li>${item.txt}</li>`).join("")}</ul></div>`;
}
renderCloseKWL();
keepFields("#closeNotes textarea", "closeNotes");

const IMPACT_OPTIONS = [
  {name:"وفاء", verse:"﴿وَبِالْوَالِدَيْنِ إِحْسَانًا﴾", action:"أبرّ والديّ بقول كريم ورعاية صادقة."},
  {name:"صلة", verse:"﴿وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ﴾", action:"أطمئن على قريب وأصل رحمه هذا الأسبوع."},
  {name:"قوام", verse:"﴿وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ﴾", action:"أوازن بين حاجاتي والحقوق الواجبة والصدقة."},
  {name:"رحمة", verse:"﴿وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا﴾", action:"أدعو لوالديّ بالرحمة كما ربّياني صغيرًا."},
  {name:"حفظ النعمة", verse:"﴿وَلَا تُبَذِّرْ تَبْذِيرًا﴾", action:"أحفظ النعم وأتجنب الإسراف والتبذير."}
];
let impactIndex = store.get("impactIndex", -1);
if (!Number.isInteger(impactIndex) || impactIndex < -1 || impactIndex >= IMPACT_OPTIONS.length) impactIndex = -1;
const impactRoot = $("#impactValues");
const impactNameInput = $("#impactName");
const impactActionInput = $("#impactAction");
impactRoot.innerHTML = IMPACT_OPTIONS.map((item, index) =>
  `<button type="button" data-i="${index}" aria-pressed="${index === impactIndex}">${item.name}</button>`
).join("");
impactNameInput.value = store.get("impactName", "");
impactActionInput.value = store.get("impactAction", "");
function renderImpact() {
  const item = IMPACT_OPTIONS[impactIndex];
  $$("#impactValues button").forEach(button => button.setAttribute("aria-pressed", String(+button.dataset.i === impactIndex)));
  $("#impactVerse").textContent = item ? item.verse : "";
  $("#impactStudentName").textContent = impactNameInput.value.trim() || "اسمك هنا";
  $("#impactValueName").textContent = item ? item.name : "اختاري قيمة";
  $("#impactValueText").textContent = item ? impactActionInput.value.trim() || item.action : "ستظهر مبادرتك هنا.";
  $("#impactStatus").textContent = !item
    ? "اختاري قيمة من الدرس لتظهر آيتها ومبادرتك في البطاقة."
    : impactNameInput.value.trim() && impactActionInput.value.trim()
      ? "اكتملت بطاقة أثر الدرس."
      : "أضيفي اسمك وخطوة عملية، أو عدّلي المبادرة المقترحة.";
  store.set("impactIndex", impactIndex);
  store.set("impactName", impactNameInput.value);
  store.set("impactAction", impactActionInput.value);
}
impactRoot.onclick = e => {
  const button = e.target.closest("button[data-i]");
  if (!button) return;
  impactIndex = +button.dataset.i;
  renderImpact();
  sfx.ok();
};
impactNameInput.oninput = renderImpact;
impactActionInput.oninput = renderImpact;
renderImpact();

ST.forEach((section, index) => {
  const number = section.querySelector(".kick>i");
  if (number) number.textContent = ar(index + 1);
});

// Migrate saved progress through the prior lesson order to this final order.
const legacyToV2 = [0,3,4,1,2,5,8,13,6,16,17,24,25,21,23,26,18,19,20,22,27,28,29,30,32,33,34,35,36,37,38,39,40,41,42,43,44];
const v2ToV3 = [0,3,4,1,2,5,6,7,10,11,12,13,8,9,14,15,17,16,18,22,23,24,26,29,21,20,27,30,25,31,32,33,34,35,36,40,28,41,37,42,43,38,45,46,44];
let orderVersion = store.get("orderVersion", 0);
let savedSeen = store.get("seen", []);
let savedCur = store.get("cur", 0);
let savedHash = /^#s(\d+)$/.exec(location.hash);
const migrateIndices = mapping => {
  const mapIndex = index => {
    const oldIndex = Number(index);
    return Number.isInteger(oldIndex) && oldIndex >= 0 && oldIndex < mapping.length
      ? mapping[oldIndex]
      : null;
  };
  savedSeen = Array.isArray(savedSeen) ? savedSeen.map(mapIndex).filter(index => index !== null) : [];
  const mappedCur = mapIndex(savedCur);
  savedCur = mappedCur === null ? 0 : mappedCur;
  if (savedHash) {
    const mappedHash = mapIndex(savedHash[1]);
    savedHash = mappedHash === null ? null : ["#s" + mappedHash, String(mappedHash)];
  }
};
if (orderVersion < 2) {
  migrateIndices(legacyToV2);
  orderVersion = 2;
}
if (orderVersion < 3) {
  migrateIndices(v2ToV3);
  orderVersion = 3;
}
if (orderVersion !== store.get("orderVersion", 0)) {
  seen.clear();
  savedSeen.forEach(index => seen.add(index));
  store.set("seen", savedSeen);
  store.set("cur", savedCur);
  if (savedHash && history.replaceState) history.replaceState(null, "", savedHash[0]);
  store.set("orderVersion", orderVersion);
}

// ========== SHARED STATE ==========
// vows already saved in pledge section
// kwl saved in goals section
boot();