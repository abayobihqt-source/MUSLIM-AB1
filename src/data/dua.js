// Collection of Authentic Duas from the Quran and Sunnah
// Sources: Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Sunan at-Tirmidhi, and the Quran.

export const duaCategories = [
  { id: "morning_evening", name: "Morning & Evening", icon: "Sunrise" },
  { id: "prayer", name: "Prayer", icon: "Hand" },
  { id: "forgiveness", name: "Forgiveness", icon: "HeartHandshake" },
  { id: "protection", name: "Protection", icon: "Shield" },
  { id: "provision", name: "Provision", icon: "Wheat" },
  { id: "distress", name: "Distress", icon: "CloudRain" },
  { id: "travel", name: "Travel", icon: "Plane" },
  { id: "food", name: "Food", icon: "Utensils" },
  { id: "sleep", name: "Sleep", icon: "Moon" },
  { id: "gratitude", name: "Gratitude", icon: "Heart" },
  { id: "general", name: "General", icon: "Sparkles" },
];

export const dua = [
  // ---------- MORNING & EVENING ----------
  {
    id: "d1",
    category: "morning_evening",
    arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
    transliteration:
      "Allahumma bika asbahna wa bika amsayna, wa bika nahya wa bika namutu wa ilaykan-nushur",
    translation:
      "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the resurrection.",
    reference: "Jami' at-Tirmidhi 3391",
    benefits: "A comprehensive morning dua affirming reliance on Allah and remembrance of the Hereafter.",
  },
  {
    id: "d2",
    category: "morning_evening",
    arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ",
    transliteration:
      "Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu wa ilaykal-masir",
    translation:
      "O Allah, by You we enter the evening, by You we enter the morning, by You we live and by You we die, and to You is the return.",
    reference: "Jami' at-Tirmidhi 3391",
    benefits: "Evening counterpart of the morning dua, realigning the heart with Allah at the close of day.",
  },
  {
    id: "d3",
    category: "morning_evening",
    arabic: "أَصْبَحْنَا عَلَى فِطْرَةِ الْإِسْلَامِ، وَعَلَى كَلِمَةِ الْإِخْلَاصِ، وَعَلَى دِينِ نَبِيِّنَا مُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ، وَعَلَى مِلَّةِ أَبِينَا إِبْرَاهِيمَ حَنِيفًا مُسْلِمًا وَمَا كَانَ مِنَ الْمُشْرِكِينَ",
    transliteration:
      "Asbahna 'ala fitratil-islam, wa 'ala kalimatil-ikhlas, wa 'ala dini nabiyyina Muhammadin sallallahu 'alayhi wa sallam, wa 'ala millati abina Ibrahim hanifan musliman wa ma kana minal-mushrikin",
    translation:
      "We have entered the morning upon the natural way of Islam, the word of pure devotion, the religion of our Prophet Muhammad ﷺ, and the way of our father Ibrahim, upright and Muslim, never of the polytheists.",
    reference: "Musnad Ahmad",
    benefits: "Affirms one's identity in Islam each morning and connects to the legacy of Ibrahim (AS).",
  },
  {
    id: "d4",
    category: "morning_evening",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي الدُّنْيَا وَالْآخِرَةِ، اللَّهُمَّ إِنِّي أَسْأَلُكَ الْعَفْوَ وَالْعَافِيَةَ فِي دِينِي وَدُنْيَايَ وَأَهْلِي وَمَالِي",
    transliteration:
      "Allahumma inni as'alukal-'afwa wal-'afiyata fid-dunya wal-akhirah, Allahumma inni as'alukal-'afwa wal-'afiyata fi dini wa dunyaya wa ahli wa mali",
    translation:
      "O Allah, I ask You for forgiveness and well-being in this world and the Hereafter, in my religion, my worldly affairs, my family, and my wealth.",
    reference: "Sunan Abi Dawud 5074, Ibn Majah",
    benefits: "A comprehensive dua seeking forgiveness and well-being across all areas of life.",
  },
  {
    id: "d5",
    category: "morning_evening",
    arabic: "يَا حَيُّ يَا قَيُّومُ بِرَحْمَتِكَ أَسْتَغِيثُ، أَصْلِحْ لِي شَأْنِي كُلَّهُ، وَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ",
    transliteration:
      "Ya hayyu ya qayyum birahmatika astaghith, aslih li sha'ni kullahu, wa la takilni ila nafsi tarfata 'ayn",
    translation:
      "O Ever-Living, O Sustainer, by Your mercy I seek help; rectify for me all my affairs and do not leave me to myself for the blink of an eye.",
    reference: "An-Nasa'i in 'Amal al-Yawm wal-Layla",
    benefits: "A powerful morning and evening dua taught by the Prophet ﷺ to seek Allah's constant care.",
  },

  // ---------- PRAYER ----------
  {
    id: "d6",
    category: "prayer",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ",
    transliteration:
      "Allahumma a'inni 'ala dhikrika, wa shukrika, wa husni 'ibadatik",
    translation:
      "O Allah, help me to remember You, to thank You, and to worship You in the best manner.",
    reference: "Sunan Abi Dawud 1522",
    benefits: "Recommended after every obligatory prayer — a means of perfecting one's worship.",
  },
  {
    id: "d7",
    category: "prayer",
    arabic: "رَبِّ اجْعَلْنِي مُقِيمَ الصَّلَاةِ وَمِنْ ذُرِّيَّتِي رَبَّنَا وَتَقَبَّلْ دُعَاءِ",
    transliteration:
      "Rabbi-j'alni muqimas-salati wa min dhurriyyati rabbana wa taqabbal du'a",
    translation:
      "My Lord, make me an establisher of prayer and [many] from my descendants. Our Lord, and accept my supplication.",
    reference: "Quran — Ibrahim 14:40",
    benefits: "A Quranic dua for steadfastness in prayer across generations.",
  },
  {
    id: "d8",
    category: "prayer",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا وَعَذَابِ الْقَبْرِ",
    transliteration:
      "Allahumma inni a'udhu bika minal-jubni wal-bukhl, wa a'udhu bika min an uradda ila ar-dhalil-'umur, wa a'udhu bika min fitnatid-dunya wa 'adhabil-qabr",
    translation:
      "O Allah, I seek refuge in You from cowardice and stinginess, from reaching the worst age, and from the trial of this world and the punishment of the grave.",
    reference: "Sahih al-Bukhari 2822",
    benefits: "A prophetic du'a seeking protection from major spiritual and worldly trials after prayer.",
  },
  {
    id: "d9",
    category: "prayer",
    arabic: "اللَّهُمَّ اغْفِرْ لِي مَا قَدَّمْتُ وَمَا أَخَّرْتُ، وَمَا أَسْرَرْتُ وَمَا أَعْلَنْتُ، وَمَا أَسْرَفْتُ، وَمَا أَنْتَ أَعْلَمُ بِهِ مِنِّي، أَنْتَ الْمُقَدِّمُ وَأَنْتَ الْمُؤَخِّرُ لَا إِلَهَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma-ghfir li ma qaddamtu wa ma akhkhartu, wa ma asrartu wa ma a'lantu, wa ma asraftu, wa ma anta a'lamu bihi minni, antal-muqaddimu wa antal-mu'akhkhiru la ilaha illa ant",
    translation:
      "O Allah, forgive me what I have done in the past and the future, what I have hidden and what I have done openly, what I have exceeded in, and what You know better than I. You are the One who brings forward and the One who delays; there is no god but You.",
    reference: "Sahih al-Bukhari 6318 (in narration of 'Ali's Qunut)",
    benefits: "A powerful du'a of comprehensive forgiveness used by the Prophet ﷺ in Qunut.",
  },

  // ---------- FORGIVENESS ----------
  {
    id: "d10",
    category: "forgiveness",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mas-tata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bi-ni'matika 'alayya, wa abu'u bi-dhanbi faghfir li fa-innahu la yaghfirudh-dhunuba illa ant",
    translation:
      "O Allah, You are my Lord; there is no god but You. You created me and I am Your servant. I am bound to my covenant and promise to You as best I can. I seek refuge in You from the evil of what I have done. I acknowledge Your favour upon me and I acknowledge my sin, so forgive me, for none forgives sins but You. (Sayyid al-Istighfar)",
    reference: "Sahih al-Bukhari 6306",
    benefits:
      "The master of seeking forgiveness — said with certainty morning or evening, one enters Paradise if one dies.",
  },
  {
    id: "d11",
    category: "forgiveness",
    arabic: "رَبَّنَا اغْفِرْ لَنَا ذُنُوبَنَا وَإِسْرَافَنَا فِي أَمْرِنَا وَثَبِّتْ أَقْدَامَنَا وَانْصُرْنَا عَلَى الْقَوْمِ الْكَافِرِينَ",
    transliteration:
      "Rabbanaghfir lana dhunubana wa israfana fi amrina wa thabbit aqdamana wa-nsurna 'alal-qawmil-kafirin",
    translation:
      "Our Lord, forgive us our sins and our transgressions, make our feet firm, and grant us victory over the disbelieving people.",
    reference: "Quran — Aal 'Imran 3:147",
    benefits: "A Quranic dua for forgiveness, steadfastness, and victory used by the prophets of old.",
  },
  {
    id: "d12",
    category: "forgiveness",
    arabic: "رَبِّ اغْفِرْ وَارْحَمْ وَأَنْتَ خَيْرُ الرَّاحِمِينَ",
    transliteration: "Rabbi-ghfir warham wa anta khayrur-rahimin",
    translation: "My Lord, forgive and have mercy, for You are the best of the merciful.",
    reference: "Quran — Al-Mu'minun 23:118",
    benefits: "A short, beautiful Quranic dua combining forgiveness and mercy.",
  },
  {
    id: "d13",
    category: "forgiveness",
    arabic: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ",
    transliteration:
      "Allahumma-ghfir li dhanbi kullahu, diqqahu wa jillahu, wa awwalahu wa akhirahu, wa 'alaniyatahu wa sirrahu",
    translation:
      "O Allah, forgive me all my sins — the small and the great, the first and the last, the open and the hidden.",
    reference: "Sahih Muslim 483",
    benefits: "A comprehensive du'a taught by the Prophet ﷺ to 'Abdullah ibn 'Umar.",
  },

  // ---------- PROTECTION ----------
  {
    id: "d14",
    category: "protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration:
      "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    translation:
      "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    reference: "Sahih Muslim 2708",
    benefits: "Said three times evening or morning, protects one from all harm until evening/morning.",
  },
  {
    id: "d15",
    category: "protection",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
    transliteration:
      "Allahumma inni a'udhu bika min zawali ni'matik, wa tahawwuli 'afiyatik, wa fuja'ati niqmatik, wa jami'i sakhatik",
    translation:
      "O Allah, I seek refuge in You from the removal of Your blessing, the changing of Your protection, the suddenness of Your punishment, and all that angers You.",
    reference: "Sahih Muslim 2739",
    benefits: "Protects from the loss of blessings and the sudden onset of Allah's displeasure.",
  },
  {
    id: "d16",
    category: "protection",
    arabic: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ",
    transliteration:
      "Allahumma 'alimal-ghaybi wash-shahadati fatiras-samawati wal-ard, rabba kulli shay'in wa malikahu, ashhadu an la ilaha illa ant, a'udhu bika min sharri nafsi, wa min sharrish-shaytani wa shirkih",
    translation:
      "O Allah, Knower of the unseen and the witnessed, Originator of the heavens and earth, Lord of all things and their Sovereign, I bear witness that there is no god but You. I seek refuge in You from the evil of my soul, and from the devil and his polytheism.",
    reference: "Jami' at-Tirmidhi 3514",
    benefits: "A morning and evening dua protecting from one's own self and the devil's whispers.",
  },
  {
    id: "d17",
    category: "protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    transliteration:
      "A'udhu bikalimatillahit-tammati min kulli shaytanin wa hammah, wa min kulli 'aynin lammah",
    translation:
      "I seek refuge in the perfect words of Allah from every devil and poisonous creature, and from every evil eye.",
    reference: "Sahih al-Bukhari 3371",
    benefits: "The Prophet ﷺ used this to protect al-Hasan and al-Husayn from the evil eye and harm.",
  },

  // ---------- PROVISION ----------
  {
    id: "d18",
    category: "provision",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْهُدَى وَالتُّقَى وَالْعَفَافَ وَالْغِنَى",
    transliteration:
      "Allahumma inni as'alukal-huda wat-tuqa wal-'afafa wal-ghina",
    translation:
      "O Allah, I ask You for guidance, piety, chastity, and self-sufficiency.",
    reference: "Sahih Muslim 2721",
    benefits: "A beautiful prophetic dua for spiritual and material sufficiency.",
  },
  {
    id: "d19",
    category: "provision",
    arabic: "اللَّهُمَّ اكْفِنِي بِحَلَالِكَ عَنْ حَرَامِكَ، وَأَغْنِنِي بِفَضْلِكَ عَمَّنْ سِوَاكَ",
    transliteration:
      "Allahumma akfini bi-halalika 'an haramik, wa aghnini bi-fadlika 'amman siwak",
    translation:
      "O Allah, suffice me with what You have made lawful so I do not turn to what is unlawful, and enrich me by Your grace so I am not in need of anyone but You.",
    reference: "Jami' at-Tirmidhi 3563",
    benefits: "A dua for halal provision and contentment that frees one from depending on people.",
  },
  {
    id: "d20",
    category: "provision",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْفَقْرِ وَالْقِلَّةِ وَالذِّلَّةِ، وَأَعُوذُ بِكَ مِنْ أَنْ أَظْلِمَ أَوْ أُظْلَمَ",
    transliteration:
      "Allahumma inni a'udhu bika minal-faqri wal-qillati wadh-dhillah, wa a'udhu bika min an azlima aw uzlam",
    translation:
      "O Allah, I seek refuge in You from poverty, scarcity, and humiliation, and from wronging others or being wronged.",
    reference: "Sunan an-Nasa'i, Sahih Ibn Hibban",
    benefits: "Seeks Allah's protection from material and moral poverty and injustice.",
  },

  // ---------- DISTRESS ----------
  {
    id: "d21",
    category: "distress",
    arabic: "لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِينَ",
    transliteration:
      "La ilaha illa anta subhanaka inni kuntu minaz-zalimin",
    translation:
      "There is no god but You; Glory be to You. Indeed I have been of the wrongdoers. (Dua of Yunus)",
    reference: "Quran — Al-Anbiya 21:87; Sahih — at-Tirmidhi 3505",
    benefits:
      "The Prophet ﷺ said no Muslim ever supplicated with these words except that Allah answered him.",
  },
  {
    id: "d22",
    category: "distress",
    arabic: "اللَّهُمَّ رَحْمَتَكَ أَرْجُو فَلَا تَكِلْنِي إِلَى نَفْسِي طَرْفَةَ عَيْنٍ، وَأَصْلِحْ لِي شَأْنِي كُلَّهُ، لَا إِلَهَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma rahmataka arju fala takilni ila nafsi tarfata 'ayn, wa aslih li sha'ni kullahu, la ilaha illa ant",
    translation:
      "O Allah, I hope for Your mercy. Do not leave me to myself for the blink of an eye, and rectify all my affairs. There is no god but You.",
    reference: "Sunan Abi Dawud 5090",
    benefits: "A prophetic dua for times of distress, seeking Allah's mercy and the rectifying of all affairs.",
  },
  {
    id: "d23",
    category: "distress",
    arabic: "اللَّهُمَّ إِنِّي عَبْدُكَ، ابْنُ عَبْدِكَ، ابْنُ أَمَتِكَ، نَاصِيَتِي بِيَدِكَ، مَاضٍ فِيَّ حُكْمُكَ، عَدْلٌ فِيَّ قَضَاؤُكَ، أَسْأَلُكَ بِكُلِّ اسْمٍ هُوَ لَكَ، سَمَّيْتَ بِهِ نَفْسَكَ، أَوْ أَنْزَلْتَهُ فِي كِتَابِكَ، أَوْ عَلَّمْتَهُ أَحَدًا مِنْ خَلْقِكَ، أَوِ اسْتَأْثَرْتَ بِهِ فِي عِلْمِ الْغَيْبِ عِنْدَكَ، أَنْ تَجْعَلَ الْقُرْآنَ رَبِيعَ قَلْبِي، وَنُورَ صَدْرِي، وَجَلَاءَ حُزْنِي، وَذَهَابَ هَمِّي",
    transliteration:
      "Allahumma inni 'abduka, ibnu 'abdika, ibnu amatik, nasiyati bi-yadik, madin fiyya hukmuk, 'adlun fiyya qada'uk, as'aluka bi-kullis-min huwa lak, sammayta bihi nafsak, aw anzaltahu fi kitabik, aw 'allamtahu ahadan min khalqik, awista'tharta bihi fi 'ilmil-ghaybi 'indak, an taj'alal-Qur'ana rabee'a qalbi, wa nura sadri, wa jalaa hazni, wa dhahaba hammi",
    translation:
      "O Allah, I am Your servant, son of Your servant, son of Your maidservant; my forelock is in Your Hand, Your judgment upon me is carried out, Your decree upon me is just. I ask You by every name of Yours... that You make the Quran the spring of my heart, the light of my chest, the banisher of my sorrow, and the reliever of my anxiety.",
    reference: "Musnad Ahmad 3712 — classed Sahih by al-Albani",
    benefits: "The Prophet ﷺ said whoever says it in distress, Allah will replace his sorrow with joy.",
  },

  // ---------- TRAVEL ----------
  {
    id: "d24",
    category: "travel",
    arabic: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ",
    transliteration:
      "Allahu akbar (x3), subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina la-munqalibun. Allahumma inna nas'aluka fi safarina hadhal-birra wat-taqwa, wa minal-'amali ma tarda. Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah",
    translation:
      "Allah is Greatest (3 times). How perfect is the One who has subjected this to us; we could not have done it ourselves, and to our Lord we will surely return. O Allah, we ask You for piety and righteous deeds on this journey. O Allah, make this journey easy for us and fold the earth for us.",
    reference: "Sahih Muslim 1342",
    benefits: "The Prophet's ﷺ travel dua seeking ease and righteousness on the journey.",
  },
  {
    id: "d25",
    category: "travel",
    arabic: "اللَّهُمَّ إِنِّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ، اللَّهُمَّ أَنْتَ الصَّاحِبُ فِي السَّفَرِ، وَالْخَلِيفَةُ فِي الْأَهْلِ",
    transliteration:
      "Allahumma inna nas'aluka fi safarina hadhal-birra wat-taqwa, wa minal-'amali ma tarda, Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah, Allahumma antas-sahibu fis-safar, wal-khalifatu fil-ahl",
    translation:
      "O Allah, we ask You for righteousness and piety on this journey... O Allah, You are the Companion in travel and the Guardian of the family left behind.",
    reference: "Sahih Muslim 1342",
    benefits: "Trusts Allah as one's companion in travel and guardian of one's family in absence.",
  },
  {
    id: "d26",
    category: "travel",
    arabic: "سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ",
    transliteration:
      "Subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina la-munqalibun",
    translation:
      "How perfect is the One who has subjected this to us; we could not have done it ourselves, and to our Lord we will surely return.",
    reference: "Quran — Az-Zukhruf 43:13-14; Sahih Muslim 1342",
    benefits: "A Quranic dhikr to be said when mounting one's transport, reminding of the Hereafter.",
  },

  // ---------- FOOD ----------
  {
    id: "d27",
    category: "food",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar",
    translation:
      "O Allah, bless for us what You have provided us and protect us from the punishment of the Fire.",
    reference: "Sahih Ibn Hibban 5217",
    benefits: "Seeks blessing (barakah) in food and protection from Hellfire.",
  },
  {
    id: "d28",
    category: "food",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Al-hamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah",
    translation:
      "Praise is to Allah Who has fed me this and provided it for me without any strength or power on my part.",
    reference: "Jami' at-Tirmidhi 3458",
    benefits: "Said after eating, the Prophet ﷺ said one's past sins are forgiven.",
  },
  {
    id: "d29",
    category: "food",
    arabic: "اللَّهُمَّ اجْعَلْ فِيهِ بَرَكَةً وَأَطْعِمْنَا خَيْرًا مِنْهُ",
    transliteration:
      "Allahumma-j'al fihi barakatan wa at'imna khayran minh",
    translation: "O Allah, put blessing in it and feed us better than it.",
    reference: "Sunan Abi Dawud 3730 (when drinking milk)",
    benefits: "Seeks barakah in food/drink and the promise of something better in the Hereafter.",
  },

  // ---------- SLEEP ----------
  {
    id: "d30",
    category: "sleep",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    translation: "In Your name, O Allah, I die and I live.",
    reference: "Sahih al-Bukhari 6324",
    benefits: "Said before sleep as the soul is surrendered to Allah for the night.",
  },
  {
    id: "d31",
    category: "sleep",
    arabic: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",
    transliteration:
      "Allahumma aslamtu nafsi ilayk, wa fawwadtu amri ilayk, wa wajjahtu wajhi ilayk, wa alja'tu zahri ilayk, raghbatan wa rahbatan ilayk, la malja'a wa la manja minka illa ilayk, amantu bikitabikal-ladhi anzalt, wa bi-nabiyyikal-ladhi arsalt",
    translation:
      "O Allah, I have surrendered my soul to You, entrusted my affairs to You, turned my face to You, taken refuge in You, out of hope and fear of You. There is no refuge nor rescue from You except to You. I believe in Your Book which You revealed and in Your Prophet whom You sent.",
    reference: "Sahih al-Bukhari 6313",
    benefits: "Whoever says it before sleep and dies that night dies upon the natural fitrah.",
  },

  // ---------- GRATITUDE ----------
  {
    id: "d32",
    category: "gratitude",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي بِنِعْمَتِهِ تَتِمُّ الصَّالِحَاتُ",
    transliteration:
      "Al-hamdu lillahil-ladhi bi-ni'matihi tatimmus-salihat",
    translation: "Praise is to Allah by Whose grace good deeds are completed.",
    reference: "Sunan Ibn Majah 3803, Sunan Abi Dawud",
    benefits: "Said upon witnessing or receiving a blessing, acknowledging that all good is by Allah's grace.",
  },
  {
    id: "d33",
    category: "gratitude",
    arabic: "رَبِّ أَوْزِعْنِي أَنْ أَشْكُرَ نِعْمَتَكَ الَّتِي أَنْعَمْتَ عَلَيَّ وَعَلَى وَالِدَيَّ وَأَنْ أَعْمَلَ صَالِحًا تَرْضَاهُ وَأَصْلِحْ لِي فِي ذُرِّيَّتِي إِنِّي تُبْتُ إِلَيْكَ وَإِنِّي مِنَ الْمُسْلِمِينَ",
    transliteration:
      "Rabbi awzi'ni an ashkura ni'matakallati an'amta 'alayya wa 'ala walidayya wa an a'mala salihan tardahu wa aslih li fi dhurriyyati inni tubtu ilayk wa inni minal-muslimin",
    translation:
      "My Lord, enable me to be grateful for Your favour which You have bestowed upon me and upon my parents, and to do righteousness of which You approve. And make righteous for me my offspring. Indeed, I have repented to You, and indeed, I am of the Muslims.",
    reference: "Quran — Al-Ahqaf 46:15",
    benefits: "A Quranic dua of gratitude that connects one's own blessings with one's parents and children.",
  },

  // ---------- GENERAL ----------
  {
    id: "d34",
    category: "general",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ مِنَ الْخَيْرِ كُلِّهِ عَاجِلِهِ وَآجِلِهِ، مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ، وَأَعُوذُ بِكَ مِنَ الشَّرِّ كُلِّهِ عَاجِلِهِ وَآجِلِهِ مَا عَلِمْتُ مِنْهُ وَمَا لَمْ أَعْلَمْ",
    transliteration:
      "Allahumma inni as'aluka minal-khayri kullihi 'ajilihi wa ajilihi, ma 'alimtu minhu wa ma lam a'lam, wa a'udhu bika minash-sharri kullihi 'ajilihi wa ajilihi ma 'alimtu minhu wa ma lam a'lam",
    translation:
      "O Allah, I ask You for all good, immediate and delayed, what I know of it and what I do not. And I seek refuge in You from all evil, immediate and delayed, what I know of it and what I do not.",
    reference: "Sunan Ibn Majah 3258 — Sahih per al-Albani",
    benefits: "A vast comprehensive dua covering all good and evil, known and unknown.",
  },
  {
    id: "d35",
    category: "general",
    arabic: "رَبَّنَا آتِنَا فِي الدُّنْيَا حَسَنَةً وَفِي الْآخِرَةِ حَسَنَةً وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Rabbana atina fid-dunya hasanatan wa fil-akhirati hasanatan wa qina 'adhaban-nar",
    translation:
      "Our Lord, give us in this world [that which is] good and in the Hereafter [that which is] good and protect us from the punishment of the Fire.",
    reference: "Quran — Al-Baqarah 2:201; Sahih al-Bukhari 4522",
    benefits: "The most frequently recited comprehensive dua of the Prophet ﷺ covering both worlds.",
  },
  {
    id: "d36",
    category: "general",
    arabic: "اللَّهُمَّ إِنِّي أَسْأَلُكَ الْجَنَّةَ وَأَعُوذُ بِكَ مِنَ النَّارِ",
    transliteration:
      "Allahumma inni as'alukal-jannata wa a'udhu bika minan-nar",
    translation: "O Allah, I ask You for Paradise and seek refuge in You from the Fire.",
    reference: "Sunan Abi Dawud 1480 (in Witr); Sahih Ibn Khuzaymah",
    benefits: "A short, weighty dua taught by the Prophet ﷺ to be said in the last part of Witr.",
  },
];

export default dua;
