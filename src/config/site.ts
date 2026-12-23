import { JournalisticFormat, NavSection, NetworkChannelId } from '../types/news';

export const SITE_CONFIG = {
  title: 'مدار برس.',
  plainTitle: 'مدار برس',
  englishName: 'Madar Press',
  tagline: 'صوت لا يغيب... ومتابعة لا تهدأ',
  foundedDateIso: '2026-12-17',
  logoAssetPath:
    '/assets/aistudio/Gemini_Generated_Image_g867dwg867dwg867_ed0b036c.jpeg',
  creatorPortraitPath: '/assets/aistudio/photo_d_identite_dd0a89d7.jpg',
  emblems: {
    flag: '/assets/aistudio/Flag_of_Algeria.svg_1368f203.webp',
    algeriaSeal: '/assets/aistudio/Emblem_of_Algeria.svg_1c641bc8.webp',
    amazighYaz: '/assets/aistudio/Tifinagh_Letter_Yaz.svg_26341e4b.webp',
  },
  contactEmail: 'redaction@madarpress.dz',
  adsEmail: 'pub@madarpress.dz',
  copyrightArabicExact:
    'جميع الحقوق محفوظة © 2026 - مدار برس | تأسس بتاريخ: 17 ديسمبر 2026 | المقر: جامعة قسنطينة 3، كلية علوم الإعلام والاتصال والسمعي البصري، قسم الصحافة المكتوبة (الفوج الثالث - المجموعة الأولى) | إعداد وإشراف الطالب: العمري قدوشي (Lamri Gadouchi) بمشاركة الزميل: مهدي ينيس حيمر (Mehdi Yanis Himar) - سنة ثالثة ليسانس - السداسي الخامس 2026/2027',
  copyrightEnglishExact:
    'All Rights Reserved © 2026 - Madar Press | Founded: December 17, 2026 | Headquarters: University of Constantine 3, Faculty of Information, Communication and Audiovisual Sciences, Department of Print Journalism (Group 3 - Subgroup 1) | Prepared and Supervised by: Lamri Gadouchi (العمري قدوشي), with colleague credit: Mehdi Yanis Himar (مهدي ينيس حيمر) - 3rd Year Bachelor (Licence), 5th Semester 2026/2027',
};

export const NAV_SECTIONS: NavSection[] = [
  { id: 'home', label: 'الرئيسية' },
  { id: 'national', label: 'وطني' },
  { id: 'local', label: 'محلي' },
  { id: 'international', label: 'دولي' },
  { id: 'politics', label: 'سياسة' },
  { id: 'economy', label: 'اقتصاد' },
  { id: 'history', label: 'التاريخ الجزائري' },
  { id: 'education', label: 'تربية وتعليم عالي' },
  { id: 'culture', label: 'ثقافة وهوية' },
  { id: 'amazigh_identity', label: 'هوية أمازيغية' },
  { id: 'women_affairs', label: 'شؤون المرأة' },
  { id: 'religion_thought', label: 'الدين والفكر' },
  { id: 'society', label: 'مجتمع' },
  { id: 'sports', label: 'رياضة' },
];

export const JOURNALISTIC_FORMATS: {
  id: JournalisticFormat;
}[] = [
  { id: 'الخبر الإلكتروني' },
  { id: 'القصة الصحفية الإلكترونية' },
  { id: 'التقرير الإلكتروني' },
  { id: 'التحقيق الاستقصائي' },
  { id: 'الحوار الإلكتروني' },
  { id: 'المقال الرقمي' },
];

export const NETWORK_CHANNELS: {
  id: NetworkChannelId;
}[] = [
  { id: 'live' },
  { id: 'documentary' },
  { id: 'comedy' },
  { id: 'science_tech' },
  { id: 'health' },
  { id: 'algeria_amazigh' },
];

export const DIGITAL_MEDIA_TRAIT_IDS = [
  'omnipresence',
  'flexibility',
  'anti_censorship',
  'communication',
  'interactivity',
  'updating',
] as const;

export const WEB_EDITING_PRINCIPLE_IDS = [
  'accuracy',
  'clarity',
  'responsibility',
  'simplicity',
  'brevity',
  'scannability',
  'objectivity',
] as const;

export const SOCIAL_PLATFORM_LINKS = [
  { id: 'facebook', url: 'https://facebook.com' },
  { id: 'instagram', url: 'https://instagram.com' },
  { id: 'youtube', url: 'https://youtube.com' },
  { id: 'tiktok', url: 'https://tiktok.com' },
  { id: 'x', url: 'https://x.com' },
  { id: 'google_news', url: 'https://news.google.com' },
  { id: 'nabd', url: 'https://nabd.com' },
];
