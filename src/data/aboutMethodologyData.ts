import { LanguageCode } from '../types/news';

export interface AboutProfileContent {
  eyebrow: string;
  headline: string;
  lead: string;
  secondaryLead: string;
  pillarsTitle: string;
  pillars: Array<{
    title: string;
    detail: string;
  }>;
  metrics: Array<{
    value: string;
    label: string;
  }>;
}

export interface MethodologyPillar {
  step: string;
  key: 'scope' | 'verification' | 'taxonomy' | 'comparative' | 'transparency';
  title: string;
  academicConcept: string;
  projection: string;
  evidenceTag: string;
}

export interface MethodologySectionMeta {
  eyebrow: string;
  heading: string;
  intro: string;
  professorLabel: string;
  professorName: string;
  moduleName: string;
}

export const ABOUT_PROFILE_DATA: Record<LanguageCode, AboutProfileContent> = {
  ar: {
    eyebrow: 'ملف تعريفي أكاديمي وتحريري — نسخة 2027',
    headline: 'مدار برس: مختبر صحافة رقمية جزائري يجمع بين الصرامة المنهجية والابتكار التحريري',
    lead: 'انطلقت منصة «مدار برس» يوم 17 ديسمبر 2026 من رحاب جامعة قسنطينة 3 (صالح بوبنيدر)، كلية علوم الإعلام والاتصال والسمعي البصري، قسم الصحافة المكتوبة (الفوج الثالث - المجموعة الأولى)، كمشروع إخباري رقمي جزائري مستقل وتطبيق عملي حيّ يترجم مكتسبات السداسي الخامس إلى غرفة أخبار متعددة الوسائط واللغات.',
    secondaryLead:
      'تلتزم المنصة بقوانين الجمهورية الجزائرية الديمقراطية الشعبية وسيادتها وقيمها الوطنية، وتتبنّى نموذجاً تحريرياً شفافاً يستند إلى مناهج البحث العلمي، والتحقق المصدري متعدد الزوايا، والفصل الصريح بين الوقائع الميدانية، والتغطيات المؤرشفة، والوحدات التجريبية (Beta).',
    pillarsTitle: 'الركائز التحريرية والأكاديمية للمنصة',
    pillars: [
      {
        title: 'استقلالية تحريرية والتزام مهني',
        detail:
          'صياغة الأخبار والتقارير بمهنية وحياد، مع إسناد واضح للمصادر وتنويه صريح بكل محتوى تجريبي أو محاكاة برمجية دون أي تضليل.',
      },
      {
        title: 'تغطية عالمية بثماني لغات حيّة',
        detail:
          'محتوى وواجهة متكاملة بالعربية، الأمازيغية (تيفيناغ ولاتيني)، الإنجليزية، الفرنسية، الصينية، الإسبانية، والتركية بضبط مفاهيمي متسق.',
      },
      {
        title: 'جسر بين الجامعة وغرفة الأخبار الرقمية',
        detail:
          'تحويل المقاييس السبعة للسداسي الخامس — من التحرير والإخراج إلى النظريات وملتقى المنهجية — إلى منتج إعلامي فعلي قابل للتوسع والاستخدام.',
      },
    ],
    metrics: [
      { value: '8', label: 'لغات متكاملة' },
      { value: '270', label: 'مادة في الأرشيف' },
      { value: '7', label: 'مقاييس وأساتذة مكرّمون' },
      { value: 'Beta 2027', label: 'هيكلة رقمية حديثة' },
    ],
  },
  zgh_tifinagh: {
    eyebrow: 'ⵜⴰⵡⵍⴰⴼⵜ ⵜⴰⵙⴷⴰⵡⴰⵏⵜ ⴷ ⵜⴰⵖⴰⵎⵙⴰⵏⵜ — 2027',
    headline: 'ⵎⴰⴷⴰⵔ ⴱⵔⵙ: ⵜⴰⵍⵍⵓⵏⵜ ⵏ ⵜⵖⴰⵎⵙⴰ ⵜⵓⵎⴹⵉⵏⵜ ⵜⴰⴷⵣⴰⵢⵔⵉⵜ ⵙ ⵜⵎⴰⴳⵔⴰⵡⵜ ⵜⵓⵙⵙⵏⴰⵏⵜ',
    lead: 'ⵉⵜⵜⵓⵙⵏⵓⵍⴼⴰ ⵓⵙⵉⵜ ⵏ «ⵎⴰⴷⴰⵔ ⴱⵔⵙ» ⴰⵙⵙ ⵏ 17 ⴷⵓⵊⴰⵏⴱⵉⵔ 2026 ⴳ ⵜⵙⴷⴰⵡⵉⵜ ⵏ ⵇⵙⵏⵟⵉⵏⴰ 3 (ⵚⴰⵍⵃ ⴱⵓⴱⵏⵉⴷⵔ), ⵜⴰⵖⵉⵡⴰⵏⵜ ⵏ ⵜⵓⵙⵙⵏⵉⵡⵉⵏ ⵏ ⵉⵙⴰⵍⵏ ⴷ ⵓⵎⵢⴰⵡⴰⴹ (ⵜⴰⵔⴱⴰⵄⵜ 3 - ⴰⴳⵣⵣⵓⵎ 1), ⴰⵎ ⵓⵙⵏⴼⴰⵔ ⴰⵖⴰⵎⵙⴰⵏ ⵓⵎⴹⵉⵏ ⵙ 8 ⵜⵓⵜⵍⴰⵢⵉⵏ.',
    secondaryLead:
      'ⵜⴻⵟⵟⴼ ⵜⵖⴰⵎⵙⴰ-ⴰ ⴳ ⵉⵙⵓⴹⴰⴼ ⵏ ⵜⴳⴷⵓⴷⴰ ⵜⴰⴷⵣⴰⵢⵔⵉⵜ ⵜⴰⵎⴰⴳⴷⴰⵢⵜ ⵜⴰⵖⵔⴼⴰⵏⵜ, ⵜⵙⵙⵎⵔⴰⵙ ⵜⴰⵎⴰⴳⵔⴰⵡⵜ ⵜⵓⵙⵙⵏⴰⵏⵜ ⴷ ⵓⵙⴼⵇⴷ ⵏ ⵉⵙⴰⴳⵎⵏ.',
    pillarsTitle: 'ⵜⵉⵔⵙⴰⵍ ⵏ ⵓⵙⵏⴼⴰⵔ',
    pillars: [
      {
        title: 'ⵜⴰⵣⴷⴳⵉ ⵜⴰⵖⴰⵎⵙⴰⵏⵜ',
        detail: 'ⵜⵉⵔⵔⴰ ⵙ ⵜⵖⴰⵔⴰ ⴷ ⵓⵙⵏⵄⵜ ⵏ ⵉⵙⴰⴳⵎⵏ ⴷ ⵓⵎⵢⴰⵡⴰⴹ ⵓⵎⵎⵉⴷ.',
      },
      {
        title: '8 ⵜⵓⵜⵍⴰⵢⵉⵏ',
        detail: 'ⵜⴰⵄⵕⴰⴱⵜ, ⵜⴰⵎⴰⵣⵉⵖⵜ (ⵜⵉⴼⵉⵏⴰⵖ ⴷ ⵜⵍⴰⵜⵉⵏⵉⵜ), ⵜⴰⵏⴳⵍⵉⵣⵉⵜ, ⵜⴰⴼⵕⴰⵏⵚⵉⵚⵜ, ⵜⴰⵛⵉⵏⵡⵉⵜ, ⵜⴰⵙⴱⵏⵢⵓⵍⵉⵜ ⴷ ⵜⵜⵓⵔⴽⵉⵜ.',
      },
      {
        title: 'ⴰⵙⵇⵇⵉⵎ ⴰⵙⴷⴰⵡⴰⵏ',
        detail: 'ⴰⵙⵓⵖⵍ ⵏ 7 ⵉⵙⴰⵔⴰⴳⵏ ⵏ ⵓⵙⴷⵓⵙ ⵡⵉⵙ 5 ⵖⵔ ⵜⴰⵍⵍⵓⵏⵜ ⵏ ⵉⵙⴰⵍⵏ.',
      },
    ],
    metrics: [
      { value: '8', label: 'ⵜⵓⵜⵍⴰⵢⵉⵏ' },
      { value: '270', label: 'ⵉⵎⴰⴳⵔⴰⴷⵏ' },
      { value: '7', label: 'ⵉⵙⵍⵎⴰⴷⵏ' },
      { value: 'Beta 2027', label: 'ⵜⴰⵙⵓⵜⴰ' },
    ],
  },
  zgh_latin: {
    eyebrow: 'Taɣerɣart tasdawant d tɣamsant — 2027',
    headline: 'Madar Press: Asenfar n tɣamsa tumḍint tadzayrit yebnan ɣef tarrayt tussnant',
    lead: 'Yeṭṭef-d «Madar Press» abrid-is ass n 17 Dujamber 2026 deg Tesdawit n Qsenṭina 3 (Salah Boubnider), Taɣiwant n Tussniwin n Yisallen, Taywalt d Usliẓri (Tagrawt 3 - Asdukkel 1), am tzeqqa n yisallen tumḍint s 8 n tutlayin.',
    secondaryLead:
      'Tettezzi tɣerɣart-agi ɣef yisuḍaf n Tegduda Tadzayrit, tsenned ɣef tarrayt n unadi ussnan, asqed n yiɣbula d tezdeg gar yisallen n tidet d yihilen inermiwen (Beta).',
    pillarsTitle: 'Tigejda n usenfar',
    pillars: [
      {
        title: 'Tazdeg d usqed n yiɣbula',
        detail: 'Tira taɣamsant s tmeslayt taqlaḍant d usenɛet n yiɣbula war aɣelluy.',
      },
      {
        title: '8 n tutlayin',
        detail: 'Taɛrabt, Tamaziɣt (Tifinaɣ d Tlatinit), Taglizit, Tafrensist, Tacinwit, Taspenyulit d Tturkit.',
      },
      {
        title: 'Seg tesdawit ɣer tɣamsa tumḍint',
        detail: 'Aselkem n 7 n temsirin n usdukkel wis 5 deg yiwen n usenfar aɣamsan.',
      },
    ],
    metrics: [
      { value: '8', label: 'Tutlayin' },
      { value: '270', label: 'Imagraden' },
      { value: '7', label: 'Iselmaden' },
      { value: 'Beta 2027', label: 'Talsuffeɣt' },
    ],
  },
  en: {
    eyebrow: 'Academic-Editorial Profile — 2027 Edition',
    headline: 'Madar Press: An Algerian Digital Newsroom Lab Built on Research Methodology & Editorial Rigor',
    lead: 'Founded on December 17, 2026 at the University of Constantine 3 (Salah Boubnider), Faculty of Information, Communication and Audiovisual Sciences, Department of Print Journalism (Group 3, Subgroup 1), Madar Press is an independent Algerian digital media network and applied academic newsroom synthesizing our 5th-semester coursework into a live multilingual publication.',
    secondaryLead:
      'Committed to the laws, sovereignty, and national values of Algeria, the platform operates on transparent scientific principles: triangulated source verification, structured archiving, and explicit labeling of Beta modules or simulations separately from verified news.',
    pillarsTitle: 'Core Editorial & Academic Pillars',
    pillars: [
      {
        title: 'Editorial Independence & Integrity',
        detail:
          'Balanced, source-attributed journalism paired with unambiguous labeling of experimental, partner-pending, or simulated digital features.',
      },
      {
        title: 'Cohesive 8-Language Architecture',
        detail:
          'Consistent terminology and interface localization across Arabic, Amazigh (Tifinagh & Latin), English, French, Chinese, Spanish, and Turkish.',
      },
      {
        title: 'From University Seminar to Newsroom',
        detail:
          'Translating seven complementary courses—from digital editing and layout to communication theories and the Methodology Seminar—into a working platform.',
      },
    ],
    metrics: [
      { value: '8', label: 'Active Languages' },
      { value: '270', label: 'Archived Articles' },
      { value: '7', label: 'Honored Professors' },
      { value: 'Beta 2027', label: 'Modern Architecture' },
    ],
  },
  fr: {
    eyebrow: 'Profil académique et éditorial — Édition 2027',
    headline: 'Madar Press : un laboratoire de presse numérique algérien fondé sur la rigueur méthodologique',
    lead: 'Fondée le 17 décembre 2026 à l’Université Constantine 3 (Salah Boubnider), Faculté des Sciences de l’Information, de la Communication et de l’Audiovisuel, Département de Presse Écrite (Groupe 3, Sous-groupe 1), Madar Press est une plateforme d’information algérienne indépendante et une salle de rédaction universitaire multilingue concrétisant les acquis du 5e semestre.',
    secondaryLead:
      'Fidèle aux lois, à la souveraineté et aux valeurs nationales de l’Algérie, la rédaction applique une démarche scientifique transparente : vérification croisée des sources, archivage structuré et séparation explicite entre faits vérifiés et modules expérimentaux (Beta).',
    pillarsTitle: 'Piliers éditoriaux et académiques',
    pillars: [
      {
        title: 'Indépendance et rigueur éditoriale',
        detail:
          'Traitement équilibré et sourcé de l’actualité, accompagné d’une signalisation claire de toute fonctionnalité Beta ou de simulation.',
      },
      {
        title: 'Architecture cohérente en 8 langues',
        detail:
          'Harmonisation terminologique et ergonomique en arabe, amazigh (tifinagh et latin), anglais, français, chinois, espagnol et turc.',
      },
      {
        title: 'Du séminaire universitaire au média vivant',
        detail:
          'Convergence pratique de sept modules complémentaires — rédaction, maquette, théories des médias et Séminaire de Méthodologie — en une plateforme évolutive.',
      },
    ],
    metrics: [
      { value: '8', label: 'Langues actives' },
      { value: '270', label: 'Articles archivés' },
      { value: '7', label: 'Professeurs honorés' },
      { value: 'Beta 2027', label: 'Architecture moderne' },
    ],
  },
  zh: {
    eyebrow: '学术与编辑简介 — 2027 版',
    headline: '马达尔新闻：融合研究方法论与现代编辑规范的阿尔及利亚数字新闻实验室',
    lead: '马达尔新闻（Madar Press）创立于2026年12月17日，依托君士坦丁第三大学（萨拉赫·布布尼德）信息、传播与视听科学学院印刷新闻系（第三大组第一小组）建设，是一座将第五学期课程成果转化为多语种实时数字媒体的独立实践平台。',
    secondaryLead:
      '平台严守阿尔及利亚法律法规与国家价值观，坚持科学透明的采编原则：多信源交叉核实、系统化档案分类，并明确区分已核实报道与 Beta 实验功能或模拟模块。',
    pillarsTitle: '核心学术与编辑支柱',
    pillars: [
      {
        title: '编辑独立与职业操守',
        detail: '坚持平衡客观与信源标注，并对所有测试版（Beta）或模拟交互功能作出透明说明。',
      },
      {
        title: '八语种一致架构',
        detail: '覆盖阿拉伯语、阿马齐格语（提非纳文与拉丁文）、英语、法语、中文、西班牙语与土耳其语的统一术语与界面。',
      },
      {
        title: '从大学课堂到数字编辑部',
        detail: '将七门互补课程——涵盖数字编辑、版面设计、传播理论与研究方法论研讨课——系统整合为可运行的融媒体平台。',
      },
    ],
    metrics: [
      { value: '8', label: '支持语种' },
      { value: '270', label: '归档稿件' },
      { value: '7', label: '致敬教授' },
      { value: 'Beta 2027', label: '现代架构' },
    ],
  },
  es: {
    eyebrow: 'Perfil académico y editorial — Edición 2027',
    headline: 'Madar Press: laboratorio digital argelino basado en metodología de investigación y rigor editorial',
    lead: 'Fundada el 17 de diciembre de 2026 en la Universidad de Constantina 3 (Salah Boubnider), Facultad de Ciencias de la Información, Comunicación y Audiovisual, Departamento de Prensa Escrita (Grupo 3, Subgrupo 1), Madar Press es una plataforma informativa argelina independiente que transforma los conocimientos del 5.º semestre en una redacción digital multilingüe.',
    secondaryLead:
      'Comprometida con la legislación, la soberanía y los valores nacionales de Argelia, la plataforma aplica transparencia científica: verificación cruzada de fuentes, archivo estructurado y distinción explícita entre hechos verificados y módulos experimentales (Beta).',
    pillarsTitle: 'Pilares editoriales y académicos',
    pillars: [
      {
        title: 'Independencia e integridad editorial',
        detail:
          'Información equilibrada y atribuida con transparencia explícita en cualquier función Beta o simulación.',
      },
      {
        title: 'Arquitectura cohesiva en 8 idiomas',
        detail:
          'Terminología y navegación consistentes en árabe, amazigh (tifinagh y latino), inglés, francés, chino, español y turco.',
      },
      {
        title: 'Del seminario universitario a la redacción',
        detail:
          'Integración práctica de siete asignaturas clave — desde edición y diseño hasta teorías y Seminario de Metodología — en un medio activo.',
      },
    ],
    metrics: [
      { value: '8', label: 'Idiomas activos' },
      { value: '270', label: 'Artículos en archivo' },
      { value: '7', label: 'Profesores homenajeados' },
      { value: 'Beta 2027', label: 'Arquitectura moderna' },
    ],
  },
  tr: {
    eyebrow: 'Akademik ve Yayın Profili — 2027 Sürümü',
    headline: 'Madar Press: Araştırma Metodolojisi ve Editoryal Titizlikle Kurulmuş Cezayir Dijital Haber Laboratuvarı',
    lead: '17 Aralık 2026 tarihinde Konstantin 3 Üniversitesi (Salah Boubnider) Enformasyon, İletişim ve Görsel-İşitsel Bilimler Fakültesi Yazılı Basın Bölümü (3. Grup, 1. Alt Grup) bünyesinde kurulan Madar Press; 5. yarıyıl ders kazanımlarını çok dilli canlı bir dijital haber odasına dönüştüren bağımsız bir medya platformudur.',
    secondaryLead:
      'Cezayir yasalarına, egemenliğine ve ulusal değerlerine bağlı kalan platform; çapraz kaynak doğrulaması, yapılandırılmış arşivleme ve doğrulanmış haberler ile Beta/simülasyon modüllerinin açık biçimde ayrılması esasına dayanır.',
    pillarsTitle: 'Temel Yayın ve Akademik Dayanaklar',
    pillars: [
      {
        title: 'Yayın Bağımsızlığı ve Şeffaflık',
        detail: 'Kaynakları belirtilmiş dengeli habercilik ve tüm Beta veya simülasyon özelliklerinde açık bilgilendirme.',
      },
      {
        title: '8 Dilli Bütüncül Mimari',
        detail: 'Arapça, Amazigh (Tifinagh ve Latin), İngilizce, Fransızca, Çince, İspanyolca ve Türkçe arasında kavramsal uyum.',
      },
      {
        title: 'Üniversite Seminerinden Haber Odasına',
        detail: 'Dijital yazım, mizanpaj, iletişim kuramları ve Metodoloji Semineri dahil yedi dersin tek bir çalışır platformda birleşmesi.',
      },
    ],
    metrics: [
      { value: '8', label: 'Aktif Dil' },
      { value: '270', label: 'Arşivlenmiş İçerik' },
      { value: '7', label: 'Onurlandırılan Hoca' },
      { value: 'Beta 2027', label: 'Modern Mimari' },
    ],
  },
};

export const METHODOLOGY_SECTION_META: Record<LanguageCode, MethodologySectionMeta> = {
  ar: {
    eyebrow: 'إسقاط عملي لمقياس ملتقى المنهجية',
    heading: 'المنهجية الأكاديمية المُسقَطة على مشروع «مدار برس»',
    intro:
      'لم يقتصر تكوين «ملتقى المنهجية» على الإطار النظري، بل أُسقِطت خطوات البحث العلمي مباشرةً في تصميم وبناء «مدار برس» بوصفها نموذجاً تطبيقياً يربط الصرامة الأكاديمية بالصحافة الرقمية الحديثة:',
    professorLabel: 'بإشراف وتأطير',
    professorName: 'الدكتورة فاطمة الزهراء تنيو',
    moduleName: 'مقياس: ملتقى المنهجية',
  },
  zgh_tifinagh: {
    eyebrow: 'ⴰⵙⵏⴼⴰⵔ ⵏ ⵜⵎⴰⴳⵔⴰⵡⵜ ⵜⵓⵙⵙⵏⴰⵏⵜ',
    heading: 'ⵜⴰⵎⴰⴳⵔⴰⵡⵜ ⵜⴰⵙⴷⴰⵡⴰⵏⵜ ⴳ ⵓⵙⵏⴼⴰⵔ ⵏ «ⵎⴰⴷⴰⵔ ⴱⵔⵙ»',
    intro:
      'ⵜⴻⵜⵜⵓⵙⵎⵔⴰⵙ ⵜⵎⴰⴳⵔⴰⵡⵜ ⵏ ⵓⵏⴰⴷⵉ ⵓⵙⵙⵏⴰⵏ ⵙ ⵜⵉⵍⴰⵡⵜ ⴳ ⵓⵙⵏⵓⵍⴼⵓ ⵏ «ⵎⴰⴷⴰⵔ ⴱⵔⵙ»:',
    professorLabel: 'ⵙ ⵜⵏⵙⵎⵎⴰⵔⵜ ⵏ',
    professorName: 'ⴷ. ⴼⴰⵟⵉⵎⴰ ⵣⵀⵔⴰ ⵜⵏⵢⵓ',
    moduleName: 'ⴰⵙⴰⵔⴰⴳ: ⴰⵏⵎⵓⴳⴳⴰⵔ ⵏ ⵜⵎⴰⴳⵔⴰⵡⵜ',
  },
  zgh_latin: {
    eyebrow: 'Aselkem n Tarrayt Tussnant',
    heading: 'Tarrayt takadimit yettwasmersen deg usenfar «Madar Press»',
    intro:
      'Ilugan n unadi ussnan ttusmersen srid deg usbeddi d usefrek n usenfar «Madar Press»:',
    professorLabel: 'S lmendad n',
    professorName: 'Dr. Fatima Zahra Teniou',
    moduleName: 'Tamazirt: Anmugar n tarrayt',
  },
  en: {
    eyebrow: 'Applied Methodology Seminar Framework',
    heading: 'Academic Research Methodology Projected onto «Madar Press»',
    intro:
      'Rather than remaining theoretical, core steps from the Methodology Seminar were systematically applied to the architecture, verification rules, and editorial governance of Madar Press:',
    professorLabel: 'Under the guidance of',
    professorName: 'Dr. Fatima Zahra Teniou',
    moduleName: 'Course: Methodology Seminar',
  },
  fr: {
    eyebrow: 'Application pratique du Séminaire de Méthodologie',
    heading: 'La méthodologie académique projetée sur « Madar Press »',
    intro:
      'Au-delà du cadre théorique, les étapes de la recherche scientifique ont été directement transposées dans la conception, la vérification et la gouvernance éditoriale de Madar Press :',
    professorLabel: 'Sous l’encadrement de',
    professorName: 'Dr Fatima Zahra Teniou',
    moduleName: 'Matière : Séminaire de Méthodologie',
  },
  zh: {
    eyebrow: '方法论研讨课实践映射',
    heading: '学术研究方法在“马达尔新闻”项目中的落地应用',
    intro:
      '研究方法论研讨课并未停留在理论层面，而是直接转化为“马达尔新闻”在选题边界、信源核查、档案分类与透明治理中的具体工程实践：',
    professorLabel: '指导教授',
    professorName: '法蒂玛·扎赫拉·特尼乌 博士 (Dr. Fatima Zahra Teniou)',
    moduleName: '主讲课程：研究方法论研讨课',
  },
  es: {
    eyebrow: 'Aplicación práctica del Seminario de Metodología',
    heading: 'Metodología académica proyectada en «Madar Press»',
    intro:
      'Más allá de la teoría, los pasos clave de la investigación científica se aplicaron directamente al diseño, la verificación de fuentes y la gobernanza editorial de Madar Press:',
    professorLabel: 'Bajo la orientación de',
    professorName: 'Dra. Fatima Zahra Teniou',
    moduleName: 'Asignatura: Seminario de Metodología',
  },
  tr: {
    eyebrow: 'Metodoloji Semineri Uygulamalı Çerçevesi',
    heading: '«Madar Press» Projesine Yansıtılan Akademik Araştırma Metodolojisi',
    intro:
      'Bilimsel araştırma adımları teorik düzeyde bırakılmamış; Madar Press’in yayın sınırları, doğrulama ilkeleri, arşiv yapısı ve şeffaflık kurallarına doğrudan uygulanmıştır:',
    professorLabel: 'Rehberlik eden',
    professorName: 'Dr. Fatima Zahra Teniou',
    moduleName: 'Ders: Metodoloji Semineri',
  },
};

export const METHODOLOGY_PILLARS: Record<LanguageCode, MethodologyPillar[]> = {
  ar: [
    {
      step: '01',
      key: 'scope',
      title: 'تحديد الإشكالية والحدود التحريرية للمنصة',
      academicConcept: 'صياغة الإشكالية وتحديد مجال الدراسة',
      projection:
        'حُدّدت هوية «مدار برس» ومجالات تغطيتها بدقة (الشأن الوطني الجزائري، الشباب، التعليم، التكنولوجيا، الثقافة والألعاب) ضمن إطار زمني واضح (موسم 2026/2027) لمنع تشتيت الخط التحريري.',
      evidenceTag: 'الميثاق التحريري والصفحة الرئيسية',
    },
    {
      step: '02',
      key: 'verification',
      title: 'التحقق من المصادر وتعدد الزوايا وتجنب التحيز',
      academicConcept: 'التثليث المصدري والنقد الداخلي والخارجي',
      projection:
        'تعتمد التغطيات على مطابقة المعطيات مع بوابات رسمية موثقة (مثل csj.gov.dz، bac.onec.dz، education.gov.dz) وفصل الخبر عن الرأي وتوفير لوحة تحقق صحفي توثّق مستوى التأكيد.',
      evidenceTag: 'لوحة التحقق والمصادر الرسمية',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: 'التصنيف والتبويب المنهجي للأرشيف',
      academicConcept: 'بناء المتغيرات والتبويب العلمي للبيانات',
      projection:
        'تنظيم المحتوى وفق الأجناس الصحفية، والملفات الإقليمية، وأقسام واضحة، مع أرشيف رقمي منظم يتراوح ضمن نطاق 250–300 مادة (270 مادة متاحة حالياً) لتسهيل البحث والاسترجاع.',
      evidenceTag: 'أرشيف 270 مادة / 6 أجناس صحفية',
    },
    {
      step: '04',
      key: 'comparative',
      title: 'المقارنة والضبط المفاهيمي عبر اللغات الثماني',
      academicConcept: 'المنهج المقارن وتوحيد المفاهيم',
      projection:
        'ضبط المصطلح الصحفي والهوية والمفاهيم الزمنية (الميلادي، الهجري، الأمازيغي بأسماء الأيام الحديثة) بدقة متوازية في اللغات الثماني مع تفادي الترجمة الحرفية المشوّشة للمعنى.',
      evidenceTag: 'بنية موحدة بـ 8 لغات حيّة',
    },
    {
      step: '05',
      key: 'transparency',
      title: 'التوثيق، الشفافية، وفصل المحاكاة عن الوقائع',
      academicConcept: 'الأمانة العلمية وقابلية التدقيق',
      projection:
        'وسم الميزات قيد التجريب بوضوح بعبارة «Beta» (كمكتب الأخبار الحصرية ومسارات الدفع التجريبية)، وحفظ حدود المسؤولية التحريرية وعدم اختلاق شراكات أو بيانات غير موثّقة.',
      evidenceTag: 'تنويهات Beta وتدقيق قابل للمراجعة',
    },
  ],
  zgh_tifinagh: [
    {
      step: '01',
      key: 'scope',
      title: 'ⴰⵙⵏⴼⴰⵍ ⵏ ⵜⵎⵓⴽⵔⵉⵙⵜ ⴷ ⵉⵡⵜⵜⴰ ⵉⵖⴰⵎⵙⴰⵏⵏ',
      academicConcept: 'ⵜⴰⵎⵓⴽⵔⵉⵙⵜ ⵏ ⵓⵏⴰⴷⵉ',
      projection: 'ⴰⵙⴱⴷⴷⵉ ⵏ ⵉⵡⵜⵜⴰ ⵏ «ⵎⴰⴷⴰⵔ ⴱⵔⵙ» ⴳ ⵉⵙⴰⵍⵏ ⵏ ⴷⵣⴰⵢⵔ ⴷ ⵜⴷⵍⵙⴰ ⴷ ⵜⵙⵏⴰⵜⵡⵉⵍⵜ.',
      evidenceTag: '2026/2027',
    },
    {
      step: '02',
      key: 'verification',
      title: 'ⴰⵙⴼⵇⴷ ⵏ ⵉⵙⴰⴳⵎⵏ ⴷ ⵓⵏⵣⴳⵓⵎ',
      academicConcept: 'ⴰⵙⵎⵣⴰⵣⴰⵍ ⵏ ⵉⵙⴰⴳⵎⵏ',
      projection: 'ⴰⵙⵙⵎⵔⵙ ⵏ ⵜⵡⵡⵓⵔⴰ ⵜⵓⵏⵚⵉⴱⵉⵏ (csj.gov.dz, bac.onec.dz, education.gov.dz).',
      evidenceTag: 'ⵉⵙⴰⴳⵎⵏ ⵓⵏⵚⵉⴱⵏ',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: 'ⴰⵙⵏⵎⴰⵍⴰ ⵏ ⵉⵎⴰⴳⵔⴰⴷⵏ (250–300)',
      academicConcept: 'ⴰⵙⵏⵎⴰⵍⴰ ⵏ ⵉⵙⴼⴽⴰ',
      projection: 'ⴰⵙⵎⵓⵜⵜⴳ ⵏ 270 ⵏ ⵉⵎⴰⴳⵔⴰⴷⵏ ⵙ ⵉⴳⵣⵣⵓⵎⵏ ⴷ ⵜⵏⴰⴼⵓⵜⵉⵏ.',
      evidenceTag: '270 ⵉⵎⴰⴳⵔⴰⴷⵏ',
    },
    {
      step: '04',
      key: 'comparative',
      title: 'ⴰⵙⵎⵣⴰⵣⴰⵍ ⵙ 8 ⵜⵓⵜⵍⴰⵢⵉⵏ',
      academicConcept: 'ⵜⴰⵎⴰⴳⵔⴰⵡⵜ ⵜⴰⵎⵣⴰⵣⴰⵍⵜ',
      projection: 'ⴰⵙⵏⴼⴰⵍ ⵏ ⵉⵔⵎⴰⵡⵏ ⵙ ⵜⵖⴰⵔⴰ ⴳ 8 ⵜⵓⵜⵍⴰⵢⵉⵏ ⴷ 3 ⵉⵙⵎⵍⴰⵏ ⵏ ⵡⴰⴽⵓⴷ.',
      evidenceTag: '8 ⵜⵓⵜⵍⴰⵢⵉⵏ',
    },
    {
      step: '05',
      key: 'transparency',
      title: 'ⵜⴰⵣⴷⴳⵉ ⴷ ⵓⵙⵏⵄⵜ ⵏ Beta',
      academicConcept: 'ⵜⴰⴼⵍⵙⵜ ⵜⵓⵙⵙⵏⴰⵏⵜ',
      projection: 'ⴰⵙⵏⵄⵜ ⵏ ⵜⵎⴰⵜⴰⵔⵜ Beta ⵃⵎⴰ ⴰⴷ ⵢⵉⵍⵉ ⵓⵙⵎⵣⴰⵣⴰⵍ ⵉⴱⴰⵢⵏⵏ.',
      evidenceTag: 'Beta / Audit',
    },
  ],
  zgh_latin: [
    {
      step: '01',
      key: 'scope',
      title: 'Abeddu n temsalt d tlisa n tira',
      academicConcept: 'Asbadu n ugur n unadi',
      projection: 'Asbadu n yisental n «Madar Press» deg tɣamsa tadzayrit, ilmeẓyen, asegmi d tetiknulujit.',
      evidenceTag: '2026/2027',
    },
    {
      step: '02',
      key: 'verification',
      title: 'Asqed n yiɣbula d tezdeg',
      academicConcept: 'Aseɣbel n yiɣbula',
      projection: 'Asemres n yisemlan unṣiben (csj.gov.dz, bac.onec.dz, education.gov.dz) d usenɛet n tidet.',
      evidenceTag: 'Iɣbula unṣiben',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: 'Asuddes n yiɣmisen (250–300)',
      academicConcept: 'Asemseskel n yisefka',
      projection: 'Aferru n 270 n yimagraden s yisebtaren d yisental ibanen.',
      evidenceTag: '270 imagraden',
    },
    {
      step: '04',
      key: 'comparative',
      title: 'Asemsawi deg 8 n tutlayin',
      academicConcept: 'Tarrayt n uqabel',
      projection: 'Aseqqem n wawalen d yiwituyen deg 8 n tutlayin war tuffɣa i unamek.',
      evidenceTag: '8 n tutlayin',
    },
    {
      step: '05',
      key: 'transparency',
      title: 'Tazdeg d usenɛet n Beta',
      academicConcept: 'Tiflesta tussnant',
      projection: 'Asenɛet n yiɣbula inermiwen (Beta) d usebdu gar tidet d usmektay.',
      evidenceTag: 'Beta / Audit',
    },
  ],
  en: [
    {
      step: '01',
      key: 'scope',
      title: 'Problem Formulation & Editorial Scope',
      academicConcept: 'Research question & delimitation',
      projection:
        'Madar Press defines explicit coverage boundaries (Algerian public affairs, youth, education, technology, culture, and interactive learning) anchored to the 2026/2027 cycle to avoid editorial drift.',
      evidenceTag: 'Editorial Charter & Homepage',
    },
    {
      step: '02',
      key: 'verification',
      title: 'Source Verification, Triangulation & Bias Mitigation',
      academicConcept: 'Multi-source triangulation & critique',
      projection:
        'National spotlights reference official institutional portals directly (csj.gov.dz, bac.onec.dz, education.gov.dz), paired with a dedicated journalism verification panel separating facts from commentary.',
      evidenceTag: 'Verification Panel & Official Portals',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: 'Categorization & Archive Taxonomy',
      academicConcept: 'Structured classification & indexing',
      projection:
        'Articles are indexed across journalistic formats, regional files, and thematic desks inside a searchable 250–300 item digital archive (270 live articles currently structured).',
      evidenceTag: '270-Article Archive / 6 Formats',
    },
    {
      step: '04',
      key: 'comparative',
      title: 'Comparative & Multilingual Framing Across 8 Languages',
      academicConcept: 'Comparative method & conceptual parity',
      projection:
        'Key terminology, branding, and live triple-calendar metadata (Gregorian, Hijri, Amazigh using modern weekday names) maintain conceptual equivalence across all 8 active languages.',
      evidenceTag: '8-Language Parity System',
    },
    {
      step: '05',
      key: 'transparency',
      title: 'Documentation, Transparency & Auditability',
      academicConcept: 'Academic honesty & reproducibility',
      projection:
        'Experimental desks and demo checkout paths carry explicit Beta labels, separating real functionality from planned integrations and preventing fabricated claims or unverified metrics.',
      evidenceTag: 'Beta Labeling & Audit Trail',
    },
  ],
  fr: [
    {
      step: '01',
      key: 'scope',
      title: 'Formulation de la problématique et périmètre éditorial',
      academicConcept: 'Délimitation du champ d’étude',
      projection:
        'Le périmètre de Madar Press (actualité nationale algérienne, jeunesse, éducation, technologie, culture) est strictement défini autour du cycle 2026/2027 pour garantir la cohérence éditoriale.',
      evidenceTag: 'Charte éditoriale & Une',
    },
    {
      step: '02',
      key: 'verification',
      title: 'Vérification des sources, triangulation et neutralité',
      academicConcept: 'Triangulation et critique des sources',
      projection:
        'Les dossiers nationaux renvoient aux portails officiels (csj.gov.dz, bac.onec.dz, education.gov.dz), complétés par un panneau de vérification distinguant faits établis et analyse.',
      evidenceTag: 'Panneau de vérification',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: 'Catégorisation et taxonomie de l’archive',
      academicConcept: 'Typologie et structuration des données',
      projection:
        'Classement des contenus par genres journalistiques, dossiers régionaux et rubriques au sein d’une archive de 250 à 300 articles (270 articles actuellement accessibles).',
      evidenceTag: 'Archive 270 articles / 6 genres',
    },
    {
      step: '04',
      key: 'comparative',
      title: 'Approche comparative et harmonisation en 8 langues',
      academicConcept: 'Méthode comparative et rigueur conceptuelle',
      projection:
        'Cohérence terminologique, identitaire et calendaire (grégorien, hégirien, amazigh) maintenue avec précision à travers les 8 langues sans dénaturer le sens.',
      evidenceTag: 'Équivalence en 8 langues',
    },
    {
      step: '05',
      key: 'transparency',
      title: 'Documentation, transparence et traçabilité',
      academicConcept: 'Honnêteté scientifique et auditabilité',
      projection:
        'Les espaces en cours de test portent la mention explicite « Beta », distinguant clairement simulations, projets pilotes et faits vérifiés sans aucune donnée inventée.',
      evidenceTag: 'Mentions Beta & Traçabilité',
    },
  ],
  zh: [
    {
      step: '01',
      key: 'scope',
      title: '问题界定与编辑边界',
      academicConcept: '研究问题与范围限定',
      projection:
        '明确限定“马达尔新闻”覆盖范围（阿尔及利亚国家事务、青年、教育、科技与文化），并围绕 2026/2027 周期组织栏目，防止内容失焦。',
      evidenceTag: '编辑宪章与首页架构',
    },
    {
      step: '02',
      key: 'verification',
      title: '信源核验、交叉验证与防偏见',
      academicConcept: '多源三角验证与史料批判',
      projection:
        '重点议题直接对接官方门户（csj.gov.dz、bac.onec.dz、education.gov.dz），并配置新闻核查面板以区分客观事实与评论观点。',
      evidenceTag: '核查面板与官方信源',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: '内容分类与档案体系',
      academicConcept: '结构化分类与数据编目',
      projection:
        '按新闻体裁、区域专题与板块构建 250–300 篇规模的数字档案（当前已上线 270 篇），提升检索效率与学术可溯性。',
      evidenceTag: '270 篇档案 / 6 大体裁',
    },
    {
      step: '04',
      key: 'comparative',
      title: '八语种比较与概念统一',
      academicConcept: '比较研究法与术语对齐',
      projection:
        '在八种语言间保持品牌标识、专业术语与三历法日期（公历、伊斯兰历、阿马齐格历）的准确对应，避免机械直译带来的语义偏差。',
      evidenceTag: '八语种语义一致',
    },
    {
      step: '05',
      key: 'transparency',
      title: '规范记录、透明度与可审计性',
      academicConcept: '学术诚信与可复核性',
      projection:
        '对试验性板块及演示支付流程明确标注 “Beta”，清晰区分模拟/假设与已核实事实，杜绝虚构合作或未经证实的数据。',
      evidenceTag: 'Beta 标注与审计边界',
    },
  ],
  es: [
    {
      step: '01',
      key: 'scope',
      title: 'Formulación del problema y alcance editorial',
      academicConcept: 'Delimitación del objeto de estudio',
      projection:
        'Se definen límites editoriales claros (actualidad argelina, juventud, educación, tecnología y cultura) dentro del ciclo 2026/2027 para mantener el rigor temático.',
      evidenceTag: 'Carta editorial y portada',
    },
    {
      step: '02',
      key: 'verification',
      title: 'Verificación de fuentes, triangulación y neutralidad',
      academicConcept: 'Triangulación y crítica de fuentes',
      projection:
        'Las coberturas nacionales enlazan a portales oficiales (csj.gov.dz, bac.onec.dz, education.gov.dz), respaldadas por un panel de verificación que separa hechos de opinión.',
      evidenceTag: 'Panel de verificación',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: 'Categorización y taxonomía del archivo',
      academicConcept: 'Clasificación sistemática de datos',
      projection:
        'Estructuración por géneros periodísticos, carpetas regionales y secciones dentro de un archivo de 250–300 artículos (270 artículos disponibles actualmente).',
      evidenceTag: 'Archivo 270 / 6 géneros',
    },
    {
      step: '04',
      key: 'comparative',
      title: 'Enfoque comparativo y armonización en 8 idiomas',
      academicConcept: 'Método comparativo y rigor conceptual',
      projection:
        'Terminología, marca y triple calendario (gregoriano, hégira y amazigh) mantienen equivalencia conceptual precisa en los 8 idiomas activos.',
      evidenceTag: 'Paridad en 8 idiomas',
    },
    {
      step: '05',
      key: 'transparency',
      title: 'Documentación, transparencia y auditabilidad',
      academicConcept: 'Integridad científica y verificabilidad',
      projection:
        'Los módulos experimentales se etiquetan claramente como «Beta», separando simulaciones de hechos comprobados sin inventar acuerdos ni cifras.',
      evidenceTag: 'Etiquetas Beta y control',
    },
  ],
  tr: [
    {
      step: '01',
      key: 'scope',
      title: 'Problem Belirleme ve Yayın Kapsamı',
      academicConcept: 'Araştırma sorusu ve sınırlandırma',
      projection:
        'Madar Press’in kapsama alanı (Cezayir gündemi, gençlik, eğitim, teknoloji ve kültür) 2026/2027 dönemi odağında net biçimde tanımlanarak yayın tutarlılığı korunmuştur.',
      evidenceTag: 'Yayın İlkesi ve Ana Sayfa',
    },
    {
      step: '02',
      key: 'verification',
      title: 'Kaynak Doğrulama, Üçgenleme ve Tarafsızlık',
      academicConcept: 'Çoklu kaynak doğrulaması ve eleştiri',
      projection:
        'Ulusal dosyalar doğrudan resmî portallara (csj.gov.dz, bac.onec.dz, education.gov.dz) bağlanır ve olguları yorumlardan ayıran doğrulama paneli ile desteklenir.',
      evidenceTag: 'Doğrulama Paneli',
    },
    {
      step: '03',
      key: 'taxonomy',
      title: 'Sınıflandırma ve Arşiv Taksonomisi',
      academicConcept: 'Yapılandırılmış veri kategorizasyonu',
      projection:
        'İçerikler gazetecilik türleri, bölgesel dosyalar ve bölümler hâlinde 250–300 içeriklik arşiv yapısında (şu an 270 canlı makale) düzenlenmiştir.',
      evidenceTag: '270 Makale / 6 Tür',
    },
    {
      step: '04',
      key: 'comparative',
      title: '8 Dilde Karşılaştırmalı ve Kavramsal Uyum',
      academicConcept: 'Karşılaştırmalı yöntem ve terim birliği',
      projection:
        'Marka kimliği, gazetecilik terimleri ve üçlü takvim (Miladi, Hicri, Amazigh) 8 dilin tamamında kavramsal bütünlük içinde sunulmaktadır.',
      evidenceTag: '8 Dil Kavramsal Uyumu',
    },
    {
      step: '05',
      key: 'transparency',
      title: 'Belgelendirme, Şeffaflık ve Denetlenebilirlik',
      academicConcept: 'Bilimsel dürüstlük ve denetim izi',
      projection:
        'Deneysel bölümler açıkça “Beta” etiketiyle işaretlenir; simülasyonlar ile doğrulanmış olgular kesin çizgiyle ayrılır.',
      evidenceTag: 'Beta Etiketi ve Denetim',
    },
  ],
};
