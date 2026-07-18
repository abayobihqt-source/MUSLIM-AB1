// AB1 - Islamic (Hijri) Months Data
// All 12 months of the Islamic calendar, in order.
// Arabic names include diacritics (tashkeel).
// Bilingual: English + Arabic (*Ar) fields for every text shown to the user.

export const months = [
  {
    id: 1,
    number: 1,
    arabicName: "مُحَرَّم",
    englishName: "Muharram",
    englishNameAr: "مُحَرَّم",
    significance: "One of the four sacred months in which fighting is forbidden. The word 'Muharram' itself means 'forbidden'.",
    significanceAr: "أحد الأشهر الحُرُم الأربعة التي يُحرَم فيها القتال. وكلمة «مُحَرَّم» نفسها تعني المحرَّم أو الممنوع.",
    events:
      "Day of Ashura (10th Muharram) — the day Allah saved Musa ﷺ and the Children of Israel from Pharaoh. The Prophet ﷺ encouraged fasting on the 9th and 10th (or 10th and 11th) of Muharram.",
    eventsAr:
      "يوم عاشوراء (العاشر من مُحَرَّم) — اليوم الذي أنجى الله فيه موسى عليه السلام وبني إسرائيل من فرعون. وقد حثَّ النبي ﷺ على صوم التاسع والعاشر (أو العاشر والحادي عشر) من مُحَرَّم.",
  },
  {
    id: 2,
    number: 2,
    arabicName: "صَفَر",
    englishName: "Safar",
    englishNameAr: "صَفَر",
    significance: "Historically the month in which the pre-Islamic Arabs left their homes empty (sifr) in search of provision. It has no special sacred status.",
    significanceAr: "كان العرب في الجاهلية يتركون ديارهم خاويةً (سُفْرًا) فيه طلبًا للرزق، فسمِّي به. ولا حرمة خاصة له في الشرع.",
    events: "—",
    eventsAr: "—",
  },
  {
    id: 3,
    number: 3,
    arabicName: "رَبِيع الْأَوَّل",
    englishName: "Rabi al-Awwal",
    englishNameAr: "رَبِيع الْأَوَّل",
    significance: "The first month of spring in the ancient Arab calendar. It holds a special place in the hearts of Muslims.",
    significanceAr: "أول أشهر الربيع في تقويم العرب القديم، وله مكانة خاصة في قلوب المسلمين.",
    events:
      "Birth of the Prophet Muhammad ﷺ (commonly held to be the 12th of Rabi al-Awwal). He ﷺ also began his migration (Hijrah) to Madinah in this month and entered Madinah at its end.",
    eventsAr:
      "مولد النبي محمد ﷺ (والمشهور أنه في الثاني عشر من ربيع الأول). وبدأ عليه السلام هجرته إلى المدينة في هذا الشهر، ودخلها في آخره.",
  },
  {
    id: 4,
    number: 4,
    arabicName: "رَبِيع الْآخِر",
    englishName: "Rabi al-Thani",
    englishNameAr: "رَبِيع الْآخِر",
    significance: "Also called Rabi al-Akhir — the second month of spring. No specific rituals are prescribed in this month.",
    significanceAr: "ويُسمَّى أيضًا ربيع الآخر — ثاني أشهر الربيع. ولا تُشرَع فيه عبادات مخصوصة.",
    events: "—",
    eventsAr: "—",
  },
  {
    id: 5,
    number: 5,
    arabicName: "جُمَادَى الْأُولَى",
    englishName: "Jumada al-Awwal",
    englishNameAr: "جُمَادَى الْأُولَى",
    significance: "The first of the two cold months (jumada refers to frozen water / winter). No prescribed religious events.",
    significanceAr: "أول الشهرين الباردين (وجُمادى من الجمود، أي الماء المتجمّد في الشتاء). ولا مناسبات دينية مخصوصة فيه.",
    events: "—",
    eventsAr: "—",
  },
  {
    id: 6,
    number: 6,
    arabicName: "جُمَادَى الْآخِرَة",
    englishName: "Jumada al-Thani",
    englishNameAr: "جُمَادَى الْآخِرَة",
    significance: "Also called Jumada al-Akhirah — the second cold month. No prescribed religious events.",
    significanceAr: "وتُسمَّى جُمادى الآخرة — ثاني الشهرين الباردين. ولا مناسبات دينية مخصوصة فيه.",
    events: "—",
    eventsAr: "—",
  },
  {
    id: 7,
    number: 7,
    arabicName: "رَجَب",
    englishName: "Rajab",
    englishNameAr: "رَجَب",
    significance: "One of the four sacred months. Called 'Rajab the deaf' (Rajab al-Asamm) because the sounds of battle in it were silenced.",
    significanceAr: "أحد الأشهر الحُرُم الأربعة. ويُسمَّى «رجب الأصمّ» لأن أصوات القتال كانت تسكت فيه.",
    events:
      "The Isra' and Mi'raj — the night journey of the Prophet ﷺ from Makkah to Jerusalem and his ascension through the heavens — is most commonly commemorated in Rajab.",
    eventsAr:
      "تُذكر الإسراء والمعراج — رحلة النبي ﷺ الليلية من مكة إلى بيت المقدس وعراجه إلى السماوات العلى — في رجب عند أكثر المؤرخين.",
  },
  {
    id: 8,
    number: 8,
    arabicName: "شَعْبَان",
    englishName: "Sha'ban",
    englishNameAr: "شَعْبَان",
    significance: "A month of preparation for Ramadan. The Prophet ﷺ used to fast most of Sha'ban.",
    significanceAr: "شهر التهيؤ لرمضان. وكان النبي ﷺ يصوم أكثر شعبان.",
    events:
      "Laylat al-Bara'ah (the 15th of Sha'ban) — a night in which many scholars hold that Allah forgives His servants and writes their provisions. Fasting on the 15th is established in some narrations.",
    eventsAr:
      "ليلة البراءة (الخامس عشر من شعبان) — ليلة يرى كثير من العلماء أن الله يغفر لعباده فيها ويقضي أرزاقهم. وقد ورد صوم اليوم الخامس عشر في بعض الروايات.",
  },
  {
    id: 9,
    number: 9,
    arabicName: "رَمَضَان",
    englishName: "Ramadan",
    englishNameAr: "رَمَضَان",
    significance: "The most blessed month of the Islamic year — the fourth pillar of Islam (fasting) is observed throughout it.",
    significanceAr: "أبرك أشهر السنة الهجرية — يُؤدَّى فيه الركن الرابع من أركان الإسلام وهو الصيام.",
    events:
      "Revelation of the Qur'an began in Ramadan ('The month of Ramadan in which was revealed the Qur'an'). Laylat al-Qadr, the Night of Decree, falls in the last ten nights — better than a thousand months. The Battle of Badr was fought on the 17th of Ramadan.",
    eventsAr:
      "بدأ نزول القرآن في رمضان («شَهْرُ رَمَضَانَ الَّذِي أُنزِلَ فِيهِ الْقُرْآنُ»). وليلة القدر في العشر الأواخر — خير من ألف شهر. وكانت غزوة بدر في السابع عشر من رمضان.",
  },
  {
    id: 10,
    number: 10,
    arabicName: "شَوَّال",
    englishName: "Shawwal",
    englishNameAr: "شَوَّال",
    significance: "The month that follows Ramadan. It is recommended to fast six days of Shawwal; combined with Ramadan, it is as if one fasted the entire year.",
    significanceAr: "الشهر الذي يلي رمضان. ويُستحَبّ صوم ستة أيام من شوال؛ فمع رمضان يكون كصيام الدهر كله.",
    events:
      "Eid al-Fitr is celebrated on the 1st of Shawwal. Fasting the six days of Shawwal is highly encouraged by the Sunnah.",
    eventsAr:
      "عيد الفطر في الأول من شوال. وصيام ست من شوال سنَّة مؤكدة مُرغَّب فيها.",
  },
  {
    id: 11,
    number: 11,
    arabicName: "ذُو الْقَعْدَة",
    englishName: "Dhu al-Qa'dah",
    englishNameAr: "ذُو الْقَعْدَة",
    significance: "One of the four sacred months. The name means 'the month of sitting' — historically, Arabs stopped travel and warfare in it.",
    significanceAr: "أحد الأشهر الحُرُم الأربعة. ومعناه «شهر القعود» — كان العرب يكفّون فيه عن السفر والقتال.",
    events: "—",
    eventsAr: "—",
  },
  {
    id: 12,
    number: 12,
    arabicName: "ذُو الْحِجَّة",
    englishName: "Dhu al-Hijjah",
    englishNameAr: "ذُو الْحِجَّة",
    significance: "The month of the pilgrimage (Hajj) — the fifth pillar of Islam. The first ten days of this month are the most beloved days to Allah.",
    significanceAr: "شهر الحج — الركن الخامس من أركان الإسلام. وأول عشرة أيام من هذا الشهر أحبّ الأيام إلى الله.",
    events:
      "Hajj takes place from the 8th to the 13th of Dhu al-Hijjah. The Day of Arafah (9th) is the day on which Allah perfected the religion. Eid al-Adha is on the 10th, followed by the Days of Tashriq (11th–13th). Fasting the Day of Arafah expiates the sins of the previous and coming year for non-pilgrims.",
    eventsAr:
      "الحج من الثامن إلى الثالث عشر من ذي الحجة. ويوم عرفة (التاسع) هو اليوم الذي أكمل الله فيه الدين. وعيد الأضحى في العاشر، تليه أيام التشريق (11–13). وصوم يوم عرفة يكفّر ذنوب السنة الماضية والآتية لغير الحاج.",
  },
];
