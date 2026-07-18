// Authentic Adhkar (litanies of remembrance)
// Sources: Sahih al-Bukhari, Sahih Muslim, Sunan Abu Dawud, Sunan at-Tirmidhi, Sunan an-Nasa'i.

export const adhkarCategories = [
  { id: "morning", name: "Morning", icon: "Sunrise", color: "#f59e0b" },
  { id: "evening", name: "Evening", icon: "Sunset", color: "#7c3aed" },
  { id: "sleep", name: "Sleep", icon: "Moon", color: "#1e3a8a" },
  { id: "wake", name: "Wake Up", icon: "Sun", color: "#f97316" },
  { id: "prayer", name: "Prayer", icon: "Hand", color: "#0d9488" },
  { id: "travel", name: "Travel", icon: "Plane", color: "#0284c7" },
  { id: "food", name: "Food", icon: "Utensils", color: "#16a34a" },
  { id: "protection", name: "Protection", icon: "Shield", color: "#dc2626" },
  { id: "forgiveness", name: "Forgiveness", icon: "HeartHandshake", color: "#be185d" },
  { id: "general", name: "General", icon: "Sparkles", color: "#475569" },
];

export const adhkar = [
  // ---------- MORNING ----------
  {
    id: "m1",
    category: "morning",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ. اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    transliteration:
      "A'udhu billahi minash-shaytanir-rajim. Allahu la ilaha illa huwal-hayyul-qayyum, la ta'khudhuhu sinatun wa la nawm, lahu ma fis-samawati wa ma fil-ard, man dhal-ladhi yashfa'u 'indahu illa bi-idhnih, ya'lamu ma bayna aydihim wa ma khalfahum, wa la yuhituna bishay'in min 'ilmihi illa bima sha'a, wasi'a kursiyyuhus-samawati wal-ard, wa la ya'uduhu hifdhuhuma wa huwal-'aliyyul-'azim",
    translation:
      "Ayat al-Kursi: Allah! There is no deity except Him, the Ever-Living, the Sustainer of existence. Neither drowsiness overtakes Him nor sleep...",
    reference: "Al-Baqarah 2:255 — Sahih al-Bukhari",
    referenceAr: "سُورَةُ الْبَقَرَةِ ٢:٢٥٥ — صَحِيحُ الْبُخَارِيّ",
    benefits:
      "Whoever recites it in the morning is protected from jinn and harm until the evening.",
    benefitsAr:
      "مَنْ قَرَأَهَا فِي الصَّبَاحِ عُصِمَ مِنَ الْجِنِّ وَالشُّرُورِ حَتَّى الْمَسَاءِ.",
    count: 1,
  },
  {
    id: "m2",
    category: "morning",
    arabic: "أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذَا الْيَوْمِ وَخَيْرَ مَا بَعْدَهُ، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذَا الْيَوْمِ وَشَرِّ مَا بَعْدَهُ",
    transliteration:
      "Asbahna wa asbahal-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir. Rabbi as'aluka khayra ma fi hadhal-yawm wa khayra ma ba'dah, wa a'udhu bika min sharri ma fi hadhal-yawm wa sharri ma ba'dah",
    translation:
      "We have entered the morning and the dominion belongs to Allah. Praise is for Allah; there is no god but Allah alone, with no partner...",
    reference: "Sahih Muslim 2723",
    referenceAr: "صَحِيحُ مُسْلِم ٢٧٢٣",
    benefits: "A comprehensive morning remembrance affirming Allah's sovereignty and seeking the good of the day.",
    benefitsAr: "ذِكْرٌ صَبَاحِيٌّ شَامِلٌ يُثْبِتُ مُلْكَ اللَّهِ وَيَسْأَلُ خَيْرَ الْيَوْمِ.",
    count: 1,
  },
  {
    id: "m3",
    category: "morning",
    arabic: "اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا، وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ",
    transliteration:
      "Allahumma bika asbahna wa bika amsayna, wa bika nahya wa bika namutu wa ilaykan-nushur",
    translation:
      "O Allah, by You we enter the morning and by You we enter the evening, by You we live and by You we die, and to You is the resurrection.",
    reference: "Jami' at-Tirmidhi 3391",
    referenceAr: "جَامِعُ التِّرْمِذِيّ ٣٣٩١",
    benefits: "Renews the heart's reliance on Allah at the start of each day and reminds of the Hereafter.",
    benefitsAr: "يُجَدِّدُ تَوَكُّلَ الْقَلْبِ عَلَى اللَّهِ فِي أَوَّلِ كُلِّ يَوْمٍ وَيُذَكِّرُ بِالْآخِرَةِ.",
    count: 1,
  },
  {
    id: "m4",
    category: "morning",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka, wa ana 'ala 'ahdika wa wa'dika mas-tata'tu, a'udhu bika min sharri ma sana'tu, abu'u laka bi-ni'matika 'alayya, wa abu'u bi-dhanbi faghfir li fa-innahu la yaghfirudh-dhunuba illa ant",
    translation:
      "O Allah, You are my Lord; there is no god but You. You created me and I am Your servant... I seek refuge in You from the evil of what I have done... So forgive me, for none forgives sins but You. (Sayyid al-Istighfar)",
    reference: "Sahih al-Bukhari 6306",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣٠٦",
    benefits:
      "The master of seeking forgiveness; whoever says it with certainty in the morning and dies that day enters Paradise.",
    benefitsAr:
      "سَيِّدُ الِاسْتِغْفَارِ؛ مَنْ قَالَهَا يَقِينًا فِي الصَّبَاحِ فَمَاتَ فِي يَوْمِهِ دَخَلَ الْجَنَّةَ.",
    count: 1,
  },
  {
    id: "m5",
    category: "morning",
    arabic: "رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ صَلَّى اللَّهُ عَلَيْهِ وَسَلَّمَ نَبِيًّا",
    transliteration:
      "Raditu billahi rabban, wa bil-islami dinan, wa bi-Muhammadin sallallahu 'alayhi wa sallama nabiyya",
    translation:
      "I am pleased with Allah as Lord, with Islam as religion, and with Muhammad ﷺ as Prophet.",
    reference: "Jami' at-Tirmidhi 3389",
    referenceAr: "جَامِعُ التِّرْمِذِيّ ٣٣٨٩",
    benefits: "Allah takes it upon Himself to please the reciter on the Day of Resurrection.",
    benefitsAr: "يَتَوَلَّى اللَّهُ إِرْضَاءَ قَائِلِهِ يَوْمَ الْقِيَامَةِ.",
    count: 3,
  },
  {
    id: "m6",
    category: "morning",
    arabic: "حَسْبِيَ اللَّهُ لَا إِلَهَ إِلَّا هُوَ عَلَيْهِ تَوَكَّلْتُ وَهُوَ رَبُّ الْعَرْشِ الْعَظِيمِ",
    transliteration:
      "Hasbiyallahu la ilaha illa huwa 'alayhi tawakkaltu wa huwa rabbul-'arshil-'azim",
    translation:
      "Allah is sufficient for me. There is no god but Him. Upon Him I rely, and He is the Lord of the Mighty Throne.",
    reference: "Sunan Abi Dawud 5081",
    referenceAr: "سُنَنُ أَبِي دَاوُد ٥٠٨١",
    benefits: "Whoever recites it seven times morning and evening, Allah suffices him against all worries.",
    benefitsAr: "مَنْ قَالَهَا سَبْعَ مَرَّاتٍ صَبَاحًا وَمَسَاءً كَفَاهُ اللَّهُ مَا يُهِمُّهُ مِنْ أَمْرِ الدُّنْيَا وَالْآخِرَةِ.",
    count: 7,
  },
  {
    id: "m7",
    category: "morning",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim",
    translation:
      "In the name of Allah with whose name nothing on earth or in heaven can cause harm, and He is the All-Hearing, the All-Knowing.",
    reference: "Sunan Abi Dawud 5088, Jami' at-Tirmidhi 3388",
    referenceAr: "سُنَنُ أَبِي دَاوُد ٥٠٨٨، جَامِعُ التِّرْمِذِيّ ٣٣٨٨",
    benefits: "Whoever says it three times morning and evening is not harmed by anything.",
    benefitsAr: "مَنْ قَالَهَا ثَلَاثًا صَبَاحًا وَمَسَاءً لَمْ يَضُرَّهُ شَيْءٌ.",
    count: 3,
  },
  {
    id: "m8",
    category: "morning",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ",
    transliteration: "Subhanallahi wa bihamdih",
    translation: "How perfect Allah is and I praise Him.",
    reference: "Sahih Muslim 2692",
    referenceAr: "صَحِيحُ مُسْلِم ٢٦٩٢",
    benefits: "Whoever says it one hundred times morning and evening, no one comes with anything better.",
    benefitsAr: "مَنْ قَالَهَا مِائَةَ مَرَّةٍ صَبَاحًا وَمَسَاءً لَمْ يَأْتِ أَحَدٌ بِأَفْضَلَ مِمَّا أَتَى بِهِ.",
    count: 100,
  },

  // ---------- EVENING ----------
  {
    id: "e1",
    category: "evening",
    arabic: "أَعُوذُ بِاللَّهِ مِنَ الشَّيْطَانِ الرَّجِيمِ. اللَّهُ لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ لَا تَأْخُذُهُ سِنَةٌ وَلَا نَوْمٌ لَهُ مَا فِي السَّمَاوَاتِ وَمَا فِي الْأَرْضِ مَنْ ذَا الَّذِي يَشْفَعُ عِنْدَهُ إِلَّا بِإِذْنِهِ يَعْلَمُ مَا بَيْنَ أَيْدِيهِمْ وَمَا خَلْفَهُمْ وَلَا يُحِيطُونَ بِشَيْءٍ مِنْ عِلْمِهِ إِلَّا بِمَا شَاءَ وَسِعَ كُرْسِيُّهُ السَّمَاوَاتِ وَالْأَرْضَ وَلَا يَئُودُهُ حِفْظُهُمَا وَهُوَ الْعَلِيُّ الْعَظِيمُ",
    transliteration:
      "A'udhu billahi minash-shaytanir-rajim. Allahu la ilaha illa huwal-hayyul-qayyum...",
    translation: "Ayat al-Kursi (Throne Verse) recited in the evening.",
    reference: "Al-Baqarah 2:255 — Sahih al-Bukhari",
    referenceAr: "سُورَةُ الْبَقَرَةِ ٢:٢٥٥ — صَحِيحُ الْبُخَارِيّ",
    benefits: "Recited in the evening, it protects from jinn and harm until the morning.",
    benefitsAr: "تُقْرَأُ فِي الْمَسَاءِ، فَتَحْمِي مِنَ الْجِنِّ وَالشُّرُورِ حَتَّى الصَّبَاحِ.",
    count: 1,
  },
  {
    id: "e2",
    category: "evening",
    arabic: "أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ، لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ. رَبِّ أَسْأَلُكَ خَيْرَ مَا فِي هَذِهِ اللَّيْلَةِ وَخَيْرَ مَا بَعْدَهَا، وَأَعُوذُ بِكَ مِنْ شَرِّ مَا فِي هَذِهِ اللَّيْلَةِ وَشَرِّ مَا بَعْدَهَا",
    transliteration:
      "Amsayna wa amsal-mulku lillah, wal-hamdu lillah, la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir. Rabbi as'aluka khayra ma fi hadhihil-layla wa khayra ma ba'daha, wa a'udhu bika min sharri ma fi hadhihil-layla wa sharri ma ba'daha",
    translation:
      "We have reached the evening and at this very time the whole dominion belongs to Allah...",
    reference: "Sahih Muslim 2723",
    referenceAr: "صَحِيحُ مُسْلِم ٢٧٢٣",
    benefits: "Evening remembrance affirming Allah's sovereignty and seeking protection through the night.",
    benefitsAr: "ذِكْرٌ مَسَائِيٌّ يُثْبِتُ مُلْكَ اللَّهِ وَيَلْتَمِسُ الْحِمَايَةَ طَوَالَ اللَّيْلِ.",
    count: 1,
  },
  {
    id: "e3",
    category: "evening",
    arabic: "اللَّهُمَّ بِكَ أَمْسَيْنَا، وَبِكَ أَصْبَحْنَا، وَبِكَ نَحْيَا، وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ",
    transliteration:
      "Allahumma bika amsayna, wa bika asbahna, wa bika nahya, wa bika namutu wa ilaykal-masir",
    translation:
      "O Allah, by You we enter the evening, by You we enter the morning, by You we live and by You we die, and to You is the return.",
    reference: "Jami' at-Tirmidhi 3391",
    referenceAr: "جَامِعُ التِّرْمِذِيّ ٣٣٩١",
    benefits: "Reaffirms reliance on Allah at the close of day and prepares the heart for the Hereafter.",
    benefitsAr: "يُؤَكِّدُ التَّوَكُّلَ عَلَى اللَّهِ عِنْدَ انْتِهَاءِ الْيَوْمِ وَيُعِدُّ الْقَلْبَ لِلْآخِرَةِ.",
    count: 1,
  },
  {
    id: "e4",
    category: "evening",
    arabic: "اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ، وَأَنَا عَلَى عَهْدِكَ وَوَعْدِكَ مَا اسْتَطَعْتُ، أَعُوذُ بِكَ مِنْ شَرِّ مَا صَنَعْتُ، أَبُوءُ لَكَ بِنِعْمَتِكَ عَلَيَّ، وَأَبُوءُ بِذَنْبِي فَاغْفِرْ لِي فَإِنَّهُ لَا يَغْفِرُ الذُّنُوبَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma anta rabbi la ilaha illa anta, khalaqtani wa ana 'abduka...",
    translation:
      "Sayyid al-Istighfar — the master of seeking forgiveness, recited in the evening.",
    reference: "Sahih al-Bukhari 6306",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣٠٦",
    benefits: "Whoever says it with certainty in the evening and dies that night enters Paradise.",
    benefitsAr: "مَنْ قَالَهَا يَقِينًا فِي الْمَسَاءِ فَمَاتَ فِي لَيْلَتِهِ دَخَلَ الْجَنَّةَ.",
    count: 1,
  },
  {
    id: "e5",
    category: "evening",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration:
      "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    translation:
      "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    reference: "Sahih Muslim 2708",
    referenceAr: "صَحِيحُ مُسْلِم ٢٧٠٨",
    benefits: "Whoever says it three times in the evening will not be harmed by a sting that night.",
    benefitsAr: "مَنْ قَالَهَا ثَلَاثًا فِي الْمَسَاءِ لَمْ يَضُرَّهُ لَسْعٌ تِلْكَ اللَّيْلَةَ.",
    count: 3,
  },
  {
    id: "e6",
    category: "evening",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim",
    translation:
      "In the name of Allah with whose name nothing on earth or in heaven can cause harm...",
    reference: "Sunan Abi Dawud 5088, Jami' at-Tirmidhi 3388",
    referenceAr: "سُنَنُ أَبِي دَاوُد ٥٠٨٨، جَامِعُ التِّرْمِذِيّ ٣٣٨٨",
    benefits: "Three times in the evening protects one from harm until the morning.",
    benefitsAr: "ثَلَاثُ مَرَّاتٍ فِي الْمَسَاءِ تَحْمِي مِنَ الشَّرِّ حَتَّى الصَّبَاحِ.",
    count: 3,
  },
  {
    id: "e7",
    category: "evening",
    arabic: "اللَّهُمَّ عَافِنِي فِي بَدَنِي، اللَّهُمَّ عَافِنِي فِي سَمْعِي، اللَّهُمَّ عَافِنِي فِي بَصَرِي، لَا إِلَهَ إِلَّا أَنْتَ",
    transliteration:
      "Allahumma 'afini fi badani, Allahumma 'afini fi sam'i, Allahumma 'afini fi basari, la ilaha illa ant",
    translation:
      "O Allah, grant my body well-being, grant my hearing well-being, grant my sight well-being; there is no god but You.",
    reference: "Sunan Abi Dawud 5090",
    referenceAr: "سُنَنُ أَبِي دَاوُد ٥٠٩٠",
    benefits: "A beautiful comprehensive supplication for well-being recited morning and evening.",
    benefitsAr: "دُعَاءٌ جَمِيلٌ شَامِلٌ لِلْعَافِيَةِ يُقْرَأُ صَبَاحًا وَمَسَاءً.",
    count: 3,
  },

  // ---------- SLEEP ----------
  {
    id: "s1",
    category: "sleep",
    arabic: "بِاسْمِكَ اللَّهُمَّ أَمُوتُ وَأَحْيَا",
    transliteration: "Bismika Allahumma amutu wa ahya",
    translation: "In Your name, O Allah, I die and I live.",
    reference: "Sahih al-Bukhari 6324",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣٢٤",
    benefits: "The Prophet ﷺ would say this upon going to sleep, surrendering one's soul to Allah.",
    benefitsAr: "كَانَ النَّبِيُّ ﷺ يَقُولُهُ عِنْدَ النَّوْمِ مُسَلِّمًا رُوحَهُ لِلَّهِ.",
    count: 1,
  },
  {
    id: "s2",
    category: "sleep",
    arabic: "اللَّهُمَّ قِنِي عَذَابَكَ يَوْمَ تَبْعَثُ عِبَادَكَ",
    transliteration: "Allahumma qini 'adhabaka yawma tab'athu 'ibadak",
    translation: "O Allah, protect me from Your punishment on the Day You raise Your servants.",
    reference: "Sahih al-Bukhari 6320",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣٢٠",
    benefits: "Reciting it three times before sleep, if one dies that night, is a sign of Allah's mercy.",
    benefitsAr: "مَنْ قَالَهَا ثَلَاثًا قَبْلَ النَّوْمِ فَمَاتَ فِي لَيْلَتِهِ كَانَ آيَةً مِنْ رَحْمَةِ اللَّهِ.",
    count: 3,
  },
  {
    id: "s3",
    category: "sleep",
    arabic: "سُبْحَانَ اللَّهِ (33) وَالْحَمْدُ لِلَّهِ (33) وَاللَّهُ أَكْبَرُ (34)",
    transliteration: "Subhanallah (33), wal-hamdu lillah (33), wallahu akbar (34)",
    translation:
      "How perfect Allah is (33 times), all praise is for Allah (33 times), Allah is the Greatest (34 times).",
    reference: "Sahih al-Bukhari 3705, Sahih Muslim 2727",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٣٧٠٥، صَحِيحُ مُسْلِم ٢٧٢٧",
    benefits: "Better than having a servant, this dhikr brings the heart to rest before sleep.",
    benefitsAr: "أَفْضَلُ مِنِ امْتِلَاكِ خَادِمٍ، يَجْعَلُ الْقَلْبَ يَسْكُنُ قَبْلَ النَّوْمِ.",
    count: 100,
  },
  {
    id: "s4",
    category: "sleep",
    arabic: "اللَّهُمَّ أَسْلَمْتُ نَفْسِي إِلَيْكَ، وَفَوَّضْتُ أَمْرِي إِلَيْكَ، وَوَجَّهْتُ وَجْهِي إِلَيْكَ، وَأَلْجَأْتُ ظَهْرِي إِلَيْكَ، رَغْبَةً وَرَهْبَةً إِلَيْكَ، لَا مَلْجَأَ وَلَا مَنْجَا مِنْكَ إِلَّا إِلَيْكَ، آمَنْتُ بِكِتَابِكَ الَّذِي أَنْزَلْتَ، وَبِنَبِيِّكَ الَّذِي أَرْسَلْتَ",
    transliteration:
      "Allahumma aslamtu nafsi ilayk, wa fawwadtu amri ilayk, wa wajjahtu wajhi ilayk, wa alja'tu zahri ilayk, raghbatan wa rahbatan ilayk, la malja'a wa la manja minka illa ilayk, amantu bikitabikal-ladhi anzalt, wa bi-nabiyyikal-ladhi arsalt",
    translation:
      "O Allah, I have surrendered my soul to You, entrusted my affairs to You, turned my face to You, taken refuge in You...",
    reference: "Sahih al-Bukhari 6313, Sahih Muslim 2710",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣١٣، صَحِيحُ مُسْلِم ٢٧١٠",
    benefits: "Whoever says it before sleep and dies that night dies in a state of natural fitrah.",
    benefitsAr: "مَنْ قَالَهَا قَبْلَ النَّوْمِ فَمَاتَ فِي لَيْلَتِهِ مَاتَ عَلَى الْفِطْرَةِ.",
    count: 1,
  },
  {
    id: "s5",
    category: "sleep",
    arabic: "قُلْ هُوَ اللَّهُ أَحَدٌ. قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ. قُلْ أَعُوذُ بِرَبِّ النَّاسِ",
    transliteration:
      "Qul huwallahu ahad. Qul a'udhu birabbil-falaq. Qul a'udhu birabbin-nas",
    translation:
      "Recite Surah al-Ikhlas and the two surahs of seeking refuge (al-Falaq and an-Nas).",
    reference: "Sahih al-Bukhari 5017",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٥٠١٧",
    benefits: "Reciting the three Quls and blowing into one's palms, then wiping the body, protects through the night.",
    benefitsAr: "قِرَاءَةُ الْمُعَوِّذَاتِ الثَّلَاثِ وَالنَّفْثِ فِي الْكَفَّيْنِ ثُمَّ الْمَسْحِ عَلَى الْجَسَدِ يَحْمِي طَوَالَ اللَّيْلِ.",
    count: 3,
  },

  // ---------- WAKE UP ----------
  {
    id: "w1",
    category: "wake",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَحْيَانَا بَعْدَ مَا أَمَاتَنَا وَإِلَيْهِ النُّشُورُ",
    transliteration:
      "Al-hamdu lillahil-ladhi ahyana ba'da ma amatana wa ilayhin-nushur",
    translation:
      "Praise is to Allah Who gives us life after He has caused us to die, and to Him is the resurrection.",
    reference: "Sahih al-Bukhari 6324",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣٢٤",
    benefits: "The Prophet's ﷺ first words upon waking — a reminder that waking is a mini-resurrection.",
    benefitsAr: "أَوَّلُ كَلِمَاتِ النَّبِيِّ ﷺ عِنْدَ الِاسْتِيقَاظِ — تَذْكِيرٌ بِأَنَّ الِاسْتِيقَاظَ بَعْثٌ مُصَغَّرٌ.",
    count: 1,
  },
  {
    id: "w2",
    category: "wake",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ، سُبْحَانَ اللَّهِ، وَالْحَمْدُ لِلَّهِ، وَلَا إِلَهَ إِلَّا اللَّهُ، وَاللَّهُ أَكْبَرُ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir, subhanallah, wal-hamdu lillah, wa la ilaha illallah, wallahu akbar, wa la hawla wa la quwwata illa billah",
    translation:
      "None has the right to be worshipped except Allah alone, with no partner... Glory be to Allah, praise be to Allah... and there is no power nor might except by Allah.",
    reference: "Sahih al-Bukhari 6318",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣١٨",
    benefits:
      "Whoever says this upon waking then asks Allah, his du'a is accepted; if he makes wudu and prays, his prayer is accepted.",
    benefitsAr:
      "مَنْ قَالَهَا عِنْدَ الِاسْتِيقَاظِ ثُمَّ سَأَلَ اللَّهَ أُجِيبَتْ دَعْوَتُهُ؛ وَإِنْ تَوَضَّأَ وَصَلَّى قُبِلَتْ صَلَاتُهُ.",
    count: 1,
  },
  {
    id: "w3",
    category: "wake",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي عَافَانِي فِي جَسَدِي، وَرَدَّ عَلَيَّ رُوحِي، وَأَذِنَ لِي بِذِكْرِهِ",
    transliteration:
      "Al-hamdu lillahil-ladhi 'afani fi jasadi, wa radda 'alayya ruhi, wa adhina li bi-dhikrih",
    translation:
      "Praise is to Allah Who has given me health in my body, returned my soul to me, and allowed me to remember Him.",
    reference: "Jami' at-Tirmidhi 3401",
    referenceAr: "جَامِعُ التِّرْمِذِيّ ٣٤٠١",
    benefits: "Gratitude for health, life, and the ability to remember Allah upon waking.",
    benefitsAr: "شُكْرٌ عَلَى الصِّحَّةِ وَالْحَيَاةِ وَقُدْرَةِ ذِكْرِ اللَّهِ عِنْدَ الِاسْتِيقَاظِ.",
    count: 1,
  },

  // ---------- PRAYER ----------
  {
    id: "p1",
    category: "prayer",
    arabic: "أَسْتَغْفِرُ اللَّهَ (×3) اللَّهُمَّ أَنْتَ السَّلَامُ وَمِنْكَ السَّلَامُ تَبَارَكْتَ يَا ذَا الْجَلَالِ وَالْإِكْرَامِ",
    transliteration:
      "Astaghfirullah (x3), Allahumma antas-salam wa minkas-salam tabarakta ya dhal-jalali wal-ikram",
    translation:
      "I seek Allah's forgiveness (3 times). O Allah, You are Peace and from You comes peace. Blessed are You, O Possessor of Majesty and Honour.",
    reference: "Sahih Muslim 591",
    referenceAr: "صَحِيحُ مُسْلِم ٥٩١",
    benefits: "Said immediately after every obligatory prayer by the Prophet ﷺ.",
    benefitsAr: "كَانَ النَّبِيُّ ﷺ يَقُولُهُ دُبُرَ كُلِّ صَلَاةٍ مَفْرُوضَةٍ.",
    count: 1,
  },
  {
    id: "p2",
    category: "prayer",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
    translation:
      "None has the right to be worshipped except Allah alone, with no partner. His is the dominion and praise, and He is able to do all things.",
    reference: "Sahih Muslim 597",
    referenceAr: "صَحِيحُ مُسْلِم ٥٩٧",
    benefits:
      "Said after every prayer, Allah forgives one's sins even if they are like the foam of the sea.",
    benefitsAr:
      "مَنْ قَالَهُ دُبُرَ كُلِّ صَلَاةٍ غَفَرَ اللَّهُ ذُنُوبَهُ وَلَوْ كَانَتْ مِثْلَ زَبَدِ الْبَحْرِ.",
    count: 1,
  },
  {
    id: "p3",
    category: "prayer",
    arabic: "اللَّهُمَّ أَعِنِّي عَلَى ذِكْرِكَ، وَشُكْرِكَ، وَحُسْنِ عِبَادَتِكَ",
    transliteration:
      "Allahumma a'inni 'ala dhikrika, wa shukrika, wa husni 'ibadatik",
    translation:
      "O Allah, help me to remember You, to thank You, and to worship You in the best manner.",
    reference: "Sunan Abi Dawud 1522",
    referenceAr: "سُنَنُ أَبِي دَاوُد ١٥٢٢",
    benefits: "The Prophet ﷺ advised Mu'adh to say this after every prayer.",
    benefitsAr: "أَوْصَى النَّبِيُّ ﷺ مُعَاذًا أَنْ يَقُولَهُ دُبُرَ كُلِّ صَلَاةٍ.",
    count: 1,
  },
  {
    id: "p4",
    category: "prayer",
    arabic: "سُبْحَانَ اللَّهِ (×33) الْحَمْدُ لِلَّهِ (×33) اللَّهُ أَكْبَرُ (×33) لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "Subhanallah (x33), wal-hamdu lillah (x33), Allahu akbar (x33), la ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
    translation:
      "Glory be to Allah (33), praise be to Allah (33), Allah is Greatest (33), then completing with the testimony of tawhid.",
    reference: "Sahih Muslim 597",
    referenceAr: "صَحِيحُ مُسْلِم ٥٩٧",
    benefits:
      "Said after every prayer, Allah forgives the servant's sins even if abundant like the foam of the sea.",
    benefitsAr:
      "مَنْ قَالَهُ دُبُرَ كُلِّ صَلَاةٍ غَفَرَ اللَّهُ لِلْعَبْدِ ذُنُوبَهُ وَلَوْ كَثُرَتْ مِثْلَ زَبَدِ الْبَحْرِ.",
    count: 100,
  },
  {
    id: "p5",
    category: "prayer",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنَ الْجُبْنِ وَالْبُخْلِ، وَأَعُوذُ بِكَ مِنْ أَنْ أُرَدَّ إِلَى أَرْذَلِ الْعُمُرِ، وَأَعُوذُ بِكَ مِنْ فِتْنَةِ الدُّنْيَا وَعَذَابِ الْقَبْرِ",
    transliteration:
      "Allahumma inni a'udhu bika minal-jubni wal-bukhl, wa a'udhu bika min an uradda ila ar-dhalil-'umur, wa a'udhu bika min fitnatid-dunya wa 'adhabil-qabr",
    translation:
      "O Allah, I seek refuge in You from cowardice and stinginess, from reaching the worst age, and from the trial of this world and the punishment of the grave.",
    reference: "Sahih al-Bukhari 2822",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٢٨٢٢",
    benefits: "A prophetic du'a taught to be said after prayer for protection from major trials.",
    benefitsAr: "دُعَاءٌ نَبَوِيٌّ يُقَالُ دُبُرَ الصَّلَاةِ لِلْحِمَايَةِ مِنَ الْفِتَنِ الْكُبْرَى.",
    count: 1,
  },

  // ---------- TRAVEL ----------
  {
    id: "t1",
    category: "travel",
    arabic: "اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، اللَّهُ أَكْبَرُ، سُبْحَانَ الَّذِي سَخَّرَ لَنَا هَذَا وَمَا كُنَّا لَهُ مُقْرِنِينَ، وَإِنَّا إِلَى رَبِّنَا لَمُنْقَلِبُونَ، اللَّهُمَّ إِنَّا نَسْأَلُكَ فِي سَفَرِنَا هَذَا الْبِرَّ وَالتَّقْوَى، وَمِنَ الْعَمَلِ مَا تَرْضَى، اللَّهُمَّ هَوِّنْ عَلَيْنَا سَفَرَنَا هَذَا وَاطْوِ عَنَّا بُعْدَهُ",
    transliteration:
      "Allahu akbar, Allahu akbar, Allahu akbar, subhanal-ladhi sakhkhara lana hadha wa ma kunna lahu muqrinin, wa inna ila rabbina la-munqalibun. Allahumma inna nas'aluka fi safarina hadhal-birra wat-taqwa, wa minal-'amali ma tarda. Allahumma hawwin 'alayna safarana hadha watwi 'anna bu'dah",
    translation:
      "Allah is Greatest (3 times). How perfect is the One who has placed this (transport) at our service, and we could not have done it ourselves... O Allah, we ask You for piety and righteous deeds in this journey...",
    reference: "Sahih Muslim 1342",
    referenceAr: "صَحِيحُ مُسْلِم ١٣٤٢",
    benefits: "The Prophet's ﷺ travel dua seeking ease, righteousness, and protection on the journey.",
    benefitsAr: "دُعَاءُ سَفَرِ النَّبِيِّ ﷺ يَلْتَمِسُ التَّيْسِيرَ وَالْبِرَّ وَالْحِمَايَةَ فِي السَّفَرِ.",
    count: 1,
  },
  {
    id: "t2",
    category: "travel",
    arabic: "بِسْمِ اللَّهِ، تَوَكَّلْتُ عَلَى اللَّهِ، وَلَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration:
      "Bismillah, tawakkaltu 'alallah, wa la hawla wa la quwwata illa billah",
    translation:
      "In the name of Allah, I place my trust in Allah, and there is no power nor might except by Allah.",
    reference: "Sunan Abi Dawud 2602",
    referenceAr: "سُنَنُ أَبِي دَاوُد ٢٦٠٢",
    benefits: "Said when leaving the house, one is guided, sufficed, and protected for the journey.",
    benefitsAr: "مَنْ قَالَهُ عِنْدَ خُرُوجِهِ مِنَ الْبَيْتِ هُدِيَ وَكُفِيَ وَوُقِيَ فِي سَفَرِهِ.",
    count: 1,
  },
  {
    id: "t3",
    category: "travel",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ وَعْثَاءِ السَّفَرِ، وَكَآبَةِ الْمَنْظَرِ، وَسُوءِ الْمُنْقَلَبِ فِي الْمَالِ وَالْأَهْلِ",
    transliteration:
      "Allahumma inni a'udhu bika min wa'tha'is-safar, wa ka'abatil-manzar, wa su'il-munqalabi fil-mali wal-ahl",
    translation:
      "O Allah, I seek refuge in You from the hardships of travel, from a distressing sight, and from a bad return regarding wealth and family.",
    reference: "Sahih Muslim 1343",
    referenceAr: "صَحِيحُ مُسْلِم ١٣٤٣",
    benefits: "The Prophet's ﷺ dua at the start of a journey, seeking protection for self, wealth, and family.",
    benefitsAr: "دُعَاءُ النَّبِيِّ ﷺ عِنْدَ بَدْءِ السَّفَرِ يَلْتَمِسُ الْحِمَايَةَ لِلنَّفْسِ وَالْمَالِ وَالْأَهْلِ.",
    count: 1,
  },

  // ---------- FOOD ----------
  {
    id: "f1",
    category: "food",
    arabic: "بِسْمِ اللَّهِ",
    transliteration: "Bismillah",
    translation: "In the name of Allah (said before eating).",
    reference: "Sunan Abi Dawud 3767",
    referenceAr: "سُنَنُ أَبِي دَاوُد ٣٧٦٧",
    benefits: "If one forgets to say it at the start, say 'Bismillahi awwalahu wa akhirahu'.",
    benefitsAr: "إِذَا نَسِيَهُ فِي أَوَّلِ الْأَكْلِ فَلْيَقُلْ: «بِسْمِ اللَّهِ أَوَّلَهُ وَآخِرَهُ».",
    count: 1,
  },
  {
    id: "f2",
    category: "food",
    arabic: "الْحَمْدُ لِلَّهِ الَّذِي أَطْعَمَنِي هَذَا وَرَزَقَنِيهِ مِنْ غَيْرِ حَوْلٍ مِنِّي وَلَا قُوَّةٍ",
    transliteration:
      "Al-hamdu lillahil-ladhi at'amani hadha wa razaqanihi min ghayri hawlin minni wa la quwwah",
    translation:
      "Praise is to Allah Who has fed me this and provided it for me without any strength or power on my part.",
    reference: "Jami' at-Tirmidhi 3458",
    referenceAr: "جَامِعُ التِّرْمِذِيّ ٣٤٥٨",
    benefits: "The Prophet ﷺ said one's past sins are forgiven when said after eating.",
    benefitsAr: "قَالَ النَّبِيُّ ﷺ إِنَّ ذُنُوبَهُ الْمَاضِيَةَ تُغْفَرُ إِذَا قَالَهُ بَعْدَ الْأَكْلِ.",
    count: 1,
  },
  {
    id: "f3",
    category: "food",
    arabic: "اللَّهُمَّ بَارِكْ لَنَا فِيمَا رَزَقْتَنَا وَقِنَا عَذَابَ النَّارِ",
    transliteration:
      "Allahumma barik lana fima razaqtana wa qina 'adhaban-nar",
    translation:
      "O Allah, bless for us what You have provided us and protect us from the punishment of the Fire.",
    reference: "Sahih Ibn Hibban 5217",
    referenceAr: "صَحِيحُ ابْنِ حِبَّان ٥٢١٧",
    benefits: "A comprehensive dua seeking blessing in food and protection from Hellfire.",
    benefitsAr: "دُعَاءٌ شَامِلٌ يَطْلُبُ الْبَرَكَةَ فِي الطَّعَامِ وَالْحِمَايَةَ مِنَ النَّارِ.",
    count: 1,
  },
  {
    id: "f4",
    category: "food",
    arabic: "الْحَمْدُ لِلَّهِ حَمْدًا كَثِيرًا طَيِّبًا مُبَارَكًا فِيهِ، غَيْرَ مَكْفِيٍّ وَلَا مُوَدَّعٍ، وَلَا مُسْتَغْنًى عَنْهُ رَبَّنَا",
    transliteration:
      "Al-hamdu lillahi hamdan kathiran tayyiban mubarakan fih, ghayra makfiyyin wa la muwadda'in, wa la mustaghnan 'anhu rabbana",
    translation:
      "Praise is to Allah, abundant, good and blessed praise, never-ending, never to be parted from, and of which our Lord is never in need.",
    reference: "Sahih al-Bukhari 5458",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٥٤٥٨",
    benefits: "Said by the Prophet ﷺ after being fed, an abundant praise for Allah's provision.",
    benefitsAr: "قَالَهُ النَّبِيُّ ﷺ بَعْدَ إِطْعَامِهِ، حَمْدٌ كَثِيرٌ عَلَى رِزْقِ اللَّهِ.",
    count: 1,
  },

  // ---------- PROTECTION ----------
  {
    id: "pr1",
    category: "protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ",
    transliteration:
      "A'udhu bikalimatillahit-tammati min sharri ma khalaq",
    translation:
      "I seek refuge in the perfect words of Allah from the evil of what He has created.",
    reference: "Sahih Muslim 2708",
    referenceAr: "صَحِيحُ مُسْلِم ٢٧٠٨",
    benefits: "Said three times morning and evening, one is protected from all harm that night or day.",
    benefitsAr: "مَنْ قَالَهُ ثَلَاثًا صَبَاحًا وَمَسَاءً عُصِمَ مِنْ كُلِّ شَرٍّ تِلْكَ اللَّيْلَةَ أَوْ ذَلِكَ النَّهَارَ.",
    count: 3,
  },
  {
    id: "pr2",
    category: "protection",
    arabic: "أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ كُلِّ شَيْطَانٍ وَهَامَّةٍ، وَمِنْ كُلِّ عَيْنٍ لَامَّةٍ",
    transliteration:
      "A'udhu bikalimatillahit-tammati min kulli shaytanin wa hammah, wa min kulli 'aynin lammah",
    translation:
      "I seek refuge in the perfect words of Allah from every devil and poisonous creature, and from every evil eye.",
    reference: "Sahih al-Bukhari 3371",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٣٣٧١",
    benefits: "The Prophet ﷺ used this to protect al-Hasan and al-Husayn from harm and the evil eye.",
    benefitsAr: "كَانَ النَّبِيُّ ﷺ يَسْتَعْمِلُهُ لِحِمَايَةِ الْحَسَنِ وَالْحُسَيْنِ مِنَ الشَّرِّ وَالْعَيْنِ.",
    count: 1,
  },
  {
    id: "pr3",
    category: "protection",
    arabic: "اللَّهُمَّ إِنِّي أَعُوذُ بِكَ مِنْ زَوَالِ نِعْمَتِكَ، وَتَحَوُّلِ عَافِيَتِكَ، وَفُجَاءَةِ نِقْمَتِكَ، وَجَمِيعِ سَخَطِكَ",
    transliteration:
      "Allahumma inni a'udhu bika min zawali ni'matik, wa tahawwuli 'afiyatik, wa fuja'ati niqmatik, wa jami'i sakhatik",
    translation:
      "O Allah, I seek refuge in You from the removal of Your blessing, the changing of Your protection, the suddenness of Your punishment, and all that angers You.",
    reference: "Sahih Muslim 2739",
    referenceAr: "صَحِيحُ مُسْلِم ٢٧٣٩",
    benefits: "A powerful supplication seeking protection from the loss of blessings and the onset of punishment.",
    benefitsAr: "دُعَاءٌ عَظِيمٌ يَلْتَمِسُ الْحِمَايَةَ مِنْ زَوَالِ النِّعَمِ وَحُلُولِ النِّقْمَةِ.",
    count: 1,
  },
  {
    id: "pr4",
    category: "protection",
    arabic: "بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ",
    transliteration:
      "Bismillahil-ladhi la yadurru ma'asmihi shay'un fil-ardi wa la fis-sama'i wa huwas-sami'ul-'alim",
    translation:
      "In the name of Allah with whose name nothing on earth or in heaven can cause harm...",
    reference: "Sunan Abi Dawud 5088",
    referenceAr: "سُنَنُ أَبِي دَاوُد ٥٠٨٨",
    benefits: "Said three times, protects from all harm until evening/morning.",
    benefitsAr: "مَنْ قَالَهُ ثَلَاثًا عُصِمَ مِنْ كُلِّ شَرٍّ حَتَّى الْمَسَاءِ أَوِ الصَّبَاحِ.",
    count: 3,
  },
  {
    id: "pr5",
    category: "protection",
    arabic: "اللَّهُمَّ عَالِمَ الْغَيْبِ وَالشَّهَادَةِ فَاطِرَ السَّمَاوَاتِ وَالْأَرْضِ، رَبَّ كُلِّ شَيْءٍ وَمَلِيكَهُ، أَشْهَدُ أَنْ لَا إِلَهَ إِلَّا أَنْتَ، أَعُوذُ بِكَ مِنْ شَرِّ نَفْسِي، وَمِنْ شَرِّ الشَّيْطَانِ وَشِرْكِهِ",
    transliteration:
      "Allahumma 'alimal-ghaybi wash-shahadati fatiras-samawati wal-ard, rabba kulli shay'in wa malikahu, ashhadu an la ilaha illa ant, a'udhu bika min sharri nafsi, wa min sharrish-shaytani wa shirkih",
    translation:
      "O Allah, Knower of the unseen and witnessed, Originator of the heavens and earth, Lord of all things and their Sovereign... I seek refuge in You from the evil of my soul and from the devil and his polytheism.",
    reference: "Jami' at-Tirmidhi 3514",
    referenceAr: "جَامِعُ التِّرْمِذِيّ ٣٥١٤",
    benefits: "Said morning and evening, protects from the whispers of the devil and one's own self.",
    benefitsAr: "مَنْ قَالَهُ صَبَاحًا وَمَسَاءً عُصِمَ مِنْ وَسْوَسَةِ الشَّيْطَانِ وَنَفْسِهِ.",
    count: 1,
  },

  // ---------- FORGIVENESS ----------
  {
    id: "fg1",
    category: "forgiveness",
    arabic: "أَسْتَغْفِرُ اللَّهَ الْعَظِيمَ الَّذِي لَا إِلَهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومَ وَأَتُوبُ إِلَيْهِ",
    transliteration:
      "Astaghfirullahal-'azimal-ladhi la ilaha illa huwal-hayyul-qayyumu wa atubu ilayh",
    translation:
      "I seek forgiveness from Allah, the Mighty, there is no god but Him, the Ever-Living, the Sustainer, and I turn to Him in repentance.",
    reference: "Sunan Abi Dawud 1517",
    referenceAr: "سُنَنُ أَبِي دَاوُد ١٥١٧",
    benefits: "The Prophet ﷺ said this is the master of seeking forgiveness (Sayyid al-Istighfar).",
    benefitsAr: "قَالَ النَّبِيُّ ﷺ إِنَّ هَذَا مِنْ سَيِّدِ الِاسْتِغْفَارِ.",
    count: 3,
  },
  {
    id: "fg2",
    category: "forgiveness",
    arabic: "رَبِّ اغْفِرْ لِي وَتُبْ عَلَيَّ إِنَّكَ أَنْتَ التَّوَّابُ الرَّحِيمُ",
    transliteration:
      "Rabbi-ghfir li wa tub 'alayya innaka antat-tawwabur-rahim",
    translation:
      "My Lord, forgive me and accept my repentance; indeed You are the Accepting of repentance, the Most Merciful.",
    reference: "Jami' at-Tirmidhi — Sunan Abi Dawud 1516",
    referenceAr: "جَامِعُ التِّرْمِذِيّ — سُنَنُ أَبِي دَاوُد ١٥١٦",
    benefits: "A beautiful concise du'a of forgiveness the Prophet ﷺ would frequently say in his prayer.",
    benefitsAr: "دُعَاءٌ جَمِيلٌ مُخْتَصَرٌ لِلِاسْتِغْفَارِ كَانَ النَّبِيُّ ﷺ يُكْثِرُ مِنْهُ فِي صَلَاتِهِ.",
    count: 100,
  },
  {
    id: "fg3",
    category: "forgiveness",
    arabic: "اللَّهُمَّ اغْفِرْ لِي ذَنْبِي كُلَّهُ، دِقَّهُ وَجِلَّهُ، وَأَوَّلَهُ وَآخِرَهُ، وَعَلَانِيَتَهُ وَسِرَّهُ",
    transliteration:
      "Allahumma-ghfir li dhanbi kullahu, diqqahu wa jillahu, wa awwalahu wa akhirahu, wa 'alaniyatahu wa sirrahu",
    translation:
      "O Allah, forgive me all my sins, the small and the great, the first and the last, the open and the hidden.",
    reference: "Sahih Muslim 483",
    referenceAr: "صَحِيحُ مُسْلِم ٤٨٣",
    benefits: "The most comprehensive du'a of forgiveness taught by the Prophet ﷺ.",
    benefitsAr: "أَشْمَلُ دُعَاءٍ لِلِاسْتِغْفَارِ عَلَّمَهُ النَّبِيُّ ﷺ.",
    count: 1,
  },
  {
    id: "fg4",
    category: "forgiveness",
    arabic: "أَسْتَغْفِرُ اللَّهَ وَأَتُوبُ إِلَيْهِ",
    transliteration: "Astaghfirullah wa atubu ilayh",
    translation: "I seek Allah's forgiveness and turn to Him in repentance.",
    reference: "Sahih al-Bukhari 6307",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٣٠٧",
    benefits: "The Prophet ﷺ would say this one hundred times a day.",
    benefitsAr: "كَانَ النَّبِيُّ ﷺ يَقُولُهُ مِائَةَ مَرَّةٍ فِي الْيَوْمِ.",
    count: 100,
  },

  // ---------- GENERAL ----------
  {
    id: "g1",
    category: "general",
    arabic: "سُبْحَانَ اللَّهِ وَبِحَمْدِهِ، سُبْحَانَ اللَّهِ الْعَظِيمِ",
    transliteration: "Subhanallahi wa bihamdih, subhanallahil-'azim",
    translation: "How perfect Allah is and I praise Him; how perfect Allah is, the Mighty.",
    reference: "Sahih al-Bukhari 6406",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٤٠٦",
    benefits: "Two phrases light on the tongue, heavy on the scale, beloved to the Most Merciful.",
    benefitsAr: "كَلِمَتَانِ خَفِيفَتَانِ عَلَى اللِّسَانِ، ثَقِيلَتَانِ فِي الْمِيزَانِ، حَبِيبَتَانِ إِلَى الرَّحْمَنِ.",
    count: 100,
  },
  {
    id: "g2",
    category: "general",
    arabic: "لَا إِلَهَ إِلَّا اللَّهُ وَحْدَهُ لَا شَرِيكَ لَهُ، لَهُ الْمُلْكُ وَلَهُ الْحَمْدُ وَهُوَ عَلَى كُلِّ شَيْءٍ قَدِيرٌ",
    transliteration:
      "La ilaha illallahu wahdahu la sharika lah, lahul-mulku wa lahul-hamdu wa huwa 'ala kulli shay'in qadir",
    translation:
      "None has the right to be worshipped except Allah alone, with no partner. His is the dominion and praise, and He is able to do all things.",
    reference: "Sahih al-Bukhari 3293",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٣٢٩٣",
    benefits: "Said one hundred times, it equals freeing ten slaves, and protects from Satan all day.",
    benefitsAr: "مَنْ قَالَهَا مِائَةَ مَرَّةٍ كَانَتْ عَدْلَ عِتْقِ عَشْرِ رِقَابٍ، وَتَحْمِيهِ مِنَ الشَّيْطَانِ طَوَالَ النَّهَارِ.",
    count: 100,
  },
  {
    id: "g3",
    category: "general",
    arabic: "لَا حَوْلَ وَلَا قُوَّةَ إِلَّا بِاللَّهِ",
    transliteration: "La hawla wa la quwwata illa billah",
    translation: "There is no power and no strength except by Allah.",
    reference: "Sahih al-Bukhari 6610",
    referenceAr: "صَحِيحُ الْبُخَارِيّ ٦٦١٠",
    benefits: "A treasure from the treasures of Paradise; said in difficulty, Allah grants ease.",
    benefitsAr: "كَنْزٌ مِنْ كُنُوزِ الْجَنَّةِ؛ مَنْ قَالَهَا عِنْدَ الشِّدَّةِ جَعَلَ اللَّهُ لَهُ فَرَجًا.",
    count: 1,
  },
];

export default adhkar;
