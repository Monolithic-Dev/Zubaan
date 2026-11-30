/**
 * Bilingual explanations for common work-term vocabulary.
 * Examples are illustrative and do not establish agreement, payment, or
 * outcomes between the people named in a conversation.
 */

export interface VernacularTerm {
  id: string;
  termEn: string;
  termHi: string;
  shortLabel: string;
  meaningHi: string;
  meaningEn: string;
  spokenAudioText: string;
  example: {
    hi: string;
    en: string;
  };
  commonConfusion: {
    hi: string;
    en: string;
  };
}

export const VERNACULAR_GLOSSARY: VernacularTerm[] = [
  {
    id: "dihadi",
    termEn: "Dihadi / Roz",
    termHi: "दिहाड़ी / रोज़",
    shortLabel: "Daily Rate (एक दिन की मजदूरी)",
    meaningHi:
      "एक दिन के पूरे काम के बदले तय की गई मजदूरी। यह पूरे काम का कुल पैसा नहीं है, बल्कि हर दिन का तय भाव है।",
    meaningEn:
      "A rate for one day of work. It is distinct from the total project amount.",
    spokenAudioText:
      "दिहाड़ी का मतलब एक दिन के काम की तय मजदूरी है। अगर तीन दिन काम होगा, तो कुल हिसाब तीन दिन की दिहाड़ी को जोड़कर बनेगा।",
    example: {
      hi: "सात सौ रुपये रोज़ का मतलब है: 1 दिन = ₹700, 3 दिन = ₹2,100।",
      en: "₹700 per day means: 1 day = ₹700, 3 days = ₹2,100 total.",
    },
    commonConfusion: {
      hi: "समीक्षा का प्रश्न: यह रकम एक दिन की है या पूरे काम की?",
      en: "Question to review: is this amount for one day or for the whole job?",
    },
  },
  {
    id: "peshgi",
    termEn: "Peshgi / Bayana",
    termHi: "पेशगी / बयाना",
    shortLabel: "Advance (प्रस्तावित या दिया गया)",
    meaningHi:
      "काम शुरू होने से पहले या काम के दौरान प्रस्तावित या दिया गया अग्रिम पैसा। बाद के हिसाब में केवल वास्तव में दी गई रकम घटती है।",
    meaningEn:
      "Money proposed or given before or during work. Only an amount actually paid should be counted in a later calculation.",
    spokenAudioText:
      "पेशगी काम शुरू होने से पहले या काम के दौरान प्रस्तावित या दिया गया अग्रिम पैसा है। बाद के हिसाब में केवल वास्तव में दी गई रकम गिनी जाती है।",
    example: {
      hi: "यदि कुल ₹2,100 में से ₹500 वास्तव में दिए गए हों, तो बाकी रकम ₹1,600 होगी।",
      en: "If ₹500 of a ₹2,100 total is actually paid, the arithmetic remainder is ₹1,600.",
    },
    commonConfusion: {
      hi: "प्रस्तावित पेशगी और वास्तव में मिली पेशगी में अंतर होता है। बातचीत होना यानी पैसा मिलना नहीं है।",
      en: "A proposed advance is not money in hand until actually transferred via UPI or cash.",
    },
  },
  {
    id: "kharcha",
    termEn: "Kharcha",
    termHi: "खर्चा",
    shortLabel: "Daily Allowance (भोजन या सफ़र का दैनिक खर्च)",
    meaningHi:
      "काम के दिनों में चाय, खाने या यात्रा के लिए रोज़ मिलने वाला छोटा ख़र्च। यह तय करना ज़रूरी है कि यह दिहाड़ी में शामिल है या अलग।",
    meaningEn:
      "Daily pocket allowance for meals or travel. It must be clarified whether it is included in the daily wage or extra.",
    spokenAudioText:
      "खर्चा यानी चाय-नाश्ते या सफ़र का दैनिक पैसा। पहले ही तय कर लें कि यह दिहाड़ी के अंदर है या अलग से मिलेगा।",
    example: {
      hi: "₹700 दिहाड़ी + ₹50 रोज़ का खर्चा = रोज़ कुल ₹750।",
      en: "₹700 daily wage + ₹50 daily food allowance = ₹750 total per day.",
    },
    commonConfusion: {
      hi: "समीक्षा का प्रश्न: क्या भोजन या यात्रा का खर्च दिहाड़ी में शामिल है या अलग?",
      en: "Question to review: is the food or travel allowance included in the daily rate or separate?",
    },
  },
  {
    id: "theka",
    termEn: "Theka / Lumpsum",
    termHi: "ठेका / एकमुश्त",
    shortLabel: "Lump-sum Contract (पूरे काम का एक दाम)",
    meaningHi:
      "दिन गिनने के बजाय पूरे काम का एकमुश्त दाम तय करना (जैसे पूरे कमरे की पुताई ₹5,000 में)।",
    meaningEn:
      "Fixed lump-sum price for the entire job regardless of days taken (e.g. ₹5,000 for painting a room).",
    spokenAudioText:
      "ठेके में दिन नहीं गिने जाते, बल्कि पूरा काम ख़त्म करने का एकमुश्त पैसा तय होता है।",
    example: {
      hi: "कमरे की पुताई का ठेका ₹5,000 — चाहे दो दिन लगें या चार दिन।",
      en: "₹5,000 lump sum for painting — regardless of whether it takes 2 or 4 days.",
    },
    commonConfusion: {
      hi: "ठेके में दिन बढ़ने पर अतिरिक्त पैसा नहीं मिलता, जब तक कि काम का दायरा न बढ़ा हो।",
      en: "Under a lump-sum, extra days do not increase payment unless work scope changes.",
    },
  },
  {
    id: "hisaab",
    termEn: "Hisaab / Chuktara",
    termHi: "हिसाब / चुकता",
    shortLabel: "Final Settlement (अंतिम बकाया हिसाब)",
    meaningHi:
      "काम और भुगतान के बाद, पूरी हुई अवधि की कमाई में से वास्तव में दी गई पेशगी घटाकर निकाली गई बाकी रकम।",
    meaningEn:
      "Final balance calculated after deducting all advances from total days worked.",
    spokenAudioText:
      "हिसाब यानी काम के बाद बाकी रकम की गणना। केवल वास्तव में दी गई पेशगी घटाई जाती है।",
    example: {
      hi: "यदि ₹500 वास्तव में दिए गए हों: ₹2,100 - ₹500 = ₹1,600 बाकी।",
      en: "If ₹500 was actually paid: ₹2,100 - ₹500 = ₹1,600 remaining.",
    },
    commonConfusion: {
      hi: "समीक्षा का प्रश्न: भुगतान की तारीख़ क्या है और पहले वास्तव में कितनी रकम दी गई?",
      en: "Questions to review: what is the payment date, and how much has actually been paid already?",
    },
  },
  {
    id: "hafta",
    termEn: "Hafta",
    termHi: "हफ़्ता",
    shortLabel: "Weekly Settlement (साप्ताहिक भुगतान)",
    meaningHi:
      "हफ़्ता काम के भुगतान की साप्ताहिक अवधि है। तारीख़ और आराम के दिनों की शर्तें स्पष्ट करें।",
    meaningEn:
      "A weekly period for reviewing or settling work payments. The dates and rest-day terms should be stated explicitly.",
    spokenAudioText:
      "हफ़्ता काम के भुगतान की साप्ताहिक अवधि है। रकम, तारीख़ और आराम के दिनों की शर्तें स्पष्ट करें।",
    example: {
      hi: "यदि 6 दिन वास्तव में काम किए गए हों @ ₹700, तो उनका कुल ₹4,200 है।",
      en: "If 6 days are actually worked at ₹700, the arithmetic total is ₹4,200.",
    },
    commonConfusion: {
      hi: "समीक्षा के प्रश्न: यह अवधि किन तारीख़ों की है और आराम के दिनों का हिसाब कैसे होगा?",
      en: "Questions to review: what dates does this period cover, and how are rest days counted?",
    },
  },
];

export function findGlossaryTerm(
  idOrQuery: string,
): VernacularTerm | undefined {
  const q = idOrQuery.toLowerCase().trim();
  return VERNACULAR_GLOSSARY.find(
    (t) =>
      t.id === q || t.termEn.toLowerCase().includes(q) || t.termHi.includes(q),
  );
}
