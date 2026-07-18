// AB1 - Offline Islamic Knowledge Base (FAQ-style)
// Arabic questions include full diacritics (tashkeel).
// Content is drawn from authentic sources: the Qur'an, Sahih al-Bukhari,
// Sahih Muslim, Sunan Abu Dawud, Sunan at-Tirmidhi, Sunan an-Nasa'i,
// Ibn Majah, Malik's Muwatta, and classical fiqh & aqeedah works.
// The `keywords` array powers offline search — it includes English synonyms
// and the relevant Arabic terms (with and without diacritics) so a user can
// type either language and find the entry.

export const offlineKB = [
  // ===================== PRAYER (SALAH) =====================
  {
    id: "kb1",
    category: "prayer",
    question: "What is Salah in Islam?",
    arabicQuestion: "مَا هِيَ الصَّلَاةُ فِي الإِسْلَام؟",
    answer:
      "Salah is the obligatory ritual prayer performed five times a day by Muslims, the second pillar of Islam. It is a direct communion between the servant and Allah, consisting of standing, bowing (ruku'), and prostration (sujud) while reciting the Qur'an and glorifications. The Prophet ﷺ said: 'The covenant that distinguishes between us and them is prayer; so whoever leaves it has disbelieved.'",
      arabicAnswer:
        "الصلاة هي العبادة المفروضة التي يؤديها المسلم خمس مرات في اليوم، وهي الركن الثاني من أركان الإسلام. وهي صلة مباشرة بين العبد وربه، تتألف من القيام والركوع والسجود مع تلاوة القرآن والتسبيح. قال النبي ﷺ: «العهد الذي بيننا وبينهم الصلاة، فمن تركها فقد كفر».",
    keywords: ["salah", "prayer", "namaz", "صلاة", "salat", "obligatory prayer", "five daily prayers", "worship", "ibadah", "second pillar"],
  },
  {
    id: "kb2",
    category: "prayer",
    question: "How many obligatory prayers are there each day?",
    arabicQuestion: "كَمْ عَدَدُ الصَّلَوَاتِ المَفْرُوضَةِ فِي اليَوْم؟",
    answer:
      "There are five obligatory (fard) prayers each day: Fajr (2 rak'ahs), Dhuhr (4), Asr (4), Maghrib (3), and Isha (4). These were prescribed on the night of the Isra and Mi'raj, originally fifty then reduced to five with the reward of fifty. Totaling seventeen fard rak'ahs daily.",
      arabicAnswer:
        "هناك خمس صلوات مفروضة كل يوم: الفجر (ركعتان)، والظهر (أربع)، والعصر (أربع)، والمغرب (ثلاث)، والعشاء (أربع). فُرضت ليلة الإسراء والمعراج، وكانت خمسين ثم خُفّفت إلى خمس مع أجر خمسين. ومجموع ركعات الفرض اليومية سبع عشرة ركعة.",
    keywords: ["five daily prayers", "fard salah", "obligatory prayers", "fajr", "dhuhr", "asr", "maghrib", "isha", "isra miraj", "salah count", "عدد الصلوات"],
  },
  {
    id: "kb3",
    category: "prayer",
    question: "What are the five daily prayers and their times?",
    arabicQuestion: "مَا هِيَ الصَّلَوَاتُ الخَمْسُ وَمَوَاقِيتُهَا؟",
    answer:
      "Fajr begins at true dawn and ends at sunrise; Dhuhr begins when the sun passes its zenith and ends when the shadow of an object equals its length; Asr begins then and ends at sunset; Maghrib begins at sunset and ends when the red twilight fades; Isha begins then and lasts until true dawn. Each prayer has a preferred early time and a permissible later time.",
      arabicAnswer:
        "يبدأ وقت الفجر من الفجر الصادق وينتهي عند طلوع الشمس؛ ويبدأ الظهر حين تزول الشمس عن وسط السماء وينتهي حين يصير ظل كل شيء مثله؛ ويبدأ العصر حينئذٍ وينتهي عند الغروب؛ ويبدأ المغرب عند الغروب وينتهي عند ذهاب الشفق الأحمر؛ ويبدأ العشاء حينئذٍ ويمتد إلى الفجر الصادق. ولكل صلاة وقت اختيار مبكر ووقت اضطرار متأخر.",
    keywords: ["prayer times", "mawaqeet", "salah times", "fajr time", "dhuhr time", "asr time", "maghrib time", "isha time", "مواقيت الصلاة", "prayer schedule"],
  },
  {
    id: "kb4",
    category: "prayer",
    question: "What is the Fajr prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ الفَجْر؟",
    answer:
      "Fajr is the dawn prayer, consisting of two rak'ahs, performed from true dawn (al-fajr as-sadiq) until just before sunrise. It includes a Sunnah prayer of two rak'ahs before the fard, which the Prophet ﷺ never left, even while traveling. Its two rak'ahs of Sunnah are 'better than the whole world and what is in it.'",
      arabicAnswer:
        "الفجر هي صلاة الصبح، ركعتان، تُؤدى من الفجر الصادق إلى ما قبل طلوع الشمس بقليل. وقبلها سنة ركعتان لم يكن النبي ﷺ يدعهما حتى في السفر. وركعتا سنتها «خيرٌ من الدنيا وما فيها».",
    keywords: ["fajr", "dawn prayer", "صلاة الفجر", "morning prayer", "subh", "two rakats", "fajr sunnah"],
  },
  {
    id: "kb5",
    category: "prayer",
    question: "What is the Dhuhr prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ الظُّهْر؟",
    answer:
      "Dhuhr is the noon prayer, four fard rak'ahs, performed after the sun passes its zenith until the shadow of an object equals its length. It is preceded by four rak'ahs of Sunnah and followed by two rak'ahs of Sunnah. The Prophet ﷺ said it is 'a prayer observed by the hypocrites with difficulty.'",
      arabicAnswer:
        "الظهر هي صلاة الظهيرة، أربع ركعات فرض، تُؤدى بعد زوال الشمس حتى يصير ظل كل شيء مثله. يسبقها أربع ركعات سنة وتتبعها ركعتان سنة. قال عنها النبي ﷺ: إنها «صلاة يثقل فيها على المنافقين».",
    keywords: ["dhuhr", "noon prayer", "صلاة الظهر", "midday prayer", "four rakats", "zuhr", "dhuhur"],
  },
  {
    id: "kb6",
    category: "prayer",
    question: "What is the Asr prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ العَصْر؟",
    answer:
      "Asr is the afternoon prayer, four fard rak'ahs, beginning when the shadow of an object equals its length (plus its midday shadow) and ending at sunset. The Prophet ﷺ said: 'Whoever misses the Asr prayer, it is as if he has lost his family and his wealth.'",
      arabicAnswer:
        "العصر هي صلاة العَصْر، أربع ركعات فرض، يبدأ وقتها حين يصير ظل كل شيء مثله (مع ظل الزوال) وينتهي عند الغروب. قال النبي ﷺ: «من فاتته صلاة العصر فكأنما وُتِر أهلُه ومالُه».",
    keywords: ["asr", "afternoon prayer", "صلاة العصر", "four rakats", "asr time", "salat al-asr", "middle prayer", "salat al-wusta"],
  },
  {
    id: "kb7",
    category: "prayer",
    question: "What is the Maghrib prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ المَغْرِب؟",
    answer:
      "Maghrib is the sunset prayer, three fard rak'ahs, beginning immediately after sunset and ending when the red twilight (al-shafaq al-ahmar) fades. It is preceded by two rak'ahs of Sunnah after the fard. It is the only obligatory prayer with three rak'ahs.",
      arabicAnswer:
        "المغرب هي صلاة المغرب، ثلاث ركعات فرض، يبدأ وقتها عقب غروب الشمس مباشرة وينتهي عند ذهاب الشفق الأحمر. تتبعها ركعتان سنة بعد الفرض. وهي الصلاة المفروضة الوحيدة التي ركعاتها ثلاث.",
    keywords: ["maghrib", "sunset prayer", "صلاة المغرب", "three rakats", "salat al-maghrib", "evening prayer"],
  },
  {
    id: "kb8",
    category: "prayer",
    question: "What is the Isha prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ العِشَاء؟",
    answer:
      "Isha is the night prayer, four fard rak'ahs, beginning when the red twilight has faded and lasting until true dawn. It is preceded by two rak'ahs of Sunnah and followed by two rak'ahs of Sunnah, and the Witr prayer is performed afterward. The Prophet ﷺ said: 'Whoever prays Isha in congregation, it is as if he stood half the night in prayer.'",
      arabicAnswer:
        "العشاء هي صلاة الليل، أربع ركعات فرض، يبدأ وقتها عند ذهاب الشفق الأحمر ويمتد إلى الفجر الصادق. يسبقها ركعتان سنة وتتبعها ركعتان سنة، ثم تُصلى صلاة الوتر بعدها. قال النبي ﷺ: «من صلّى العشاء في جماعة فكأنما قام نصف الليل».",
    keywords: ["isha", "night prayer", "صلاة العشاء", "four rakats", "salat al-isha", "isha prayer", "late night prayer"],
  },
  {
    id: "kb9",
    category: "prayer",
    question: "What is Jumu'ah (Friday) prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ الجُمُعَة؟",
    answer:
      "Jumu'ah is the weekly congregational prayer on Friday, replacing the Dhuhr prayer for men. It consists of a khutbah (sermon) followed by two rak'ahs led by an imam. It is obligatory upon every free, adult, sane, resident male. The Prophet ﷺ said: 'Whoever performs ablution and does it well, then comes to Jumu'ah, listens and remains silent, his sins between that Friday and the next, plus three extra days, are forgiven.'",
      arabicAnswer:
        "الجمعة هي الصلاة الأسبوعية الجامعة يوم الجمعة، وتقوم مقام الظهر للرجال. تتألف من خطبة ثم ركعتين يصليهما الإمام. وهي واجبة على كل ذكر حر بالغ عاقل مقيم. قال النبي ﷺ: «من توضأ فأحسن الوضوء، ثم أتى الجمعة فاستمع وأنصت، غُفر له ما بينه وبين الجمعة الأخرى وزيادة ثلاثة أيام».",
    keywords: ["jumuah", "friday prayer", "صلاة الجمعة", "khutbah", "sermon", "congregation", "juma", "weekly prayer", "salat al-jumuah"],
  },
  {
    id: "kb10",
    category: "prayer",
    question: "What is the Janazah (funeral) prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ الجَنَازَة؟",
    answer:
      "The Janazah prayer is a communal obligation (fard kifayah) performed over a deceased Muslim. It has no ruku' or sujud; it consists of four takbirs with supplications for the deceased. The Prophet ﷺ said: 'Whoever attends the funeral until the prayer gets a qirat, and whoever attends until the burial gets two qirats,' each qirat being like Mount Uhud.",
      arabicAnswer:
        "صلاة الجنازة فرض كفاية تُصلى على الميت المسلم. ليس فيها ركوع ولا سجود، بل تتألف من أربع تكبيرات مع أدعية للميت. قال النبي ﷺ: «من شهد الجنازة حتى يصلّي عليها فله قيراط، ومن شهد حتى تدفن فله قيراطان»، كُلُّ قيراطٍ مثل أُحُد.",
    keywords: ["janazah", "funeral prayer", "صلاة الجنازة", "burial", "death", "salat al-janazah", "deceased", "four takbirs"],
  },
  {
    id: "kb11",
    category: "prayer",
    question: "What is the Eid prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ العِيد؟",
    answer:
      "The Eid prayer is a strongly recommended (sunnah mu'akkadah) congregational prayer of two rak'ahs, performed on the mornings of Eid al-Fitr and Eid al-Adha. It is preceded by extra takbirs and followed by a khutbah. The Prophet ﷺ would go to the prayer ground on foot, taking one route and returning by another.",
      arabicAnswer:
        "صلاة العيد سنة مؤكدة، ركعتان تُصليان جماعة في صباحي عيد الفطر وعيد الأضحى. يسبقها تكبيرات زائدة وتتبعها خطبة. وكان النبي ﷺ يخرج إلى المصلى ماشيًا، ويذهب من طريق ويرجع من آخر.",
    keywords: ["eid prayer", "salat al-eid", "صلاة العيد", "eid al-fitr", "eid al-adha", "festival prayer", "eid takbeer"],
  },
  {
    id: "kb12",
    category: "prayer",
    question: "What is Tarawih prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ التَّرَاوِيح؟",
    answer:
      "Tarawih is the Sunnah prayer prayed in congregation each night of Ramadan after Isha. It consists of any even number of rak'ahs, commonly 8 or 20, followed by Witr. The Prophet ﷺ led it for three nights then stopped, fearing it would become obligatory on the Ummah; 'Umar ibn al-Khattab later gathered the people behind Ubayy ibn Ka'b.",
      arabicAnswer:
        "التراويح صلاة سنة تُصلى جماعة في كل ليلة من ليالي رمضان بعد العشاء. عدد ركعاتها زوجي، أشهره ثمانٍ أو عشرون ركعة، يتبعها الوتر. أَمَّ بها النبي ﷺ ثلاث ليالٍ ثم توقف خشية أن تُفرض على الأمة، ثم جمع عمر بن الخطاب الناس على أُبيِّ بن كعب.",
    keywords: ["tarawih", "taraweeh", "صلاة التراويح", "ramadan night prayer", "qiyam al-layl", "taraveeh", "ramadan salah"],
  },
  {
    id: "kb13",
    category: "prayer",
    question: "What is Tahajjud prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ التَّهَجُّد؟",
    answer:
      "Tahajjud is the voluntary night prayer prayed after sleeping and then waking in the latter portion of the night. It is the most virtuous voluntary prayer after the obligatory ones. Allah says: 'And in some parts of the night, perform the Tahajjud as an extra prayer for you; your Lord will raise you to a praised station.'",
      arabicAnswer:
        "التهجُّد صلاة الليل التطوعية تُصلى بعد نومٍ واستيقاظٍ في جوف الليل. وهي أفضل صلاة تطوع بعد الفريضة. قال الله تعالى: «وَمِنَ اللَّيْلِ فَتَهَجَّدْ بِهِ نَافِلَةً لَكَ عَسَىٰ أَن يَبْعَثَكَ رَبُّكَ مَقَامًا مَّحْمُودًا».",
    keywords: ["tahajjud", "night prayer", "صلاة التهجد", "qiyam al-layl", "tahajud", "voluntary night prayer", "late night worship", "qiyamullail"],
  },
  {
    id: "kb14",
    category: "prayer",
    question: "What is the Istikhara prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ الِاسْتِخَارَة؟",
    answer:
      "Salat al-Istikhara is a two-rak'ah voluntary prayer seeking Allah's guidance in making a decision. After praying, one recites the specific dua of Istikhara taught by the Prophet ﷺ, asking Allah to facilitate a matter if it is good and to turn it away if it is not. The Prophet ﷺ said: 'If any of you is concerned about a decision he has to make, let him pray two rak'ahs of a non-obligatory prayer.'",
      arabicAnswer:
        "صلاة الاستخارة ركعتان تطوع يطلب بها العبد التوجيه من الله في أمر يهمه. بعد الصلاة يقرأ الدعاء الخاص الذي علّمه النبي ﷺ، يسأل الله أن يُيسّر الأمر إن كان خيرًا وأن يصرفه إن كان غير ذلك. قال النبي ﷺ: «إذا همَّ أحدُكم بالأمر فليركع ركعتين من غير الفريضة».",
    keywords: ["istikhara", "istikhara prayer", "صلاة الاستخارة", "guidance prayer", "decision making", "salat al-istikharah", "consultation prayer"],
  },
  {
    id: "kb15",
    category: "prayer",
    question: "What is the Witr prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ الوِتْر؟",
    answer:
      "Witr is a strongly emphasized Sunnah prayer performed after Isha, consisting of an odd number of rak'ahs (1, 3, 5, 7, 9, or 11). The Prophet ﷺ said: 'Allah has prescribed for you an extra prayer (Witr); so pray it between Isha and Fajr.' He also said: 'Allah is Witr and loves the odd number.'",
      arabicAnswer:
        "الوتر سنة مؤكدة تُصلى بعد العشاء، عدد ركعاتها وتر (1، 3، 5، 7، 9 أو 11). قال النبي ﷺ: «أوصاني ربي بصلاة الوتر فصلوها بين العشاء والفجر». وقال: «إن الله وِترٌ يحب الوتر».",
    keywords: ["witr", "witr prayer", "صلاة الوتر", "odd prayer", "salat al-witr", "isha prayer", "night prayer", "witr dua qunut"],
  },
  {
    id: "kb16",
    category: "prayer",
    question: "What is the Duha prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ الضُّحَى؟",
    answer:
      "Duha is the voluntary forenoon prayer prayed after the sun has risen high (about 15 minutes after sunrise) until just before the Dhuhr time. It is two to eight rak'ahs. The Prophet ﷺ said: 'Every morning, charity is due from every joint in your body; saying SubhanAllah is charity, saying Alhamdulillah is charity... and two rak'ahs of Duha suffice for all of that.'",
      arabicAnswer:
        "الضحى صلاة تطوع تُصلى بعد ارتفاع الشمس (نحو ربع ساعة بعد الشروق) إلى ما قبل وقت الظهر. ركعاتها من اثنتين إلى ثمانٍ. قال النبي ﷺ: «يُصبح على كل سُلامى من أحدكم صدقة… ويُجزئ من ذلك ركعتان يركعهما من الضحى».",
    keywords: ["duha", "forenoon prayer", "صلاة الضحى", "salat al-duha", "ishraq", "morning voluntary prayer", "chasht"],
  },
  {
    id: "kb17",
    category: "prayer",
    question: "What are the fard (obligatory) acts of Salah?",
    arabicQuestion: "مَا هِيَ فَرَائِضُ الصَّلَاة؟",
    answer:
      "The pillars (fard) of Salah include: the opening takbir, standing for it (qiyam), reciting al-Fatihah, bowing (ruku'), rising from it, prostrating twice (sujud), the final tashahhud, sitting for it, the salam, and the proper sequence. Omitting any of these pillars invalidates that rak'ah unless remedied.",
      arabicAnswer:
        "من فرائض الصلاة: تكبيرة الإحرام، والقيام لها، وقراءة الفاتحة، والركوع، والرفع منه، والسجود مرتين، والتشهد الأخير، والجلوس له، والتسليم، والترتيب. وترك أي ركنٍ من هذه الأركان يُبطل تلك الركعة إلا إذا أُزيل.",
    keywords: ["fard of salah", "pillars of prayer", "فرائض الصلاة", "arkan al-salah", "obligatory acts", "tashahhud", "ruku", "sujud", "takbirat al-ihram"],
  },
  {
    id: "kb18",
    category: "prayer",
    question: "What invalidates the Salah?",
    arabicQuestion: "مَا يُبْطِلُ الصَّلَاة؟",
    answer:
      "Salah is invalidated by: losing minor or major ritual purity; excessive movement unrelated to the prayer; turning the chest away from the qiblah; uncovering the awrah; eating or drinking; and excessive or loud laughter. Speaking deliberately about worldly matters also invalidates it; two exclamations of forgetfulness (subhanAllah) are used to correct the imam.",
      arabicAnswer:
        "تبطل الصلاة بـ: انتقاض الطهارة الصغرى أو الكبرى؛ والحركة الكثيرة غير المتعلقة بالصلاة؛ والالتفاف بالصدر عن القبلة؛ وانكشاف العورة؛ والأكل والشرب؛ والضحك الكثير. والكلام عمدًا في أمور الدنيا يبطلها أيضًا؛ ويُنبَّه الإمام بتسبيحتين عند السهو.",
    keywords: ["invalidators of salah", "nullifiers of prayer", "ما يبطل الصلاة", "mubtilat al-salah", "breaks prayer", "awrah", "laughter in prayer"],
  },
  {
    id: "kb19",
    category: "prayer",
    question: "What is the Qiblah and how is it determined?",
    arabicQuestion: "مَا هِيَ القِبْلَةُ وَكَيْفَ تُحَدَّد؟",
    answer:
      "The Qiblah is the direction of the Ka'bah in Makkah, which Muslims face during Salah. It was changed from Jerusalem (Bayt al-Maqdis) to the Ka'bah in the second year after the Hijrah, by Qur'anic revelation. While traveling or unable to determine the direction, one strives to face it as best they can.",
      arabicAnswer:
        "القبلة هي اتجاه الكعبة المشرفة في مكة، يستقبلها المسلمون في صلاتهم. وقد حُوّلت من بيت المقدس إلى الكعبة في السنة الثانية للهجرة بوحيٍ من القرآن. وفي السفر أو عند العجز عن تحديد الاتجاه يجتهد المرء في استقبالها بحسب استطاعته.",
    keywords: ["qiblah", "qibla", "القبلة", "kaaba direction", "prayer direction", "makkah", "change of qibla", "baitul muqaddas"],
  },
  {
    id: "kb20",
    category: "prayer",
    question: "What is the Adhan (call to prayer)?",
    arabicQuestion: "مَا هُوَ الأَذَان؟",
    answer:
      "The Adhan is the public call announcing that the time of an obligatory prayer has entered, summoning Muslims to the mosque. It was introduced in the first year after the Hijrah after a dream by Abdullah ibn Zayd, approved by the Prophet ﷺ. Its phrases glorify Allah, testify to the oneness of Allah and the messengership of Muhammad ﷺ, and call to prayer and success.",
      arabicAnswer:
        "الأذان هو النداء العام يُعلن دخول وقت الصلاة المفروضة ويدعو المسلمين إلى المسجد. شُرع في السنة الأولى للهجرة بعد رؤيا عبد الله بن زيد وأقرّها النبي ﷺ. تتضمن عباراته تسبيح الله، والشهادتين، والدعاء إلى الصلاة والفلاح.",
    keywords: ["adhan", "azan", "الأذان", "call to prayer", "muezzin", "mu'adhin", "salah announcement", "adhan phrases", "hayya alas salah"],
  },
  {
    id: "kb21",
    category: "prayer",
    question: "What is the importance of praying in congregation (Jama'ah)?",
    arabicQuestion: "مَا أَهَمِّيَّةُ الصَّلَاةِ فِي جَمَاعَة؟",
    answer:
      "Praying in congregation is a strongly emphasized Sunnah, and for Jumu'ah it is obligatory upon men. The Prophet ﷺ said: 'The congregational prayer is twenty-seven times superior to the prayer of an individual.' He also strongly rebuked those who would stay back from the congregational prayer without a valid excuse.",
      arabicAnswer:
        "الصلاة في جماعة سنة مؤكدة، وفي الجمعة واجبة على الرجال. قال النبي ﷺ: «صلاة الجماعة تفضل صلاة الفذّ بسبعٍ وعشرين درجة». وكان ﷺ يشدّد في الإنكار على من يتخلّف عن صلاة الجماعة بلا عذر.",
    keywords: ["congregation", "jamaah", "الجماعة", "congregational prayer", "salat al-jamaah", "27 times reward", "prayer in congregation"],
  },
  {
    id: "kb22",
    category: "prayer",
    question: "What is Sujud as-Sahw (prostration of forgetfulness)?",
    arabicQuestion: "مَا هُوَ سُجُودُ السَّهْو؟",
    answer:
      "Sujud as-Sahw is two prostrations performed before or after the final salam to compensate for omissions or additions in the prayer caused by forgetfulness. If one adds something to the prayer, the prostrations are after the salam; if one omits something, they are before the salam; if unsure, before the salam.",
      arabicAnswer:
        "سجود السهو سجدتان تُؤديان قبل السلام أو بعده جبرًا لنقصٍ أو زيادةٍ في الصلاة بسبب السهو. فإن زاد المصلي شيئًا فالسجدتان بعد السلام؛ وإن نقص فقبله؛ وإن شكّ فقبله.",
    keywords: ["sujud as-sahw", "sajdah sahw", "سجود السهو", "forgetfulness prostration", "sahw", "prayer correction", "two prostrations forgetfulness"],
  },

  // ===================== WUDU & GHUSL (PURIFICATION) =====================
  {
    id: "kb23",
    category: "wudu",
    question: "What is Wudu (ablution)?",
    arabicQuestion: "مَا هُوَ الوُضُوء؟",
    answer:
      "Wudu is the minor ritual purification using water, performed before Salah and other acts requiring purity. It is a condition for the validity of the prayer, and Allah says: 'O you who believe, when you rise for prayer, wash your faces and your forearms to the elbows, wipe your heads, and wash your feet to the ankles.' The Prophet ﷺ said Wudu is 'the key to prayer' and 'the half of faith.'",
      arabicAnswer:
        "الوضوء هو الطهارة الصغرى بالماء، تُفعل قبل الصلاة وغيرها مما يشترط له الطهر. وهو شرط لصحة الصلاة، قال الله تعالى: «يَا أَيُّهَا الَّذِينَ آمَنُوا إِذَا قُمْتُمْ إِلَى الصَّلَاةِ فَاغْسِلُوا وُجُوهَكُمْ وَأَيْدِيَكُمْ إِلَى الْمَرَافِقِ وَامْسَحُوا بِرُءُوسِكُمْ وَأَرْجُلَكُمْ إِلَى الْكَعْبَيْنِ». وقال النبي ﷺ إنه «مفتاح الصلاة» و«شطر الإيمان».",
    keywords: ["wudu", "ablution", "الوضوء", "minor purification", "wudhu", "ritual washing", "purity for prayer", "taharah"],
  },
  {
    id: "kb24",
    category: "wudu",
    question: "How do you perform Wudu step by step?",
    arabicQuestion: "كَيْفَ يُؤَدَّى الوُضُوءُ خُطْوَةً بِخُطْوَة؟",
    answer:
      "Begin with the intention, say Bismillah, wash the hands three times, rinse the mouth and nose three times, wash the face three times, wash the forearms up to the elbows three times (right then left), wipe the head once (and ears), and wash the feet up to the ankles three times (right then left). The fard acts are: washing the face, washing the forearms to the elbows, wiping the head, and washing the feet to the ankles.",
      arabicAnswer:
        "يبدأ بالنية، ثم يقول بسم الله، ويغسل كفيه ثلاثًا، ويتمضمض ويستنشق ثلاثًا، ويغسل وجهه ثلاثًا، ثم يغسل ذراعيه إلى المرفقين ثلاثًا (اليمنى ثم اليسرى)، ويمسح رأسه مرة (مع الأذنين)، ويغسل قدميه إلى الكعبين ثلاثًا (اليمنى ثم اليسرى). وفرائضه: غسل الوجه، وغسل الذراعين إلى المرفقين، ومسح الرأس، وغسل القدمين إلى الكعبين.",
    keywords: ["how to do wudu", "wudu steps", "خطوات الوضوء", "ablution procedure", "wudu method", "wash face arms feet", "niyyah wudu"],
  },
  {
    id: "kb25",
    category: "wudu",
    question: "What nullifies Wudu?",
    arabicQuestion: "مَا يُنْقِضُ الوُضُوء؟",
    answer:
      "Wudu is nullified by: anything exiting from the front or rear private parts; loss of consciousness through sleep, fainting, or intoxication; touching the private parts with desire; touching a marriageable woman with desire (per the majority); and eating camel meat (per the majority of scholars, based on the hadith). Deep sleep that breaks awareness also nullifies it.",
      arabicAnswer:
        "ينقض الوضوء: كل ما يخرج من القُبُل والدُّبُر؛ وزوال العقل بالنوم أو الإغماء أو السُّكْر؛ ومسّ الفرج بشهوة؛ ومسّ المرأة الأجنبية بشهوة (عند الجمهور)؛ وأكل لحم الإبل (عند الجمهور بناءً على الحديث). والنوم العميق الذي يزيل الإحساس ينقضه أيضًا.",
    keywords: ["nullifiers of wudu", "what breaks wudu", "نواقض الوضوء", "wudu breaking", "passing wind", "sleeping", "camel meat", "touching private parts"],
  },
  {
    id: "kb26",
    category: "wudu",
    question: "What is Ghusl (full ablution)?",
    arabicQuestion: "مَا هُوَ الغُسْل؟",
    answer:
      "Ghusl is the major ritual purification, washing the entire body with water, required after sexual discharge, sexual intercourse, the completion of menstruation or post-natal bleeding, and before Jumu'ah as a Sunnah. The minimum is to intend purity and wash the entire body; the Sunnah method includes washing the private parts, full ablution, then pouring water over the body thrice.",
      arabicAnswer:
        "الغُسل هو الطهارة الكبرى بغسل البدن كله بالماء، يجب بعد إنزال المني أو الجماع، وعند انتهاء الحيض أو النفاس، ويُستحب قبل الجمعة. وأدناه النية وتعميم البدن بالماء، وصفته المسنونة: غسل الفرج، ثم الوضوء، ثم صبُّ الماء على البدن ثلاثًا.",
    keywords: ["ghusl", "full ablution", "الغسل", "major purification", "janabah", "bathing ritual", "purification after relations", "bath after menstruation"],
  },
  {
    id: "kb27",
    category: "wudu",
    question: "When is Ghusl obligatory?",
    arabicQuestion: "مَتَى يَجِبُ الغُسْل؟",
    answer:
      "Ghusl is obligatory after: ejaculation of semen with desire (in sleep or while awake); sexual intercourse even without emission; the end of menstruation (hayd); the end of post-natal bleeding (nifas); and upon the death of a Muslim (for washing the deceased). It is also Sunnah for Jumu'ah, the two Eids, entering Ihram, and standing at Arafah.",
      arabicAnswer:
        "يجب الغسل بعد: خروج المني بشهوة (في النوم أو اليقظة)؛ والجماع وإن لم يكن إنزال؛ وانتهاء الحيض؛ وانتهاء النفاس؛ ووفاة المسلم (لغسل الميت). ويُستحب للجمعة والعيدين والإحرام والوقوف بعرفة.",
    keywords: ["when is ghusl required", "obligatory ghusl", "متى يجب الغسل", "after relations", "after menstruation", "hayd", "nifas", "janabah", "jumuah ghusl"],
  },
  {
    id: "kb28",
    category: "wudu",
    question: "What is Tayammum (dry ablution)?",
    arabicQuestion: "مَا هُوَ التَّيَمُّم؟",
    answer:
      "Tayammum is the purification using clean earth (dust) when water is unavailable or its use would cause harm. It is a concession from Allah, who says: 'And if you are ill or on a journey, or one of you comes from the toilet, or you have touched women and find no water, then seek clean earth and wipe your faces and your forearms.'",
      arabicAnswer:
        "التيمم هو الطهارة بالصعيد الطاهر (التراب) عند فقد الماء أو الضرر باستعماله. وهو رخصة من الله، قال تعالى: «وَإِن كُنتُم مَّرْضَىٰ أَوْ عَلَىٰ سَفَرٍ أَوْ جَاءَ أَحَدٌ مِّنكُم مِّنَ الْغَائِطِ أَوْ لَامَسْتُمُ النِّسَاءَ فَلَمْ تَجِدُوا مَاءً فَتَيَمَّمُوا صَعِيدًا طَيِّبًا فَامْسَحُوا بِوُجُوهِكُمْ وَأَيْدِيكُم مِّنْهُ».",
    keywords: ["tayammum", "dry ablution", "التيمم", "no water purification", "earth purification", "tayamum", "purification without water", "concession"],
  },
  {
    id: "kb29",
    category: "wudu",
    question: "How do you perform Tayammum?",
    arabicQuestion: "كَيْفَ يُؤَدَّى التَّيَمُّم؟",
    answer:
      "Make the intention, say Bismillah, strike the palms of both hands once on clean earth, shake off the excess, wipe the entire face, then strike again and wipe the right forearm to the elbow, then the left. Tayammum replaces Wudu or Ghusl and is invalidated by the same things that invalidate Wudu, or by finding water.",
      arabicAnswer:
        "ينوي، ويقول بسم الله، ويضرب بكفيه على الصعيد الطاهر ضربةً واحدة، وينفضهما، ثم يمسح وجهه كله، ثم يضرب ثانيةً ويمسح ذراعه اليمنى إلى المرفق، ثم اليسرى. والتيمم يقوم مقام الوضوء أو الغسل، وينتقض بما ينتقض به الوضوء، أو بوجود الماء.",
    keywords: ["how to do tayammum", "tayammum method", "كيفية التيمم", "tayamum procedure", "dry ablution steps", "striking earth"],
  },
  {
    id: "kb30",
    category: "wudu",
    question: "What is the Miswak and is it recommended?",
    arabicQuestion: "مَا هُوَ السِّوَاكُ وَهَلْ هُوَ مُسْتَحَبٌّ؟",
    answer:
      "The Miswak is a tooth-stick traditionally from the Salvadora persica (arak) tree, used to clean the teeth. It is a Sunnah emphasized at every ablution, before every prayer, upon entering the home, when waking, and when the mouth's odor changes. The Prophet ﷺ said: 'The Miswak purifies the mouth and pleases the Lord.'",
      arabicAnswer:
        "السواك عودٌ يُستاك به، غالبًا من شجرة الأراك، يُستعمل لتطييب الأسنان وتنظيفها. وهو سنة مؤكدة عند كل وضوء، وعند كل صلاة، وعند دخول المنزل، وعند الاستيقاظ، وعند تغيُّر رائحة الفم. قال النبي ﷺ: «السواك مطهرة للفم مرضاة للرب».",
    keywords: ["miswak", "siwak", "السواك", "tooth stick", "arak tree", "dental sunnah", "clean teeth", "miswak hadith"],
  },
  {
    id: "kb31",
    category: "wudu",
    question: "Can one wipe over the socks (khuffain) instead of washing the feet?",
    arabicQuestion: "هَلْ يَجُوزُ المَسْحُ عَلَى الخُفَّيْن؟",
    answer:
      "Yes, wiping over leather socks (khuffain) or thick socks is established Sunnah. After putting them on in a state of purity, one wipes the upper surface of each sock once with wet hands. The duration is one day and one night for a resident, and three days and nights for a traveler, beginning from the first ritual impurity after wearing them.",
      arabicAnswer:
        "نعم، المسح على الخفين أو الجوارب الثخينة سنة ثابتة. بعد لبسهما على طهارة، يمسح ظاهر كل خفٍّ مرةً واحدة بيدين مبللتين. والمدة يومٌ وليلة للمقيم، وثلاثة أيام بلياليها للمسافر، تبدأ من أول حدثٍ بعد اللبس.",
    keywords: ["khuffain", "wiping socks", "المسح على الخفين", "masah alal khuffain", "leather socks", "wipe over socks", "wipe duration", "traveler masah"],
  },
  {
    id: "kb32",
    category: "wudu",
    question: "What is the dua recited after Wudu?",
    arabicQuestion: "مَا هُوَ دُعَاءُ مَا بَعْدَ الوُضُوء؟",
    answer:
      "After completing Wudu, one recites: 'Ash-hadu an la ilaha illa Allah wahdahu la sharika lah, wa ash-hadu anna Muhammadan abduhu wa rasuluh. Allahumma ij'alni min at-tawwabin, wa ij'alni min al-mutatahhirin. Subhanaka Allahumma wa bihamdik, ashhadu an la ilaha illa ant, astaghfiruka wa atubu ilayk.' The Prophet ﷺ said the eight gates of Jannah are opened for the one who says the shahadah after Wudu.",
      arabicAnswer:
        "بعد إتمام الوضوء يقول: «أشهد أن لا إله إلا الله وحده لا شريك له، وأشهد أن محمدًا عبده ورسوله. اللهم اجعلني من التوابين، واجعلني من المتطهرين. سبحانك اللهم وبحمدك، أشهد أن لا إله إلا أنت، أستغفرك وأتوب إليك». وقال النبي ﷺ إن أبواب الجنة الثمانية تُفتح لمن قال الشهادتين بعد الوضوء.",
    keywords: ["dua after wudu", "دعاء بعد الوضوء", "wudu dua", "ashhadu an la ilaha", "tawwabin mutatahhirin", "supplication after ablution"],
  },
  {
    id: "kb33",
    category: "wudu",
    question: "What is Taharah (purification) in Islam?",
    arabicQuestion: "مَا هِيَ الطَّهَارَةُ فِي الإِسْلَام؟",
    answer:
      "Taharah is the state of being pure from physical impurities (najasa) and ritual impurities (hadath). It is a prerequisite for Salah, Tawaf, and touching the Mushaf. The Prophet ﷺ said: 'The key to Paradise is prayer, and the key to prayer is purification.' Taharah encompasses both physical cleanliness and spiritual purification of the heart.",
      arabicAnswer:
        "الطهارة في الإسلام هي الخلو من النجاسات الحسية والأحداث الحكمية. وهي شرط للصلاة والطواف ومس المصحف. قال النبي ﷺ: «مفتاح الجنة الصلاة، ومفتاح الصلاة الطهور». وتشمل الطهارة الحسية والطهارة القلبية المعنوية.",
    keywords: ["taharah", "purification", "الطهارة", "purity", "cleanliness", "key to paradise", "key to prayer", "hadath", "najasa"],
  },

  // ===================== FASTING (SAWM) =====================
  {
    id: "kb34",
    category: "fasting",
    question: "What is Sawm (fasting) in Islam?",
    arabicQuestion: "مَا هُوَ الصَّوْمُ فِي الإِسْلَام؟",
    answer:
      "Sawm is to abstain from eating, drinking, and sexual relations from true dawn (Fajr) until sunset (Maghrib), with the intention of worshiping Allah. It is the fourth pillar of Islam and obligatory in the month of Ramadan. Allah says: 'O you who believe, fasting has been prescribed upon you as it was upon those before you, that you may attain taqwa.'",
      arabicAnswer:
        "الصوم هو الإمساك عن الطعام والشراب والجماع من الفجر الصادق إلى غروب الشمس، بنية عبادة الله. وهو الركن الرابع من الإسلام، مفروض في شهر رمضان. قال تعالى: «يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ».",
    keywords: ["sawm", "fasting", "الصوم", "siyam", "ramadan fast", "fourth pillar", "abstain food drink", "taqwa"],
  },
  {
    id: "kb35",
    category: "fasting",
    question: "What invalidates the fast?",
    arabicQuestion: "مَا يُبْطِلُ الصِّيَام؟",
    answer:
      "The fast is invalidated by: intentional eating or drinking; intentional vomiting; sexual intercourse or ejaculation with desire; menstruation or post-natal bleeding; and apostasy. Each has its required remedy: qada (make-up) for eating/drinking/vomiting; qada plus kaffarah (expiation) for sexual intercourse; and qada for menstruation.",
      arabicAnswer:
        "يُبطل الصوم: الأكل والشرب عمدًا؛ والاستقاءة عمدًا؛ والجماع أو إنزال المني بشهوة؛ والحيض والنفاس؛ والردّة. ولكلٍّ حكمه: القضاء للأكل والشرب والاستقاءة؛ والقضاء مع الكفارة للجماع؛ والقضاء للحيض والنفاس.",
    keywords: ["invalidators of fast", "what breaks the fast", "مبطلات الصيام", "nullifiers fasting", "eating breaks fast", "menstruation breaks fast", "vomiting fast"],
  },
  {
    id: "kb36",
    category: "fasting",
    question: "What does NOT invalidate the fast?",
    arabicQuestion: "مَا لَا يُبْطِلُ الصِّيَام؟",
    answer:
      "The fast is not invalidated by: forgetting and then eating or drinking; involuntary vomiting; using siwak; rinsing the mouth or nose (without exaggeration); applying kohl or eye drops; injections that are not nourishing; cupping (hijama, per the majority); tasting food without swallowing; and unintentional swallowing of saliva. The Prophet ﷺ said: 'Allah has forgiven my Ummah for mistakes, forgetfulness, and what they are coerced into.'",
      arabicAnswer:
        "لا يُبطل الصوم: الأكل والشرب نسيانًا؛ والقيء غير المقصود؛ والاستياك؛ والمضمضة والاستنشاق بلا مبالغة؛ والكحل والقطرة؛ والإبر غير المغذية؛ والحجامة (عند الجمهور)؛ وتذوُّق الطعام بلا ابتلاع؛ وبلع الريق غير المتعمد. قال النبي ﷺ: «إن الله تجاوز لأمتي عن الخطأ والنسيان وما استُكرهوا عليه».",
    keywords: ["what does not break fast", "لا يبطل الصيام", "forgetting while fasting", "siwak fasting", "eye drops fasting", "injections fasting", "mistakes fasting"],
  },
  {
    id: "kb37",
    category: "fasting",
    question: "Who is exempt from fasting in Ramadan?",
    arabicQuestion: "مَنْ يُعْفَى مِنَ الصِّيَامِ فِي رَمَضَان؟",
    answer:
      "Those exempt include: the traveler (may break the fast and make it up); the sick whose illness is worsened by fasting; the elderly who cannot fast (they pay fidyah); pregnant and nursing women whose health or the child's is at risk; menstruating and post-natal women (must make up the days); and the insane. All except the elderly and chronically ill must make up the missed days later.",
      arabicAnswer:
        "ممن يُعذرون: المسافر (يُفطر ويقضي)؛ والمريض الذي يضرّه الصوم؛ والكبير العاجز (يُطعِم عن كل يوم فدية)؛ والحامل والمرضع إذا خافتا على نفسيهما أو الولد؛ والحائض والنفساء (تقضيان الأيام)؛ والمجنون. وعلى الجميع القضاء إلا الكبير والمريض مزمنًا.",
    keywords: ["exempt from fasting", "fasting exemptions", "أعذار الفطر", "traveler fast", "sick fasting", "elderly fasting", "pregnant fasting", "menstruation fasting", "fidyah"],
  },
  {
    id: "kb38",
    category: "fasting",
    question: "What is the niyyah (intention) for fasting?",
    arabicQuestion: "مَا هِيَ النِّيَّةُ فِي الصِّيَام؟",
    answer:
      "The niyyah is the resolve of the heart to fast for the sake of Allah. For obligatory fasts, the intention must be made before dawn of that day, as the Prophet ﷺ said: 'Whoever does not intend fasting before dawn, there is no fasting for him.' For voluntary fasts, the intention may be made any time before midday.",
      arabicAnswer:
        "النية هي عزم القلب على الصيام لله. وفي الصيام الواجب يجب أن ينوي قبل الفجر، قال النبي ﷺ: «من لم يُبيّت الصيام قبل الفجر فلا صيام له». وفي التطوع يجوز نيتها في أي وقت قبل المنتصف.",
    keywords: ["niyyah fasting", "intention for fasting", "نية الصيام", "intention before dawn", "fasting intention", "resolve of heart"],
  },
  {
    id: "kb39",
    category: "fasting",
    question: "What is Suhoor (pre-dawn meal)?",
    arabicQuestion: "مَا هُوَ السُّحُور؟",
    answer:
      "Suhoor is the meal eaten before dawn to begin the fast, a Sunnah and a blessing. The Prophet ﷺ said: 'Eat Suhoor, for in Suhoor there is blessing.' It is preferred to delay it until just before Fajr. Even a sip of water suffices to attain the Sunnah of Suhoor.",
      arabicAnswer:
        "السحور هو ما يُؤكل قبل الفجر تقوُّيًا على الصيام، وهو سنة وبركة. قال النبي ﷺ: «تسحَّروا فإن في السحور بركة». ويُستحب تأخيره إلى قُرب الفجر. ويكفي جرعة ماءٍ لإدراك سنة السحور.",
    keywords: ["suhoor", "sehri", "السحور", "pre-dawn meal", "suhoor blessing", "ramadan meal", "delay suhoor", "sahur"],
  },
  {
    id: "kb40",
    category: "fasting",
    question: "What is Iftar (breaking the fast)?",
    arabicQuestion: "مَا هُوَ الإِفْطَار؟",
    answer:
      "Iftar is the meal at sunset that breaks the day's fast. It is Sunnah to hasten it, to break it on fresh dates, dried dates, or water, and to say: 'Dhahaba adh-dhama'u wabtat al-'uruq wa thabata al-ajru inshaAllah.' The Prophet ﷺ said: 'People will continue to be upon good as long as they hasten the Iftar.'",
      arabicAnswer:
        "الإفطار هو ما يُفطَر به عند غروب الشمس. ويُستحب تعجيله، والفطر على رُطبٍ، أو تمرٍ، أو ماءٍ، وقول: «ذهب الظمأ وابتلّت العروق وثبت الأجر إن شاء الله». قال النبي ﷺ: «لا يزال الناس بخيرٍ ما عجَّلوا الفطر».",
    keywords: ["iftar", "breaking fast", "الإفطار", "iftaar", "sunset meal", "ramadan iftar", "dates iftar", "hasten iftar", "dua iftar"],
  },
  {
    id: "kb41",
    category: "fasting",
    question: "What are the voluntary fasts in Islam?",
    arabicQuestion: "مَا هِيَ الصِّيَامُ التَّطَوُّعِيَّةُ فِي الإِسْلَام؟",
    answer:
      "Voluntary fasts include: the six days of Shawwal after Ramadan; the Day of Arafah (9th Dhul-Hijjah) for non-pilgrims; the Day of Ashura (10th Muharram) with a day before or after; the White Days (13th, 14th, 15th of each lunar month); Mondays and Thursdays; and fasting the month of Muharram generally. Each has great reward mentioned in authentic ahadith.",
      arabicAnswer:
        "من صيام التطوع: ستٌّ من شوالٍ بعد رمضان؛ ويوم عرفة (9 ذي الحجة) لغير الحاج؛ ويوم عاشوراء (10 محرم) مع يومٍ قبله أو بعده؛ والأيام البيض (13، 14، 15 من كل شهر قمري)؛ والاثنين والخميس؛ وصيام شهر محرّم عمومًا. ولكلٍّ منها أجرٌ عظيمٌ ثابتٌ في الأحاديث الصحيحة.",
    keywords: ["voluntary fasts", "nafl fasting", "الصيام التطوعي", "six days shawwal", "day of arafah", "ashura", "white days", "ayyam al-beedh", "mondays thursdays"],
  },
  {
    id: "kb42",
    category: "fasting",
    question: "Why does the Prophet ﷺ fast on Mondays and Thursdays?",
    arabicQuestion: "لِمَاذَا كَانَ النَّبِيُّ ﷺ يَصُومُ يَوْمَيِ الِاثْنَيْنِ وَالخَمِيس؟",
    answer:
      "The Prophet ﷺ fasted Mondays and Thursdays because deeds are presented to Allah on those two days. He said: 'I love that my deeds be presented while I am fasting.' He was also born on a Monday, as he mentioned when asked about fasting it.",
      arabicAnswer:
        "كان النبي ﷺ يصوم الاثنين والخميس لأن الأعمال تُعرض على الله فيهما. قال: «تُعرض الأعمال يوم الاثنين والخميس فأحب أن يُعرض عملي وأنا صائم». وقد وُلد يوم الاثنين كما أخبر بذلك حين سُئل عن صومه.",
    keywords: ["monday thursday fast", "fasting monday thursday", "صيام الاثنين والخيمس", "deeds presented", "prophet birthday monday", "voluntary fast days"],
  },
  {
    id: "kb43",
    category: "fasting",
    question: "What are the White Days (Ayyam al-Beedh)?",
    arabicQuestion: "مَا هِيَ الأَيَّامُ البِيض؟",
    answer:
      "The White Days are the 13th, 14th, and 15th of every lunar month, when the moon is full and the nights are illuminated. The Prophet ﷺ commanded fasting them and said: 'Fasting three days of every month is fasting for a lifetime.' They are equivalent in reward to fasting the entire month.",
      arabicAnswer:
        "الأيام البيض هي الثالث عشر والرابع عشر والخامس عشر من كل شهر قمري، حين يكتمل القمر وتُنير لياليها. أمر النبي ﷺ بصيامها وقال: «صيام ثلاثة أيامٍ من كل شهر صيام الدهر كله». وهي في الأجر تَعدل صيام الشهر كله.",
    keywords: ["white days", "ayyam al-beedh", "الأيام البيض", "13 14 15 fasting", "three days month fast", "fasting white days"],
  },
  {
    id: "kb44",
    category: "fasting",
    question: "What is the reward of fasting the Day of Arafah?",
    arabicQuestion: "مَا أَجْرُ صِيَامِ يَوْمِ عَرَفَة؟",
    answer:
      "Fasting the Day of Arafah (9th Dhul-Hijjah) expiates the sins of the previous year and the coming year, for those not performing Hajj. The Prophet ﷺ was asked about fasting on the Day of Arafah and said: 'It expiates the sins of the past year and the coming year.' Pilgrims at Arafah are recommended not to fast, following the Prophet's ﷺ practice.",
      arabicAnswer:
        "صيام يوم عرفة (9 ذي الحجة) يكفّر ذنوب السنة الماضية والسنة القادمة، لغير الحاج. سُئل النبي ﷺ عن صومه فقال: «يكفّر السنة الماضية والسنة المستقبلة». ويُستحب للحجاج في عرفة ألا يصوموا اتباعًا لفعل النبي ﷺ.",
    keywords: ["day of arafah", "yawm arafah", "يوم عرفة", "fasting arafah", "expiation two years", "9 dhul hijjah", "arafah fasting reward"],
  },
  {
    id: "kb45",
    category: "fasting",
    question: "What is the Day of Ashura and its fast?",
    arabicQuestion: "مَا هُوَ يَوْمُ عَاشُورَاءَ وَصَوْمُه؟",
    answer:
      "Ashura is the 10th of Muharram, the day Allah saved Musa (Moses) and the Children of Israel from Pharaoh. The Prophet ﷺ fasted it and said: 'If I live until next year, I will surely fast the 9th too,' to differ from the Jews. It expiates the sins of the previous year, and is recommended to be fasted with the 9th or 11th.",
      arabicAnswer:
        "عاشوراء هو العاشر من محرّم، اليوم الذي أنجى الله فيه موسى وبني إسرائيل من فرعون. صامه النبي ﷺ وقال: «لئن بقيت إلى قابلٍ لأصومنَّ التاسع»، مخالفةً لليهود. ويكفّر ذنوب السنة الماضية، ويُستحب صومه مع التاسع أو الحادي عشر.",
    keywords: ["ashura", "ashoora", "عاشوراء", "10 muharram", "fasting ashura", "musa saved", "expiation one year", "fasting 9 10 muharram"],
  },
  {
    id: "kb46",
    category: "fasting",
    question: "What is the Kaffarah for breaking a Ramadan fast through intercourse?",
    arabicQuestion: "مَا هِيَ كَفَّارَةُ الإِفْطَارِ فِي رَمَضَانَ بِالجِمَاع؟",
    answer:
      "The kaffarah for intentional sexual intercourse during a Ramadan day is, in order: freeing a believing slave; if unable, fasting two consecutive lunar months; if unable, feeding sixty poor people. The kaffarah is in addition to making up the broken fast. This is established from the hadith of the man who came to the Prophet ﷺ saying he had broken Ramadan.",
      arabicAnswer:
        "كفارة الجماع في نهار رمضان على الترتيب: عتق رقبة مؤمنة؛ فإن عجز فصيام شهرين متتابعين؛ فإن عجز فإطعام ستين مسكينًا. والكفارة مع قضاء ذلك اليوم. وقد ثبت ذلك من حديث الرجل الذي جاء النبي ﷺ يُخبر أنه واقع أهله في رمضان.",
    keywords: ["kaffarah", "expiation fasting", "كفارة الإفطار", "intercourse ramadan", "free slave", "fast 60 days", "feed 60 poor", "broken fast expiation"],
  },
  {
    id: "kb47",
    category: "fasting",
    question: "What is Fidyah for missed fasts?",
    arabicQuestion: "مَا هِيَ الفِدْيَةُ عَنِ الصِّيَامِ الفَائِت؟",
    answer:
      "Fidyah is the feeding of a poor person for each missed fast, given by those who are chronically ill or elderly and cannot fast, with no expectation of ever being able to make them up. The amount is approximately one mudd (about 750g) of staple food per day. Those who can make up the fast later must do so and cannot pay fidyah instead.",
      arabicAnswer:
        "الفدية هي إطعام مسكينٍ عن كل يومٍ يُفطره، يُخرجها من به مرضٌ مزمن أو كِبرٌ لا يُرجى برؤه. ومقدارها نحو صاع (750 غرامًا تقريبًا) من قوت البلد عن كل يوم. ومن استطاع القضاء لاحقًا وجب عليه، ولا يُجزئ له دفع الفدية بدلًا عنه.",
    keywords: ["fidyah", "feeding poor", "الفدية", "compensation missed fast", "elderly fast", "chronically ill", "feed poor instead of fasting"],
  },

  // ===================== ZAKAT =====================
  {
    id: "kb48",
    category: "zakat",
    question: "What is Zakat?",
    arabicQuestion: "مَا هِيَ الزَّكَاة؟",
    answer:
      "Zakat is the obligatory annual charity on wealth that has reached a minimum threshold (nisab), the third pillar of Islam. It is 2.5% of qualifying wealth and purifies the remaining wealth. Allah says: 'And establish prayer and give Zakat,' pairing it with Salah in over eighty Qur'anic verses.",
      arabicAnswer:
        "الزكاة هي الصدقة الواجبة سنويًا في المال الذي بلغ النصاب، وهي الركن الثالث من الإسلام. مقدارها ربع العُشر (2.5%) من المال الزكوي، وتُطهّر ما بقي من المال. قال الله تعالى: «وَأَقِيمُوا الصَّلَاةَ وَآتُوا الزَّكَاةَ»، وقرنها بالصلاة في أكثر من ثمانين آية.",
    keywords: ["zakat", "zakah", "الزكاة", "obligatory charity", "third pillar", "annual charity", "purify wealth", "2.5 percent"],
  },
  {
    id: "kb49",
    category: "zakat",
    question: "Who must pay Zakat?",
    arabicQuestion: "مَنْ تَجِبُ عَلَيْهِ الزَّكَاة؟",
    answer:
      "Zakat is obligatory upon every free, sane, adult Muslim who possesses wealth reaching the nisab, above their basic needs and debts, for which a full lunar year has passed. It is also due on certain types of wealth like agricultural produce and livestock at different thresholds, regardless of the one-year rule.",
      arabicAnswer:
        "تجب الزكاة على كل مسلمٍ حرٍّ بالغٍ عاقلٍ يملك مالًا بلغ النصاب فاضلًا عن حاجته الأصلية وديونه، وحال عليه الحَوْل. كما تجب في بعض أنواع المال كالمحاصيل الزراعية والأنعام عند نِصاب مختلفة، دون اشتراط الحَوْل.",
    keywords: ["who pays zakat", "zakat conditions", "من تجب عليه الزكاة", "nisab", "lunar year", "hawl", "zakat payer", "muslin adult sane"],
  },
  {
    id: "kb50",
    category: "zakat",
    question: "What is the Nisab for Zakat?",
    arabicQuestion: "مَا هُوَ النِّصَابُ فِي الزَّكَاة؟",
    answer:
      "The nisab is the minimum threshold of wealth on which Zakat becomes due. For gold it is 85 grams; for silver it is 595 grams; for cash and trade goods it is the equivalent of the silver (or gold, by some scholars) nisab value. For agricultural produce the threshold is 653 kg per harvest; for livestock it varies by type.",
      arabicAnswer:
        "النصاب هو القدر الذي تجب فيه الزكاة. ففي الذهب 85 غرامًا، وفي الفضة 595 غرامًا، وفي النقود وعروض التجارة قيمة نصاب الفضة (أو الذهب عند بعض العلماء). وفي الحبوب 653 كيلوغرامًا للمحصول، وفي الأنعام تختلف بحسب النوع.",
    keywords: ["nisab", "النصاب", "85 grams gold", "595 grams silver", "zakat threshold", "minimum zakat amount", "nisab gold silver"],
  },
  {
    id: "kb51",
    category: "zakat",
    question: "What is the Zakat rate?",
    arabicQuestion: "مَا هِيَ نِسْبَةُ الزَّكَاة؟",
    answer:
      "The general Zakat rate on monetary wealth, gold, silver, and trade goods is 2.5% (one-quarter of a tenth). On agricultural produce irrigated by rain it is 10%, and irrigated by human effort it is 5%. On buried treasure (rikaz) it is 20%. On livestock, the rate varies by number and type.",
      arabicAnswer:
        "نسبة الزكاة العامة في النقود والذهب والفضة وعروض التجارة ربع العُشر (2.5%). وفي الزروع التي تُسقى بماء المطر العُشر، وبالآلة نصف العُشر. وفي الركاز الخُمس. وفي الأنعام تختلف النسبة بحسب العدد والنوع.",
    keywords: ["zakat rate", "2.5 percent", "نسبة الزكاة", "zakat percentage", "quarter of tenth", "10 percent crops", "20 percent rikaz"],
  },
  {
    id: "kb52",
    category: "zakat",
    question: "Who are the eight categories of Zakat recipients?",
    arabicQuestion: "مَنْ هُمْ مَصَارِفُ الزَّكَاةِ الثَّمَانِيَة؟",
    answer:
      "Allah specifies eight categories in Surah at-Tawbah (9:60): the poor (fuqara), the needy (masakin), those employed to collect Zakat, those whose hearts are to be reconciled, those in bondage (to free slaves or captives), those in debt, those striving in the path of Allah (fi sabilillah), and the stranded traveler (ibn al-sabil).",
      arabicAnswer:
        "حدّد الله ثمانية أصنافٍ في سورة التوبة (9: 60): الفقراء، والمساكين، والعاملون عليها، والمؤلَّفة قلوبهم، وفي الرقاب (لإعتاق العبيد والأسرى)، والغارمون، وفي سبيل الله، وابن السبيل.",
    keywords: ["zakat recipients", "eight categories", "مصارف الزكاة", "fuqara", "masakin", "debtors", "fi sabilillah", "ibn al-sabil", "zakat categories"],
  },
  {
    id: "kb53",
    category: "zakat",
    question: "Is Zakat paid on gold and silver jewelry?",
    arabicQuestion: "هَلْ تَجِبُ الزَّكَاةُ فِي الحُلِيِّ مِنَ الذَّهَبِ وَالفِضَّة؟",
    answer:
      "The majority of scholars hold that Zakat is due on gold and silver jewelry that reaches the nisab, whether worn or stored, based on the general Qur'anic command. Some scholars exempt jewelry worn regularly for personal use, but the safer and majority view is to pay Zakat on it. Items held for trade definitely incur Zakat.",
      arabicAnswer:
        "يرى جمهور العلماء أن الزكاة واجبة في حلي الذهب والفضة إذا بلغ النصاب، سواءٌ أُعدّ للبسٍ أم للادخار، بناءً على العموم القرآني. وأجاز بعضهم إعفاء الحلي المُعدّ للبس الشخصي، والأحوط ورأي الجمهور إخراج زكاته. أما المُعدّ للتجارة ففيه الزكاة قطعًا.",
    keywords: ["zakat gold jewelry", "zakat silver", "زكاة الحلي", "gold zakat", "jewelry zakat", "nisab gold", "wearing gold zakat"],
  },
  {
    id: "kb54",
    category: "zakat",
    question: "Is Zakat paid on cash and savings?",
    arabicQuestion: "هَلْ تَجِبُ الزَّكَاةُ عَلَى النُّقُودِ وَالمدَّخَرَات؟",
    answer:
      "Yes, Zakat is due on cash, savings, and bank balances that reach the nisab and have been held for a full lunar year, at 2.5%. This includes salaries saved, business cash, and foreign currency. Many scholars include fixed-term deposits and held investments; long-term debts owed to you may also be included.",
      arabicAnswer:
        "نعم، تجب الزكاة في النقود والمدخرات والأرصدة البنكية إذا بلغت النصاب وحال عليها الحَوْل، بنسبة 2.5%. يشمل ذلك الرواتب المدخرة، والنقد التجاري، والعملات الأجنبية. وكثيرٌ من العلماء يُلحق الودائع الآجلة والاستثمارات، وقد تُضمّ الديون الحالة لك.",
    keywords: ["zakat cash", "zakat savings", "زكاة النقود", "bank account zakat", "salary zakat", "currency zakat"],
  },
  {
    id: "kb55",
    category: "zakat",
    question: "Is Zakat paid on business inventory?",
    arabicQuestion: "هَلْ تَجِبُ الزَّكَاةُ فِي عَرَضِ التِّجَارَة؟",
    answer:
      "Yes, trade goods (urud al-tijarah) held for resale are subject to Zakat. One evaluates the current market value of the inventory at the end of the lunar year, adds cash and receivables, subtracts immediate debts, and pays 2.5% on the net if it reaches the nisab. Personal-use items are not counted.",
      arabicAnswer:
        "نعم، عروض التجارة المُعدّة للبيع فيها الزكاة. تُقوَّم السلع بقيمة السوق عند نهاية الحَوْل، ويُضاف النقد والذمم المدينة، ويُطرح الديون الحالة، ويُخرج ربع العُشر في الصافي إن بلغ النصاب. أما المُعدّ للاستخدام الشخصي فلا زكاة فيه.",
    keywords: ["zakat business", "trade goods zakat", "زكاة عروض التجارة", "business inventory", "urud al-tijarah", "zakat merchandise", "trade zakat"],
  },
  {
    id: "kb56",
    category: "zakat",
    question: "What is Zakat al-Fitr?",
    arabicQuestion: "مَا هِيَ زَكَاةُ الفِطْر؟",
    answer:
      "Zakat al-Fitr (Sadaqat al-Fitr) is the charity given at the end of Ramadan before the Eid prayer, obligatory upon every Muslim (the head of household pays for himself and all his dependents). It is one sa' (about 2.5–3 kg) of the local staple food. The Prophet ﷺ commanded it to purify the fasting person and feed the poor.",
      arabicAnswer:
        "زكاة الفطر (صدقة الفطر) هي صدقةٌ تُخرج في نهاية رمضان قبل صلاة العيد، واجبةٌ على كل مسلمٍ (ويُخرجها ربُّ الأسرة عن نفسه وعن جميع من يعول). ومقدارها صاعٌ (نحو 2.5–3 كيلوغرام) من قوت البلد. وأمر بها النبي ﷺ لتطهير الصائم وإغناء الفقير.",
    keywords: ["zakat al-fitr", "sadaqat al-fitr", "زكاة الفطر", "fitr charity", "eid charity", "ramadan end charity", "saa of food"],
  },
  {
    id: "kb57",
    category: "zakat",
    question: "When is Zakat al-Fitr due?",
    arabicQuestion: "مَتَى تَجِبُ زَكَاةُ الفِطْر؟",
    answer:
      "Zakat al-Fitr becomes due with the sunset of the last day of Ramadan, the night of Eid al-Fitr. It may be paid a day or two before Eid, and Ibn Umar reported that the companions used to give it a day or two before. It must be paid before the Eid prayer; if delayed, it becomes a regular sadaqah.",
      arabicAnswer:
        "تجب زكاة الفطر بغروب شمس آخر يومٍ من رمضان، ليلة عيد الفطر. ويجوز إخراجها قبل العيد بيومٍ أو يومين، فقد روى ابن عمر أن الصحابة كانوا يُخرجونها قبل العيد بيومٍ أو يومين. ويجب إخراجها قبل صلاة العيد، فإن أُخّرت صارت صدقةً عادية.",
    keywords: ["when to pay zakat al-fitr", "زكاة الفطر وقت", "eid fitr time", "before eid prayer", "ramadan end zakat", "fitr deadline"],
  },
  {
    id: "kb58",
    category: "zakat",
    question: "What is the difference between Zakat and Sadaqah?",
    arabicQuestion: "مَا الفَرْقُ بَيْنَ الزَّكَاةِ وَالصَّدَقَة؟",
    answer:
      "Zakat is the obligatory, fixed-amount charity on qualifying wealth, given to specific categories, with specific conditions of nisab and hawl. Sadaqah is voluntary charity with no fixed amount, given at any time, and may be given to anyone in need, including relatives. Both are highly rewarded, but Zakat is a pillar of Islam and a right of the poor in the wealth of the rich.",
      arabicAnswer:
        "الزكاة صدقةٌ واجبةٌ بمقدارٍ محددٍ في مالٍ مخصوص، تُصرَف لأصنافٍ مخصوصة، بشروط النصاب والحَوْل. أما الصدقة فتطوعٌ لا مقدار محدد لها، تُعطى في أي وقت، ولأي محتاج، بما في ذلك الأقارب. وكلاهما عظيم الأجر، لكن الزكاة ركنٌ من أركان الإسلام وحقٌّ للفقراء في أموال الأغنياء.",
    keywords: ["zakat vs sadaqah", "difference zakat sadaqah", "الفرق بين الزكاة والصدقة", "obligatory charity", "voluntary charity", "sadaqah voluntary"],
  },
  {
    id: "kb59",
    category: "zakat",
    question: "Can Zakat be given to family members?",
    arabicQuestion: "هَلْ يَجُوزُ دَفْعُ الزَّكَاةِ لِلأَقَارِب؟",
    answer:
      "Zakat may be given to poor relatives who are not one's dependents (one is not already obligated to support). In fact, giving to them carries two rewards: the reward of Zakat and the reward of maintaining kinship. It cannot be given to one's parents, grandparents, children, or grandchildren, nor to one's spouse, as supporting them is already obligatory.",
      arabicAnswer:
        "يجوز دفع الزكاة للأقارب الفقراء الذين لا تجب عليك نفقتهم (ممن ليسوا في عهدتك). وإعطاؤهم فيها أجران: أجر الزكاة وأجر صلة الرحم. ولا يجوز دفعها للوالدين والأجداد، ولا للأبناء والأحفاد، ولا للزوج، لأن نفقتهم واجبةٌ أصلًا.",
    keywords: ["zakat to family", "zakat to relatives", "زكاة للأقارب", "giving zakat relatives", "sila rahim zakat", "dependents zakat"],
  },

  // ===================== HAJJ =====================
  {
    id: "kb60",
    category: "hajj",
    question: "What is Hajj?",
    arabicQuestion: "مَا هُوَ الحَجُّ؟",
    answer:
      "Hajj is the pilgrimage to the sacred city of Makkah during the months of Hajj (Shawwal, Dhul-Qa'dah, and the first ten days of Dhul-Hijjah), the fifth pillar of Islam. It is obligatory once in a lifetime upon every adult, sane, free Muslim who is physically and financially able. Allah says: 'And Hajj to the House is a duty mankind owes to Allah, for whoever can find a way.'",
      arabicAnswer:
        "الحج هو قصد مكة المكرمة لأداء النسك في أشهر الحج (شوال وذو القعدة وعشر ذي الحجة)، وهو الركن الخامس من الإسلام. يجب مرةً في العمر على كل مسلمٍ بالغٍ عاقلٍ حرٍّ مستطيعٍ بدنيًا وماليًا. قال تعالى: «وَلِلَّهِ عَلَى النَّاسِ حِجُّ الْبَيْتِ مَنِ اسْتَطَاعَ إِلَيْهِ سَبِيلًا».",
    keywords: ["hajj", "pilgrimage", "الحج", "fifth pillar", "makkah pilgrimage", "kaaba hajj", "hajj obligation"],
  },
  {
    id: "kb61",
    category: "hajj",
    question: "What is the Ihram?",
    arabicQuestion: "مَا هُوَ الإِحْرَام؟",
    answer:
      "Ihram is the sacred state a pilgrim enters at the Miqat, marked by specific intentions and the wearing of the ihram garments. For men, it is two unstitched white sheets; for women, their usual modest clothing with the head covered but the face and hands uncovered. Once in Ihram, certain acts become prohibited until released from it.",
      arabicAnswer:
        "الإحرام هو الحالة المقدّسة التي يدخلها الحاج عند الميقات، بنيةٍ مخصوصةٍ ولبس ثياب الإحرام. فالرجل يلبس إزارًا ورداءً أبيضين غير مخيطين، والمرأة تلبس ثيابها المعتادة مع ستر رأسها وكشف وجهها ويديها. وبالإحرام تُحرم أمورٌ حتى يُحِلَّ منها.",
    keywords: ["ihram", "الإحرام", "ihram clothing", "two white sheets", "ihram state", "pilgrim garment", "ihram intention"],
  },
  {
    id: "kb62",
    category: "hajj",
    question: "What is the Miqat?",
    arabicQuestion: "مَا هُوَ المِيقَات؟",
    answer:
      "The Miqat is the designated boundary point where pilgrims enter the state of Ihram. For the people of Madinah it is Dhu al-Hulayfah; for Syria and Egypt it is al-Juhfah; for Yemen it is Yalamlam; for Najd it is Qarn al-Manazil; and for Iraq it is Dhat Irq. Those within the Miqat boundary enter Ihram from their residence.",
      arabicAnswer:
        "الميقات هو الحدُّ المكاني الذي يُحرم منه الحجاج. فميقات أهل المدينة ذو الحُليفة، ولأهل الشام ومصر الجُحفة، ولأهل اليمن يَلَمْلَم، ولأهل نجد قرن المنازل، ولأهل العراق ذاتُ عِرق. ومن كان دون الميقات يُحرم من مكانه.",
    keywords: ["miqat", "الميقات", "miqat points", "dhu al-hulayfah", "al-juhfah", "yalamlam", "qarn al-manazil", "dhat irq", "ihram boundary"],
  },
  {
    id: "kb63",
    category: "hajj",
    question: "What is Tawaf?",
    arabicQuestion: "مَا هُوَ الطَّوَاف؟",
    answer:
      "Tawaf is the circumambulation of the Ka'bah seven times, starting from the Black Stone (Hajr al-Aswad) with the Ka'bah on the left, walking counter-clockwise. Each circuit begins and ends at the Black Stone, with istilam (kissing, touching, or gesturing toward it) recommended. Tawaf is a fundamental rite of both Hajj and Umrah, and is the first thing the pilgrim does upon entering Makkah.",
      arabicAnswer:
        "الطواف هو الدوران حول الكعبة سبع مرات، يبدأ من الحجر الأسود والكعبة عن يساره، سيرًا عكس اتجاه عقارب الساعة. كل شوطٍ يبدأ من الحجر الأسود وينتهي عنده، ويُستحب استلامه (تقبيلًا أو لمسًا أو إشارة). والطواف ركنٌ من أركان الحج والعمرة، وهو أول ما يفعله الحاج عند دخول مكة.",
    keywords: ["tawaf", "الطواف", "circumambulation", "kaaba tawaf", "seven circuits", "black stone", "hajr al-aswad", "istilam"],
  },
  {
    id: "kb64",
    category: "hajj",
    question: "What is Sa'i?",
    arabicQuestion: "مَا هُوَ السَّعْي؟",
    answer:
      "Sa'i is the ritual walking back and forth seven times between the hills of Safa and Marwah, commemorating Hajar's search for water for her son Ismail. It is a rite of both Hajj and Umrah, performed after Tawaf. Allah says: 'Verily, Safa and Marwah are among the symbols of Allah.' The pilgrim begins at Safa and ends at Marwah.",
      arabicAnswer:
        "السعي هو المشي ذهابًا وإيابًا بين الصفا والمروة سبع مرات، إحياءً لذكرى سعي هاجر بحثًا عن الماء لابنها إسماعيل. وهو ركنٌ من أركان الحج والعمرة، يُفعل بعد الطواف. قال تعالى: «إِنَّ الصَّفَا وَالْمَرْوَةَ مِن شَعَائِرِ اللَّهِ». ويبدأ الساعي من الصفا وينتهي بالمروة.",
    keywords: ["sa'i", "sai", "السعي", "safa marwah", "seven circuits sa'i", "hajar search water", "walking safa marwah", "ritual walking"],
  },
  {
    id: "kb65",
    category: "hajj",
    question: "What is the Day of Arafah?",
    arabicQuestion: "مَا هُوَ يَوْمُ عَرَفَة؟",
    answer:
      "The Day of Arafah is the 9th of Dhul-Hijjah, the most essential day of Hajj, when pilgrims stand on the plain of Arafah from after Dhuhr until sunset. The Prophet ﷺ said: 'Hajj is Arafah,' meaning standing at Arafah is the core rite; whoever misses it has missed Hajj. On this day Allah perfected the religion (Qur'an 5:3) and boasts of the people of Arafah to the angels.",
      arabicAnswer:
        "يوم عرفة هو التاسع من ذي الحجة، أهم أيام الحج، يقف فيه الحجاج على صعيد عرفة بعد الظهر إلى غروب الشمس. قال النبي ﷺ: «الحجُّ عرفة»، أي أن الوقوف بعرفة هو الركن الأعظم؛ ومن فاته فاته الحج. وفيه أكمل الله الدين (المائدة: 3) ويُباهي الله بأهل عرفة ملائكته.",
    keywords: ["day of arafah", "yawm arafah", "يوم عرفة", "9 dhul hijjah", "standing arafah", "wuquf arafah", "hajj is arafah"],
  },
  {
    id: "kb66",
    category: "hajj",
    question: "What is Muzdalifah?",
    arabicQuestion: "مَا هِيَ مُزْدَلِفَة؟",
    answer:
      "Muzdalifah is the plain between Arafah and Mina where pilgrims spend the night of the 10th of Dhul-Hijjah after leaving Arafah. They combine Maghrib and Isha prayers, collect pebbles for the Jamarat, and stand facing the qiblah making dua until Fajr. The Prophet ﷺ allowed the weak to leave for Mina after midnight.",
      arabicAnswer:
        "مزدلفة هي المكان بين عرفة ومنى، يبيت فيها الحجاج ليلة العاشر من ذي الحجة بعد الدفع من عرفة. يجمعون فيها المغرب والعشاء، ويأخذون الحصى لرمي الجمرات، ويقفون مستقبِلين القبلة يدعون حتى الفجر. ورخّص النبي ﷺ للضعفة بالدفع إلى منى بعد نصف الليل.",
    keywords: ["muzdalifah", "المزدلفة", "muzdalifah night", "combining maghrib isha", "collecting pebbles", "between arafah mina"],
  },
  {
    id: "kb67",
    category: "hajj",
    question: "What is Rami al-Jamarat (stoning the pillars)?",
    arabicQuestion: "مَا هُوَ رَمْيُ الجَمَرَات؟",
    answer:
      "Rami al-Jamarat is throwing pebbles at three stone pillars in Mina — the small (Jamarat al-Ula), the middle (Jamarat al-Wusta), and the large (Jamarat al-Aqabah) — over the days of Tashreeq (11th, 12th, and optionally 13th of Dhul-Hijjah). It commemorates Ibrahim's rejection of Shaytan when he tried to dissuade him from sacrificing his son. Each pillar is stoned with seven pebbles.",
      arabicAnswer:
        "رمي الجمرات هو رمي الحصيات عند ثلاث جمراتٍ في منى: الصغرى (الجمرة الأولى)، والوسطى، والكبرى (جمرة العقبة)، في أيام التشريق (11، 12، و13 ذي الحجة اختياريًا). يُحيي بذلك ذكرى استنكار إبراهيم للشيطان حين أراد صرفه عن ذبح ابنه. ويُرمى كل جمرةٍ بسبع حصيات.",
    keywords: ["rami al-jamarat", "stoning pillars", "رمي الجمرات", "jamarat", "pebbles mina", "ibrahim shaytan", "jamarat al-aqabah"],
  },
  {
    id: "kb68",
    category: "hajj",
    question: "What is the Udhiyyah (Eid sacrifice)?",
    arabicQuestion: "مَا هِيَ الأُضْحِيَّة؟",
    answer:
      "The Udhiyyah is the sacrificial animal (sheep, goat, cow, or camel) slaughtered on the days of Eid al-Adha (10th–13th Dhul-Hijjah). It is a strongly emphasized Sunnah for those who can afford it, commemorating Ibrahim's willingness to sacrifice his son Ismail in obedience to Allah. The meat is divided into three portions: for the family, for relatives and friends, and for the poor.",
      arabicAnswer:
        "الأضحية هي ما يُذبح من بهيمة الأنعام (ضأنٌ أو معزٌ أو بقرٌ أو إبل) في أيام عيد الأضحى (10–13 ذي الحجة). وهي سنة مؤكدة لمن استطاع، إحياءً لذكرى استعداد إبراهيم لذبح ابنه إسماعيل طاعةً لله. وتُقسم ثلاثًا: للبيت، وللأقارب والأصدقاء، وللفقراء.",
    keywords: ["udhiyyah", "eid sacrifice", "الأضحية", "qurbani", "sacrifice animal", "ibrahim sacrifice", "eid al-adha sacrifice"],
  },
  {
    id: "kb69",
    category: "hajj",
    question: "What is Tawaf al-Ifadah?",
    arabicQuestion: "مَا هُوَ طَوَافُ الإِفَاضَة؟",
    answer:
      "Tawaf al-Ifadah is the main obligatory Tawaf of Hajj, performed on the day of Eid al-Adha (10th of Dhul-Hijjah) or thereafter, after the standing at Arafah and the night at Muzdalifah. It is one of the pillars of Hajj, and without it Hajj is not complete. The pilgrim also performs Sa'i afterwards if doing Hajj al-Tamattu or Ifrad without prior Sa'i.",
      arabicAnswer:
        "طواف الإفادة هو الطواف الواجب الأعظم في الحج، يُفعل يوم العيد (10 ذي الحجة) أو بعده، بعد الوقوف بعرفة والمبيت بمزدلفة. وهو ركنٌ من أركان الحج لا يتم إلا به. ويسعى الحاج بعده إن كان متمتعًا أو مفردًا لم يسعَ من قبل.",
    keywords: ["tawaf al-ifadah", "طواف الإفاضة", "main tawaf hajj", "pillar of hajj", "ifaadah tawaf", "eid day tawaf"],
  },
  {
    id: "kb70",
    category: "hajj",
    question: "What is Tawaf al-Wada (farewell Tawaf)?",
    arabicQuestion: "مَا هُوَ طَوَافُ الوَدَاع؟",
    answer:
      "Tawaf al-Wada is the farewell circumambulation performed by pilgrims before leaving Makkah at the end of Hajj. The Prophet ﷺ said: 'Let none of you leave until the last thing he does is circumambulate the House.' It is obligatory according to the majority, though menstruating women are exempted.",
      arabicAnswer:
        "طواف الوداع هو طوافُ الوداع يفعله الحجاج قبل مغادرة مكة في نهاية الحج. قال النبي ﷺ: «لا يَنفرنَّ أحدٌ حتى يكون آخر عهده بالبيت». وهو واجبٌ عند الجمهور، إلا الحائض فمعذورة.",
    keywords: ["tawaf al-wada", "farewell tawaf", "طواف الوداع", "leaving makkah", "last tawaf hajj", "farewell circumambulation"],
  },
  {
    id: "kb71",
    category: "hajj",
    question: "What are the types of Hajj (Tamattu, Qiran, Ifrad)?",
    arabicQuestion: "مَا هِيَ أَنْوَاعُ الحَج؟",
    answer:
      "Hajj al-Tamattu: performing Umrah and Hajj in the same journey with two separate Ihrams, requiring a Hady (sacrifice). Hajj al-Qiran: entering Ihram for both Umrah and Hajj together, also requiring a Hady. Hajj al-Ifrad: entering Ihram for Hajj only, with no Hady required. Tamattu is what the Prophet ﷺ performed and recommended for his companions.",
      arabicAnswer:
        "حج التمتع: أداء العمرة والحج في سفرٍ واحدٍ بإحرامين منفصلين، ويوجب الهدي. حج القِران: الإحرام بالعمرة والحج معًا، ويوجب الهدي. حج الإفراد: الإحرام بالحج فقط، ولا هدي فيه. والتمتع هو الذي فعله النبي ﷺ وأمر به أصحابه.",
    keywords: ["types of hajj", "tamattu", "qiran", "ifrad", "أنواع الحج", "hajj tamattu", "hajj qiran", "hajj ifrad", "hady sacrifice"],
  },
  {
    id: "kb72",
    category: "hajj",
    question: "What are the prohibitions of Ihram?",
    arabicQuestion: "مَا هِيَ مَحْظُورَاتُ الإِحْرَام؟",
    answer:
      "While in Ihram, the pilgrim is prohibited from: cutting hair or nails; using perfume; hunting; sexual relations and what leads to them; marriage contracts; and for men specifically, wearing stitched clothing and covering the head. For women, covering the face with the niqab is prohibited. Violations require a fidyah (feeding, fasting, or sacrificing) depending on the act.",
      arabicAnswer:
        "يحرم على المحرم: أخذ الشعر أو الأظفار؛ واستعمال الطيب؛ والصيد؛ والجماع وما يفضي إليه؛ وعقد النكاح؛ وعلى الرجل خاصة لبس المخيط وتغطية الرأس. وعلى المرأة تغطية الوجه بالنقاب. والمخالفات توجب فديةً (إطعامٌ أو صيامٌ أو ذبح) بحسب الفعل.",
    keywords: ["ihram prohibitions", "محظورات الإحرام", "ihram restrictions", "cutting hair ihram", "perfume ihram", "hunting ihram", "stitched clothing"],
  },
  {
    id: "kb73",
    category: "hajj",
    question: "What is the Day of Tarwiyah (8th Dhul-Hijjah)?",
    arabicQuestion: "مَا هُوَ يَوْمُ التَّرْوِيَة؟",
    answer:
      "The Day of Tarwiyah is the 8th of Dhul-Hijjah, when pilgrims in Hajj al-Tamattu enter Ihram for Hajj and proceed to Mina. They pray Dhuhr, Asr, Maghrib, Isha, and Fajr, shortening the four-rak'ah prayers but not combining them (per the majority). The name 'Tarwiyah' (watering) refers to the pilgrims preparing their water for the days ahead.",
      arabicAnswer:
        "يوم التروية هو الثامن من ذي الحجة، يُحرم فيه حجاج التمتع للحج ويتوجهون إلى منى. يصلون الظهر والعصر والمغرب والعشاء والفجر، يقصرون الرباعية دون جمعٍ (عند الجمهور). وسُمي بـ«التروية» لأنهم كانوا يَرُون الماء لأيام الحج.",
    keywords: ["day of tarwiyah", "yawm tarwiyah", "يوم التروية", "8 dhul hijjah", "going to mina", "hajj preparation"],
  },
  {
    id: "kb74",
    category: "hajj",
    question: "What is the reward of an accepted Hajj?",
    arabicQuestion: "مَا أَجْرُ الحَجِّ المَبْرُور؟",
    answer:
      "The Prophet ﷺ said: 'Whoever performs Hajj for the sake of Allah and does not utter obscenity or commit evil, returns as free of sin as the day his mother gave birth to him.' He also said: 'An accepted Hajj has no reward except Paradise.' An accepted Hajj (mabrur) is one performed sincerely, with halal wealth, and according to the Sunnah.",
      arabicAnswer:
        "قال النبي ﷺ: «من حجَّ لله فلم يَرفُث ولم يَفسُق رجع كيوم ولدته أمه». وقال: «والحج المبرور ليس له جزاءٌ إلا الجنة». والحج المبرور ما كان خالصًا بمالٍ حلالٍ وفق السنة.",
    keywords: ["reward of hajj", "hajj mabrur", "accepted hajj", "أجر الحج المبرور", "paradise hajj", "sins forgiven hajj", "free of sin"],
  },

  // ===================== UMRAH =====================
  {
    id: "kb75",
    category: "umrah",
    question: "What is Umrah?",
    arabicQuestion: "مَا هِيَ العُمْرَة؟",
    answer:
      "Umrah is the lesser pilgrimage to Makkah, consisting of Ihram, Tawaf, Sa'i, and shaving or trimming the hair. Unlike Hajj, it can be performed at any time of year and is shorter. The Prophet ﷺ said: 'Umrah is an expiation for the sins committed between it and the previous one.'",
      arabicAnswer:
        "العمرة هي الزيارة الأصغر لمكة، تتألف من الإحرام والطواف والسعي وحلق أو تقصير الشعر. وخلافًا للحج، تُفعل في أي وقتٍ من السنة وهي أقصر. قال النبي ﷺ: «العمرة إلى العمرة كفارةٌ لما بينهما».",
    keywords: ["umrah", "minor pilgrimage", "العمرة", "umra", "lesser pilgrimage", "tawaf sa'i umrah", "any time of year"],
  },
  {
    id: "kb76",
    category: "umrah",
    question: "Is Umrah obligatory?",
    arabicQuestion: "هَلِ العُمْرَةُ وَاجِبَة؟",
    answer:
      "Scholars differ on whether Umrah is obligatory. The majority (including the Hanafi, Maliki, and Hanbali schools in their main view) hold it is a Sunnah mu'akkadah, obligatory once in a lifetime like Hajj for those able. The Shafi'i school and others consider it a Sunnah, not a fard. All agree on its great virtue.",
      arabicAnswer:
        "اختلف العلماء في وجوب العمرة. والجمهور (الحنفية والمالكية والحنابلة في ظاهر مذهبهم) على أنها سنة مؤكدة، وواجبةٌ مرةً في العمر كالحج لمن استطاع. والشافعية وغيرهم يرونها سنةً غير واجبة. ومتفقون على عظيم فضلها.",
    keywords: ["is umrah obligatory", "umrah obligation", "هل العمرة واجبة", "umrah fard", "umrah sunnah", "scholars differ umrah"],
  },
  {
    id: "kb77",
    category: "umrah",
    question: "How do you perform Umrah?",
    arabicQuestion: "كَيْفَ تُؤَدَّى العُمْرَة؟",
    answer:
      "Enter Ihram at the Miqat with the intention of Umrah and recite the Talbiyah. Upon reaching Makkah, perform Tawaf of the Ka'bah seven times, pray two rak'ahs behind Maqam Ibrahim, drink from Zamzam, then perform Sa'i between Safa and Marwah seven times. Finally, men shave the head (halq) or trim the hair (taqsir); women cut a fingertip-length of hair, completing Umrah and exiting Ihram.",
      arabicAnswer:
        "يُحرم من الميقات بنية العمرة ويُلبي. وعند مكة يطوف بالكعبة سبعًا، ويُصلّي ركعتين خلف مقام إبراهيم، ويشرب من زمزم، ثم يسعى بين الصفا والمروة سبعًا. وأخيرًا يحلق الرجل رأسه أو يُقصّر، وتُقصّر المرأة من أطراف شعرها قدر أنملة، فيتم عُمرته ويُحِل.",
    keywords: ["how to perform umrah", "umrah steps", "كيفية العمرة", "umrah procedure", "ihram tawaf sai", "shaving head umrah", "talbiyah"],
  },
  {
    id: "kb78",
    category: "umrah",
    question: "When can Umrah be performed?",
    arabicQuestion: "مَتَى يُمْكِنُ أَدَاءُ العُمْرَة؟",
    answer:
      "Umrah can be performed at any time of the year. However, the most virtuous time is during Ramadan, as the Prophet ﷺ said: 'Umrah performed in Ramadan is equal to Hajj (in reward).' Scholars note that if Hajj is being performed in the months of Hajj, Umrah of Tamattu is performed first as part of the Hajj rites.",
      arabicAnswer:
        "تُفعل العمرة في أي وقتٍ من السنة. ولكن أفضل أوقاتها في رمضان، فقد قال النبي ﷺ: «عمرةٌ في رمضان تعدل حجة». ويُنبَّه إلى أنه إن كان الحج في أشهره فإن عمرة التمتع تُفعل أولًا ضمن مناسك الحج.",
    keywords: ["when to do umrah", "umrah timing", "متى العمرة", "umrah ramadan", "any time umrah", "umrah ramadan reward"],
  },
  {
    id: "kb79",
    category: "umrah",
    question: "What is the reward of Umrah in Ramadan?",
    arabicQuestion: "مَا أَجْرُ العُمْرَةِ فِي رَمَضَان؟",
    answer:
      "The Prophet ﷺ said to Umm Salamah: 'O Umm Salamah, when Ramadan comes, perform Umrah in it, for Umrah in Ramadan is equal to Hajj (with me).' In another narration: 'equal to Hajj performed with me.' This is in reward, not in fulfilling the obligation of Hajj.",
      arabicAnswer:
        "قال النبي ﷺ لأم سلمة: «يا أم سلمة إذا جاء رمضان فاعتمري فيه، فإن عمرةً في رمضان تعدل حجة». وفي رواية: «تعدل حجةً معي». وهذا في الأجر لا في سقوط فريضة الحج.",
    keywords: ["umrah in ramadan", "umrah ramadan reward", "العمرة في رمضان", "equal to hajj", "umm salamah hadith", "ramadan umrah virtue"],
  },
  {
    id: "kb80",
    category: "umrah",
    question: "What is the difference between Hajj and Umrah?",
    arabicQuestion: "مَا الفَرْقُ بَيْنَ الحَجِّ وَالعُمْرَة؟",
    answer:
      "Hajj is obligatory, time-specific (the months of Hajj), includes standing at Arafah, Muzdalifah, Mina, and stoning the Jamarat, and is the fifth pillar of Islam. Umrah is shorter, can be performed any time of year, consists only of Ihram, Tawaf, Sa'i, and shaving/trimming hair, and most scholars hold it is a Sunnah. Umrah can be performed multiple times; Hajj is obligatory once in a lifetime.",
      arabicAnswer:
        "الحج واجبٌ ومحددٌ بزمنٍ (أشهر الحج)، يشمل الوقوف بعرفة ومزدلفة ومنى ورمي الجمرات، وهو الركن الخامس من الإسلام. والعمرة أقصر، تُفعل في أي وقت، وتتألف من الإحرام والطواف والسعي والحلق أو التقصير فقط، وأكثر العلماء على أنها سنة. وتُفعل العمرة مرات، والحج مرةً في العمر.",
    keywords: ["hajj vs umrah", "difference hajj umrah", "الفرق بين الحج والعمرة", "hajj obligatory umrah sunnah", "arafah hajj", "timing hajj"],
  },
  {
    id: "kb81",
    category: "umrah",
    question: "Can Umrah be performed multiple times?",
    arabicQuestion: "هَلْ يَجُوزُ أَدَاءُ العُمْرَةِ مِرَارًا؟",
    answer:
      "Yes, Umrah may be performed multiple times throughout one's life, and each is a means of expiating sins and drawing closer to Allah. The Prophet ﷺ himself performed four Umrahs. Some scholars recommend performing Umrah from the Tan'im mosque (Masjid Aisha) for those in Makkah who wish to perform another Umrah.",
      arabicAnswer:
        "نعم، يجوز أداء العمرة مراتٍ في العمر، وكل واحدةٍ كفارةٌ للذنوب وقربةٌ إلى الله. وقد اعتمر النبي ﷺ أربع عُمَر. ويستحب بعض العلماء لمن أراد عمرةً أخرى من أهل مكة أن يُحرم من مسجد التنعيم (مسجد عائشة).",
    keywords: ["multiple umrah", "repeated umrah", "تكرار العمرة", "umrah from tanim", "masjid aisha umrah", "umrah more than once"],
  },

  // ===================== AQEEDAH =====================
  {
    id: "kb82",
    category: "aqeedah",
    question: "What is Tawhid (Oneness of Allah)?",
    arabicQuestion: "مَا هُوَ التَّوْحِيد؟",
    answer:
      "Tawhid is to affirm the absolute oneness of Allah in His lordship, His worship, and His names and attributes. It is the foundation of the Islamic faith, the message of every prophet, and the purpose of creation. Allah says: 'And I did not create the jinn and mankind except to worship Me.'",
      arabicAnswer:
        "التوحيد هو إفراد الله بالوحدانية في ربوبيته وألوهيته وأسمائه وصفاته. وهو أساس العقيدة الإسلامية، ورسالة كل نبي، وغرض الخلق. قال تعالى: «وَمَا خَلَقْتُ الْجِنَّ وَالْإِنسَ إِلَّا لِيَعْبُدُونِ».",
    keywords: ["tawhid", "oneness of allah", "التوحيد", "monotheism", "islamic creed", "foundation of faith", "worship allah"],
  },
  {
    id: "kb83",
    category: "aqeedah",
    question: "What are the three categories of Tawhid?",
    arabicQuestion: "مَا هِيَ أَقْسَامُ التَّوْحِيدِ الثَّلَاثَة؟",
    answer:
      "Scholars divide Tawhid into three: Tawhid al-Rububiyyah (oneness of lordship — Allah alone creates, sustains, and controls all things); Tawhid al-Uluhiyyah (oneness of worship — Allah alone is worthy of worship); and Tawhid al-Asma wa al-Sifat (oneness of names and attributes — affirming Allah's names and attributes as He and His Messenger described them, without distortion or comparison).",
      arabicAnswer:
        "يقسّم العلماء التوحيد ثلاثة أقسام: توحيد الربوبية (إفراد الله بالخلق والرزق والتدبير)؛ وتوحيد الألوهية (إفراد الله بالعبادة)؛ وتوحيد الأسماء والصفات (إثبات ما أثبته الله ورسوله من الأسماء والصفات بلا تحريفٍ ولا تعطيلٍ ولا تكييفٍ ولا تمثيل).",
    keywords: ["three categories of tawhid", "أقسام التوحيد", "rububiyyah", "uluhiyyah", "asma wa sifat", "tawhid types", "categories of monotheism"],
  },
  {
    id: "kb84",
    category: "aqeedah",
    question: "What is Tawhid al-Rububiyyah?",
    arabicQuestion: "مَا هُوَ تَوْحِيدُ الرُّبُوبِيَّة؟",
    answer:
      "Tawhid al-Rububiyyah is the belief that Allah alone is the Creator, Sustainer, Owner, and Disposer of all affairs. He alone gives life and death, provides sustenance, and controls everything in existence. Even the pre-Islamic Arabs affirmed this, but it does not alone make one a Muslim without Tawhid al-Uluhiyyah.",
      arabicAnswer:
        "توحيد الربوبية هو الإيمان بأن الله وحده هو الخالق الرازق المالك المدبّر لكل شيء. هو وحده يُحيي ويُميت ويَرزق ويَتصرف في الوجود كله. وقد أقرّ به العرب قبل الإسلام، ولكنه وحده لا يُدخل في الإسلام إلا بتوحيد الألوهية.",
    keywords: ["tawhid al-rububiyyah", "توحيد الربوبية", "oneness of lordship", "allah creator", "allah sustainer", "allah disposer"],
  },
  {
    id: "kb85",
    category: "aqeedah",
    question: "What is Tawhid al-Uluhiyyah?",
    arabicQuestion: "مَا هُوَ تَوْحِيدُ الأُلُوهِيَّة؟",
    answer:
      "Tawhid al-Uluhiyyah (also called Tawhid al-Ibadah) is to single out Allah alone for all acts of worship — prayer, supplication, sacrifice, vows, hope, fear, reliance, love, and all other forms of worship. It is the category the messengers primarily called to, and where their people most often opposed them. The Shahadah 'La ilaha illa Allah' is its core statement.",
      arabicAnswer:
        "توحيد الألوهية (وتوحيد العبادة) هو إفراد الله بجميع العبادات: الصلاة، والدعاء، والذبح، والنذر، والرجاء، والخوف، والتوكل، والمحبة، وغيرها من العبادات. وهو القسم الذي دعت إليه الرسل أساسًا، وفيه خُولِف قومُهم. وكلمة التوحيد «لا إله إلا الله» هي صراحته.",
    keywords: ["tawhid al-uluhiyyah", "توحيد الألوهية", "tawhid al-ibadah", "oneness of worship", "worship allah alone", "shahadah meaning", "monotheism worship"],
  },
  {
    id: "kb86",
    category: "aqeedah",
    question: "What is Tawhid al-Asma wa al-Sifat?",
    arabicQuestion: "مَا هُوَ تَوْحِيدُ الأَسْمَاءِ وَالصِّفَات؟",
    answer:
      "Tawhid al-Asma wa al-Sifat is to affirm for Allah the names and attributes He affirmed for Himself and His Messenger affirmed for Him, without distortion (tahrif), denial (ta'til), asking how (takayyuf), or likening Him to creation (tamthil). Allah says: 'There is nothing like unto Him, and He is the All-Hearing, the All-Seeing.'",
      arabicAnswer:
        "توحيد الأسماء والصفات هو إثبات ما أثبته الله لنفسه وأثبته له رسوله من الأسماء والصفات، بلا تحريفٍ ولا تعطيلٍ ولا تكييفٍ ولا تمثيل. قال تعالى: «لَيْسَ كَمِثْلِهِ شَيْءٌ وَهُوَ السَّمِيعُ الْبَصِيرُ».",
    keywords: ["tawhid al-asma wa al-sifat", "توحيد الأسماء والصفات", "names and attributes of allah", "tahrif", "tatil", "tamthil", "nothing like unto him"],
  },
  {
    id: "kb87",
    category: "aqeedah",
    question: "What is Shirk (polytheism)?",
    arabicQuestion: "مَا هُوَ الشِّرْك؟",
    answer:
      "Shirk is to associate partners with Allah in any of the categories of Tawhid — in lordship, worship, or names and attributes. It is the greatest sin and the only sin Allah does not forgive if one dies upon it. Allah says: 'Verily, Allah does not forgive that partners be associated with Him, but He forgives other than that to whom He wills.'",
      arabicAnswer:
        "الشرك هو أن يجعل لله شريكًا في شيءٍ من أقسام التوحيد: ربوبيته أو ألوهيته أو أسمائه وصفاته. وهو أعظم الذنوب، والذنب الوحيد الذي لا يغفره الله إن مات صاحبه عليه. قال تعالى: «إِنَّ اللَّهَ لَا يَغْفِرُ أَن يُشْرَكَ بِهِ وَيَغْفِرُ مَا دُونَ ذَٰلِكَ لِمَن يَشَاءُ».",
    keywords: ["shirk", "polytheism", "الشرك", "associating partners", "greatest sin", "unforgivable sin", "idolatry"],
  },
  {
    id: "kb88",
    category: "aqeedah",
    question: "What are the types of Shirk?",
    arabicQuestion: "مَا هِيَ أَنْوَاعُ الشِّرْك؟",
    answer:
      "Shirk is of two main types: Shirk al-Akbar (major), which takes one out of Islam and is eternal in Hell if unrepented; and Shirk al-Asghar (minor), which does not take one out of Islam but is a major sin and may lead to major shirk. Some scholars add a third: Shirk al-Khafi (hidden shirk), which includes showing off (riya) in worship.",
      arabicAnswer:
        "الشرك نوعان: الشرك الأكبر، يُخرج من الإسلام ويُخلّد في النار إن مات صاحبه عليه بلا توبة؛ والشرك الأصغر، لا يُخرج من الإسلام لكنه من الكبائر وقد يُفضي إلى الأكبر. ويزيد بعض العلماء قسمًا ثالثًا: الشرك الخفي، كالرياء في العبادة.",
    keywords: ["types of shirk", "أنواع الشرك", "shirk akbar", "shirk asghar", "shirk khafi", "major shirk", "minor shirk", "hidden shirk"],
  },
  {
    id: "kb89",
    category: "aqeedah",
    question: "What is Shirk al-Akbar (major shirk)?",
    arabicQuestion: "مَا هُوَ الشِّرْكُ الأَكْبَر؟",
    answer:
      "Shirk al-Akbar is to direct any act of worship — such as prayer, supplication, sacrifice, vows, or reliance — to other than Allah. Examples include praying to the dead, seeking help from saints, sacrificing for jinn or idols, and ruling by other than what Allah revealed out of belief in its legitimacy. It nullifies one's Islam and is unforgivable if one dies upon it.",
      arabicAnswer:
        "الشرك الأكبر هو صرف شيءٍ من العبادة لغير الله: كالصلاة، والدعاء، والذبح، والنذر، والتوكل. ومن أمثلته: الدعاء للأموات، والاستغاثة بالأولياء، والذبح للجن والأصنام، والحكم بغير ما أنزل الله معتقدًا حِلَّه. وهو يُبطل الإسلام ولا يُغفر إن مات عليه صاحبه.",
    keywords: ["major shirk", "shirk akbar", "الشرك الأكبر", "worshipping other than allah", "praying to dead", "saint worship", "nullifies islam"],
  },
  {
    id: "kb90",
    category: "aqeedah",
    question: "What is Shirk al-Asghar (minor shirk)?",
    arabicQuestion: "مَا هُوَ الشِّرْكُ الأَصْغَر؟",
    answer:
      "Shirk al-Asghar includes acts like showing off (riya) in worship, swearing by other than Allah, and minor statements of shirk that do not reach the level of major shirk. The Prophet ﷺ said: 'The thing I fear most for you is minor shirk,' and when asked what it was, he said: 'Showing off (riya).' It does not take one out of Islam but is a grave sin.",
      arabicAnswer:
        "الشرك الأصغر يشمل الرياء في العبادة، والحلف بغير الله، وصغار الشرك التي لا تبلغ الأكبر. قال النبي ﷺ: «أخوف ما أخاف عليكم الشرك الأصغر»، وسُئل عنه فقال: «الرياء». وهو لا يُخرج من الإسلام ولكنه إثمٌ عظيم.",
    keywords: ["minor shirk", "shirk asghar", "الشرك الأصغر", "riya", "showing off", "swearing by other than allah", " ostentatious worship"],
  },
  {
    id: "kb91",
    category: "aqeedah",
    question: "What is Bid'ah (innovation in religion)?",
    arabicQuestion: "مَا هِيَ البِدْعَة؟",
    answer:
      "Bid'ah is any newly invented matter in the religion that has no basis in the Qur'an, Sunnah, or the practice of the companions. The Prophet ﷺ said: 'Whoever introduces into this affair of ours something that does not belong to it, it is rejected.' He also said: 'Every innovation is misguidance.' Bid'ah is opposed to following the Sunnah.",
      arabicAnswer:
        "البدعة هي كل محدثةٍ في الدين ليس لها أصلٌ في الكتاب أو السنة أو عمل الصحابة. قال النبي ﷺ: «من أحدث في أمرنا هذا ما ليس منه فهو ردّ». وقال: «كل بدعةٍ ضلالة». وهي مضادّةٌ لاتباع السنة.",
    keywords: ["bidah", "innovation in religion", "البدعة", "religious innovation", "invented matters", "every innovation is misguidance", "rejected innovation"],
  },
  {
    id: "kb92",
    category: "aqeedah",
    question: "What is Nifaq (hypocrisy)?",
    arabicQuestion: "مَا هُوَ النِّفَاق؟",
    answer:
      "Nifaq is to outwardly display Islam while inwardly concealing disbelief. The hypocrites (munafiqun) are mentioned in the Qur'an as being in the lowest depths of the Fire. Hypocrisy is of two types: major (belief-based, takes one out of Islam) and minor (action-based, such as lying, breaking promises, and betraying trust — does not take one out of Islam but is a grave sin).",
      arabicAnswer:
        "النفاق هو إظهار الإسلام وإبطان الكفر. وقد ذُكر المنافقون في القرآن بأنهم في الدرك الأسفل من النار. وهو نوعان: أكبر (اعتقادي، يُخرج من الإسلام)؛ وأصغر (عملي، كالكذب وخُلف الوعد وخيانة الأمانة، لا يُخرج من الإسلام ولكنه إثمٌ عظيم).",
    keywords: ["nifaq", "hypocrisy", "النفاق", "munafiq", "hypocrite", "major hypocrisy", "minor hypocrisy", "lowest of fire"],
  },
  {
    id: "kb93",
    category: "aqeedah",
    question: "What is Kufr (disbelief)?",
    arabicQuestion: "مَا هُوَ الكُفْر؟",
    answer:
      "Kufr is to disbelieve in Allah, His Messenger, or any part of the religion that is necessarily known. It is of types: kufr al-juhud (denial), kufr al-inkar (rejection), kufr al-kufr (lesser ingratitude, like rejecting a blessing), and kufr shakk (doubt). Major kufr takes one out of Islam, while lesser kufr (like the ingratitude of sins) does not, as in 'whoever does not judge by what Allah revealed, such are the disbelievers.'",
      arabicAnswer:
        "الكفر هو الجحد بالله أو برسوله أو بشيءٍ معلومٍ من الدين بالضرورة. وهو أقسام: كفر الجحود، وكفر الإنكار، وكفر النعمة الأصغر، وكفر الشك. فالكفر الأكبر يُخرج من الإسلام، أما الأصغر ككفر النعمة بالمعاصي فلا، كما في قوله: «وَمَن لَّمْ يَحْكُم بِمَا أَنزَلَ اللَّهُ فَأُولَٰئِكَ هُمُ الْكَافِرُونَ».",
    keywords: ["kufr", "disbelief", "الكفر", "kafir", "types of kufr", "kufr juhud", "kufr inkar", "rejecting faith"],
  },
  {
    id: "kb94",
    category: "aqeedah",
    question: "What is Iman (faith)?",
    arabicQuestion: "مَا هُوَ الإِيمَان؟",
    answer:
      "Iman is belief in the heart, expression by the tongue, and action by the limbs; it increases with obedience and decreases with sin. It comprises belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree (qadar), both the good and the bad of it. The Prophet ﷺ defined it in the Hadith of Jibril.",
      arabicAnswer:
        "الإيمان قولٌ باللسان وعملٌ بالأركان وتصديقٌ بالقلب، يزيد بالطاعة وينقص بالمعصية. ويشمل الإيمان بالله وملائكته وكتبه ورسله واليوم الآخر والقدر خيره وشره. وقد عرّفه النبي ﷺ في حديث جبريل.",
    keywords: ["iman", "faith", "الإيمان", "belief heart tongue limbs", "increases decreases", "six pillars iman", "definition of faith"],
  },
  {
    id: "kb95",
    category: "aqeedah",
    question: "What is Qadar (divine decree)?",
    arabicQuestion: "مَا هُوَ القَدَر؟",
    answer:
      "Qadar is Allah's predestination of all things — good and bad — that occur in existence, in His eternal knowledge, written before creation. Belief in Qadar is the sixth pillar of Iman, and includes: knowledge that Allah knows all, the written record, Allah's will, the creation of all things, and that everything occurs by His decree. The Prophet ﷺ said: 'No slave truly believes until he believes in Qadar.'",
      arabicAnswer:
        "القدر هو تقدير الله لكل شيءٍ خيره وشره الواقع في الوجود، في علمه الأزلي المكتوب قبل الخلق. والإيمان بالقدر هو السادس من أركان الإيمان، ويتضمن: العلم بأن الله يعلم كل شيء، والكتابة، ومشيئة الله، وخلق كل شيء، ووقوع كل شيءٍ بتقديره. قال النبي ﷺ: «لا يؤمن عبدٌ حتى يؤمن بالقدر».",
    keywords: ["qadar", "divine decree", "القدر", "predestination", "preordainment", "sixth pillar iman", "fate", "allah's will"],
  },
  {
    id: "kb96",
    category: "aqeedah",
    question: "What is the meaning of 'La ilaha illa Allah'?",
    arabicQuestion: "مَا مَعْنَى لَا إِلَهَ إِلَّا الله؟",
    answer:
      "La ilaha illa Allah means 'There is no deity worthy of worship except Allah.' It comprises two parts: negation (la ilaha) — rejecting all false gods and all worship directed to other than Allah; and affirmation (illa Allah) — affirming that Allah alone is the true deity worthy of all worship. It is the key to entering Islam and requires knowledge, certainty, sincerity, truthfulness, love, submission, and acceptance.",
      arabicAnswer:
        "«لا إله إلا الله» معناها: لا معبود بحقٍ إلا الله. وتتألف من شقين: النفي (لا إله) ينفي كل ما يُعبد من دون الله؛ والإثبات (إلا الله) يُثبت أن الله وحده هو المعبود الحق. وهي مفتاح دخول الإسلام، وتفتقر إلى العلم واليقين والإخلاص والصدق والمحبة والانقياد والقبول.",
    keywords: ["la ilaha illa allah", "shahadah meaning", "لا إله إلا الله", "kalimah", "testimony of faith", "conditions of shahadah", "no god but allah"],
  },

  // ===================== PROPHETS =====================
  {
    id: "kb97",
    category: "prophets",
    question: "Who was Prophet Adam (peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ آدَمُ عَلَيْهِ السَّلَام؟",
    answer:
      "Adam was the first human and the first prophet, created by Allah from clay and honored above the angels by being taught the names of all things. Allah commanded the angels to prostrate to him; all did except Iblis (Satan), who was cursed. He and his wife Hawwa (Eve) dwelt in Paradise, were tempted, descended to Earth, and Adam repented and was forgiven.",
      arabicAnswer:
        "آدم أول البشر وأول الأنبياء، خلقه الله من طينٍ وكرّمه على الملائكة بتعليمه الأسماء كلها. وأمر الله الملائكة بالسجود له، فسجدوا إلا إبليس كان من الكافرين. وسكن هو وزوجه حواء الجنة، فأغواهما الشيطان، ثم هبطا إلى الأرض، فتاب آدم فتاب الله عليه.",
    keywords: ["adam", "prophet adam", "نبي آدم", "first human", "first prophet", "hawwa", "eve", "clay creation", "angels prostration", "iblis refused"],
  },
  {
    id: "kb98",
    category: "prophets",
    question: "Who was Prophet Nuh (Noah, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ نُوحٌ عَلَيْهِ السَّلَام؟",
    answer:
      "Nuh was among the first messengers after Adam, who called his people to Tawhid for 950 years but was mostly rejected. Allah commanded him to build an Ark, and a great flood destroyed the disbelievers while he and the believers with the animals were saved. He is called 'the grateful servant' and is one of the Ulul-'Azm (the five great messengers of firm resolve).",
      arabicAnswer:
        "نوحٌ من أول الرسل بعد آدم، دعا قومه إلى التوحيد 950 سنةً فأكثرهم رفض. فأمره الله ببناء السفينة، فأغرق الطوفان الكافرين ونجاه والمؤمنون معه ومعهم الحيوانات. ويُلقّب بـ«العبد الشكور»، وهو من أولي العزم الخمسة.",
    keywords: ["nuh", "noah", "نبي نوح", "the ark", "great flood", "950 years", "ulul azm", "grateful servant", "noah's ark"],
  },
  {
    id: "kb99",
    category: "prophets",
    question: "Who was Prophet Ibrahim (Abraham, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ إِبْرَاهِيمُ عَلَيْهِ السَّلَام؟",
    answer:
      "Ibrahim is the patriarch of the prophets, called Khalil Allah (the intimate friend of Allah) and Abu al-Anbiya (father of the prophets). He smashed his people's idols, was thrown into the fire by Nimrod and saved by Allah, migrated to the Levant, built the Ka'bah with his son Ismail, and was tested with the command to sacrifice Ismail. He is the leader of the Hanifs (those of pure monotheism).",
      arabicAnswer:
        "إبراهيم أبو الأنبياء، يُلقّب بـ«خليل الله» و«أبي الأنبياء». حطّم أصنام قومه، فألقاه نمرود في النار فنجّاه الله، وهاجر إلى الشام، وبنى الكعبة مع ابنه إسماعيل، واختُبر بذبح ابنه فاستسلم، ففداه الله بذبحٍ عظيم. وهو إمام الحنفاء.",
    keywords: ["ibrahim", "abraham", "نبي إبراهيم", "khalil allah", "friend of allah", "idols smashed", "fire of nimrod", "kaaba builder", "sacrifice ismail", "hanif"],
  },
  {
    id: "kb100",
    category: "prophets",
    question: "Who was Prophet Ismail (Ishmael, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ إِسْمَاعِيلُ عَلَيْهِ السَّلَام؟",
    answer:
      "Ismail was the first son of Ibrahim, born to Hajar. He and his father built the Ka'bah and he was the one Allah tested Ibrahim to sacrifice, which he submitted to willingly before Allah ransomed him with a great ram. He settled in Makkah, and the well of Zamzam sprang forth for him as a child. He is an ancestor of Prophet Muhammad ﷺ.",
      arabicAnswer:
        "إسماعيل الابن البكر لإبراهيم من هاجر. بنى مع أبيه الكعبة، وهو الذي اختُبر إبراهيم بذبحه فاستسلم قبل أن يفديه الله بذبحٍ عظيم. استقر في مكة، وفجرت له زمزم صبيًا. وهو من آباء النبي محمد ﷺ.",
    keywords: ["ismail", "ishmael", "نبي إسماعيل", "son of ibrahim", "hajar", "zamzam", "sacrifice", "kaaba builder", "ancestor of prophet", "makkah"],
  },
  {
    id: "kb101",
    category: "prophets",
    question: "Who was Prophet Musa (Moses, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ مُوسَى عَلَيْهِ السَّلَام؟",
    answer:
      "Musa was sent to Pharaoh (Fir'awn) and the Children of Israel, one of the Ulul-'Azm messengers. Allah saved him as a baby, raised him in Pharaoh's household, spoke to him directly on Mount Sinai, and gave him the Torah. He led the Children of Israel out of Egypt, parted the sea, and witnessed the destruction of Pharaoh. He is the most-mentioned prophet in the Qur'an.",
      arabicAnswer:
        "موسى أُرسل إلى فرعون وبني إسرائيل، من أولي العزم. نجّاه الله صبيًا، ونشأ في قصر فرعون، وكلمه الله تجاهًا في طور سيناء وأعطاه التوراة. أخرج بني إسرائيل من مصر، وفلق البحر، وشاهد غرق فرعون. وهو أكثر الأنبياء ذكرًا في القرآن.",
    keywords: ["musa", "moses", "نبي موسى", "pharaoh", "firawn", "torah", "parting sea", "mount sinai", "children of israel", "ulul azm"],
  },
  {
    id: "kb102",
    category: "prophets",
    question: "Who was Prophet Isa (Jesus, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ عِيسَى عَلَيْهِ السَّلَام؟",
    answer:
      "Isa was born miraculously to the virgin Maryam (Mary) without a father, by Allah's word 'Be.' He was given the Injil (Gospel), performed miracles by Allah's permission — healing the sick, raising the dead, breathing life into clay birds — and was raised to Allah rather than being crucified. He will return near the end of times to defeat the Antichrist (Dajjal) and establish justice.",
      arabicAnswer:
        "عيسى وُلد معجزةً من مريم العذراء بلا أبٍ، بكلمة الله «كُن». وأُعطي الإنجيل، وأجرى الله على يديه المعجزات: شفاء المرضى، وإحياء الموتى، ونفخ الروح في طيرٍ من طين، ورُفع إلى الله ولم يُصلب. وسيرجع آخر الزمان ليقتل الدجال ويُقيم العدل.",
    keywords: ["isa", "jesus", "نبي عيسى", "maryam", "mary", "injil", "gospel", "miracles", "raised to allah", "second coming", "dajjal", "born without father"],
  },
  {
    id: "kb103",
    category: "prophets",
    question: "Who was Prophet Muhammad ﷺ?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ مُحَمَّدٌ ﷺ؟",
    answer:
      "Muhammad ﷺ is the final prophet and messenger of Allah, born in Makkah in 570 CE (the Year of the Elephant) to the tribe of Quraysh. He received revelation at age 40 in the Cave of Hira, called to Tawhid for 13 years in Makkah, migrated to Madinah in 622 CE, and established the Islamic state. He died in 632 CE in Madinah, leaving a complete religion sealed with his prophethood.",
      arabicAnswer:
        "محمد ﷺ خاتم الأنبياء والمرسلين، وُلد في مكة عام 570 م (عام الفيل) من قبيلة قريش. نزل عليه الوحي وعمره أربعون في غار حراء، ودعا إلى التوحيد 13 سنةً في مكة، ثم هاجر إلى المدينة عام 622 م، وأسس الدولة الإسلامية. توفي عام 632 م بالمدينة، تاركًا دينًا كاملًا خُتمت به النبوة.",
    keywords: ["muhammad", "prophet muhammad", "نبي محمد", "final prophet", "seal of prophets", "quraysh", "makkah", "madinah", "hira", "seal of prophethood"],
  },
  {
    id: "kb104",
    category: "prophets",
    question: "How many prophets are mentioned in the Qur'an?",
    arabicQuestion: "كَمْ عَدَدُ الأَنْبِيَاءِ المَذْكُورِينَ فِي القُرْآن؟",
    answer:
      "Twenty-five prophets are mentioned by name in the Qur'an: Adam, Idris, Nuh, Hud, Salih, Ibrahim, Lut, Ismail, Ishaq, Yaqub, Yusuf, Shu'ayb, Ayyub, Dhul-Kifl, Musa, Harun, Dawud, Sulaiman, Ilyas, al-Yasa, Yunus, Zakariyya, Yahya, Isa, and Muhammad ﷺ. Allah mentions in the Qur'an that He sent messengers not all of whom are named to us.",
      arabicAnswer:
        "ذُكر في القرآن خمسةٌ وعشرون نبيًا بأسمائهم: آدم، وإدريس، ونوح، وهود، وصالح، وإبراهيم، ولوط، وإسماعيل، وإسحاق، ويعقوب، ويوسف، وشعيب، وأيوب، وذا الكفل، وموسى، وهارون، وداود، وسليمان، وإلياس، واليسع، ويونس، وزكريا، ويحيى، وعيسى، ومحمد ﷺ. وقد ذكر الله أنه أرسل رسلًا لم يُسمِّهم لنا.",
    keywords: ["number of prophets", "25 prophets quran", "أنبياء القرآن", "prophets mentioned by name", "prophets in quran", "messengers of allah"],
  },
  {
    id: "kb105",
    category: "prophets",
    question: "Who was Prophet Yusuf (Joseph, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ يُوسُفُ عَلَيْهِ السَّلَام؟",
    answer:
      "Yusuf was the son of Yaqub, thrown into a well by his jealous brothers, sold into slavery in Egypt, falsely accused and imprisoned, then raised by Allah to become the Aziz (minister) of Egypt. His story, told in Surah Yusuf, is called 'the best of stories' and is filled with lessons on patience, chastity, forgiveness, and Allah's subtle care. He was reunited with his father and brothers.",
      arabicAnswer:
        "يوسف بن يعقوب، ألقاه إخوته في غيابة الجُبّ، وبِيع عبدًا في مصر، فأُتُّهم زورًا وسُجن، ثم رفعه الله ليصير عزيز مصر. وقصته في سورة يوسف وُصفت بأنها «أحسن القصص»، مليئةٌ بالعِبَر في الصبر والعفّة والعفو ولطف الله. واجتمع شمله بأبيه وإخوته.",
    keywords: ["yusuf", "joseph", "نبي يوسف", "son of yaqub", "well", "egypt", "aziz", "surah yusuf", "patience", "best of stories"],
  },
  {
    id: "kb106",
    category: "prophets",
    question: "Who was Prophet Dawud (David, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ دَاوُودُ عَلَيْهِ السَّلَام؟",
    answer:
      "Dawud was a prophet and king of the Children of Israel, given the Zabur (Psalms) by Allah. He defeated the giant Jalut (Goliath) as a youth, was granted a beautiful recitation — the mountains and birds joined him in glorification — and was given the gift of softening iron. His kingdom was joined with that of his son Sulaiman, both ruling with justice and great wealth.",
      arabicAnswer:
        "داود نبيٌّ وملك بني إسرائيل، أنزل الله عليه الزبور. قتل الغول جالوت فتىً، وأُوتي تلاوةً حسنة فتسبّح معه الجبال والطير، وأُوتي إلانة الحديد. واجتمع ملكه مع ابنه سليمان، وكلاهما حكم بالعدل وملك ملكًا عظيمًا.",
    keywords: ["dawud", "david", "نبي داوود", "zabur", "psalms", "jalut", "goliath", "iron softened", "mountains birds glorify"],
  },
  {
    id: "kb107",
    category: "prophets",
    question: "Who was Prophet Sulaiman (Solomon, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ سُلَيْمَانُ عَلَيْهِ السَّلَام؟",
    answer:
      "Sulaiman was the son of Dawud, a prophet-king granted a kingdom unlike any other — the wind was subjected to him, jinn and devils worked for him, and he understood the speech of birds and animals. The story of the queen of Sheba (Bilqis) coming to him in submission is famous. He was deeply grateful, judged with wisdom, and is mentioned for his justice.",
      arabicAnswer:
        "سليمان بن داود، نبيٌّ مَلِك، أُوتي ملكًا لم يُؤتَه أحد: سُخّر له الريح، وعمل له الجن والشياطين، وفهم منطق الطير والحيوان. ومشهورٌ قصة ملكة سبأ بلقيس وإتيانها إليه مسلمة. وكان شكورًا، وحكم بالحكمة، وذُكر بعدله.",
    keywords: ["sulaiman", "solomon", "نبي سليمان", "son of dawud", "wind subjected", "jinn workers", "queen of sheba", "bilqis", "speech of birds"],
  },
  {
    id: "kb108",
    category: "prophets",
    question: "Who was Prophet Yunus (Jonah, peace be upon him)?",
    arabicQuestion: "مَنْ هُوَ النَّبِيُّ يُونُسُ عَلَيْهِ السَّلَام؟",
    answer:
      "Yunus was sent to the people of Nineveh; he left them in anger before Allah's permission came, boarded a ship, was thrown into the sea, and swallowed by a great fish (whale). In its belly he called: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.' Allah accepted his repentance, saved him, and his people believed. He is called Dhul-Nun (the man of the fish).",
      arabicAnswer:
        "يونس أُرسل إلى أهل نينوى، فغاضبهم وغادرهم قبل أن يأذن الله، فركب سفينة، فأُلقي في البحر، وابتلعه حوت. فنادى في بطنه: «لَّا إِلَٰهَ إِلَّا أَنتَ سُبْحَانَكَ إِنِّي كُنتُ مِنَ الظَّالِمِينَ». فتاب الله عليه وأنجاه، وآمن قومه. ويُلقّب بذي النون.",
    keywords: ["yunus", "jonah", "نبي يونس", "dhul nun", "the whale", "fish", "nineveh", "dua of yunus", "repentance"],
  },

  // ===================== QURAN =====================
  {
    id: "kb109",
    category: "quran",
    question: "What is the Qur'an?",
    arabicQuestion: "مَا هُوَ القُرْآن؟",
    answer:
      "The Qur'an is the final revealed book of Allah, sent to Prophet Muhammad ﷺ over 23 years through the angel Jibril. It is the literal, uncreated word of Allah, preserved from any alteration, and is the primary source of Islamic law and belief. It consists of 114 surahs, 6,236 verses, and is recited in the original Arabic in every prayer.",
      arabicAnswer:
        "القرآن هو الكتاب المنزّل الأخير من الله، نزل على النبي محمد ﷺ في 23 سنةً بواسطة جبريل. وهو كلام الله الحرفي غير المخلوق، محفوظٌ من التحريف، وأصل التشريع والاعتقاد. ويتألف من 114 سورة، و6236 آية، ويُقرأ بالعربية في كل صلاة.",
    keywords: ["quran", "koran", "القرآن", "holy book", "final revelation", "word of allah", "114 surahs", "revealed to muhammad", "23 years"],
  },
  {
    id: "kb110",
    category: "quran",
    question: "How was the Qur'an revealed?",
    arabicQuestion: "كَيْفَ نَزَلَ القُرْآن؟",
    answer:
      "The Qur'an was revealed in stages over approximately 23 years — 13 in Makkah and 10 in Madinah — through the angel Jibril to Prophet Muhammad ﷺ. The first revelation was the opening verses of Surah al-'Alaq in the Cave of Hira. Allah says: 'And it is a Qur'an which We have revealed in portions that you may recite it to the people over a prolonged period, and We revealed it progressively.'",
      arabicAnswer:
        "نزل القرآن مفرّقًا على مدى نحو 23 سنة: 13 في مكة و10 في المدينة، بواسطة جبريل على النبي محمد ﷺ. وكان أول ما نزل صدر سورة العلق في غار حراء. قال تعالى: «وَقُرْآنًا فَرَقْنَاهُ لِتَقْرَأَهُ عَلَى النَّاسِ عَلَىٰ مُكْثٍ وَنَزَّلْنَاهُ تَنزِيلًا».",
    keywords: ["quran revelation", "how quran revealed", "نزول القرآن", "23 years", "jibril", "cave hira", "first revelation", "surah al-alaq"],
  },
  {
    id: "kb111",
    category: "quran",
    question: "How many surahs are in the Qur'an?",
    arabicQuestion: "كَمْ عَدَدُ سُوَرِ القُرْآن؟",
    answer:
      "The Qur'an contains 114 surahs (chapters). They are divided into Meccan (86 surahs revealed before the Hijrah) and Medinan (28 surahs revealed after). Each surah varies in length, from the longest (al-Baqarah, 286 verses) to the shortest (al-Kawthar, 3 verses). They are not arranged in chronological order of revelation but in an order determined by the Prophet ﷺ under divine guidance.",
      arabicAnswer:
        "في القرآن 114 سورة. وتُقسَّم إلى مكية (86 سورة نزلت قبل الهجرة) ومدنية (28 سورة نزلت بعدها). ويختلف طول كل سورة، من أطولها (البقرة، 286 آية) إلى أقصرها (الكوثر، 3 آيات). ولا تُرتّب حسب ترتيب النزول بل بترتيبٍ علّمه النبي ﷺ بوحيٍ من الله.",
    keywords: ["number of surahs", "114 surahs", "عدد سور القرآن", "meccan medinan", "makki madani", "quran chapters"],
  },
  {
    id: "kb112",
    category: "quran",
    question: "What is the longest surah in the Qur'an?",
    arabicQuestion: "مَا هِيَ أَطْوَلُ سُورَةٍ فِي القُرْآن؟",
    answer:
      "The longest surah is al-Baqarah (the Cow), with 286 verses. It is a Medinan surah covering legislation, stories of past prophets, the Children of Israel, and rulings on fasting, Hajj, divorce, and more. The Prophet ﷺ said: 'Recite Surah al-Baqarah, for taking hold of it is blessed, leaving it is a loss, and the sorcerers cannot confront it.'",
      arabicAnswer:
        "أطول سورة هي البقرة، 286 آية. وهي سورة مدنية، تتناول التشريع وقصص الأنبياء وبني إسرائيل وأحكام الصيام والحج والطلاق وغيرها. قال النبي ﷺ: «اقرؤوا سورة البقرة، فإن أخذها بركة، وتركها حسرة، ولا تستطيعها البَطَلة».",
    keywords: ["longest surah", "al-baqarah", "البقرة", "the cow", "286 verses", "longest chapter quran", "baqarah virtue"],
  },
  {
    id: "kb113",
    category: "quran",
    question: "What is the shortest surah in the Qur'an?",
    arabicQuestion: "مَا هِيَ أَقْصَرُ سُورَةٍ فِي القُرْآن؟",
    answer:
      "The shortest surah is al-Kawthar, with only 3 verses. It was revealed in Makkah and addresses the Prophet ﷺ, granting him al-Kawthar (a river in Paradise) and commanding him to pray and sacrifice, while the one who hates him is the one truly cut off. Other very short surahs include al-Asr and an-Nasr.",
      arabicAnswer:
        "أقصر سورة هي الكوثر، 3 آياتٍ فقط. نزلت في مكة، تخاطب النبي ﷺ، تُعطيه الكوثر (نهرٌ في الجنة)، وتأمره بالصلاة والنحر، وشانئُه هو الأبتر. ومن السور القصيرة جدًا أيضًا العصر والنصر.",
    keywords: ["shortest surah", "al-kawthar", "الكوثر", "3 verses", "shortest chapter", "abundance", "river in paradise"],
  },
  {
    id: "kb114",
    category: "quran",
    question: "What is Surah al-Fatihah?",
    arabicQuestion: "مَا هِيَ سُورَةُ الفَاتِحَة؟",
    answer:
      "Al-Fatihah (the Opening) is the first surah of the Qur'an, consisting of 7 verses, called 'the Mother of the Book' and 'the Seven Oft-Repeated' (al-Mathani). It is recited in every unit (rak'ah) of every prayer. The Prophet ﷺ said Allah said: 'I have divided the prayer between Myself and My servant into two halves, and My servant shall have what he asks for.'",
      arabicAnswer:
        "الفاتحة أول سور القرآن، 7 آيات، تُسمّى «أم الكتاب» و«المثاني». تُقرأ في كل ركعةٍ من كل صلاة. قال النبي ﷺ إن الله قال: «قسمتُ الصلاة بيني وبين عبدي نصفين ولعبدي ما سأل».",
    keywords: ["al-fatihah", "fatihah", "الفاتحة", "the opening", "mother of the book", "seven oft repeated", "al-mathani", "every rakat", "quran opening"],
  },
  {
    id: "kb115",
    category: "quran",
    question: "What is Ayat al-Kursi?",
    arabicQuestion: "مَا هِيَ آيَةُ الكُرْسِي؟",
    answer:
      "Ayat al-Kursi is verse 255 of Surah al-Baqarah, the greatest verse in the Qur'an, describing Allah's majesty, knowledge, and dominion. The Prophet ﷺ said to Abu Mundhir: 'O Abu Mundhir, do you know which verse in the Book of Allah is the greatest?' He said: 'Allah and His Messenger know best.' Then he recited Ayat al-Kursi. Reciting it in the morning and evening brings protection.",
      arabicAnswer:
        "آية الكرسي هي الآية 255 من سورة البقرة، أعظم آيةٍ في القرآن، تصف جلال الله وعلمه وملكه. قال النبي ﷺ لأبي مُنذر: «يا أبا مُنذر، أتدري أيُّ آيةٍ من كتاب الله أعظم؟» قال: «الله ورسوله أعلم». فتلا آية الكرسي. وقراءتها صباحًا ومساءً جلبٌ للحفظ.",
    keywords: ["ayat al-kursi", "آية الكرسي", "verse of the throne", "255 al-baqarah", "greatest verse", "abu mundhir", "protection verse"],
  },
  {
    id: "kb116",
    category: "quran",
    question: "What is Surah al-Ikhlas?",
    arabicQuestion: "مَا هِيَ سُورَةُ الإِخْلَاص؟",
    answer:
      "Surah al-Ikhlas (Sincerity / Pure Monotheism), also called at-Tawhid, is the 112th surah, 4 verses, equating Allah to one, eternal, without offspring or parent, and incomparable. The Prophet ﷺ said: 'By the One in whose hand is my soul, it is equal to one-third of the Qur'an' in affirming Tawhid. It is one of the four Quls often recited for protection.",
      arabicAnswer:
        "سورة الإخلاص، وتُسمّى أيضًا التوحيد، هي السورة 112، 4 آيات، تُفرد الله بالوحدانية، وهو الصمد، لم يلد ولم يولد، ولم يكن له كفوًا أحد. قال النبي ﷺ: «والذي نفسي بيده إنها لتعدل ثلث القرآن» في إثبات التوحيد. وهي إحدى سور «قُل» الأربع التي تُقرأ للحفظ.",
    keywords: ["al-ikhlas", "ikhlas", "الإخلاص", "tawhid surah", "pure monotheism", "one third of quran", "qul huwa allahu ahad", "quls"],
  },
  {
    id: "kb117",
    category: "quran",
    question: "What is the first revelation of the Qur'an?",
    arabicQuestion: "مَا هُوَ أَوَّلُ مَا نَزَلَ مِنَ القُرْآن؟",
    answer:
      "The first revelation was the first five verses of Surah al-'Alaq, revealed to Prophet Muhammad ﷺ in the Cave of Hira through the angel Jibril: 'Read in the name of your Lord who created — created man from a clinging clot. Read, and your Lord is the Most Generous, who taught by the pen — taught man that which he knew not.'",
      arabicAnswer:
        "أول ما نزل من القرآن صدر سورة العلق، خمس آيات، على النبي محمد ﷺ في غار حراء بواسطة جبريل: «اقْرَأْ بِاسْمِ رَبِّكَ الَّذِي خَلَقَ، خَلَقَ الْإِنسَانَ مِنْ عَلَقٍ، اقْرَأْ وَرَبُّكَ الْأَكْرَمُ، الَّذِي عَلَّمَ بِالْقَلَمِ، عَلَّمَ الْإِنسَانَ مَا لَمْ يَعْلَمْ».",
    keywords: ["first revelation", "surah al-alaq", "surah al-iqra", "العلق", "اقرأ", "cave hira", "read in the name of your lord", "first verses quran"],
  },
  {
    id: "kb118",
    category: "quran",
    question: "What are the Mu'awwidhatayn?",
    arabicQuestion: "مَا هِيَ المُعَوِّذَتَان؟",
    answer:
      "The Mu'awwidhatayn are the two protective surahs: al-Falaq (113) and an-Nas (114), both seeking refuge in Allah from external and internal evils. Together with Surah al-Ikhlas, they form the 'three Quls' commonly recited morning and evening and before sleep for protection. The Prophet ﷺ said they were revealed as a cure for the magic cast on him by Labid ibn al-A'sam.",
      arabicAnswer:
        "المعوّذتان هما سورتا الفلق (113) والناس (114)، تستعيذان بالله من الشرور الخارجية والداخلية. ومع سورة الإخلاص تُشكّل «القَلائل الثلاث» التي تُقرأ صباحًا ومساءً وقبل النوم للحفظ. وقال النبي ﷺ إنهما نزلتا شفاءً من السحر الذي سَحَره إياه لبيد بن الأعصم.",
    keywords: ["muawwidhatayn", "المعوذتان", "al-falaq", "an-nas", "two protective surahs", "three quls", "protection surahs", "labid magic"],
  },
  {
    id: "kb119",
    category: "quran",
    question: "What are the last two verses of Surah al-Baqarah?",
    arabicQuestion: "مَا هُمَا الآيَتَانِ الأَخِيرَتَانِ مِنْ سُورَةِ البَقَرَة؟",
    answer:
      "The last two verses of al-Baqarah (285–286) affirm the believers' faith in Allah, His angels, books, and messengers, and contain the famous supplication: 'Our Lord, do not impose blame upon us if we forget or err... Our Lord, do not place upon us a burden like that which You placed upon those before us.' The Prophet ﷺ said: 'Whoever recites them at night, they suffice him.'",
      arabicAnswer:
        "الآيتان الأخيرتان من البقرة (285–286) تُثبتان إيمان المؤمنين بالله وملائكته وكتبه ورسله، وتشتملان على الدعاء المشهور: «رَبَّنَا لَا تُؤَاخِذْنَا إِن نَّسِينَا أَوْ أَخْطَأْنَا… رَبَّنَا وَلَا تُحَمِّلْ عَلَيْنَا إِصْرًا كَمَا حَمَلْتَهُ عَلَى الَّذِينَ مِن قَبْلِنَا». وقال النبي ﷺ: «من قرأهما في ليلةٍ كفتاه».",
    keywords: ["last two verses baqarah", "آخر آيتين البقرة", "285 286 al-baqarah", "suffice for night", "allah does not burden", "believers supplication"],
  },
  {
    id: "kb120",
    category: "quran",
    question: "What is the difference between Meccan and Medinan surahs?",
    arabicQuestion: "مَا الفَرْقُ بَيْنَ المَكِّيِّ وَالمَدَنِيِّ مِنَ السُّوَر؟",
    answer:
      "Meccan (Makki) surahs were revealed before the Hijrah and primarily focus on Tawhid, belief in the unseen, stories of past prophets, and moral exhortation. Medinan (Madani) surahs were revealed after the Hijrah and focus on legislation, social rulings, family law, warfare, and the organization of the Muslim community. The tone of Meccan surahs is shorter and more passionate; Medinan surahs tend to be longer.",
      arabicAnswer:
        "السور المكية نزلت قبل الهجرة وتركّز على التوحيد والإيمان بالغيب وقصص الأنبياء والمواعظ. والسور المدنية نزلت بعدها وتركّز على التشريع والأحكام الاجتماعية وأحكام الأسرة والجهاد وتنظيم المجتمع المسلم. والمكية أقصرُ وأنفذ، والمدنية أطولُ عادة.",
    keywords: ["meccan medinan surahs", "makki madani", "المكي المدني", "difference meccan medinan", "revelation before after hijrah", "quran classification"],
  },
  {
    id: "kb121",
    category: "quran",
    question: "How was the Qur'an compiled into a book?",
    arabicQuestion: "كَيْفَ جُمِعَ القُرْآنُ فِي مُصْحَف؟",
    answer:
      "During the Prophet's ﷺ life, the Qur'an was memorized by companions and written on various materials. After his death, Abu Bakr (under 'Umar's advice) ordered the first compilation, led by Zayd ibn Thabit. During the reign of 'Uthman, as recitations differed, he ordered a standard master copy to be made and distributed to the major cities, and other versions were burned to preserve unity.",
      arabicAnswer:
        "في حياة النبي ﷺ حُفظ القرآن في الصدور وكُتب على مواد مختلفة. وبعد وفاته، أمر أبو بكر (بنصح عمر) بجمعه أولًا، وقام زيد بن ثابت بذلك. وفي عهد عثمان، لمّا اختلفت القراءات، أمر بنسخ مصحفٍ إمامٍ وتوزيعه على الأمصار، وأُحرقت النسخ الأخرى حفاظًا على الوحدة.",
    keywords: ["quran compilation", "compilation of quran", "جمع القرآن", "abu bakr uthman", "zayd ibn thabit", "mushaf uthman", "burning variants", "standardization"],
  },

  // ===================== HADITH =====================
  {
    id: "kb122",
    category: "hadith",
    question: "What is a Hadith?",
    arabicQuestion: "مَا هُوَ الحَدِيث؟",
    answer:
      "A Hadith is a recorded report of the words, actions, approvals, or descriptions of Prophet Muhammad ﷺ. Each hadith consists of an isnad (chain of narrators) and a matn (the actual text). The Hadith literature is the second source of Islamic legislation after the Qur'an, and the Sunnah explains and applies the Qur'an.",
      arabicAnswer:
        "الحديث هو ما رُوي من قول النبي ﷺ أو فعله أو تقريره أو صفته. ويتألف كل حديثٍ من سندٍ (سلسلة الرواة) ومتنٍ (نص الحديث). وكتب الحديث هي الأصل الثاني للتشريع بعد القرآن، والسنة تُبيّن القرآن وتُطبّقه.",
    keywords: ["hadith", "hadees", "الحديث", "prophetic tradition", "isnad matn", "sayings of prophet", "second source of legislation"],
  },
  {
    id: "kb123",
    category: "hadith",
    question: "What is the difference between Hadith and Sunnah?",
    arabicQuestion: "مَا الفَرْقُ بَيْنَ الحَدِيثِ وَالسُّنَّة؟",
    answer:
      "The Sunnah is the broader concept, encompassing the entire way of life and practice of the Prophet ﷺ — his sayings, actions, approvals, and physical characteristics. A Hadith is the textual vehicle that reports and preserves the Sunnah. While every authentic hadith reports a Sunnah, the Sunnah also includes practices that may have been transmitted through action without a specific text.",
      arabicAnswer:
        "السنة مفهومٌ أوسع، يشمل طريقة النبي ﷺ كلها: أقواله وأفعاله وتقريراته وصفاته الخَلقية. والحديث هو الوعاء النصي الذي يحفظ السنة ويُبلّغها. فكل حديثٍ صحيحٍ يروي سنة، لكن السنة تشمل أيضًا أعمالًا نُقلت بالعمل دون نصٍّ خاص.",
    keywords: ["hadith vs sunnah", "difference hadith sunnah", "الفرق بين الحديث والسنة", "prophetic way of life", "sunnah broader concept", "hadith textual"],
  },
  {
    id: "kb124",
    category: "hadith",
    question: "What is a Hadith Qudsi?",
    arabicQuestion: "مَا هُوَ الحَدِيثُ القُدْسِي؟",
    answer:
      "A Hadith Qudsi is a hadith in which the Prophet ﷺ conveys a meaning from Allah, but in the Prophet's own words — unlike the Qur'an, where both the meaning and wording are from Allah. An example: Allah says in a Hadith Qudsi: 'I am as My servant thinks of Me, and I am with him when he remembers Me.' They typically begin with 'The Prophet ﷺ said that Allah said.'",
      arabicAnswer:
        "الحديث القدسي هو ما يرويه النبي ﷺ عن ربه بلفظه هو ومعناه من الله، خلافًا للقرآن الذي لفظه ومعناه من الله. ومن أمثلته قول الله في حديثٍ قدسي: «أنا عند ظن عبدي بي، وأنا معه إذا ذكرني». وتبدأ عادةً بصيغة: «قال النبي ﷺ فيما يرويه عن ربه».",
    keywords: ["hadith qudsi", "الحديث القدسي", "divine hadith", "allah's meaning prophet's words", "i am as my servant thinks", "sacred hadith"],
  },
  {
    id: "kb125",
    category: "hadith",
    question: "What is Sahih al-Bukhari?",
    arabicQuestion: "مَا هُوَ صَحِيحُ البُخَارِي؟",
    answer:
      "Sahih al-Bukhari is the most authentic book after the Qur'an, compiled by Imam Muhammad ibn Isma'il al-Bukhari (d. 256 AH). It contains approximately 7,563 hadiths (with repetitions) selected from over 600,000. Bukhari prayed two rak'ahs before including each hadith, and he insisted on meeting every narrator in the chain. It is universally accepted by Sunni Muslims.",
      arabicAnswer:
        "صحيح البخاري أصحُّ كتابٍ بعد القرآن، جمعه الإمام محمد بن إسماعيل البخاري (ت 256 هـ). يضم نحو 7563 حديثًا (بالمكرر) انتقاها من أكثر من 600 ألف. وكان يُصلّي ركعتين قبل أن يُدخل كل حديث، ويشترط لقاء كل راوٍ في السند. وهو مقبولٌ عند المسلمين السُّنيين قاطبة.",
    keywords: ["sahih bukhari", "صحيح البخاري", "imam bukhari", "most authentic book", "after quran", "7563 hadiths", "256 ah", "hadith collection"],
  },
  {
    id: "kb126",
    category: "hadith",
    question: "What is Sahih Muslim?",
    arabicQuestion: "مَا هُوَ صَحِيحُ مُسْلِم؟",
    answer:
      "Sahih Muslim is the second most authentic hadith collection, compiled by Imam Muslim ibn al-Hajjaj al-Naysaburi (d. 261 AH). It contains approximately 7,470 hadiths (with repetitions). Together with Sahih al-Bukhari, the two are called the 'Two Sahihs' (al-Sahihayn), and the hadiths agreed upon by both are considered of the highest authenticity.",
      arabicAnswer:
        "صحيح مسلم ثاني أصح كتب الحديث، جمعه الإمام مسلم بن الحجاج النيسابوري (ت 261 هـ). يضم نحو 7470 حديثًا (بالمكرر). ويُسمّى مع صحيح البخاري «الصحيحين»، وما اتّفقا عليه فيهما أعلى درجات الصحة.",
    keywords: ["sahih muslim", "صحيح مسلم", "imam muslim", "second most authentic", "7470 hadiths", "two sahihs", "sahihayn"],
  },
  {
    id: "kb127",
    category: "hadith",
    question: "What is the Hadith of Jibril?",
    arabicQuestion: "مَا هُوَ حَدِيثُ جِبْرِيل؟",
    answer:
      "The Hadith of Jibril is the famous narration in which the angel Jibril came to the Prophet ﷺ in human form before the companions and asked him about Islam, Iman, and Ihsan, and the signs of the Hour. The Prophet answered each, defining the five pillars of Islam, the six pillars of Iman, and Ihsan as 'worshipping Allah as if you see Him.' He then told 'Umar it was Jibril who came to teach them their religion.",
      arabicAnswer:
        "حديث جبريل روايةٌ مشهورة، جاء فيها الملك جبريل إلى النبي ﷺ في صورة رجلٍ أمام الصحابة، فسأله عن الإسلام والإيمان والإحسان وعلامات الساعة. فأجابه النبي عنها، فعرّف أركان الإسلام الخمسة، وأركان الإيمان الستة، والإحسان بأنه «أن تعبد الله كأنك تراه». ثم أخبر عمر أنه جبريل جاء يُعلّمهم دينهم.",
    keywords: ["hadith of jibril", "حديث جبريل", "jibril human form", "islam iman ihsan", "umar hadith", "definition of religion", "teaching the religion"],
  },
  {
    id: "kb128",
    category: "hadith",
    question: "What are the categories of Hadith (Sahih, Hasan, Daif)?",
    arabicQuestion: "مَا هِيَ أَقْسَامُ الحَدِيث؟",
    answer:
      "Hadiths are classified by authenticity into: Sahih (authentic) — chain is continuous, narrators are upright and accurate, free of irregularity and defects; Hasan (good) — like Sahih but with slightly lower accuracy; and Da'if (weak) — failing one or more of the conditions of Sahih or Hasan. Sahih and Hasan can be used as evidence in legislation; Da'if cannot, except with conditions for encouragement (fadha'il).",
      arabicAnswer:
        "يُصنَّف الحديث حسب الصحة إلى: صحيح (سنده متصل، رواةٌ عدولٌ ضابطون، خالٍ من الشذوذ والعلة)؛ وحسن (كالصحيح لكن مع خفّة ضبط)؛ وضعيف (فقد شرطًا من شروط الصحيح أو الحسن). ويُحتجّ بالصحيح والحسن في التشريع، ولا يُحتجّ بالضعيف إلا في فضائل الأعمال بشروط.",
    keywords: ["categories of hadith", "sahih hasan daif", "صحيح حسن ضعيف", "hadith classification", "authentic good weak", "hadith authenticity"],
  },
  {
    id: "kb129",
    category: "hadith",
    question: "What are the Isnad and Matn of a Hadith?",
    arabicQuestion: "مَا هُمَا الإِسْنَادُ وَالمَتْنُ فِي الحَدِيث؟",
    answer:
      "The isnad is the chain of narrators who transmitted the hadith from the Prophet ﷺ to its final compiler. The matn is the actual text or content of the hadith. Scholars rigorously scrutinize both: the isnad is examined for continuity and the trustworthiness of each narrator, and the matn for consistency with the Qur'an, stronger reports, and historical fact.",
      arabicAnswer:
        "السند هو سلسلة الرواة الذين نقلوا الحديث من النبي ﷺ إلى جامعه. والمتن هو نص الحديث نفسه. وقد تتبّع العلماء كليهما بدقة: يُفحص السند للاتصال وعدالة كل راوٍ، ويُفحص المتن لموافقة القرآن والأحاديث الأقوى والواقع التاريخي.",
    keywords: ["isnad", "matn", "الإسناد والمتن", "chain of narrators", "hadith text", "hadith structure", "narrators scrutiny"],
  },

  // ===================== ADHKAR =====================
  {
    id: "kb130",
    category: "adhkar",
    question: "What is the morning adhkar?",
    arabicQuestion: "مَا هِيَ أَذْكَارُ الصَّبَاح؟",
    answer:
      "The morning adhkar are the supplications and remembrances recited after Fajr until sunrise. They include Ayat al-Kursi, the last two verses of al-Baqarah, Surah al-Ikhlas and the Mu'awwidhatayn three times, 'SubhanAllahi wa bihamdihi' 100 times, and many other prescribed supplications for protection, gratitude, and the day ahead. The Prophet ﷺ regularly recited them, and they protect the reciter until evening.",
      arabicAnswer:
        "أذكار الصباح هي الأدعية والأذكار التي تُقال بعد الفجر إلى طلوع الشمس. تشمل آية الكرسي، وآخر آيتين من البقرة، وسورة الإخلاص والمعوّذتين ثلاثًا، و«سبحان الله وبحمده» مئة مرة، وكثيرًا من الأدعية المأثورة للحفظ والشكر ويومك. وكان النبي ﷺ يديمها، وتحفظ قائلها إلى المساء.",
    keywords: ["morning adhkar", "أذكار الصباح", "adhkar after fajr", "morning remembrance", "protection morning", "subhanallahi wa bihamdihi", "morning supplications"],
  },
  {
    id: "kb131",
    category: "adhkar",
    question: "What is the evening adhkar?",
    arabicQuestion: "مَا هِيَ أَذْكَارُ المَسَاء؟",
    answer:
      "The evening adhkar are the supplications and remembrances recited after Asr until sunset. They mirror the morning adhkar in many of their phrases — Ayat al-Kursi, the three Quls, and the same litanies — and serve to protect the believer through the night, seek forgiveness, and entrust one's affairs to Allah. Consistency in them brings great spiritual and psychological benefit.",
      arabicAnswer:
        "أذكار المساء هي الأدعية والأذكار التي تُقال بعد العصر إلى الغروب. تشبه أذكار الصباح في كثيرٍ من عباراتها: آية الكرسي، والقَلائل الثلاث، ونفس الأوراد، وتحفظ المؤمن في ليله، وتستغفر، وتفوّض الأمر إلى الله. والمواظبة عليها نفعٌ عظيمٌ روحي ونفسي.",
    keywords: ["evening adhkar", "أذكار المساء", "adhkar after asr", "evening remembrance", "protection evening", "evening supplications", "night protection"],
  },
  {
    id: "kb132",
    category: "adhkar",
    question: "What is the adhkar after Salah?",
    arabicQuestion: "مَا هِيَ أَذْكَارُ مَا بَعْدَ الصَّلَاة؟",
    answer:
      "After each obligatory prayer, one says: 'Astaghfirullah' (three times), then 'Allahumma anta as-salam wa minka as-salam, tabarakta ya dhal-jalali wal-ikram.' Then recite SubhanAllah 33 times, Alhamdulillah 33 times, Allahu Akbar 33 times, and complete the hundred with: 'La ilaha illa Allah wahdahu la sharika lah, lahul-mulk wa lahul-hamd wa huwa 'ala kulli shay'in qadir.' The Prophet ﷺ said this is forgiven for one's minor sins.",
      arabicAnswer:
        "بعد كل صلاةٍ مفروضة يقول: «أستغفر الله» (ثلاثًا)، ثم «اللهم أنت السلام ومنك السلام، تباركت يا ذا الجلال والإكرام». ثم يسبّح 33، ويحمد 33، ويكبّر 33، ويُتمّ المئة بقول: «لا إله إلا الله وحده لا شريك له، له المُلك وله الحمد وهو على كل شيءٍ قدير». وقال النبي ﷺ إن صاحبها تُغفر له صغائر ذنوبه.",
    keywords: ["adhkar after salah", "أذكار بعد الصلاة", "tasbeeh 33", "astaghfirullah after prayer", "allahumma anta as-salam", "after prayer remembrance"],
  },
  {
    id: "kb133",
    category: "adhkar",
    question: "What is the adhkar before sleep?",
    arabicQuestion: "مَا هِيَ أَذْكَارُ قَبْلَ النَّوْم؟",
    answer:
      "Before sleep, recite Ayat al-Kursi (the Prophet ﷺ said no devil will approach you until morning), the last two verses of al-Baqarah, Surah al-Ikhlas and the Mu'awwidhatayn three times (cupping the palms and wiping the body), and 'Bismika Allahumma amutu wa ahya.' Sleep on the right side with the hand under the cheek, and make your sleep a remembrance of Allah.",
      arabicAnswer:
        "قبل النوم تُقرأ آية الكرسي (قال النبي ﷺ: لا يقربك شيطان حتى تُصبح)، وآخر آيتين من البقرة، وسورة الإخلاص والمعوّذتين ثلاثًا (مع جمع الكفين والمسح على الجسد)، و«باسمك اللهم أموت وأحيا». ويُنام على الجنب الأيمن مع وضع اليد تحت الخد، ويجعل نومه ذكرًا لله.",
    keywords: ["adhkar before sleep", "أذكار قبل النوم", "ayat al-kursi sleep", "sleep supplications", "three quls before sleep", "sleep on right side"],
  },
  {
    id: "kb134",
    category: "adhkar",
    question: "What is the dua for entering the home?",
    arabicQuestion: "مَا هُوَ دُعَاءُ دُخُولِ المَنْزِل؟",
    answer:
      "When entering the home, recite: 'Bismillahi walajna, wa bismillahi kharajna, wa 'ala Allahi rabbina tawakkalna.' Then greet your family with Salam: 'As-salamu 'alaykum.' The Prophet ﷺ instructed this so that Allah blesses the home, repels devils, and brings peace to its inhabitants.",
      arabicAnswer:
        "عند دخول المنزل يقول: «بسم الله ولجنا، وبسم الله خرجنا، وعلى الله ربنا توكلنا». ثم يُسلّم على أهله: «السلام عليكم». وأمر النبي ﷺ بذلك ليُبارك الله في المنزل، ويطرد الشياطين، ويُنزِل السكينة على أهله.",
    keywords: ["dua entering home", "دعاء دخول المنزل", "bismillahi walajna", "entering house supplication", "greet family salam", "home dua"],
  },
  {
    id: "kb135",
    category: "adhkar",
    question: "What is the dua for leaving the home?",
    arabicQuestion: "مَا هُوَ دُعَاءُ الخُرُوجِ مِنَ المَنْزِل؟",
    answer:
      "When leaving the home, recite: 'Bismillahi tawakkaltu 'alallah, la hawla wa la quwwata illa billah.' The Prophet ﷺ said that when a person says this, an angel responds: 'You are guided, defended, and protected,' and devils flee from him.",
      arabicAnswer:
        "عند الخروج من المنزل يقول: «بسم الله توكلت على الله، لا حول ولا قوة إلا بالله». وقال النبي ﷺ إن المرء إذا قال ذلك أجابه مَلَك: «هُديت وكُفيت ووُقيت»، فيفرّ منه الشيطان.",
    keywords: ["dua leaving home", "دعاء الخروج من المنزل", "bismillahi tawakkaltu", "leaving house supplication", "la hawla", "guided defended protected"],
  },
  {
    id: "kb136",
    category: "adhkar",
    question: "What is the dua for entering the mosque?",
    arabicQuestion: "مَا هُوَ دُعَاءُ دُخُولِ المَسْجِد؟",
    answer:
      "When entering the mosque, recite: 'Allahummaftah li abwaba rahmatik' (O Allah, open for me the gates of Your mercy). It is Sunnah to enter with the right foot and pray two rak'ahs of greeting the mosque (tahiyyat al-masjid) before sitting, unless the obligatory prayer is being led.",
      arabicAnswer:
        "عند دخول المسجد يقول: «اللهم افتح لي أبواب رحمتك». ويُستحب الدخول بالرجل اليمنى وصلاة ركعتين تحية المسجد قبل الجلوس، إلا أن تُقام الصلاة المفروضة.",
    keywords: ["dua entering mosque", "دعاء دخول المسجد", "allahummaftah li abwaba rahmatik", "right foot mosque", "tahiyyat al-masjid", "greeting mosque"],
  },
  {
    id: "kb137",
    category: "adhkar",
    question: "What is the dua before eating?",
    arabicQuestion: "مَا هُوَ دُعَاءُ الطَّعَام؟",
    answer:
      "Before eating, recite: 'Bismillah.' If one forgets at the start and remembers during the meal, one says: 'Bismillahi awwalahu wa akhirahu' (In the name of Allah, at its beginning and at its end). The Prophet ﷺ said: 'When one of you eats, let him mention the name of Allah; if he forgets, let him say...'",
      arabicAnswer:
        "قبل الأكل يقول: «بسم الله». فإن نسي في أوله ثم ذكر أثناءه قال: «بسم الله أوله وآخره». وقال النبي ﷺ: «إذا أكل أحدكم فليذكر اسم الله، فإن نسي…».",
    keywords: ["dua before eating", "دعاء الطعام", "bismillah eating", "before meal supplication", "bismillahi awwalahu", "food dua", "mention allah eating"],
  },
  {
    id: "kb138",
    category: "adhkar",
    question: "What is Sayyid al-Istighfar (the master of seeking forgiveness)?",
    arabicQuestion: "مَا هُوَ سَيِّدُ الِاسْتِغْفَار؟",
    answer:
      "Sayyid al-Istighfar is: 'Allahumma anta Rabbi la ilaha illa ant, khalaqtani wa ana abduk, wa ana 'ala 'ahdika wa wa'dika mastata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bi-ni'matika 'alayya, wa abu'u bidhanbi faghfir li, fa innahu la yaghfirudh-dhunuba illa ant.' The Prophet ﷺ said whoever says it with certainty in the morning and dies that day enters Paradise, and likewise in the evening.",
      arabicAnswer:
        "سيد الاستغفار: «اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك، وأنا على عهدك ووعدك ما استطعت، أعوذ بك من شر ما صنعت، أبوء لك بنعمتك عليّ، وأبوء بذنبي فاغفر لي، فإنه لا يغفر الذنوب إلا أنت». وقال النبي ﷺ: من قالها موقنًا بها في صباحه فمات دخل الجنة، وكذلك في مسائه.",
    keywords: ["sayyid al-istighfar", "سيد الاستغفار", "master of seeking forgiveness", "allahumma anta rabbi", "morning evening paradise", "best istighfar"],
  },
  {
    id: "kb139",
    category: "adhkar",
    question: "What is the reward of saying 'SubhanAllahi wa bihamdihi' 100 times?",
    arabicQuestion: "مَا أَجْرُ قَوْلِ سُبْحَانَ اللهِ وَبِحَمْدِهِ مِائَةَ مَرَّة؟",
    answer:
      "The Prophet ﷺ said: 'Whoever says SubhanAllahi wa bihamdihi one hundred times a day, his sins are forgiven even if they are like the foam of the sea.' In another narration: 'Two words light on the tongue, heavy on the Scale, beloved to the Most Merciful: SubhanAllahi wa bihamdih, SubhanAllahil-'Adhim.'",
      arabicAnswer:
        "قال النبي ﷺ: «من قال سبحان الله وبحمده في يومٍ مئة مرة حُطّت خطاياه وإن كانت مثل زبد البحر». وفي رواية: «كلمتان خفيفتان على اللسان، ثقيلتان في الميزان، حبيبتان إلى الرحمن: سبحان الله وبحمده، سبحان الله العظيم».",
    keywords: ["subhanallahi wa bihamdihi", "سبحان الله وبحمده", "100 times reward", "sins forgiven foam sea", "two words light heavy", "adhkar reward"],
  },

  // ===================== MANNERS (AKHLAQ) =====================
  {
    id: "kb140",
    category: "manners",
    question: "What is good character (Husn al-Khuluq) in Islam?",
    arabicQuestion: "مَا هُوَ حُسْنُ الخُلُقِ فِي الإِسْلَام؟",
    answer:
      "Good character is to deal with Allah in truthfulness and with creation in kindness, patience, forgiveness, humility, and generosity. The Prophet ﷺ said: 'The most complete of the believers in faith are those with the best character.' He was described by Allah as being 'on a great standard of character.' Good character is among the heaviest deeds on the Scale on the Day of Judgment.",
      arabicAnswer:
        "حُسن الخُلُق هو معاملة الله بالصدق ومعاملة الخلق بالرفق والصبر والعفو والتواضع والكرم. قال النبي ﷺ: «أكمل المؤمنين إيمانًا أحسنهم خُلُقًا». وقد وصفه الله بقوله: «وَإِنَّكَ لَعَلَىٰ خُلُقٍ عَظِيمٍ». وحُسن الخُلُق من أثقل الأعمال في الميزان يوم القيامة.",
    keywords: ["good character", "husn al-khuluq", "حسن الخلق", "akhlaq", "best believers", "great standard of character", "character in islam"],
  },
  {
    id: "kb141",
    category: "manners",
    question: "How does Islam view parents?",
    arabicQuestion: "كَيْفَ يَنْظُرُ الإِسْلَامُ إِلَى الوَالِدَيْن؟",
    answer:
      "Islam places the highest emphasis on honoring and obeying parents, pairing kindness to them with Tawhid in the Qur'an: 'And your Lord has decreed that you worship none but Him, and to parents, good treatment.' The mother is given three times the companionship of the father in the famous hadith of Mu'awiya ibn Jahima. Speaking harshly, sighing, or even saying 'uff' to them is forbidden.",
      arabicAnswer:
        "يُولي الإسلام أعظم العناية ببرّ الوالدين وطاعتهما، ويقرن الإحسان إليهما بالتوحيد في القرآن: «وَقَضَىٰ رَبُّكَ أَلَّا تَعْبُدُوا إِلَّا إِيَّاهُ وَبِالْوَالِدَيْنِ إِحْسَانًا». وللأم ثلاثة أضعاف صحبة الأب في حديث معاوية بن جهم. ويَحرُم الإساءة إليهما بالقول أو التأفيف أو حتى «أُفّ».",
    keywords: ["parents in islam", "honoring parents", "الوالدان", "birr al-walidayn", "mother three times", "obey parents", "kindness to parents", "uff forbidden"],
  },
  {
    id: "kb142",
    category: "manners",
    question: "What is the etiquette of eating in Islam?",
    arabicQuestion: "مَا هِيَ آدَابُ الطَّعَامِ فِي الإِسْلَام؟",
    answer:
      "Wash the hands before eating, mention Allah's name (Bismillah), eat with the right hand, eat from what is in front of you, do not find fault with food, do not blow on hot food, sit while eating and not reclining, eat in moderation — 'A human does not fill a vessel worse than his stomach' — and end with praise of Allah: 'Alhamdulillah alladhi at'amana wa saqana wa ja'alana muslimin.'",
      arabicAnswer:
        "غسل اليدين قبل الأكل، وذكر اسم الله (بسم الله)، والأكل باليمين، والأكل مما يليه، وعدم عيب الطعام، وعدم النفخ عليه، والجلوس دون اتكاء، والأكل باعتدال — «مِلءُ آدميٍّ وعاءٌ شرٌّ من بطنه» — والختم بحمد الله: «الحمد لله الذي أطعمنا وسقانا وجعلنا مسلمين».",
    keywords: ["eating etiquette", "etiquette of food", "آداب الطعام", "bismillah eat", "right hand eating", "praise allah after food", "moderation eating"],
  },
  {
    id: "kb143",
    category: "manners",
    question: "What is the etiquette of sleeping in Islam?",
    arabicQuestion: "مَا هِيَ آدَابِ النَّوْمِ فِي الإِسْلَام؟",
    answer:
      "Sleep on the right side with the right hand under the cheek, perform ablution before sleep, recite the prescribed adhkar, dust off the bed three times, and reflect on death. Avoid sleeping on the stomach, which the Prophet ﷺ described as 'a sleep Allah dislikes.' Wake with gratitude and the morning adhkar.",
      arabicAnswer:
        "النوم على الجنب الأيمن مع وضع اليد اليمنى تحت الخد، والوضوء قبل النوم، وقراءة الأذكار المأثورة، ونفض الفراش ثلاثًا، واستحضار الموت. واجتناب النوم على البطن، وقد وصفه النبي ﷺ بأنه «ضجعةٌ يبغضها الله». والاستيقاظ بالشكر وأذكار الصباح.",
    keywords: ["sleeping etiquette", "etiquette of sleep", "آداب النوم", "sleep on right side", "ablution before sleep", "dust off bed", "do not sleep on stomach"],
  },
  {
    id: "kb144",
    category: "manners",
    question: "How do Muslims greet each other (Salam)?",
    arabicQuestion: "كَيْفَ يُسَلِّمُ المُسْلِمُونَ بَعْضُهُمْ عَلَى بَعْض؟",
    answer:
      "The Islamic greeting is 'As-salamu 'alaykum wa rahmatullahi wa barakatuh' (peace, mercy, and blessings of Allah be upon you), to which the response is 'Wa 'alaykum as-salam wa rahmatullahi wa barakatuh.' It is a right of the Muslim upon his brother, and the better of the two is the one who initiates. It spreads love, as the Prophet ﷺ said: 'You will not enter Paradise until you believe, and you will not believe until you love one another. Shall I tell you what will make you love one another? Spread the Salam.'",
      arabicAnswer:
        "التحية الإسلامية: «السلام عليكم ورحمة الله وبركاته»، وردّها: «وعليكم السلام ورحمة الله وبركاته». وهي حقٌّ للمسلم على أخيه، وأفضلهما من بدأ. ونشرها سببٌ للمحبة، قال النبي ﷺ: «لا تدخلون الجنة حتى تؤمنوا، ولا تؤمنوا حتى تحابّوا، أَوَلا أدلّكم على شيءٍ إذا فعلتموه تحاببتم؟ أفشوا السلام بينكم».",
    keywords: ["salam", "islamic greeting", "السلام عليكم", "as-salamu alaykum", "spread salam", "greeting muslims", "peace greeting"],
  },
  {
    id: "kb145",
    category: "manners",
    question: "What is the Islamic view on neighbors?",
    arabicQuestion: "مَا نَظَرُ الإِسْلَامِ إِلَى الجِيرَان؟",
    answer:
      "Islam strongly emphasizes the rights of neighbors. The Prophet ﷺ said: 'Jibril kept advising me about the neighbor until I thought he would make him an heir.' One should not harm the neighbor, should give gifts, share food, visit when sick, console when grieving, and respect their privacy. The neighbor's right extends to forty houses in each direction.",
      arabicAnswer:
        "يُؤكد الإسلام على حقوق الجار. قال النبي ﷺ: «ما زال جبريل يوصيني بالجار حتى ظننت أنه سيورّثه». فلا يؤذيه، ويُهدي له، ويُطعمه، ويعوده إذا مرض، ويعزيه إذا أُصيب، ويصون حُرمته. وحق الجار يمتد إلى أربعين دارًا في كل اتجاه.",
    keywords: ["neighbors in islam", "rights of neighbors", "الجيران", "jibril neighbor heir", "neighbor rights", "forty houses", "do not harm neighbor"],
  },
  {
    id: "kb146",
    category: "manners",
    question: "What is the Islamic view on guests?",
    arabicQuestion: "مَا نَظَرُ الإِسْلَامِ إِلَى الضَّيْف؟",
    answer:
      "Hosting guests is a Sunnah and a right. The Prophet ﷺ said: 'Whoever believes in Allah and the Last Day, let him honor his guest.' The guest's right is three days; the first day is a right, and anything beyond is charity. The host should serve them, not burden them, and they should not stay so long as to cause hardship.",
      arabicAnswer:
        "إكرام الضيف سنةٌ وحق. قال النبي ﷺ: «من كان يؤمن بالله واليوم الآخر فليُكرم ضيفه». وحق الضيف ثلاثة أيام؛ فاليوم الأول حقٌّ، وما زاد فهو صدقة. ويخدمه المضيف، ولا يُكلّفه، ولا يُطيل إقامةً تُشقّ عليه.",
    keywords: ["guests in islam", "honoring guests", "الضيف", "three days guest", "honor guest hadith", "guest rights", "hospitality sunnah"],
  },
  {
    id: "kb147",
    category: "manners",
    question: "What is Silat al-Rahim (keeping ties of kinship)?",
    arabicQuestion: "مَا هِيَ صِلَةُ الرَّحِم؟",
    answer:
      "Silat al-Rahim is maintaining good relations with relatives — visiting, helping, and checking on them. The Prophet ﷺ said: 'Whoever would like his provision to be increased and his lifespan extended, let him keep good ties with his relatives.' It is obligatory in general, and cutting ties is a major sin. The higher form is to maintain ties even with relatives who cut them off.",
      arabicAnswer:
        "صلة الرحم هي القيام بحقوق الأقارب: زيارتهم ومساعدتهم والسؤال عنهم. قال النبي ﷺ: «من أحب أن يُبسط له في رزقه ويُنسأ له في أثره فليصل رحمه». وهي واجبةٌ عمومًا، وقطيعتها من الكبائر. وأعلاها أن تصل من قطعك.",
    keywords: ["silat al-rahim", "keeping kinship ties", "صلة الرحم", "family ties", "relatives", "provision lifespan", "cutting ties sin"],
  },
  {
    id: "kb148",
    category: "manners",
    question: "What does Islam say about backbiting (Gheebah)?",
    arabicQuestion: "مَاذَا يَقُولُ الإِسْلَامُ عَنِ الغِيبَة؟",
    answer:
      "Backbiting is to mention your brother in a way he dislikes. Allah likens it to eating the flesh of one's dead brother: 'Would one of you like to eat the flesh of his brother when dead? You would detest it.' The Prophet ﷺ was asked: 'What if what I say is true?' He replied: 'If what you say is true, you have backbitten him; if it is not true, you have slandered him.' It is a major sin except in defined cases (oppression, warning, asking fatwa).",
      arabicAnswer:
        "الغيبة أن تذكر أخاك بما يكره. شبّهها الله بأكل لحم الميت: «أَيُحِبُّ أَحَدُكُمْ أَن يَأْكُلَ لَحْمَ أَخِيهِ مَيْتًا فَكَرِهْتُمُوهُ». وسُئل النبي ﷺ: أرأيت إن كان فيه ما أقول؟ قال: «إن كان فيه ما تقول فقد اغتبته، وإن لم يكن فقد بهتّه». وهي كبيرةٌ إلا في حالاتٍ معلومة (المظلوم، التحذير، الفتوى).",
    keywords: ["backbiting", "gheebah", "الغيبة", "eating dead brother flesh", "major sin", "mentioning brother dislikes", "slander buhtan"],
  },
  {
    id: "kb149",
    category: "manners",
    question: "What does Islam say about lying?",
    arabicQuestion: "مَاذَا يَقُولُ الإِسْلَامُ عَنِ الكَذِب؟",
    answer:
      "Lying is strictly forbidden and is among the characteristics of the hypocrites. The Prophet ﷺ said: 'Beware of lying, for lying leads to wickedness, and wickedness leads to the Fire. A man continues to lie and strive for lying until he is written with Allah as a liar.' The only permitted exceptions are reconciliation between people, in war (strategy), and a husband's kind words to his wife.",
      arabicAnswer:
        "الكذب محرّمٌ تحريمًا شديدًا، وهو من صفات المنافقين. قال النبي ﷺ: «إياكم والكذب، فإن الكذب يهدي إلى الفجور، وإن الفجور يهدي إلى النار، وما يزال العبد يكذب ويتحرّى الكذب حتى يُكتب عند الله كذابًا». ولا يُرخّص إلا في الإصلاح بين الناس، وفي الحرب (خُدعة)، وفي حديث الزوج لزوجه بالمعروف.",
    keywords: ["lying in islam", "الكذب", "lying leads to fire", "hypocrite signs", "permitted exceptions lying", "reconciliation war wife"],
  },
  {
    id: "kb150",
    category: "manners",
    question: "What is Haya (modesty) in Islam?",
    arabicQuestion: "مَا هُوَ الحَيَاءُ فِي الإِسْلَام؟",
    answer:
      "Haya is an inward quality of shyness, modesty, and shame that restrains one from what is improper, both before people and before Allah. The Prophet ﷺ said: 'Haya is part of faith,' and 'Haya brings nothing except good.' It encompasses modest dress, lowering the gaze, guarding the tongue, and a shy reluctance to commit evil out of fear and love of Allah.",
      arabicAnswer:
        "الحياء خُلُقٌ باطنٌ من الخفر والاستحياء يمنع صاحبه مما لا يليق، بين الناس وبين الله. قال النبي ﷺ: «الحياء شعبةٌ من الإيمان»، و«الحياء لا يأتي إلا بخير». ويشمل الحشمة في اللباس، وغض البصر، وحفظ اللسان، والامتناع عن السوء خوفًا ومحبةً لله.",
    keywords: ["haya", "modesty", "الحياء", "shyness", "part of faith", "modest dress", "lowering gaze", "inward shame"],
  },
  {
    id: "kb151",
    category: "manners",
    question: "How should Muslims treat animals in Islam?",
    arabicQuestion: "كَيْفَ يَنْبَغِي لِلْمُسْلِمِ أَنْ يُعَامِلَ الحَيَوَان؟",
    answer:
      "Islam commands mercy to animals. The Prophet ﷺ said a woman entered Hell for starving a cat she had tied up, and a man entered Paradise for giving water to a thirsty dog. Muslims must feed and water their animals, not overburden them, slaughter them kindly with a sharp blade away from other animals, and avoid taking them as targets. Hunting for sport, not need, is forbidden.",
      arabicAnswer:
        "يأمر الإسلام بالرحمة للحيوان. قال النبي ﷺ إن امرأةً دخلت النار في هرةٍ حبستها، ورجلًا دخل الجنة بسقاءٍ سقى كلبًا. ويجب على المسلم إطعام بهائمه وسقيها، وعدم إرهاقها، وذبحها برفقٍ بشفرةٍ حادةٍ بعيدًا عن غيرها، وعدم اتخاذها هدفًا. ويُحرّم الصيد للهو لا للحاجة.",
    keywords: ["animals in islam", "treating animals", "الحيوان", "mercy animals", "cat hell dog paradise", "kind slaughter", "no animal cruelty"],
  },

  // ===================== RAMADAN =====================
  {
    id: "kb152",
    category: "ramadan",
    question: "What is Ramadan?",
    arabicQuestion: "مَا هُوَ رَمَضَان؟",
    answer:
      "Ramadan is the ninth month of the Islamic lunar calendar, the month in which the Qur'an was revealed. It is the holiest month for Muslims, in which fasting from dawn to sunset is obligatory on every adult, sane, able Muslim. Allah says: 'The month of Ramadan is that in which was revealed the Qur'an, a guidance for the people and clear proofs of guidance and criterion.'",
      arabicAnswer:
        "رمضان الشهر التاسع من التقويم الهجري القمري، الشهر الذي نُزل فيه القرآن. وهو أشرف الشهور، يُفترض فيه الصيام من الفجر إلى المغرب على كل مسلمٍ بالغٍ عاقلٍ قادر. قال تعالى: «شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ هُدًى لِّلنَّاسِ وَبَيِّنَاتٍ مِّنَ الْهُدَىٰ وَالْفُرْقَانِ».",
    keywords: ["ramadan", "رمضان", "9th month", "fasting month", "quran revealed month", "holy month", "obligatory fasting"],
  },
  {
    id: "kb153",
    category: "ramadan",
    question: "Why do Muslims fast in Ramadan?",
    arabicQuestion: "لِمَاذَا يَصُومُ المُسْلِمُونَ فِي رَمَضَان؟",
    answer:
      "Muslims fast in Ramadan as an act of worship prescribed by Allah, to attain taqwa (God-consciousness), to commemorate the revelation of the Qur'an, to experience the hunger of the poor, and to discipline the soul. Allah says: 'O you who believe, fasting has been prescribed upon you as it was upon those before you, that you may attain taqwa.' It is also the month of forgiveness and liberation from Hell.",
      arabicAnswer:
        "يصوم المسلمون رمضان عبادةً لله، لتحقيق التقوى، وإحياءً لذكرى نزول القرآن، ومعرفةً لجوع الفقير، ورياضةً للنفس. قال تعالى: «يَا أَيُّهَا الَّذِينَ آمَنُوا كُتِبَ عَلَيْكُمُ الصِّيَامُ كَمَا كُتِبَ عَلَى الَّذِينَ مِن قَبْلِكُمْ لَعَلَّكُمْ تَتَّقُونَ». وهو شهر المغفرة والعتق من النار.",
    keywords: ["why fast ramadan", "purpose of fasting", "لماذا الصيام", "attain taqwa", "quran revelation", "discipline soul", "feel poor hunger"],
  },
  {
    id: "kb154",
    category: "ramadan",
    question: "What is Laylat al-Qadr (the Night of Decree)?",
    arabicQuestion: "مَا هِيَ لَيْلَةُ القَدْر؟",
    answer:
      "Laylat al-Qadr is the night in which the Qur'an was first revealed, a night better than a thousand months. Worship on it is more rewarding than a thousand months of worship. Allah revealed an entire surah about it: 'Indeed, We sent it down on the Night of Decree. And what will make you know what the Night of Decree is? The Night of Decree is better than a thousand months.'",
      arabicAnswer:
        "ليلة القدر هي الليلة التي نزل فيها القرآن أولًا، خيرٌ من ألف شهر. فالعبادة فيها أفضل من عبادة ألف شهر. وأنزل الله فيها سورةً كاملة: «إِنَّا أَنزَلْنَاهُ فِي لَيْلَةِ الْقَدْرِ، وَمَا أَدْرَاكَ مَا لَيْلَةُ الْقَدْرِ، لَيْلَةُ الْقَدْرِ خَيْرٌ مِّنْ أَلْفِ شَهْرٍ».",
    keywords: ["laylat al-qadr", "night of decree", "ليلة القدر", "night of power", "better than 1000 months", "quran revealed night", "surah al-qadr"],
  },
  {
    id: "kb155",
    category: "ramadan",
    question: "When is Laylat al-Qadr?",
    arabicQuestion: "مَتَى تَكُونُ لَيْلَةُ القَدْر؟",
    answer:
      "The exact date of Laylat al-Qadr is hidden by Allah out of mercy, so that believers strive throughout the last ten nights. The Prophet ﷺ said: 'Seek it in the odd nights of the last ten: the 21st, 23rd, 25th, 27th, and 29th.' He also said: 'Seek Laylat al-Qadr in the last ten nights of Ramadan,' and the most likely is the 27th, though it can shift.",
      arabicAnswer:
        "أخفى الله تعيين ليلة القدر رحمةً لنا، ليجتهد المؤمنون في الليالي العشر الأواخر. قال النبي ﷺ: «التمسوها في الوتر من العشر الأواخر: ليلة إحدى وعشرين أو ثلاثٍ وعشرين أو خمسٍ وعشرين أو سبعٍ وعشرين أو تسعٍ وعشرين». وقال: «التمسوها في العشر الأواخر من رمضان»، وأرجحها ليلة سبعٍ وعشرين، وقد تتنقّل.",
    keywords: ["when is laylat al-qadr", "متى ليلة القدر", "last ten nights", "odd nights", "21 23 25 27 29", "27th ramadan", "seek laylatul qadr"],
  },
  {
    id: "kb156",
    category: "ramadan",
    question: "What is the dua for Laylat al-Qadr?",
    arabicQuestion: "مَا هُوَ دُعَاءُ لَيْلَةِ القَدْر؟",
    answer:
      "Aisha asked the Prophet ﷺ what to say if she knew which night was Laylat al-Qadr. He told her to say: 'Allahumma innaka 'afuwwun tuhibbul-'afwa fa'fu 'anni' (O Allah, You are the Pardoner, You love to pardon, so pardon me). It is the most comprehensive supplication for this night, focusing on Allah's forgiveness.",
      arabicAnswer:
        "سألت عائشةُ النبيَّ ﷺ ما تقول إن عرفت ليلة القدر. فقال: «قولي: اللهم إنك عفوٌّ تحب العفو فاعف عني». وهي أجمع دعاءٍ لهذه الليلة، ويتعلّق بمغفرة الله.",
    keywords: ["dua laylat al-qadr", "دعاء ليلة القدر", "allahumma innaka afuwwun", "aisha dua qadr", "pardoner supplication", "forgiveness qadr night"],
  },
  {
    id: "kb157",
    category: "ramadan",
    question: "What is I'tikaf?",
    arabicQuestion: "مَا هُوَ الِاعْتِكَاف؟",
    answer:
      "I'tikaf is the Sunnah of secluding oneself in the mosque for worship, particularly during the last ten days and nights of Ramadan, in search of Laylat al-Qadr. The Prophet ﷺ practiced it every Ramadan until his death. One in I'tikaf devotes time to prayer, Qur'an recitation, dhikr, and reflection, leaving worldly engagements except for essentials.",
      arabicAnswer:
        "الاعتكاف سنةُ الانقطاع في المسجد للعبادة، خاصةً في العشر الأواخر من رمضان، التماسًا لليلة القدر. وكان النبي ﷺ يفعله كل رمضان حتى مات. ويقضي المعتكف وقته في الصلاة وتلاوة القرآن والذكر والتأمل، تاركًا شواغل الدنيا إلا الضرورة.",
    keywords: ["itikaf", "i'tikaf", "الاعتكاف", "mosque seclusion", "last ten ramadan", "worship seclusion", "seeking laylat al-qadr"],
  },
  {
    id: "kb158",
    category: "ramadan",
    question: "What is the Sunnah of Tarawih in Ramadan?",
    arabicQuestion: "مَا هِيَ سُنَّةُ التَّرَاوِيحِ فِي رَمَضَان؟",
    answer:
      "Tarawih is a Sunnah mu'akkadah prayer performed in congregation each night of Ramadan after Isha. The Prophet ﷺ led it for three nights then stopped, fearing it would become obligatory; 'Umar later revived the congregational form with Ubayy ibn Ka'b leading. The number of rak'ahs varies; 8 or 20 are both practiced, followed by Witr.",
      arabicAnswer:
        "التراويح سنةٌ مؤكدةٌ تُصلى جماعة كل ليلةٍ من رمضان بعد العشاء. أَمَّ بها النبي ﷺ ثلاث ليالٍ ثم توقف خشية الفرض، ثم أحيا عمر صيغتها الجماعية بإمامة أُبيِّ بن كعب. ويختلف عدد الركعات؛ فثمانٍ وعشرون كلاهما مأثور، ويُتبع بالوتر.",
    keywords: ["tarawih sunnah", "ramadan night prayer", "سنة التراويح", "congregation ramadan", "8 or 20 rakats", "ubayy ibn kab", "umar revival"],
  },
  {
    id: "kb159",
    category: "ramadan",
    question: "Can a traveler break the fast in Ramadan?",
    arabicQuestion: "هَلْ يَجُوزُ لِلْمُسَافِرِ الفِطْرُ فِي رَمَضَان؟",
    answer:
      "Yes, a traveler is permitted to break the fast if the journey is of a distance that allows shortening prayers (approximately 80 km), even if not hardship. Allah says: 'Whoever is ill or on a journey, the same number [of days later].' The traveler may choose: fasting is permissible, and breaking the fast is permissible. Most scholars hold that breaking the fast is easier and preferred for the traveler.",
      arabicAnswer:
        "نعم، يجوز للمسافر الفطر إن كانت المسافة تُقصر فيها الصلاة (نحو 80 كيلومترًا)، وإن لم يكن مشقة. قال تعالى: «فَمَن كَانَ مِنكُم مَّرِيضًا أَوْ عَلَىٰ سَفَرٍ فَعِدَّةٌ مِّنْ أَيَّامٍ أُخَرَ». وللمسافر الخيار: الصيام جائز، والفطر جائز، وأكثر العلماء على أن الفطر أيسر وأفضل للمسافر.",
    keywords: ["traveler fasting", "musafir fast", "المسافر الفطر", "break fast travel", "qasr distance", "make up missed fast", "travel concession"],
  },
  {
    id: "kb160",
    category: "ramadan",
    question: "What if a woman is menstruating during Ramadan?",
    arabicQuestion: "مَاذَا لَوْ كَانَتِ المَرْأَةُ حَائِضًا فِي رَمَضَان؟",
    answer:
      "A menstruating woman does not fast or pray during her period; it is forbidden for her to do so. She must make up the missed fasts later, but not the missed prayers. The Prophet ﷺ was asked about this and Aisha reported: 'We were commanded to make up the fasts, but we were not commanded to make up the prayers.' Once pure, she resumes fasting and praying.",
      arabicAnswer:
        "الحائض لا تصوم ولا تُصلّي في حيضها، ويَحرُم عليها ذلك. وتقضي الصوم لاحقًا دون الصلاة. وسُئل النبي ﷺ عن ذلك، فقالت عائشة: «كنا نُؤمر بقضاء الصيام ولا نُؤمر بقضاء الصلاة». فإذا طهرت استأنفت الصيام والصلاة.",
    keywords: ["menstruation ramadan", "hayd fasting", "الحائض رمضان", "make up fasts not prayers", "aisha hadith", "women ramadan", "period fasting"],
  },
  {
    id: "kb161",
    category: "ramadan",
    question: "What happens at the end of Ramadan?",
    arabicQuestion: "مَاذَا يَحْدُثُ فِي نِهَايَةِ رَمَضَان؟",
    answer:
      "At the end of Ramadan, Muslims pay Zakat al-Fitr before the Eid prayer, then celebrate Eid al-Fitr on the 1st of Shawwal. The Eid prayer is a congregational Sunnah of two rak'ahs with extra takbirs, followed by a khutbah. It is Sunnah to eat dates before going, take a different route to and from the prayer ground, and exchange greetings.",
      arabicAnswer:
        "في نهاية رمضان يُخرج المسلمون زكاة الفطر قبل صلاة العيد، ثم يحتفلون بعيد الفطر في أول شوال. وصلاة العيد سنة جماعة، ركعتان فيهما تكبيراتٌ زائدة، تتبعها خطبة. ويُستحب أكل التمر قبل الخروج، واختلاف الطريق إلى المصلى ومنه، وتبادل التهاني.",
    keywords: ["end of ramadan", "نهاية رمضان", "zakat al-fitr", "eid al-fitr", "1 shawwal", "eid prayer", "celebrate end ramadan"],
  },

  // ===================== EID =====================
  {
    id: "kb162",
    category: "eid",
    question: "What is Eid al-Fitr?",
    arabicQuestion: "مَا هُوَ عِيدُ الفِطْر؟",
    answer:
      "Eid al-Fitr is the festival marking the end of Ramadan, on the 1st of Shawwal. It is one of the two annual Islamic festivals, a day of gratitude and joy after a month of fasting. It is Sunnah to eat before the Eid prayer (preferably dates), give Zakat al-Fitr, wear one's best clothes, apply perfume (for men), greet others with 'Eid Mubarak,' and the Eid prayer is performed in congregation.",
      arabicAnswer:
        "عيد الفطر هو العيد الذي يلي رمضان، في أول شوال. وهو أحد العيدين السنويين، يوم شكرٍ وفرحٍ بعد شهر الصوم. ويُستحب الأكل قبل الصلاة (تمرًا)، وإخراج زكاة الفطر، ولبس أحسن الثياب، والطيب (للرجال)، والتهنئة بـ«عيد مبارك»، وأداء صلاة العيد جماعة.",
    keywords: ["eid al-fitr", "عيد الفطر", "1 shawwal", "end of ramadan festival", "eid prayer", "zakat al-fitr", "festival of breaking fast"],
  },
  {
    id: "kb163",
    category: "eid",
    question: "What is Eid al-Adha?",
    arabicQuestion: "مَا هُوَ عِيدُ الأَضْحَى؟",
    answer:
      "Eid al-Adha is the festival of sacrifice, on the 10th of Dhul-Hijjah, the day after the Day of Arafah. It commemorates Prophet Ibrahim's willingness to sacrifice his son Ismail in obedience to Allah, and the pilgrims of Hajj stone the Jamarat and offer their sacrifices. Muslims worldwide offer the Udhiyyah (qurbani) and distribute its meat to family, friends, and the poor.",
      arabicAnswer:
        "عيد الأضحى عيد النحر، في العاشر من ذي الحجة، اليوم الذي يلي يوم عرفة. يُحيي ذكرى استعداد إبراهيم لذبح ابنه إسماعيل طاعةً لله، ويرمي حجاج البيت الجمرات ويُقدّمون ضحاياهم. ويُضحّي المسلمون في كل مكانٍ بالأضحية ويُوزّعون لحمها على الأهل والأصدقاء والفقراء.",
    keywords: ["eid al-adha", "عيد الأضحى", "10 dhul hijjah", "festival of sacrifice", "ibrahim ismail", "udhiyyah", "qurbani", "hajj sacrifice"],
  },
  {
    id: "kb164",
    category: "eid",
    question: "How is Eid al-Fitr celebrated?",
    arabicQuestion: "كَيْفَ يُحْتَفَلُ بِعِيدِ الفِطْر؟",
    answer:
      "On the morning of Eid al-Fitr, one performs ghusl, wears one's best clothes, applies perfume (men), eats an odd number of dates before going to the prayer, recites the takbirat of Eid on the way, takes one route to the prayer ground and a different one back, prays the Eid prayer, listens to the khutbah, gives Zakat al-Fitr before the prayer, visits family, and exchanges greetings and gifts.",
      arabicAnswer:
        "في صباح عيد الفطر يغتسل المسلم، ويلبس أحسن ثيابه، ويطيّب (الرجال)، ويأكل وترًا من التمر قبل الخروج، ويُكبّر تكبيرات العيد في طريقه، ويذهب من طريقٍ ويرجع من آخر، ويُصلّي العيد، ويستمع للخطبة، ويُخرج زكاة الفطر قبل الصلاة، ويزور أهله، ويتبادل التهاني والهدايا.",
    keywords: ["eid al-fitr celebration", "eid celebration", "كيفية عيد الفطر", "eid ghusl", "eid clothes", "dates before eid", "eid takbirat", "eid gifts"],
  },
  {
    id: "kb165",
    category: "eid",
    question: "What is the Eid prayer?",
    arabicQuestion: "مَا هِيَ صَلَاةُ العِيد؟",
    answer:
      "The Eid prayer is a Sunnah mu'akkadah consisting of two rak'ahs, prayed in congregation after the sun has risen (about 15 minutes after sunrise to before Dhuhr). The first rak'ah has seven extra takbirs before recitation, and the second has five. It is followed by a khutbah which is Sunnah to attend but not obligatory. Women are encouraged to attend even menstruating ones, who sit and witness the supplications.",
      arabicAnswer:
        "صلاة العيد سنةٌ مؤكدة، ركعتان تُصليان جماعة بعد ارتفاع الشمس (نحو ربع ساعة بعد الشروق إلى ما قبل الظهر). في الركعة الأولى سبع تكبيراتٍ زوائد قبل القراءة، وفي الثانية خمس. تتبعها خطبة يُستحب حضورها ولا تجب. ويُرغَّب للنساء حضورها حتى الحيض، فيجلسن ويشهدن الدعاء.",
    keywords: ["eid prayer", "صلاة العيد", "two rakats", "seven five takbirs", "eid khutbah", "after sunrise", "sunnah muakkadah"],
  },
  {
    id: "kb166",
    category: "eid",
    question: "What is the Udhiyyah (Eid sacrifice)?",
    arabicQuestion: "مَا هِيَ الأُضْحِيَّة؟",
    answer:
      "The Udhiyyah is the sacrifice of an animal (sheep, goat, cow, or camel) on the days of Eid al-Adha (10th–13th Dhul-Hijjah). It is a Sunnah mu'akkadah (strongly emphasized) on every Muslim who can afford it, commemorating Ibrahim's sacrifice. The animal must meet age and quality requirements, be slaughtered with Bismillah, and the meat is divided: one-third for the household, one-third as gifts, one-third for the poor.",
      arabicAnswer:
        "الأضحية ما يُذبح من بهيمة الأنعام (ضأنٌ أو معزٌ أو بقرٌ أو إبل) في أيام عيد الأضحى (10–13 ذي الحجة). وهي سنةٌ مؤكدة على كل مسلمٍ قادر، إحياءً لذكرى تضحية إبراهيم. ويُشترط فيها السنّ والسلامة، وأن تُذبح بسم الله، ويُقسّم لحمها: ثلثٌ للبيت، ثلثٌ هدية، ثلثٌ للفقراء.",
    keywords: ["udhiyyah", "qurbani", "الأضحية", "eid sacrifice", "ibrahim sacrifice", "sheep goat cow camel", "three portions meat", "10 to 13 dhul hijjah"],
  },
  {
    id: "kb167",
    category: "eid",
    question: "What are the Takbirat of Eid?",
    arabicQuestion: "مَا هِيَ تَكْبِيرَاتُ العِيد؟",
    answer:
      "The Takbirat of Eid is the proclamation: 'Allahu Akbar, Allahu Akbar, la ilaha illa Allah, Allahu Akbar, Allahu Akbar, wa lillahil-hamd.' For Eid al-Adha it is Sunnah to recite after every obligatory prayer from Fajr of the 9th of Dhul-Hijjah until Asr of the 13th. For Eid al-Fitr it is recited on the way to the Eid prayer. It is a public declaration of Allah's greatness.",
      arabicAnswer:
        "تكبيرات العيد قول: «الله أكبر، الله أكبر، لا إله إلا الله، والله أكبر، الله أكبر، ولله الحمد». وفي عيد الأضحى يُشرع التكبير بعد كل صلاةٍ مفروضة من فجر التاسع من ذي الحجة إلى عصر الثالث عشر. وفي عيد الفطر يُكبّر في طريقه إلى المصلى. وهو إعلانٌ عام لعظمة الله.",
    keywords: ["takbirat eid", "تكبيرات العيد", "allahu akbar eid", "eid takbir", "takbir tashreeq", "eid proclamation"],
  },

  // ===================== HISTORY =====================
  {
    id: "kb168",
    category: "history",
    question: "When did the Hijri calendar begin?",
    arabicQuestion: "مَتَى بَدَأَ التَّقْوِيمُ الهِجْرِي؟",
    answer:
      "The Hijri calendar was established during the caliphate of 'Umar ibn al-Khattab in 17 AH (638 CE), after consultation with the companions, who agreed to start the calendar from the year of the Hijrah (the migration of the Prophet ﷺ from Makkah to Madinah in 622 CE). The first month of the Hijri year is Muharram.",
      arabicAnswer:
        "أُسّس التقويم الهجري في خلافة عمر بن الخطاب سنة 17 هـ (638 م)، بعد مشاورة الصحابة، الذين أجمعوا على جعل بدايته سنة الهجرة (هجرة النبي ﷺ من مكة إلى المدينة عام 622 م). وأول شهرٍ في السنة الهجرية محرّم.",
    keywords: ["hijri calendar", "التقويم الهجري", "islamic calendar", "umar calendar", "17 ah", "622 ce", "muharram first month", "hijrah start"],
  },
  {
    id: "kb169",
    category: "history",
    question: "What was the Hijrah?",
    arabicQuestion: "مَا هِيَ الهِجْرَة؟",
    answer:
      "The Hijrah was the migration of Prophet Muhammad ﷺ and the Muslims from Makkah to Madinah in 622 CE, after years of persecution in Makkah. They left on the invitation of the people of Yathrib (later Madinah) who had accepted Islam. The Prophet ﷺ and Abu Bakr hid in the Cave of Thawr for three days while pursued, then traveled to Madinah, marking the start of the Islamic state.",
      arabicAnswer:
        "الهجرة هي انتقال النبي ﷺ والمسلمين من مكة إلى المدينة عام 622 م، بعد سنواتٍ من الاضطهاد في مكة. خرجوا بدعوةٍ من أهل يثرب (المدينة) الذين أسلموا. واختبأ النبي ﷺ وأبو بكر في غار ثور ثلاثًا وهم يُطاردون، ثم ساروا إلى المدينة، فكان ذلك بداية الدولة الإسلامية.",
    keywords: ["hijrah", "migration", "الهجرة", "makkah to madinah", "622 ce", "cave thawr", "abu bakr", "yathrib", "islamic state beginning"],
  },
  {
    id: "kb170",
    category: "history",
    question: "Who were the four Rightly-Guided Caliphs (Rashidun)?",
    arabicQuestion: "مَنْ هُمُ الخُلَفَاءُ الرَّاشِدُون؟",
    answer:
      "The Rashidun are the first four caliphs after the Prophet ﷺ: Abu Bakr as-Siddiq (11–13 AH), 'Umar ibn al-Khattab (13–23 AH), 'Uthman ibn 'Affan (23–35 AH), and 'Ali ibn Abi Talib (35–40 AH). The Prophet ﷺ said: 'The caliphate after me will be thirty years, then it will become a biting kingship.' They are called 'Rightly-Guided' for their strict adherence to the Qur'an and Sunnah.",
      arabicAnswer:
        "الراشدون هم الخلفاء الأربعة الأول بعد النبي ﷺ: أبو بكر الصديق (11–13 هـ)، وعمر بن الخطاب (13–23 هـ)، وعثمان بن عفان (23–35 هـ)، وعلي بن أبي طالب (35–40 هـ). وقال النبي ﷺ: «الخلافة بعدي ثلاثون سنة، ثم تكون مُلكًا عضوضًا». وسُمّوا راشدين لاستمساكهم بالكتاب والسنة.",
    keywords: ["rashidun", "rightly guided caliphs", "الخلفاء الراشدون", "abu bakr umar uthman ali", "first four caliphs", "30 years caliphate"],
  },
  {
    id: "kb171",
    category: "history",
    question: "What was the Battle of Badr?",
    arabicQuestion: "مَا هِيَ غَزْوَةُ بَدْر؟",
    answer:
      "The Battle of Badr took place on the 17th of Ramadan, 2 AH (624 CE), between 313 Muslims led by the Prophet ﷺ and around 1,000 Makkan Quraysh. The Muslims won decisively with divine assistance, and many chiefs of Quraysh were killed. Allah called it 'the Day of Criterion' (Yawm al-Furqan), when Allah distinguished truth from falsehood.",
      arabicAnswer:
        "وقعت غزوة بدر في السابع عشر من رمضان سنة 2 هـ (624 م)، بين 313 مسلمًا بقيادة النبي ﷺ ونحو ألفٍ من قريش. فنصر الله المسلمين نصرًا مؤزّرًا، وقُتل كثيرٌ من صناديد قريش. وسمّاها الله «يوم الفرقان»، اليوم الذي فرّق الله فيه بين الحق والباطل.",
    keywords: ["battle of badr", "غزوة بدر", "2 ah", "17 ramadan", "313 vs 1000", "yawm al-furqan", "day of criterion", "quraysh"],
  },
  {
    id: "kb172",
    category: "history",
    question: "What was the Battle of Uhud?",
    arabicQuestion: "مَا هِيَ غَزْوَةُ أُحُد؟",
    answer:
      "The Battle of Uhud took place in Shawwal, 3 AH (625 CE), when the Quraysh returned to avenge Badr. The Muslims initially won, but the archers the Prophet ﷺ had stationed on the mountain disobeyed his command, descended for the spoils, and the Muslims were defeated from behind. The Prophet's uncle Hamza was martyred, and the Prophet ﷺ himself was injured.",
      arabicAnswer:
        "وقعت غزوة أُحُد في شوال سنة 3 هـ (625 م)، حين رجعت قريش تنتقم لبدر. فاز المسلمون أول الأمر، لكن الرماة الذين وضعهم النبي ﷺ على الجبل عصوه ونزلوا للغنائم، فأُتي المسلمون من خلفهم. واستُشهد عمه حمزة، وجُرح النبي ﷺ نفسه.",
    keywords: ["battle of uhud", "غزوة أحد", "3 ah", "shawwal", "archers disobeyed", "hamza martyred", "prophet injured", "quraysh revenge"],
  },
  {
    id: "kb173",
    category: "history",
    question: "What was the Treaty of Hudaybiyyah?",
    arabicQuestion: "مَا هُوَ صُلْحُ الحُدَيْبِيَة؟",
    answer:
      "The Treaty of Hudaybiyyah was a peace agreement in Dhul-Qa'dah, 6 AH (628 CE) between the Prophet ﷺ and the Quraysh, when the Muslims were prevented from entering Makkah for Umrah. Though its terms appeared unfavorable, Allah called it 'a clear victory' (Fath Mubin), and in the two years of peace that followed, more people accepted Islam than in all the previous years combined.",
      arabicAnswer:
        "صلح الحديبية معاهدة سلامٍ في ذي القعدة سنة 6 هـ (628 م) بين النبي ﷺ وقريش، حين صُدّ المسلمون عن دخول مكة للعمرة. ورغم ما يبدو في شروطها من إجحاف، سمّاها الله «فتحًا مبينًا»، وفي سنتي السلم اللتين تبعاها أسلم من الناس أكثر مما أسلم في كل السنين قبلهما.",
    keywords: ["treaty of hudaybiyyah", "صلح الحديبية", "6 ah", "peace agreement", "clear victory", "fath mubin", "umrah prevented", "quraysh"],
  },
  {
    id: "kb174",
    category: "history",
    question: "What was the Conquest of Makkah?",
    arabicQuestion: "مَا هُوَ فَتْحُ مَكَّة؟",
    answer:
      "The Conquest of Makkah occurred in Ramadan, 8 AH (630 CE), when the Prophet ﷺ marched on Makkah with 10,000 Muslims after the Quraysh broke the Treaty of Hudaybiyyah. The city surrendered with little resistance; the Prophet ﷺ entered humbly, destroyed the 360 idols around the Ka'bah, recited 'Truth has come and falsehood has departed,' and granted general amnesty to its people.",
      arabicAnswer:
        "فتح مكة كان في رمضان سنة 8 هـ (630 م)، حين زحف النبي ﷺ على مكة بعشرة آلافٍ من المسلمين بعد أن نقضت قريش صلح الحديبية. فاستسلمت المدينة بلا مقاومةٍ تُذكر، ودخل النبي ﷺ متواضعًا، وحطّم 360 صنمًا حول الكعبة، وتلا: «جَاءَ الْحَقُّ وَزَهَقَ الْبَاطِلُ»، وعفا عن أهلها عفوًا عامًا.",
    keywords: ["conquest of makkah", "فتح مكة", "8 ah", "ramadan", "10,000 muslims", "destroyed idols", "amnesty", "quraysh surrender"],
  },
  {
    id: "kb175",
    category: "history",
    question: "What was the Farewell Pilgrimage (Hajjat al-Wada)?",
    arabicQuestion: "مَا هِيَ حَجَّةُ الوَدَاع؟",
    answer:
      "The Farewell Pilgrimage was the only Hajj performed by the Prophet ﷺ, in 10 AH (632 CE), attended by over 100,000 companions. On the Day of Arafah he delivered the famous Farewell Sermon covering the sanctity of life, property, and honor; the rights of women; the abolition of pre-Islamic practices; and brotherhood. On this day Allah revealed: 'Today I have perfected for you your religion.'",
      arabicAnswer:
        "حجة الوداع هي الحجة الوحيدة التي حجّها النبي ﷺ، سنة 10 هـ (632 م)، بحضور أكثر من مئة ألف صحابي. وفي يوم عرفة ألقى خطبة الوداع المشهورة، تناولت حرمة الدماء والأموال والأعراض، وحقوق النساء، وإلغاء العادات الجاهلية، والأخوّة. وفي ذلك اليوم نزل: «الْيَوْمَ أَكْمَلْتُ لَكُمْ دِينَكُمْ».",
    keywords: ["farewell pilgrimage", "hajjat al-wada", "حجة الوداع", "10 ah", "farewell sermon", "day of arafah", "100000 companions", "perfected religion"],
  },

  // ===================== PILLARS OF ISLAM =====================
  {
    id: "kb176",
    category: "pillars",
    question: "What are the Five Pillars of Islam?",
    arabicQuestion: "مَا هِيَ أَرْكَانُ الإِسْلَامِ الخَمْسَة؟",
    answer:
      "The Five Pillars of Islam are the foundation of the faith, as the Prophet ﷺ said in the Hadith of Jibril: 'Islam is built on five: testifying that there is no god but Allah and that Muhammad is His Messenger; establishing the prayer; giving Zakat; fasting Ramadan; and performing Hajj to the House for whoever is able.' These are the framework of a Muslim's worship and life.",
      arabicAnswer:
        "أركان الإسلام الخمسة هي أساس الدين، كما قال النبي ﷺ في حديث جبريل: «بُني الإسلام على خمس: شهادة أن لا إله إلا الله وأن محمدًا رسول الله، وإقام الصلاة، وإيتاء الزكاة، وصوم رمضان، وحج البيت لمن استطاع إليه سبيلًا». وهي إطار عبادة المسلم وحياته.",
    keywords: ["five pillars of islam", "أركان الإسلام", "shahadah salah zakat sawm hajj", "pillars of islam", "hadith of jibril", "foundation of islam"],
  },
  {
    id: "kb177",
    category: "pillars",
    question: "What is the Shahadah (testimony of faith)?",
    arabicQuestion: "مَا هِيَ الشَّهَادَة؟",
    answer:
      "The Shahadah is the first pillar of Islam: 'Ash-hadu an la ilaha illa Allah, wa ash-hadu anna Muhammadan rasul Allah' (I bear witness that there is no deity but Allah, and I bear witness that Muhammad is the Messenger of Allah). It is the key to entering Islam, and one must understand, believe, and act upon it. Its meaning negates all false gods and affirms Allah alone as worthy of worship.",
      arabicAnswer:
        "الشهادة هي الركن الأول من أركان الإسلام: «أشهد أن لا إله إلا الله، وأشهد أن محمدًا رسول الله». وهي مفتاح دخول الإسلام، ويجب فهمها والتصديق بها والعمل بمقتضاها. ومعناها ينفي كل إلهٍ باطل، ويُثبت أن الله وحده هو المعبود الحق.",
    keywords: ["shahadah", "الشهادة", "testimony of faith", "la ilaha illa allah", "muhammad rasul allah", "first pillar", "key to islam"],
  },
  {
    id: "kb178",
    category: "pillars",
    question: "Why is Salah the second pillar of Islam?",
    arabicQuestion: "لِمَاذَا الصَّلَاةُ هِيَ الرُّكْنُ الثَّانِي؟",
    answer:
      "Salah is the second pillar because after declaring faith in the heart and tongue, the next obligation is the regular worship that connects the servant to Allah five times daily. It is the first deed about which one will be questioned on the Day of Judgment. The Prophet ﷺ said: 'Between a man and disbelief and polytheism is the abandonment of the prayer.'",
      arabicAnswer:
        "الصلاة هي الركن الثاني، لأنه بعد إقرار الإيمان بالقلب واللسان تأتي العبادة الدائمة التي تربط العبد بربه خمس مراتٍ في اليوم. وهي أول ما يُحاسَب عليه العبد يوم القيامة. وقال النبي ﷺ: «بين الرجل وبين الكفر والشرك ترك الصلاة».",
    keywords: ["salah second pillar", "why prayer", "importance of salah", "لماذا الصلاة ركن ثاني", "first questioned deed", "between man and disbelief"],
  },
  {
    id: "kb179",
    category: "pillars",
    question: "What is the meaning of Sawm as a pillar?",
    arabicQuestion: "مَا مَعْنَى الصَّوْمِ كَرُكْن؟",
    answer:
      "Sawm (fasting) as a pillar refers specifically to the obligatory fasting of the month of Ramadan, the fourth pillar of Islam. It trains the believer in self-discipline, consciousness of Allah, empathy for the poor, and gratitude. The Prophet ﷺ said: 'When Ramadan comes, the gates of Paradise are opened, the gates of Hell are closed, and the devils are chained.'",
      arabicAnswer:
        "الصوم كركنٍ يُقصد به صيام شهر رمضان المفروض، الركن الرابع من الإسلام. ويُربّي المؤمن على الانضباط، ومراقبة الله، والإحساس بالفقراء، والشكر. وقال النبي ﷺ: «إذا جاء رمضان فُتحت أبواب الجنة، وأُغلقت أبواب النار، وصُفّدت الشياطين».",
    keywords: ["sawm as pillar", "fasting pillar", "الصوم ركن", "fourth pillar", "ramadan fasting", "gates of paradise opened", "discipline empathy"],
  },
  {
    id: "kb180",
    category: "pillars",
    question: "What is the significance of Hajj as a pillar?",
    arabicQuestion: "مَا أَهَمِّيَّةُ الحَجِّ كَرُكْن؟",
    answer:
      "Hajj is the fifth pillar, obligatory once in a lifetime for those able. It is a profound demonstration of the universality of Islam — millions of believers of every race and nation gather in Makkah in equal simplicity, commemorating the legacy of Ibrahim, Ismail, and Hajar. Hajj purifies from sins, renews devotion, and connects the Muslim to the original monotheistic heritage.",
      arabicAnswer:
        "الحج هو الركن الخامس، يجب مرةً في العمر لمن استطاع. وهو يُظهر عالمية الإسلام بجلاء — إذ يجتمع في مكة ملايين المؤمنين من كل عرقٍ وأمة، على السواء في البساطة، إحياءً لميراث إبراهيم وإسماعيل وهاجر. ويُطهّر الحج من الذنوب، ويُجدد الإخلاص، ويصل المسلم بأصله التوحيد.",
    keywords: ["hajj pillar", "significance of hajj", "أهمية الحج", "fifth pillar", "once in a lifetime", "ibrahim ismail hajar", "universality islam"],
  },

  // ===================== IMAN (PILLARS OF FAITH) =====================
  {
    id: "kb181",
    category: "iman",
    question: "What are the Six Pillars of Iman (faith)?",
    arabicQuestion: "مَا هِيَ أَرْكَانُ الإِيمَانِ السِّتَّة؟",
    answer:
      "The Six Pillars of Iman, as the Prophet ﷺ defined in the Hadith of Jibril, are: belief in Allah, His angels, His books, His messengers, the Last Day, and divine decree (Qadar) — both the good and the bad of it. These are the foundational beliefs of a Muslim, and denying any of them takes one out of the fold of Islam.",
      arabicAnswer:
        "أركان الإيمان الستة كما عرّفها النبي ﷺ في حديث جبريل هي: الإيمان بالله، وملائكته، وكتبه، ورسله، واليوم الآخر، والقدر خيره وشره. وهي أصول اعتقاد المسلم، وجحود أيٍّ منها يُخرج من الملّة.",
    keywords: ["six pillars of iman", "أركان الإيمان", "beliefs in islam", "iman pillars", "allah angels books messengers last day qadar", "hadith of jibril"],
  },
  {
    id: "kb182",
    category: "iman",
    question: "Who are the Angels (Mala'ikah) in Islam?",
    arabicQuestion: "مَنْ هُمُ المَلَائِكَةُ فِي الإِسْلَام؟",
    answer:
      "Angels are noble creations of Allah made from light, who never disobey Him and do as He commands. They have no free will to sin. Among the greatest are Jibril (revelation), Mika'il (rain and provision), Israfil (the Trumpet), the Angel of Death, Malik (guardian of Hell), and Ridwan (guardian of Paradise). Each person has two recording angels, and angels protect and accompany humans.",
      arabicAnswer:
        "الملائكة خلقٌ كريمٌ من نور، لا يعصون الله ما أمرهم ويفعلون ما يُؤمرون، ولا يملكون اختيار المعصية. ومن أعظمهم: جبريل (الوحي)، وميكائيل (القطر والرزق)، وإسرافيل (النفخ في الصور)، وملك الموت، ومالك (خازن النار)، ورضوان (خازن الجنة). ولكل شخصٍ ملكان يكتبان عمله، وملائكةٌ يحمون الإنسان ويصاحبونه.",
    keywords: ["angels in islam", "malaikah", "الملائكة", "jibril mikail israfil", "angel of death", "malik ridwan", "recording angels", "made of light"],
  },
  {
    id: "kb183",
    category: "iman",
    question: "What are the divine books in Islam?",
    arabicQuestion: "مَا هِيَ الكُتُبُ السَّمَاوِيَّةُ فِي الإِسْلَام؟",
    answer:
      "Muslims believe in all the books Allah revealed to His messengers: the Qur'an to Muhammad ﷺ, the Tawrah (Torah) to Musa, the Injil (Gospel) to Isa, the Zabur (Psalms) to Dawud, and the Suhuf (Scrolls) to Ibrahim and Musa. Allah mentions these in the Qur'an. The Qur'an is the final book, confirming and abrogating the previous ones, and is the only one preserved unchanged.",
      arabicAnswer:
        "يؤمن المسلمون بجميع الكتب التي أنزلها الله على رسله: القرآن على محمد ﷺ، والتوراة على موسى، والإنجيل على عيسى، والزبور على داود، وصحف إبراهيم وموسى. وقد ذكرها الله في القرآن. والقرآن هو الكتاب الأخير، مُصدّقٌ لما قبله وناسخٌ له، وهو الوحيد المحفوظ من التحريف.",
    keywords: ["divine books", "revealed books", "الكتب السماوية", "quran tawrah injil", "zabur suhuf", "ibrahim musa dawud isa muhammad", "preserved quran"],
  },
  {
    id: "kb184",
    category: "iman",
    question: "Who are the Messengers of Allah?",
    arabicQuestion: "مَنْ هُمْ رُسُلُ الله؟",
    answer:
      "Messengers (rusul) are humans chosen by Allah to receive revelation and convey it to their people. The difference between a nabi (prophet) and a rasul (messenger) is that a messenger receives a new scripture or law, while a prophet follows the law of a previous messenger. The Ulul-'Azm — the five greatest — are Nuh, Ibrahim, Musa, Isa, and Muhammad ﷺ. Belief in all of them is required of every Muslim.",
      arabicAnswer:
        "الرسل بشرٌ اختارهم الله ليُنزل عليهم الوحي ويُبلّغوه أقوامهم. والفرق بين النبي والرسول أن الرسول يُنزَل عليه كتابٌ أو شريعةٌ جديدة، والنبي يتبع شريعة من قبله. وأولو العزم — الخمسة — هم نوحٌ وإبراهيم وموسى وعيسى ومحمد ﷺ. والإيمان بهم جميعًا واجبٌ على كل مسلم.",
    keywords: ["messengers of allah", "rusul", "رسل الله", "prophets vs messengers", "ulul azm", "nuh ibrahim musa isa muhammad", "chosen humans"],
  },
  {
    id: "kb185",
    category: "iman",
    question: "What is the Last Day (Yawm al-Qiyamah) in Islam?",
    arabicQuestion: "مَا هُوَ اليَوْمُ الآخِرُ فِي الإِسْلَام؟",
    answer:
      "The Last Day begins with the blowing of the Trumpet by Israfil, after which all of creation dies, then Allah resurrects them for judgment. Every person will be questioned about their faith and deeds, their deeds weighed on the Scale, and given their book in the right hand (saved) or left (destroyed). The believers enter Jannah (Paradise) and the disbelievers enter Jahannam (Hell). Belief in it is the fifth pillar of Iman.",
      arabicAnswer:
        "اليوم الآخر يبدأ بنفخ إسرافيل في الصور، فيموت جميع الخلق، ثم يُحييهم الله للحساب. ويُسأل كل امرئٍ عن إيمانه وعمله، وتُوزن أعماله في الميزان، ويُعطى كتابه بيمينه (ناجٍ) أو بشماله (هالك). فالمؤمنون في الجنة والكافرون في النار. والإيمان به هو الركن الخامس من أركان الإيمان.",
    keywords: ["last day", "yawm al-qiyamah", "اليوم الآخر", "day of judgment", "resurrection", "scale of deeds", "book of deeds", "trumpet israfil", "jannah jahannam"],
  },

  // ===================== NAMES OF ALLAH =====================
  {
    id: "kb186",
    category: "names",
    question: "What are the 99 Names of Allah (Asma' al-Husna)?",
    arabicQuestion: "مَا هِيَ أَسْمَاءُ اللهِ الحُسْنَى؟",
    answer:
      "Asma' al-Husna are the beautiful names of Allah, of which 99 are famously enumerated. The Prophet ﷺ said: 'Allah has ninety-nine names, one hundred less one; whoever enumerates them enters Paradise.' Enumerating means memorizing, understanding, and acting upon their meanings. Allah has names beyond these known only to Him. Each name describes a perfect attribute of Allah.",
      arabicAnswer:
        "الأسماء الحسنى هي أسماء الله الحسنى، ذُكر منها تسعةٌ وتسعون. وقال النبي ﷺ: «إن لله تسعةً وتسعين اسمًا مئةً إلا واحدًا، من أحصاها دخل الجنة». والإحصاء: حفظها وفهم معانيها والعمل بمقتضاها. ولله أسماءٌ سواها لا يعلمها إلا هو. وكل اسمٍ يصف كمالًا من صفات الله.",
    keywords: ["99 names of allah", "asma al-husna", "الأسماء الحسنى", "beautiful names", "whoever enumerates enters paradise", "divine names"],
  },
  {
    id: "kb187",
    category: "names",
    question: "What is the meaning of the name Ar-Rahman?",
    arabicQuestion: "مَا مَعْنَى اسْمِ الرَّحْمَن؟",
    answer:
      "Ar-Rahman means 'the Most Gracious' or 'the Entirely Merciful' — the One whose mercy encompasses all of creation, believers and disbelievers, in this life. It is a name exclusive to Allah, not given to any of His creation. It appears most prominently at the opening of every surah except at-Tawbah, paired with Ar-Rahim in 'Bismillah ar-Rahman ar-Rahim.'",
      arabicAnswer:
        "الرحمن معناه: الواسع الرحمة، الذي شملت رحمته كل الخلق مؤمنهم وكافرهم في الدنيا. وهو اسمٌ مختصٌّ بالله لا يُسمّى به غيره. ويظهر في أول كل سورةٍ إلا التوبة، مقترنًا بالرحيم في «بسم الله الرحمن الرحيم».",
    keywords: ["ar-rahman", "الرحمن", "most gracious", "entirely merciful", "mercy encompasses all", "bismillah", "exclusive name"],
  },
  {
    id: "kb188",
    category: "names",
    question: "What is the meaning of the name Ar-Rahim?",
    arabicQuestion: "مَا مَعْنَى اسْمِ الرَّحِيم؟",
    answer:
      "Ar-Rahim means 'the Especially Merciful' or 'the Bestower of Mercy' — the One whose special mercy is reserved for the believers in this life and the next. While Ar-Rahman denotes general mercy to all, Ar-Rahim denotes specific mercy to the believers. Allah says: 'And He is to the believers especially merciful.'",
      arabicAnswer:
        "الرحيم معناه: ذو الرحمة الخاصة، الذي خصّ برحمته المؤمنين في الدنيا والآخرة. فالرحمن يدل على رحمةٍ عامةٍ للجميع، والرحيم يدل على رحمةٍ خاصةٍ بالمؤمنين. قال تعالى: «وَكَانَ بِالْمُؤْمِنِينَ رَحِيمًا».",
    keywords: ["ar-rahim", "الرحيم", "especially merciful", "mercy to believers", "special mercy", "rahman vs rahim", "bestower of mercy"],
  },
  {
    id: "kb189",
    category: "names",
    question: "What is the meaning of the name Al-Malik?",
    arabicQuestion: "مَا مَعْنَى اسْمِ المَلِك؟",
    answer:
      "Al-Malik means 'the King' or 'the Sovereign' — the One who possesses absolute dominion over all of creation, the One who owns, controls, decrees, and disposes of all affairs. His kingship is eternal, perfect, and unlike any human kingship. Allah says: 'So exalted be Allah, the True King.' The believer finds comfort in belonging to the True King, who never dies and never sleeps.",
      arabicAnswer:
        "الملك معناه: ذو المُلك والسلطان، الذي له المُلك المطلق على كل الخلق، يملك ويُصرّف ويُقدّر ويُدبّر كل أمر. وملكه أبديٌّ كامل، لا يشبه مُلك البشر. قال تعالى: «فَتَبَارَكَ اللَّهُ مَلِكُ الْحَقِّ». ويطمئن المؤمن بانتمائه إلى الملك الحق الذي لا يموت ولا ينام.",
    keywords: ["al-malik", "the king", "الملك", "sovereign", "absolute dominion", "true king", "eternal kingship"],
  },
  {
    id: "kb190",
    category: "names",
    question: "What is the meaning of the name Al-Quddus?",
    arabicQuestion: "مَا مَعْنَى اسْمِ القُدُّوس؟",
    answer:
      "Al-Quddus means 'the Most Holy' or 'the Pure' — the One absolutely free from any imperfection, deficiency, partner, or likeness to creation. He is exalted above every attribute of the creation that would imply weakness or limitation. The angels glorify Him as such, as in: 'Whatever is in the heavens and whatever is on the earth exalts Allah, the Sovereign, the Pure, the Mighty, the Wise.'",
      arabicAnswer:
        "القُدّوس معناه: الطاهر المنزّه عن كل نقصٍ وعيبٍ وشريكٍ ومماثلةٍ لخلقه. فهو منزّه عن كل صفةٍ من صفات الخلق تدل على ضعفٍ أو نقص. وتُسبّحه الملائكة بذلك، كما في قوله: «يُسَبِّحُ لِلَّهِ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ الْمَلِكِ الْقُدُّوسِ الْعَزِيزِ الْحَكِيمِ».",
    keywords: ["al-quddus", "the most holy", "القدوس", "the pure", "free from imperfection", "exalted above creation", "angels glorify"],
  },

  // ===================== WORSHIP (IBADAH GENERAL) =====================
  {
    id: "kb191",
    category: "worship",
    question: "What is Ibadah (worship) in Islam?",
    arabicQuestion: "مَا هِيَ العِبَادَةُ فِي الإِسْلَام؟",
    answer:
      "Ibadah is a comprehensive term encompassing everything Allah loves and is pleased with, of inward and outward sayings and actions. It is not limited to rituals — prayer, fasting, charity, and Hajj — but includes every act done seeking Allah's pleasure: kindness to parents, honest work, smiling, removing harm from the road, and even intimate relations with one's spouse. The purpose of creation is worship.",
      arabicAnswer:
        "العبادة اسمٌ جامعٌ لكل ما يحبه الله ويرضاه من الأقوال والأفعال الباطنة والظاهرة. وهي لا تقتصر على الشعائر — كالصلاة والصيام والصدقة والحج — بل تشمل كل فعلٍ يُطلب به وجه الله: برّ الوالدين، والعمل الصالح، والتبسم، وإماطة الأذى عن الطريق، وحتى معاشرة الزوج. والغرض من الخلق هو العبادة.",
    keywords: ["ibadah", "worship", "العبادة", "comprehensive worship", "inward outward actions", "purpose of creation", "allah loves pleased", "rituals and daily life"],
  },
  {
    id: "kb192",
    category: "worship",
    question: "What is the meaning of Niyyah (intention) in worship?",
    arabicQuestion: "مَا مَعْنَى النِّيَّةِ فِي العِبَادَة؟",
    answer:
      "Niyyah is the resolve of the heart to perform an act of worship sincerely for Allah's sake. The Prophet ﷺ said: 'Verily, actions are by intentions, and every person will have what he intended.' It distinguishes worship from habit and a sincere act from showing off. A single act, like prayer, can become a habit, a Sunnah, or a means of drawing closer to Allah — depending entirely on the intention.",
      arabicAnswer:
        "النية هي عزم القلب على فعل العبادة خالصةً لله. قال النبي ﷺ: «إنما الأعمال بالنيات، وإنما لكل امرئٍ ما نوى». وهي تُميّز العبادة من العادة، والمخلص من المرائي. والفعل الواحد كالصلاة قد يصير عادةً، أو سنةً، أو قربةً إلى الله، بحسب النية.",
    keywords: ["niyyah", "intention", "النية", "actions by intentions", "sincerity", "resolve of heart", "hadith of umar", "sincere worship"],
  },
  {
    id: "kb193",
    category: "worship",
    question: "What is Ihsan in worship?",
    arabicQuestion: "مَا هُوَ الإِحْسَانُ فِي العِبَادَة؟",
    answer:
      "Ihsan is the highest level of religion, defined by the Prophet ﷺ in the Hadith of Jibril: 'To worship Allah as if you see Him; and if you do not see Him, then know that He sees you.' It is the consciousness of Allah's presence and observation in every act, leading to excellence, humility, and sincerity. It is above the levels of Islam (submission) and Iman (faith).",
      arabicAnswer:
        "الإحسان أعلى مراتب الدين، عرّفه النبي ﷺ في حديث جبريل: «أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك». وهو استحضار حضور الله ومراقبته في كل فعل، فيُورث الإتقان والخشوع والإخلاص. وهو فوق مرتبتي الإسلام والإيمان.",
    keywords: ["ihsan", "الإحسان", "excellence in worship", "as if you see allah", "he sees you", "hadith of jibril", "highest level religion"],
  },
  {
    id: "kb194",
    category: "worship",
    question: "What is Taqwa (God-consciousness)?",
    arabicQuestion: "مَا هِيَ التَّقْوَى؟",
    answer:
      "Taqwa is to act in obedience to Allah upon a light from Allah, hoping for His mercy, and to abandon disobedience to Allah upon a light from Allah, fearing His punishment. It is a shield between the servant and sin. Allah says: 'And take provision, and indeed the best provision is taqwa.' The Prophet ﷺ said: 'Taqwa is here,' pointing to his heart.",
      arabicAnswer:
        "التقوى أن تعمل بطاعة الله على نورٍ من الله رجاء رحمته، وأن تترك معصية الله على نورٍ من الله خوف عذابه. وهي وقايةٌ بين العبد والذنب. قال تعالى: «وَتَزَوَّدُوا فَإِنَّ خَيْرَ الزَّادِ التَّقْوَىٰ». وقال النبي ﷺ: «التقوى ههنا»، وأشار إلى صدره.",
    keywords: ["taqwa", "god consciousness", "التقوى", "piety", "fear of allah", "shield from sin", "best provision", "taqwa is here heart"],
  },
  {
    id: "kb195",
    category: "worship",
    question: "What is Tawakkul (trust in Allah)?",
    arabicQuestion: "مَا هُوَ التَّوَكُّلُ عَلَى الله؟",
    answer:
      "Tawakkul is to rely on Allah alone in all affairs — to take the permissible means while trusting that the outcome is entirely in Allah's hands. It is not passivity but action combined with full reliance on Allah. The Prophet ﷺ said to the Bedouin who left his camel untied: 'Tie it and rely upon Allah.' Allah says: 'And whoever relies upon Allah, He is sufficient for him.'",
      arabicAnswer:
        "التوكل هو الاعتماد على الله وحده في كل الأمور، مع الأخذ بالأسباب المباحة، والثقة بأن النتيجة بيد الله وحده. وليس عجزًا، بل عملٌ مع كامل الاعتماد على الله. قال النبي ﷺ للأعرابي الذي ترك ناقته سُرحة: «اعقلها وتوكل». وقال تعالى: «وَمَن يَتَوَكَّلْ عَلَى اللَّهِ فَهُوَ حَسْبُهُ».",
    keywords: ["tawakkul", "trust in allah", "التوكل", "rely on allah", "tie camel rely allah", "take means trust outcome", "allah sufficient"],
  },
  {
    id: "kb196",
    category: "worship",
    question: "What is Dhikr (remembrance of Allah)?",
    arabicQuestion: "مَا هُوَ الذِّكْر؟",
    answer:
      "Dhikr is the remembrance of Allah by the heart and tongue — through recitation of the Qur'an, glorification (SubhanAllah), praise (Alhamdulillah), exaltation (Allahu Akbar), supplication, and seeking forgiveness. Allah says: 'O you who believe, remember Allah with much remembrance, and exalt Him morning and afternoon.' The Prophet ﷺ said: 'The example of the one who remembers his Lord and the one who does not is like the living and the dead.'",
      arabicAnswer:
        "الذكر هو تذكّر الله بالقلب واللسان: تلاوة القرآن، والتسبيح (سبحان الله)، والتحميد (الحمد لله)، والتكبير (الله أكبر)، والدعاء، والاستغفار. قال تعالى: «يَا أَيُّهَا الَّذِينَ آمَنُوا اذْكُرُوا اللَّهَ ذِكْرًا كَثِيرًا، وَسَبِّحُوهُ بُكْرَةً وَأَصِيلًا». وقال النبي ﷺ: «مثل الذي يذكر ربه والذي لا يذكر ربه مثل الحي والميت».",
    keywords: ["dhikr", "remembrance of allah", "الذكر", "subhanallah alhamdulillah allahu akbar", "much remembrance", "living vs dead", "quran recitation"],
  },
  {
    id: "kb197",
    category: "worship",
    question: "What is Dua (supplication) in Islam?",
    arabicQuestion: "مَا هُوَ الدُّعَاءُ فِي الإِسْلَام؟",
    answer:
      "Dua is calling upon Allah with one's needs, hopes, fears, and gratitude — it is the essence of worship, as the Prophet ﷺ said: 'Dua is worship.' Allah says: 'Call upon Me; I will respond to you.' Dua is encouraged at all times and especially in the last third of the night, between adhan and iqamah, on Friday, while prostrating, while fasting, and at the time of breaking the fast.",
      arabicAnswer:
        "الدعاء هو النداء على الله بالحوائج والآمال والمخاوف والشكر — وهو مخ العبادة، كما قال النبي ﷺ: «الدعاء هو العبادة». وقال تعالى: «ادْعُونِي أَسْتَجِبْ لَكُمْ». ويُستحب في كل وقت، خاصةً في جوف الليل، وبين الأذان والإقامة، ويوم الجمعة، وفي السجود، وعند الصيام، وعند الإفطار.",
    keywords: ["dua", "supplication", "الدعاء", "call upon allah", "essence of worship", "i will respond", "best times dua", "last third night", "prostrating"],
  },
  {
    id: "kb198",
    category: "worship",
    question: "What is Istighfar (seeking forgiveness)?",
    arabicQuestion: "مَا هُوَ الِاسْتِغْفَار؟",
    answer:
      "Istighfar is to seek Allah's forgiveness by saying 'Astaghfirullah' and meaning it in the heart, with the resolve not to repeat the sin. Allah says: 'And seek forgiveness of your Lord and repent to Him, [that] He may let you enjoy a good provision for a specified term and give every doer of favor his favor.' The Prophet ﷺ said: 'Whoever persists in seeking forgiveness, Allah will make for him a way out of every difficulty.'",
      arabicAnswer:
        "الاستغفار هو طلب المغفرة من الله بقول: «أستغفر الله»، مع معناها في القلب، والعزم على عدم العودة. قال تعالى: «وَاسْتَغْفِرُوا رَبَّكُمْ ثُمَّ تُوبُوا إِلَيْهِ يُمَتِّعْكُم مَّتَاعًا حَسَنًا إِلَىٰ أَجَلٍ مُّسَمًّى وَيُؤْتِ كُلَّ ذِي فَضْلٍ فَضْلَهُ». وقال النبي ﷺ: «من لزم الاستغفار جعل الله له من كل همٍّ فرجًا، ومن كل ضيقٍ مخرجًا».",
    keywords: ["istighfar", "seeking forgiveness", "الاستغفار", "astaghfirullah", "way out difficulty", "provision", "repent", "forgive sins"],
  },
  {
    id: "kb199",
    category: "worship",
    question: "What is Sadaqah (voluntary charity)?",
    arabicQuestion: "مَا هِيَ الصَّدَقَة؟",
    answer:
      "Sadaqah is voluntary charity given to those in need, seeking Allah's pleasure. It includes money, food, clothing, and even a smile or a good word. The Prophet ﷺ said: 'Every joint of a person must perform charity each day the sun rises: judging between two justly is charity; helping a man onto his mount is charity; a good word is charity; every step toward prayer is charity; and removing harm from the road is charity.'",
      arabicAnswer:
        "الصدقة ما يُعطى للفقراء طيبةً به النفس، ابتغاء وجه الله. وهي تشمل المال والطعام واللباس، وحتى التبسم والكلمة الطيبة. قال النبي ﷺ: «كل سُلامى من الناس عليه صدقة كل يومٍ تطلع فيه الشمس: تَعدِل بين اثنين صدقة، وتُعين الرجل على دابته صدقة، والكلمة الطيبة صدقة، وكل خطوةٍ تمشيها إلى الصلاة صدقة، وتُماط الأذى عن الطريق صدقة».",
    keywords: ["sadaqah", "voluntary charity", "الصدقة", "smile charity", "good word charity", "remove harm road", "every joint charity"],
  },
  {
    id: "kb200",
    category: "worship",
    question: "What is the reward of reciting the Qur'an?",
    arabicQuestion: "مَا أَجْرُ تِلَاوَةِ القُرْآن؟",
    answer:
      "Reciting the Qur'an carries a great reward. The Prophet ﷺ said: 'Whoever recites a letter from the Book of Allah earns a good deed, and each good deed is multiplied by ten. I do not say that Alif-Lam-Mim is one letter, but Alif is a letter, Lam is a letter, and Mim is a letter.' He also said: 'The one proficient in the Qur'an is with the noble, righteous scribes; and the one who recites it with difficulty, stammering, has two rewards.'",
      arabicAnswer:
        "تلاوة القرآن عظيمة الأجر. قال النبي ﷺ: «من قرأ حرفًا من كتاب الله فله به حسنة، والحسنة بعشر أمثالها، لا أقول: الم حرف، ولكن ألفٌ حرف، ولامٌ حرف، وميمٌ حرف». وقال: «الماهر بالقرآن مع السفرة الكرام البررة، والذي يقرأ القرآن ويتتعتع فيه وهو عليه شاقٌّ له أجران».",
    keywords: ["reward of quran", "quran recitation reward", "أجر تلاوة القرآن", "ten good deeds letter", "proficient quran", "two rewards stammering", "noble scribes"],
  },
];
