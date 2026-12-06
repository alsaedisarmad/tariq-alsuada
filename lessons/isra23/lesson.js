// ============================================================
// isra23 — الدرس الثاني والعشرون: بيان الحقوق والواجبات
// سورة الإسراء ٢٣–٣٠
// ============================================================

(function () {
  'use strict';

  // ----------------------------------------------------------
  // بيانات الدرس
  // ----------------------------------------------------------
  const LESSON = {
    id: 'isra23',
    title: 'الدرس الثاني والعشرون: بيان الحقوق والواجبات',
    sura: 17,
    ayat: [23, 24, 25, 26, 27, 28, 29, 30],
    color: 'plum2',
    audio: 'recite.m4a',
    verses: [
      {
        n: 23,
        ar: 'وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا ۚ إِمَّا يَبْلُغَنَّ عِندَكَ الْكِبَرَ أَحَدُهُمَا أَوْ كِلَاهُمَا فَلَا تَقُل لَّهُمَا أُفٍّ وَلَا تَنْهَرْهُمَا وَقُل لَّهُمَا قَوْلًا كَرِيمًا',
        theme: 'حق الوالدين — الإحسان بالقول',
        words: ['قضى: أوجب وحتم', 'إحسانًا: الإكرام والبر', 'أف: كلمة تأفف وتضجر', 'تنهرهما: تزجرهما وتغلظ عليهما', 'قولًا كريمًا: كلامًا طيبًا لينًا']
      },
      {
        n: 24,
        ar: 'وَاخْفِضْ لَهُمَا جَنَاحَ الذُّلِّ مِنَ الرَّحْمَةِ وَقُل رَّبِّ ارْحَمْهُمَا كَمَا رَبَّيَانِي صَغِيرًا',
        theme: 'حق الوالدين — الإحسان بالفعل والدعاء',
        words: ['اخفض: ألن وأذل', 'جناح الذل: جانب التواضع والخضوع', 'من الرحمة: برحمةٍ وشفقة', 'رب ارحمهما: دعاء لهما بالرحمة', 'كما ربياني صغيرًا: كما ربياني في صغري']
      },
      {
        n: 25,
        ar: 'رَّبُّكُمْ أَعْلَمُ بِمَا فِي نُفُوسِكُمْ ۚ إِن تَكُونُوا صَالِحِينَ فَإِنَّهُ كَانَ لِلْأَوَّابِينَ غَفُورًا',
        theme: 'علم الله بنيات العباد',
        words: ['أعلم بما في نفوسكم: مطلع على سرائركم', 'صالحين: مصلحين في أعمالكم', 'للأوبين: للرجاعين إلى الله', 'غفورًا: كثير المغفرة']
      },
      {
        n: 26,
        ar: 'وَآتِ ذَا الْقُرْبَىٰ حَقَّهُ وَالْمِسْكِينَ وَابْنَ السَّبِيلِ وَلَا تُبَذِّرْ تَبْذِيرًا',
        theme: 'حقوق ذوي القربى والمساكين وابن السبيل — النهي عن التبذير',
        words: ['آتِ: أعطِ وأوصل', 'ذا القربى: القريب ذو الرحم', 'حقه: حق الصلة والنفقة', 'المسكين: من لا يجد كفايته', 'ابن السبيل: المسافر المنقطع', 'تبذيرًا: إسرافًا في الإنفاق']
      },
      {
        n: 27,
        ar: 'إِنَّ الْمُبَذِّرِينَ كَانُوا إِخْوَانَ الشَّيَاطِينِ وَكَانَ الشَّيْطَانُ لِرَبِّهِ كَفُورًا',
        theme: 'عاقبة المبذرين',
        words: ['المبذرين: المسرفين في الإنفاق', 'إخوان الشياطين: أشباههم في الفعل', 'كفورًا: جاحدًا لنعمة ربه']
      },
      {
        n: 28,
        ar: 'وَإِمَّا تُعْرِضَنَّ عَنْهُمُ ابْتِغَاءَ رَحْمَةٍ مِّن رَّبِّكَ تَرْجُوهَا فَقُل لَّهُمْ قَوْلًا مَّيْسُورًا',
        theme: 'القول الميسور عند العجز عن العطاء',
        words: ['تعرضن عنهم: تمتنع عن إعطائهم', 'ابتغاء رحمة: طلبًا لرزق من الله', 'ترجوها: تنتظرها وتأملها', 'قولًا ميسورًا: كلامًا طيبًا سهلًا']
      },
      {
        n: 29,
        ar: 'وَلَا تَجْعَلْ يَدَكَ مَغْلُولَةً إِلَى عُنُقِكَ وَلَا تَبْسُطْهَا كُلَّ الْبَسْطِ فَتَقْعُدَ مَلُومًا مَحْظُورًا',
        theme: 'النهي عن الإقتار والإسراف — الوسطية',
        words: ['مغلولة إلى عنقك: ممسوكة لا تنفق (البخل)', 'تبسطها كل البسط: تنفق كل شيء (الإسراف)', 'ملومًا: مذمومًا عند الله والناس', 'محظورًا: ممنوعًا من الخير والرزق']
      },
      {
        n: 30,
        ar: 'إِنَّ رَبَّكَ يَبْسُطُ الرِّزْقَ لِمَن يَشَاءُ وَيَقْدِرُ ۚ إِنَّهُ كَانَ بِعِبَادِهِ خَبِيرًا بَصِيرًا',
        theme: 'الرزق بيد الله — البسط والقدر',
        words: ['يبسط الرزق: يوسعه ويكثره', 'يقدر: يضيقه ويقلله', 'خبيرًا: عالمًا ببواطن الأمور', 'بصيرًا: مطلعًا على ظواهرها']
      }
    ],
    vocab: [
      { word: 'قضى', meaning: 'أوجب وحتم وحكم حكمًا لا مرد له', ayah: 23 },
      { word: 'إحسانًا', meaning: 'الإكرام والبر والمعاملة الحسنة بالقول والفعل', ayah: 23 },
      { word: 'ذا القربى', meaning: 'القريب ذو الرحم، وصلة الرحم واجبة', ayah: 26 },
      { word: 'المساكين', meaning: 'جمع مسكين: من لا يجد ما يكفيه من طعام وكساء ومسكن', ayah: 26 },
      { word: 'ابن السبيل', meaning: 'المسافر الذي انقطعت به النفقة في سفر طاعة أو مباح', ayah: 26 },
      { word: 'مبذرين', meaning: 'المسرفين في الإنفاق، الواضعين المال في غير موضعه', ayah: 27 },
      { word: 'مقترين', meaning: 'البخلاء الممسكين عن الإنفاق الواجب والمستحب', ayah: 29 },
      { word: 'حسورًا', meaning: 'ندمًا وحسرة على ما فاته من خير', ayah: 27 },
      { word: 'ملومًا', meaning: 'مذمومًا مستحقًا للوم عند الله والناس', ayah: 29 },
      { word: 'محظورًا', meaning: 'ممنوعًا من الخير والرزق، مقطوعًا عنه البر', ayah: 29 }
    ],
    qalqala: [
      { word: 'أَفٍّ', letters: ['ف'] },
      { word: 'تَنْهَرْهُمَا', letters: ['ه', 'ر'] },
      { word: 'كَرِيمًا', letters: ['ر', 'م'] },
      { word: 'الذُّلِّ', letters: ['ذ', 'ل'] },
      { word: 'الرَّحْمَةِ', letters: ['ح', 'م'] },
      { word: 'ارْحَمْهُمَا', letters: ['ر', 'ح', 'م'] },
      { word: 'رَبَّيَانِي', letters: ['ر', 'ب', 'ي', 'ن'] },
      { word: 'صَغِيرًا', letters: ['ر', 'ق'] },
      { word: 'نُفُوسِكُمْ', letters: ['ف', 'س', 'ك', 'م'] },
      { word: 'صَالِحِينَ', letters: ['ص', 'ل', 'ح', 'ن'] },
      { word: 'لِلْأَوَّابِينَ', letters: ['ل', 'أ', 'و', 'ب', 'ن'] },
      { word: 'غَفُورًا', letters: ['غ', 'ف', 'ر'] },
      { word: 'حَقَّهُ', letters: ['ح', 'ق', 'ه'] },
      { word: 'الْمِسْكِينَ', letters: ['م', 'س', 'ك', 'ن'] },
      { word: 'ابْنَ', letters: ['ب', 'ن'] },
      { word: 'السَّبِيلِ', letters: ['س', 'ب', 'ل'] },
      { word: 'تُبَذِّرْ', letters: ['ب', 'ذ', 'ر'] },
      { word: 'تَبْذِيرًا', letters: ['ب', 'ذ', 'ر'] },
      { word: 'الْمُبَذِّرِينَ', letters: ['م', 'ب', 'ذ', 'ر', 'ن'] },
      { word: 'إِخْوَانَ', letters: ['خ', 'و', 'ن'] },
      { word: 'الشَّيَاطِينِ', letters: ['ش', 'ي', 'ط', 'ن'] },
      { word: 'كَفُورًا', letters: ['ك', 'ف', 'ر'] },
      { word: 'تُعْرِضَنَّ', letters: ['ع', 'ر', 'ض', 'ن'] },
      { word: 'ابْتِغَاءَ', letters: ['ب', 'ت', 'غ', 'ء'] },
      { word: 'رَحْمَةٍ', letters: ['ر', 'ح', 'م'] },
      { word: 'تَرْجُوهَا', letters: ['ر', 'ج', 'و', 'ه'] },
      { word: 'مَّيْسُورًا', letters: ['م', 'ي', 'س', 'ر'] },
      { word: 'مَغْلُولَةً', letters: ['م', 'غ', 'ل', 'ل'] },
      { word: 'عُنُقِكَ', letters: ['ع', 'ن', 'ق', 'ك'] },
      { word: 'تَبْسُطْهَا', letters: ['ب', 'س', 'ط', 'ه'] },
      { word: 'الْبَسْطِ', letters: ['ب', 'س', 'ط'] },
      { word: 'تَقْعُدَ', letters: ['ق', 'ع', 'د'] },
      { word: 'مَلُومًا', letters: ['م', 'ل', 'و', 'م'] },
      { word: 'مَحْظُورًا', letters: ['م', 'ح', 'ظ', 'ر'] },
      { word: 'يَبْسُطُ', letters: ['ب', 'س', 'ط'] },
      { word: 'الرِّزْقَ', letters: ['ر', 'ز', 'ق'] },
      { word: 'يَقْدِرُ', letters: ['ق', 'د', 'ر'] },
      { word: 'خَبِيرًا', letters: ['خ', 'ب', 'ي', 'ر'] },
      { word: 'بَصِيرًا', letters: ['ب', 'ص', 'ي', 'ر'] }
    ],
    quiz: [
      {
        q: 'ما أول حق ذُكر في الآيات؟',
        options: ['حق الوالدين', 'حق الله تعالى', 'حق ذوي القربى', 'حق المساكين'],
        answer: 1,
        explanation: '﴿وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ﴾ — حق الله مقدم على جميع الحقوق.'
      },
      {
        q: 'ما معنى «قضى ربك» في الآية ٢٣؟',
        options: ['خلق ربك', 'أوجب ربك وحتم', 'علم ربك', 'رأى ربك'],
        answer: 1,
        explanation: 'قضى هنا بمعنى أوجب وحتم حكمًا لا مرد له، وهو قضاء كوني شرعي.'
      },
      {
        q: 'كم مرة تكرر «أمك» في حديث بر الوالدين؟',
        options: ['مرتين', 'ثلاث مرات', 'أربع مرات', 'مرة واحدة'],
        answer: 1,
        explanation: 'قال ﷺ: «أمك، أمك، أمك، ثم أبوك» — تكررت ثلاث مرات لشدة حقها.'
      },
      {
        q: 'ما درجات الإحسان إلى الوالدين مرتبة من الأقوى للأضعف؟',
        options: [
          'الدعاء → الفعل → القول → عدم الإساءة',
          'عدم الإساءة → القول الكريم → الفعل → الدعاء',
          'الفعل → الدعاء → القول → عدم الإساءة',
          'القول → الفعل → الدعاء → عدم الإساءة'
        ],
        answer: 1,
        explanation: 'الدرجة الأولى: عدم الإساءة (لا أف، لا تنهر). الثانية: القول الكريم. الثالثة: الفعل (اخفض لهما جناح الذل). الرابعة: الدعاء (رب ارحمهما).'
      },
      {
        q: 'من هو «ابن السبيل» المذكور في الآية ٢٦؟',
        options: ['الفقير المقيم', 'المسافر المنقطع به في سفره', 'اليتيم', 'العاجز عن العمل'],
        answer: 1,
        explanation: 'ابن السبيل: المسافر الذي انقطعت به النفقة في سفر طاعة أو سفر مباح، فأصبح محتاجًا في غير بلده.'
      },
      {
        q: 'ما عاقبة المبذرين وفق الآية ٢٧؟',
        options: ['الغنى والسعة', 'إخوان الشياطين', 'المحبة والاحترام', 'البركة في الرزق'],
        answer: 1,
        explanation: '﴿إِنَّ الْمُبَذِّرِينَ كَانُوا إِخْوَانَ الشَّيَاطِينِ﴾ — المبذرون أشبه بالشياطين في إفساد المال.'
      },
      {
        q: 'ما «القول الميسور» المذكور في الآية ٢٨؟',
        options: ['الكلام البذيء', 'الكلام الطيب اللين عند العجز عن العطاء', 'الكلام الكثير', 'الكلام الغامض'],
        answer: 1,
        explanation: 'القول الميسور: الكلام الطيب السهل الذي يعتذر به المعطي عن عدم قدرته على العطاء حاليًا مع الوعد بالخير.'
      },
      {
        q: 'ما معنى «مغلولة إلى عنقك» في الآية ٢٩؟',
        options: ['مبسوطة في الإنفاق', 'ممسوكة لا تنفق (البخل)', 'مربوطة بخيط', 'موضوعة على الصدر'],
        answer: 1,
        explanation: 'مغلولة إلى عنقك: يد ممسوكة لا تنفق، وهو كناية عن البخل ومنع الواجب.'
      },
      {
        q: 'ما الوسط بين التبذير والإقتار وفق الآية ٢٩ وسورة الفرقان ٦٧؟',
        options: ['الإمساك التام', 'الإنفاق بكل المال', 'القوام (الوسطية)', 'الإنفاق على النفس فقط'],
        answer: 2,
        explanation: '﴿وَالَّذِينَ إِذَا أَنفَقُوا لَمْ يُسْرِفُوا وَلَمْ يَقْتُرُوا وَكَانَ بَيْنَ ذَٰلِكَ قَوَامًا﴾ — القوام: الوسط بين الإسراف والتقتير.'
      },
      {
        q: 'ما وعد الله في الآية ٣٠ للرازقين؟',
        options: ['الرزق مقطوع', 'الله يبسط الرزق لمن يشاء ويقدر', 'الرزق بالحرص فقط', 'الرزق بالتبذير'],
        answer: 1,
        explanation: '﴿إِنَّ رَبَّكَ يَبْسُطُ الرِّزْقَ لِمَن يَشَاءُ وَيَقْدِرُ﴾ — الرزق بيد الله، يبسطه بحكمته ويقدره بحكمته.'
      }
    ]
  };

  // ----------------------------------------------------------
  // حالة الدرس
  // ----------------------------------------------------------
  const state = {
    currentSection: 0,
    vows: [false, false, false, false],
    filmIndex: 0,
    tfIndex: 0,
    vocabAnswers: {},
    parentOrder: [1, 2, 3, 4],
    matchPairs: {},
    spendItems: { left: [], middle: [], right: [] },
    qalqalaFound: [],
    quizAnswers: {},
    kwl: { 0: [], 1: [], 2: [] },
    plan: {},
    tracker: {}
  };

  // ----------------------------------------------------------
  // أدوات مساعدة
  // ----------------------------------------------------------
  const $ = (sel, ctx = document) => ctx.querySelector(sel);
  const $$ = (sel, ctx = document) => Array.from(ctx.querySelectorAll(sel));
  const save = (key, val) => localStorage.setItem(`isra23_${key}`, JSON.stringify(val));
  const load = (key, def = null) => {
    try { return JSON.parse(localStorage.getItem(`isra23_${key}`)) ?? def; }
    catch { return def; }
  };

  // ----------------------------------------------------------
  // تهيئة الأقسام
  // ----------------------------------------------------------
  function initSections() {
    const sections = $$('.st');
    sections.forEach((sec, i) => {
      sec.dataset.index = i;
      if (i > 0) sec.classList.add('hidden');
    });
    window.goTo = (idx) => {
      sections[state.currentSection].classList.add('hidden');
      state.currentSection = idx;
      sections[idx].classList.remove('hidden');
      window.scrollTo(0, 0);
      onSectionEnter(idx);
    };
  }

  function onSectionEnter(idx) {
    switch (idx) {
      case 1: initVows(); break;
      case 3: initFilm(); break;
      case 5: initVerses(); break;
      case 6: initGoals(); break;
      case 7: initVocab(); break;
      case 8: initParentSort(); break;
      case 9: initMatch(); break;
      case 10: initSpendScale(); break;
      case 15: initDoors(); break;
      case 22: initQalqala(); break;
      case 25: initQuiz(); break;
      case 26: initStars(); break;
    }
  }

  // ----------------------------------------------------------
  // 1 — ميثاق الصف
  // ----------------------------------------------------------
  function initVows() {
    const vows = load('vows', [false, false, false, false]);
    state.vows = vows;
    $$('#vows .vow').forEach((btn, i) => {
      btn.classList.toggle('on', vows[i]);
      btn.onclick = () => {
        vows[i] = !vows[i];
        btn.classList.toggle('on', vows[i]);
        save('vows', vows);
        checkVows();
      };
    });
    checkVows();
  }

  function checkVows() {
    const all = state.vows.every(v => v);
    const msg = $('#pledgeMsg');
    if (all) {
      msg.innerHTML = '<span class="ok">✨ أضيئت النجمات الأربع — فجر الحصة قد طلع! ✨</span>';
      msg.classList.add('show');
    } else {
      msg.classList.remove('show');
    }
  }

  // ----------------------------------------------------------
  // 3 — مراجعة الدرس السابق (شريط الذكريات)
  // ----------------------------------------------------------
  const filmData = [
    { q: 'ما صفات إبراهيم -عليه السلام- التي ذكرت في سورة النحل؟', a: 'أمة قانتًا لله حنيفًا، شاكرًا لأنعمه، اصطفاه الله وهداه صراطًا مستقيمًا.' },
    { q: 'ما معنى «ملة إبراهيم حنيفا»؟', a: 'الدين المستقيم المائل عن الشرك إلى التوحيد، وهو دين الإسلام.' },
    { q: 'بماذا أمر الله نبيه في الدعوة؟', a: 'ادْعُ إِلَىٰ سَبِيلِ رَبِّكَ بِالْحِكْمَةِ وَالْمَوْعِظَةِ الْحَسَنَةِ وَجَادِلْهُم بِالَّتِي هِيَ أَحْسَنُ.' },
    { q: 'ما جزاء من صبر؟', a: 'إِنَّ اللَّهَ مَعَ الصَّابِرِينَ — معية نصر وتأييد وتوفيق.' },
    { q: 'ما علاقة النحل ١٢٨ بالدرس الحالي؟', a: 'الصبر والمعية الإلهية أساس في بر الوالدين وصلة الرحم والإنفاق.' },
    { q: 'ما أهم ما تعلمته من الدرس الماضي؟', a: 'إبراهيم -عليه السلام- قدوة في التوحيد والدعوة والصبر، ونحن نقتدي به في بر الوالدين.' }
  ];

  function initFilm() {
    const pick = $('#filmPick');
    const frames = $('#frames');
    pick.innerHTML = filmData.map((_, i) => `<button class="pick-btn${i === 0 ? ' active' : ''}" data-i="${i}">${i + 1}</button>`).join('');
    frames.innerHTML = filmData.map((f, i) => `
      <div class="frame${i === 0 ? ' show' : ''}" data-i="${i}">
        <div class="front"><span class="fn">${i + 1}</span><p>${f.q}</p></div>
        <div class="back"><p>${f.a}</p></div>
      </div>
    `).join('');

    $$('#filmPick .pick-btn').forEach(btn => {
      btn.onclick = () => {
        const i = +btn.dataset.i;
        $$('#filmPick .pick-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        $$('#frames .frame').forEach(f => f.classList.remove('show'));
        $(`#frames .frame[data-i="${i}"]`).classList.add('show');
      };
    });

    $$('#frames .frame').forEach(fr => {
      fr.onclick = () => fr.classList.toggle('flipped');
    });
  }

  // ----------------------------------------------------------
  // 5 — الآيات والتلاوة
  // ----------------------------------------------------------
  function initVerses() {
    const ayat = $('#ayat');
    ayat.innerHTML = LESSON.verses.map((v, i) => `
      <div class="ayah" data-idx="${i}" data-lens="p r s v q">
        <span class="anum">${v.n}</span>
        <p class="atxt">${v.ar}</p>
      </div>
    `).join('');

    $$('.ayah').forEach(ay => {
      ay.onclick = () => showTafsir(+ay.dataset.idx);
    });

    // العدسات
    $$('.lens').forEach(btn => {
      btn.onclick = () => {
        const lens = btn.dataset.lens;
        btn.classList.toggle('active');
        const active = $$('.lens.active').map(b => b.dataset.lens);
        $$('.ayah').forEach(ay => {
          const lenses = ay.dataset.lens.split(' ');
          ay.style.opacity = active.length === 0 || active.some(l => lenses.includes(l)) ? '1' : '0.3';
        });
      };
    });

    // مشغل الصوت
    const audio = $('#aud');
    const pp = $('.pp');
    const seek = $('.seek i');
    const timeEl = $('.player .t');
    const spd = $('.spd');
    let speeds = [0.75, 1, 1.25, 1.5, 2];
    let spdIdx = 1;

    pp.onclick = () => {
      if (audio.paused) audio.play(); else audio.pause();
    };
    audio.onplay = () => pp.innerHTML = '<svg><use href="#i-pause"/></svg>';
    audio.onpause = () => pp.innerHTML = '<svg><use href="#i-play"/></svg>';
    audio.ontimeupdate = () => {
      seek.style.width = (audio.currentTime / audio.duration * 100) + '%';
      timeEl.textContent = fmtTime(audio.currentTime);
    };
    audio.onloadedmetadata = () => {
      $('.player .meta small').textContent += ` | ${fmtTime(audio.duration)}`;
    };
    $('.seek').onclick = e => {
      const rect = e.currentTarget.getBoundingClientRect();
      audio.currentTime = (e.clientX - rect.left) / rect.width * audio.duration;
    };
    spd.onclick = () => {
      spdIdx = (spdIdx + 1) % speeds.length;
      audio.playbackRate = speeds[spdIdx];
      spd.textContent = speeds[spdIdx] + '×';
    };

    showTafsir(0);
  }

  function fmtTime(t) {
    const m = Math.floor(t / 60);
    const s = Math.floor(t % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  }

  function showTafsir(idx) {
    state.tfIndex = idx;
    const v = LESSON.verses[idx];
    $('#tfRef').textContent = v.n;
    $('#tfTheme').textContent = v.theme;
    $('#tfTxt').textContent = getTafsirText(v.n);
    $('#tfWords').innerHTML = v.words.map(w => `<span class="wchip">${w}</span>`).join('');
    $$('.ayah').forEach(a => a.classList.toggle('active', +a.dataset.idx === idx));
  }

  function getTafsirText(ayah) {
    const tafsir = {
      23: 'أوجب الله تعالى عبادته وحده لا شريك له، وأوجب الإحسان إلى الوالدين. فإذا بلغ أحد الكبر أو كلاهما، فلا تقل لهما كلمة تأفف، ولا تنهرهما، وقل لهما قولًا كريمًا طيبًا.',
      24: 'واخفض لهما جناح الذل والخضوع من الرحمة، وادعُ الله لهما: رب ارحمهما كما ربياني صغيرًا. هذا هو الإحسان بالفعل والدعاء.',
      25: 'ربكم أعلم بما في نفوسكم من نوايا. إن تكونوا صالحين مصلحين، فهو غفور للرجاعين إليه التائبين.',
      26: 'وأعطِ ذا القربى حقه من الصلة والنفقة، وأعطِ المسكين وابن السبيل حقهما. ولا تُبذّر تبذيرًا — أي لا تسرف في الإنفاق.',
      27: 'إن المبذرين المسرفين كانوا إخوان الشياطين في الإفساد، وكان الشيطان لربه كفورًا جاحدًا.',
      28: 'وإن تُعرض عن العطاء طلبًا لرزق من الله ترجوه، فقل لهم قولًا ميسورًا طيبًا لينًا.',
      29: 'ولا تجعل يدك مغلولة إلى عنقك (بخلًا)، ولا تبسطها كل البسط (إسرافًا)، فتقعد ملومًا محظورًا.',
      30: 'إن ربك يبسط الرزق لمن يشاء ويقدر على من يشاء، إنه كان بعباده خبيرًا بصيرًا.'
    };
    return tafsir[ayah] || '';
  }

  $('#tfPrev').onclick = () => showTafsir(Math.max(0, state.tfIndex - 1));
  $('#tfNext').onclick = () => showTafsir(Math.min(LESSON.verses.length - 1, state.tfIndex + 1));

  // ----------------------------------------------------------
  // 6 — الأهداف وجدول التعلم
  // ----------------------------------------------------------
  function initGoals() {
    $$('.goal').forEach(btn => {
      btn.onclick = () => goTo(+btn.dataset.go);
    });

    // جدول التعلم
    const kwl = load('kwl', { 0: [], 1: [], 2: [] });
    state.kwl = kwl;
    renderKWL();

    $('#kwlAdd').onclick = () => {
      const txt = $('#kwlIn').value.trim();
      const col = +$('#kwlCol').value;
      if (!txt) return;
      kwl[col].push({ txt, time: Date.now() });
      save('kwl', kwl);
      $('#kwlIn').value = '';
      renderKWL();
    };
  }

  function renderKWL() {
    const labels = ['ماذا أعرف؟', 'ماذا أريد أن أعرف؟', 'ماذا تعلمت؟'];
    $('#kwl').innerHTML = labels.map((l, i) => `
      <div class="kwl-col">
        <h4>${l}</h4>
        <ul>${state.kwl[i].map((item, idx) => `<li>${item.txt} <button class="del" data-col="${i}" data-idx="${idx}">×</button></li>`).join('')}</ul>
      </div>
    `).join('');
    $$('#kwl .del').forEach(btn => {
      btn.onclick = () => {
        const col = +btn.dataset.col, idx = +btn.dataset.idx;
        state.kwl[col].splice(idx, 1);
        save('kwl', state.kwl);
        renderKWL();
      };
    });
  }

  // ----------------------------------------------------------
  // 7 — معاني الكلمات
  // ----------------------------------------------------------
  function initVocab() {
    const vgrid = $('#vgrid');
    vgrid.innerHTML = LESSON.vocab.map((v, i) => `
      <div class="vcard" data-i="${i}">
        <div class="vword">${v.word}</div>
        <div class="vopts">
          ${shuffle([
            { t: v.meaning, c: true },
            { t: getRandomWrongMeaning(v.word), c: false },
            { t: getRandomWrongMeaning(v.word), c: false },
            { t: getRandomWrongMeaning(v.word), c: false }
          ]).map((o, j) => `<button class="vopt${o.c ? ' correct' : ''}" data-c="${o.c}">${o.t}</button>`).join('')}
        </div>
        <div class="vfb"></div>
      </div>
    `).join('');

    $$('.vopt').forEach(btn => {
      btn.onclick = () => {
        const card = btn.closest('.vcard');
        const i = +card.dataset.i;
        if (state.vocabAnswers[i] !== undefined) return;
        const correct = btn.dataset.c === 'true';
        state.vocabAnswers[i] = correct;
        $$('.vopt', card).forEach(b => {
          b.classList.add(b.dataset.c === 'true' ? 'show-correct' : 'show-wrong');
          b.disabled = true;
        });
        $('.vfb', card).innerHTML = correct
          ? '<span class="ok">✅ إجابة صحيحة</span>'
          : '<span class="err">❌ راجع المعنى في السياق القرآني</span>';
        checkVocabDone();
      };
    });
  }

  function getRandomWrongMeaning(exclude) {
    const pool = [
      'الزيادة والنمو', 'النقص والضعف', 'السرعة والعجلة', 'البطء والتأني',
      'الفرح والسرور', 'الحزن والغم', 'القوة والشدة', 'اللين والرحمة',
      'العلم والمعرفة', 'الجهل والغفلة', 'العمل والجد', 'الكسل والتراخي'
    ];
    return pool[Math.floor(Math.random() * pool.length)];
  }

  function checkVocabDone() {
    if (Object.keys(state.vocabAnswers).length === LESSON.vocab.length) {
      const correct = Object.values(state.vocabAnswers).filter(v => v).length;
      $('#vFb').innerHTML = `<span class="ok">🎉 أنهيتِ النشاط! الصحيحة: ${correct} من ${LESSON.vocab.length}</span>`;
      $('#vFb').classList.add('show');
    }
  }

  // ----------------------------------------------------------
  // 8 — حق الوالدين (ترتيب مراحل الإحسان)
  // ----------------------------------------------------------
  function initParentSort() {
    const container = $('#parentSort');
    const items = $$('.sort-item', container);
    let dragged = null;

    items.forEach(item => {
      item.draggable = true;
      item.ondragstart = e => {
        dragged = item;
        item.classList.add('dragging');
        e.dataTransfer.effectAllowed = 'move';
      };
      item.ondragend = () => {
        item.classList.remove('dragging');
        dragged = null;
        updateOrder();
      };
      item.ondragover = e => e.preventDefault();
      item.ondrop = e => {
        e.preventDefault();
        if (dragged && dragged !== item) {
          const all = [...items];
          const from = all.indexOf(dragged);
          const to = all.indexOf(item);
          all.splice(from, 1);
          all.splice(to, 0, dragged);
          container.innerHTML = '';
          all.forEach((it, idx) => {
            it.querySelector('.num').textContent = idx + 1;
            container.appendChild(it);
          });
        }
      };
    });

    $('#checkSort').onclick = () => {
      const correct = $$('.sort-item', container).every((it, i) => +it.dataset.order === i + 1);
      $('#sortFb').innerHTML = correct
        ? '<span class="ok">✅ ترتيب ممتاز! حق الله → القول → الفعل → الدعاء</span>'
        : '<span class="err">❌ راجع الترتيب: حق الله أولًا، ثم القول، ثم الفعل، ثم الدعاء</span>';
      $('#sortFb').classList.add('show');
    };

    $('#resetSort').onclick = () => {
      const correctOrder = [1, 2, 3, 4];
      container.innerHTML = '';
      correctOrder.forEach((o, i) => {
        const item = document.createElement('div');
        item.className = 'sort-item';
        item.dataset.order = o;
        item.draggable = true;
        item.innerHTML = `<span class="num">${i + 1}</span>${$$('.sort-item')[o - 1].innerHTML.replace(/<span class="num">\d<\/span>/, '')}`;
        container.appendChild(item);
      });
      initParentSort();
      $('#sortFb').classList.remove('show');
    };
  }

  function updateOrder() {
    $$('.sort-item', $('#parentSort')).forEach((it, i) => {
      it.querySelector('.num').textContent = i + 1;
    });
  }

  // ----------------------------------------------------------
  // 9 — ذوي القربى والمساكين (لعبة الوصل)
  // ----------------------------------------------------------
  function initMatch() {
    let selectedLeft = null, selectedRight = null;
    const leftItems = $$('.match-left .match-item');
    const rightItems = $$('.match-right .match-item');

    [...leftItems, ...rightItems].forEach(btn => {
      btn.onclick = () => {
        if (btn.dataset.id) {
          leftItems.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedLeft = btn.dataset.id;
        } else {
          rightItems.forEach(b => b.classList.remove('selected'));
          btn.classList.add('selected');
          selectedRight = btn.dataset.target;
        }
        if (selectedLeft && selectedRight) {
          if (selectedLeft === selectedRight) {
            leftItems.forEach(b => { if (b.dataset.id === selectedLeft) { b.classList.add('matched'); b.disabled = true; } });
            rightItems.forEach(b => { if (b.dataset.target === selectedRight) { b.classList.add('matched'); b.disabled = true; } });
            state.matchPairs[selectedLeft] = selectedRight;
            $('#matchFb').innerHTML = '<span class="ok">✅ وصل صحيح!</span>';
          } else {
            $('#matchFb').innerHTML = '<span class="err">❌ غير متطابق، حاولي مرة أخرى</span>';
          }
          $('#matchFb').classList.add('show');
          selectedLeft = selectedRight = null;
          leftItems.forEach(b => b.classList.remove('selected'));
          rightItems.forEach(b => b.classList.remove('selected'));
        }
      };
    });
  }

  // ----------------------------------------------------------
  // 10 — ميزان الإنفاق
  // ----------------------------------------------------------
  function initSpendScale() {
    const tray = $('#spendTray');
    const leftPan = $('#leftItems');
    const rightPan = $('#rightItems');
    const middlePan = document.createElement('div');
    middlePan.id = 'middleItems';
    middlePan.className = 'items middle';
    middlePan.innerHTML = '<span class="label">الوسط (القوام)</span>';
    document.querySelector('.fulcrum').appendChild(middlePan);

    let draggedItem = null;

    $$('.spend-item', tray).forEach(btn => {
      btn.draggable = true;
      btn.ondragstart = e => {
        draggedItem = btn;
        btn.classList.add('dragging');
      };
      btn.ondragend = () => {
        btn.classList.remove('dragging');
        draggedItem = null;
      };
    });

    [leftPan, middlePan, rightPan].forEach(pan => {
      pan.ondragover = e => e.preventDefault();
      pan.ondrop = e => {
        e.preventDefault();
        if (draggedItem) {
          const side = pan.id.replace('Items', '');
          const clone = draggedItem.cloneNode(true);
          clone.draggable = false;
          clone.onclick = () => {
            clone.remove();
            tray.appendChild(draggedItem);
            draggedItem.style.display = '';
          };
          pan.appendChild(clone);
          draggedItem.style.display = 'none';
          state.spendItems[side].push(draggedItem.dataset.txt);
        }
      };
    });

    $('#resetSpend').onclick = () => {
      leftPan.innerHTML = '<span class="label">التبذير</span>';
      middlePan.innerHTML = '<span class="label">الوسط (القوام)</span>';
      rightPan.innerHTML = '<span class="label">الإقتار</span>';
      $$('.spend-item', tray).forEach(btn => btn.style.display = '');
      state.spendItems = { left: [], middle: [], right: [] };
    };
  }

  // ----------------------------------------------------------
  // 15 — أبواب البر
  // ----------------------------------------------------------
  function initDoors() {
    $$('.door').forEach(btn => {
      btn.onclick = () => {
        btn.classList.toggle('open');
        const door = +btn.dataset.door;
        const content = {
          1: 'بر الوالدين: مفتاح الجنة، وسبب لرضا الرب، وبركة في العمر والرزق.',
          2: 'صلة الرحم: من وصلها وصله الله، ومن قطعها قطعه الله. تزيد في الرزق والعمر.',
          3: 'إطعام المسكين: صدقة مضمونة الأجر، وتكفير للسيئات، وسبب لدخول الجنة.',
          4: 'إيواء ابن السبيل: من أعظم أبواب البر، أجره كأجر المجاهد في سبيل الله.',
          5: 'القول الميسور: صدقة باللسان، يثاب عليها العبد، ويكسب محبة الناس.',
          6: 'الإنفاق الواجب: زكاة، نفقة واجبة — أداؤها فرض، وتركها كبيرة من الكبائر.',
          7: 'الإنفاق المستحب: صدقة تطوع، هدية، صلة رحم — تمحو الخطايا، وتضاعف الحسنات.'
        };
        const existing = btn.querySelector('.door-content');
        if (existing) existing.remove();
        if (btn.classList.contains('open')) {
          const div = document.createElement('div');
          div.className = 'door-content';
          div.textContent = content[door];
          btn.appendChild(div);
        }
      };
    });
  }

  // ----------------------------------------------------------
  // 22 — القلقلة
  // ----------------------------------------------------------
  function initQalqala() {
    const qgrid = $('#qgrid');
    qgrid.innerHTML = LESSON.qalqala.map((q, i) => `
      <button class="qitem" data-i="${i}">${q.word}</button>
    `).join('');

    $$('.qitem').forEach(btn => {
      btn.onclick = () => {
        const i = +btn.dataset.i;
        if (state.qalqalaFound.includes(i)) return;
        state.qalqalaFound.push(i);
        btn.classList.add('found');
        btn.innerHTML += ` <span class="qletters">${LESSON.qalqala[i].letters.join('، ')}</span>`;
        checkQalqalaDone();
      };
    });
  }

  function checkQalqalaDone() {
    if (state.qalqalaFound.length >= 20) {
      $('#qFb').innerHTML = '<span class="ok">🎉 ممتاز! وجدتِ حروف القلقلة في الآيات</span>';
      $('#qFb').classList.add('show');
    }
  }

  // ----------------------------------------------------------
  // 25 — التقويم
  // ----------------------------------------------------------
  function initQuiz() {
    const quiz = $('#quiz');
    quiz.innerHTML = LESSON.quiz.map((q, i) => `
      <div class="qitem" data-i="${i}">
        <p class="qtext"><b>${i + 1}.</b> ${q.q}</p>
        <div class="qopts">
          ${q.options.map((o, j) => `<button class="qopt" data-a="${j}">${o}</button>`).join('')}
        </div>
        <div class="qfb"></div>
      </div>
    `).join('');

    $$('.qopt').forEach(btn => {
      btn.onclick = () => {
        const item = btn.closest('.qitem');
        const i = +item.dataset.i;
        if (state.quizAnswers[i] !== undefined) return;
        const correct = +btn.dataset.a === LESSON.quiz[i].answer;
        state.quizAnswers[i] = correct;
        $$('.qopt', item).forEach(b => {
          b.classList.add(+b.dataset.a === LESSON.quiz[i].answer ? 'correct' : 'wrong');
          b.disabled = true;
        });
        $('.qfb', item).innerHTML = correct
          ? '<span class="ok">✅ صحيحة</span>'
          : `<span class="err">❌ خاطئة — ${LESSON.quiz[i].explanation}</span>`;
        checkQuizDone();
      };
    });
  }

  function checkQuizDone() {
    if (Object.keys(state.quizAnswers).length === LESSON.quiz.length) {
      const correct = Object.values(state.quizAnswers).filter(v => v).length;
      $('#quizFb').innerHTML = `<span class="ok">🎉 أنهيتِ الاختبار! النتيجة: ${correct} من ${LESSON.quiz.length}</span>`;
      $('#quizFb').classList.add('show');
    }
  }

  $('#quizReset').onclick = () => {
    state.quizAnswers = {};
    $$('.qitem').forEach(item => {
      $$('.qopt', item).forEach(b => { b.classList.remove('correct', 'wrong'); b.disabled = false; });
      $('.qfb', item).innerHTML = '';
    });
    $('#quizFb').classList.remove('show');
  };

  // ----------------------------------------------------------
  // 26 — نجوم الإنجاز
  // ----------------------------------------------------------
  function initStars() {
    const vows = load('vows', [false, false, false, false]);
    $$('.star-final').forEach((star, i) => {
      star.classList.toggle('lit', vows[i]);
    });
  }

  // ----------------------------------------------------------
  // 27 — الغلق (جدول التعلم النهائي)
  // ----------------------------------------------------------
  function initCloseKWL() {
    const kwl2 = load('kwl', { 0: [], 1: [], 2: [] });
    $('#kwl2').innerHTML = `
      <div class="kwl-col">
        <h4>ماذا تعلمتِ؟</h4>
        <ul>${kwl2[2].map(item => `<li>${item.txt}</li>`).join('')}</ul>
      </div>
    `;
    $('#kwlAdd2').onclick = () => {
      const txt = $('#kwlIn2').value.trim();
      if (!txt) return;
      kwl2[2].push({ txt, time: Date.now() });
      save('kwl', kwl2);
      $('#kwlIn2').value = '';
      initCloseKWL();
    };
  }

  // ----------------------------------------------------------
  // أدوات عامة
  // ----------------------------------------------------------
  function shuffle(arr) {
    return [...arr].sort(() => Math.random() - 0.5);
  }

  // ----------------------------------------------------------
  // تشغيل
  // ----------------------------------------------------------
  document.addEventListener('DOMContentLoaded', () => {
    initSections();

    // أزرار التنقل العامة
    $$('[data-go]').forEach(btn => {
      btn.onclick = () => goTo(+btn.dataset.go);
    });

    // أزرار الكشف
    $$('[data-reveal]').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.reveal;
        const el = $('#' + id);
        if (el) el.classList.toggle('show');
      };
    });

    // حفظ الاسم
    const nameInput = $('#stName');
    nameInput.value = load('studentName', '');
    nameInput.onchange = () => save('studentName', nameInput.value);

    // بطاقة القيمة والمبادرة
    $('#saveVcard').onclick = () => {
      const vcard = {
        value: 'البر والإحسان',
        initiative: 'زيارة أسبوعية لجد/جدة أو قريب كبير، أو التبرع عبر منصة إحسان',
        measure: 'عدد الزيارات / المبلغ المتبرع به شهريًا'
      };
      save('vcard', vcard);
      alert('✅ تم حفظ بطاقتك!');
    };

    // خطة الأسبوع
    const plan = load('weekPlan', {});
    state.plan = plan;
    $$('.pact').forEach((inp, i) => {
      const day = ['السبت', 'الأحد', 'الإثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة'][i];
      inp.value = plan[day] || '';
      inp.onchange = () => { plan[day] = inp.value; save('weekPlan', plan); };
    });

    // متابعة ذاتية
    const tracker = load('tracker', {});
    state.tracker = tracker;
    $$('.tchk').forEach((chk, i) => {
      const key = ['parent', 'rahim', 'miskin', 'maysur', 'spend', 'dua'][i];
      chk.checked = tracker[key] || false;
      chk.onchange = () => { tracker[key] = chk.checked; save('tracker', tracker); };
    });
    $('#resetTracker').onclick = () => {
      $$('.tchk').forEach(c => c.checked = false);
      save('tracker', {});
    };

    // القول الميسور
    const maysur = load('maysur', []);
    $('#maysurSaved').innerHTML = maysur.map(m => `<div class="saved-item">${m}</div>`).join('');
    $('#saveMaysur').onclick = () => {
      const txt = $('#maysurIn').value.trim();
      const sit = $('#sitSelect').value;
      if (!txt) return;
      const situations = { '1': 'سألك قريب مالًا', '2': 'طلبت صدقة وأنت مدين', '3': 'دعيت لوليمة' };
      const full = `[${situations[sit]}] ${txt}`;
      maysur.push(full);
      save('maysur', maysur);
      $('#maysurIn').value = '';
      $('#maysurSaved').innerHTML = maysur.map(m => `<div class="saved-item">${m}</div>`).join('');
    };

    // تهيئة جدول التعلم في الغلق
    initCloseKWL();

    // تحميل الحالة المحفوظة
    state.vows = load('vows', [false, false, false, false]);
    state.kwl = load('kwl', { 0: [], 1: [], 2: [] });
    state.vocabAnswers = load('vocabAnswers', {});
    state.matchPairs = load('matchPairs', {});
    state.spendItems = load('spendItems', { left: [], middle: [], right: [] });
    state.qalqalaFound = load('qalqalaFound', []);
    state.quizAnswers = load('quizAnswers', {});
    state.plan = load('weekPlan', {});
    state.tracker = load('tracker', {});

    console.log('✅ isra23 lesson initialized');
  });
})();