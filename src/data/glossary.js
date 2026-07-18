// AB1 - Islamic Glossary Data
// Arabic text includes diacritics (tashkeel).
// All definitions based on authentic Islamic sources.
// Bilingual: English + Arabic (*Ar) fields for every text shown to the user.

export const glossary = [
  {
    id: "g1",
    term: "Iman",
    arabic: "إِيمَان",
    termAr: "الإِيمَان",
    definition: "Faith — belief in Allah, His angels, books, messengers, the Last Day, and divine decree.",
    definitionAr: "الإيمان — التصديق بالله وملائكته وكتبه ورسله واليوم الآخر والقَدَر خيره وشرّه.",
    explanation:
      "Iman is the inner conviction of the heart, expressed by the tongue and shown by the limbs. It has over seventy branches, the highest being the testimony that there is no god but Allah, and the lowest removing something harmful from the road.",
    explanationAr:
      "الإيمان تصديقٌ بالقلب، ونطقٌ باللسان، وعملٌ بالجوارح. وله بضع وسبعون شعبة، أعلاها شهادة أن لا إله إلا الله، وأدناها إماطة الأذى عن الطريق.",
  },
  {
    id: "g2",
    term: "Islam",
    arabic: "إِسْلَام",
    termAr: "الإِسْلَام",
    definition: "Submission to Allah through the five pillars: shahadah, salah, zakat, sawm, and Hajj.",
    definitionAr: "الاستسلام لله بالأركان الخمسة: الشهادتان والصلاة والزكاة والصوم والحج.",
    explanation:
      "Islam means to submit to Allah with tawhid, yield to Him with obedience, and disavow shirk and its people. The one who does so is called a Muslim — one who has surrendered to the Lord of the worlds.",
    explanationAr:
      "الإسلام هو الاستسلام لله بالتوحيد، والانقياد له بالطاعة، والموالاة على ذلك ومفارقة الشرك وأهله. ومن فعل ذلك فهو مسلِم — مستسلِم لرب العالمين.",
  },
  {
    id: "g3",
    term: "Ihsan",
    arabic: "إِحْسَان",
    termAr: "الإِحْسَان",
    definition: "Excellence in worship — to worship Allah as if you see Him.",
    definitionAr: "إتقان العبادة — أن تعبد الله كأنك تراه.",
    explanation:
      "As the Prophet ﷺ explained in the Hadith of Jibril, ihsan is 'to worship Allah as though you see Him, and if you cannot see Him, know that He sees you.' It is the highest of the three levels of religion (Islam, Iman, Ihsan).",
    explanationAr:
      "كما بيّن النبي ﷺ في حديث جبريل: «أن تعبد الله كأنك تراه، فإن لم تكن تراه فإنه يراك». وهو أعلى مراتب الدين الثلاث (الإسلام، الإيمان، الإحسان).",
  },
  {
    id: "g4",
    term: "Taqwa",
    arabic: "تَقْوَى",
    termAr: "التَّقْوَى",
    definition: "God-consciousness — fearing Allah, protecting oneself from His punishment by doing what He commands and avoiding what He forbids.",
    definitionAr: "الخوف من الله والوقاية من عذابه بفعل ما أمر به وترك ما نهى عنه.",
    explanation:
      "Taqwa is the garment of the believer. It is built on knowledge of Allah, awe of Him, and acting upon His commands. Allah says: 'The most noble of you in the sight of Allah is the most righteous (atqa).' (Qur'an 49:13)",
    explanationAr:
      "التقوى لباس المؤمن، تُبنى على معرفة الله ومهابته والعمل بأوامره. قال تعالى: «إِنَّ أَكْرَمَكُمْ عِنْدَ اللَّهِ أَتْقَاكُمْ» (الحجرات: 13).",
  },
  {
    id: "g5",
    term: "Tawakkul",
    arabic: "تَوَكُّل",
    termAr: "التَّوَكُّل",
    definition: "Reliance on Allah — trusting Him completely while taking the permissible means.",
    definitionAr: "الاعتماد على الله — الثقة الكاملة به مع فعل الأسباب المباحة.",
    explanation:
      "Tawakkul is the action of the heart. It is not laziness or passivity; the Prophet ﷺ taught: 'Tie your camel, then trust in Allah.' True reliance combines sincere effort with the conviction that the outcome is in Allah's hands.",
    explanationAr:
      "التوكل عملٌ من أعمال القلب، وليس تكاسلًا ولا تركًا للأسباب؛ فقد علّم النبي ﷺ بقوله: «اعقِلها وتوكَّل». وحقيقة التوكل: إخلاص الأسباب مع اليقين بأن النتائج بيد الله.",
  },
  {
    id: "g6",
    term: "Sunnah",
    arabic: "سُنَّة",
    termAr: "السُّنَّة",
    definition: "The way of the Prophet Muhammad ﷺ — his sayings, actions, and tacit approvals.",
    definitionAr: "طريقة النبي محمد ﷺ — أقواله وأفعاله وتقريراته.",
    explanation:
      "The Sunnah is the second source of Islamic legislation after the Qur'an. Following it is a sign of love for the Prophet ﷺ and a means of guidance, as Allah says: 'Say, if you love Allah, follow me; Allah will love you.' (Qur'an 3:31)",
    explanationAr:
      "السُنّة هي المصدر الثاني للتشريع بعد القرآن. واتباعها علامة على محبة النبي ﷺ وأسباب للهداية؛ قال تعالى: «قُلْ إِنْ كُنْتُمْ تُحِبُّونَ اللَّهَ فَاتَّبِعُونِي يُحْبِبْكُمُ اللَّهُ» (آل عمران: 31).",
  },
  {
    id: "g7",
    term: "Fard",
    arabic: "فَرْض",
    termAr: "الفَرْض",
    definition: "An obligatory act established by definitive proof; leaving it is sinful.",
    definitionAr: "ما ثبَت وجوبه بدليل قطعي، ويأثم تاركه.",
    explanation:
      "Fard refers to duties every Muslim must perform, such as the five daily prayers, zakat, fasting Ramadan, and Hajj for those able. They are divided into fard 'ayn (individual obligation) and fard kifayah (communal obligation).",
    explanationAr:
      "الفروض واجبات يلزم كل مسلم أداؤها، كالصلوات الخمس والزكاة وصوم رمضان وحج البيت لمن استطاع. وتنقسم إلى فرض عين (على كل مكلف) وفرض كفاية (إذا قام به البعض سقط عن الباقين).",
  },
  {
    id: "g8",
    term: "Wajib",
    arabic: "وَاجِب",
    termAr: "الوَاجِب",
    definition: "An obligatory act established by less-than-definitive proof; leaving it is also sinful.",
    definitionAr: "ما ثبَت وجوبه بدليل ظنّي لا قطعي، ويأثم تاركه أيضًا.",
    explanation:
      "According to the Hanafi school, wajib is a level below fard but still obligatory — for example, witr prayer and the two Eid prayers. Other schools treat wajib and fard as synonyms.",
    explanationAr:
      "عند الحنفية: الواجب رتبة دون الفرض لكنه ملزم، كصلاة الوتر وصلاة العيدين. وعند غيرهم يُستعمَل الواجب والفرض بمعنى واحد.",
  },
  {
    id: "g9",
    term: "Sunnah Mu'akkadah",
    arabic: "سُنَّة مُؤَكَّدَة",
    termAr: "السُّنَّة المُؤَكَّدَة",
    definition: "A strongly emphasised Sunnah that the Prophet ﷺ rarely left.",
    definitionAr: "ما واظب عليه النبي ﷺ وقلَّما تركه.",
    explanation:
      "Examples include the two rak'ahs before Fajr and the two after Maghrib. Leaving them habitually without excuse is blameworthy, though not sinful in the strict sense. Performing them completes the gaps in the obligatory prayers.",
    explanationAr:
      "من أمثلتها ركعتا الفجر وركعتا المغرب. وتركها عادةً بلا عذر مكروه، وإن لم يكن إثمًا صريحًا. وفعلها يجبر نقص الفرائض.",
  },
  {
    id: "g10",
    term: "Halal",
    arabic: "حَلَال",
    termAr: "الحَلَال",
    definition: "That which Allah has permitted; doing it carries no sin.",
    definitionAr: "ما أحلّه الله؛ ولا إثم في فعله.",
    explanation:
      "Halal includes all lawful foods, trades, and actions not explicitly prohibited. A believer should also intend by their halal acts to draw closer to Allah, treating halal as a means, not an end.",
    explanationAr:
      "الحلال يشمل الأطعمة والتجارات والأفعال المباحة التي لم يَرِد فيها تحريم. وينبغي للمؤمن أن ينوي بحلاله التقرب إلى الله، فيجعله وسيلة لا غاية.",
  },
  {
    id: "g11",
    term: "Haram",
    arabic: "حَرَام",
    termAr: "الحَرَام",
    definition: "That which Allah has forbidden; committing it is sinful.",
    definitionAr: "ما حرّمه الله؛ وفاعله آثم.",
    explanation:
      "Haram includes actions such as consuming alcohol, riba (usury), and lying. Allah may forgive haram acts with sincere repentance, but persisting in them is a grave danger to one's faith.",
    explanationAr:
      "من الحرام شرب الخمر والربا والكذب. وقد يغفر الله الحرام بالتوبة الصادقة، لكن الإصرار عليه خطر عظيم على الدين.",
  },
  {
    id: "g12",
    term: "Makruh",
    arabic: "مَكْرُوه",
    termAr: "المَكْرُوه",
    definition: "A disliked act — leaving it is rewarded, doing it is not sinful.",
    definitionAr: "ما يُكرَه فعله؛ ويُؤجر تاركه ولا يأثم فاعله.",
    explanation:
      "Makruh tahrimi (prohibitively disliked) is close to haram in some schools, while makruh tanzihi (lightly disliked) is merely better to avoid. An example is wasting water during wudu.",
    explanationAr:
      "المكروه تحريميًّا قريب من الحرام عند بعض المذاهب، والمكروه تنزيهيًّا يُستحبّ تركه. ومن أمثلته الإسراف في الماء أثناء الوضوء.",
  },
  {
    id: "g13",
    term: "Mubah",
    arabic: "مُبَاح",
    termAr: "المُبَاح",
    definition: "A neutral act — neither rewarded nor sinful if done or left.",
    definitionAr: "ما لا ثواب في فعله ولا إثم في تركه.",
    explanation:
      "Mubah acts include eating, sleeping, and walking. A believer can elevate a mubah act to worship through a good intention — for example, eating to gain strength for worship.",
    explanationAr:
      "من المباح الأكل والنوم والمشي. ويمكن للمؤمن أن يرفع المباح إلى العبادة بالنية الصالحة — كأن ينوي بالأكل التقوّي على العبادة.",
  },
  {
    id: "g14",
    term: "Zakat",
    arabic: "زَكَاة",
    termAr: "الزَّكَاة",
    definition: "The obligatory annual charity on a Muslim's qualifying wealth — the third pillar of Islam.",
    definitionAr: "الصدقة الواجبة سنويًّا في مال المسلم الذي بلغ النصاب — الركن الثالث من أركان الإسلام.",
    explanation:
      "Zakat is 2.5% of wealth held above the nisab for a full lunar year. It purifies wealth and supports the eight categories mentioned in Surah al-Tawbah (9:60): the poor, the needy, those in debt, travellers, and others.",
    explanationAr:
      "الزكاة رُبع العُشر (2.5%) من المال الذي بلغ النصاب وحال عليه الحول. وهي تطهّر المال وتصرف للأصناف الثمانية المذكورين في سورة التوبة (9: 60): الفقراء والمساكين والغارمين وابن السبيل وغيرهم.",
  },
  {
    id: "g15",
    term: "Sadaqah",
    arabic: "صَدَقَة",
    termAr: "الصَّدَقَة",
    definition: "Voluntary charity given for the sake of Allah.",
    definitionAr: "صدقة تطوّع يُبتغى بها وجه الله.",
    explanation:
      "Sadaqah is broader than zakat — it includes money, food, kind words, a smile, and any good deed. The Prophet ﷺ said: 'Every good deed is a charity.' It does not require a minimum amount and can be given at any time.",
    explanationAr:
      "الصدقة أعمّ من الزكاة — تشمل المال والطعام والكلمة الطيبة والتبسّم وكل عمل صالح. وقال النبي ﷺ: «كل معروف صدقة». ولا حدّ لأدناها ولا لوقتها.",
  },
  {
    id: "g16",
    term: "Dhikr",
    arabic: "ذِكْر",
    termAr: "الذِّكْر",
    definition: "Remembrance of Allah by the heart and the tongue — through tasbih, tahmid, takbir, and recitation of the Qur'an.",
    definitionAr: "تذكّر الله بالقلب واللسان — بالتسبيح والتحميد والتكبير وتلاوة القرآن.",
    explanation:
      "Dhikr is the lifeline of the heart. Allah says: 'Verily, in the remembrance of Allah do hearts find rest.' (Qur'an 13:28). The Prophet ﷺ encouraged constant dhikr in the morning, evening, after prayer, and throughout the day.",
    explanationAr:
      "الذكر حياة القلب. قال تعالى: «أَلَا بِذِكْرِ اللَّهِ تَطْمَئِنُّ الْقُلُوبُ» (الرعد: 28). وحثّ النبي ﷺ على دوام الذكر صباحًا ومساءً وبعد الصلاة وطوال اليوم.",
  },
  {
    id: "g17",
    term: "Dua",
    arabic: "دُعَاء",
    termAr: "الدُّعَاء",
    definition: "Supplication — calling upon Allah in worship and asking Him for one's needs.",
    definitionAr: "السؤال — دعاء الله بالعبادة وبطلب الحوائج.",
    explanation:
      "Dua is the essence of worship, as the Prophet ﷺ said. It is to be made with sincerity, beginning with praise of Allah and salawat upon the Prophet ﷺ, and trusting that Allah responds in one of three ways: granting the request, deferring it, or averting an equivalent harm.",
    explanationAr:
      "الدعاء مخّ العبادة كما قال النبي ﷺ. يُشرع بإخلاص، ويُبدأ بحمد الله والصلاة على النبي ﷺ، مع الثقة بأن الله يستجيب بإحدى ثلاث: يعطي المسؤول، أو يؤجّره، أو يصرف عنه من الشرّ مثله.",
  },
  {
    id: "g18",
    term: "Salah",
    arabic: "صَلَاة",
    termAr: "الصَّلَاة",
    definition: "The obligatory prayer performed five times daily — the second pillar of Islam.",
    definitionAr: "الصلاة المفروضة خمس مرات في اليوم — الركن الثاني من أركان الإسلام.",
    explanation:
      "Salah is the link between the servant and his Lord. It is the first deed to be judged on the Day of Resurrection. The five daily prayers are Fajr, Dhuhr, Asr, Maghrib, and Isha, each with its prescribed time and number of rak'ahs.",
    explanationAr:
      "الصلاة صلة العبد بربه، وأول ما يُحاسَب عليه العبد يوم القيامة. والصلوات الخمس: الفجر والظهر والعصر والمغرب والعشاء، لكلٍّ وقتها المقدَّر وعدد ركعاتها.",
  },
  {
    id: "g19",
    term: "Sawm",
    arabic: "صَوْم",
    termAr: "الصَّوْم",
    definition: "Fasting — abstaining from food, drink, and marital relations from dawn to sunset with the intention of worship.",
    definitionAr: "الإمساك عن الطعام والشراب والجماع من الفجر إلى المغرب بنية العبادة.",
    explanation:
      "The most well-known sawm is the obligatory fast of Ramadan, the fourth pillar of Islam. Voluntary fasts include Mondays and Thursdays, the six days of Shawwal, the Day of Arafah, and the Day of Ashura.",
    explanationAr:
      "أشهر الصيام صيام رمضان الفرض، ركن الإسلام الرابع. ومن التطوع: الاثنين والخميس، وست من شوال، ويوم عرفة، ويوم عاشوراء.",
  },
  {
    id: "g20",
    term: "Hajj",
    arabic: "حَجّ",
    termAr: "الحَجّ",
    definition: "The pilgrimage to Makkah during the month of Dhu al-Hijjah — the fifth pillar of Islam, obligatory once in a lifetime for those able.",
    definitionAr: "السفر إلى مكة في شهر ذي الحجة — الركن الخامس من أركان الإسلام، فريضة مرة في العمر على المستطيع.",
    explanation:
      "Hajj reenacts the journey of Ibrahim ﷺ and his family. It includes ihram, tawaf of the Ka'bah, sa'i between Safa and Marwah, standing at Arafah, and the stoning of the pillars. It is a profound reminder of the Day of Judgement.",
    explanationAr:
      "الحج يستعيد مسيرة إبراهيم ﷺ وأهله. ويشمل الإحرام، وطواف الكعبة، والسعي بين الصفا والمروة، والوقوف بعرفة، ورمي الجمرات. وهو تذكير عظيم بيوم القيامة.",
  },
  {
    id: "g21",
    term: "Wudu",
    arabic: "وُضُوء",
    termAr: "الوُضُوء",
    definition: "The minor ritual purification with water before prayer and other acts of worship.",
    definitionAr: "الطهارة الصغرى بالماء قبل الصلاة وبعض العبادات.",
    explanation:
      "Wudu involves washing the hands, mouth, nose, face, arms, wiping the head and ears, and washing the feet — in that order. Allah says: 'Allah does not intend to make difficulty for you, but He intends to purify you.' (Qur'an 5:6)",
    explanationAr:
      "الوضوء يشتمل على غسل الكفين والمضمضة والاستنشاق وغسل الوجه والذراعين ومسح الرأس والأذنين وغسل الرجلين على هذا الترتيب. قال تعالى: «وَمَا يُرِيدُ اللَّهُ لِيَجْعَلَ عَلَيْكُمْ مِنْ حَرَجٍ وَلَكِنْ يُرِيدُ لِيُطَهِّرَكُمْ» (المائدة: 6).",
  },
  {
    id: "g22",
    term: "Ghusl",
    arabic: "غُسْل",
    termAr: "الغُسْل",
    definition: "The major ritual purification — washing the entire body with the intention of removing major impurity.",
    definitionAr: "الطهارة الكبرى — غسل البدن كله بنية رفع الحدث الأكبر.",
    explanation:
      "Ghusl is required after marital relations, the completion of menstruation or postpartum bleeding, and before entering Islam. It is also recommended before Jumu'ah, the two Eids, and entering ihram for Hajj or Umrah.",
    explanationAr:
      "يجب الغسل بعد الجماع، وعقب انقطاع الحيض والنفاس، وعند الدخول في الإسلام. ويُستحبّ قبل الجمعة والعيدين والإحرام بالحج أو العمرة.",
  },
  {
    id: "g23",
    term: "Tahajjud",
    arabic: "تَهَجُّد",
    termAr: "التَّهَجُّد",
    definition: "The voluntary night prayer performed after waking from sleep.",
    definitionAr: "صلاة الليل التطوعية تُؤدَّى بعد الاستيقاظ من النوم.",
    explanation:
      "Tahajjud is among the most beloved voluntary acts. Allah descends to the lowest heaven in the last third of the night, calling: 'Who is calling upon Me, that I may answer him?' The Prophet ﷺ never left it when he was in his home.",
    explanationAr:
      "التهجد من أحب التطوع إلى الله. ينزل الربّ تبارك وتعالى في آخر الليل إلى السماء الدنيا فيقول: «من يدعوني فأستجيب له؟». وما تركه النبي ﷺ قطّ إذا كان في بيته.",
  },
  {
    id: "g24",
    term: "Istighfar",
    arabic: "اِسْتِغْفَار",
    termAr: "الاستغفار",
    definition: "Seeking forgiveness from Allah for one's sins.",
    definitionAr: "طلب المغفرة من الله للذنوب.",
    explanation:
      "The best form is the Prophet's du'a: 'Allahumma anta Rabbi la ilaha illa anta, khalaqtani wa ana 'abduk...' Istighfar brings provision, ease, and mercy. Allah says: 'Seek forgiveness of your Lord and repent to Him, that He may grant you good enjoyment.' (Qur'an 11:3)",
    explanationAr:
      "أفضل صورة الاستغفار دعاء النبي ﷺ: «اللهم أنت ربي لا إله إلا أنت، خلقتني وأنا عبدك...». والاستغفار يجلب الرزق والفرج والرحمة؛ قال تعالى: «وَاسْتَغْفِرُوا رَبَّكُمْ ثُمَّ تُوبُوا إِلَيْهِ يُمَتِّعْكُمْ مَتَاعًا حَسَنًا» (هود: 3).",
  },
  {
    id: "g25",
    term: "Tawbah",
    arabic: "تَوْبَة",
    termAr: "التَّوْبَة",
    definition: "Repentance — returning to Allah after a sin with regret and a firm resolve not to repeat it.",
    definitionAr: "الرجوع إلى الله بعد الذنب بندم وعزيمة صادقة على عدم العودة.",
    explanation:
      "Sincere tawbah has three conditions: stopping the sin, regretting it, and resolving not to return. If it involves another's right, that right must be restored. Allah loves those who are constantly repentant (Qur'an 2:222).",
    explanationAr:
      "للتوبة الصادقة ثلاثة شروط: الإقلاع عن الذنب، والندم عليه، والعزم على عدم العودة. فإن تعلّقت بحق آدميّ وجب ردّه. والله يحب التوابين (البقرة: 222).",
  },
  {
    id: "g26",
    term: "Shirk",
    arabic: "شِرْك",
    termAr: "الشِّرْك",
    definition: "Associating partners with Allah — the opposite of tawhid and the greatest of sins.",
    definitionAr: "إشراك غير الله معه فيما لا يليق إلا به — ضد التوحيد وأعظم الذنوب.",
    explanation:
      "Major shirk (such as worshipping other than Allah) expels a person from Islam and is the unforgivable sin if one dies upon it. Minor shirk (such as showing off in worship) is a grave danger to good deeds but does not expel a person from Islam.",
    explanationAr:
      "الشرك الأكبر (كعبادة غير الله) يُخرج من الإسلام ولا يغفره الله إن مات صاحبه عليه. أما الشرك الأصغر (كالرياء) فهو خطر عظيم على الأعمال لكنه لا يُخرج من الملّة.",
  },
  {
    id: "g27",
    term: "Bid'ah",
    arabic: "بِدْعَة",
    termAr: "البدعة",
    definition: "A newly invented matter in the religion that has no basis in the Qur'an or authentic Sunnah.",
    definitionAr: "محْدَثة في الدين لا أصل لها في الكتاب أو السنة الصحيحة.",
    explanation:
      "The Prophet ﷺ said: 'Whoever introduces into this affair of ours something that does not belong to it, it is rejected.' (Bukhari & Muslim). Bid'ah is to be avoided because the religion has been completed and perfected by Allah.",
    explanationAr:
      "قال النبي ﷺ: «من أحدث في أمرنا هذا ما ليس منه فهو ردّ» (متفق عليه). وتُجتنَب البدع لأن الله قد أكمل دينه وأتمّه.",
  },
  {
    id: "g28",
    term: "Fitrah",
    arabic: "فِطْرَة",
    termAr: "الفِطْرَة",
    definition: "The natural disposition upon which Allah created humanity — the innate inclination to recognise the Creator.",
    definitionAr: "الخِلْقة التي خلق الله الناس عليها — الميل الفطريّ إلى معرفة الخالق.",
    explanation:
      "The Prophet ﷺ said: 'No child is born except on the fitrah; then his parents make him Jewish, Christian, or Magian.' (Bukhari & Muslim). It also refers to acts of natural purity such as circumcision, trimming nails, and removing hair.",
    explanationAr:
      "قال النبي ﷺ: «ما من مولود إلا يولد على الفطرة، فأبواه يهوّدانه أو ينصّرانه أو يمجّسانه» (متفق عليه). وتُطلق الفطرة أيضًا على سنن النظافة كالختان وقص الأظفار وإزالة الشعر.",
  },
  {
    id: "g29",
    term: "Niyyah",
    arabic: "نِيَّة",
    termAr: "النيَّة",
    definition: "Intention — the resolve of the heart to perform an act for the sake of Allah.",
    definitionAr: "القصد — عزيمة القلب على فعل العمل ابتغاء وجه الله.",
    explanation:
      "Niyyah is the foundation of every deed. The Prophet ﷺ said: 'Actions are but by intentions, and every person will have only what they intended.' (Bukhari). It is in the heart, not the tongue, and it can turn habits into worship.",
    explanationAr:
      "النية أساس كل عمل. قال النبي ﷺ: «إنما الأعمال بالنيات، وإنما لكل امرئ ما نوى» (رواه البخاري). ومحلّها القلب لا اللسان، وقد تُحوّل العادات إلى عبادات.",
  },
  {
    id: "g30",
    term: "Barakah",
    arabic: "بَرَكَة",
    termAr: "البَرَكَة",
    definition: "Divine blessing — an unseen increase by which Allah makes a little become much.",
    definitionAr: "النماء الإلهي الخفيّ الذي يجعل القليل كثيرًا.",
    explanation:
      "Barakah is what makes a small provision sufficient, a short life filled with good deeds, and a small charity grow in reward. It comes from obedience to Allah, reciting the Qur'an, maintaining family ties, and eating from halal sources.",
    explanationAr:
      "البركة هي التي تجعل الرزق القليل كافيًا، والعمر القصير مليئًا بالعمل الصالح، والصدقة الصغيرة عظيمة الأجر. وتأتي من طاعة الله وتلاوة القرآن وصلة الرحم والأكل من الحلال.",
  },
  {
    id: "g31",
    term: "Jannah",
    arabic: "جَنَّة",
    termAr: "الجَنَّة",
    definition: "Paradise — the eternal abode of reward that Allah has prepared for the righteous believers.",
    definitionAr: "دار الثواب الأبدية التي أعدها الله للمؤمنين المتقين.",
    explanation:
      "Jannah contains what no eye has seen, no ear has heard, and no heart has imagined. Its highest level is Firdaws, beneath which flows the Throne. The greatest pleasure of Jannah is seeing Allah, the Most High.",
    explanationAr:
      "في الجنة ما لا عين رأت، ولا أذن سمعت، ولا خطر على قلب بشر. وأعلى درجاتها الفردوس، تحته الكرسي والعرش. وأعظم نعيمها النظر إلى وجه الله الكريم.",
  },
  {
    id: "g32",
    term: "Jahannam",
    arabic: "جَهَنَّم",
    termAr: "جَهَنَّم",
    definition: "Hellfire — the abode of punishment for the disbelievers and the sinful.",
    definitionAr: "دار العذاب للكفار والعصاة.",
    explanation:
      "Jahannam is a severe warning and a reality. A Muslim who enters it due to sins will eventually be taken out by Allah's mercy and intercession, after being purified. The believer fears it and works to avoid it, while hoping in Allah's mercy.",
    explanationAr:
      "جهنم وعيد شديد وحقّ ثابت. والمسلم العاصي إذا دخلها بذنوبه أخرجه الله برحمته وشفاعة الشافعين بعد تطهيره. والمؤمن يخافها ويعمل على النجاة منها، مع رجاء رحمة الله.",
  },
];
