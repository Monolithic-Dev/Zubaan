/**
 * Vernacular Informal Labor Terms Glossary & Cognitive Scaffolding.
 * Bridges informal wage colloquialisms with deterministic financial terms
 * to eliminate information asymmetry between workers and hirers.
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
      "Fixed rate agreed for a single day of work. It is distinct from the total project amount.",
    spokenAudioText:
      "दिहाड़ी का मतलब एक दिन के काम की तय मजदूरी है। अगर तीन दिन काम होगा, तो कुल हिसाब तीन दिन की दिहाड़ी को जोड़कर बनेगा।",
    example: {
      hi: "सात सौ रुपये रोज़ का मतलब है: 1 दिन = ₹700, 3 दिन = ₹2,100।",
      en: "₹700 per day means: 1 day = ₹700, 3 days = ₹2,100 total.",
    },
    commonConfusion: {
      hi: "कभी-कभी लोग दिहाड़ी को कुल काम का पूरा पैसा समझ लेते हैं। जुबान इसे साफ़ अलग दिखाता है।",
      en: "Daily rate is often confused with total project pay. Zubaan keeps them strictly separated.",
    },
  },
  {
    id: "peshgi",
    termEn: "Peshgi / Bayana",
    termHi: "पेशगी / बयाना",
    shortLabel: "Advance Payment (अग्रिम राशि)",
    meaningHi:
      "काम शुरू होने से पहले या काम के दौरान दिया जाने वाला अग्रिम पैसा। यह अंतिम हिसाब में से कट जाता है।",
    meaningEn:
      "Advance money given before or during work. It is deducted from the final settlement at the end.",
    spokenAudioText:
      "पेशगी यानी काम शुरू करने के लिए दिया जाने वाला एडवांस। यह मिला हुआ पैसा है और आखिरी हिसाब में से कटेगा।",
    example: {
      hi: "कुल ₹2,100 में से ₹500 पेशगी दे दी, तो काम ख़त्म होने पर ₹1,600 बाक़ी रहेगा।",
      en: "Out of ₹2,100 total, if ₹500 is paid as advance, ₹1,600 remains to be paid at completion.",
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
      hi: "बिना लिखे काम करने पर मालिक इसे दिहाड़ी में काट लेते हैं। जुबान में साफ़ लिखना चाहिए।",
      en: "Without explicit terms, hirers often dispute whether food was included in the wage.",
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
      "काम पूरा होने पर कुल दिनों की कमाई में से दी गई पेशगी घटाकर बचने वाला अंतिम भुगतान।",
    meaningEn:
      "Final balance calculated after deducting all advances from total days worked.",
    spokenAudioText:
      "हिसाब यानी काम पूरा होने पर बाक़ी बची रकम का निपटारा। कुल कमाई में से पेशगी घटाकर दिया जाता है।",
    example: {
      hi: "कुल ₹2,100 - ₹500 पेशगी = ₹1,600 अंतिम हिसाब।",
      en: "Total ₹2,100 - ₹500 advance = ₹1,600 final balance.",
    },
    commonConfusion: {
      hi: "हिसाब की तारीख़ साफ़ तय न होने से मज़दूरों को चक्कर लगाने पड़ते हैं। जुबान में तारीख़ तय की जाती है।",
      en: "Without a fixed settlement date, workers often face endless delays in getting paid.",
    },
  },
  {
    id: "hafta",
    termEn: "Hafta",
    termHi: "हफ़्ता",
    shortLabel: "Weekly Settlement (साप्ताहिक भुगतान)",
    meaningHi:
      "लंबे समय के काम में हर शनिवार या रविवार को हफ़्ते भर के काम का हिसाब करके भुगतान करना।",
    meaningEn:
      "Weekly periodic wage settlement typically paid every Saturday or Sunday on ongoing sites.",
    spokenAudioText: "हफ़्ता यानी हर सात दिन में काम का हिसाब करके मिलने वाला भुगतान।",
    example: {
      hi: "6 दिन काम @ ₹700 = शनिवार को ₹4,200 का हफ़्ता।",
      en: "6 days worked @ ₹700 = ₹4,200 weekly settlement on Saturday.",
    },
    commonConfusion: {
      hi: "हफ़्ते के भुगतान में छुट्टी के दिनों का हिसाब पहले ही स्पष्ट होना चाहिए।",
      en: "Weekly payouts must clarify unpaid vs paid rest days.",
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
