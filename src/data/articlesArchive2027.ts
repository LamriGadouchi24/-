import {
  Article,
  JournalisticFormat,
  NetworkChannelId,
  SectionId,
} from '../types/news';

interface WilayaSeed {
  ar: string;
  en: string;
  fr: string;
  countryCode: string;
  countryAr: string;
  countryEn: string;
  countryFr: string;
}

const LOCATIONS: WilayaSeed[] = [
  { ar: 'الجزائر العاصمة', en: 'Algiers', fr: 'Alger', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'قسنطينة', en: 'Constantine', fr: 'Constantine', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'وهران', en: 'Oran', fr: 'Oran', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'تيزي وزو', en: 'Tizi Ouzou', fr: 'Tizi Ouzou', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'بجاية', en: 'Bejaia', fr: 'Béjaïa', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'سطيف', en: 'Setif', fr: 'Sétif', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'عنابة', en: 'Annaba', fr: 'Annaba', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'تلمسان', en: 'Tlemcen', fr: 'Tlemcen', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'باتنة', en: 'Batna', fr: 'Batna', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'غرداية', en: 'Ghardaia', fr: 'Ghardaïa', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'تمنراست', en: 'Tamanrasset', fr: 'Tamanrasset', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'ورقلة', en: 'Ouargla', fr: 'Ouargla', countryCode: 'DZ', countryAr: 'الجزائر', countryEn: 'Algeria', countryFr: 'Algérie' },
  { ar: 'تونس', en: 'Tunis', fr: 'Tunis', countryCode: 'TN', countryAr: 'تونس', countryEn: 'Tunisia', countryFr: 'Tunisie' },
  { ar: 'القاهرة', en: 'Cairo', fr: 'Le Caire', countryCode: 'EG', countryAr: 'مصر', countryEn: 'Egypt', countryFr: 'Égypte' },
  { ar: 'بروكسل', en: 'Brussels', fr: 'Bruxelles', countryCode: 'BE', countryAr: 'بلجيكا', countryEn: 'Belgium', countryFr: 'Belgique' },
  { ar: 'نيويورك', en: 'New York', fr: 'New York', countryCode: 'US', countryAr: 'الولايات المتحدة', countryEn: 'United States', countryFr: 'États-Unis' },
  { ar: 'نواكشوط', en: 'Nouakchott', fr: 'Nouakchott', countryCode: 'MR', countryAr: 'موريتانيا', countryEn: 'Mauritania', countryFr: 'Mauritanie' },
  { ar: 'باماكو', en: 'Bamako', fr: 'Bamako', countryCode: 'ML', countryAr: 'مالي', countryEn: 'Mali', countryFr: 'Mali' },
];

const AUTHORS = [
  { ar: 'العمري قدوشي', en: 'Lamri Gadouchi', fr: 'Lamri Gadouchi', roleAr: 'محرر صحفي — مدار برس', roleEn: 'Staff Reporter — Madar Press', roleFr: 'Rédacteur — Madar Press' },
  { ar: 'مريم بوزيدي', en: 'Meriem Bouzidi', fr: 'Meriem Bouzidi', roleAr: 'مراسلة الشؤون الوطنية', roleEn: 'National Affairs Correspondent', roleFr: 'Correspondante nationale' },
  { ar: 'كريم بن علي', en: 'Karim Benali', fr: 'Karim Benali', roleAr: 'محلل اقتصادي وطاقوي', roleEn: 'Economy & Energy Analyst', roleFr: 'Analyste économie et énergie' },
  { ar: 'سارة حداد', en: 'Sara Haddad', fr: 'Sara Haddad', roleAr: 'صحفية ثقافية وتراثية', roleEn: 'Culture & Heritage Reporter', roleFr: 'Journaliste culture et patrimoine' },
  { ar: 'يوسف آيت علي', en: 'Youssef Ait Ali', fr: 'Youssef Ait Ali', roleAr: 'محرر الملفات الإفريقية', roleEn: 'Africa Desk Editor', roleFr: 'Éditeur Afrique' },
  { ar: 'ندى قاسمي', en: 'Nada Kasmi', fr: 'Nada Kasmi', roleAr: 'صحفية تقنية وتعليمية', roleEn: 'Tech & Education Journalist', roleFr: 'Journaliste tech et éducation' },
  { ar: 'طارق منصوري', en: 'Tarek Mansouri', fr: 'Tarek Mansouri', roleAr: 'مراسل الشؤون الرياضية', roleEn: 'Sports Correspondent', roleFr: 'Correspondant sport' },
  { ar: 'أمينة خالدي', en: 'Amina Khaldi', fr: 'Amina Khaldi', roleAr: 'باحثة في شؤون الأسرة والمجتمع', roleEn: 'Society & Family Desk', roleFr: 'Rubrique société' },
];

const ALL_SECTIONS: Exclude<SectionId, 'home'>[] = [
  'national',
  'local',
  'international',
  'politics',
  'economy',
  'history',
  'education',
  'culture',
  'amazigh_identity',
  'women_affairs',
  'religion_thought',
  'society',
  'sports',
];

const ALL_FORMATS: JournalisticFormat[] = [
  'الخبر الإلكتروني',
  'القصة الصحفية الإلكترونية',
  'التقرير الإلكتروني',
  'التحقيق الاستقصائي',
  'الحوار الإلكتروني',
  'المقال الرقمي',
];

const ALL_CHANNELS: NetworkChannelId[] = [
  'live',
  'documentary',
  'comedy',
  'science_tech',
  'health',
  'algeria_amazigh',
];

interface SectionMeta {
  image: string;
  topicsAr: string[];
  topicsEn: string[];
  topicsFr: string[];
  focusAr: string;
  focusEn: string;
  focusFr: string;
}

const SECTION_BANKS: Record<Exclude<SectionId, 'home'>, SectionMeta> = {
  national: {
    image: '/src/assets/images/algiers_white_city_morning_1797539064826.jpg',
    topicsAr: ['رقمنة الإدارة العمومية وتبسيط الخدمات', 'تحديث البنية التحتية للموانئ الوطنية', 'برامج السكن المدمج والمدن الذكية', 'توسيع خطوط السكك الحديدية نحو الهضاب', 'تعزيز الأمن المائي ومحطات التحلية'],
    topicsEn: ['Digital public administration services', 'Modernizing national port logistics', 'Smart urban housing expansion', 'Rail corridor links across the Highlands', 'Water security and desalination capacity'],
    topicsFr: ['Numérisation des services publics', 'Modernisation des ports nationaux', 'Expansion des villes intelligentes', 'Corridors ferroviaires vers les Hauts Plateaux', 'Sécurité hydrique et dessalement'],
    focusAr: 'تطورات السياسات الوطنية والتحوّل الإداري',
    focusEn: 'national policy and modernization milestones',
    focusFr: 'les politiques nationales et la modernisation',
  },
  local: {
    image: '/src/assets/images/constantine_bridges_malouf_heritage_1797586033413.jpg',
    topicsAr: ['تأهيل الأسواق البلدية والفضاءات الخضراء', 'مبادرات النقل الحضري الصديق للبيئة', 'إنشاء حاضنات محلية للمؤسسات المصغّرة', 'صيانة الطرق الولائية وفك العزلة', 'توسيع المكتبات البلدية ومراكز الشباب'],
    topicsEn: ['Upgrading municipal markets and green parks', 'Eco-friendly urban transit upgrades', 'Local micro-enterprise incubators', 'Provincial road maintenance connectivity', 'Community libraries and youth hubs'],
    topicsFr: ['Réhabilitation des marchés et espaces verts', 'Mobilité urbaine durable', 'Incubateurs locaux pour micro-entreprises', 'Entretien des routes de wilaya', 'Bibliothèques communales et espaces jeunes'],
    focusAr: 'الشأن المحلي والتنمية البلدية',
    focusEn: 'local governance and civic development',
    focusFr: 'le développement local et communal',
  },
  international: {
    image: '/src/assets/images/diplomatic_summit_hall_1797539065917.jpg',
    topicsAr: ['مشاورات متوسطية حول أمن الطاقة', 'توسيع الشراكات الإفريقية في التجارة الرقمية', 'قمم المناخ وآليات التمويل العادل', 'تعاون جامعي دولي في الذكاء الاصطناعي', 'ممرات النقل البحري المتوسطية'],
    topicsEn: ['Mediterranean consultations on energy security', 'Expanding African digital trade links', 'Climate summits and fair green finance', 'International university AI exchanges', 'Mediterranean maritime shipping corridors'],
    topicsFr: ['Consultations méditerranéennes sur l’énergie', 'Commerce numérique intra-africain', 'Sommets climatiques et finance verte', 'Coopération universitaire en IA', 'Corridors maritimes méditerranéens'],
    focusAr: 'العلاقات الدولية والتعاون الإقليمي',
    focusEn: 'international diplomacy and regional cooperation',
    focusFr: 'la diplomatie internationale et régionale',
  },
  politics: {
    image: '/src/assets/images/diplomatic_summit_hall_1797539065917.jpg',
    topicsAr: ['آليات تعزيز الشفافية والمشاركة المدنية', 'تحديث التشريعات المنظّمة للإعلام الرقمي', 'دور الدبلوماسية البرلمانية في القضايا العادلة', 'إصلاحات الحوكمة المحلية وتوزيع الصلاحيات', 'حوارات حول مستقبل التعددية الإعلامية'],
    topicsEn: ['Strengthening transparency and civic participation', 'Updating digital media legislative frameworks', 'Parliamentary diplomacy on global stability', 'Local governance reform and decentralization', 'Debates on digital media pluralism'],
    topicsFr: ['Transparence et participation citoyenne', 'Cadre législatif des médias numériques', 'Diplomatie parlementaire', 'Réformes de gouvernance locale', 'Pluralisme médiatique contemporain'],
    focusAr: 'التحليل السياسي والعمل المؤسساتي',
    focusEn: 'institutional affairs and civic debate',
    focusFr: 'la vie institutionnelle et le débat public',
  },
  economy: {
    image: '/src/assets/images/algeria_solar_sahara_energy_1797539065042.jpg',
    topicsAr: ['توسيع مشاريع الطاقة الشمسية في الجنوب', 'نمو الصادرات خارج المحروقات خلال 2027', 'تطوير قطاع الدفع الإلكتروني والتجارة الرقمية', 'دعم المؤسسات الناشئة في التكنولوجيا الفلاحية', 'تنويع سلاسل التموين الصناعية المحلية'],
    topicsEn: ['Scaling Saharan solar energy plants', 'Non-hydrocarbon export growth outlook 2027', 'E-payment and digital commerce adoption', 'Agri-tech startup funding momentum', 'Diversifying domestic industrial supply chains'],
    topicsFr: ['Centrales solaires dans le Sud algérien', 'Croissance des exportations hors hydrocarbures', 'Essor du paiement électronique', 'Startups agri-tech et innovation rurale', 'Diversification industrielle locale'],
    focusAr: 'المؤشرات الاقتصادية والتحوّل الطاقوي',
    focusEn: 'economic indicators and clean energy transition',
    focusFr: 'les indicateurs économiques et la transition énergétique',
  },
  history: {
    image: '/src/assets/images/algiers_casbah_culture_books_1797539066468.jpg',
    topicsAr: ['رقمنة أرشيف الصحافة الوطنية التاريخية', 'قراءة في الوثائق الدبلوماسية للثورة التحريرية', 'حفظ المعالم العمرانية العتيقة في شرق البلاد', 'مسارات القوافل العلمية بين شمال وجنوب الصحراء', 'إصدارات جامعية جديدة حول الذاكرة المشتركة'],
    topicsEn: ['Digitizing historic national press archives', 'Diplomatic records of the liberation era', 'Preserving heritage landmarks in eastern Algeria', 'Trans-Saharan scholarly caravan routes', 'New academic editions on shared memory'],
    topicsFr: ['Numérisation des archives de la presse historique', 'Archives diplomatiques de la libération', 'Préservation du patrimoine de l’Est algérien', 'Routes savantes transsahariennes', 'Ouvrages universitaires sur la mémoire'],
    focusAr: 'الذاكرة الوطنية والتوثيق التاريخي',
    focusEn: 'national memory and historical archiving',
    focusFr: 'la mémoire nationale et l’archivage historique',
  },
  education: {
    image: '/src/assets/images/algiers_university_research_lab_1797539065836.jpg',
    topicsAr: ['مختبرات الصحافة الرقمية في الجامعات الجزائرية', 'إدماج مهارات التحقق من الأخبار في التكوين', 'توسيع منصات التعليم المفتوح والتدريب التطبيقي', 'مشاريع بحثية مشتركة في علوم البيانات', 'تحضير الطلبة لوظائف الإعلام والذكاء الاصطناعي'],
    topicsEn: ['Digital journalism labs in Algerian universities', 'Embedding fact-checking into media curricula', 'Open learning and applied studio platforms', 'Joint data-science university research projects', 'Preparing students for AI-era media careers'],
    topicsFr: ['Laboratoires de journalisme numérique à l’université', 'Vérification des faits dans les cursus', 'Plateformes de formation ouverte', 'Projets de recherche en science des données', 'Métiers des médias à l’ère de l’IA'],
    focusAr: 'التعليم العالي والبحث الأكاديمي',
    focusEn: 'higher education and academic research',
    focusFr: 'l’enseignement supérieur et la recherche',
  },
  culture: {
    image: '/src/assets/images/algeria_zellige_caftan_heritage_1797586033262.jpg',
    topicsAr: ['إحياء فنون الزليج والقفطان الجزائري المعاصر', 'موسم المسرح الجهوي ومهرجانات القراءة الشبابية', 'الترجمة الأدبية الجزائرية نحو اللغات العالمية', 'دور المكتبات المستقلة في تنشيط الفعل الثقافي', 'توثيق الموسيقى التراثية عبر البودكاست الثقافي'],
    topicsEn: ['Reviving Zellige and contemporary Algerian Caftan', 'Regional theater seasons and youth book fairs', 'Translating Algerian literature worldwide', 'Independent bookshops energizing civic culture', 'Archiving folk music via cultural podcasts'],
    topicsFr: ['Renouveau du Zellige et du Caftan algérien', 'Saison théâtrale régionale et foires du livre', 'Traduction de la littérature algérienne', 'Librairies indépendantes et vie culturelle', 'Podcasts dédiés au patrimoine musical'],
    focusAr: 'الحياة الثقافية والفنون والتراث',
    focusEn: 'arts, literature, and living heritage',
    focusFr: 'la culture, les arts et le patrimoine vivant',
  },
  amazigh_identity: {
    image: '/src/assets/images/amazigh_tassili_tifinagh_heritage_1797586033657.jpg',
    topicsAr: ['استعدادات يناير 2977 والفعاليات الثقافية الوطنية', 'تطوير المحتوى الرقمي والمناهج التربوية بتيفيناغ', 'النقوش الصخرية في تاسيلي وجهود الحفظ العلمي', 'العمارة الأمازيغية في الأوراس ومزاب والقبائل', 'ملتقيات الترجمة والتبادل اللغوي بين الأجيال'],
    topicsEn: ['Yennayer 2977 cultural preparations nationwide', 'Expanding Tifinagh digital tools and education', 'Tassili rock-art documentation and conservation', 'Amazigh architecture in Aures, Mzab, and Kabylia', 'Intergenerational language translation forums'],
    topicsFr: ['Préparatifs culturels de Yennayer 2977', 'Outils numériques et enseignement en Tifinagh', 'Conservation de l’art rupestre du Tassili', 'Architecture amazighe des Aurès, Mzab et Kabylie', 'Forums de traduction linguistique'],
    focusAr: 'الهوية الأمازيغية واللغة والثقافة',
    focusEn: 'Amazigh heritage, language, and identity',
    focusFr: 'le patrimoine et la langue amazighs',
  },
  women_affairs: {
    image: '/src/assets/images/algeria_digital_newsroom_studio_1797586035363.jpg',
    topicsAr: ['قيادات نسائية شابة في غرف الأخبار الرقمية', 'توسيع حضور رائدات الأعمال في الاقتصاد التضامني', 'برامج التوجيه المهني للطالبات في الهندسة والإعلام', 'مبادرات مجتمعية لتمكين المرأة في المناطق الداخلية', 'توثيق مساهمات الباحثات الجزائريات دولياً'],
    topicsEn: ['Women leaders shaping digital newsrooms', 'Female entrepreneurs in the solidarity economy', 'Mentorship for women in engineering and media', 'Community empowerment across inland wilayas', 'Algerian women researchers gaining global reach'],
    topicsFr: ['Femmes dirigeantes dans les rédactions numériques', 'Entrepreneuriat féminin et économie solidaire', 'Mentorat en ingénierie et médias', 'Initiatives locales dans les wilayas intérieures', 'Chercheuses algériennes à l’international'],
    focusAr: 'التمكين والريادة النسوية',
    focusEn: 'women’s leadership and community impact',
    focusFr: 'le leadership et l’impact des femmes',
  },
  religion_thought: {
    image: '/src/assets/images/djamaa_el_djazair_mosque_1797586034793.jpg',
    topicsAr: ['قيم الوسطية والحوار في الفكر المعاصر', 'ندوات علمية حول أخلاقيات الفضاء الرقمي', 'الوقف الثقافي ودوره في دعم المخطوطات والمكتبات', 'الخطاب التربوي ودوره في تعزيز التماسك الأسري', 'قراءات معاصرة في التراث الفقهي المغاربي'],
    topicsEn: ['Moderation and dialogue in contemporary thought', 'Symposia on ethics in the digital public square', 'Cultural endowments supporting manuscripts', 'Educational discourse fostering family cohesion', 'Contemporary readings of Maghreb scholarly heritage'],
    topicsFr: ['Modération et dialogue dans la pensée actuelle', 'Éthique du débat public numérique', 'Fondations culturelles et manuscrits anciens', 'Discours éducatif et cohésion familiale', 'Patrimoine savant maghrébin'],
    focusAr: 'الفكر المعتدل والقيم الأخلاقية',
    focusEn: 'balanced thought and ethical dialogue',
    focusFr: 'la pensée modérée et le dialogue éthique',
  },
  society: {
    image: '/src/assets/images/algerian_cuisine_couscous_table_1797586036078.jpg',
    topicsAr: ['تحولات عادات القراءة والعمل الهجين لدى الشباب', 'مبادرات التضامن الاجتماعي خلال المواسم السنوية', 'فن الطهي التقليدي وترابط الأسرة الجزائرية', 'الصحة النفسية والوقاية من الإرهاق الرقمي', 'تطوع الطلبة في حملات التشجير والبيئة'],
    topicsEn: ['Changing youth reading and hybrid work habits', 'Seasonal solidarity and civic volunteering', 'Traditional cuisine strengthening family bonds', 'Digital wellbeing and screen-fatigue awareness', 'Student-led reforestation and eco-drives'],
    topicsFr: ['Habitudes de lecture et travail hybride des jeunes', 'Solidarité saisonnière et bénévolat', 'Cuisine traditionnelle et liens familiaux', 'Bien-être numérique et équilibre', 'Reboisement mené par les étudiants'],
    focusAr: 'المجتمع والتحوّلات اليومية',
    focusEn: 'society and everyday transformation',
    focusFr: 'la société et les mutations du quotidien',
  },
  sports: {
    image: '/src/assets/images/algerian_football_stadium_night_1797539066742.jpg',
    topicsAr: ['تطوير أكاديميات التكوين القاعدي لكرة القدم', 'برامج تأهيل الرياضات الفردية وألعاب القوى', 'رقمنة تحليل الأداء الرياضي في الأندية الوطنية', 'توسيع القاعات الجوارية لدعم الرياضة المدرسية', 'استعدادات الفرق الجزائرية للمنافسات القارية 2027'],
    topicsEn: ['Developing grassroots football academies', 'Athletics and individual sports talent pipelines', 'Data analytics adoption in national clubs', 'Neighborhood arenas boosting school sports', 'Algerian teams preparing for 2027 continental cups'],
    topicsFr: ['Académies de formation en football', 'Athlétisme et sports individuels', 'Analyse de données dans les clubs nationaux', 'Salles de proximité et sport scolaire', 'Préparation aux compétitions continentales 2027'],
    focusAr: 'الرياضة والتكوين القاعدي',
    focusEn: 'sports development and continental prep',
    focusFr: 'le sport et la formation de base',
  },
};

const DIPLOMATIC_TAGS: Array<undefined | 'uae' | 'morocco' | 'sahel'> = [
  undefined,
  undefined,
  undefined,
  undefined,
  'sahel',
  'uae',
  'morocco',
];

const TOTAL_ARCHIVE_COUNT = 217; // 53 existing + 217 = 270 total articles

function generateArchive2027Articles(): Article[] {
  const result: Article[] = [];

  for (let i = 0; i < TOTAL_ARCHIVE_COUNT; i++) {
    const sectionId = ALL_SECTIONS[i % ALL_SECTIONS.length];
    const format = ALL_FORMATS[(i * 5 + Math.floor(i / 13)) % ALL_FORMATS.length];
    const channelId = ALL_CHANNELS[(i * 3 + 1) % ALL_CHANNELS.length];
    const loc = LOCATIONS[(i * 7) % LOCATIONS.length];
    const author = AUTHORS[(i * 3) % AUTHORS.length];
    const bank = SECTION_BANKS[sectionId];
    const topicIdx = (i + Math.floor(i / ALL_SECTIONS.length)) % bank.topicsAr.length;

    const month = 1 + (i % 12);
    const day = 1 + ((i * 3) % 27);
    const year = month === 12 ? 2026 : 2026;
    const publishedAt = `${year}-${String(month).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const hour = 6 + (i % 16);
    const minute = (i * 11) % 60;
    const publishedTime = `${String(hour).padStart(2, '0')}:${String(minute).padStart(2, '0')}`;
    const readTimeMinutes = 3 + (i % 6);

    const isDiplomatic = sectionId === 'international' || sectionId === 'politics';
    const diplomaticTag = isDiplomatic ? DIPLOMATIC_TAGS[i % DIPLOMATIC_TAGS.length] : undefined;

    const editorialTag: Article['editorialTag'] =
      i % 5 === 0 ? 'human_draft' : i % 3 === 0 ? 'ai_illustrated' : 'semi_factual';
    const visualOrigin: Article['visualOrigin'] =
      editorialTag === 'ai_illustrated' ? 'ai_illustration' : 'photo';

    const serialLabel = String(i + 1).padStart(3, '0');
    const id = `mp-2027-${sectionId}-${serialLabel}`;

    const arTopic = bank.topicsAr[topicIdx];
    const enTopic = bank.topicsEn[topicIdx];
    const frTopic = bank.topicsFr[topicIdx];

    const arTitle = `${arTopic}: متابعة ميدانية من ${loc.ar}`;
    const enTitle = `${enTopic}: Field Dispatch from ${loc.en}`;
    const frTitle = `${frTopic} : suivi de terrain depuis ${loc.fr}`;

    const arSub = `تقرير ضمن أرشيف «مدار برس» 2027 يرصد ${bank.focusAr} وانعكاساته العملية.`;
    const enSub = `A Madar Press 2027 archive dispatch covering ${bank.focusEn} and local impact.`;
    const frSub = `Dépêche d’archive Madar Press 2027 consacrée à ${bank.focusFr}.`;

    const arExc = `في قراءة ميدانية انطلاقاً من ${loc.ar}، تتوقف «مدار برس» عند ${arTopic} وأبرز المؤشرات التنظيمية والتنموية المرتبطة به.`;
    const enExc = `Reporting from ${loc.en}, Madar Press examines ${enTopic.toLowerCase()} and its practical implications for communities heading into 2027.`;
    const frExc = `Depuis ${loc.fr}, Madar Press analyse ${frTopic.toLowerCase()} et ses perspectives concrètes pour 2027.`;

    const relatedA = result.length > 0 ? result[result.length - 1].id : 'dz-constantine3-journalism-lab';
    const relatedB = result.length > 2 ? result[result.length - 3].id : 'dz-2027-economic-takeoff-budget';

    result.push({
      id,
      sectionId,
      format,
      channelId,
      publishedAt,
      publishedTime,
      readTimeMinutes,
      countryCode: loc.countryCode,
      diplomaticTag,
      imageUrl: bank.image,
      isBreaking: i % 43 === 0,
      isNowUpdate: i % 29 === 0,
      isFeatured: false,
      editorialTag,
      visualOrigin,
      relatedIds: [relatedA, relatedB],
      ar: {
        title: arTitle,
        subheadline: arSub,
        excerpt: arExc,
        location: loc.ar,
        countryName: loc.countryAr,
        author: author.ar,
        authorRole: author.roleAr,
        imageCaption: `صورة توضيحية مرتبطة بملف ${arTopic} — ${loc.ar}.`,
        sourceLabel: 'أرشيف مدار برس التحريري — مسودة موثقة',
        factCheck: {
          status: editorialTag === 'human_draft' ? 'مراجعة تحريرية مكتملة' : 'مسودة أرشيفية قيد التحديث',
          sourceName: `مكتب ${loc.ar} — مدار برس`,
          verifiedAt: `${publishedAt} · ${publishedTime}`,
          editingNotes: 'تم تصنيف المادة بشفافية ضمن أرشيف مدار برس 2027.',
        },
        editorialAnatomy: {
          headlineRule: 'عنوان وصفي مباشر يحدد الموضوع والموقع الجغرافي.',
          leadStructure: 'مقدمة تلخص السياق المحلي والرهانات الرئيسية.',
          hyperlinksCount: 2,
          scannabilityNote: 'تقسيم إلى فقرات قصيرة مع اقتباس وخلاصات سريعة.',
          keyTakeaways: [
            `متابعة مستمرة لملف ${arTopic} في ${loc.ar}.`,
            'ربط التطورات المحلية بالتحوّلات الرقمية والاقتصادية لعام 2027.',
            'توصيات عملية لدعم المبادرات الميدانية وتعزيز الشفافية.',
          ],
        },
        content: [
          { type: 'paragraph', segments: [{ type: 'text', text: arExc }] },
          { type: 'subheading', text: 'قراءة في السياق والمؤشرات الميدانية' },
          {
            type: 'paragraph',
            segments: [
              {
                type: 'text',
                text: `تُبرز المعطيات التي جمعها فريق «مدار برس» أن ${arTopic} يشكل محوراً متنامياً في ${loc.ar} مع اقتراب عام 2027، حيث تتقاطع جهود المؤسسات المحلية مع مبادرات الشباب والفاعلين الأكاديميين لتسريع التنفيذ وتحسين جودة الخدمات.`,
              },
            ],
          },
          {
            type: 'quote',
            text: 'الانتقال نحو إعلام وخدمات رقمية فعّالة يبدأ من المتابعة الميدانية الدقيقة والشفافية تجاه القارئ.',
            attribution: `${author.ar} — ${loc.ar}`,
          },
        ],
      },
      translations: {
        en: {
          title: enTitle,
          subheadline: enSub,
          excerpt: enExc,
          location: loc.en,
          countryName: loc.countryEn,
          author: author.en,
          authorRole: author.roleEn,
          imageCaption: `Illustrative visual for ${enTopic} — ${loc.en}.`,
          sourceLabel: 'Madar Press Editorial Archive',
          factCheck: {
            status: editorialTag === 'human_draft' ? 'Editorially reviewed' : 'Archive draft — reviewable',
            sourceName: `${loc.en} Desk — Madar Press`,
            verifiedAt: `${publishedAt} · ${publishedTime}`,
            editingNotes: 'Transparently tagged inside the Madar Press 2027 expanded archive.',
          },
          editorialAnatomy: {
            headlineRule: 'Direct headline stating topic and location.',
            leadStructure: 'Concise lead framing local context and 2027 outlook.',
            hyperlinksCount: 2,
            scannabilityNote: 'Structured paragraphs with quote and key takeaways.',
            keyTakeaways: [
              `Ongoing coverage of ${enTopic.toLowerCase()} in ${loc.en}.`,
              'Connects regional progress to 2027 digital transformation.',
              'Transparent editorial tagging applied.',
            ],
          },
          content: [
            { type: 'paragraph', segments: [{ type: 'text', text: enExc }] },
            { type: 'subheading', text: 'Field Context & Outlook' },
            {
              type: 'paragraph',
              segments: [
                {
                  type: 'text',
                  text: `Reporting gathered by the Madar Press newsroom shows that ${enTopic.toLowerCase()} in ${loc.en} reflects broader institutional and civic shifts toward 2027, supported by local actors and younger professionals.`,
                },
              ],
            },
            {
              type: 'quote',
              text: 'Reliable digital journalism starts with clear sourcing, local context, and transparent labeling.',
              attribution: `${author.en} — ${loc.en}`,
            },
          ],
        },
        fr: {
          title: frTitle,
          subheadline: frSub,
          excerpt: frExc,
          location: loc.fr,
          countryName: loc.countryFr,
          author: author.fr,
          authorRole: author.roleFr,
          imageCaption: `Visuel illustratif — ${frTopic} (${loc.fr}).`,
          sourceLabel: 'Archives éditoriales Madar Press',
          factCheck: {
            status: editorialTag === 'human_draft' ? 'Relu par la rédaction' : 'Ébauche d’archive',
            sourceName: `Bureau ${loc.fr} — Madar Press`,
            verifiedAt: `${publishedAt} · ${publishedTime}`,
            editingNotes: 'Article étiqueté en toute transparence dans l’archive 2027.',
          },
          editorialAnatomy: {
            headlineRule: 'Titre clair précisant le sujet et la localisation.',
            leadStructure: 'Chapô synthétique posant le contexte local.',
            hyperlinksCount: 2,
            scannabilityNote: 'Paragraphes courts, citation et points clés.',
            keyTakeaways: [
              `Suivi continu : ${frTopic.toLowerCase()} à ${loc.fr}.`,
              'Lien avec les transformations numériques de 2027.',
              'Étiquetage éditorial transparent.',
            ],
          },
          content: [
            { type: 'paragraph', segments: [{ type: 'text', text: frExc }] },
            { type: 'subheading', text: 'Contexte de terrain' },
            {
              type: 'paragraph',
              segments: [
                {
                  type: 'text',
                  text: `Selon les observations de la rédaction Madar Press à ${loc.fr}, ${frTopic.toLowerCase()} s’inscrit dans une dynamique d’amélioration continue à l’horizon 2027.`,
                },
              ],
            },
            {
              type: 'quote',
              text: 'La crédibilité numérique repose sur la transparence des sources et la proximité avec le terrain.',
              attribution: `${author.fr} — ${loc.fr}`,
            },
          ],
        },
      },
    });
  }

  return result;
}

export const ARCHIVE_2027_ARTICLES: Article[] = generateArchive2027Articles();
