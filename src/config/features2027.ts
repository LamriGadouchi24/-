import { LanguageCode } from '../types/news';

export type PaymentMethodId = 'visa' | 'edahabia' | 'djezzy_cash';

export interface PaymentGatewayItem {
  id: PaymentMethodId;
  label: string;
  sub: string;
  payBtnLabel: string;
  defaultUrl: string;
}

export interface Features2027Copy {
  // Auth header
  createAccountShort: string;
  fontResetLabel: string;
  fontIncreaseLabel: string;
  fontDecreaseLabel: string;
  // Exclusive News Desk (APS Partnership)
  deskBadge: string;
  deskApsTag: string;
  deskTitle: string;
  deskSubtitle: string;
  deskCta: string;
  deskDirectPayHeading: string;
  deskModalTitle: string;
  deskDemoNotice: string;
  deskOrgLabel: string;
  deskEmailLabel: string;
  deskSectorLabel: string;
  deskTierLabel: string;
  deskBriefLabel: string;
  deskPaymentLabel: string;
  deskSubmitBtn: string;
  deskGoToGatewayBtn: string;
  deskRedirectNotice: string;
  deskClose: string;
  sectors: string[];
  tiers: { id: string; label: string; desc: string }[];
  paymentMethods: PaymentGatewayItem[];
  // 2027 Journalism verification modules
  verifyVerified: string;
  verifyCrossChecked: string;
  verifyDeveloping: string;
  briefHeading: string;
  audioListenCta: string;
  factTimelineHeading: string;
  factStep1: string;
  factStep2: string;
  factStep3: string;
  savedDossiersBtn: string;
  // AI Assistant multi-provider & diagnostics
  aiRetryBtn: string;
  aiTimeoutErr: string;
  aiProviderLabel: string;
  aiDiagnosticLabel: string;
  aiEmptyErr: string;
  aiSelectProviderLabel: string;
  aiModelLabel: string;
  aiReadyLabel: string;
  aiKeyMissingLabel: string;
  aiCheckingLabel: string;
  aiRefreshHealthLabel: string;
  aiMissingKeyNote: string;
}

const DEFAULT_GATEWAY_URLS: Record<PaymentMethodId, string> = {
  visa: 'https://www.visa.com',
  edahabia: 'https://baridimob.poste.dz',
  djezzy_cash: 'https://www.djezzy.dz',
};

export function getOfficialGatewayUrl(id: PaymentMethodId): string {
  const env = import.meta.env as Record<string, string | undefined>;
  const custom =
    id === 'visa'
      ? env.VITE_VISA_CHECKOUT_URL
      : id === 'edahabia'
        ? env.VITE_EDAHABIA_CHECKOUT_URL
        : env.VITE_DJEZZY_CASH_CHECKOUT_URL;
  if (custom && /^https?:\/\//i.test(custom.trim())) {
    return custom.trim();
  }
  return DEFAULT_GATEWAY_URLS[id];
}

export const FEATURES_2027_COPY: Record<LanguageCode, Features2027Copy> = {
  ar: {
    createAccountShort: 'إنشاء الحساب',
    fontResetLabel: 'إعادة ضبط حجم الخط',
    fontIncreaseLabel: 'تكبير الخط',
    fontDecreaseLabel: 'تصغير الخط',
    deskBadge: 'خدمة الأخبار الحصرية — فترة تجريبية (بيتا)',
    deskApsTag: 'بالشراكة والتنسيق مع وكالة الأنباء الجزائرية (APS) — نموذج تجريبي',
    deskTitle: 'مكتب الأخبار الحصرية والاستخبارات الميدانية',
    deskSubtitle:
      'ترخيص السبق الصحفي والمواد الميدانية لقنوات التلفزة، الإذاعات، والمنصات الإخبارية بالتنسيق المقترح مع وكالة الأنباء الجزائرية (APS). هذه البوابة حالياً في فترة تجريبية (بيتا / غير حقيقية مالياً).',
    deskCta: 'الدفع حالياً',
    deskDirectPayHeading: 'بوابات الدفع الرسمية المعتمدة (معاينة تجريبية — بيتا):',
    deskModalTitle: 'الانتقال إلى بوابة الدفع الرسمية — شراكة APS (بيتا)',
    deskDemoNotice:
      'فترة تجريبية بيتا — خدمة تجريبية وغير حقيقية مالياً: لا تتم أي تسوية بنكية أو خصم فعلي داخل مدار برس، وإنما يتم توجيهك إلى البوابة الرسمية للمزوّد المعتمد عند توفر بيانات الاعتماد.',
    deskOrgLabel: 'اسم القناة / المؤسسة الإعلامية',
    deskEmailLabel: 'البريد الإلكتروني المهني',
    deskSectorLabel: 'القطاع الإخباري',
    deskTierLabel: 'باقة الحصرية',
    deskBriefLabel: 'ملاحظة أو عنوان المادة الحصرية المطلوبة (اختياري)',
    deskPaymentLabel: 'اختر بوابة الدفع الرسمية المعتمدة (3 وسائل فقط)',
    deskSubmitBtn: 'الدفع حالياً',
    deskGoToGatewayBtn: 'الانتقال إلى بوابة الدفع الرسمية',
    deskRedirectNotice: 'تم فتح بوابة الدفع الرسمية في نافذة جديدة بأمان:',
    deskClose: 'إغلاق',
    sectors: ['وطني وسياسة', 'اقتصاد وطاقة', 'تحقيقات استقصائية', 'رياضة', 'الساحل والمغرب العربي', 'ثقافة وهوية'],
    tiers: [
      { id: 'window_24h', label: 'نافذة حصرية 24 ساعة', desc: 'أولوية البث قبل الإتاحة العامة' },
      { id: 'full_buyout', label: 'ملكية حصرية كاملة', desc: 'تقرير ومادة خام غير منشورة لجهة واحدة' },
      { id: 'live_feed', label: 'شراكة بث مباشر', desc: 'ربط ميداني وتدفق مستمر للقنوات' },
    ],
    paymentMethods: [
      {
        id: 'visa',
        label: 'Visa',
        sub: 'البوابة الدولية الرسمية',
        payBtnLabel: 'الدفع الآن عبر Visa',
        defaultUrl: DEFAULT_GATEWAY_URLS.visa,
      },
      {
        id: 'edahabia',
        label: 'البطاقة الذهبية (Edahabia)',
        sub: 'بريد الجزائر — Algérie Poste',
        payBtnLabel: 'الدفع الآن عبر الذهبية',
        defaultUrl: DEFAULT_GATEWAY_URLS.edahabia,
      },
      {
        id: 'djezzy_cash',
        label: 'Djezzy Cash',
        sub: 'بوابة الدفع الرقمي الرسمية',
        payBtnLabel: 'الدفع الآن عبر Djezzy Cash',
        defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash,
      },
    ],
    verifyVerified: 'موثّق المصدر',
    verifyCrossChecked: 'مدقّق متعدد المصادر',
    verifyDeveloping: 'تغطية جارية',
    briefHeading: 'الخلاصة السريعة — موجز 2027',
    audioListenCta: 'استماع صوتي للمقال',
    factTimelineHeading: 'سجل التحقق من المصادر',
    factStep1: 'رصد المادة ومطابقة المصدر الأولي',
    factStep2: 'مراجعة تحريرية وتدقيق الأرقام والسياق',
    factStep3: 'نشر موثّق عبر غرفة أخبار مدار برس.',
    savedDossiersBtn: 'الملفات المحفوظة',
    aiRetryBtn: 'إعادة المحاولة',
    aiTimeoutErr: 'انتهت مهلة انتظار الاستجابة من الخادم.',
    aiProviderLabel: 'المزوّد',
    aiDiagnosticLabel: 'تفاصيل التشخيص',
    aiEmptyErr: 'لم يصل رد نصي من مزوّد الذكاء الاصطناعي.',
    aiSelectProviderLabel: 'اختر محرّك الذكاء الاصطناعي:',
    aiModelLabel: 'النموذج',
    aiReadyLabel: 'جاهز',
    aiKeyMissingLabel: 'يتطلب مفتاح API',
    aiCheckingLabel: 'فحص...',
    aiRefreshHealthLabel: 'تحديث الحالة',
    aiMissingKeyNote: 'هذا المزوّد غير مُعدّ حالياً في متغيرات البيئة (Vercel).',
  },
  zgh_tifinagh: {
    createAccountShort: 'ⵙⵏⵓⵍⴼⵓ ⴰⵎⵉⴹⴰⵏ',
    fontResetLabel: 'ⴰⵙⴰⵜⵓ ⴰⵎⵣⵡⴰⵔⵓ',
    fontIncreaseLabel: 'ⵙⵙⵉⵎⵖⵓⵔ ⵜⵉⵔⵔⴰ',
    fontDecreaseLabel: 'ⵙⵙⵉⵎⵥⵉ ⵜⵉⵔⵔⴰ',
    deskBadge: 'ⵜⴰⵏⴰⴼⵓⵜ ⵏ ⵉⵙⴰⵍⵏ ⵉⵎⵥⵍⵉⵢⵏ',
    deskApsTag: 'ⵙ ⵜⵎⴷⵔⴰⵡⵜ ⴷ ⵜⵏⴳⴰ ⵏ ⵉⵙⴰⵍⵏ ⵏ ⴷⵣⴰⵢⵔ (APS)',
    deskTitle: 'ⴰⵙⵉⵔⴰ ⵏ ⵉⵙⴰⵍⵏ ⵉⵎⵥⵍⵉⵢⵏ ⵉ ⵜⴱⴰⴷⵓⵜⵉⵏ',
    deskSubtitle: 'ⵜⵓⵔⴰⴳⵜ ⵏ ⵉⵏⵖⵎⵉⵙⵏ ⵉⵎⵥⵍⵉⵢⵏ ⵙ ⵜⵎⴷⵔⴰⵡⵜ ⴷ APS.',
    deskCta: 'ⴼⵔⵓ ⵜⵓⵔⴰ',
    deskDirectPayHeading: 'ⵜⵉⵡⵡⵓⵔⴰ ⵏ ⵓⴼⵔⴰ ⵜⵓⵏⵚⵉⴱⵉⵏ:',
    deskModalTitle: 'ⵜⴰⵡⵡⵓⵔⵜ ⵏ ⵓⴼⵔⴰ — APS',
    deskDemoNotice: 'ⴰⴷ ⵜⴻⴷⴷⵓⴷ ⵖⵔ ⵜⴰⵡⵡⵓⵔⵜ ⵜⵓⵏⵚⵉⴱⵜ ⵏ ⵓⴼⵔⴰ.',
    deskOrgLabel: 'ⵜⴰⴱⴰⴷⵓⵜ / ⵜⴰⵎⵔⵙⵍⵜ',
    deskEmailLabel: 'ⵉⵎⴰⵢⵍ',
    deskSectorLabel: 'ⵉⴳⵔ',
    deskTierLabel: 'ⵜⴰⵏⴰⴼⵓⵜ',
    deskBriefLabel: 'ⵜⵉⴼⴰⵙⵉⵡⵉⵏ',
    deskPaymentLabel: 'ⵜⵉⵖⴰⵔⴰⵙⵉⵏ ⵏ ⵓⴼⵔⴰ (3)',
    deskSubmitBtn: 'ⴼⵔⵓ ⵜⵓⵔⴰ',
    deskGoToGatewayBtn: 'ⴷⴷⵓ ⵖⵔ ⵜⴰⵡⵡⵓⵔⵜ ⵏ ⵓⴼⵔⴰ',
    deskRedirectNotice: 'ⵜⴻⵜⵜⵡⴰⵔⵥⵎ ⵜⴰⵡⵡⵓⵔⵜ ⵏ ⵓⴼⵔⴰ:',
    deskClose: 'ⵇⵇⵏ',
    sectors: ['ⴰⵏⴰⵎⵓⵔ', 'ⵜⴰⴷⴰⵎⵙⴰ', 'ⵉⵔⵣⵣⵓⵜⵏ', 'ⵜⵓⵏⵏⵓⵏⵜ', 'ⵙⴰⵃⵍ', 'ⵜⴰⴷⵍⵙⴰ'],
    tiers: [
      { id: 'window_24h', label: '24 ⵜⵉⵙⵔⴰⴳⵉⵏ', desc: 'ⵜⴰⵎⵣⵡⴰⵔⵓⵜ ⴳ ⵓⵙⵏⵓⴱⴳ' },
      { id: 'full_buyout', label: 'ⴰⵎⵥⵍⵉ ⵓⵎⵎⵉⴷ', desc: 'ⵉ ⵢⵉⵡⵜ ⵜⴱⴰⴷⵓⵜ' },
      { id: 'live_feed', label: 'ⴰⵙⵓⵙⵔ ⵓⵙⵔⵉⴷ', desc: 'ⴰⵣⴷⴰⵢ ⵓⵙⵔⵉⴷ' },
    ],
    paymentMethods: [
      { id: 'visa', label: 'Visa', sub: 'ⴰⴼⵔⴰ ⴰⵎⴰⴹⵍⴰⵏ', payBtnLabel: 'ⴼⵔⵓ ⵙ Visa', defaultUrl: DEFAULT_GATEWAY_URLS.visa },
      { id: 'edahabia', label: 'Edahabia', sub: 'Algérie Poste', payBtnLabel: 'ⴼⵔⵓ ⵙ Edahabia', defaultUrl: DEFAULT_GATEWAY_URLS.edahabia },
      { id: 'djezzy_cash', label: 'Djezzy Cash', sub: 'Djezzy Official', payBtnLabel: 'ⴼⵔⵓ ⵙ Djezzy Cash', defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash },
    ],
    verifyVerified: 'ⵉⵜⵜⵓⵙⵏⵜⵎ',
    verifyCrossChecked: 'ⵉⵜⵜⵓⵙⵖⴷ',
    verifyDeveloping: 'ⵉⵜⵜⴷⴷⵓ',
    briefHeading: 'ⵜⴰⴳⵣⵓⵍⵜ ⵏ 2027',
    audioListenCta: 'ⵙⵙⴼⵍⴷ',
    factTimelineHeading: 'ⴰⵙⵉⴹⵏ ⵏ ⵓⵙⵖⴷ',
    factStep1: 'ⴰⵙⵎⵓⵏ ⵏ ⵉⵙⴰⵍⵏ',
    factStep2: 'ⴰⵙⵖⴷ ⵏ ⵓⵙⴰⴳⵎ',
    factStep3: 'ⴰⵙⵏⵓⴱⴳ ⴳ ⵎⴰⴷⴰⵔ ⴱⵔⵙ.',
    savedDossiersBtn: 'ⵉⵙⴷⴰⵡⵏ ⵉⵜⵜⵓⵃⴹⴰⵏ',
    aiRetryBtn: 'ⴰⵍⵙ ⴰⵔⵎ',
    aiTimeoutErr: 'ⵉⵣⵔⵉ ⵓⴽⵓⴷ ⵏ ⵓⵙⵎⴰⵢⵏⵓ.',
    aiProviderLabel: 'ⴰⵎⵙⴰⵙⴰ',
    aiDiagnosticLabel: 'ⵜⵉⴼⴰⵙⵉⵡⵉⵏ',
    aiEmptyErr: 'ⵓⵔ ⴷ ⵢⵓⵛⴽⵉ ⵓⵎⵙⴰⵡⴰⵍ.',
    aiSelectProviderLabel: 'ⴼⵔⵏ ⴰⵎⵙⴰⵙⴰ ⵏ AI:',
    aiModelLabel: 'ⴰⵎⵓⴷⵉⵍ',
    aiReadyLabel: 'ⵢⵓⵊⴰ',
    aiKeyMissingLabel: 'ⵢⵓⵙⴰ ⵜⴰⵙⴰⵔⵓⵜ API',
    aiCheckingLabel: 'ⴰⵙⵖⴷ...',
    aiRefreshHealthLabel: 'ⵙⵎⴰⵢⵏⵓ',
    aiMissingKeyNote: 'ⵜⴰⵙⴰⵔⵓⵜ API ⵓⵔ ⵜⴻⵜⵜⵓⵙⵔⵙ ⴳ Vercel.',
  },
  zgh_latin: {
    createAccountShort: 'Snulfu amiḍan',
    fontResetLabel: 'Ales tira',
    fontIncreaseLabel: 'Ssimɣur tira',
    fontDecreaseLabel: 'Ssimẓi tira',
    deskBadge: 'Ameẓlu n yisallen imuzzigen',
    deskApsTag: 'S ticcurka d Tnegga n Yisallen n Lezzayer (APS)',
    deskTitle: 'Ameẓlu n yisallen imuzzigen i tliẓriwin',
    deskSubtitle: 'Turagt n yisallen yettwasentmen s ticcurka d APS.',
    deskCta: 'Xelleṣ tura',
    deskDirectPayHeading: 'Tibbura n uxelleṣ tunṣibin:',
    deskModalTitle: 'Tawurt n uxelleṣ tunṣibt — APS',
    deskDemoNotice: 'Ad tedduḍ s tɣellist ɣer tewwurt tunṣibt n uxelleṣ.',
    deskOrgLabel: 'Taliẓrit / Tasga',
    deskEmailLabel: 'Imayl amsadur',
    deskSectorLabel: 'Aḥric',
    deskTierLabel: 'Tafada',
    deskBriefLabel: 'Asuter-ik',
    deskPaymentLabel: 'Fren tawurt tunṣibt (3)',
    deskSubmitBtn: 'Xelleṣ tura',
    deskGoToGatewayBtn: 'Ddu ɣer tewwurt tunṣibt',
    deskRedirectNotice: 'Teldi tewwurt tunṣibt n uxelleṣ:',
    deskClose: 'Mdel',
    sectors: ['Aɣelnaw', 'Tadamsa', 'Inadiyen', 'Addal', 'Saḥel', 'Idles'],
    tiers: [
      { id: 'window_24h', label: '24 tsaɛtin', desc: 'Tazwara deg ubeɛɛed' },
      { id: 'full_buyout', label: 'Amuzzig ummid', desc: 'I yiwet n tliẓrit' },
      { id: 'live_feed', label: 'Asali usrid', desc: 'Tuqqna tusridt' },
    ],
    paymentMethods: [
      { id: 'visa', label: 'Visa', sub: 'Agraɣlan', payBtnLabel: 'Xelleṣ s Visa', defaultUrl: DEFAULT_GATEWAY_URLS.visa },
      { id: 'edahabia', label: 'Edahabia', sub: 'Algérie Poste', payBtnLabel: 'Xelleṣ s Edahabia', defaultUrl: DEFAULT_GATEWAY_URLS.edahabia },
      { id: 'djezzy_cash', label: 'Djezzy Cash', sub: 'Djezzy Official', payBtnLabel: 'Xelleṣ s Djezzy Cash', defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash },
    ],
    verifyVerified: 'Yettwasentem',
    verifyCrossChecked: 'Yettwasqed',
    verifyDeveloping: 'Yettkemmil',
    briefHeading: 'Agzul n 2027',
    audioListenCta: 'Sel i umagrad',
    factTimelineHeading: 'Amezruy n usqed',
    factStep1: 'Akemmel seg uɣbalu amenzu',
    factStep2: 'Asqed n yizwilen d umeslay',
    factStep3: 'Asuffeɣ di Madar Press.',
    savedDossiersBtn: 'Isdawen yettwakelsen',
    aiRetryBtn: 'Ɛreḍ tikelt-nniḍen',
    aiTimeoutErr: 'Yekfa wakud n uraǧu.',
    aiProviderLabel: 'Amessawel',
    aiDiagnosticLabel: 'Afra',
    aiEmptyErr: 'Ulac tiririt seg AI.',
    aiSelectProviderLabel: 'Fren amessawel AI:',
    aiModelLabel: 'Amudil',
    aiReadyLabel: 'Yewjed',
    aiKeyMissingLabel: 'Yesra tasarut API',
    aiCheckingLabel: 'Asenqed...',
    aiRefreshHealthLabel: 'Sɣiwel',
    aiMissingKeyNote: 'Amessawel-a ur yesɛi ara tasarut di Vercel.',
  },
  en: {
    createAccountShort: 'Create Account',
    fontResetLabel: 'Reset text size',
    fontIncreaseLabel: 'Enlarge text',
    fontDecreaseLabel: 'Shrink text',
    deskBadge: 'Exclusive News Desk — BETA TRIAL',
    deskApsTag: 'Coordination Concept with Algeria Press Service (APS)',
    deskTitle: 'Exclusive News Desk for Media Channels',
    deskSubtitle:
      'Beta / non-real-settlement preview of scoop licensing and field intelligence for broadcasters in coordination with Algeria Press Service (APS).',
    deskCta: 'Pay Now (Beta)',
    deskDirectPayHeading: 'Official Payment Gateways (Beta / Trial Demo):',
    deskModalTitle: 'Proceed to Official Payment Gateway — BETA DEMO',
    deskDemoNotice:
      'BETA / TRIAL / NON-REAL-SETTLEMENT DEMO: No live charge or merchant settlement is processed on Madar Press. Links open official external portals (configurable via env vars).',
    deskOrgLabel: 'Channel / Media Organization',
    deskEmailLabel: 'Work Email',
    deskSectorLabel: 'Sector',
    deskTierLabel: 'Exclusivity Tier',
    deskBriefLabel: 'Topic or scoop reference (optional)',
    deskPaymentLabel: 'Select Official Payment Gateway (3 Verified Methods)',
    deskSubmitBtn: 'Pay Now',
    deskGoToGatewayBtn: 'Proceed to Official Payment Gateway',
    deskRedirectNotice: 'Official payment portal opened safely in a new tab:',
    deskClose: 'Close',
    sectors: ['National & Politics', 'Economy & Energy', 'Investigations', 'Sports', 'Maghreb & Sahel', 'Culture & Heritage'],
    tiers: [
      { id: 'window_24h', label: '24h Exclusive Window', desc: 'First-to-air broadcast lead' },
      { id: 'full_buyout', label: 'Full Buyout', desc: 'Unpublished report for one outlet' },
      { id: 'live_feed', label: 'Live Feed Partner', desc: 'Direct field relay & alerts' },
    ],
    paymentMethods: [
      { id: 'visa', label: 'Visa', sub: 'Official International Portal', payBtnLabel: 'Pay with Visa', defaultUrl: DEFAULT_GATEWAY_URLS.visa },
      { id: 'edahabia', label: 'Edahabia (Algérie Poste)', sub: 'Official Postal E-Payment', payBtnLabel: 'Pay with Edahabia', defaultUrl: DEFAULT_GATEWAY_URLS.edahabia },
      { id: 'djezzy_cash', label: 'Djezzy Cash', sub: 'Official Digital Wallet', payBtnLabel: 'Pay with Djezzy Cash', defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash },
    ],
    verifyVerified: 'Source Verified',
    verifyCrossChecked: 'Cross-Checked',
    verifyDeveloping: 'Developing',
    briefHeading: 'Key Takeaways — 2027 Brief',
    audioListenCta: 'Listen to Audio',
    factTimelineHeading: 'Fact-Check Timeline',
    factStep1: 'Primary source logging & attribution',
    factStep2: 'Multi-source numeric & context review',
    factStep3: 'Editorial clearance — Madar Press.',
    savedDossiersBtn: 'Saved Dossiers',
    aiRetryBtn: 'Retry',
    aiTimeoutErr: 'Request timed out waiting for the AI server.',
    aiProviderLabel: 'Provider',
    aiDiagnosticLabel: 'Diagnostics',
    aiEmptyErr: 'AI provider returned an empty response.',
    aiSelectProviderLabel: 'Select AI Provider:',
    aiModelLabel: 'Model',
    aiReadyLabel: 'Connected',
    aiKeyMissingLabel: 'API Key Missing',
    aiCheckingLabel: 'Checking...',
    aiRefreshHealthLabel: 'Refresh status',
    aiMissingKeyNote: 'API key not configured in Vercel environment variables.',
  },
  fr: {
    createAccountShort: 'Créer un compte',
    fontResetLabel: 'Réinitialiser la taille',
    fontIncreaseLabel: 'Agrandir le texte',
    fontDecreaseLabel: 'Réduire le texte',
    deskBadge: 'Exclusivités — VERSION BÊTA',
    deskApsTag: 'Coordination proposée avec l’Algérie Presse Service (APS)',
    deskTitle: 'Service d’Exclusivités pour les Chaînes Médias',
    deskSubtitle:
      'Aperçu bêta (sans paiement réel) de licences de scoops vérifiés en coordination avec l’APS.',
    deskCta: 'Payer maintenant (Bêta)',
    deskDirectPayHeading: 'Passerelles officielles (Mode Bêta / Démo) :',
    deskModalTitle: 'Portail officiel — VERSION BÊTA DÉMO',
    deskDemoNotice:
      'VERSION BÊTA / ESSAI SANS TRANSACTION RÉELLE : aucun débit n’est effectué sur Madar Press. Les liens ouvrent les portails officiels externes.',
    deskOrgLabel: 'Chaîne / Organisation média',
    deskEmailLabel: 'E-mail professionnel',
    deskSectorLabel: 'Secteur',
    deskTierLabel: 'Niveau d’exclusivité',
    deskBriefLabel: 'Détails ou référence (optionnel)',
    deskPaymentLabel: 'Choisir la passerelle officielle (3 moyens)',
    deskSubmitBtn: 'Payer maintenant',
    deskGoToGatewayBtn: 'Accéder au portail de paiement officiel',
    deskRedirectNotice: 'Portail de paiement officiel ouvert dans un nouvel onglet :',
    deskClose: 'Fermer',
    sectors: ['National & Politique', 'Économie & Énergie', 'Enquêtes', 'Sport', 'Maghreb & Sahel', 'Culture'],
    tiers: [
      { id: 'window_24h', label: 'Fenêtre exclusive 24h', desc: 'Primeur avant diffusion' },
      { id: 'full_buyout', label: 'Exclusivité totale', desc: 'Contenu inédit unique' },
      { id: 'live_feed', label: 'Flux direct partenaire', desc: 'Relais terrain continu' },
    ],
    paymentMethods: [
      { id: 'visa', label: 'Visa', sub: 'Portail international officiel', payBtnLabel: 'Payer via Visa', defaultUrl: DEFAULT_GATEWAY_URLS.visa },
      { id: 'edahabia', label: 'Edahabia (Algérie Poste)', sub: 'Paiement postal officiel', payBtnLabel: 'Payer via Edahabia', defaultUrl: DEFAULT_GATEWAY_URLS.edahabia },
      { id: 'djezzy_cash', label: 'Djezzy Cash', sub: 'Portefeuille officiel', payBtnLabel: 'Payer via Djezzy Cash', defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash },
    ],
    verifyVerified: 'Source vérifiée',
    verifyCrossChecked: 'Recoupé',
    verifyDeveloping: 'En cours',
    briefHeading: 'Points clés — Brief 2027',
    audioListenCta: 'Écouter l’article',
    factTimelineHeading: 'Journal de vérification',
    factStep1: 'Enregistrement de la source primaire',
    factStep2: 'Recoupement éditorial et chiffré',
    factStep3: 'Validation finale — Madar Press.',
    savedDossiersBtn: 'Dossiers sauvegardés',
    aiRetryBtn: 'Réessayer',
    aiTimeoutErr: 'Délai d’attente dépassé pour le service IA.',
    aiProviderLabel: 'Fournisseur',
    aiDiagnosticLabel: 'Diagnostic',
    aiEmptyErr: 'Réponse vide du fournisseur IA.',
    aiSelectProviderLabel: 'Choisir le moteur IA :',
    aiModelLabel: 'Modèle',
    aiReadyLabel: 'Connecté',
    aiKeyMissingLabel: 'Clé API absente',
    aiCheckingLabel: 'Vérification...',
    aiRefreshHealthLabel: 'Actualiser',
    aiMissingKeyNote: 'Clé API non configurée dans les variables Vercel.',
  },
  zh: {
    createAccountShort: '创建账号',
    fontResetLabel: '重置字号',
    fontIncreaseLabel: '放大字号',
    fontDecreaseLabel: '缩小字号',
    deskBadge: '媒体机构独家新闻服务',
    deskApsTag: '与阿尔及利亚通讯社 (APS) 合作协调',
    deskTitle: '媒体机构独家新闻与现场情报服务',
    deskSubtitle: '面向电视台、广播电台及数字媒体的官方授权独家快讯与核实报道。',
    deskCta: '立即支付',
    deskDirectPayHeading: '官方支付通道：',
    deskModalTitle: '前往官方支付网关 — APS 合作',
    deskDemoNotice: '将安全跳转至官方支付服务商页面（在新标签页打开）。',
    deskOrgLabel: '频道/媒体机构名称',
    deskEmailLabel: '工作邮箱',
    deskSectorLabel: '新闻领域',
    deskTierLabel: '独家级别',
    deskBriefLabel: '需求备注（选填）',
    deskPaymentLabel: '选择官方支付方式（共 3 种）',
    deskSubmitBtn: '立即支付',
    deskGoToGatewayBtn: '前往官方支付网关',
    deskRedirectNotice: '已在新标签页打开官方支付门户：',
    deskClose: '关闭',
    sectors: ['国内与政治', '经济与能源', '深度调查', '体育', '马格里布与萨赫勒', '文化'],
    tiers: [
      { id: 'window_24h', label: '24小时独家窗口', desc: '优先播发权' },
      { id: 'full_buyout', label: '全独家买断', desc: '单家机构独占' },
      { id: 'live_feed', label: '直播合作源', desc: '持续现场连线' },
    ],
    paymentMethods: [
      { id: 'visa', label: 'Visa', sub: '官方国际通道', payBtnLabel: '使用 Visa 支付', defaultUrl: DEFAULT_GATEWAY_URLS.visa },
      { id: 'edahabia', label: 'Edahabia 金卡', sub: '阿尔及利亚邮政', payBtnLabel: '使用 Edahabia 支付', defaultUrl: DEFAULT_GATEWAY_URLS.edahabia },
      { id: 'djezzy_cash', label: 'Djezzy Cash', sub: '官方数字钱包', payBtnLabel: '使用 Djezzy Cash 支付', defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash },
    ],
    verifyVerified: '信源已核实',
    verifyCrossChecked: '多源交叉核验',
    verifyDeveloping: '持续更新',
    briefHeading: '核心要点 — 2027 简报',
    audioListenCta: '语音收听',
    factTimelineHeading: '核查时间线',
    factStep1: '登记原始信源',
    factStep2: '数据与背景交叉复核',
    factStep3: '马达尔新闻编辑部核准发布',
    savedDossiersBtn: '已存档案',
    aiRetryBtn: '重试',
    aiTimeoutErr: '请求智能服务超时。',
    aiProviderLabel: '服务商',
    aiDiagnosticLabel: '诊断信息',
    aiEmptyErr: '服务未返回有效内容。',
    aiSelectProviderLabel: '选择 AI 服务商：',
    aiModelLabel: '模型',
    aiReadyLabel: '已连接',
    aiKeyMissingLabel: '缺少 API 密钥',
    aiCheckingLabel: '检查中...',
    aiRefreshHealthLabel: '刷新状态',
    aiMissingKeyNote: '尚未在 Vercel 环境变量中配置密钥。',
  },
  es: {
    createAccountShort: 'Crear cuenta',
    fontResetLabel: 'Restablecer tamaño',
    fontIncreaseLabel: 'Aumentar texto',
    fontDecreaseLabel: 'Reducir texto',
    deskBadge: 'Noticias Exclusivas para Medios',
    deskApsTag: 'En colaboración con Algeria Press Service (APS)',
    deskTitle: 'Mesa de Noticias Exclusivas para Canales de Medios',
    deskSubtitle:
      'Licencias oficiales de exclusivas verificadas y crónicas de campo en coordinación con la agencia APS.',
    deskCta: 'Pagar ahora',
    deskDirectPayHeading: 'Pasarelas oficiales:',
    deskModalTitle: 'Ir a la pasarela oficial — Alianza APS',
    deskDemoNotice:
      'Serás redirigido de forma segura al portal oficial del proveedor en una nueva pestaña.',
    deskOrgLabel: 'Canal / Organización',
    deskEmailLabel: 'Correo profesional',
    deskSectorLabel: 'Sector',
    deskTierLabel: 'Nivel de exclusividad',
    deskBriefLabel: 'Detalles (opcional)',
    deskPaymentLabel: 'Seleccionar pasarela oficial (3 métodos)',
    deskSubmitBtn: 'Pagar ahora',
    deskGoToGatewayBtn: 'Ir a la pasarela de pago oficial',
    deskRedirectNotice: 'Portal de pago oficial abierto en una nueva pestaña:',
    deskClose: 'Cerrar',
    sectors: ['Nacional y Política', 'Economía', 'Investigación', 'Deportes', 'Magreb y Sahel', 'Cultura'],
    tiers: [
      { id: 'window_24h', label: 'Ventana exclusiva 24h', desc: 'Primicia inicial' },
      { id: 'full_buyout', label: 'Exclusiva total', desc: 'Un solo medio' },
      { id: 'live_feed', label: 'Señal en directo', desc: 'Enlace continuo' },
    ],
    paymentMethods: [
      { id: 'visa', label: 'Visa', sub: 'Portal internacional oficial', payBtnLabel: 'Pagar con Visa', defaultUrl: DEFAULT_GATEWAY_URLS.visa },
      { id: 'edahabia', label: 'Edahabia (Algérie Poste)', sub: 'Pago postal oficial', payBtnLabel: 'Pagar con Edahabia', defaultUrl: DEFAULT_GATEWAY_URLS.edahabia },
      { id: 'djezzy_cash', label: 'Djezzy Cash', sub: 'Cartera oficial', payBtnLabel: 'Pagar con Djezzy Cash', defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash },
    ],
    verifyVerified: 'Fuente verificada',
    verifyCrossChecked: 'Contrastado',
    verifyDeveloping: 'En desarrollo',
    briefHeading: 'Puntos clave — Resumen 2027',
    audioListenCta: 'Escuchar audio',
    factTimelineHeading: 'Cronología de verificación',
    factStep1: 'Registro de fuente primaria',
    factStep2: 'Revisión editorial y de datos',
    factStep3: 'Validación final — Madar Press.',
    savedDossiersBtn: 'Dossieres guardados',
    aiRetryBtn: 'Reintentar',
    aiTimeoutErr: 'Tiempo de espera agotado para el servicio de IA.',
    aiProviderLabel: 'Proveedor',
    aiDiagnosticLabel: 'Diagnóstico',
    aiEmptyErr: 'Respuesta vacía del proveedor de IA.',
    aiSelectProviderLabel: 'Seleccionar proveedor IA:',
    aiModelLabel: 'Modelo',
    aiReadyLabel: 'Conectado',
    aiKeyMissingLabel: 'Falta clave API',
    aiCheckingLabel: 'Comprobando...',
    aiRefreshHealthLabel: 'Actualizar',
    aiMissingKeyNote: 'Clave API no configurada en Vercel.',
  },
  tr: {
    createAccountShort: 'Hesap Oluştur',
    fontResetLabel: 'Yazı boyutunu sıfırla',
    fontIncreaseLabel: 'Yazıyı büyüt',
    fontDecreaseLabel: 'Yazıyı küçült',
    deskBadge: 'Özel Haber & Saha İstihbaratı',
    deskApsTag: 'Cezayir Basın Ajansı (APS) iş birliğiyle',
    deskTitle: 'Medya Kanalları İçin Özel Haber Servisi',
    deskSubtitle:
      'TV, radyo ve dijital haber merkezleri için APS koordinasyonunda doğrulanmış özel haber lisanslama.',
    deskCta: 'Şimdi Öde',
    deskDirectPayHeading: 'Resmî Ödeme Kanalları:',
    deskModalTitle: 'Resmî Ödeme Portalına Git — APS Ortaklığı',
    deskDemoNotice:
      'Yeni sekmede güvenli biçimde resmî ödeme sağlayıcısının portalına yönlendirileceksiniz.',
    deskOrgLabel: 'Kanal / Kurum Adı',
    deskEmailLabel: 'Kurumsal E-posta',
    deskSectorLabel: 'Sektör',
    deskTierLabel: 'Münhasırlık Düzeyi',
    deskBriefLabel: 'Notlar (isteğe bağlı)',
    deskPaymentLabel: 'Resmî ödeme yöntemini seçin (3 yöntem)',
    deskSubmitBtn: 'Şimdi Öde',
    deskGoToGatewayBtn: 'Resmî Ödeme Portalına Geç',
    deskRedirectNotice: 'Resmî ödeme portalı yeni sekmede açıldı:',
    deskClose: 'Kapat',
    sectors: ['Ulusal & Siyaset', 'Ekonomi', 'Araştırma', 'Spor', 'Mağrip & Sahel', 'Kültür'],
    tiers: [
      { id: 'window_24h', label: '24 Saat Özel Pencere', desc: 'İlk yayın hakkı' },
      { id: 'full_buyout', label: 'Tam Münhasırlık', desc: 'Tek kuruma özel' },
      { id: 'live_feed', label: 'Canlı Yayın Ortağı', desc: 'Sürekli saha akışı' },
    ],
    paymentMethods: [
      { id: 'visa', label: 'Visa', sub: 'Resmî uluslararası portal', payBtnLabel: 'Visa ile Öde', defaultUrl: DEFAULT_GATEWAY_URLS.visa },
      { id: 'edahabia', label: 'Edahabia (Algérie Poste)', sub: 'Resmî posta ödemesi', payBtnLabel: 'Edahabia ile Öde', defaultUrl: DEFAULT_GATEWAY_URLS.edahabia },
      { id: 'djezzy_cash', label: 'Djezzy Cash', sub: 'Resmî dijital cüzdan', payBtnLabel: 'Djezzy Cash ile Öde', defaultUrl: DEFAULT_GATEWAY_URLS.djezzy_cash },
    ],
    verifyVerified: 'Kaynak Doğrulandı',
    verifyCrossChecked: 'Çapraz Kontrol',
    verifyDeveloping: 'Gelişiyor',
    briefHeading: 'Önemli Başlıklar — 2027 Özeti',
    audioListenCta: 'Sesli Dinle',
    factTimelineHeading: 'Doğrulama Zaman Çizelgesi',
    factStep1: 'Birincil kaynak kaydı',
    factStep2: 'Çoklu kaynak ve veri kontrolü',
    factStep3: 'Madar Press. yayın onayı',
    savedDossiersBtn: 'Kayıtlı Dosyalar',
    aiRetryBtn: 'Tekrar Dene',
    aiTimeoutErr: 'Yapay zekâ sunucusu zaman aşımına uğradı.',
    aiProviderLabel: 'Sağlayıcı',
    aiDiagnosticLabel: 'Tanılama',
    aiEmptyErr: 'Sağlayıcıdan boş yanıt döndü.',
    aiSelectProviderLabel: 'AI sağlayıcısı seçin:',
    aiModelLabel: 'Model',
    aiReadyLabel: 'Bağlı',
    aiKeyMissingLabel: 'API Anahtarı Yok',
    aiCheckingLabel: 'Kontrol...',
    aiRefreshHealthLabel: 'Yenile',
    aiMissingKeyNote: 'API anahtarı Vercel ortam değişkenlerinde tanımlı değil.',
  },
};
