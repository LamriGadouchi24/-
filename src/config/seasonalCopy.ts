import { LanguageCode } from '../types/news';

export type CelebrationStageId = 'new_year' | 'yennayer' | 'ramadan';
export type AmazighRegionId =
  | 'chaoui'
  | 'kabyle'
  | 'mozabite'
  | 'tuareg'
  | 'atlas'
  | 'rif';

export interface RegionalBadgeCopy {
  id: AmazighRegionId;
  group: 'algeria' | 'variant';
  label: string;
  greeting: string;
  note: string;
}

export interface SeasonalCopy {
  ariaDialogLabel: string;
  seasonBadge: string;
  stageTabs: Record<CelebrationStageId, string>;
  // Stage 1: 2026 -> 2027
  newYearBadge: string;
  newYearTitle: string;
  newYearSubtitle: string;
  fromToLabel: string;
  // Stage 2: Yennayer 2977 (12 Jan 2027)
  yennayerBadge: string;
  yennayerTitle: string;
  yennayerSubtitle: string;
  yennayerDateLabel: string;
  yennayerActiveMessage: string;
  amazighYearTransition: string;
  countdownTitle: string;
  days: string;
  hours: string;
  minutes: string;
  seconds: string;
  algeriaFlagAlt: string;
  amazighFlagAlt: string;
  algeriaFlagCaption: string;
  amazighFlagCaption: string;
  regionsAlgeriaHeading: string;
  regionsVariantHeading: string;
  regions: RegionalBadgeCopy[];
  // Stage 3: Ramadan (8 Feb 2027)
  ramadanBadge: string;
  ramadanTitle: string;
  ramadanSubtitle: string;
  ramadanDateLabel: string;
  ramadanMoonNote: string;
  // Controls
  prevStage: string;
  nextStage: string;
  autoAdvanceOn: string;
  autoAdvanceOff: string;
  effectsOn: string;
  effectsOff: string;
  replayBtn: string;
  rememberSession: string;
  continueBtn: string;
  closeBtn: string;
  reopenPill: string;
}

export const SEASONAL_COPY: Record<LanguageCode, SeasonalCopy> = {
  ar: {
    ariaDialogLabel: 'احتفالية مدار برس.: 2027، يناير 2977، ورمضان المبارك',
    seasonBadge: 'احتفالية موسمية تفاعلية • مدار برس.',
    stageTabs: {
      new_year: '1. مطلع 2027',
      yennayer: '2. يناير 2977',
      ramadan: '3. رمضان المبارك',
    },
    newYearBadge: 'وداعاً 2026 • أهلاً 2027',
    newYearTitle: 'عام ميلادي سعيد 2027',
    newYearSubtitle:
      'من جامعة قسنطينة 3 وغرفة أخبار مدار برس.، نتمنى لكم عاماً جديداً حافلاً بالسلام والنجاح والعطاء الصحفي والأكاديمي.',
    fromToLabel: 'الانتقال إلى العام الجديد',

    yennayerBadge: 'عيد وطني جزائري • 12 يناير / جانفي 2027',
    yennayerTitle: 'رأس السنة الأمازيغية — يناير 2977',
    yennayerSubtitle:
      'تحية فخر واعتزاز بالهوية الأمازيغية الجزائرية المتجذرة وتنوعها الثقافي الأصيل عبر ربوع الوطن وشمال إفريقيا.',
    yennayerDateLabel: '12 يناير / جانفي 2027',
    yennayerActiveMessage: 'أسقاس أمقاز 2977! كل عام والجزائر وأمازيغ شمال إفريقيا بألف خير',
    amazighYearTransition: 'السنة الأمازيغية',
    countdownTitle: 'العدّ التنازلي ليوم يناير (12 جانفي 2027 — بتوقيت الجزائر)',
    days: 'يوم',
    hours: 'ساعة',
    minutes: 'دقيقة',
    seconds: 'ثانية',
    algeriaFlagAlt: 'العلم الوطني الجزائري',
    amazighFlagAlt: 'الراية الأمازيغية برمز ياز (ⵣ)',
    algeriaFlagCaption: 'الجزائر',
    amazighFlagCaption: 'يناير 2977',
    regionsAlgeriaHeading: 'تقاليد يناير في الجزائر:',
    regionsVariantHeading: 'تحيات ثقافية شقيقة:',
    regions: [
      {
        id: 'chaoui',
        group: 'algeria',
        label: 'الشاوية',
        greeting: 'أسڨاس أمڨاز 2977 — الأوراس',
        note: 'احتفاء أهالي الأوراس (باتنة، خنشلة، أم البواقي، تبسة) بـ«أمناي» والمأكولات التقليدية.',
      },
      {
        id: 'kabyle',
        group: 'algeria',
        label: 'القبائل',
        greeting: 'أسيڨاس أمڨاز 2977 — جرجرة',
        note: 'تقاليد «أمنزو ن يناير» في تيزي وزو وبجاية والبويرة حول «إيمينسي ن يناير».',
      },
      {
        id: 'mozabite',
        group: 'algeria',
        label: 'مزاب',
        greeting: 'أسڨاس أمڨاز 2977 — وادي مزاب',
        note: 'روح التكافل والتآخي في قصور غرداية وتراث «بابا عروج» والمؤونة المحلية.',
      },
      {
        id: 'tuareg',
        group: 'algeria',
        label: 'التوارق',
        greeting: 'أواطاي أمبارك 2977 — الأهقار والطاسيلي',
        note: 'تحية سلام من تمنراست وجانت وعين صالح حيث يمتزج التراث الصحراوي بالموسيقى.',
      },
      {
        id: 'atlas',
        group: 'variant',
        label: 'الأطلس',
        greeting: 'أسيڨاس أمبارك 2977 — الأطلس',
        note: 'تنويع ثقافي مغاربي عريق يشاركنا الفرحة بإيض يناير وبداية السنة الفلاحية.',
      },
      {
        id: 'rif',
        group: 'variant',
        label: 'الريف',
        greeting: 'أسڨاس أميناز 2977 — الريف',
        note: 'مشاركة ثقافية متبادلة في شمال إفريقيا احتفاءً بالتراث الأمازيغي المشترك.',
      },
    ],

    ramadanBadge: 'الموعد المرتقب • 8 فيفري 2027',
    ramadanTitle: 'رمضان مبارك كريم',
    ramadanSubtitle:
      'تتقدم منصة مدار برس. بأسمى آيات التهاني والتبريكات بحلول شهر الرحمة والمغفرة، أعاده الله على الجزائر والأمة الإسلامية باليمن والبركات.',
    ramadanDateLabel: 'مرتقب: 8 فيفري / February 8',
    ramadanMoonNote:
      'تنويه: التاريخ المذكور (8 فيفري 2027) تقديري؛ ويثبت دخول الشهر رسمياً وفق ما تعلنه الهيئات الرسمية المختصة برؤية الهلال.',

    prevStage: 'السابق',
    nextStage: 'التالي',
    autoAdvanceOn: 'انتقال تلقائي: مفعل',
    autoAdvanceOff: 'انتقال تلقائي: متوقف',
    effectsOn: 'الألعاب النارية: مفعلة',
    effectsOff: 'الألعاب النارية: مكتومة',
    replayBtn: 'إعادة',
    rememberSession: 'تذكّر اختياري لهذه الجلسة',
    continueBtn: 'متابعة إلى الموقع',
    closeBtn: 'إغلاق',
    reopenPill: 'احتفالية 2027 · يناير · رمضان',
  },
  zgh_tifinagh: {
    ariaDialogLabel: 'ⴰⵙⴼⵓⴳⵍⵓ ⵏ 2027, ⵉⵏⵏⴰⵢⵔ 2977 ⴷ ⵕⴰⵎⴰⴹⴰⵏ',
    seasonBadge: 'ⴰⵙⴼⵓⴳⵍⵓ ⴰⵣⵓⵍ • ⵎⴰⴷⴰⵔ ⴱⵔⵙ.',
    stageTabs: {
      new_year: '1. 2027',
      yennayer: '2. ⵉⵏⵏⴰⵢⵔ 2977',
      ramadan: '3. ⵕⴰⵎⴰⴹⴰⵏ',
    },
    newYearBadge: '2026 • 2027',
    newYearTitle: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴰⵢⵏⵓ 2027',
    newYearSubtitle:
      'ⵙⴳ ⵜⵙⴷⴰⵡⵉⵜ ⵏ ⵇⵙⵏⵟⵉⵏⴰ 3 ⴷ ⵎⴰⴷⴰⵔ ⴱⵔⵙ., ⵏⵙⵙⴰⵔⴰⵎ ⴰⵡⵏ ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴰⵢⵏⵓ 2027 ⵙ ⵓⴼⵔⴰ ⴷ ⵜⵓⵎⵔⵜ.',
    fromToLabel: 'ⴰⵎⵓⵜⵜⵉ ⵖⵔ 2027',

    yennayerBadge: '12 ⵉⵏⵏⴰⵢⵔ 2027 • ⴷⵣⴰⵢⵔ',
    yennayerTitle: 'ⵉⵏⵏⴰⵢⵔ 2977 — ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴰⵣⵉⵖ',
    yennayerSubtitle:
      'ⴰⵣⵓⵍ ⵉ ⵜⵎⴰⴳⵉⵜ ⵜⴰⵎⴰⵣⵉⵖⵜ ⵜⴰⴷⵣⴰⵢⵔⵉⵜ ⴷ ⵉⴷⵍⵙ ⵏ ⵜⵎⵏⴰⴹⵉⵏ ⵏⵏⵙ.',
    yennayerDateLabel: '12 ⵉⵏⵏⴰⵢⵔ 2027',
    yennayerActiveMessage: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴳⴳⴰⵣ 2977!',
    amazighYearTransition: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴰⵣⵉⵖ',
    countdownTitle: 'ⴰⵙⵉⴹⵏ ⵖⵔ 12 ⵉⵏⵏⴰⵢⵔ 2027 (ⴷⵣⴰⵢⵔ)',
    days: 'ⵓⵙⵙⴰⵏ',
    hours: 'ⵜⵉⵙⵔⴰⴳⵉⵏ',
    minutes: 'ⵜⵓⵙⴷⵉⴷⵉⵏ',
    seconds: 'ⵜⵉⵙⵉⵏⵉⵏ',
    algeriaFlagAlt: 'ⴰⵛⵏⵢⴰⵍ ⵏ ⴷⵣⴰⵢⵔ',
    amazighFlagAlt: 'ⴰⵛⵏⵢⴰⵍ ⴰⵎⴰⵣⵉⵖ (ⵣ)',
    algeriaFlagCaption: 'ⴷⵣⴰⵢⵔ',
    amazighFlagCaption: 'ⵉⵏⵏⴰⵢⵔ 2977',
    regionsAlgeriaHeading: 'ⵜⵉⵎⵏⴰⴹⵉⵏ ⵏ ⴷⵣⴰⵢⵔ:',
    regionsVariantHeading: 'ⵜⵉⵏⵎⴰⵍ ⵜⵉⴷⵍⵙⴰⵏⵉⵏ:',
    regions: [
      { id: 'chaoui', group: 'algeria', label: 'ⵉⵛⴰⵡⵉⵢⵏ', greeting: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴳⴳⴰⵣ 2977 — ⴰⵡⵔⴰⵙ', note: 'ⴱⴰⵜⵏⴰ, ⵅⵏⵛⵍⴰ, ⵓⵎ ⵍⴱⵡⴰⵇⵉ, ⵜⴱⵙⵙⴰ.' },
      { id: 'kabyle', group: 'algeria', label: 'ⵉⵇⴱⴰⵢⵍⵉⵢⵏ', greeting: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴳⴳⴰⵣ 2977 — ⵊⵔⵊⵔ', note: 'ⵜⵉⵣⵉ ⵡⵣⵣⵓ, ⴱⴳⴰⵢⵜ, ⵜⵓⴱⵉⵔⵜ.' },
      { id: 'mozabite', group: 'algeria', label: 'ⵉⵎⵣⴰⴱⵉⵢⵏ', greeting: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴳⴳⴰⵣ 2977 — ⵎⵥⴰⴱ', note: 'ⵜⴰⵖⵔⴷⴰⵢⵜ — ⵜⴰⵎⵓⵏⵜ ⴷ ⵜⵡⵉⵣⴰ.' },
      { id: 'tuareg', group: 'algeria', label: 'ⵉⵜⴰⵔⴳⵉⵢⵏ', greeting: 'ⴰⵡⴰⵜⴰⵢ ⴰⵎⴱⴰⵔⴽ 2977 — ⴰⵀⴰⴳⴳⴰⵔ', note: 'ⵜⴰⵎⵏⵖⴰⵙⵜ ⴷ ⵊⴰⵏⵜ ⴷ ⵜⴰⵙⵉⵍⵉ.' },
      { id: 'atlas', group: 'variant', label: 'ⴰⵟⵍⴰⵚ', greeting: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴱⴰⵔⴽ 2977 — ⴰⵟⵍⴰⵚ', note: 'ⵜⵉⵡⵉⵣⴰ ⵜⴰⴷⵍⵙⴰⵏⵜ ⵜⴰⵎⴰⵣⵉⵖⵜ.' },
      { id: 'rif', group: 'variant', label: 'ⴰⵔⵔⵉⴼ', greeting: 'ⴰⵙⴳⴳⵯⴰⵙ ⴰⵎⴳⴳⴰⵣ 2977 — ⴰⵔⵔⵉⴼ', note: 'ⴰⵙⴼⵓⴳⵍⵓ ⵏ ⵜⵎⴰⵣⵖⴰ.' },
    ],

    ramadanBadge: '8 ⴱⵕⴰⵢⵕ 2027',
    ramadanTitle: 'ⵕⴰⵎⴰⴹⴰⵏ ⵎⵓⴱⴰⵔⴰⴽ',
    ramadanSubtitle: 'ⴰⵢⵢⵓⵔ ⵏ ⵕⴰⵎⴰⴹⴰⵏ ⵙ ⵓⴼⵔⴰ ⴷ ⵍⴱⴰⵕⴰⴽⴰ ⵉ ⴷⵣⴰⵢⵔ ⴷ ⵓⵎⴰⴹⴰⵍ.',
    ramadanDateLabel: '8 ⴱⵕⴰⵢⵕ / February 8',
    ramadanMoonNote: 'ⵜⴰⵎⴰⵡⵜ: 8 ⴱⵕⴰⵢⵕ ⴷ ⴰⵙⴰⴽⵓⴷ ⴰⵎⵣⵡⴰⵔⵓ; ⵜⴰⵖⵜⴰⵙⵜ ⵜⴰⵎⴰⴷⴷⵓⴷⵜ ⵙ ⵜⵎⵔⵙⴰⵍ ⵜⵉⵏⴰⵎⵓⵔⵉⵏ.',

    prevStage: 'ⴰⵎⵣⵡⴰⵔⵓ',
    nextStage: 'ⴰⴹⴼⵉⵕ',
    autoAdvanceOn: 'ⴰⵎⵓⵜⵜⵉ: ⵉⵔⵎⴷ',
    autoAdvanceOff: 'ⴰⵎⵓⵜⵜⵉ: ⵉⴱⴷⴷ',
    effectsOn: 'ⵉⵜⵔⴰⵏ: ⵔⵎⴰⵏ',
    effectsOff: 'ⵉⵜⵔⴰⵏ: ⵙⴱⴷⴷ',
    replayBtn: 'ⴰⵍⵙ',
    rememberSession: 'ⵛⴼⵓ ⵖⴼ ⵓⵙⵜⴰⵢ ⴰⴷ',
    continueBtn: 'ⴽⵛⵎ ⵖⵔ ⵓⵙⵉⵜ',
    closeBtn: 'ⵇⵇⵏ',
    reopenPill: '2027 · ⵉⵏⵏⴰⵢⵔ · ⵕⴰⵎⴰⴹⴰⵏ',
  },
  zgh_latin: {
    ariaDialogLabel: 'Asfuglu: 2027, Yennayer 2977 d Ramaḍan',
    seasonBadge: 'Asfuglu Amusnaw • Madar Press.',
    stageTabs: {
      new_year: '1. 2027',
      yennayer: '2. Yennayer 2977',
      ramadan: '3. Ramaḍan',
    },
    newYearBadge: 'Ar tufat 2026 • Ansuf 2027',
    newYearTitle: 'Aseggas Amaynu 2027',
    newYearSubtitle:
      'Seg tesdawit n Qsenṭina 3 d Madar Press., nessaram-awen aseggas 2027 yeččuren d talwit d tumert.',
    fromToLabel: 'Asekcem ɣer 2027',

    yennayerBadge: 'Tameɣra taɣelnawt • 12 Yennayer 2027',
    yennayerTitle: 'Amenzu n Yennayer 2977',
    yennayerSubtitle:
      'Azul i tmagit tamaziɣt tadzayrit d yidles n temnaḍin-nneɣ merra.',
    yennayerDateLabel: '12 Yennayer 2027',
    yennayerActiveMessage: 'Aseggas Ameggaz 2977 i Lezzayer merra!',
    amazighYearTransition: 'Aseggas Amaziɣ',
    countdownTitle: 'Asiden ɣer 12 Yennayer 2027 (Lezzayer)',
    days: 'ussan',
    hours: 'tsaɛtin',
    minutes: 'ddqayeq',
    seconds: 'tsaniyin',
    algeriaFlagAlt: 'Acenyal n Lezzayer',
    amazighFlagAlt: 'Acenyal Amaziɣ (ⵣ)',
    algeriaFlagCaption: 'Lezzayer',
    amazighFlagCaption: 'Yennayer 2977',
    regionsAlgeriaHeading: 'Timnaḍin n Lezzayer:',
    regionsVariantHeading: 'Tinmal tidelsanin:',
    regions: [
      { id: 'chaoui', group: 'algeria', label: 'Icawiyen', greeting: 'Aseggas Ameggaz 2977 — Awras', note: 'Batna, Xencla, Um Lebwaqi, Tbesa.' },
      { id: 'kabyle', group: 'algeria', label: 'Iqvayliyen', greeting: 'Aseggas Ameggaz 2977 — Ǧerǧer', note: 'Tizi Wezzu, Bgayet, Tubiret.' },
      { id: 'mozabite', group: 'algeria', label: 'Imzabiyen', greeting: 'Aseggas Ameggaz 2977 — Mẓab', note: 'Taɣerdayt — tiwizi d tdukli.' },
      { id: 'tuareg', group: 'algeria', label: 'Itargiyen', greeting: 'Awatay Ambark 2977 — Ahaggar', note: 'Tamenɣast, Ǧanet d Tassili.' },
      { id: 'atlas', group: 'variant', label: 'Aṭlas', greeting: 'Asggʷas Ambarki 2977 — Aṭlas', note: 'Tdukli tadelsant n Tmazɣa.' },
      { id: 'rif', group: 'variant', label: 'Arrif', greeting: 'Aseggas Ameggaz 2977 — Arrif', note: 'Asfuglu ucrik n Yennayer.' },
    ],

    ramadanBadge: '8 Furar / February 8',
    ramadanTitle: 'Ramaḍan Mubarak',
    ramadanSubtitle: 'Ayyur n Ramaḍan d talwit d lbaraka i Lezzayer d umaḍal.',
    ramadanDateLabel: '8 Furar 2027',
    ramadanMoonNote: 'Tamawt: 8 Furar d azemz amenzu kan; atabet unṣib s yiduba unṣiben n tmuɣli n wayyur.',

    prevStage: 'Uezwar',
    nextStage: 'Uḍfir',
    autoAdvanceOn: 'Awurman: Yermed',
    autoAdvanceOff: 'Awurman: Yeḥbes',
    effectsOn: 'Itran: Remden',
    effectsOff: 'Itran: Susmen',
    replayBtn: 'Ales',
    rememberSession: 'Cfu ɣef ufran-agi i tɣimit-a',
    continueBtn: 'Kemmel ɣer usmel',
    closeBtn: 'Mdel',
    reopenPill: '2027 · Yennayer · Ramaḍan',
  },
  en: {
    ariaDialogLabel: 'Madar Press Celebrations: 2027, Yennayer 2977 & Ramadan',
    seasonBadge: 'Interactive Seasonal Showcase • Madar Press.',
    stageTabs: {
      new_year: '1. Welcome 2027',
      yennayer: '2. Yennayer 2977',
      ramadan: '3. Ramadan',
    },
    newYearBadge: 'Farewell 2026 • Welcome 2027',
    newYearTitle: 'Happy New Year 2027',
    newYearSubtitle:
      'From the University of Constantine 3 and the Madar Press newsroom, wishing you a bright, peaceful, and inspiring 2027.',
    fromToLabel: 'Transitioning to the New Year',

    yennayerBadge: 'Algerian National Celebration • 12 January 2027',
    yennayerTitle: 'Amazigh New Year — Yennayer 2977',
    yennayerSubtitle:
      'Celebrating Algeria’s deeply rooted Amazigh heritage and vibrant regional traditions across North Africa.',
    yennayerDateLabel: '12 January 2027',
    yennayerActiveMessage: 'Assegwas Ameggaz 2977! Peace and joy across Algeria and North Africa.',
    amazighYearTransition: 'Amazigh Year',
    countdownTitle: 'Countdown to Yennayer (12 Jan 2027 — Algiers Time)',
    days: 'days',
    hours: 'hrs',
    minutes: 'min',
    seconds: 'sec',
    algeriaFlagAlt: 'National Flag of Algeria',
    amazighFlagAlt: 'Amazigh Flag with Yaz Symbol (ⵣ)',
    algeriaFlagCaption: 'Algeria',
    amazighFlagCaption: 'Yennayer 2977',
    regionsAlgeriaHeading: 'Algeria Regions:',
    regionsVariantHeading: 'Cultural Variants:',
    regions: [
      { id: 'chaoui', group: 'algeria', label: 'Chaoui', greeting: 'Assegas Ameggaz 2977 — Aurès', note: 'Celebrated in Batna, Khenchela, Oum El Bouaghi & Tebessa.' },
      { id: 'kabyle', group: 'algeria', label: 'Kabyle', greeting: 'Aseggas Ameggaz 2977 — Djurdjura', note: 'Amenzu n Yennayer gatherings across Tizi Ouzou, Béjaïa & Bouira.' },
      { id: 'mozabite', group: 'algeria', label: 'Mozabite', greeting: 'Assegas Ameggaz 2977 — M’zab', note: 'Solidarity and heritage feasts across Ghardaïa’s historic ksour.' },
      { id: 'tuareg', group: 'algeria', label: 'Tuareg', greeting: 'Awatay Ambark 2977 — Ahaggar & Tassili', note: 'Warm wishes from Tamanrasset, Djanet & In Salah.' },
      { id: 'atlas', group: 'variant', label: 'Atlas', greeting: 'Asggʷas Ambarki 2977 — Atlas', note: 'Shared Maghreb cultural celebration of the agrarian new year.' },
      { id: 'rif', group: 'variant', label: 'Rif', greeting: 'Aseggas Ameggaz 2977 — Rif', note: 'Respectful North African variant honoring common heritage.' },
    ],

    ramadanBadge: 'Expected • 8 February 2027',
    ramadanTitle: 'Ramadan Mubarak',
    ramadanSubtitle:
      'Madar Press extends warm wishes for a blessed, peaceful, and spiritually uplifting holy month of Ramadan to Algeria and the Muslim world.',
    ramadanDateLabel: 'Expected: February 8, 2027',
    ramadanMoonNote:
      'Note: February 8 is the expected astronomical date; exact start confirmation follows official moon-sighting authorities.',

    prevStage: 'Prev',
    nextStage: 'Next',
    autoAdvanceOn: 'Auto-play: On',
    autoAdvanceOff: 'Auto-play: Off',
    effectsOn: 'Fireworks: On',
    effectsOff: 'Fireworks: Off',
    replayBtn: 'Replay',
    rememberSession: 'Remember for this session',
    continueBtn: 'Continue to site',
    closeBtn: 'Close',
    reopenPill: '2027 · Yennayer · Ramadan',
  },
  fr: {
    ariaDialogLabel: 'Célébrations Madar Press : 2027, Yennayer 2977 et Ramadan',
    seasonBadge: 'Vitrine Saisonnière Interactive • Madar Press.',
    stageTabs: {
      new_year: '1. Bienvenue 2027',
      yennayer: '2. Yennayer 2977',
      ramadan: '3. Ramadan',
    },
    newYearBadge: 'Au revoir 2026 • Bienvenue 2027',
    newYearTitle: 'Bonne Année 2027',
    newYearSubtitle:
      'Depuis l’Université Constantine 3 et la rédaction de Madar Press., nos meilleurs vœux de paix et de réussite pour 2027.',
    fromToLabel: 'Passage vers la nouvelle année',

    yennayerBadge: 'Fête nationale algérienne • 12 janvier 2027',
    yennayerTitle: 'Nouvel An Amazigh — Yennayer 2977',
    yennayerSubtitle:
      'Hommage au patrimoine amazigh algérien et à la richesse culturelle de ses régions.',
    yennayerDateLabel: '12 janvier 2027',
    yennayerActiveMessage: 'Assegwas Ameggaz 2977 ! Meilleurs vœux à toute l’Algérie.',
    amazighYearTransition: 'Année amazighe',
    countdownTitle: 'Compte à rebours vers Yennayer (12 janv. 2027 — Alger)',
    days: 'jours',
    hours: 'h',
    minutes: 'min',
    seconds: 's',
    algeriaFlagAlt: 'Drapeau national de l’Algérie',
    amazighFlagAlt: 'Drapeau amazigh avec symbole Yaz (ⵣ)',
    algeriaFlagCaption: 'Algérie',
    amazighFlagCaption: 'Yennayer 2977',
    regionsAlgeriaHeading: 'Régions d’Algérie :',
    regionsVariantHeading: 'Variantes culturelles :',
    regions: [
      { id: 'chaoui', group: 'algeria', label: 'Chaoui', greeting: 'Assegas Ameggaz 2977 — Aurès', note: 'Traditions de Batna, Khenchela, Oum El Bouaghi et Tébessa.' },
      { id: 'kabyle', group: 'algeria', label: 'Kabyle', greeting: 'Aseggas Ameggaz 2977 — Djurdjura', note: 'Amenzu n Yennayer à Tizi Ouzou, Béjaïa et Bouira.' },
      { id: 'mozabite', group: 'algeria', label: 'Mozabite', greeting: 'Assegas Ameggaz 2977 — M’zab', note: 'Solidarité et partage dans les ksour de Ghardaïa.' },
      { id: 'tuareg', group: 'algeria', label: 'Touareg', greeting: 'Awatay Ambark 2977 — Ahaggar', note: 'Vœux de paix depuis Tamanrasset, Djanet et In Salah.' },
      { id: 'atlas', group: 'variant', label: 'Atlas', greeting: 'Asggʷas Ambarki 2977 — Atlas', note: 'Célébration maghrébine du nouvel an agraire.' },
      { id: 'rif', group: 'variant', label: 'Rif', greeting: 'Aseggas Ameggaz 2977 — Rif', note: 'Variante nord-africaine partageant le même héritage.' },
    ],

    ramadanBadge: 'Prévu • 8 février 2027',
    ramadanTitle: 'Ramadan Moubarak',
    ramadanSubtitle:
      'Madar Press. vous adresse ses vœux les plus chaleureux de paix, de santé et de sérénité pour ce mois sacré.',
    ramadanDateLabel: 'Prévu : 8 février 2027',
    ramadanMoonNote:
      'Note : la date du 8 février est prévisionnelle ; la confirmation exacte dépend des autorités officielles d’observation lunaire.',

    prevStage: 'Préc.',
    nextStage: 'Suiv.',
    autoAdvanceOn: 'Auto : Activé',
    autoAdvanceOff: 'Auto : Arrêt',
    effectsOn: 'Feux : Activés',
    effectsOff: 'Feux : Coupés',
    replayBtn: 'Rejouer',
    rememberSession: 'Mémoriser pour cette session',
    continueBtn: 'Continuer vers le site',
    closeBtn: 'Fermer',
    reopenPill: '2027 · Yennayer · Ramadan',
  },
  zh: {
    ariaDialogLabel: '马达尔新闻庆典：2027新年、延纳耶尔2977与斋月',
    seasonBadge: '互动节日庆典 • 马达尔新闻.',
    stageTabs: {
      new_year: '1. 迎接 2027',
      yennayer: '2. 延纳耶尔 2977',
      ramadan: '3. 斋月祝福',
    },
    newYearBadge: '辞别 2026 • 迎接 2027',
    newYearTitle: '2027 新年快乐',
    newYearSubtitle:
      '来自君士坦丁第三大学与马达尔新闻编辑部：祝您2027年平安顺遂、事业有成。',
    fromToLabel: '迈向新的一年',

    yennayerBadge: '阿尔及利亚全国庆典 • 2027年1月12日',
    yennayerTitle: '阿马齐格新年 — 延纳耶尔 2977',
    yennayerSubtitle:
      '礼赞阿尔及利亚深厚的阿马齐格文化遗产及各地多元传统。',
    yennayerDateLabel: '2027年1月12日',
    yennayerActiveMessage: '延纳耶尔 2977 快乐！祝福阿尔及利亚平安喜乐。',
    amazighYearTransition: '阿马齐格历',
    countdownTitle: '距离延纳耶尔节（2027年1月12日 阿尔及尔时间）',
    days: '天',
    hours: '时',
    minutes: '分',
    seconds: '秒',
    algeriaFlagAlt: '阿尔及利亚国旗',
    amazighFlagAlt: '阿马齐格旗帜 (ⵣ)',
    algeriaFlagCaption: '阿尔及利亚',
    amazighFlagCaption: '延纳耶尔 2977',
    regionsAlgeriaHeading: '阿尔及利亚地区：',
    regionsVariantHeading: '北非文化分支：',
    regions: [
      { id: 'chaoui', group: 'algeria', label: '沙维 (Chaoui)', greeting: 'Assegas Ameggaz 2977 — 奥雷斯', note: '巴特纳、罕西拉与泰贝萨传统庆典。' },
      { id: 'kabyle', group: 'algeria', label: '卡拜尔 (Kabyle)', greeting: 'Aseggas Ameggaz 2977 — 朱尔朱拉', note: '提济乌祖与贝贾亚新年习俗。' },
      { id: 'mozabite', group: 'algeria', label: '姆扎布 (Mozabite)', greeting: 'Assegas Ameggaz 2977 — 姆扎布', note: '盖尔达耶团结共享的节日传统。' },
      { id: 'tuareg', group: 'algeria', label: '图阿雷格 (Tuareg)', greeting: 'Awatay Ambark 2977 — 阿哈加尔', note: '来自塔曼拉塞特与贾奈特的祝福。' },
      { id: 'atlas', group: 'variant', label: '阿特拉斯 (Atlas)', greeting: 'Asggʷas Ambarki 2977 — 阿特拉斯', note: '马格里布共享的农耕新年文化。' },
      { id: 'rif', group: 'variant', label: '里夫 (Rif)', greeting: 'Aseggas Ameggaz 2977 — 里夫', note: '北非共同文化遗产的节日问候。' },
    ],

    ramadanBadge: '预计 • 2027年2月8日',
    ramadanTitle: '斋月吉庆',
    ramadanSubtitle:
      '马达尔新闻诚挚祝愿阿尔及利亚及全球穆斯林在斋月中平安祥和、福泽绵长。',
    ramadanDateLabel: '预计：2027年2月8日',
    ramadanMoonNote:
      '提示：2月8日为预计日期，具体入斋时间以官方观月机构正式公告为准。',

    prevStage: '上一幕',
    nextStage: '下一幕',
    autoAdvanceOn: '自动播放：开',
    autoAdvanceOff: '自动播放：关',
    effectsOn: '烟花特效：开',
    effectsOff: '烟花特效：关',
    replayBtn: '重播',
    rememberSession: '本次会话不再提示',
    continueBtn: '继续浏览网站',
    closeBtn: '关闭',
    reopenPill: '2027 · 延纳耶尔 · 斋月',
  },
  es: {
    ariaDialogLabel: 'Celebraciones Madar Press: 2027, Yennayer 2977 y Ramadán',
    seasonBadge: 'Especial de Temporada • Madar Press.',
    stageTabs: {
      new_year: '1. Bienvenido 2027',
      yennayer: '2. Yennayer 2977',
      ramadan: '3. Ramadán',
    },
    newYearBadge: 'Adiós 2026 • Bienvenido 2027',
    newYearTitle: 'Feliz Año Nuevo 2027',
    newYearSubtitle:
      'Desde la Universidad Constantina 3 y la redacción de Madar Press., les deseamos un 2027 lleno de paz y logros.',
    fromToLabel: 'Transición al nuevo año',

    yennayerBadge: 'Fiesta nacional argelina • 12 de enero de 2027',
    yennayerTitle: 'Año Nuevo Amazigh — Yennayer 2977',
    yennayerSubtitle:
      'Celebrando el legado amazigh de Argelia y la diversidad cultural de sus regiones.',
    yennayerDateLabel: '12 de enero de 2027',
    yennayerActiveMessage: '¡Assegwas Ameggaz 2977! Paz y alegría para toda Argelia.',
    amazighYearTransition: 'Año amazigh',
    countdownTitle: 'Cuenta atrás para Yennayer (12 ene 2027 — Argel)',
    days: 'días',
    hours: 'h',
    minutes: 'min',
    seconds: 's',
    algeriaFlagAlt: 'Bandera de Argelia',
    amazighFlagAlt: 'Bandera amazigh (ⵣ)',
    algeriaFlagCaption: 'Argelia',
    amazighFlagCaption: 'Yennayer 2977',
    regionsAlgeriaHeading: 'Regiones de Argelia:',
    regionsVariantHeading: 'Variantes culturales:',
    regions: [
      { id: 'chaoui', group: 'algeria', label: 'Chaoui', greeting: 'Assegas Ameggaz 2977 — Aurès', note: 'Batna, Khenchela, Oum El Bouaghi y Tébessa.' },
      { id: 'kabyle', group: 'algeria', label: 'Cabilio', greeting: 'Aseggas Ameggaz 2977 — Djurdjura', note: 'Tradiciones de Tizi Ouzou, Béjaïa y Bouira.' },
      { id: 'mozabite', group: 'algeria', label: 'Mozabita', greeting: 'Assegas Ameggaz 2977 — M’zab', note: 'Encuentros y solidaridad en Ghardaïa.' },
      { id: 'tuareg', group: 'algeria', label: 'Tuareg', greeting: 'Awatay Ambark 2977 — Ahaggar', note: 'Saludos desde Tamanrasset, Djanet e In Salah.' },
      { id: 'atlas', group: 'variant', label: 'Atlas', greeting: 'Asggʷas Ambarki 2977 — Atlas', note: 'Celebración magrebí del año nuevo agrario.' },
      { id: 'rif', group: 'variant', label: 'Rif', greeting: 'Aseggas Ameggaz 2977 — Rif', note: 'Variante cultural del norte de África.' },
    ],

    ramadanBadge: 'Previsto • 8 de febrero de 2027',
    ramadanTitle: 'Ramadán Mubarak',
    ramadanSubtitle:
      'Madar Press. desea un mes sagrado de paz, bendiciones y solidaridad para Argelia y todo el mundo musulmán.',
    ramadanDateLabel: 'Previsto: 8 de febrero de 2027',
    ramadanMoonNote:
      'Nota: la fecha del 8 de febrero es estimada; la confirmación exacta depende de las autoridades oficiales de observación lunar.',

    prevStage: 'Ant.',
    nextStage: 'Sig.',
    autoAdvanceOn: 'Auto: Sí',
    autoAdvanceOff: 'Auto: No',
    effectsOn: 'Fuegos: Sí',
    effectsOff: 'Fuegos: No',
    replayBtn: 'Repetir',
    rememberSession: 'Recordar durante esta sesión',
    continueBtn: 'Continuar al sitio',
    closeBtn: 'Cerrar',
    reopenPill: '2027 · Yennayer · Ramadán',
  },
  tr: {
    ariaDialogLabel: 'Madar Press Kutlamaları: 2027, Yennayer 2977 ve Ramazan',
    seasonBadge: 'Etkileşimli Sezon Kutlaması • Madar Press.',
    stageTabs: {
      new_year: '1. Hoş Geldin 2027',
      yennayer: '2. Yennayer 2977',
      ramadan: '3. Ramazan',
    },
    newYearBadge: 'Elveda 2026 • Hoş Geldin 2027',
    newYearTitle: 'Mutlu Yıllar 2027',
    newYearSubtitle:
      'Konstantin 3 Üniversitesi ve Madar Press. haber merkezinden huzur ve başarı dolu bir 2027 dileriz.',
    fromToLabel: 'Yeni yıla geçiş',

    yennayerBadge: 'Cezayir ulusal bayramı • 12 Ocak 2027',
    yennayerTitle: 'Amaziğ Yeni Yılı — Yennayer 2977',
    yennayerSubtitle:
      'Cezayir’in köklü Amaziğ mirasını ve bölgelerinin kültürel çeşitliliğini kutluyoruz.',
    yennayerDateLabel: '12 Ocak 2027',
    yennayerActiveMessage: 'Assegwas Ameggaz 2977! Tüm Cezayir’e mutluluklar.',
    amazighYearTransition: 'Amaziğ Yılı',
    countdownTitle: 'Yennayer’e Geri Sayım (12 Oca 2027 — Cezayir)',
    days: 'gün',
    hours: 'sa',
    minutes: 'dk',
    seconds: 'sn',
    algeriaFlagAlt: 'Cezayir Bayrağı',
    amazighFlagAlt: 'Amaziğ Bayrağı (ⵣ)',
    algeriaFlagCaption: 'Cezayir',
    amazighFlagCaption: 'Yennayer 2977',
    regionsAlgeriaHeading: 'Cezayir Bölgeleri:',
    regionsVariantHeading: 'Kültürel Çeşitlilik:',
    regions: [
      { id: 'chaoui', group: 'algeria', label: 'Şavi (Chaoui)', greeting: 'Assegas Ameggaz 2977 — Aurès', note: 'Batna, Khenchela, Oum El Bouaghi ve Tebessa.' },
      { id: 'kabyle', group: 'algeria', label: 'Kabil (Kabyle)', greeting: 'Aseggas Ameggaz 2977 — Djurdjura', note: 'Tizi Ouzou, Béjaïa ve Bouira gelenekleri.' },
      { id: 'mozabite', group: 'algeria', label: 'Mozabit', greeting: 'Assegas Ameggaz 2977 — M’zab', note: 'Ghardaïa’da dayanışma ve miras sofraları.' },
      { id: 'tuareg', group: 'algeria', label: 'Tuareg', greeting: 'Awatay Ambark 2977 — Ahaggar', note: 'Tamanrasset, Djanet ve In Salah’tan selamlar.' },
      { id: 'atlas', group: 'variant', label: 'Atlas', greeting: 'Asggʷas Ambarki 2977 — Atlas', note: 'Mağrip ortak tarım yeni yılı kutlaması.' },
      { id: 'rif', group: 'variant', label: 'Rif', greeting: 'Aseggas Ameggaz 2977 — Rif', note: 'Kuzey Afrika ortak kültürel selamı.' },
    ],

    ramadanBadge: 'Beklenen • 8 Şubat 2027',
    ramadanTitle: 'Ramazan Mübarek',
    ramadanSubtitle:
      'Madar Press., Cezayir’e ve tüm İslam âlemine hayırlı, huzurlu ve bereketli bir Ramazan ayı diler.',
    ramadanDateLabel: 'Beklenen: 8 Şubat 2027',
    ramadanMoonNote:
      'Not: 8 Şubat tarihi tahminidir; kesin başlangıç resmi hilal gözlem makamlarınca doğrulanır.',

    prevStage: 'Önceki',
    nextStage: 'Sonraki',
    autoAdvanceOn: 'Otomatik: Açık',
    autoAdvanceOff: 'Otomatik: Kapalı',
    effectsOn: 'Efektler: Açık',
    effectsOff: 'Efektler: Kapalı',
    replayBtn: 'Tekrarla',
    rememberSession: 'Bu oturum için hatırla',
    continueBtn: 'Siteye devam et',
    closeBtn: 'Kapat',
    reopenPill: '2027 · Yennayer · Ramazan',
  },
};
