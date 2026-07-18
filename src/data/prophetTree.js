// AB1 - Prophet Family Tree Data
// Interactive genealogical tree of the prophets mentioned in the Qur'an.
// Sources: the Qur'an, authentic (Sahih) Hadith, and reliable historical
// works (notably Ibn Kathir's Al-Bidayah wan-Nihayah and Qisas al-Anbiya').
//
// IMPORTANT — how to read `generation`:
//   `generation` is the DEPTH of the node from Adam in this interactive tree,
//   NOT a chronological "era" index. Because authentic sources do not
//   preserve every generation between, for example, Sam and Ibrahim, the
//   tree intentionally COMPRESSES many intermediate generations into a
//   single parent→child edge. Wherever generations are skipped, the
//   `note` field on the node and the matching entry in `relationships`
//   document the gap and name the known intermediates.
//
// Arabic names include diacritics (tashkeel).
// Apostrophes in transliteration (e.g. "Isma'il", "Shu'ayb") represent the
// Arabic letter hamza/`ayn (ع / ء).
//
// Arabic translations: `arabicNote` (per node), `relationshipsAr` (parallel
// to `relationships`), and the `arabic*` fields on each `prophetDetails`
// entry use natural scholarly Arabic with standard prophet names
// (آدم، نوح، إبراهيم، إسماعيل، إسحاق، يعقوب، يوسف، موسى، عيسى، محمد ﷺ،
// إلخ). The salutation "عَلَيْهِ السَّلَام" is used for prophets other than
// Muhammad ﷺ, in keeping with established Arabic scholarly convention.
//
// NEW (Task M-tree-timeline-ar): each node also carries a `nameAr` field
// (mirror of `arabicName`) and each `prophetDetails` entry also carries
// `spouseAr`, `childrenAr`, `storyAr`, `lessonsAr` (mirrors of the
// existing `arabic*` fields), so the tree can be consumed under either
// naming convention.

export const prophetTree = {
  "nodes": [
    {
      "id": "adam",
      "name": "Adam",
      "arabicName": "آدَم",
      "parent": null,
      "spouse": "hawwa",
      "children": [
        "shith",
        "qabil",
        "habil"
      ],
      "generation": 0,
      "isProphet": true,
      "nameAr": "آدَم"
    },
    {
      "id": "hawwa",
      "name": "Hawwa (Eve)",
      "arabicName": "حَوَّاء",
      "parent": null,
      "spouse": "adam",
      "children": [
        "shith",
        "qabil",
        "habil"
      ],
      "generation": 0,
      "isProphet": false,
      "nameAr": "حَوَّاء"
    },
    {
      "id": "shith",
      "name": "Shith (Seth)",
      "arabicName": "شِيث",
      "parent": "adam",
      "spouse": null,
      "children": [
        "idris"
      ],
      "generation": 1,
      "isProphet": false,
      "note": "Shith was given prophethood by some scholars. He is the ancestor through whom the prophetic line continues after Habil was murdered and Qabil was cursed.",
      "arabicNote": "شِيثُ نَالَ النُّبُوَّةَ عِنْدَ بَعْضِ الْعُلَمَاء. وَهُوَ الْجَدُّ الَّذِي يَسْتَمِرُّ بِهِ نَسْلُ النُّبُوَّةِ بَعْدَ أَنْ قُتِلَ هَابِيلُ وَلُعِنَ قَابِيل.",
      "nameAr": "شِيث"
    },
    {
      "id": "qabil",
      "name": "Qabil (Cain)",
      "arabicName": "قَابِيل",
      "parent": "adam",
      "spouse": null,
      "children": [],
      "generation": 1,
      "isProphet": false,
      "note": "The first murderer; his line does not carry prophethood.",
      "arabicNote": "أَوَّلُ قَاتِلٍ فِي الْبَشَر؛ وَلَا يَحْمِلُ نَسْلُهُ النُّبُوَّة.",
      "nameAr": "قَابِيل"
    },
    {
      "id": "habil",
      "name": "Habil (Abel)",
      "arabicName": "هَابِيل",
      "parent": "adam",
      "spouse": null,
      "children": [],
      "generation": 1,
      "isProphet": false,
      "note": "The first human to be murdered; his sacrifice was accepted by Allah (Qur'an 5:27-31).",
      "arabicNote": "أَوَّلُ مَقْتُولٍ مِنْ بَنِي آدَم؛ وَقَدْ تُقُبِّلَ قُرْبَانُهُ مِنَ اللَّهِ (الْقُرْآن 5:27-31).",
      "nameAr": "هَابِيل"
    },
    {
      "id": "idris",
      "name": "Idris (Enoch)",
      "arabicName": "إِدْرِيس",
      "parent": "shith",
      "spouse": null,
      "children": [
        "nuh"
      ],
      "generation": 2,
      "isProphet": true,
      "note": "Idris descends from Shith through several generations; some traditions name his father as Yard (Jared) and place him as the seventh generation from Adam.",
      "arabicNote": "يَنْتَسِبُ إِدْرِيسُ إِلَى شِيثٍ عَبْرَ أَجْيَالٍ مُتَعَدِّدَة؛ وَتُسَمِّي بَعْضُ الرِّوَايَاتِ أَبَاهُ يَرَد (يَارَد)، وَتَجْعَلُهُ الْجِيلَ السَّابِعَ مِنْ آدَم.",
      "nameAr": "إِدْرِيس"
    },
    {
      "id": "nuh",
      "name": "Nuh (Noah)",
      "arabicName": "نُوح",
      "parent": "idris",
      "spouse": null,
      "children": [
        "sam",
        "ham",
        "yafith"
      ],
      "generation": 3,
      "isProphet": true,
      "note": "Nuh descends from Idris through several generations; some traditions name his father as Lamak (Lamech). He is described in the Qur'an (19:58) as one of the offspring of Adam.",
      "arabicNote": "يَنْتَسِبُ نُوحٌ إِلَى إِدْرِيسَ عَبْرَ أَجْيَالٍ مُتَعَدِّدَة؛ وَتُسَمِّي بَعْضُ الرِّوَايَاتِ أَبَاهُ لَامَك. وَقَدْ وَصَفَهُ الْقُرْآنُ (19:58) بِأَنَّهُ مِنْ ذُرِّيَّةِ آدَم.",
      "nameAr": "نُوح"
    },
    {
      "id": "sam",
      "name": "Sam (Shem)",
      "arabicName": "سَام",
      "parent": "nuh",
      "spouse": null,
      "children": [
        "hud",
        "salih",
        "ibrahim"
      ],
      "generation": 4,
      "isProphet": false,
      "note": "Ancestor of the Semitic peoples; all prophets after Nuh descend from him.",
      "arabicNote": "جَدُّ الشُّعُوبِ السَّامِيَّة؛ وَجَمِيعُ الْأَنْبِيَاءِ بَعْدَ نُوحٍ يَنْتَسِبُونَ إِلَيْهِ.",
      "nameAr": "سَام"
    },
    {
      "id": "ham",
      "name": "Ham",
      "arabicName": "حَام",
      "parent": "nuh",
      "spouse": null,
      "children": [],
      "generation": 4,
      "isProphet": false,
      "nameAr": "حَام"
    },
    {
      "id": "yafith",
      "name": "Yafith (Japheth)",
      "arabicName": "يَافِث",
      "parent": "nuh",
      "spouse": null,
      "children": [],
      "generation": 4,
      "isProphet": false,
      "nameAr": "يَافِث"
    },
    {
      "id": "hud",
      "name": "Hud",
      "arabicName": "هُود",
      "parent": "sam",
      "spouse": null,
      "children": [],
      "generation": 5,
      "isProphet": true,
      "note": "Sent to the people of 'Aad, who descended from Sam through 'Aad son of Iram son of Sam (several generations).",
      "arabicNote": "أُرْسِلَ إِلَى قَوْمِ عَاد، وَهُمْ مِنْ ذُرِّيَّةِ سَامٍ عَبْرَ عَادِ بْنِ إِرَمَ بْنِ سَام (عَبْرَ أَجْيَالٍ مُتَعَدِّدَة).",
      "nameAr": "هُود"
    },
    {
      "id": "salih",
      "name": "Salih",
      "arabicName": "صَالِح",
      "parent": "sam",
      "spouse": null,
      "children": [],
      "generation": 5,
      "isProphet": true,
      "note": "Sent to the people of Thamud, who succeeded 'Aad and likewise descended from Sam through several generations.",
      "arabicNote": "أُرْسِلَ إِلَى قَوْمِ ثَمُود، وَهُمْ جَاءُوا بَعْدَ عَادٍ وَكَذَلِكَ يَنْتَسِبُونَ إِلَى سَامٍ عَبْرَ أَجْيَالٍ مُتَعَدِّدَة.",
      "nameAr": "صَالِح"
    },
    {
      "id": "ibrahim",
      "name": "Ibrahim (Abraham)",
      "arabicName": "إِبْرَاهِيم",
      "parent": "sam",
      "spouse": "Sarah & Hajar",
      "children": [
        "lut",
        "ismail",
        "ishaq",
        "shuayb"
      ],
      "generation": 6,
      "isProphet": true,
      "note": "Ibrahim descends from Sam through approximately ten generations: Sam → Arfakhshadh → Shalakh → 'Abir → Falij → Ra'u → Saruj → Nahur → Tarih (Azar). His immediate father was Azar (Tarih), mentioned in the Qur'an (6:74).",
      "arabicNote": "يَنْتَسِبُ إِبْرَاهِيمُ إِلَى سَامٍ عَبْرَ نَحْوِ عَشَرَةِ أَجْيَالٍ: سَام ← أَرْفَخْشَذ ← شَالَخ ← عَابِر ← فَالِج ← رَعْو ← سَارُوج ← نَاحُور ← تَارِخ (آزَر). وَكَانَ أَبُوهُ الْمُقَرَّبُ آزَرَ (تَارِخ)، الْمَذْكُورَ فِي الْقُرْآنِ (6:74).",
      "nameAr": "إِبْرَاهِيم"
    },
    {
      "id": "lut",
      "name": "Lut (Lot)",
      "arabicName": "لُوط",
      "parent": "ibrahim",
      "spouse": null,
      "children": [],
      "generation": 7,
      "isProphet": true,
      "note": "Lut was Ibrahim's nephew (son of his brother Haran), not his biological son. He emigrated with Ibrahim to the Levant (Qur'an 29:26). Shown here under Ibrahim for tree simplicity.",
      "arabicNote": "كَانَ لُوطُ ابْنَ أَخِي إِبْرَاهِيم (ابْنِ أَخِيهِ هَارَان) لَا ابْنَهُ. وَقَدْ هَاجَرَ مَعَ إِبْرَاهِيمَ إِلَى الشَّامِ (الْقُرْآن 29:26). وَأُدْرِجَ تَحْتَ إِبْرَاهِيمَ تَبْسِيطًا لِلشَّجَرَة.",
      "nameAr": "لُوط"
    },
    {
      "id": "ismail",
      "name": "Isma'il (Ishmael)",
      "arabicName": "إِسْمَاعِيل",
      "parent": "ibrahim",
      "spouse": "(a wife from the Jurhum tribe)",
      "children": [
        "abdullah"
      ],
      "generation": 7,
      "isProphet": true,
      "note": "Firstborn son of Ibrahim by Hajar. From his line came the Arabs of the north (Adnani Arabs), culminating in Muhammad ﷺ.",
      "arabicNote": "الِابْنُ الْبِكْرُ لِإِبْرَاهِيم مِنْ هَاجَر. وَمِنْ نَسْلِهِ صَارَ عَرَبُ الشَّمَالِ (الْعَرَبُ الْمُسْتَعْرِبَةُ الْعَدْنَانِيُّون)، يَنْتَهُونَ إِلَى مُحَمَّدٍ ﷺ.",
      "nameAr": "إِسْمَاعِيل"
    },
    {
      "id": "ishaq",
      "name": "Ishaq (Isaac)",
      "arabicName": "إِسْحَاق",
      "parent": "ibrahim",
      "spouse": "Rifqah (Rebekah)",
      "children": [
        "yaqub",
        "ayyub"
      ],
      "generation": 7,
      "isProphet": true,
      "note": "Son of Ibrahim by Sarah, given as a glad tiding by the angels (Qur'an 11:71, 15:53). From his line came the Children of Israel (Banu Isra'il).",
      "arabicNote": "ابْنُ إِبْرَاهِيم مِنْ سَارَة، بُشِّرَ بِهِ عَلَى لِسَانِ الْمَلَائِكَةِ (الْقُرْآن 11:71، 15:53). وَمِنْ نَسْلِهِ صَارَ بَنُو إِسْرَائِيل.",
      "nameAr": "إِسْحَاق"
    },
    {
      "id": "yaqub",
      "name": "Yaqub (Jacob)",
      "arabicName": "يَعْقُوب",
      "parent": "ishaq",
      "spouse": "Rahil (Rachel) & Layya (Leah)",
      "children": [
        "yusuf",
        "imran_musa",
        "ishai",
        "matta"
      ],
      "generation": 8,
      "isProphet": true,
      "note": "Also known as Isra'il. Father of the twelve tribes. Yusuf was his direct prophet-son; imran_musa, ishai, and matta are distant descendants shown here as tree-children for connectivity (see relationships for the skipped generations).",
      "arabicNote": "يُعْرَفُ أَيْضًا بِإِسْرَائِيل. وَهُوَ أَبُو الْأَسْبَاطِ الِاثْنَيْ عَشَر. وَكَانَ يُوسُفُ ابْنَهُ النَّبِيَّ مُبَاشَرَة؛ أَمَّا عِمْرَانُ (أَبُو مُوسَى) وَيَشَّايُ وَمَتَّى فَهُمْ مِنْ ذُرِّيَّتِهِ الْبَعِيدَة، أُدْرِجُوا هُنَا كَأَبْنَاءٍ فِي الشَّجَرَةِ لِرَبْطِ النَّسَب (رَاجِعْ relationships لِلْأَجْيَالِ الْمَتْرُوكَة).",
      "nameAr": "يَعْقُوب"
    },
    {
      "id": "shuayb",
      "name": "Shu'ayb",
      "arabicName": "شُعَيْب",
      "parent": "ibrahim",
      "spouse": null,
      "children": [],
      "generation": 8,
      "isProphet": true,
      "note": "Traditionally a descendant of Ibrahim through his son Madyan (Midyan), born to Qantura/Keturah. Sent to the people of Madyan; identified by many scholars as the righteous father-in-law of Musa.",
      "arabicNote": "يُنْسَبُ فِي الْأَثَرِ إِلَى إِبْرَاهِيم عَبْرَ ابْنِهِ مَدْيَن، الْمَوْلُودِ مِنْ قَنْطُورَ. أُرْسِلَ إِلَى أَصْحَابِ مَدْيَن؛ وَهُوَ عِنْدَ كَثِيرٍ مِنَ الْعُلَمَاءِ هُوَ الصَّالِحُ الَّذِي صَاهَرَهُ مُوسَى.",
      "nameAr": "شُعَيْب"
    },
    {
      "id": "yusuf",
      "name": "Yusuf (Joseph)",
      "arabicName": "يُوسُف",
      "parent": "yaqub",
      "spouse": "Asinat (per tradition)",
      "children": [],
      "generation": 9,
      "isProphet": true,
      "nameAr": "يُوسُف"
    },
    {
      "id": "imran_musa",
      "name": "Imran (father of Musa)",
      "arabicName": "عِمْرَان",
      "parent": "yaqub",
      "spouse": "Yukabed (per tradition)",
      "children": [
        "musa",
        "harun"
      ],
      "generation": 9,
      "isProphet": false,
      "note": "Father of Musa and Harun. Descendant of Yaqub through Levi (Yaqub's son) and Kohath — several generations separate him from Yaqub.",
      "arabicNote": "أَبُو مُوسَى وَهَارُون. يَنْتَسِبُ إِلَى يَعْقُوب عَبْرَ لَاوِي (ابْنِ يَعْقُوب) ثُمَّ قَاهَث — وَبَيْنَهُ وَبَيْنَ يَعْقُوب أَجْيَالٌ مُتَعَدِّدَة.",
      "nameAr": "عِمْرَان"
    },
    {
      "id": "ishai",
      "name": "Ishai (Jesse)",
      "arabicName": "يَشَّاي",
      "parent": "yaqub",
      "spouse": null,
      "children": [
        "dawud"
      ],
      "generation": 9,
      "isProphet": false,
      "note": "Father of Dawud. Descendant of Yaqub through Yahuda (Judah) and several generations; named in earlier scriptures.",
      "arabicNote": "أَبُو دَاوُود. يَنْتَسِبُ إِلَى يَعْقُوب عَبْرَ يَهُوذَا وَأَجْيَالٍ مُتَعَدِّدَة؛ وَهُوَ مَذْكُورٌ فِي الْكُتُبِ السَّابِقَة.",
      "nameAr": "يَشَّاي"
    },
    {
      "id": "matta",
      "name": "Matta",
      "arabicName": "مَتَّى",
      "parent": "yaqub",
      "spouse": null,
      "children": [
        "yunus"
      ],
      "generation": 9,
      "isProphet": false,
      "note": "Father of Yunus, named in some traditions. From the tribe of Binyamin (Yaqub's son), several generations removed.",
      "arabicNote": "أَبُو يُونُس، مَذْكُورٌ فِي بَعْضِ الرِّوَايَات. وَهُوَ مِنْ سِبْطِ بَنْيَامِين (ابْنِ يَعْقُوب) عَبْرَ أَجْيَالٍ مُتَعَدِّدَة.",
      "nameAr": "مَتَّى"
    },
    {
      "id": "musa",
      "name": "Musa (Moses)",
      "arabicName": "مُوسَى",
      "parent": "imran_musa",
      "spouse": "Saffura (daughter of Shu'ayb, per tradition)",
      "children": [],
      "generation": 10,
      "isProphet": true,
      "nameAr": "مُوسَى"
    },
    {
      "id": "harun",
      "name": "Harun (Aaron)",
      "arabicName": "هَارُون",
      "parent": "imran_musa",
      "spouse": null,
      "children": [],
      "generation": 10,
      "isProphet": true,
      "nameAr": "هَارُون"
    },
    {
      "id": "dawud",
      "name": "Dawud (David)",
      "arabicName": "دَاوُود",
      "parent": "ishai",
      "spouse": "(multiple wives)",
      "children": [
        "sulayman"
      ],
      "generation": 11,
      "isProphet": true,
      "nameAr": "دَاوُود"
    },
    {
      "id": "sulayman",
      "name": "Sulayman (Solomon)",
      "arabicName": "سُلَيْمَان",
      "parent": "dawud",
      "spouse": "(multiple wives)",
      "children": [
        "zakariyya",
        "imran_maryam"
      ],
      "generation": 12,
      "isProphet": true,
      "note": "Sulayman's direct son (per tradition) was Rehabeam; zakariyya and imran_maryam are distant descendants of Dawud/Sulayman shown here as tree-children for connectivity.",
      "arabicNote": "كَانَ ابْنُ سُلَيْمَان الْمُبَاشِر (عَلَى مَا فِي بَعْضِ الْأَثَر) رَحْبَعَام؛ أَمَّا زَكَرِيَّا وَعِمْرَان (أَبُو مَرْيَم) فَهُمَا مِنْ ذُرِّيَّةِ دَاوُود/سُلَيْمَان الْبَعِيدَة، أُدْرِجَا هُنَا كَأَبْنَاءٍ فِي الشَّجَرَةِ لِرَبْطِ النَّسَب.",
      "nameAr": "سُلَيْمَان"
    },
    {
      "id": "ayyub",
      "name": "Ayyub (Job)",
      "arabicName": "أَيُّوب",
      "parent": "ishaq",
      "spouse": "Rahmah (per tradition)",
      "children": [],
      "generation": 12,
      "isProphet": true,
      "note": "Described as a descendant of Ibrahim through Ishaq (some traditions say through Esau/Al-'Is, Ishaq's other son). Shown under Ishaq; the exact intermediate generations are not authentically established.",
      "arabicNote": "يُوصَفُ بِأَنَّهُ مِنْ ذُرِّيَّةِ إِبْرَاهِيم عَبْرَ إِسْحَاق (وَقِيلَ عَبْرَ الْعِيص/الْعِيس، ابْنِ إِسْحَاق الْآخَر، فِي بَعْضِ الرِّوَايَات). وَأُدْرِجَ تَحْتَ إِسْحَاق؛ وَالْأَجْيَالُ الْوُسْطَى لَمْ تَثْبُتْ بِطَرِيقٍ صَحِيح.",
      "nameAr": "أَيُّوب"
    },
    {
      "id": "yunus",
      "name": "Yunus (Jonah)",
      "arabicName": "يُونُس",
      "parent": "matta",
      "spouse": null,
      "children": [],
      "generation": 12,
      "isProphet": true,
      "note": "Also called Dhun-Nun (the one of the fish) and Sahib al-Hut (companion of the whale) in the Qur'an (21:87, 68:48).",
      "arabicNote": "يُسَمَّى أَيْضًا ذَا النُّون (صَاحِبَ الْحُوت) وَصَاحِبَ الْحُوت فِي الْقُرْآن (21:87، 68:48).",
      "nameAr": "يُونُس"
    },
    {
      "id": "zakariyya",
      "name": "Zakariyya (Zechariah)",
      "arabicName": "زَكَرِيَّا",
      "parent": "sulayman",
      "spouse": "Isya / Elizabeth (Maryam's sister, per tradition)",
      "children": [
        "yahya"
      ],
      "generation": 13,
      "isProphet": true,
      "note": "From the priestly line of the Children of Israel, traced back to Dawud/Sulayman. Allah made him the caretaker of Maryam (Qur'an 3:37).",
      "arabicNote": "مِنْ سِبْطِ الْكَهَنُوتِ مِنْ بَنِي إِسْرَائِيل، يُنْسَبُ إِلَى دَاوُود/سُلَيْمَان. وَقَدْ جَعَلَهُ اللَّهُ كَافِلًا لِمَرْيَم (الْقُرْآن 3:37).",
      "nameAr": "زَكَرِيَّا"
    },
    {
      "id": "imran_maryem",
      "name": "Imran (father of Maryam)",
      "arabicName": "عِمْرَان",
      "parent": "sulayman",
      "spouse": "Hannah (per tradition)",
      "children": [
        "maryam"
      ],
      "generation": 13,
      "isProphet": false,
      "note": "Maryam's father, from the household of Imran (Qur'an 3:33-36), descendants of Dawud. A different Imran from Musa's father.",
      "arabicNote": "أَبُو مَرْيَم، مِنْ آلِ عِمْرَان (الْقُرْآن 3:33-36)، مِنْ ذُرِّيَّةِ دَاوُود. وَهُوَ عِمْرَانٌ آخَرُ غَيْرُ عِمْرَانَ أَبِي مُوسَى.",
      "nameAr": "عِمْرَان"
    },
    {
      "id": "yahya",
      "name": "Yahya (John)",
      "arabicName": "يَحْيَى",
      "parent": "zakariyya",
      "spouse": null,
      "children": [],
      "generation": 14,
      "isProphet": true,
      "nameAr": "يَحْيَى"
    },
    {
      "id": "maryam",
      "name": "Maryam (Mary)",
      "arabicName": "مَرْيَم",
      "parent": "imran_maryem",
      "spouse": null,
      "children": [
        "isa"
      ],
      "generation": 14,
      "isProphet": false,
      "note": "Honoured by Allah above all women (Qur'an 3:42). The majority of scholars do not classify her as a prophet, but a chosen righteous servant who received angelic communication.",
      "arabicNote": "كَرَّمَهَا اللَّهُ عَلَى نِسَاءِ الْعَالَمِين (الْقُرْآن 3:42). وَأَكْثَرُ الْعُلَمَاءِ لَا يَعُدُّونَهَا نَبِيَّةً بَلْ أَمَةً صَالِحَةً مُصْطَفَاةً تَلَقَّتْ خِطَابَ الْمَلَائِكَة.",
      "nameAr": "مَرْيَم"
    },
    {
      "id": "isa",
      "name": "Isa (Jesus)",
      "arabicName": "عِيسَى",
      "parent": "maryam",
      "spouse": null,
      "children": [],
      "generation": 15,
      "isProphet": true,
      "note": "Born miraculously without a father by Allah's word and spirit (Qur'an 3:45-47, 19:16-21, 21:91).",
      "arabicNote": "وُلِدَ مُعْجِزَةً بِلَا أَبٍ بِكَلِمَةِ اللَّهِ وَرُوحِهِ (الْقُرْآن 3:45-47، 19:16-21، 21:91).",
      "nameAr": "عِيسَى"
    },
    {
      "id": "abdullah",
      "name": "Abdullah",
      "arabicName": "عَبْدُ اللَّه",
      "parent": "ismail",
      "spouse": "Aminah bint Wahb",
      "children": [
        "muhammad"
      ],
      "generation": 8,
      "isProphet": false,
      "note": "Father of Muhammad ﷺ. Descendant of Isma'il through approximately forty generations: Isma'il → Qidar → ... → Adnan → Mudar → Quraysh → Qusayy → Hashim → Abd al-Muttalib → Abdullah. The tree compresses this into a single edge.",
      "arabicNote": "أَبُو مُحَمَّدٍ ﷺ. وَهُوَ مِنْ ذُرِّيَّةِ إِسْمَاعِيل عَبْرَ نَحْوِ أَرْبَعِينَ جِيلًا: إِسْمَاعِيل ← قِيدَار ← ... ← عَدْنَان ← مُضَر ← قُرَيْش ← قُصَيّ ← هَاشِم ← عَبْدُ الْمُطَّلِب ← عَبْدُ اللَّه. وَقَدْ ضُغِطَتْ هَذِهِ الْأَجْيَالُ فِي الشَّجَرَةِ إِلَى حَرْفٍ وَاحِد.",
      "nameAr": "عَبْدُ اللَّه"
    },
    {
      "id": "muhammad",
      "name": "Muhammad ﷺ",
      "arabicName": "مُحَمَّد",
      "parent": "abdullah",
      "spouse": "Khadijah, Aishah & other wives",
      "children": [],
      "generation": 9,
      "isProphet": true,
      "note": "The seal of the prophets (Qur'an 33:40). Three sons (Al-Qasim, Abdullah, Ibrahim) and four daughters (Zaynab, Ruqayyah, Umm Kulthum, Fatimah); all predeceased him except Fatimah. None of his children are prophets, so they are not rendered as tree nodes; see prophetDetails for the full list.",
      "arabicNote": "خَاتَمُ النَّبِيِّين (الْقُرْآن 33:40). لَهُ ثَلَاثَةُ أَبْنَاء (الْقَاسِم، عَبْدُ اللَّه، إِبْرَاهِيم) وَأَرْبَعُ بَنَات (زَيْنَب، رُقَيَّة، أُمُّ كُلْثُوم، فَاطِمَة)؛ تُوُفُّوا فِي حَيَاتِه إِلَّا فَاطِمَة. وَلَمْ يَكُنْ أَحَدٌ مِنْ أَوْلَادِه نَبِيًّا، فَلَمْ يُرْسَمُوا فِي الشَّجَرَة؛ رَاجِعْ prophetDetails لِلْقَائِمَةِ الْكَامِلَة.",
      "nameAr": "مُحَمَّد"
    }
  ],
  "relationships": {
    "adam-shith": "Shith was a son of Adam, given the gift of prophethood by some scholars after the murder of Habil.",
    "shith-idris": "Idris descends from Shith through several generations; some traditions name his father as Yard (Jared).",
    "idris-nuh": "Nuh descends from Idris through several generations; some traditions name his father as Lamak (Lamech). The Qur'an (19:58) lists Nuh among the 'offspring of Adam.'",
    "nuh-sam": "Sam (Shem) was the son of Nuh who carried the prophetic line; the others (Ham, Yafith) are ancestors of other peoples.",
    "sam-hud": "Hud was sent to the people of 'Aad, descendants of Sam through 'Aad son of Iram son of Sam.",
    "sam-salih": "Salih was sent to the people of Thamud, who succeeded 'Aad and likewise descended from Sam.",
    "sam-ibrahim": "Ibrahim descends from Sam through about ten generations: Sam → Arfakhshadh → Shalakh → 'Abir → Falij → Ra'u → Saruj → Nahur → Tarih (Azar). Ibrahim's immediate father was Azar (Tarih), named in the Qur'an (6:74).",
    "ibrahim-lut": "Lut was the son of Ibrahim's brother Haran — Ibrahim's nephew. He emigrated with Ibrahim (Qur'an 29:26) and was sent to the people of Sodom.",
    "ibrahim-ismail": "Isma'il was Ibrahim's firstborn son by Hajar (Qur'an 14:39).",
    "ibrahim-ishaq": "Ishaq was Ibrahim's son by Sarah, given as a glad tiding by the angels (Qur'an 11:71, 15:53).",
    "ibrahim-shuayb": "Shu'ayb is traditionally considered a descendant of Ibrahim through his son Madyan (Midyan), born to Qantura/Keturah. He was sent to the people of Madyan.",
    "ismail-abdullah": "Abdullah (the Prophet's father) descends from Isma'il through roughly forty generations via Adnan, Mudar, Quraysh, Qusayy, Hashim, and Abd al-Muttalib.",
    "ismail-muhammad": "Muhammad ﷺ descends from Ibrahim through Isma'il, then through Adnan and the line of Quraysh (Qur'an 2:127-129, 19:54). He is the seal of the prophets (Qur'an 33:40).",
    "ishaq-yaqub": "Yaqub was the son of Ishaq, a righteous prophet (Qur'an 19:49, 21:72).",
    "yaqub-yusuf": "Yusuf was the beloved son of Yaqub (Qur'an 12:4-8).",
    "yaqub-imran_musa": "Imran (Musa's father) descended from Yaqub through Levi (Yaqub's son) and Kohath — several generations. The Children of Israel take their name from Yaqub (Isra'il).",
    "yaqub-ishai": "Ishai (Jesse) descended from Yaqub through Yahuda (Judah), several generations removed.",
    "yaqub-matta": "Matta (Yunus's father) was from the tribe of Binyamin (Yaqub's son), several generations removed.",
    "imran_musa-musa": "Musa was the son of Imran; his mother is described in the Qur'an (20:38, 28:7-13) but not named.",
    "imran_musa-harun": "Harun was the elder brother of Musa, also a son of Imran.",
    "musa-harun-support": "Allah made Harun a support and minister for Musa (Qur'an 20:29-32, 25:35, 28:34-35).",
    "musa-shuayb": "Musa married a daughter of Shu'ayb after helping her water her flock, and served him for 8–10 years before his mission to Pharaoh (Qur'an 28:23-28).",
    "ishai-dawud": "Dawud was the youngest son of Ishai (Jesse). He defeated Jalut (Goliath) by Allah's permission (Qur'an 2:249-251).",
    "dawud-sulayman": "Sulayman was Dawud's son and inherited both prophethood and kingship from him (Qur'an 27:16).",
    "sulayman-zakariyya": "Zakariyya descended from the priestly line of the Children of Israel, traditionally traced back to Dawud/Sulayman. Allah made him the caretaker of Maryam (Qur'an 3:37).",
    "sulayman-imran_maryam": "Maryam's father Imran (distinct from Musa's father) was from the household of Imran, descendants of Dawud (Qur'an 3:33-36).",
    "ishaq-ayyub": "Ayyub is described as a descendant of Ibrahim through Ishaq; some traditions trace his line through Esau (Al-'Is), Ishaq's other son.",
    "matta-yunus": "Yunus was the son of Matta, named in some traditions. He was sent to the people of Nineveh.",
    "zakariyya-yahya": "Yahya was the son of Zakariyya, given as a glad tiding in old age with a name no one had borne before (Qur'an 19:7).",
    "zakariyya-maryam": "Zakariyya was the caretaker (guardian) of Maryam in her worship, chosen by lot (Qur'an 3:37, 3:44). His wife was Maryam's sister per tradition.",
    "imran_maryam-maryam": "Maryam was the daughter of Imran, dedicated to Allah's service before her birth by her mother Hannah (Qur'an 3:35-37).",
    "maryam-isa": "Isa was born miraculously to the virgin Maryam without a father, by Allah's word and spirit (Qur'an 3:45-47, 19:16-21, 21:91).",
    "abdullah-muhammad": "Muhammad ﷺ was the son of Abdullah ibn Abd al-Muttalib of the tribe of Quraysh. His father died before his birth.",
    "muhammad-final": "Muhammad ﷺ is the seal of the prophets — there is no prophet after him (Qur'an 33:40). His line continues through his daughter Fatimah and her sons Hasan and Husayn."
  },
  "relationshipsAr": {
    "adam-shith": "كَانَ شِيثُ بْنَ آدَم، رُزِقَ النُّبُوَّةَ عِنْدَ بَعْضِ الْعُلَمَاءِ بَعْدَ قَتْلِ هَابِيل.",
    "shith-idris": "يَنْتَسِبُ إِدْرِيسُ إِلَى شِيثٍ عَبْرَ أَجْيَالٍ مُتَعَدِّدَة؛ وَتُسَمِّي بَعْضُ الرِّوَايَاتِ أَبَاهُ يَرَد (يَارَد).",
    "idris-nuh": "يَنْتَسِبُ نُوحٌ إِلَى إِدْرِيسَ عَبْرَ أَجْيَالٍ مُتَعَدِّدَة؛ وَتُسَمِّي بَعْضُ الرِّوَايَاتِ أَبَاهُ لَامَك. وَقَدْ ذَكَرَ الْقُرْآنُ (19:58) نُوحًا فِي ذُرِّيَّةِ آدَم.",
    "nuh-sam": "كَانَ سَام (شَم) ابْنَ نُوحٍ الَّذِي حَمَلَ نَسْلَ النُّبُوَّة؛ وَالْآخَرَانِ (حَام، يَافِث) جَدَّانِ لِشُعُوبٍ أُخْرَى.",
    "sam-hud": "أُرْسِلَ هُودٌ إِلَى قَوْمِ عَاد، وَهُمْ مِنْ ذُرِّيَّةِ سَامٍ عَبْرَ عَادِ بْنِ إِرَمَ بْنِ سَام.",
    "sam-salih": "أُرْسِلَ صَالِحٌ إِلَى قَوْمِ ثَمُود، وَهُمْ جَاءُوا بَعْدَ عَادٍ وَكَذَلِكَ مِنْ ذُرِّيَّةِ سَام.",
    "sam-ibrahim": "يَنْتَسِبُ إِبْرَاهِيمُ إِلَى سَامٍ عَبْرَ نَحْوِ عَشَرَةِ أَجْيَالٍ: سَام ← أَرْفَخْشَذ ← شَالَخ ← عَابِر ← فَالِج ← رَعْو ← سَارُوج ← نَاحُور ← تَارِخ (آزَر). وَكَانَ أَبُو إِبْرَاهِيم آزَرُ (تَارِخ)، الْمَذْكُورُ فِي الْقُرْآنِ (6:74).",
    "ibrahim-lut": "كَانَ لُوطُ بْنَ هَارَانَ أَخِي إِبْرَاهِيم — أَيِ ابْنَ أَخِيهِ. قَدْ هَاجَرَ مَعَهُ (الْقُرْآن 29:26) وَأُرْسِلَ إِلَى قَوْمِ سَدُوم.",
    "ibrahim-ismail": "كَانَ إِسْمَاعِيلُ بِكْرَ إِبْرَاهِيم مِنْ هَاجَر (الْقُرْآن 14:39).",
    "ibrahim-ishaq": "كَانَ إِسْحَاقُ ابْنَ إِبْرَاهِيم مِنْ سَارَة، بُشِّرَ بِهِ عَلَى لِسَانِ الْمَلَائِكَةِ (الْقُرْآن 11:71، 15:53).",
    "ibrahim-shuayb": "يُعَدُّ شُعَيْبٌ عِنْدَ أَهْلِ الْأَثَرِ مِنْ ذُرِّيَّةِ إِبْرَاهِيم عَبْرَ ابْنِهِ مَدْيَن، الْمَوْلُودِ مِنْ قَنْطُورَ. وَأُرْسِلَ إِلَى أَصْحَابِ مَدْيَن.",
    "ismail-abdullah": "يَنْتَسِبُ عَبْدُ اللَّه (أَبُو النَّبِيِّ ﷺ) إِلَى إِسْمَاعِيل عَبْرَ نَحْوِ أَرْبَعِينَ جِيلًا مَرَّتْ بِعَدْنَان وَمُضَر وَقُرَيْش وَقُصَيّ وَهَاشِم وَعَبْدِ الْمُطَّلِب.",
    "ismail-muhammad": "يَنْتَسِبُ مُحَمَّدٌ ﷺ إِلَى إِبْرَاهِيم عَبْرَ إِسْمَاعِيل ثُمَّ عَبْرَ عَدْنَان وَسِلْسِلَةِ قُرَيْش (الْقُرْآن 2:127-129، 19:54). وَهُوَ خَاتَمُ النَّبِيِّين (الْقُرْآن 33:40).",
    "ishaq-yaqub": "كَانَ يَعْقُوبُ ابْنَ إِسْحَاق، نَبِيًّا صَالِحًا (الْقُرْآن 19:49، 21:72).",
    "yaqub-yusuf": "كَانَ يُوسُفُ ابْنَ يَعْقُوب الْحَبِيب (الْقُرْآن 12:4-8).",
    "yaqub-imran_musa": "كَانَ عِمْرَان (أَبُو مُوسَى) مِنْ ذُرِّيَّةِ يَعْقُوب عَبْرَ لَاوِي (ابْنِ يَعْقُوب) ثُمَّ قَاهَث — عَبْرَ أَجْيَالٍ مُتَعَدِّدَة. وَإِلَى يَعْقُوب (إِسْرَائِيل) يُنْسَبُ بَنُو إِسْرَائِيل.",
    "yaqub-ishai": "كَانَ يَشَّايُ مِنْ ذُرِّيَّةِ يَعْقُوب عَبْرَ يَهُوذَا، عَبْرَ أَجْيَالٍ مُتَعَدِّدَة.",
    "yaqub-matta": "كَانَ مَتَّى (أَبُو يُونُس) مِنْ سِبْطِ بَنْيَامِين (ابْنِ يَعْقُوب) عَبْرَ أَجْيَالٍ مُتَعَدِّدَة.",
    "imran_musa-musa": "كَانَ مُوسَى ابْنَ عِمْرَان؛ وَأُمُّهُ مَذْكُورَةٌ فِي الْقُرْآنِ (20:38، 28:7-13) وَلَمْ تُسَمَّ.",
    "imran_musa-harun": "كَانَ هَارُونُ أَخَا مُوسَى الْأَكْبَر، وَهُوَ أَيْضًا مِنْ أَبْنَاءِ عِمْرَان.",
    "musa-harun-support": "جَعَلَ اللَّهُ هَارُونَ سَنَدًا وَوَزِيرًا لِمُوسَى (الْقُرْآن 20:29-32، 25:35، 28:34-35).",
    "musa-shuayb": "تَزَوَّجَ مُوسَى ابْنَةَ شُعَيْبٍ بَعْدَ أَنْ سَقَى لَهَا، وَخَدَمَهُ ثَمَانِيَ أَوْ عَشْرَ سِنِين قَبْلَ مَهَمَّتِهِ إِلَى فِرْعَوْن (الْقُرْآن 28:23-28).",
    "ishai-dawud": "كَانَ دَاوُودُ أَصْغَرَ أَبْنَاءِ يَشَّاي. وَقَتَلَ جَالُوت بِإِذْنِ اللَّه (الْقُرْآن 2:249-251).",
    "dawud-sulayman": "كَانَ سُلَيْمَانُ ابْنَ دَاوُود وَوَرِثَ النُّبُوَّةَ وَالْمُلْكَ (الْقُرْآن 27:16).",
    "sulayman-zakariyya": "كَانَ زَكَرِيَّا مِنْ سِبْطِ الْكَهَنُوتِ مِنْ بَنِي إِسْرَائِيل، يُنْسَبُ إِلَى دَاوُود/سُلَيْمَان. وَقَدْ جَعَلَهُ اللَّهُ كَافِلًا لِمَرْيَم (الْقُرْآن 3:37).",
    "sulayman-imran_maryam": "كَانَ عِمْرَان (أَبُو مَرْيَم، وَهُوَ غَيْرُ عِمْرَانَ أَبِي مُوسَى) مِنْ آلِ عِمْرَان مِنْ ذُرِّيَّةِ دَاوُود (الْقُرْآن 3:33-36).",
    "ishaq-ayyub": "يُوصَفُ أَيُّوبُ بِأَنَّهُ مِنْ ذُرِّيَّةِ إِبْرَاهِيم عَبْرَ إِسْحَاق؛ وَقِيلَ إِنَّ نَسَبَهُ يَمُرُّ عَبْرَ الْعِيص (الْعِيس) ابْنِ إِسْحَاق الْآخَر فِي بَعْضِ الرِّوَايَات.",
    "matta-yunus": "كَانَ يُونُسُ ابْنَ مَتَّى فِي بَعْضِ الرِّوَايَات. وَأُرْسِلَ إِلَى أَهْلِ نِينَوَى.",
    "zakariyya-yahya": "كَانَ يَحْيَى ابْنَ زَكَرِيَّا، بُشِّرَ بِهِ فِي الْكِبَرِ بِاسْمٍ لَمْ يَحْمِلْهُ أَحَدٌ مِنْ قَبْل (الْقُرْآن 19:7).",
    "zakariyya-maryam": "كَانَ زَكَرِيَّا كَافِلَ مَرْيَم وَقَيِّمَهَا فِي عِبَادَتِهَا، اخْتِيرَ لِذَلِكَ بِالْقُرْعَة (الْقُرْآن 3:37، 3:44). وَكَانَتْ زَوْجَتُهُ أُخْتَ مَرْيَم عَلَى مَا رُوِيَ.",
    "imran_maryam-maryam": "كَانَتْ مَرْيَم بِنْتَ عِمْرَان، نُذِرَتْ لِخِدْمَةِ اللَّهِ قَبْلَ وِلَادَتِهَا بِأُمِّهَا حَنَّة (الْقُرْآن 3:35-37).",
    "maryam-isa": "وُلِدَ عِيسَى مُعْجِزَةً مِنَ الْبِكْرِ مَرْيَم بِلَا أَبٍ، بِكَلِمَةِ اللَّهِ وَرُوحِهِ (الْقُرْآن 3:45-47، 19:16-21، 21:91).",
    "abdullah-muhammad": "كَانَ مُحَمَّدٌ ﷺ ابْنَ عَبْدِ اللَّه بْنِ عَبْدِ الْمُطَّلِب مِنْ قَبِيلَةِ قُرَيْش. وَتُوُفِّيَ أَبُوهُ قَبْلَ وِلَادَتِه.",
    "muhammad-final": "مُحَمَّدٌ ﷺ خَاتَمُ النَّبِيِّين — فَلَا نَبِيَّ بَعْدَهُ (الْقُرْآن 33:40). وَيَمْتَدُّ نَسْلُهُ عَبْرَ ابْنَتِهِ فَاطِمَة وَابْنَيْهَا الْحَسَن وَالْحُسَيْن."
  }
};

// Extended details for ~22 prophets (the 15 in prophets.js plus 7 more:
// Hud, Salih, Ishaq, Yaqub, Shu'ayb, Harun, Yahya). Each entry pairs with
// the matching node id in prophetTree.nodes.
export const prophetDetails = {
  "adam": {
    "father": null,
    "mother": null,
    "spouse": "Hawwa (Eve)",
    "children": [
      "Shith (Seth)",
      "Qabil (Cain)",
      "Habil (Abel)"
    ],
    "quranReferences": [
      "2:30-38",
      "7:11-25",
      "15:26-43",
      "17:61-65",
      "18:50",
      "20:115-124",
      "38:71-85"
    ],
    "story": "Adam ﷺ was the first human being, created by Allah from clay and honoured by His own hands. Allah taught him the names of all things, granted him Hawwa as a spouse, and placed them in Paradise. After they were deceived by Shaytan and ate from the forbidden tree, Allah accepted Adam's repentance and sent them both down to earth as the first parents of humanity — and Adam as the first prophet.",
    "lessons": [
      "Repentance is always accepted — never despair of Allah's mercy after a mistake.",
      "Honour comes from knowledge and obedience, not from origin or race.",
      "Shaytan is a clear enemy; be mindful of his whispers and his promises of false gain."
    ],
    "arabicFather": null,
    "arabicMother": null,
    "arabicSpouse": "حَوَّاء",
    "arabicChildren": [
      "شِيث (سِيث)",
      "قَابِيل",
      "هَابِيل"
    ],
    "arabicStory": "آدَمُ عَلَيْهِ السَّلَام هُوَ أَوَّلُ الْبَشَر، خَلَقَهُ اللَّهُ مِنْ طِينٍ وَكَرَّمَهُ بِيَدِه. وَعَلَّمَهُ أَسْمَاءَ كُلِّ شَيْء، وَرَزَقَهُ حَوَّاءَ زَوْجَة، وَأَسْكَنَهُمَا الْجَنَّة. وَبَعْدَ أَنْ خَدَعَهُمَا الشَّيْطَانُ وَأَكَلَا مِنَ الشَّجَرَةِ الْمُحَرَّمَة، تَابَ اللَّهُ عَلَى آدَم وَأَهْبَطَهُمَا إِلَى الْأَرْضِ أَوَّلَ أَبَوَيْنِ لِلْبَشَر — وَآدَم أَوَّلُ الْأَنْبِيَاء.",
    "arabicLessons": [
      "التَّوْبَةُ مَقْبُولَةٌ أَبَدًا — فَلَا تَقْنَطْ مِنْ رَحْمَةِ اللَّهِ بَعْدَ الزَّلَّة.",
      "الشَّرَفُ بِالْعِلْمِ وَالطَّاعَة، لَا بِالْأَصْلِ وَالْجِنْس.",
      "الشَّيْطَانُ عَدُوٌّ مُبِين؛ فَاحْذَرْ وَسْوَسَتَهُ وَوُعُودَهُ الْكَاذِبَة."
    ],
    "spouseAr": "حَوَّاء",
    "childrenAr": [
      "شِيث (سِيث)",
      "قَابِيل",
      "هَابِيل"
    ],
    "storyAr": "آدَمُ عَلَيْهِ السَّلَام هُوَ أَوَّلُ الْبَشَر، خَلَقَهُ اللَّهُ مِنْ طِينٍ وَكَرَّمَهُ بِيَدِه. وَعَلَّمَهُ أَسْمَاءَ كُلِّ شَيْء، وَرَزَقَهُ حَوَّاءَ زَوْجَة، وَأَسْكَنَهُمَا الْجَنَّة. وَبَعْدَ أَنْ خَدَعَهُمَا الشَّيْطَانُ وَأَكَلَا مِنَ الشَّجَرَةِ الْمُحَرَّمَة، تَابَ اللَّهُ عَلَى آدَم وَأَهْبَطَهُمَا إِلَى الْأَرْضِ أَوَّلَ أَبَوَيْنِ لِلْبَشَر — وَآدَم أَوَّلُ الْأَنْبِيَاء.",
    "lessonsAr": [
      "التَّوْبَةُ مَقْبُولَةٌ أَبَدًا — فَلَا تَقْنَطْ مِنْ رَحْمَةِ اللَّهِ بَعْدَ الزَّلَّة.",
      "الشَّرَفُ بِالْعِلْمِ وَالطَّاعَة، لَا بِالْأَصْلِ وَالْجِنْس.",
      "الشَّيْطَانُ عَدُوٌّ مُبِين؛ فَاحْذَرْ وَسْوَسَتَهُ وَوُعُودَهُ الْكَاذِبَة."
    ]
  },
  "idris": {
    "father": "Yard (Jared) — descendant of Shith, per tradition",
    "mother": null,
    "spouse": null,
    "children": [
      "Matushalikh (Methuselah, per tradition)"
    ],
    "quranReferences": [
      "19:56-57",
      "21:85-86"
    ],
    "story": "Idris ﷺ was the first prophet after Adam and Shith, known for his truthfulness and patience. He was the first to write with the pen and the first to study the science of the stars. Allah describes him in the Qur'an as a man of truth and a prophet, and raised him to a high station.",
    "lessons": [
      "Knowledge and worship together raise a person to a high station with Allah.",
      "Patience in calling to Allah is rewarded, even when few respond.",
      "A small deed done consistently with sincerity can elevate a person's rank forever."
    ],
    "arabicFather": "يَرَد (يَارَد) — مِنْ ذُرِّيَّةِ شِيث عَلَى مَا رُوِيَ",
    "arabicMother": null,
    "arabicSpouse": null,
    "arabicChildren": [
      "مَتُوشَالِخ (مَتُوشَلَخ) عَلَى مَا رُوِيَ"
    ],
    "arabicStory": "إِدْرِيسُ عَلَيْهِ السَّلَام هُوَ أَوَّلُ الْأَنْبِيَاءِ بَعْدَ آدَم وَشِيث، يُوصَفُ بِالصِّدْقِ وَالصَّبْر. وَهُوَ أَوَّلُ مَنْ كَتَبَ بِالْقَلَم، وَأَوَّلُ مَنْ دَرَسَ عِلْمَ النُّجُوم. وَقَدْ وَصَفَهُ اللَّهُ فِي الْقُرْآنِ بِأَنَّهُ صِدِّيقٌ نَبِيٌّ، وَرَفَعَهُ إِلَى مَكَانٍ عَلِيّ.",
    "arabicLessons": [
      "الْعِلْمُ مَعَ الْعِبَادَةِ يَرْفَعَانِ صَاحِبَهُمَا إِلَى مَكَانٍ عَلِيٍّ عِنْدَ اللَّه.",
      "الصَّبْرُ فِي الدَّعْوَةِ مَأْجُور، وَإِنْ قَلَّ الْمُجِيب.",
      "الْعَمَلُ الْقَلِيلُ الدَّائِمُ بِإِخْلَاصٍ يَرْفَعُ الْعَبْدَ دَرَجَاتٍ لَا تُحْصَى."
    ],
    "spouseAr": null,
    "childrenAr": [
      "مَتُوشَالِخ (مَتُوشَلَخ) عَلَى مَا رُوِيَ"
    ],
    "storyAr": "إِدْرِيسُ عَلَيْهِ السَّلَام هُوَ أَوَّلُ الْأَنْبِيَاءِ بَعْدَ آدَم وَشِيث، يُوصَفُ بِالصِّدْقِ وَالصَّبْر. وَهُوَ أَوَّلُ مَنْ كَتَبَ بِالْقَلَم، وَأَوَّلُ مَنْ دَرَسَ عِلْمَ النُّجُوم. وَقَدْ وَصَفَهُ اللَّهُ فِي الْقُرْآنِ بِأَنَّهُ صِدِّيقٌ نَبِيٌّ، وَرَفَعَهُ إِلَى مَكَانٍ عَلِيّ.",
    "lessonsAr": [
      "الْعِلْمُ مَعَ الْعِبَادَةِ يَرْفَعَانِ صَاحِبَهُمَا إِلَى مَكَانٍ عَلِيٍّ عِنْدَ اللَّه.",
      "الصَّبْرُ فِي الدَّعْوَةِ مَأْجُور، وَإِنْ قَلَّ الْمُجِيب.",
      "الْعَمَلُ الْقَلِيلُ الدَّائِمُ بِإِخْلَاصٍ يَرْفَعُ الْعَبْدَ دَرَجَاتٍ لَا تُحْصَى."
    ]
  },
  "nuh": {
    "father": "Lamak (Lamech) — descendant of Idris, per tradition",
    "mother": null,
    "spouse": "(unnamed in the Qur'an; one wife disbelieved and was drowned — 66:10)",
    "children": [
      "Sam (Shem)",
      "Ham",
      "Yafith (Japheth)",
      "Yam/Kana'an (disbelieving son, drowned)"
    ],
    "quranReferences": [
      "7:59-64",
      "10:71-74",
      "11:25-49",
      "17:3",
      "17:17",
      "21:76-77",
      "23:23-30",
      "26:105-122",
      "29:14-15",
      "37:75-82",
      "54:9-17",
      "57:26",
      "69:11-12",
      "71:1-28"
    ],
    "story": "Nuh ﷺ was the first messenger sent after humanity had spread across the earth and fallen into idolatry. He called his people to tawhid for nine hundred and fifty years with patience, but most rejected him. Allah commanded him to build the Ark; the believers and pairs of animals were saved, while the disbelievers — including his own son and wife — were drowned in the great flood.",
    "lessons": [
      "Patience in da'wah is essential — even 950 years of rejection did not stop Nuh ﷺ.",
      "Persisting in shirk after clear warning leads to destruction in this life and the next.",
      "Salvation comes through faith and righteous action, not through lineage or status."
    ],
    "arabicFather": "لَامَك — مِنْ ذُرِّيَّةِ إِدْرِيس عَلَى مَا رُوِيَ",
    "arabicMother": null,
    "arabicSpouse": "لَمْ تُسَمَّ فِي الْقُرْآن؛ وَقَدْ كَفَرَتْ إِحْدَى زَوْجَتَيْهِ وَغَرِقَت (66:10)",
    "arabicChildren": [
      "سَام",
      "حَام",
      "يَافِث",
      "يَام/كَنْعَان (ابْنٌ كَافِرٌ غَرِقَ)"
    ],
    "arabicStory": "نُوحٌ عَلَيْهِ السَّلَام هُوَ أَوَّلُ رَسُولٍ بُعِثَ بَعْدَ أَنِ انْتَشَرَ النَّاسُ فِي الْأَرْضِ وَأَشْرَكُوا. دَعَا قَوْمَهُ إِلَى التَّوْحِيد تِسْعَمِائَةٍ وَخَمْسِينَ سَنَةً صَابِرًا، فَأَكْثَرُهُمْ رَدَّه. فَأَمَرَهُ اللَّهُ بِبِنَاءِ السَّفِينَة؛ فَنَجَا الْمُؤْمِنُونَ وَأَزْوَاجٌ مِنَ الْحَيَوَان، وَغَرِقَ الْكَافِرُون — وَمِنْهُمُ ابْنُهُ وَزَوْجَتُهُ — فِي الطُّوفَانِ الْعَظِيم.",
    "arabicLessons": [
      "الصَّبْرُ فِي الدَّعْوَةِ ضَرُورِيّ — فَلَمْ يَرُدَّ تِسْعَمِائَةٍ وَخَمْسِينَ سَنَةً مِنَ الرَّدِّ نُوحًا عَلَيْهِ السَّلَام.",
      "الْإِصْرَارُ عَلَى الشِّرْكِ بَعْدَ الْإِنْذَارِ يُؤْذِنُ بِالْهَلَاكِ فِي الدُّنْيَا وَالْآخِرَة.",
      "النَّجَاةُ بِالْإِيمَانِ وَالْعَمَلِ الصَّالِح، لَا بِالنَّسَبِ وَلَا بِالْمَنْزِلَة."
    ],
    "spouseAr": "لَمْ تُسَمَّ فِي الْقُرْآن؛ وَقَدْ كَفَرَتْ إِحْدَى زَوْجَتَيْهِ وَغَرِقَت (66:10)",
    "childrenAr": [
      "سَام",
      "حَام",
      "يَافِث",
      "يَام/كَنْعَان (ابْنٌ كَافِرٌ غَرِقَ)"
    ],
    "storyAr": "نُوحٌ عَلَيْهِ السَّلَام هُوَ أَوَّلُ رَسُولٍ بُعِثَ بَعْدَ أَنِ انْتَشَرَ النَّاسُ فِي الْأَرْضِ وَأَشْرَكُوا. دَعَا قَوْمَهُ إِلَى التَّوْحِيد تِسْعَمِائَةٍ وَخَمْسِينَ سَنَةً صَابِرًا، فَأَكْثَرُهُمْ رَدَّه. فَأَمَرَهُ اللَّهُ بِبِنَاءِ السَّفِينَة؛ فَنَجَا الْمُؤْمِنُونَ وَأَزْوَاجٌ مِنَ الْحَيَوَان، وَغَرِقَ الْكَافِرُون — وَمِنْهُمُ ابْنُهُ وَزَوْجَتُهُ — فِي الطُّوفَانِ الْعَظِيم.",
    "lessonsAr": [
      "الصَّبْرُ فِي الدَّعْوَةِ ضَرُورِيّ — فَلَمْ يَرُدَّ تِسْعَمِائَةٍ وَخَمْسِينَ سَنَةً مِنَ الرَّدِّ نُوحًا عَلَيْهِ السَّلَام.",
      "الْإِصْرَارُ عَلَى الشِّرْكِ بَعْدَ الْإِنْذَارِ يُؤْذِنُ بِالْهَلَاكِ فِي الدُّنْيَا وَالْآخِرَة.",
      "النَّجَاةُ بِالْإِيمَانِ وَالْعَمَلِ الصَّالِح، لَا بِالنَّسَبِ وَلَا بِالْمَنْزِلَة."
    ]
  },
  "hud": {
    "father": "From the people of 'Aad, descendant of Sam (lineage: 'Abdullah bin Rabbah bin al-Khalud bin 'Aad bin 'Uws bin Iram bin Sam, per Ibn Kathir)",
    "mother": null,
    "spouse": null,
    "children": [],
    "quranReferences": [
      "7:65-72",
      "11:50-60",
      "23:32",
      "26:123-140",
      "41:13-16",
      "46:21",
      "51:41-42",
      "54:18-22",
      "69:6-8",
      "89:6-8"
    ],
    "story": "Hud ﷺ was sent to the people of 'Aad — a mighty, powerful nation who built lofty palaces and claimed no one was stronger than them. He called them to worship Allah alone and abandon idolatry, but they rejected him and mocked his message. Allah sent a barren wind that destroyed them, leaving them like the hollow trunks of fallen palm trees.",
    "lessons": [
      "Worldly power and prosperity are no protection against Allah's decree.",
      "Arrogance — the root of 'Aad's downfall — is the deadliest disease of the heart.",
      "A prophet's warning should be heeded before the appointed punishment arrives."
    ],
    "arabicFather": "مِنْ قَوْمِ عَاد، مِنْ ذُرِّيَّةِ سَام (نَسَبُهُ: عَبْدُ اللَّه بْنُ رَبَّاح بْنِ الْخَلُود بْنِ عَاد بْنِ عَوْص بْنِ إِرَم بْنِ سَام، عَلَى مَا عِنْدَ ابْنِ كَثِير)",
    "arabicMother": null,
    "arabicSpouse": null,
    "arabicChildren": [],
    "arabicStory": "هُودٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى قَوْمِ عَاد — أُمَّةٍ قَوِيَّةٍ عَمِلَةٍ بَنَتْ قُصُورًا شَاهِقَةً وَزَعَمَتْ أَنَّهُ لَا أَقْوَى مِنْهَا. دَعَاهُمْ إِلَى عِبَادَةِ اللَّهِ وَحْدَهُ وَتَرْكِ الْأَوْثَان، فَكَذَّبُوهُ وَاسْتَهْزَءُوا بِرِسَالَتِه. فَأَرْسَلَ اللَّهُ عَلَيْهِمْ رِيحًا صَرْصَرًا عَاتِيَةً أَهْلَكَتْهُمْ، فَأَصْبَحُوا كَأَنَّهُمْ أَعْجَازُ نَخْلٍ خَاوِيَة.",
    "arabicLessons": [
      "الْقُوَّةُ الدُّنْيَوِيَّةُ وَالرَّخَاءُ لَا يَحْمِيَانِ مِنْ قَضَاءِ اللَّه.",
      "الْكِبْرُ — أَصْلُ هَلَاكِ عَاد — أَمْرَضُ الْقَلْبِ قَتَّالًا.",
      "إِنْذَارُ النَّبِيِّ يَنْبَغِي أَنْ يُؤْخَذَ بِجِدٍّ قَبْلَ نُزُولِ الْعَذَابِ الْمُؤَجَّل."
    ],
    "spouseAr": null,
    "childrenAr": [],
    "storyAr": "هُودٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى قَوْمِ عَاد — أُمَّةٍ قَوِيَّةٍ عَمِلَةٍ بَنَتْ قُصُورًا شَاهِقَةً وَزَعَمَتْ أَنَّهُ لَا أَقْوَى مِنْهَا. دَعَاهُمْ إِلَى عِبَادَةِ اللَّهِ وَحْدَهُ وَتَرْكِ الْأَوْثَان، فَكَذَّبُوهُ وَاسْتَهْزَءُوا بِرِسَالَتِه. فَأَرْسَلَ اللَّهُ عَلَيْهِمْ رِيحًا صَرْصَرًا عَاتِيَةً أَهْلَكَتْهُمْ، فَأَصْبَحُوا كَأَنَّهُمْ أَعْجَازُ نَخْلٍ خَاوِيَة.",
    "lessonsAr": [
      "الْقُوَّةُ الدُّنْيَوِيَّةُ وَالرَّخَاءُ لَا يَحْمِيَانِ مِنْ قَضَاءِ اللَّه.",
      "الْكِبْرُ — أَصْلُ هَلَاكِ عَاد — أَمْرَضُ الْقَلْبِ قَتَّالًا.",
      "إِنْذَارُ النَّبِيِّ يَنْبَغِي أَنْ يُؤْخَذَ بِجِدٍّ قَبْلَ نُزُولِ الْعَذَابِ الْمُؤَجَّل."
    ]
  },
  "salih": {
    "father": "From the people of Thamud, descendant of Sam (lineage: 'Ubayd bin Asif bin Masekh bin 'Ubayd bin Thamud bin 'Aad bin Sam, per Ibn Kathir)",
    "mother": null,
    "spouse": null,
    "children": [],
    "quranReferences": [
      "7:73-79",
      "11:61-68",
      "15:80-84",
      "17:59",
      "26:141-159",
      "27:45-53",
      "41:13-17",
      "51:43-45",
      "54:23-31",
      "69:4-5",
      "91:11-15"
    ],
    "story": "Salih ﷺ was sent to the people of Thamud, who succeeded 'Aad — skilled stoneworkers who carved their homes into the mountains. He called them to Allah alone and presented them with a miraculous she-camel that emerged from the rock as a sign. They hamstrung her in defiance, and a mighty blast destroyed them, leaving only Salih and his followers.",
    "lessons": [
      "Allah's signs must be honoured, not attacked.",
      "Allah gives respite before He seizes, and His punishment is sudden once the term arrives.",
      "Skill and craftsmanship do not save a people who reject their Lord."
    ],
    "arabicFather": "مِنْ قَوْمِ ثَمُود، مِنْ ذُرِّيَّةِ سَام (نَسَبُهُ: عُبَيْد بْنُ عَاصِف بْنِ مَاسِخ بْنِ عُبَيْد بْنِ ثَمُود بْنِ عَاد بْنِ سَام، عَلَى مَا عِنْدَ ابْنِ كَثِير)",
    "arabicMother": null,
    "arabicSpouse": null,
    "arabicChildren": [],
    "arabicStory": "صَالِحٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى قَوْمِ ثَمُود الَّذِينَ جَاءُوا بَعْدَ عَاد — حَذَقَةً فِي نَحْتِ بُيُوتِهِمْ مِنَ الْجِبَال. دَعَاهُمْ إِلَى اللَّهِ وَحْدَهُ وَقَدَّمَ لَهُمْ نَاقَةً خَارِجَةً مِنَ الصَّخْرِ آيَة. فَعَقَرُوهَا تَحَدِّيًا، فَأَهْلَكَتْهُمْ صَيْحَةٌ شَدِيدَة، وَلَمْ يَنْجُ إِلَّا صَالِحٌ وَمَنْ مَعَهُ مِنَ الْمُؤْمِنِين.",
    "arabicLessons": [
      "آيَاتُ اللَّهِ يَجِبُ إِكْرَامُهَا لَا اعْتِدَاؤُهَا.",
      "اللَّهُ يُمْهِلُ قَبْلَ أَنْ يَأْخُذ، وَعَذَابُهُ بَاغِتٌ إِذَا جَاءَ الْأَجَل.",
      "الْحِرْفَةُ وَالْإِتْقَان لَا يُنْجِيَانِ قَوْمًا كَفَرُوا بِرَبِّهِمْ."
    ],
    "spouseAr": null,
    "childrenAr": [],
    "storyAr": "صَالِحٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى قَوْمِ ثَمُود الَّذِينَ جَاءُوا بَعْدَ عَاد — حَذَقَةً فِي نَحْتِ بُيُوتِهِمْ مِنَ الْجِبَال. دَعَاهُمْ إِلَى اللَّهِ وَحْدَهُ وَقَدَّمَ لَهُمْ نَاقَةً خَارِجَةً مِنَ الصَّخْرِ آيَة. فَعَقَرُوهَا تَحَدِّيًا، فَأَهْلَكَتْهُمْ صَيْحَةٌ شَدِيدَة، وَلَمْ يَنْجُ إِلَّا صَالِحٌ وَمَنْ مَعَهُ مِنَ الْمُؤْمِنِين.",
    "lessonsAr": [
      "آيَاتُ اللَّهِ يَجِبُ إِكْرَامُهَا لَا اعْتِدَاؤُهَا.",
      "اللَّهُ يُمْهِلُ قَبْلَ أَنْ يَأْخُذ، وَعَذَابُهُ بَاغِتٌ إِذَا جَاءَ الْأَجَل.",
      "الْحِرْفَةُ وَالْإِتْقَان لَا يُنْجِيَانِ قَوْمًا كَفَرُوا بِرَبِّهِمْ."
    ]
  },
  "ibrahim": {
    "father": "Azar (Tarih / Terah) — Qur'an 6:74",
    "mother": null,
    "spouse": "Sarah & Hajar (Hagar)",
    "children": [
      "Isma'il (Ishmael)",
      "Ishaq (Isaac)",
      "Madyan, Madan, Midyan & others (by Qantura/Keturah, per tradition)"
    ],
    "quranReferences": [
      "2:124-141",
      "2:258-260",
      "3:65-68",
      "3:95-97",
      "4:54-55",
      "6:74-83",
      "6:83-87",
      "9:114",
      "11:69-76",
      "14:35-41",
      "15:51-56",
      "16:120-123",
      "19:41-50",
      "21:51-70",
      "22:26",
      "26:69-104",
      "29:16-27",
      "37:83-113",
      "42:13",
      "43:26-28",
      "51:24-30",
      "53:37",
      "57:26",
      "60:4-5",
      "87:19"
    ],
    "story": "Ibrahim ﷺ is the patriarch of the prophets and a close friend (khalil) of Allah. As a young man he rejected the idols of his people and called them to the One who created the heavens and the earth; he was thrown into a blazing fire that Allah made cool and safe. He left Hajar and Isma'il in the barren valley of Makkah, later raised the Ka'bah with his son, and was tested with the command to sacrifice him — passing every test with full submission.",
    "lessons": [
      "True faith is tested; the stronger the faith, the greater the test.",
      "Submission to Allah means obeying Him even when the wisdom is hidden.",
      "One person's sincerity can change the destiny of nations and generations."
    ],
    "arabicFather": "آزَر (تَارِخ) — الْقُرْآن 6:74",
    "arabicMother": null,
    "arabicSpouse": "سَارَة وَهَاجَر",
    "arabicChildren": [
      "إِسْمَاعِيل",
      "إِسْحَاق",
      "مَدْيَن وَمَدَان وَمِدْيَان وَغَيْرُهُم (مِنْ قَنْطُرَ عَلَى مَا رُوِيَ)"
    ],
    "arabicStory": "إِبْرَاهِيمُ عَلَيْهِ السَّلَام خَلِيلُ اللَّهِ وَأَبُو الْأَنْبِيَاء. فِي صِبَاهُ رَفَضَ أَصْنَامَ قَوْمِهِ وَدَعَاهُمْ إِلَى خَالِقِ السَّمَاوَاتِ وَالْأَرْض؛ فَأُلْقِيَ فِي نَارٍ عَظِيمَةٍ فَجَعَلَهَا اللَّهُ عَلَيْهِ بَرْدًا وَسَلَامًا. تَرَكَ هَاجَر وَإِسْمَاعِيل فِي وَادٍ غَيْرِ ذِي زَرْع بِمَكَّة، ثُمَّ رَفَعَ مَعَ ابْنِهِ الْكَعْبَة، وَابْتُلِيَ بِأَمْرِ ذَبْحِهِ — فَنَجَا فِي كُلِّ ذَلِكَ بِالتَّسْلِيمِ التَّام.",
    "arabicLessons": [
      "الْإِيمَانُ الصَّادِقُ يُخْتَبَر؛ وَكُلَّمَا قَوِيَ الْإِيمَانُ عَظُمَ الِاخْتِبَار.",
      "التَّسْلِيمُ لِلَّهِ طَاعَتُهُ وَإِنْ خَفِيَتِ الْحِكْمَة.",
      "إِخْلَاصُ الْعَبْدِ يُغَيِّرُ مَصَائِرَ الْأُمَمِ وَالْأَجْيَال."
    ],
    "spouseAr": "سَارَة وَهَاجَر",
    "childrenAr": [
      "إِسْمَاعِيل",
      "إِسْحَاق",
      "مَدْيَن وَمَدَان وَمِدْيَان وَغَيْرُهُم (مِنْ قَنْطُرَ عَلَى مَا رُوِيَ)"
    ],
    "storyAr": "إِبْرَاهِيمُ عَلَيْهِ السَّلَام خَلِيلُ اللَّهِ وَأَبُو الْأَنْبِيَاء. فِي صِبَاهُ رَفَضَ أَصْنَامَ قَوْمِهِ وَدَعَاهُمْ إِلَى خَالِقِ السَّمَاوَاتِ وَالْأَرْض؛ فَأُلْقِيَ فِي نَارٍ عَظِيمَةٍ فَجَعَلَهَا اللَّهُ عَلَيْهِ بَرْدًا وَسَلَامًا. تَرَكَ هَاجَر وَإِسْمَاعِيل فِي وَادٍ غَيْرِ ذِي زَرْع بِمَكَّة، ثُمَّ رَفَعَ مَعَ ابْنِهِ الْكَعْبَة، وَابْتُلِيَ بِأَمْرِ ذَبْحِهِ — فَنَجَا فِي كُلِّ ذَلِكَ بِالتَّسْلِيمِ التَّام.",
    "lessonsAr": [
      "الْإِيمَانُ الصَّادِقُ يُخْتَبَر؛ وَكُلَّمَا قَوِيَ الْإِيمَانُ عَظُمَ الِاخْتِبَار.",
      "التَّسْلِيمُ لِلَّهِ طَاعَتُهُ وَإِنْ خَفِيَتِ الْحِكْمَة.",
      "إِخْلَاصُ الْعَبْدِ يُغَيِّرُ مَصَائِرَ الْأُمَمِ وَالْأَجْيَال."
    ]
  },
  "lut": {
    "father": "Haran (brother of Ibrahim), per tradition",
    "mother": null,
    "spouse": "(unnamed in the Qur'an; she disbelieved and was destroyed — 7:83, 15:60, 27:57, 29:32-33)",
    "children": [
      "Two daughters (named in earlier scriptures, not in the Qur'an)"
    ],
    "quranReferences": [
      "6:86",
      "7:80-84",
      "11:70-83",
      "15:57-77",
      "21:71",
      "21:74-75",
      "22:43",
      "26:160-175",
      "27:54-58",
      "29:28-35",
      "37:133-138",
      "38:13",
      "50:13",
      "54:33-39",
      "66:10"
    ],
    "story": "Lut ﷺ was sent to the people of Sodom, who were the first to commit the abomination of homosexuality and practised highway robbery and immorality. He warned them with clarity and patience, but they rejected him and even attempted to expel him. Allah sent angels who blinded his people and destroyed their cities with a rain of stones, sparing only Lut and his daughters — except his wife, who was among the destroyed.",
    "lessons": [
      "Allah's laws regarding morality are not subject to societal consensus.",
      "Calling to good and forbidding evil is a duty, even when met with hostility.",
      "The fate of a people is sealed when they not only commit evil but rejoice in it."
    ],
    "arabicFather": "هَارَان (أَخُو إِبْرَاهِيم) عَلَى مَا رُوِيَ",
    "arabicMother": null,
    "arabicSpouse": "لَمْ تُسَمَّ فِي الْقُرْآن؛ وَقَدْ كَفَرَتْ وَهُلِكَت (7:83، 15:60، 27:57، 29:32-33)",
    "arabicChildren": [
      "ابْنَتَان (سُمِّيَتَا فِي الْكُتُبِ السَّابِقَة، لَا فِي الْقُرْآن)"
    ],
    "arabicStory": "لُوطٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى قَوْمِ سَدُوم، وَهُمْ أَوَّلُ مَنْ عَمِلَ عَمَلَ قَوْمِ لُوط، وَكَانُوا يَقْطَعُونَ السَّبِيل وَيَأْتُونَ الْفَوَاحِش. فَأَنْذَرَهُمْ بِبَيَانٍ وَصَبْر، فَكَذَّبُوهُ وَهَمُّوا بِإِخْرَاجِه. فَبَعَثَ اللَّهُ مَلَائِكَةً عَمُوا أَبْصَارَ قَوْمِهِ وَأَهْلَكُوا قُرَاهُمْ بِحِجَارَةٍ مِنْ سِجِّيل، وَنَجَّوْا لُوطًا وَبَنَاتِه — إِلَّا زَوْجَتَهُ كَانَتْ مِنَ الْهَالِكِين.",
    "arabicLessons": [
      "شَرَائِعُ اللَّهِ فِي الْأَخْلَاق لَا تَخْضَعُ لِإِجْمَاعِ الْمُجْتَمَع.",
      "الْأَمْرُ بِالْمَعْرُوفِ وَالنَّهْيُ عَنِ الْمُنْكَرِ فَرِيضَة، وَإِنْ لَقِيتْ عَدَاوَة.",
      "يُخْتَمُ عَلَى قَوْمٍ إِذَا فَعَلُوا الْمُنْكَر وَفَرِحُوا بِه."
    ],
    "spouseAr": "لَمْ تُسَمَّ فِي الْقُرْآن؛ وَقَدْ كَفَرَتْ وَهُلِكَت (7:83، 15:60، 27:57، 29:32-33)",
    "childrenAr": [
      "ابْنَتَان (سُمِّيَتَا فِي الْكُتُبِ السَّابِقَة، لَا فِي الْقُرْآن)"
    ],
    "storyAr": "لُوطٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى قَوْمِ سَدُوم، وَهُمْ أَوَّلُ مَنْ عَمِلَ عَمَلَ قَوْمِ لُوط، وَكَانُوا يَقْطَعُونَ السَّبِيل وَيَأْتُونَ الْفَوَاحِش. فَأَنْذَرَهُمْ بِبَيَانٍ وَصَبْر، فَكَذَّبُوهُ وَهَمُّوا بِإِخْرَاجِه. فَبَعَثَ اللَّهُ مَلَائِكَةً عَمُوا أَبْصَارَ قَوْمِهِ وَأَهْلَكُوا قُرَاهُمْ بِحِجَارَةٍ مِنْ سِجِّيل، وَنَجَّوْا لُوطًا وَبَنَاتِه — إِلَّا زَوْجَتَهُ كَانَتْ مِنَ الْهَالِكِين.",
    "lessonsAr": [
      "شَرَائِعُ اللَّهِ فِي الْأَخْلَاق لَا تَخْضَعُ لِإِجْمَاعِ الْمُجْتَمَع.",
      "الْأَمْرُ بِالْمَعْرُوفِ وَالنَّهْيُ عَنِ الْمُنْكَرِ فَرِيضَة، وَإِنْ لَقِيتْ عَدَاوَة.",
      "يُخْتَمُ عَلَى قَوْمٍ إِذَا فَعَلُوا الْمُنْكَر وَفَرِحُوا بِه."
    ]
  },
  "ismail": {
    "father": "Ibrahim (Abraham)",
    "mother": "Hajar (Hagar)",
    "spouse": "(a wife from the Jurhum tribe, per tradition; he married into Jurhum after they settled in Makkah)",
    "children": [
      "Twelve sons, including Qidar (Kedar) and Nabut (Nebaioth), per tradition"
    ],
    "quranReferences": [
      "2:125-129",
      "2:133",
      "2:136",
      "2:140",
      "3:84",
      "4:163",
      "6:86",
      "14:39",
      "19:54-55",
      "21:85",
      "37:101-107",
      "38:48"
    ],
    "story": "Isma'il ﷺ was the first son of Ibrahim, born to Hajar. As a child he and his mother were settled in the valley of Makkah, where the well of Zamzam sprang forth for him. When his father told him of a dream to sacrifice him, he responded with submission: 'O my father, do as you are commanded.' Allah ransomed him with a great ram, and he later helped his father raise the foundations of the Ka'bah.",
    "lessons": [
      "Honouring parents includes obeying them in righteous matters, even when difficult.",
      "Submission to Allah's decree brings honour in this life and the next.",
      "Even a young person can display the highest level of faith and trust in Allah."
    ],
    "arabicFather": "إِبْرَاهِيم",
    "arabicMother": "هَاجَر",
    "arabicSpouse": "زَوْجَةٌ مِنْ قَبِيلَةِ جُرْهُم عَلَى مَا رُوِيَ؛ بَعْدَ أَنِ اسْتَوْطَنَتْ جُرْهُم مَكَّة",
    "arabicChildren": [
      "اثْنَا عَشَرَ ابْنًا، مِنْهُمْ قِيدَار وَنَابُوت عَلَى مَا رُوِيَ"
    ],
    "arabicStory": "إِسْمَاعِيلُ عَلَيْهِ السَّلَام هُوَ بِكْرُ إِبْرَاهِيم مِنْ هَاجَر. فِي صِغَرِهِ أَسْكَنَهُ أَبُوهُ مَعَ أُمِّهِ وَادِي مَكَّة، فَفَجَرَ اللَّهُ لَهُ زَمْزَم. وَلَمَّا قَصَّ عَلَيْهِ أَبُوهُ رُؤْيَا الذَّبْح أَجَابَ مُسَلِّمًا: «يَا أَبَتِ افْعَلْ مَا تُؤْمَر». فَفَدَاهُ اللَّهُ بِكَبْشٍ عَظِيم، وَأَعَانَ أَبَاهُ بَعْدُ عَلَى رَفْعِ قَوَاعِدِ الْكَعْبَة.",
    "arabicLessons": [
      "بِرُّ الْوَالِدَيْنِ يَتَضَمَّنُ طَاعَتَهُمَا فِي الْمَعْرُوف، وَإِنْ شَقَّ.",
      "التَّسْلِيمُ لِقَضَاءِ اللَّهِ يَجْلِبُ الْكَرَامَةَ فِي الدُّنْيَا وَالْآخِرَة.",
      "قَدْ يُظْهِرُ الصَّغِيرُ مِنَ الْإِيمَانِ وَالتَّوَكُّل مَا يَعْجَزُ عَنْهُ الْكِبَار."
    ],
    "spouseAr": "زَوْجَةٌ مِنْ قَبِيلَةِ جُرْهُم عَلَى مَا رُوِيَ؛ بَعْدَ أَنِ اسْتَوْطَنَتْ جُرْهُم مَكَّة",
    "childrenAr": [
      "اثْنَا عَشَرَ ابْنًا، مِنْهُمْ قِيدَار وَنَابُوت عَلَى مَا رُوِيَ"
    ],
    "storyAr": "إِسْمَاعِيلُ عَلَيْهِ السَّلَام هُوَ بِكْرُ إِبْرَاهِيم مِنْ هَاجَر. فِي صِغَرِهِ أَسْكَنَهُ أَبُوهُ مَعَ أُمِّهِ وَادِي مَكَّة، فَفَجَرَ اللَّهُ لَهُ زَمْزَم. وَلَمَّا قَصَّ عَلَيْهِ أَبُوهُ رُؤْيَا الذَّبْح أَجَابَ مُسَلِّمًا: «يَا أَبَتِ افْعَلْ مَا تُؤْمَر». فَفَدَاهُ اللَّهُ بِكَبْشٍ عَظِيم، وَأَعَانَ أَبَاهُ بَعْدُ عَلَى رَفْعِ قَوَاعِدِ الْكَعْبَة.",
    "lessonsAr": [
      "بِرُّ الْوَالِدَيْنِ يَتَضَمَّنُ طَاعَتَهُمَا فِي الْمَعْرُوف، وَإِنْ شَقَّ.",
      "التَّسْلِيمُ لِقَضَاءِ اللَّهِ يَجْلِبُ الْكَرَامَةَ فِي الدُّنْيَا وَالْآخِرَة.",
      "قَدْ يُظْهِرُ الصَّغِيرُ مِنَ الْإِيمَانِ وَالتَّوَكُّل مَا يَعْجَزُ عَنْهُ الْكِبَار."
    ]
  },
  "ishaq": {
    "father": "Ibrahim (Abraham)",
    "mother": "Sarah",
    "spouse": "Rifqah (Rebekah), per tradition",
    "children": [
      "Yaqub (Jacob)",
      "'Isu / Al-'Is (Esau)"
    ],
    "quranReferences": [
      "2:133",
      "2:136",
      "2:140",
      "3:84",
      "4:163",
      "6:84",
      "11:71",
      "12:6",
      "12:38",
      "14:39",
      "19:49",
      "21:72",
      "29:27",
      "37:101-113",
      "38:45",
      "46:34"
    ],
    "story": "Ishaq ﷺ was the second son of Ibrahim, born to Sarah when both she and Ibrahim were old — a glad tiding from the angels. He was a prophet of Allah, described in the Qur'an as a boy of knowledge and a righteous man. From his line came Yaqub and the prophets of the Children of Israel.",
    "lessons": [
      "Allah's promise is never delayed beyond its appointed wisdom.",
      "Righteous parents are honoured with righteous offspring.",
      "A small family's sincerity can carry the light of prophethood for generations."
    ],
    "arabicFather": "إِبْرَاهِيم",
    "arabicMother": "سَارَة",
    "arabicSpouse": "رِفْقَة عَلَى مَا رُوِيَ",
    "arabicChildren": [
      "يَعْقُوب",
      "الْعِيص (إِسُو)"
    ],
    "arabicStory": "إِسْحَاقُ عَلَيْهِ السَّلَام هُوَ الِابْنُ الثَّانِي لِإِبْرَاهِيم مِنْ سَارَة، وُلِدَ وَهُمَا كَبِيرَانِ — بُشْرَى مِنَ الْمَلَائِكَة. وَهُوَ نَبِيٌّ مِنَ الْأَنْبِيَاء، وَصَفَهُ الْقُرْآنُ بِأَنَّهُ غُلَامٌ عَلِيمٌ وَرَجُلٌ صَالِح. وَمِنْ نَسْلِهِ جَاءَ يَعْقُوب وَأَنْبِيَاءُ بَنِي إِسْرَائِيل.",
    "arabicLessons": [
      "وَعْدُ اللَّهِ لَا يَتَأَخَّرُ عَنْ حِكْمَتِهِ الْمُقَدَّرَة.",
      "الْوَالِدَانِ الصَّالِحَانِ يُكْرَمَانِ بِالذُّرِّيَّةِ الصَّالِحَة.",
      "إِخْلَاصُ بَيْتٍ صَغِيرٍ قَدْ يَحْمِلُ نُورَ النُّبُوَّةِ أَجْيَالًا."
    ],
    "spouseAr": "رِفْقَة عَلَى مَا رُوِيَ",
    "childrenAr": [
      "يَعْقُوب",
      "الْعِيص (إِسُو)"
    ],
    "storyAr": "إِسْحَاقُ عَلَيْهِ السَّلَام هُوَ الِابْنُ الثَّانِي لِإِبْرَاهِيم مِنْ سَارَة، وُلِدَ وَهُمَا كَبِيرَانِ — بُشْرَى مِنَ الْمَلَائِكَة. وَهُوَ نَبِيٌّ مِنَ الْأَنْبِيَاء، وَصَفَهُ الْقُرْآنُ بِأَنَّهُ غُلَامٌ عَلِيمٌ وَرَجُلٌ صَالِح. وَمِنْ نَسْلِهِ جَاءَ يَعْقُوب وَأَنْبِيَاءُ بَنِي إِسْرَائِيل.",
    "lessonsAr": [
      "وَعْدُ اللَّهِ لَا يَتَأَخَّرُ عَنْ حِكْمَتِهِ الْمُقَدَّرَة.",
      "الْوَالِدَانِ الصَّالِحَانِ يُكْرَمَانِ بِالذُّرِّيَّةِ الصَّالِحَة.",
      "إِخْلَاصُ بَيْتٍ صَغِيرٍ قَدْ يَحْمِلُ نُورَ النُّبُوَّةِ أَجْيَالًا."
    ]
  },
  "yaqub": {
    "father": "Ishaq (Isaac)",
    "mother": "Rifqah (Rebekah), per tradition",
    "spouse": "Rahil (Rachel) & Layya (Leah)",
    "children": [
      "Twelve sons — the tribes of the Children of Israel — including Yusuf, Binyamin, Yahuda (Judah), Levi, and others"
    ],
    "quranReferences": [
      "2:132-133",
      "2:136",
      "2:140",
      "3:84",
      "4:163",
      "6:84",
      "11:71",
      "12:4-18",
      "12:64-67",
      "12:83-87",
      "12:93-98",
      "12:100-101",
      "19:6",
      "21:72",
      "29:27",
      "38:45"
    ],
    "story": "Yaqub ﷺ, also known as Isra'il, was a prophet and the father of the twelve tribes. He endured the long separation from his beloved son Yusuf with immense patience, his eyes whitening with grief, until Allah reunited them in Egypt. On his deathbed he advised his sons to hold fast to the worship of Allah alone.",
    "lessons": [
      "Patience through grief is the station of the prophets — beautiful patience.",
      "A father's du'a for his children is powerful; Yaqub never ceased hoping in Allah.",
      "Hold fast to tawhid until the end — Yaqub's dying counsel was pure faith."
    ],
    "arabicFather": "إِسْحَاق",
    "arabicMother": "رِفْقَة عَلَى مَا رُوِيَ",
    "arabicSpouse": "رَاحِيل وَلَيَّة",
    "arabicChildren": [
      "اثْنَا عَشَرَ ابْنًا — أَسْبَاطُ بَنِي إِسْرَائِيل — مِنْهُمْ يُوسُف، بَنْيَامِين، يَهُوذَا، لَاوِي، وَغَيْرُهُمْ"
    ],
    "arabicStory": "يَعْقُوبُ عَلَيْهِ السَّلَام، وَيُعْرَفُ بِإِسْرَائِيل، نَبِيٌّ وَأَبُو الْأَسْبَاطِ الِاثْنَيْ عَشَر. صَبَرَ عَلَى فِرَاقِ ابْنِهِ الْحَبِيبِ يُوسُف صَبْرًا جَمِيلًا، فَابْيَضَّتْ عَيْنَاهُ مِنَ الْحُزْن، حَتَّى جَمَعَ اللَّهُ شَمْلَهُمَا فِي مِصْر. وَأَوْصَى عِنْدَ مَوْتِهِ بَنِيهِ بِالْعَمَلِ بِالتَّوْحِيد وَعِبَادَةِ اللَّه وَحْدَه.",
    "arabicLessons": [
      "الصَّبْرُ عَلَى الْمُصِيبَةِ مَنْزِلَةُ الْأَنْبِيَاء — فَهُوَ الصَّبْرُ الْجَمِيل.",
      "دَعْوَةُ الْأَبِ لِوَلَدِهِ عَظِيمَةُ الْأَثَر؛ وَلَمْ يَزَلْ يَعْقُوب يَرْجُو رَحْمَةَ اللَّه.",
      "الْعَمَلُ بِالتَّوْحِيد إِلَى آخِرِ الْعُمُر — كَانَتْ وَصِيَّةُ يَعْقُوب عِنْدَ مَوْتِهِ إِيمَانًا خَالِصًا."
    ],
    "spouseAr": "رَاحِيل وَلَيَّة",
    "childrenAr": [
      "اثْنَا عَشَرَ ابْنًا — أَسْبَاطُ بَنِي إِسْرَائِيل — مِنْهُمْ يُوسُف، بَنْيَامِين، يَهُوذَا، لَاوِي، وَغَيْرُهُمْ"
    ],
    "storyAr": "يَعْقُوبُ عَلَيْهِ السَّلَام، وَيُعْرَفُ بِإِسْرَائِيل، نَبِيٌّ وَأَبُو الْأَسْبَاطِ الِاثْنَيْ عَشَر. صَبَرَ عَلَى فِرَاقِ ابْنِهِ الْحَبِيبِ يُوسُف صَبْرًا جَمِيلًا، فَابْيَضَّتْ عَيْنَاهُ مِنَ الْحُزْن، حَتَّى جَمَعَ اللَّهُ شَمْلَهُمَا فِي مِصْر. وَأَوْصَى عِنْدَ مَوْتِهِ بَنِيهِ بِالْعَمَلِ بِالتَّوْحِيد وَعِبَادَةِ اللَّه وَحْدَه.",
    "lessonsAr": [
      "الصَّبْرُ عَلَى الْمُصِيبَةِ مَنْزِلَةُ الْأَنْبِيَاء — فَهُوَ الصَّبْرُ الْجَمِيل.",
      "دَعْوَةُ الْأَبِ لِوَلَدِهِ عَظِيمَةُ الْأَثَر؛ وَلَمْ يَزَلْ يَعْقُوب يَرْجُو رَحْمَةَ اللَّه.",
      "الْعَمَلُ بِالتَّوْحِيد إِلَى آخِرِ الْعُمُر — كَانَتْ وَصِيَّةُ يَعْقُوب عِنْدَ مَوْتِهِ إِيمَانًا خَالِصًا."
    ]
  },
  "yusuf": {
    "father": "Yaqub (Jacob)",
    "mother": "Rahil (Rachel), per tradition",
    "spouse": "Asinat (per tradition; she repented and married him after she had falsely accused him)",
    "children": [
      "Ifra'im (Ephraim) & Manshi (Manasseh), per tradition"
    ],
    "quranReferences": [
      "6:84",
      "12:1-101",
      "40:34"
    ],
    "story": "Yusuf ﷺ was the son of Yaqub. As a boy he was cast into a well by his brothers, sold into slavery in Egypt, falsely accused, and imprisoned for years — all while maintaining his purity, worship, and trust in Allah. Allah elevated him from prison to the position of the minister of finance of Egypt, and he forgave his brothers and reunited with his father in one of the most moving stories in the Qur'an.",
    "lessons": [
      "Temptation is resisted by remembering Allah — 'I seek refuge in Allah' was Yusuf's shield.",
      "A trial may be the doorway to a greater good that is still hidden.",
      "Forgiveness of those who wronged you, after Allah has raised you, is the character of prophets."
    ],
    "arabicFather": "يَعْقُوب",
    "arabicMother": "رَاحِيل عَلَى مَا رُوِيَ",
    "arabicSpouse": "آسِنَات عَلَى مَا رُوِيَ؛ تَابَتْ وَتَزَوَّجَهَا بَعْدَ أَنْ كَادَتْ بِهِ",
    "arabicChildren": [
      "أَفْرَايِم وَمَنْشِي عَلَى مَا رُوِيَ"
    ],
    "arabicStory": "يُوسُفُ عَلَيْهِ السَّلَام ابْنُ يَعْقُوب. فِي صِبَاهُ أَلْقَاهُ إِخْوَتُهُ فِي الْجُبّ، وَبِيعَ بِمِصْر، وَكُذِبَ عَلَيْه، وَسُجِنَ سِنِين — كُلُّ ذَلِكَ وَهُوَ حَافِظٌ لِطَهَارَتِهِ وَعِبَادَتِهِ وَثِقَتِهِ بِاللَّه. فَرَفَعَهُ اللَّهُ مِنَ السِّجْنِ إِلَى عَزِيزِ مِصْر، فَعَفَا عَنْ إِخْوَتِهِ وَاجْتَمَعَ بِأَبِيهِ فِي أَحَدِّ قِصَصِ الْقُرْآنِ رِقَّة.",
    "arabicLessons": [
      "تُذْكَرُ اللَّهُ عِنْدَ الْفِتْنَة — فَكَانَ «أَعُوذُ بِاللَّه» دِرْعَ يُوسُف.",
      "قَدْ تَكُونُ الْمِحْنَةُ طَرِيقًا إِلَى خَيْرٍ أَعْظَمَ مَا زَالَ مَخْفِيًّا.",
      "الْعَفْوُ عَمَّنْ ظَلَمَكَ، بَعْدَ أَنْ أَعَزَّكَ اللَّه، خُلُقُ الْأَنْبِيَاء."
    ],
    "spouseAr": "آسِنَات عَلَى مَا رُوِيَ؛ تَابَتْ وَتَزَوَّجَهَا بَعْدَ أَنْ كَادَتْ بِهِ",
    "childrenAr": [
      "أَفْرَايِم وَمَنْشِي عَلَى مَا رُوِيَ"
    ],
    "storyAr": "يُوسُفُ عَلَيْهِ السَّلَام ابْنُ يَعْقُوب. فِي صِبَاهُ أَلْقَاهُ إِخْوَتُهُ فِي الْجُبّ، وَبِيعَ بِمِصْر، وَكُذِبَ عَلَيْه، وَسُجِنَ سِنِين — كُلُّ ذَلِكَ وَهُوَ حَافِظٌ لِطَهَارَتِهِ وَعِبَادَتِهِ وَثِقَتِهِ بِاللَّه. فَرَفَعَهُ اللَّهُ مِنَ السِّجْنِ إِلَى عَزِيزِ مِصْر، فَعَفَا عَنْ إِخْوَتِهِ وَاجْتَمَعَ بِأَبِيهِ فِي أَحَدِّ قِصَصِ الْقُرْآنِ رِقَّة.",
    "lessonsAr": [
      "تُذْكَرُ اللَّهُ عِنْدَ الْفِتْنَة — فَكَانَ «أَعُوذُ بِاللَّه» دِرْعَ يُوسُف.",
      "قَدْ تَكُونُ الْمِحْنَةُ طَرِيقًا إِلَى خَيْرٍ أَعْظَمَ مَا زَالَ مَخْفِيًّا.",
      "الْعَفْوُ عَمَّنْ ظَلَمَكَ، بَعْدَ أَنْ أَعَزَّكَ اللَّه، خُلُقُ الْأَنْبِيَاء."
    ]
  },
  "shuayb": {
    "father": "Descendant of Ibrahim through his son Madyan (Midyan) by Qantura/Keturah, per tradition",
    "mother": null,
    "spouse": null,
    "children": [
      "Two daughters (one of whom married Musa), per tradition"
    ],
    "quranReferences": [
      "7:85-93",
      "11:84-95",
      "15:78-79",
      "26:176-191",
      "29:36-37",
      "38:13",
      "50:14"
    ],
    "story": "Shu'ayb ﷺ was sent to the people of Madyan, who were corrupt merchants, fraudulent in trade, and deniers of Allah. He called them to worship Allah alone, give full measure and weight, and not defraud people in their dealings. They rejected him, and a mighty blast seized them, leaving them lying dead in their homes. He is also associated with the Companions of the Wood (Ashab al-Aykah), who were likewise destroyed.",
    "lessons": [
      "Honesty in trade and dealings is a religious duty, not merely a worldly courtesy.",
      "Economic injustice is a sin Allah destroys nations for.",
      "A prophet's grief over his people's rejection is a sign of his mercy, not his weakness."
    ],
    "arabicFather": "مِنْ ذُرِّيَّةِ إِبْرَاهِيم عَبْرَ ابْنِهِ مَدْيَن، مِنْ قَنْطُرَ، عَلَى مَا رُوِيَ",
    "arabicMother": null,
    "arabicSpouse": null,
    "arabicChildren": [
      "ابْنَتَان (تَزَوَّجَ إِحْدَاهُمَا مُوسَى) عَلَى مَا رُوِيَ"
    ],
    "arabicStory": "شُعَيْبٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى أَصْحَابِ مَدْيَن — تُجَّارٍ فَاسِدِين يَبْخَسُونَ الْكَيْلَ وَالْمِيزَان وَيُكَذِّبُونَ بِاللَّه. دَعَاهُمْ إِلَى عِبَادَةِ اللَّه وَحْدَه، وَإِيتَاءِ الْكَيْلِ وَالْمِيزَان، وَتَرْكِ تَبْخِيسِ النَّاسِ أَمْوَالَهُم. فَكَذَّبُوهُ، فَأَخَذَتْهُمُ الرَّجْفَة فَأَصْبَحُوا فِي دِيَارِهِمْ جَاثِمِين. وَيُذْكَرُ مَعَ أَصْحَابِ الْأَيْكَة، وَقَدْ أُهْلِكُوا كَذَلِك.",
    "arabicLessons": [
      "الصِّدْقُ فِي التِّجَارَةِ وَالْمُعَامَلَاتِ فَرِيضَةٌ شَرْعِيَّة، لَا مُجَرَّدُ مُجَامَلَة.",
      "الظُّلْمُ الِاقْتِصَادِيُّ ذَنْبٌ يُهْلِكُ اللَّهُ بِهِ الْأُمَم.",
      "حَزَنُ النَّبِيِّ عَلَى رَدِّ قَوْمِهِ رَحْمَةٌ بِهِمْ لَا ضَعْفٌ فِيه."
    ],
    "spouseAr": null,
    "childrenAr": [
      "ابْنَتَان (تَزَوَّجَ إِحْدَاهُمَا مُوسَى) عَلَى مَا رُوِيَ"
    ],
    "storyAr": "شُعَيْبٌ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى أَصْحَابِ مَدْيَن — تُجَّارٍ فَاسِدِين يَبْخَسُونَ الْكَيْلَ وَالْمِيزَان وَيُكَذِّبُونَ بِاللَّه. دَعَاهُمْ إِلَى عِبَادَةِ اللَّه وَحْدَه، وَإِيتَاءِ الْكَيْلِ وَالْمِيزَان، وَتَرْكِ تَبْخِيسِ النَّاسِ أَمْوَالَهُم. فَكَذَّبُوهُ، فَأَخَذَتْهُمُ الرَّجْفَة فَأَصْبَحُوا فِي دِيَارِهِمْ جَاثِمِين. وَيُذْكَرُ مَعَ أَصْحَابِ الْأَيْكَة، وَقَدْ أُهْلِكُوا كَذَلِك.",
    "lessonsAr": [
      "الصِّدْقُ فِي التِّجَارَةِ وَالْمُعَامَلَاتِ فَرِيضَةٌ شَرْعِيَّة، لَا مُجَرَّدُ مُجَامَلَة.",
      "الظُّلْمُ الِاقْتِصَادِيُّ ذَنْبٌ يُهْلِكُ اللَّهُ بِهِ الْأُمَم.",
      "حَزَنُ النَّبِيِّ عَلَى رَدِّ قَوْمِهِ رَحْمَةٌ بِهِمْ لَا ضَعْفٌ فِيه."
    ]
  },
  "musa": {
    "father": "Imran (Amram)",
    "mother": "(Unnamed in the Qur'an — described in 20:38, 28:7-13; Yukabed/Yokhebed in tradition)",
    "spouse": "Saffura (daughter of Shu'ayb, per tradition)",
    "children": [
      "Two sons (Gershom & Eliezer, per tradition)"
    ],
    "quranReferences": [
      "2:40-74",
      "2:87",
      "2:92-98",
      "2:108-109",
      "2:246-251",
      "3:84",
      "4:153-164",
      "5:20-26",
      "6:84",
      "6:154",
      "7:103-171",
      "10:75-93",
      "11:17",
      "11:96-99",
      "14:5-8",
      "17:2-3",
      "17:101-104",
      "18:60-82",
      "19:51-53",
      "20:9-98",
      "21:48",
      "23:45-50",
      "25:35",
      "26:10-68",
      "27:7-14",
      "28:1-43",
      "28:76-82",
      "29:39-40",
      "32:23",
      "33:7",
      "37:114-122",
      "40:23-46",
      "40:53-55",
      "41:45",
      "43:46-56",
      "44:17-33",
      "46:12",
      "46:30",
      "51:38-40",
      "53:36",
      "61:5",
      "69:9",
      "79:15-26"
    ],
    "story": "Musa ﷺ was sent to Pharaoh (Fir'awn), who claimed divinity and enslaved the Children of Israel. Allah saved Musa as a baby from Pharaoh's sword, raised him in Pharaoh's own house, and later sent him with his brother Harun as a support. He confronted Pharaoh with clear signs, parted the sea for the believers, and received the Tawrah directly from Allah on Mount Sinai.",
    "lessons": [
      "Trust Allah's promise even when the enemy is far stronger; the sea split for His believer.",
      "A prophet who spoke directly with Allah remained humble — let no servant be arrogant.",
      "Patience with a difficult community is part of prophetic character and leadership."
    ],
    "arabicFather": "عِمْرَان",
    "arabicMother": "لَمْ تُسَمَّ فِي الْقُرْآن — مَذْكُورَةٌ فِي 20:38، 28:7-13؛ وَيُسَمِّيهَا بَعْضُ الْأَثَرِ يُوكَابَد",
    "arabicSpouse": "صَفُّورَا (ابْنَةُ شُعَيْب) عَلَى مَا رُوِيَ",
    "arabicChildren": [
      "ابْنَان (جَرْشُوم وَأَلِيعَزَر) عَلَى مَا رُوِيَ"
    ],
    "arabicStory": "مُوسَى عَلَيْهِ السَّلَام بُعِثَ إِلَى فِرْعَوْن الَّذِي ادَّعَى الْأُلُوهِيَّةَ وَاسْتَعْبَدَ بَنِي إِسْرَائِيل. نَجَّاهُ اللَّهُ صَغِيرًا مِنْ سَيْفِ فِرْعَوْن وَرَبَّاهُ فِي بَيْتِه، ثُمَّ أَرْسَلَهُ مَعَ أَخِيهِ هَارُون سَنَدًا. فَوَاجَهَ فِرْعَوْن بِالْآيَاتِ الْبَيِّنَات، وَشَقَّ لِلْمُؤْمِنِينَ الْبَحْر، وَتَلَقَّى التَّوْرَاةَ مِنَ اللَّهِ مُبَاشَرَةً عَلَى طُورِ سَيْنَاء.",
    "arabicLessons": [
      "تَوَكَّلْ عَلَى وَعْدِ اللَّهِ وَإِنْ قَوِيَ الْعَدُوّ؛ فَقَدْ شُقَّ الْبَحْرُ لِلْمُؤْمِن.",
      "نَبِيٌّ كَلَّمَهُ اللَّهُ بِقُرْبٍ بَقِيَ مُتَوَاضِعًا — فَلَا يَتَكَبَّرَنَّ عَبْد.",
      "الصَّبْرُ عَلَى جَمَاعَةٍ صَعْبَةٍ جُزْءٌ مِنْ خُلُقِ النُّبُوَّةِ وَالْقِيَادَة."
    ],
    "spouseAr": "صَفُّورَا (ابْنَةُ شُعَيْب) عَلَى مَا رُوِيَ",
    "childrenAr": [
      "ابْنَان (جَرْشُوم وَأَلِيعَزَر) عَلَى مَا رُوِيَ"
    ],
    "storyAr": "مُوسَى عَلَيْهِ السَّلَام بُعِثَ إِلَى فِرْعَوْن الَّذِي ادَّعَى الْأُلُوهِيَّةَ وَاسْتَعْبَدَ بَنِي إِسْرَائِيل. نَجَّاهُ اللَّهُ صَغِيرًا مِنْ سَيْفِ فِرْعَوْن وَرَبَّاهُ فِي بَيْتِه، ثُمَّ أَرْسَلَهُ مَعَ أَخِيهِ هَارُون سَنَدًا. فَوَاجَهَ فِرْعَوْن بِالْآيَاتِ الْبَيِّنَات، وَشَقَّ لِلْمُؤْمِنِينَ الْبَحْر، وَتَلَقَّى التَّوْرَاةَ مِنَ اللَّهِ مُبَاشَرَةً عَلَى طُورِ سَيْنَاء.",
    "lessonsAr": [
      "تَوَكَّلْ عَلَى وَعْدِ اللَّهِ وَإِنْ قَوِيَ الْعَدُوّ؛ فَقَدْ شُقَّ الْبَحْرُ لِلْمُؤْمِن.",
      "نَبِيٌّ كَلَّمَهُ اللَّهُ بِقُرْبٍ بَقِيَ مُتَوَاضِعًا — فَلَا يَتَكَبَّرَنَّ عَبْد.",
      "الصَّبْرُ عَلَى جَمَاعَةٍ صَعْبَةٍ جُزْءٌ مِنْ خُلُقِ النُّبُوَّةِ وَالْقِيَادَة."
    ]
  },
  "harun": {
    "father": "Imran (Amram)",
    "mother": "(Same as Musa — Yukabed/Yokhebed, per tradition)",
    "spouse": null,
    "children": [],
    "quranReferences": [
      "7:122",
      "10:75",
      "19:28",
      "19:53",
      "20:30-32",
      "21:48",
      "23:45",
      "25:35",
      "26:13",
      "26:48",
      "28:34",
      "33:7",
      "37:114-122"
    ],
    "story": "Harun ﷺ was the elder brother of Musa and a prophet sent alongside him. When Musa was commanded to go to Pharaoh, he asked Allah to strengthen him with Harun, who was more eloquent in speech. Harun supported Musa throughout his mission and shared in the delivery of the message to Pharaoh and the Children of Israel.",
    "lessons": [
      "Supporting your brother in righteousness is a form of worship Allah grants upon request.",
      "Different gifts — eloquence, courage, knowledge — work together in the service of Allah.",
      "Loyalty to the truth, even when your community worships a calf in your absence, is the test of a leader."
    ],
    "arabicFather": "عِمْرَان",
    "arabicMother": "كَأُمِّ مُوسَى — يُوكَابَد عَلَى مَا رُوِيَ",
    "arabicSpouse": null,
    "arabicChildren": [],
    "arabicStory": "هَارُونُ عَلَيْهِ السَّلَام أَخُو مُوسَى الْأَكْبَر، نَبِيٌّ أُرْسِلَ مَعَهُ. وَلَمَّا أُمِرَ مُوسَى بِالذَّهَابِ إِلَى فِرْعَوْن، سَأَلَ رَبَّهُ أَنْ يُشَدِّدَ أَزْرَهُ بِهَارُون لِأَنَّهُ أَفْصَحُ لِسَانًا. فَأَعَانَهُ طَوَالَ رِسَالَتِه وَشَارَكَهُ تَبْلِيغَ الرِّسَالَةِ إِلَى فِرْعَوْن وَبَنِي إِسْرَائِيل.",
    "arabicLessons": [
      "نُصْرَةُ الْأَخِ فِي الْخَيْرِ قُرْبَةٌ يَرْزُقُهَا اللَّهُ لِمَنْ سَأَل.",
      "مَوَاهِبُ مُخْتَلِفَة — فَصَاحَة، شَجَاعَة، عِلْم — تَتَكَامَلُ فِي خِدْمَةِ اللَّه.",
      "الْوَفَاءُ لِلْحَقّ، وَإِنْ عَبَدَ قَوْمُكَ الْعِجْلَ فِي غَيْبَتِك، هُوَ مِحْنَةُ الْقَائِد."
    ],
    "spouseAr": null,
    "childrenAr": [],
    "storyAr": "هَارُونُ عَلَيْهِ السَّلَام أَخُو مُوسَى الْأَكْبَر، نَبِيٌّ أُرْسِلَ مَعَهُ. وَلَمَّا أُمِرَ مُوسَى بِالذَّهَابِ إِلَى فِرْعَوْن، سَأَلَ رَبَّهُ أَنْ يُشَدِّدَ أَزْرَهُ بِهَارُون لِأَنَّهُ أَفْصَحُ لِسَانًا. فَأَعَانَهُ طَوَالَ رِسَالَتِه وَشَارَكَهُ تَبْلِيغَ الرِّسَالَةِ إِلَى فِرْعَوْن وَبَنِي إِسْرَائِيل.",
    "lessonsAr": [
      "نُصْرَةُ الْأَخِ فِي الْخَيْرِ قُرْبَةٌ يَرْزُقُهَا اللَّهُ لِمَنْ سَأَل.",
      "مَوَاهِبُ مُخْتَلِفَة — فَصَاحَة، شَجَاعَة، عِلْم — تَتَكَامَلُ فِي خِدْمَةِ اللَّه.",
      "الْوَفَاءُ لِلْحَقّ، وَإِنْ عَبَدَ قَوْمُكَ الْعِجْلَ فِي غَيْبَتِك، هُوَ مِحْنَةُ الْقَائِد."
    ]
  },
  "dawud": {
    "father": "Ishai (Jesse) — descendant of Yaqub through Yahuda (Judah), per earlier scriptures",
    "mother": null,
    "spouse": "(Multiple wives; the Qur'an mentions the story of the litigant who came to him regarding a wife — 38:21-26)",
    "children": [
      "Sulayman (Solomon)",
      "and other sons (Absalom, Adonijah, etc., per tradition)"
    ],
    "quranReferences": [
      "2:251",
      "4:163",
      "5:78",
      "6:84",
      "17:55",
      "21:78-80",
      "27:15-16",
      "34:10-11",
      "38:17-26"
    ],
    "story": "Dawud ﷺ was a prophet, king, and recipient of the Zabur (Psalms). As a young man he defeated the giant Jalut (Goliath) with a stone and a sling by Allah's permission. Allah gave him a beautiful recitation — the mountains and birds joined him in glorifying Allah — and granted him wisdom, justice, and the working of iron for armour.",
    "lessons": [
      "Strength is not in the body but in reliance on Allah — a small stone felled a giant.",
      "Worship softens the heart; even kings should weep in prayer and recitation.",
      "Justice in judgement is a sacred trust, and Allah tests rulers with it severely."
    ],
    "arabicFather": "يَشَّاي — مِنْ ذُرِّيَّةِ يَعْقُوب عَبْرَ يَهُوذَا، عَلَى مَا فِي الْكُتُبِ السَّابِقَة",
    "arabicMother": null,
    "arabicSpouse": "نِسَاءٌ كَثِيرَات؛ وَالْقُرْآن يَذْكُرُ قِصَّةَ الْخَصْمِ الَّذِي وَافَاهُ فِي أَمْرِ زَوْجَة (38:21-26)",
    "arabicChildren": [
      "سُلَيْمَان",
      "وَأَبْنَاءٌ آخَرُونَ (أَبْشَالُوم، أَدُونِيَّا، وَغَيْرُهُمْ عَلَى مَا رُوِيَ)"
    ],
    "arabicStory": "دَاوُودُ عَلَيْهِ السَّلَام نَبِيٌّ وَمَلِكٌ صَاحِبُ الزَّبُور. فِي شَبَابِهِ قَتَلَ الْجَبَّارَ جَالُوت بِحَجَرٍ وَمِقْلَاع بِإِذْنِ اللَّه. وَآتَاهُ اللَّهُ تِلَاوَةً حَسَنَة — فَكَانَتِ الْجِبَالُ وَالطَّيْرُ تُسَبِّحُ مَعَهُ — وَآتَاهُ الْحِكْمَةَ وَالْعَدْلَ وَصِنَاعَةَ الدِّرْع مِنَ الْحَدِيد.",
    "arabicLessons": [
      "الْقُوَّةُ فِي التَّوَكُّل لَا فِي الْجَسَد — فَحَجَرٌ صَغِيرٌ قَتَلَ جَبَّارًا.",
      "الْعِبَادَةُ تُرَقِّقُ الْقَلْب؛ وَإِنَّ الْمُلُوكَ لَيَبْكُونَ فِي الصَّلَاةِ وَالتِّلَاوَة.",
      "الْعَدْلُ فِي الْحُكْمِ أَمَانَةٌ مُقَدَّسَة، يَخْتَبِرُ اللَّهُ بِهَا الْحُكَّامَ اخْتِبَارًا شَدِيدًا."
    ],
    "spouseAr": "نِسَاءٌ كَثِيرَات؛ وَالْقُرْآن يَذْكُرُ قِصَّةَ الْخَصْمِ الَّذِي وَافَاهُ فِي أَمْرِ زَوْجَة (38:21-26)",
    "childrenAr": [
      "سُلَيْمَان",
      "وَأَبْنَاءٌ آخَرُونَ (أَبْشَالُوم، أَدُونِيَّا، وَغَيْرُهُمْ عَلَى مَا رُوِيَ)"
    ],
    "storyAr": "دَاوُودُ عَلَيْهِ السَّلَام نَبِيٌّ وَمَلِكٌ صَاحِبُ الزَّبُور. فِي شَبَابِهِ قَتَلَ الْجَبَّارَ جَالُوت بِحَجَرٍ وَمِقْلَاع بِإِذْنِ اللَّه. وَآتَاهُ اللَّهُ تِلَاوَةً حَسَنَة — فَكَانَتِ الْجِبَالُ وَالطَّيْرُ تُسَبِّحُ مَعَهُ — وَآتَاهُ الْحِكْمَةَ وَالْعَدْلَ وَصِنَاعَةَ الدِّرْع مِنَ الْحَدِيد.",
    "lessonsAr": [
      "الْقُوَّةُ فِي التَّوَكُّل لَا فِي الْجَسَد — فَحَجَرٌ صَغِيرٌ قَتَلَ جَبَّارًا.",
      "الْعِبَادَةُ تُرَقِّقُ الْقَلْب؛ وَإِنَّ الْمُلُوكَ لَيَبْكُونَ فِي الصَّلَاةِ وَالتِّلَاوَة.",
      "الْعَدْلُ فِي الْحُكْمِ أَمَانَةٌ مُقَدَّسَة، يَخْتَبِرُ اللَّهُ بِهَا الْحُكَّامَ اخْتِبَارًا شَدِيدًا."
    ]
  },
  "sulayman": {
    "father": "Dawud (David)",
    "mother": null,
    "spouse": "(Multiple wives; the Qur'an mentions his interaction with the Queen of Saba, who later accepted Islam — 27:22-44)",
    "children": [
      "Rehabeam (Reh'a'am, per tradition)"
    ],
    "quranReferences": [
      "2:102",
      "4:163",
      "6:84",
      "17:17",
      "21:78-82",
      "27:15-44",
      "34:12-14",
      "38:30-40"
    ],
    "story": "Sulayman ﷺ was the son of Dawud and inherited both prophethood and kingship. Allah gave him a kingdom the like of which no one after him would have: the wind was made subservient to him, the jinn worked for him, and he understood the speech of birds and animals. He judged with wisdom, called the Queen of Saba to Islam, and yet remained humble, turning to Allah in gratitude at every blessing.",
    "lessons": [
      "Gratitude preserves blessings; arrogance can strip them away in an instant.",
      "Knowledge and power are tests — they will be asked about on the Day of Judgement.",
      "True worship is to use every gift — even dominion — in the service of Allah and His creation."
    ],
    "arabicFather": "دَاوُود",
    "arabicMother": null,
    "arabicSpouse": "نِسَاءٌ كَثِيرَات؛ وَالْقُرْآن يَذْكُرُ مُعَامَلَتَهُ مَعَ مَلِكَةِ سَبَأ الَّتِي أَسْلَمَتْ بَعْدَ ذَلِك (27:22-44)",
    "arabicChildren": [
      "رَحْبَعَام عَلَى مَا رُوِيَ"
    ],
    "arabicStory": "سُلَيْمَانُ عَلَيْهِ السَّلَام ابْنُ دَاوُود، وَرِثَ النُّبُوَّةَ وَالْمُلْك. آتَاهُ اللَّهُ مُلْكًا لَا يَنْبَغِي لِأَحَدٍ مِنْ بَعْدِه: فَسُخِّرَ لَهُ الرِّيح، وَعَمِلَ لَهُ الْجِنّ، وَفَهِمَ مَنْطِقَ الطَّيْرِ وَالْحَيَوَان. وَحَكَمَ بِالْحِكْمَة، وَدَعَا مَلِكَةَ سَبَأ إِلَى الْإِسْلَام، ثُمَّ بَقِيَ خَاضِعًا لِلَّه شَاكِرًا عِنْدَ كُلِّ نِعْمَة.",
    "arabicLessons": [
      "الشُّكْرُ يَحْفَظُ النِّعَم؛ وَالْكِبْرُ يَنْزِعُهَا فِي لَحْظَة.",
      "الْعِلْمُ وَالسُّلْطَةُ اخْتِبَار — يُسْأَلُ عَنْهُمَا يَوْمَ الْقِيَامَة.",
      "الْعِبَادَةُ الْحَقَّةُ هِيَ تَوْجِيهُ كُلِّ نِعْمَة — حَتَّى السُّلْطَان — فِي خِدْمَةِ اللَّهِ وَخَلْقِه."
    ],
    "spouseAr": "نِسَاءٌ كَثِيرَات؛ وَالْقُرْآن يَذْكُرُ مُعَامَلَتَهُ مَعَ مَلِكَةِ سَبَأ الَّتِي أَسْلَمَتْ بَعْدَ ذَلِك (27:22-44)",
    "childrenAr": [
      "رَحْبَعَام عَلَى مَا رُوِيَ"
    ],
    "storyAr": "سُلَيْمَانُ عَلَيْهِ السَّلَام ابْنُ دَاوُود، وَرِثَ النُّبُوَّةَ وَالْمُلْك. آتَاهُ اللَّهُ مُلْكًا لَا يَنْبَغِي لِأَحَدٍ مِنْ بَعْدِه: فَسُخِّرَ لَهُ الرِّيح، وَعَمِلَ لَهُ الْجِنّ، وَفَهِمَ مَنْطِقَ الطَّيْرِ وَالْحَيَوَان. وَحَكَمَ بِالْحِكْمَة، وَدَعَا مَلِكَةَ سَبَأ إِلَى الْإِسْلَام، ثُمَّ بَقِيَ خَاضِعًا لِلَّه شَاكِرًا عِنْدَ كُلِّ نِعْمَة.",
    "lessonsAr": [
      "الشُّكْرُ يَحْفَظُ النِّعَم؛ وَالْكِبْرُ يَنْزِعُهَا فِي لَحْظَة.",
      "الْعِلْمُ وَالسُّلْطَةُ اخْتِبَار — يُسْأَلُ عَنْهُمَا يَوْمَ الْقِيَامَة.",
      "الْعِبَادَةُ الْحَقَّةُ هِيَ تَوْجِيهُ كُلِّ نِعْمَة — حَتَّى السُّلْطَان — فِي خِدْمَةِ اللَّهِ وَخَلْقِه."
    ]
  },
  "ayyub": {
    "father": "(Debated; some name him Amos/Mose, a descendant of Ibrahim through Ishaq — and through Esau/Al-'Is in some traditions)",
    "mother": null,
    "spouse": "Rahmah (per tradition; some say a daughter of Yusuf or of Ephraim)",
    "children": [
      "His children were taken then restored/doubled by Allah (Qur'an 38:43)"
    ],
    "quranReferences": [
      "4:163",
      "6:84",
      "21:83-84",
      "38:41-44"
    ],
    "story": "Ayyub ﷺ was a wealthy prophet blessed with family, land, and health — then tested with the loss of all of it. His body was covered with sores, his family scattered, his wealth gone, until only his wife remained by his side. He bore years of illness with patience, calling upon Allah: 'Indeed, adversity has touched me, and You are the Most Merciful of the merciful.' Allah restored his health, his family, and doubled his wealth.",
    "lessons": [
      "The greatest test of faith is suffering — and the greatest rank is given to the patient.",
      "Complaining to Allah is worship; complaining about Allah is ingratitude.",
      "Relief is certain for the patient; Allah's mercy is near, even in the longest night."
    ],
    "arabicFather": "مُخْتَلَفٌ فِيه؛ وَقِيلَ إِنَّهُ آمُوس/مُوسَى، مِنْ ذُرِّيَّةِ إِبْرَاهِيم عَبْرَ إِسْحَاق — وَعَبْرَ الْعِيص فِي بَعْضِ الرِّوَايَات",
    "arabicMother": null,
    "arabicSpouse": "رَحْمَة عَلَى مَا رُوِيَ؛ وَقِيلَ بِنْتُ يُوسُف أَوْ بِنْتُ أَفْرَايِم",
    "arabicChildren": [
      "أُخِذَ أَوْلَادُهُ ثُمَّ رَدَّهُمُ اللَّهُ عَلَيْهِ وَضَاعَفَهُم (الْقُرْآن 38:43)"
    ],
    "arabicStory": "أَيُّوبُ عَلَيْهِ السَّلَام نَبِيٌّ غَنِيٌّ أُوتِيَ أَهْلًا وَمَالًا وَصِحَّة — ثُمَّ ابْتُلِيَ بِفَقْدِ ذَلِكَ كُلِّه. فَاسْتَوْعَبَ جَسَدَهُ السَّقَم، وَتَشَتَّتَ أَهْلُه، وَذَهَبَ مَالُه، حَتَّى لَمْ يَبْقَ مَعَهُ إِلَّا زَوْجَتُه. صَبَرَ سِنِينَ عَلَى الْمَرَض يُنَاجِي رَبَّه: «أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِين». فَرَدَّ اللَّهُ عَلَيْهِ صِحَّتَهُ وَأَهْلَهُ وَضَاعَفَ لَهُ الْمَال.",
    "arabicLessons": [
      "أَعْظَمُ مِحْنَةِ الْإِيمَانِ الْبَلَاء — وَأَعْظَمُ الْمَنْزِلَةِ لِلصَّابِرِين.",
      "الشَّكْوَى إِلَى اللَّهِ عِبَادَة؛ وَالشَّكْوَى مِنَ اللَّهِ جَحْد.",
      "الْفَرَجُ حَتْمٌ عَلَى الصَّابِر؛ وَرَحْمَةُ اللَّه قَرِيبَة، وَإِنْ طَالَ اللَّيْل."
    ],
    "spouseAr": "رَحْمَة عَلَى مَا رُوِيَ؛ وَقِيلَ بِنْتُ يُوسُف أَوْ بِنْتُ أَفْرَايِم",
    "childrenAr": [
      "أُخِذَ أَوْلَادُهُ ثُمَّ رَدَّهُمُ اللَّهُ عَلَيْهِ وَضَاعَفَهُم (الْقُرْآن 38:43)"
    ],
    "storyAr": "أَيُّوبُ عَلَيْهِ السَّلَام نَبِيٌّ غَنِيٌّ أُوتِيَ أَهْلًا وَمَالًا وَصِحَّة — ثُمَّ ابْتُلِيَ بِفَقْدِ ذَلِكَ كُلِّه. فَاسْتَوْعَبَ جَسَدَهُ السَّقَم، وَتَشَتَّتَ أَهْلُه، وَذَهَبَ مَالُه، حَتَّى لَمْ يَبْقَ مَعَهُ إِلَّا زَوْجَتُه. صَبَرَ سِنِينَ عَلَى الْمَرَض يُنَاجِي رَبَّه: «أَنِّي مَسَّنِيَ الضُّرُّ وَأَنْتَ أَرْحَمُ الرَّاحِمِين». فَرَدَّ اللَّهُ عَلَيْهِ صِحَّتَهُ وَأَهْلَهُ وَضَاعَفَ لَهُ الْمَال.",
    "lessonsAr": [
      "أَعْظَمُ مِحْنَةِ الْإِيمَانِ الْبَلَاء — وَأَعْظَمُ الْمَنْزِلَةِ لِلصَّابِرِين.",
      "الشَّكْوَى إِلَى اللَّهِ عِبَادَة؛ وَالشَّكْوَى مِنَ اللَّهِ جَحْد.",
      "الْفَرَجُ حَتْمٌ عَلَى الصَّابِر؛ وَرَحْمَةُ اللَّه قَرِيبَة، وَإِنْ طَالَ اللَّيْل."
    ]
  },
  "yunus": {
    "father": "Matta (named in some traditions; the Prophet ﷺ said 'I am the son of the two sacrifices' referring to Isma'il and Abdullah, and Yunus is referred to as 'son of Matta' in some narrations)",
    "mother": null,
    "spouse": null,
    "children": [],
    "quranReferences": [
      "4:163",
      "6:86",
      "10:98",
      "21:87-88",
      "37:139-148",
      "68:48-50"
    ],
    "story": "Yunus ﷺ was sent to the people of Nineveh. After they initially rejected him, he left in anger before Allah's permission, boarded a ship, was thrown into the sea, and swallowed by a great fish. In the depths of darkness he called out: 'There is no deity except You; exalted are You. Indeed, I have been of the wrongdoers.' Allah accepted his call, the fish cast him ashore, and his people later believed in their thousands.",
    "lessons": [
      "The du'a of distress is accepted — 'La ilaha illa anta subhanaka inni kuntu minaz-zalimin.'",
      "A prophet's haste does not cancel Allah's plan; He forgives and restores.",
      "Sincere repentance can save a whole nation, not only the one who repents."
    ],
    "arabicFather": "مَتَّى فِي بَعْضِ الرِّوَايَات؛ وَقَدْ قَالَ النَّبِيُّ ﷺ «أَنَا ابْنُ الذَّبِيحَيْن» يَعْنِي إِسْمَاعِيل وَعَبْدَ اللَّه، وَيُسَمَّى يُونُس «ابْنَ مَتَّى» فِي بَعْضِ الرِّوَايَات",
    "arabicMother": null,
    "arabicSpouse": null,
    "arabicChildren": [],
    "arabicStory": "يُونُسُ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى أَهْلِ نِينَوَى. وَلَمَّا كَذَّبُوهُ مِنْ أَوَّلِ الْأَمْر، خَرَجَ غَاضِبًا قَبْلَ إِذْنِ اللَّه، فَرَكِبَ سَفِينَة، فَأُلْقِيَ فِي الْبَحْر، فَابْتَلَعَهُ حُوت. فِي الظُّلُمَاتِ نَادَى: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِين». فَاسْتَجَابَ اللَّهُ لَهُ، فَقَذَفَهُ الْحُوتُ بِالسَّاحِل، وَآمَنَ قَوْمُهُ بَعْدَ ذَلِكَ بِأُلُوفِهِمْ.",
    "arabicLessons": [
      "دَعْوَةُ الْكَرْبِ مَقْبُولَة — «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِين».",
      "عَجَلَةُ النَّبِيِّ لَا تُلْغِي قَدَرَ اللَّه؛ فَهُوَ يَغْفِرُ وَيُعِيد.",
      "تَوْبَةٌ صَادِقَةٌ تُنْجِي أُمَّةً كَامِلَة، لَا صَاحِبَهَا وَحْدَه."
    ],
    "spouseAr": null,
    "childrenAr": [],
    "storyAr": "يُونُسُ عَلَيْهِ السَّلَام أُرْسِلَ إِلَى أَهْلِ نِينَوَى. وَلَمَّا كَذَّبُوهُ مِنْ أَوَّلِ الْأَمْر، خَرَجَ غَاضِبًا قَبْلَ إِذْنِ اللَّه، فَرَكِبَ سَفِينَة، فَأُلْقِيَ فِي الْبَحْر، فَابْتَلَعَهُ حُوت. فِي الظُّلُمَاتِ نَادَى: «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِين». فَاسْتَجَابَ اللَّهُ لَهُ، فَقَذَفَهُ الْحُوتُ بِالسَّاحِل، وَآمَنَ قَوْمُهُ بَعْدَ ذَلِكَ بِأُلُوفِهِمْ.",
    "lessonsAr": [
      "دَعْوَةُ الْكَرْبِ مَقْبُولَة — «لَا إِلَهَ إِلَّا أَنْتَ سُبْحَانَكَ إِنِّي كُنْتُ مِنَ الظَّالِمِين».",
      "عَجَلَةُ النَّبِيِّ لَا تُلْغِي قَدَرَ اللَّه؛ فَهُوَ يَغْفِرُ وَيُعِيد.",
      "تَوْبَةٌ صَادِقَةٌ تُنْجِي أُمَّةً كَامِلَة، لَا صَاحِبَهَا وَحْدَه."
    ]
  },
  "zakariyya": {
    "father": "(Debated; some name him Dan or Barakhyā, from the priestly descendants of Dawud)",
    "mother": null,
    "spouse": "Isya / Elizabeth (Maryam's sister, per tradition)",
    "children": [
      "Yahya (John the Baptist)"
    ],
    "quranReferences": [
      "3:37-41",
      "6:85",
      "19:2-15",
      "21:89-90"
    ],
    "story": "Zakariyya ﷺ was a prophet and the righteous caretaker of Maryam. Though he had grown old and his wife was barren, he turned to Allah with a heartfelt du'a for a righteous heir. Allah gave him the glad tidings of Yahya — a name no one had borne before — a son given wisdom, tenderness, and purity from Allah even as a child.",
    "lessons": [
      "Du'a is the weapon of the believer — even apparent impossibilities yield to it.",
      "Righteous offspring are a precious gift; ask Allah for them and raise them for His sake.",
      "A faithful caretaker of the righteous is honoured by Allah, as Zakariyya was honoured for caring for Maryam."
    ],
    "arabicFather": "مُخْتَلَفٌ فِيه؛ وَقِيلَ دَان أَوْ بَارَخْيَا، مِنْ ذُرِّيَّةِ دَاوُود سِبْطِ الْكَهَنُوت",
    "arabicMother": null,
    "arabicSpouse": "إِيشَا / أَلِيصَابَات (أُخْتُ مَرْيَم) عَلَى مَا رُوِيَ",
    "arabicChildren": [
      "يَحْيَى"
    ],
    "arabicStory": "زَكَرِيَّا عَلَيْهِ السَّلَام نَبِيٌّ وَكَافِلُ مَرْيَم الصَّالِح. وَلَمَّا كَبِرَتْ سِنُّهُ وَكَانَتِ امْرَأَتُهُ عَاقِرًا، رَفَعَ إِلَى اللَّهِ دَعْوَةً صَادِقَةً يَطْلُبُ وَلَدًا صَالِحًا. فَبَشَّرَهُ اللَّهُ بِيَحْيَى — اسْمٌ لَمْ يَحْمِلْهُ أَحَدٌ مِنْ قَبْل — آتَاهُ الْحِكْمَةَ وَالرِّفْقَ وَالطَّهَارَةَ مِنَ اللَّهِ صَغِيرًا.",
    "arabicLessons": [
      "الدُّعَاءُ سِلَاحُ الْمُؤْمِن — فَالْمُسْتَحِيلَاتُ تَنْقَادُ لَه.",
      "الذُّرِّيَّةُ الصَّالِحَةُ نِعْمَةٌ عَظِيمَة؛ فَاسْأَلِ اللَّهَ وَرَبِّهَا لَهُ.",
      "كَافِلُ الصَّالِحِينَ مُكْرَمٌ عِنْدَ اللَّه، كَمَا كُرِّمَ زَكَرِيَّا بِكَفَالَتِه مَرْيَم."
    ],
    "spouseAr": "إِيشَا / أَلِيصَابَات (أُخْتُ مَرْيَم) عَلَى مَا رُوِيَ",
    "childrenAr": [
      "يَحْيَى"
    ],
    "storyAr": "زَكَرِيَّا عَلَيْهِ السَّلَام نَبِيٌّ وَكَافِلُ مَرْيَم الصَّالِح. وَلَمَّا كَبِرَتْ سِنُّهُ وَكَانَتِ امْرَأَتُهُ عَاقِرًا، رَفَعَ إِلَى اللَّهِ دَعْوَةً صَادِقَةً يَطْلُبُ وَلَدًا صَالِحًا. فَبَشَّرَهُ اللَّهُ بِيَحْيَى — اسْمٌ لَمْ يَحْمِلْهُ أَحَدٌ مِنْ قَبْل — آتَاهُ الْحِكْمَةَ وَالرِّفْقَ وَالطَّهَارَةَ مِنَ اللَّهِ صَغِيرًا.",
    "lessonsAr": [
      "الدُّعَاءُ سِلَاحُ الْمُؤْمِن — فَالْمُسْتَحِيلَاتُ تَنْقَادُ لَه.",
      "الذُّرِّيَّةُ الصَّالِحَةُ نِعْمَةٌ عَظِيمَة؛ فَاسْأَلِ اللَّهَ وَرَبِّهَا لَهُ.",
      "كَافِلُ الصَّالِحِينَ مُكْرَمٌ عِنْدَ اللَّه، كَمَا كُرِّمَ زَكَرِيَّا بِكَفَالَتِه مَرْيَم."
    ]
  },
  "yahya": {
    "father": "Zakariyya (Zechariah)",
    "mother": "Isya / Elizabeth (per tradition; Maryam's sister — Qur'an 19:12 mentions 'your name is Yahya' but doesn't name the mother)",
    "spouse": null,
    "children": [],
    "quranReferences": [
      "3:39",
      "6:85",
      "19:7-15",
      "21:90"
    ],
    "story": "Yahya ﷺ was the son of Zakariyya, given to him as a glad tiding in old age. Allah gave him wisdom even as a child, tenderness and purity from Him, and piety from his parents. He was a prophet who confirmed the truth of Isa's coming and was honoured among the righteous.",
    "lessons": [
      "A righteous child is a continuing charity (sadaqah jariyah) for his parents.",
      "Piety, tenderness, and purity are the fruits of a household that remembers Allah.",
      "Allah grants wisdom to whom He wills, even to the very young."
    ],
    "arabicFather": "زَكَرِيَّا",
    "arabicMother": "إِيشَا / أَلِيصَابَات عَلَى مَا رُوِيَ؛ وَهِيَ أُخْتُ مَرْيَم — وَقَدْ ذَكَرَ الْقُرْآن (19:12) «يَا يَحْيَى» دُونَ تَسْمِيَةِ الْأُم",
    "arabicSpouse": null,
    "arabicChildren": [],
    "arabicStory": "يَحْيَى عَلَيْهِ السَّلَام ابْنُ زَكَرِيَّا، بُشِّرَ بِهِ أَبَوَاهُ فِي الْكِبَر. آتَاهُ اللَّهُ الْحِكْمَةَ صَغِيرًا، وَالرِّفْقَ وَالطَّهَارَة مِنْهُ، وَالْبِرَّ مِنْ وَالِدَيْه. وَكَانَ نَبِيًّا مُصَدِّقًا بِكَلِمَةٍ مِنَ اللَّه، مُكْرَمًا فِي الصَّالِحِين.",
    "arabicLessons": [
      "الْوَلَدُ الصَّالِحُ صَدَقَةٌ جَارِيَةٌ لِوَالِدَيْه.",
      "الْبِرُّ وَالرِّفْقُ وَالطَّهَارَة ثَمَرَاتُ بَيْتٍ يَذْكُرُ اللَّه.",
      "يُؤْتِي اللَّهُ الْحِكْمَةَ مَنْ يَشَاء، وَلَوْ كَانَ حَدَثًا صَغِيرًا."
    ],
    "spouseAr": null,
    "childrenAr": [],
    "storyAr": "يَحْيَى عَلَيْهِ السَّلَام ابْنُ زَكَرِيَّا، بُشِّرَ بِهِ أَبَوَاهُ فِي الْكِبَر. آتَاهُ اللَّهُ الْحِكْمَةَ صَغِيرًا، وَالرِّفْقَ وَالطَّهَارَة مِنْهُ، وَالْبِرَّ مِنْ وَالِدَيْه. وَكَانَ نَبِيًّا مُصَدِّقًا بِكَلِمَةٍ مِنَ اللَّه، مُكْرَمًا فِي الصَّالِحِين.",
    "lessonsAr": [
      "الْوَلَدُ الصَّالِحُ صَدَقَةٌ جَارِيَةٌ لِوَالِدَيْه.",
      "الْبِرُّ وَالرِّفْقُ وَالطَّهَارَة ثَمَرَاتُ بَيْتٍ يَذْكُرُ اللَّه.",
      "يُؤْتِي اللَّهُ الْحِكْمَةَ مَنْ يَشَاء، وَلَوْ كَانَ حَدَثًا صَغِيرًا."
    ]
  },
  "isa": {
    "father": null,
    "mother": "Maryam (Mary)",
    "spouse": null,
    "children": [],
    "quranReferences": [
      "2:87",
      "2:136",
      "2:253",
      "3:45-59",
      "3:84",
      "4:157-158",
      "4:163",
      "4:171-172",
      "5:46-47",
      "5:72-75",
      "5:78",
      "5:110-118",
      "6:85",
      "9:30-31",
      "9:34",
      "17:111",
      "18:102",
      "19:16-40",
      "19:88-93",
      "21:26",
      "21:91",
      "23:50",
      "25:17",
      "29:27",
      "33:7",
      "37:59",
      "42:13",
      "43:57-65",
      "57:27",
      "61:6",
      "61:14"
    ],
    "story": "Isa ﷺ was born miraculously to the virgin Maryam by Allah's word and spirit. He was given clear signs: healing the sick, raising the dead by Allah's permission, and fashioning a bird from clay that flew by Allah's leave. He called the Children of Israel back to the worship of Allah alone and to the perfection of character, was raised to Allah, and will return before the Last Day.",
    "lessons": [
      "Allah's power has no limit — He creates without a father as He created Adam without parents.",
      "Miracles are from Allah, not from the prophet; the believer's reliance is on Him alone.",
      "True religion is the worship of Allah alone; everything else is the invention of people."
    ],
    "arabicFather": null,
    "arabicMother": "مَرْيَم",
    "arabicSpouse": null,
    "arabicChildren": [],
    "arabicStory": "عِيسَى عَلَيْهِ السَّلَام وُلِدَ مُعْجِزَةً مِنَ الْبِكْرِ مَرْيَم بِكَلِمَةِ اللَّهِ وَرُوحِه. وَآتَاهُ اللَّهُ الْآيَاتِ الْبَيِّنَات: يُبْرِئُ الْمَرْضَى، وَيُحْيِي الْمَوْتَى بِإِذْنِ اللَّه، وَيَنْفُخُ فِي الطِّينِ فَيَكُونُ طَائِرًا بِإِذْنِ اللَّه. دَعَا بَنِي إِسْرَائِيل إِلَى عِبَادَةِ اللَّه وَحْدَهُ وَإِلَى كَمَالِ الْأَخْلَاق، ثُمَّ رُفِعَ إِلَى اللَّه، وَسَيَعُودُ قَبْلَ يَوْمِ الْقِيَامَة.",
    "arabicLessons": [
      "قُدْرَةُ اللَّهِ لَا حَدَّ لَهَا — يَخْلُقُ بِلَا أَبٍ كَمَا خَلَقَ آدَم بِلَا أَبَوَيْن.",
      "الْمُعْجِزَاتُ مِنَ اللَّه لَا مِنَ النَّبِيّ؛ فَتَوَكُّلُ الْمُؤْمِنِ عَلَيْهِ وَحْدَه.",
      "الدِّينُ الْحَقُّ هُوَ عِبَادَةُ اللَّه وَحْدَه؛ وَمَا سِوَاهُ مِنِ اخْتِرَاعِ النَّاس."
    ],
    "spouseAr": null,
    "childrenAr": [],
    "storyAr": "عِيسَى عَلَيْهِ السَّلَام وُلِدَ مُعْجِزَةً مِنَ الْبِكْرِ مَرْيَم بِكَلِمَةِ اللَّهِ وَرُوحِه. وَآتَاهُ اللَّهُ الْآيَاتِ الْبَيِّنَات: يُبْرِئُ الْمَرْضَى، وَيُحْيِي الْمَوْتَى بِإِذْنِ اللَّه، وَيَنْفُخُ فِي الطِّينِ فَيَكُونُ طَائِرًا بِإِذْنِ اللَّه. دَعَا بَنِي إِسْرَائِيل إِلَى عِبَادَةِ اللَّه وَحْدَهُ وَإِلَى كَمَالِ الْأَخْلَاق، ثُمَّ رُفِعَ إِلَى اللَّه، وَسَيَعُودُ قَبْلَ يَوْمِ الْقِيَامَة.",
    "lessonsAr": [
      "قُدْرَةُ اللَّهِ لَا حَدَّ لَهَا — يَخْلُقُ بِلَا أَبٍ كَمَا خَلَقَ آدَم بِلَا أَبَوَيْن.",
      "الْمُعْجِزَاتُ مِنَ اللَّه لَا مِنَ النَّبِيّ؛ فَتَوَكُّلُ الْمُؤْمِنِ عَلَيْهِ وَحْدَه.",
      "الدِّينُ الْحَقُّ هُوَ عِبَادَةُ اللَّه وَحْدَه؛ وَمَا سِوَاهُ مِنِ اخْتِرَاعِ النَّاس."
    ]
  },
  "muhammad": {
    "father": "Abdullah ibn Abd al-Muttalib",
    "mother": "Aminah bint Wahb",
    "spouse": "Khadijah, Sawdah, Aishah, Hafsah, Zaynab bint Khuzaymah, Umm Salamah, Zaynab bint Jahsh, Juwayriyah, Umm Habibah, Safiyyah, Maymunah, Mariyah",
    "children": [
      "Al-Qasim",
      "Abdullah",
      "Ibrahim",
      "Zaynab",
      "Ruqayyah",
      "Umm Kulthum",
      "Fatimah"
    ],
    "quranReferences": [
      "2:119",
      "2:151-152",
      "2:285",
      "3:31-32",
      "3:81",
      "3:144",
      "3:164",
      "4:79-80",
      "4:113",
      "4:170",
      "5:15",
      "5:19",
      "6:50",
      "6:90",
      "7:157-158",
      "7:188",
      "8:17",
      "9:40",
      "9:117-118",
      "17:1",
      "17:79-95",
      "21:107",
      "24:62-63",
      "33:6",
      "33:40",
      "33:45-48",
      "33:56",
      "34:28",
      "40:78",
      "47:2",
      "48:8-9",
      "48:29",
      "49:2-3",
      "49:7",
      "53:1-18",
      "62:2-3",
      "68:4",
      "73:1-19",
      "74:1-7",
      "81:15-21",
      "93:1-11",
      "94:1-8",
      "108:1-3",
      "110:1-3"
    ],
    "story": "Muhammad ﷺ is the seal of the prophets, sent as a mercy to the worlds. Born in Makkah to the tribe of Quraysh, he was known as 'al-Amin' (the trustworthy) before prophethood. At forty, the revelation descended upon him in the cave of Hira, and he spent twenty-three years calling humanity to the worship of Allah alone — enduring persecution in Makkah, establishing the Islamic state in Madinah, and perfecting the religion before being taken to his Lord.",
    "lessons": [
      "The best of creation was the best in character — follow his Sunnah in manners, worship, and dealings.",
      "Patience in persecution, mercy to enemies, and gratitude in victory are the marks of prophetic leadership.",
      "His message is final, complete, and preserved — to follow him ﷺ is the only path to Allah's pleasure."
    ],
    "arabicFather": "عَبْدُ اللَّه بْنُ عَبْدِ الْمُطَّلِب",
    "arabicMother": "آمِنَة بِنْتُ وَهْب",
    "arabicSpouse": "خَدِيجَة، سَوْدَة، عَائِشَة، حَفْصَة، زَيْنَب بِنْت خُزَيْمَة، أُمُّ سَلَمَة، زَيْنَب بِنْت جَحْش، جُوَيْرِيَة، أُمُّ حَبِيبَة، صَفِيَّة، مَيْمُونَة، مَارِيَة",
    "arabicChildren": [
      "الْقَاسِم",
      "عَبْدُ اللَّه",
      "إِبْرَاهِيم",
      "زَيْنَب",
      "رُقَيَّة",
      "أُمُّ كُلْثُوم",
      "فَاطِمَة"
    ],
    "arabicStory": "مُحَمَّدٌ ﷺ خَاتَمُ النَّبِيِّين، رَحْمَةٌ لِلْعَالَمِين. وُلِدَ بِمَكَّةَ فِي قَبِيلَةِ قُرَيْش، وَكَانَ يُعْرَفُ بِـ«الصَّادِقِ الْأَمِين» قَبْلَ النُّبُوَّة. فِي الْأَرْبَعِينَ نَزَلَ عَلَيْهِ الْوَحْيُ فِي غَارِ حِرَاء، فَقَضَى ثَلَاثًا وَعِشْرِينَ سَنَةً يَدْعُو النَّاسَ إِلَى عِبَادَةِ اللَّه وَحْدَه — صَابِرًا عَلَى أَذَى مَكَّة، مُؤَسِّسًا دَوْلَةَ الْإِسْلَامِ فِي الْمَدِينَة، مُتْقِنًا الدِّين قَبْلَ أَنْ يُقْبَضَ إِلَى رَبِّه.",
    "arabicLessons": [
      "خَيْرُ الْخَلْقِ خَيْرُهُمْ خُلُقًا — فَاقْتَدِ بِسُنَّتِه فِي الْأَخْلَاقِ وَالْعِبَادَةِ وَالْمُعَامَلَة.",
      "الصَّبْرُ عَلَى الْأَذَى، وَالرَّحْمَةُ بِالْأَعْدَاء، وَالشُّكْرُ عِنْدَ النَّصْر — سِمَاتُ الْقِيَادَةِ النَّبَوِيَّة.",
      "رِسَالَتُهُ خَاتِمَةٌ كَامِلَةٌ مَحْفُوظَة — وَاتِّبَاعُهُ ﷺ هُوَ طَرِيقُ رِضْوَانِ اللَّه وَحْدَه."
    ],
    "spouseAr": "خَدِيجَة، سَوْدَة، عَائِشَة، حَفْصَة، زَيْنَب بِنْت خُزَيْمَة، أُمُّ سَلَمَة، زَيْنَب بِنْت جَحْش، جُوَيْرِيَة، أُمُّ حَبِيبَة، صَفِيَّة، مَيْمُونَة، مَارِيَة",
    "childrenAr": [
      "الْقَاسِم",
      "عَبْدُ اللَّه",
      "إِبْرَاهِيم",
      "زَيْنَب",
      "رُقَيَّة",
      "أُمُّ كُلْثُوم",
      "فَاطِمَة"
    ],
    "storyAr": "مُحَمَّدٌ ﷺ خَاتَمُ النَّبِيِّين، رَحْمَةٌ لِلْعَالَمِين. وُلِدَ بِمَكَّةَ فِي قَبِيلَةِ قُرَيْش، وَكَانَ يُعْرَفُ بِـ«الصَّادِقِ الْأَمِين» قَبْلَ النُّبُوَّة. فِي الْأَرْبَعِينَ نَزَلَ عَلَيْهِ الْوَحْيُ فِي غَارِ حِرَاء، فَقَضَى ثَلَاثًا وَعِشْرِينَ سَنَةً يَدْعُو النَّاسَ إِلَى عِبَادَةِ اللَّه وَحْدَه — صَابِرًا عَلَى أَذَى مَكَّة، مُؤَسِّسًا دَوْلَةَ الْإِسْلَامِ فِي الْمَدِينَة، مُتْقِنًا الدِّين قَبْلَ أَنْ يُقْبَضَ إِلَى رَبِّه.",
    "lessonsAr": [
      "خَيْرُ الْخَلْقِ خَيْرُهُمْ خُلُقًا — فَاقْتَدِ بِسُنَّتِه فِي الْأَخْلَاقِ وَالْعِبَادَةِ وَالْمُعَامَلَة.",
      "الصَّبْرُ عَلَى الْأَذَى، وَالرَّحْمَةُ بِالْأَعْدَاء، وَالشُّكْرُ عِنْدَ النَّصْر — سِمَاتُ الْقِيَادَةِ النَّبَوِيَّة.",
      "رِسَالَتُهُ خَاتِمَةٌ كَامِلَةٌ مَحْفُوظَة — وَاتِّبَاعُهُ ﷺ هُوَ طَرِيقُ رِضْوَانِ اللَّه وَحْدَه."
    ]
  }
};

export default prophetTree;
