import { LanguageCode } from '../types/news';

export const ALGIERS_TIMEZONE = 'Africa/Algiers';

export interface AlgiersDateParts {
  year: number;
  month: number; // 1..12
  day: number; // 1..31
  weekdayIndex: number; // 0=Sun..6=Sat
  hour: number; // 0..23
  minute: number; // 0..59
  second: number; // 0..59
}

export interface CalendarEntry {
  label: string;
  weekday?: string;
  value: string;
  tooltip?: string;
}

export interface TripleCalendarSnapshot {
  gregorian: CalendarEntry;
  hijri: CalendarEntry;
  amazigh: CalendarEntry;
  dateKey: string;
}

const WEEKDAY_SHORT_MAP: Record<string, number> = {
  Sun: 0,
  Mon: 1,
  Tue: 2,
  Wed: 3,
  Thu: 4,
  Fri: 5,
  Sat: 6,
};

const LABELS: Record<
  LanguageCode,
  { gregorian: string; hijri: string; amazigh: string; hijriEra: string }
> = {
  ar: {
    gregorian: 'الميلادي',
    hijri: 'الهجري',
    amazigh: 'الأمازيغي',
    hijriEra: 'هـ',
  },
  zgh_tifinagh: {
    gregorian: 'ⴰⴳⵔⵉⴳⵓⵔⵉ',
    hijri: 'ⴰⵀⵉⵊⵔⵉ',
    amazigh: 'ⴰⵎⴰⵣⵉⵖ',
    hijriEra: 'ⵀ',
  },
  zgh_latin: {
    gregorian: 'Agriguri',
    hijri: 'Ahijri',
    amazigh: 'Amaziɣ',
    hijriEra: 'AH',
  },
  en: {
    gregorian: 'Gregorian',
    hijri: 'Hijri',
    amazigh: 'Amazigh',
    hijriEra: 'AH',
  },
  fr: {
    gregorian: 'Grégorien',
    hijri: 'Hégirien',
    amazigh: 'Amazigh',
    hijriEra: 'H',
  },
  zh: {
    gregorian: '公历',
    hijri: '伊历',
    amazigh: '阿马齐格历',
    hijriEra: '年',
  },
  es: {
    gregorian: 'Gregoriano',
    hijri: 'Hégira',
    amazigh: 'Amazigh',
    hijriEra: 'H',
  },
  tr: {
    gregorian: 'Miladi',
    hijri: 'Hicri',
    amazigh: 'Amazigh',
    hijriEra: 'H',
  },
};

// Authentic Amazigh weekday names (0=Sun..6=Sat)
const AMAZIGH_WEEKDAYS_TIFINAGH = [
  'ⴰⵙⴰⵎⴰⵙ', // Sun (asamas)
  'ⴰⵢⵏⴰⵙ',   // Mon (aynas)
  'ⴰⵙⵉⵏⴰⵙ', // Tue (asinas)
  'ⴰⴽⵕⴰⵙ',  // Wed (akras)
  'ⴰⴽⵡⴰⵙ',  // Thu (akwas)
  'ⴰⵙⵉⵎⵡⴰⵙ', // Fri (esimwas)
  'ⴰⵙⵉⴹⵢⴰⵙ', // Sat (asidyas)
];

const AMAZIGH_WEEKDAYS_LATIN = [
  'Asamas',
  'Aynas',
  'Asinas',
  'Akṛas',
  'Akwas',
  'Asimwas',
  'Asiḍyas',
];

const AMAZIGH_WEEKDAYS_AR = [
  'أساماس',
  'أيناس',
  'أسيناس',
  'أكراس',
  'أكواس',
  'أسيمواس',
  'أسيضياس',
];

// Classical pre-Islamic Arabic weekday names (أسماء الأيام العربية القديمة / الجاهلية)
const CLASSICAL_ARABIC_WEEKDAYS_AR = [
  'الأول',    // Sunday
  'الأهون',   // Monday
  'الجُبار',   // Tuesday
  'الدُّبار',  // Wednesday
  'المُؤنس',   // Thursday
  'العَرُوبة', // Friday
  'الشِّيار',  // Saturday
];

const CLASSICAL_ARABIC_WEEKDAYS_LATIN = [
  'Al-Awwal',
  'Al-Ahwan',
  'Al-Jubār',
  'Ad-Dubār',
  "Al-Mu'nis",
  'Al-ʿArūbah',
  'Ash-Shiyār',
];

const CLASSICAL_ARABIC_WEEKDAYS_TIFINAGH = [
  'ⴰⵍ-ⴰⵡⵡⴰⵍ',
  'ⴰⵍ-ⴰⵀⵡⴰⵏ',
  'ⴰⵍ-ⵊⵓⴱⴰⵔ',
  'ⴰⴷ-ⴷⵓⴱⴰⵔ',
  'ⴰⵍ-ⵎⵓⵏⵉⵙ',
  'ⴰⵍ-ⵄⴰⵔⵓⴱⴰ',
  'ⴰⵛ-ⵛⵉⵢⴰⵔ',
];

const STANDARD_AR_WEEKDAYS = [
  'الأحد',
  'الإثنين',
  'الثلاثاء',
  'الأربعاء',
  'الخميس',
  'الجمعة',
  'السبت',
];

const STANDARD_EN_WEEKDAYS = [
  'Sunday',
  'Monday',
  'Tuesday',
  'Wednesday',
  'Thursday',
  'Friday',
  'Saturday',
];

// Traditional Algerian / North African Gregorian month names in Amazigh
const AMAZIGH_TIFINAGH_GREG_MONTHS = [
  'ⵉⵏⵏⴰⵢⵔ',
  'ⴱⵕⴰⵢⵕ',
  'ⵎⴰⵕⵚ',
  'ⵉⴱⵔⵉⵔ',
  'ⵎⴰⵢⵢⵓ',
  'ⵢⵓⵏⵢⵓ',
  'ⵢⵓⵍⵢⵓⵣ',
  'ⵖⵓⵛⵜ',
  'ⵛⵓⵜⴰⵏⴱⵉⵔ',
  'ⴽⵟⵓⴱⵕ',
  'ⵏⵓⵡⴰⵏⴱⵉⵔ',
  'ⴷⵓⵊⴰⵏⴱⵉⵔ',
];

const AMAZIGH_LATIN_GREG_MONTHS = [
  'Yennayer',
  'Furar',
  'Meɣres',
  'Yebrir',
  'Mayyu',
  'Yunyu',
  'Yulyuz',
  'Ɣuct',
  'Ctember',
  'Tubeṛ',
  'Wamber',
  'Dujamber',
];

// Authentic Amazigh (Yennayer) agrarian calendar month names localized across all 8 site languages
const AMAZIGH_MONTH_NAMES: Record<LanguageCode, string[]> = {
  ar: [
    'ينّاير',
    'فُرار',
    'مغرس',
    'يبرير',
    'مايو',
    'يونيو',
    'يوليو',
    'غُشت',
    'شتمبر',
    'تُبر',
    'وامبر',
    'دوجنبير',
  ],
  zgh_tifinagh: [
    'ⵉⵏⵏⴰⵢⵔ',
    'ⴱⵕⴰⵢⵕ',
    'ⵎⴰⵕⵚ',
    'ⵉⴱⵔⵉⵔ',
    'ⵎⴰⵢⵢⵓ',
    'ⵢⵓⵏⵢⵓ',
    'ⵢⵓⵍⵢⵓⵣ',
    'ⵖⵓⵛⵜ',
    'ⵛⵓⵜⴰⵏⴱⵉⵔ',
    'ⴽⵟⵓⴱⵕ',
    'ⵏⵓⵡⴰⵏⴱⵉⵔ',
    'ⴷⵓⵊⴰⵏⴱⵉⵔ',
  ],
  zgh_latin: [
    'Yennayer',
    'Furar',
    'Meɣres',
    'Yebrir',
    'Mayyu',
    'Yunyu',
    'Yulyuz',
    'Ɣuct',
    'Ctember',
    'Tubeṛ',
    'Wamber',
    'Dujember',
  ],
  en: [
    'Yennayer',
    'Furar',
    'Meghres',
    'Yebrir',
    'Mayyu',
    'Yunyu',
    'Yulyuz',
    'Ghucht',
    'Ctember',
    'Tuber',
    'Wamber',
    'Dujember',
  ],
  fr: [
    'Yennayer',
    'Furar',
    'Meghres',
    'Yebrir',
    'Mayyu',
    'Yunyu',
    'Yulyuz',
    'Ghucht',
    'Ctember',
    'Tuber',
    'Wamber',
    'Dujember',
  ],
  zh: [
    '延纳耶尔月 (Yennayer)',
    '富拉尔月 (Furar)',
    '梅格雷斯月 (Meɣres)',
    '耶布里尔月 (Yebrir)',
    '马尤月 (Mayyu)',
    '尤尼尤月 (Yunyu)',
    '尤柳兹月 (Yulyuz)',
    '古什特月 (Ɣuct)',
    '切滕贝尔月 (Ctember)',
    '图贝尔月 (Tubeṛ)',
    '万贝尔月 (Wamber)',
    '杜真贝尔月 (Dujember)',
  ],
  es: [
    'Yennayer',
    'Furar',
    'Meghres',
    'Yebrir',
    'Mayyu',
    'Yunyu',
    'Yulyuz',
    'Ghucht',
    'Ctember',
    'Tuber',
    'Wamber',
    'Dujember',
  ],
  tr: [
    'Yennayer',
    'Furar',
    'Meğres',
    'Yebrir',
    'Mayyu',
    'Yunyu',
    'Yulyuz',
    'Guşt',
    'Ştember',
    'Tuber',
    'Vamber',
    'Dujember',
  ],
};

// Hijri lunar month names localized cleanly across all 8 languages
const HIJRI_MONTH_NAMES: Record<LanguageCode, string[]> = {
  ar: [
    'محرم',
    'صفر',
    'ربيع الأول',
    'ربيع الآخر',
    'جمادى الأولى',
    'جمادى الآخرة',
    'رجب',
    'شعبان',
    'رمضان',
    'شوال',
    'ذو القعدة',
    'ذو الحجة',
  ],
  zgh_tifinagh: [
    'ⵎⵓⵃⴰⵕⵕⴰⵎ',
    'ⵚⴰⴼⴰⵕ',
    'ⵕⴰⴱⵉⵄ ⴰⵎⵣⵡⴰⵔⵓ',
    'ⵕⴰⴱⵉⵄ ⵡⵉⵙⵙⵉⵏ',
    'ⵊⵓⵎⴰⴷⴰ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ',
    'ⵊⵓⵎⴰⴷⴰ ⵜⵉⵙⵙⵏⴰⵜ',
    'ⵕⴰⵊⴰⴱ',
    'ⵛⴰⵄⴱⴰⵏ',
    'ⵕⴰⵎⴰⴹⴰⵏ',
    'ⵛⴰⵡⵡⴰⵍ',
    'ⴷⵓ ⵍⵇⵉⵄⴷⴰ',
    'ⴷⵓ ⵍⵃⵉⵊⵊⴰ',
  ],
  zgh_latin: [
    'Muḥarram',
    'Ṣafar',
    'Rabiɛ amezwaru',
    'Rabiɛ wis sin',
    'Jumada tamezwarut',
    'Jumada tis snat',
    'Rajab',
    'Caɛban',
    'Ramaḍan',
    'Cawwal',
    'Du lqiɛda',
    'Du lḥijja',
  ],
  en: [
    'Muharram',
    'Safar',
    "Rabi' al-Awwal",
    "Rabi' al-Thani",
    'Jumada al-Ula',
    'Jumada al-Akhirah',
    'Rajab',
    "Sha'ban",
    'Ramadan',
    'Shawwal',
    "Dhu al-Qi'dah",
    'Dhu al-Hijjah',
  ],
  fr: [
    'Mouharram',
    'Safar',
    'Rabia al-awal',
    'Rabia ath-thani',
    'Joumada al-oula',
    'Joumada ath-thania',
    'Rajab',
    'Chaabane',
    'Ramadan',
    'Chawwal',
    'Dhou al-qiada',
    'Dhou al-hijja',
  ],
  zh: [
    '穆哈兰姆月',
    '色法尔月',
    '赖比尔·敖外鲁月',
    '赖比尔·阿色尼月',
    '主马达·敖外鲁月',
    '主马达·阿色尼月',
    '赖哲卜月',
    '舍尔邦月',
    '莱麦丹月',
    '闪瓦鲁月',
    '都尔喀尔德月',
    '都尔黑哲月',
  ],
  es: [
    'Muharram',
    'Safar',
    'Rabi al-Awwal',
    'Rabi al-Thani',
    'Yumada al-Ula',
    'Yumada al-Thania',
    'Rayab',
    'Shaabán',
    'Ramadán',
    'Shawwal',
    'Du al-Qada',
    'Du al-Hiyya',
  ],
  tr: [
    'Muharrem',
    'Safer',
    'Rebiülevvel',
    'Rebiülahir',
    'Cemaziyelevvel',
    'Cemaziyelahir',
    'Recep',
    'Şaban',
    'Ramazan',
    'Şevval',
    'Zilkade',
    'Zilhicce',
  ],
};

function isGregorianLeapYear(y: number): boolean {
  return (y % 4 === 0 && y % 100 !== 0) || y % 400 === 0;
}

function daysInGregorianMonth(year: number, month1To12: number): number {
  if (month1To12 === 2) return isGregorianLeapYear(year) ? 29 : 28;
  if ([4, 6, 9, 11].includes(month1To12)) return 30;
  return 31;
}

export function getAlgiersDateParts(date: Date = new Date()): AlgiersDateParts {
  try {
    const formatter = new Intl.DateTimeFormat('en-GB', {
      timeZone: ALGIERS_TIMEZONE,
      weekday: 'short',
      year: 'numeric',
      month: 'numeric',
      day: 'numeric',
      hour: 'numeric',
      minute: 'numeric',
      second: 'numeric',
      hour12: false,
    });
    const parts = formatter.formatToParts(date);
    const get = (type: string) => parts.find((p) => p.type === type)?.value || '';
    const rawHour = Number(get('hour'));
    return {
      year: Number(get('year')) || date.getUTCFullYear(),
      month: Number(get('month')) || date.getUTCMonth() + 1,
      day: Number(get('day')) || date.getUTCDate(),
      weekdayIndex: WEEKDAY_SHORT_MAP[get('weekday')] ?? date.getUTCDay(),
      hour: rawHour === 24 ? 0 : rawHour,
      minute: Number(get('minute')) || 0,
      second: Number(get('second')) || 0,
    };
  } catch {
    const dz = new Date(date.getTime() + 60 * 60 * 1000);
    return {
      year: dz.getUTCFullYear(),
      month: dz.getUTCMonth() + 1,
      day: dz.getUTCDate(),
      weekdayIndex: dz.getUTCDay(),
      hour: dz.getUTCHours(),
      minute: dz.getUTCMinutes(),
      second: dz.getUTCSeconds(),
    };
  }
}

/**
 * Computes the official Algerian Amazigh (Yennayer) calendar date from
 * Gregorian Africa/Algiers parts.
 *
 * Convention: Yennayer 1 falls on January 12 (official Algerian national holiday).
 * - Dec 23, 2026 -> 12 Dujember 2976 (2026 + 950)
 * - Jan 11, 2027 -> 31 Dujember 2976
 * - Jan 12, 2027 -> 1 Yennayer 2977 (2027 + 950)
 */
export function computeAmazighDate(parts: AlgiersDateParts): {
  year: number;
  monthIndex: number;
  day: number;
} {
  const { year: gYear, month: gMonth, day: gDay } = parts;
  const YENNAYER_START_DAY = 12;

  if (gDay >= YENNAYER_START_DAY) {
    return {
      year: gYear + 950,
      monthIndex: gMonth - 1,
      day: gDay - (YENNAYER_START_DAY - 1),
    };
  }

  const prevGMonth = gMonth === 1 ? 12 : gMonth - 1;
  const prevGYear = gMonth === 1 ? gYear - 1 : gYear;
  const prevMonthDays = daysInGregorianMonth(prevGYear, prevGMonth);

  return {
    year: prevGYear + 950,
    monthIndex: prevGMonth - 1,
    day: gDay + (prevMonthDays - (YENNAYER_START_DAY - 1)),
  };
}

function getHijriNumericParts(date: Date): {
  year: number;
  month: number;
  day: number;
} | null {
  const localesToTry = [
    'ar-DZ-u-ca-islamic-nu-latn',
    'ar-DZ-u-ca-islamic',
    'en-u-ca-islamic-umalqura',
    'en-u-ca-islamic',
  ];

  for (const locale of localesToTry) {
    try {
      const fmt = new Intl.DateTimeFormat(locale, {
        timeZone: ALGIERS_TIMEZONE,
        day: 'numeric',
        month: 'numeric',
        year: 'numeric',
      });
      const parts = fmt.formatToParts(date);
      const parseNum = (s: string) => {
        const normalized = s.replace(/[٠-٩]/g, (d) =>
          String('٠١٢٣٤٥٦٧٨٩'.indexOf(d))
        );
        const match = normalized.match(/\d+/);
        return match ? Number(match[0]) : NaN;
      };
      const day = parseNum(parts.find((p) => p.type === 'day')?.value || '');
      const month = parseNum(parts.find((p) => p.type === 'month')?.value || '');
      const year = parseNum(parts.find((p) => p.type === 'year')?.value || '');
      if (
        Number.isFinite(day) &&
        day >= 1 &&
        day <= 30 &&
        Number.isFinite(month) &&
        month >= 1 &&
        month <= 12 &&
        Number.isFinite(year) &&
        year >= 1300
      ) {
        return { day, month, year };
      }
    } catch {
      // Try next locale fallback
    }
  }
  return null;
}

function getAmazighWeekday(weekdayIndex: number, language: LanguageCode): string {
  if (language === 'zgh_tifinagh') return AMAZIGH_WEEKDAYS_TIFINAGH[weekdayIndex] || '';
  if (language === 'ar') return AMAZIGH_WEEKDAYS_AR[weekdayIndex] || '';
  return AMAZIGH_WEEKDAYS_LATIN[weekdayIndex] || '';
}

function getClassicalHijriWeekday(
  weekdayIndex: number,
  language: LanguageCode
): string {
  if (language === 'ar') return CLASSICAL_ARABIC_WEEKDAYS_AR[weekdayIndex] || '';
  if (language === 'zgh_tifinagh')
    return CLASSICAL_ARABIC_WEEKDAYS_TIFINAGH[weekdayIndex] || '';
  return CLASSICAL_ARABIC_WEEKDAYS_LATIN[weekdayIndex] || '';
}

function getHijriTooltip(weekdayIndex: number, language: LanguageCode): string {
  const arOld = CLASSICAL_ARABIC_WEEKDAYS_AR[weekdayIndex];
  const arStd = STANDARD_AR_WEEKDAYS[weekdayIndex];
  const latinOld = CLASSICAL_ARABIC_WEEKDAYS_LATIN[weekdayIndex];
  const enStd = STANDARD_EN_WEEKDAYS[weekdayIndex];
  if (language === 'ar') {
    return `${arOld}: من أسماء الأيام العربية القديمة (الجاهلية) — الموافق ليوم ${arStd}`;
  }
  if (language === 'fr') {
    return `${latinOld} (${arOld}) : nom arabe ancien préislamique de la semaine (${arStd})`;
  }
  if (language === 'es') {
    return `${latinOld} (${arOld}): nombre árabe clásico preislámico del día (${arStd})`;
  }
  if (language === 'tr') {
    return `${latinOld} (${arOld}): İslam öncesi klasik Arapça gün adı (${arStd})`;
  }
  if (language === 'zh') {
    return `${latinOld}（${arOld}）：古代前伊斯兰阿拉伯语星期名称（对应 ${enStd}）`;
  }
  if (language === 'zgh_tifinagh') {
    return `${CLASSICAL_ARABIC_WEEKDAYS_TIFINAGH[weekdayIndex]} (${arOld}) — ⵉⵙⵎ ⴰⵄⵕⴰⴱ ⴰⵇⴱⵓⵔ (${arStd})`;
  }
  return `${latinOld} (${arOld}): Classical pre-Islamic Arabic weekday name (${enStd})`;
}

function getAmazighTooltip(weekdayIndex: number, language: LanguageCode): string {
  const tif = AMAZIGH_WEEKDAYS_TIFINAGH[weekdayIndex];
  const lat = AMAZIGH_WEEKDAYS_LATIN[weekdayIndex];
  const ar = AMAZIGH_WEEKDAYS_AR[weekdayIndex];
  if (language === 'ar') {
    return `${ar} (${lat} / ${tif}) — اسم اليوم بالتقويم الأمازيغي`;
  }
  return `${lat} / ${tif} (${ar}) — Amazigh weekday name`;
}

function formatGregorian(
  date: Date,
  parts: AlgiersDateParts,
  language: LanguageCode
): string {
  if (language === 'zgh_tifinagh') {
    const wd = AMAZIGH_WEEKDAYS_TIFINAGH[parts.weekdayIndex] || '';
    const mo = AMAZIGH_TIFINAGH_GREG_MONTHS[parts.month - 1] || '';
    return `${wd} ${parts.day} ${mo} ${parts.year}`;
  }
  if (language === 'zgh_latin') {
    const wd = AMAZIGH_WEEKDAYS_LATIN[parts.weekdayIndex] || '';
    const mo = AMAZIGH_LATIN_GREG_MONTHS[parts.month - 1] || '';
    return `${wd} ${parts.day} ${mo} ${parts.year}`;
  }

  const localeMap: Record<
    Exclude<LanguageCode, 'zgh_tifinagh' | 'zgh_latin'>,
    string
  > = {
    ar: 'ar-DZ-u-nu-latn',
    en: 'en-GB',
    fr: 'fr-FR',
    zh: 'zh-CN',
    es: 'es-ES',
    tr: 'tr-TR',
  };

  try {
    return new Intl.DateTimeFormat(localeMap[language], {
      timeZone: ALGIERS_TIMEZONE,
      weekday: 'long',
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    })
      .format(date)
      .replace(/،/g, '');
  } catch {
    return `${parts.year}-${String(parts.month).padStart(2, '0')}-${String(
      parts.day
    ).padStart(2, '0')}`;
  }
}

function formatHijri(
  date: Date,
  parts: AlgiersDateParts,
  language: LanguageCode
): { weekday: string; value: string; tooltip: string } {
  const weekday = getClassicalHijriWeekday(parts.weekdayIndex, language);
  const tooltip = getHijriTooltip(parts.weekdayIndex, language);
  const hijri = getHijriNumericParts(date);

  if (!hijri) {
    try {
      const fallback = new Intl.DateTimeFormat('ar-DZ-u-ca-islamic', {
        timeZone: ALGIERS_TIMEZONE,
        day: 'numeric',
        month: 'long',
        year: 'numeric',
      }).format(date);
      return { weekday, value: fallback, tooltip };
    } catch {
      return { weekday, value: '', tooltip };
    }
  }

  const monthName =
    HIJRI_MONTH_NAMES[language][hijri.month - 1] ||
    HIJRI_MONTH_NAMES.en[hijri.month - 1];
  const era = LABELS[language].hijriEra;

  let value = `${hijri.day} ${monthName} ${hijri.year} ${era}`;
  if (language === 'zh') {
    value = `${hijri.year}${era}${monthName}${hijri.day}日`;
  } else if (language === 'es') {
    value = `${hijri.day} de ${monthName} de ${hijri.year} ${era}`;
  }

  return { weekday, value, tooltip };
}

function formatAmazigh(
  parts: AlgiersDateParts,
  language: LanguageCode
): { weekday: string; value: string; tooltip: string } {
  const weekday = getAmazighWeekday(parts.weekdayIndex, language);
  const tooltip = getAmazighTooltip(parts.weekdayIndex, language);
  const amz = computeAmazighDate(parts);
  const monthName =
    AMAZIGH_MONTH_NAMES[language][amz.monthIndex] ||
    AMAZIGH_MONTH_NAMES.zgh_latin[amz.monthIndex];

  const value =
    language === 'zh'
      ? `${amz.year}年${monthName}${amz.day}日`
      : `${amz.day} ${monthName} ${amz.year}`;

  return { weekday, value, tooltip };
}

export function getTripleCalendarSnapshot(
  date: Date,
  language: LanguageCode
): TripleCalendarSnapshot {
  const parts = getAlgiersDateParts(date);
  const labels = LABELS[language];
  const hijri = formatHijri(date, parts, language);
  const amazigh = formatAmazigh(parts, language);

  return {
    gregorian: {
      label: labels.gregorian,
      value: formatGregorian(date, parts, language),
    },
    hijri: {
      label: labels.hijri,
      weekday: hijri.weekday,
      value: hijri.value,
      tooltip: hijri.tooltip,
    },
    amazigh: {
      label: labels.amazigh,
      weekday: amazigh.weekday,
      value: amazigh.value,
      tooltip: amazigh.tooltip,
    },
    dateKey: `${parts.year}-${String(parts.month).padStart(2, '0')}-${String(
      parts.day
    ).padStart(2, '0')}`,
  };
}

/**
 * Returns milliseconds until the next minute boundary (plus a tiny 150ms buffer
 * so midnight rollover in Africa/Algiers is always crossed cleanly).
 */
export function getMsUntilNextUpdate(date: Date = new Date()): number {
  const msIntoMinute = date.getUTCSeconds() * 1000 + date.getUTCMilliseconds();
  return Math.max(1000, 60_000 - msIntoMinute + 150);
}
