import { LanguageCode } from '../types/news';

export interface FunFactCard {
  id: string;
  category: Record<LanguageCode, string>;
  title: Record<LanguageCode, string>;
  fact: Record<LanguageCode, string>;
}

export interface QuizQuestion {
  id: string;
  question: Record<LanguageCode, string>;
  options: Record<LanguageCode, string[]>;
  correctIndex: number;
  explanation: Record<LanguageCode, string>;
}

export interface ScramblePuzzle {
  id: string;
  hint: Record<LanguageCode, string>;
  answer: Record<LanguageCode, string>;
}

export interface MemoryPair {
  id: string;
  symbol: string;
  label: Record<LanguageCode, string>;
}

export interface KidsWordBuilder {
  id: string;
  clue: Record<LanguageCode, string>;
  word: Record<LanguageCode, string>;
}

export interface CrosswordClueEntry {
  number: number;
  direction: 'across' | 'down';
  row: number;
  col: number;
  answer: string;
  clue: Record<LanguageCode, string>;
}

export interface CrosswordPuzzle {
  id: string;
  rows: number;
  cols: number;
  rtlGrid?: boolean;
  title: Record<LanguageCode, string>;
  subtitle: Record<LanguageCode, string>;
  clues: CrosswordClueEntry[];
}

export interface TranslationPhraseItem {
  id: string;
  category: Record<LanguageCode, string>;
  phrases: Record<LanguageCode, string>;
}

export const DID_YOU_KNOW_CARDS: FunFactCard[] = [
  {
    id: 'fact-bridges',
    category: {
      ar: 'مدن الجزائر',
      zgh_tifinagh: 'ⵜⵉⵖⵔⵎⵉⵏ ⵏ ⴷⵣⴰⵢⵔ',
      zgh_latin: 'Tiɣermin n Lezzayer',
      en: 'Algerian Cities',
      fr: 'Villes d’Algérie',
      zh: '阿尔及利亚名城',
      es: 'Ciudades de Argelia',
      tr: 'Cezayir Şehirleri',
    },
    title: {
      ar: 'قسنطينة... مدينة الجسور المعلقة وتاريخ سيرتا',
      zgh_tifinagh: 'ⵇⵙⵏⵟⵉⵏⴰ... ⵜⴰⵖⵔⵎⵜ ⵏ ⵜⵉⵍⴳⵯⴰ ⴷ ⵙⵉⵔⵜⴰ',
      zgh_latin: 'Qsenṭina... Taɣremt n tilgwa d Sirta',
      en: 'Constantine: City of Bridges & Ancient Cirta',
      fr: 'Constantine : Cité des Ponts Suspendus',
      zh: '君士坦丁：悬索桥之城与古锡尔塔',
      es: 'Constantina: Ciudad de los Puentes Colgantes',
      tr: 'Konstantin: Asma Köprüler Şehri ve Antik Sirta',
    },
    fact: {
      ar: 'تقع قسنطينة على صخرة كلسية شامخة يقطعها وادي الرمال، ويضم جسر سيدي مسيد المعلق ارتفاعاً يتجاوز 175 متراً.',
      zgh_tifinagh: 'ⵇⵙⵏⵟⵉⵏⴰ ⵜⵍⵍⴰ ⵖⴼ ⵓⵥⵕⵓ ⴰⵎⵇⵇⵔⴰⵏ ⵉⴱⴹⴰ ⵡⴰⴷ ⵕⵕⵎⴰⵍ, ⵜⵉⵍⴳⵯⵉⵜ ⵏ ⵙⵉⴷⵉ ⵎⵙⵉⴷ ⵜⵓⵍⵉ 175 ⵎ.',
      zgh_latin: 'Qsenṭina tella ɣef uẓru ameqqran yebḍa wasif n Rrmal, tilgwit n Sidi Msid tuli 175 m.',
      en: 'Built atop a dramatic limestone plateau sliced by the Rhumel Gorge, Constantine features the Sidi M’Cid Suspension Bridge rising 175 meters above the canyon.',
      fr: 'Perchée sur un rocher calcaire traversé par le Rhumel, Constantine abrite le pont suspendu de Sidi M’Cid culminant à 175 mètres.',
      zh: '君士坦丁雄踞于鲁梅尔峡谷切割的石灰岩高地上，著名的西迪·姆西德悬索桥距谷底超过175米。',
      es: 'Erigida sobre una meseta caliza sobre el desfiladero del Rhumel, Constantina alberga el puente de Sidi M’Cid a 175 metros de altura.',
      tr: 'Rhumel Kanyonu’nun böldüğü kireçtaşı kayalığı üzerine kurulu Konstantin, vadiden 175 metre yüksekteki Sidi M’Cid Asma Köprüsü ile ünlüdür.',
    },
  },
  {
    id: 'fact-djamaa',
    category: {
      ar: 'عمارة إسلامية',
      zgh_tifinagh: 'ⵜⴰⵥⵓⵕⵉ ⵏ ⵍⴱⵏⵉ',
      zgh_latin: 'Taẓuri n lbni',
      en: 'Architecture',
      fr: 'Architecture',
      zh: '建筑奇观',
      es: 'Arquitectura',
      tr: 'İslam Mimarisi',
    },
    title: {
      ar: 'مئذنة جامع الجزائر الأعظم',
      zgh_tifinagh: 'ⵜⴰⵚⵓⵎⵄⵉⵜ ⵏ ⵜⵎⵣⴳⵉⴷⴰ ⵏ ⴷⵣⴰⵢⵔ',
      zgh_latin: 'Taṣumɛit n Tmezgida n Lezzayer',
      en: 'The Minaret of Djamaâ El Djazaïr',
      fr: 'Le minaret de Djamaâ El Djazaïr',
      zh: '阿尔及利亚大清真寺宣礼塔',
      es: 'El minarete de Djamaâ El Djazaïr',
      tr: 'Cezayir Ulu Camii Minaresi',
    },
    fact: {
      ar: 'ترتفع منارة جامع الجزائر الأعظم إلى 265 متراً، ما يجعلها أطول مئذنة في العالم، وتضم مركز أبحاث ومتحفاً إسلامياً.',
      zgh_tifinagh: 'ⵜⴰⵚⵓⵎⵄⵉⵜ ⵏ ⵜⵎⵣⴳⵉⴷⴰ ⵜⵓⵍⵉ 265 ⵎⵉⵜⵔⵓ, ⵜⴳⴰ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ ⴳ ⵓⵎⴰⴹⴰⵍ.',
      zgh_latin: 'Taṣumɛit-is tuli 265 mitru, d nettat i d taɣezfant akk deg umaḍal.',
      en: 'Standing 265 meters tall, the minaret of Djamaâ El Djazaïr is the tallest in the world and houses scholarly galleries and an Islamic heritage museum.',
      fr: 'Culminant à 265 mètres, le minaret de Djamaâ El Djazaïr est le plus haut du monde et abrite un centre de recherche.',
      zh: '阿尔及利亚大清真寺宣礼塔高达265米，为世界最高宣礼塔，内设伊斯兰文化博物馆与学术研究大厅。',
      es: 'Con 265 metros de altura, el minarete de Djamaâ El Djazaïr es el más alto del mundo y alberga un museo.',
      tr: '265 metre yüksekliğiyle dünyanın en uzun minaresi olan Cezayir Ulu Camii minaresi, bünyesinde araştırma merkezi ve İslam sanatları müzesi barındırır.',
    },
  },
  {
    id: 'fact-tassili',
    category: {
      ar: 'تراث عالمي',
      zgh_tifinagh: 'ⵜⴰⵢⵙⵉ ⵜⴰⵎⴰⴹⵍⴰⵏⵜ',
      zgh_latin: 'Tigemmi Tamaḍlant',
      en: 'World Heritage',
      fr: 'Patrimoine Mondial',
      zh: '世界遗产',
      es: 'Patrimonio Mundial',
      tr: 'Dünya Mirası',
    },
    title: {
      ar: 'طاسيلي ناجر... أكبر متحف صخري مفتوح في العالم',
      zgh_tifinagh: 'ⵜⴰⵙⵉⵍⵉ ⵏ ⴰⵊⵊⵔ... ⴰⵙⴰⵍⴰⵢ ⴰⵎⵇⵇⵔⴰⵏ ⴳ ⵓⵎⴰⴹⴰⵍ',
      zgh_latin: 'Tasili n Ajjer... Asalay ameqqran deg umaḍal',
      en: 'Tassili n’Ajjer: Open-Air Prehistoric Museum',
      fr: 'Tassili n’Ajjer : Musée à ciel ouvert',
      zh: '阿杰尔高原：世界最大的露天史前岩画博物馆',
      es: 'Tassili n’Ajjer: Museo rupestre al aire libre',
      tr: 'Tassili n’Ajjer: Dünyanın En Büyük Açık Hava Kaya Müzesi',
    },
    fact: {
      ar: 'تضم حظيرة الطاسيلي ناجر بالصحراء الجزائرية أكثر من 15 ألف نقش ورسم صخري يعود بعضها إلى 10 آلاف عام.',
      zgh_tifinagh: 'ⵜⴰⵙⵉⵍⵉ ⵏ ⴰⵊⵊⵔ ⵜⵍⵍⴰ ⴷⵉⵙ ⵓⴳⴳⴰⵔ ⵏ 15,000 ⵏ ⵜⵡⵍⴰⴼⵉⵏ ⵜⵉⵇⴱⵓⵔⵉⵏ.',
      zgh_latin: 'Tasili n Ajjer tesɛa ugar n 15,000 n tugniwin ɣef yizuɣar i yeqqimen 10,000 n yiseggasen.',
      en: 'Tassili n’Ajjer in southern Algeria preserves over 15,000 prehistoric rock engravings and paintings dating back up to 10,000 years.',
      fr: 'Le Tassili n’Ajjer rassemble plus de 15 000 gravures et peintures rupestres millénaires.',
      zh: '位于阿尔及利亚南部的阿杰尔高原保存着超过1.5万幅可追溯至万年前的史前岩画与雕刻。',
      es: 'Tassili n’Ajjer conserva más de 15.000 grabados y pinturas rupestres de hace milenios.',
      tr: 'Güney Cezayir’deki Tassili n’Ajjer Milli Parkı, geçmişi 10 bin yıla uzanan 15 binden fazla tarih öncesi kaya oyması ve resmine ev sahipliği yapar.',
    },
  },
  {
    id: 'fact-inverted-pyramid',
    category: {
      ar: 'صحافة إلكترونية',
      zgh_tifinagh: 'ⵜⴰⵖⵎⵙⴰ ⵜⴰⵍⵉⴽⵜⵕⵓⵏⵉⵜ',
      zgh_latin: 'Taɣamsa Talikṭrunit',
      en: 'Digital Journalism',
      fr: 'Journalisme Web',
      zh: '数字新闻学',
      es: 'Periodismo Digital',
      tr: 'Dijital Gazetecilik',
    },
    title: {
      ar: 'لماذا يقرأ مستخدمو الويب على شكل حرف F؟',
      zgh_tifinagh: 'ⵎⴰⵖⴼ ⵜⵜⵖⵔⵉⵏ ⵉⵎⵖⵔⴰⵢⵏ ⵙ ⵜⵖⴰⵔⴰⵙⵜ ⵏ F?',
      zgh_latin: 'Ayɣer qqaren medden deg uẓeṭṭa am usekkil F?',
      en: 'Why Web Readers Scan in an F-Pattern',
      fr: 'Pourquoi les lecteurs balaient-ils en forme de F ?',
      zh: '为什么网络读者遵循 F 型浏览规律？',
      es: '¿Por qué los lectores web escanean en patrón F?',
      tr: 'Web Okuyucuları Neden F Deseninde Tarar?',
    },
    fact: {
      ar: 'أثبتت دراسات تتبع العين أن قراء الويب يمسحون أول سطرين أفقياً ثم يهبطون عمودياً بحثاً عن الكلمات المفتاحية والعناوين الفرعية.',
      zgh_tifinagh: 'ⵜⵉⵣⵔⴰⵡⵉⵏ ⵎⵎⴰⵍⵏⵜ ⵎⴰⵙ ⵉⵎⵖⵔⴰⵢⵏ ⵜⵜⵏⴰⴷⵉⵏ ⵉⵣⵡⵍⵏ ⵙ ⵜⵣⵣⵍⴰ.',
      zgh_latin: 'Tizrawin n tiṭṭ ssuffɣent-d belli imeɣrayen ttnadin s tazzla izwelen imezwura.',
      en: 'Eye-tracking research confirms online readers scan the top two lines first, making inverted-pyramid leads and clear subheadings essential.',
      fr: "L'oculométrie montre que les lecteurs parcourent d'abord les deux premières lignes avant de balayer verticalement.",
      zh: '眼动追踪研究表明，网络受众习惯先横向扫视前两行再纵向浏览关键词，因此倒金字塔导语与小标题尤为重要。',
      es: 'Los estudios de seguimiento ocular muestran que los lectores escanean las dos primeras líneas antes de buscar subtítulos.',
      tr: 'Göz izleme araştırmaları, çevrimiçi okuyucuların ilk iki satırı taradıktan sonra dikey olarak anahtar kelimelere odaklandığını göstermektedir.',
    },
  },
];

export const ADULT_TRIVIA_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q1',
    question: {
      ar: 'ما هو المبدأ البنائي الأساسي المعتمد في صياغة الخبر الإلكتروني الآني؟',
      zgh_tifinagh: 'ⵎⴰⵏ ⵜⴰⵖⴰⵔⴰⵙⵜ ⵉⵜⵜⵓⵙⵎⵔⴰⵙⵏ ⴳ ⵓⵏⵖⵎⵉⵙ ⴰⵍⵉⴽⵜⵕⵓⵏⵉ?',
      zgh_latin: 'Anta tarrayt i yettwaseqdacen deg usalli alikṭruni?',
      en: 'Which structural model is foundational to breaking Electronic News?',
      fr: 'Quel modèle structurel régit la brève électronique ?',
      zh: '电子快讯采编最核心的架构模式是什么？',
      es: '¿Qué estructura es clave en la noticia electrónica?',
      tr: 'Anlık elektronik haber yazımında temel yapısal ilke hangisidir?',
    },
    options: {
      ar: ['الهرم المقلوب', 'التمهيد الروائي المؤجل', 'الخطاب الشعري', 'التقرير المالي الطويل'],
      zgh_tifinagh: ['ⴰⵀⵔⵎ ⵉⵜⵜⵓⴳⴰⵏ', 'ⵜⴰⵏⴼⵓⵙⵜ', 'ⴰⵎⴷⵢⴰⵣ', 'ⵜⴰⴱⵔⴰⵜ'],
      zgh_latin: ['Ahrem imeqqleb', 'Tamacahut', 'Asefru', 'Tabrat'],
      en: ['Inverted Pyramid', 'Delayed Narrative Hook', 'Lyric Essay', 'Annual Financial Audit'],
      fr: ['La pyramide inversée', 'Le récit différé', 'La prose poétique', 'Le bilan annuel'],
      zh: ['倒金字塔结构', '悬念式叙事开篇', '散文诗结构', '年度财务报表'],
      es: ['Pirámide invertida', 'Relato diferido', 'Ensayo lírico', 'Balance anual'],
      tr: ['Ters Piramit', 'Gecikmeli Roman Girişi', 'Şiirsel Anlatım', 'Uzun Mali Denetim Raporu'],
    },
    correctIndex: 0,
    explanation: {
      ar: 'يضع الهرم المقلوب خلاصة الحدث في المقدمة لتلبية سرعة تصفح القارئ الرقمي.',
      zgh_tifinagh: 'ⴰⵀⵔⵎ ⵉⵜⵜⵓⴳⴰⵏ ⵉⵙⵙⵔⵓⵙ ⴰⵏⵖⵎⵉⵙ ⴰⵎⵇⵇⵔⴰⵏ ⴳ ⵜⵣⵡⴰⵔⵜ.',
      zgh_latin: 'Ahrem imeqqleb yesrusuy isalli agejdan deg tazwara.',
      en: 'The inverted pyramid delivers core facts first so busy digital readers grasp the news instantly.',
      fr: "La pyramide inversée place l'information essentielle dès les premières lignes.",
      zh: '倒金字塔结构将最核心事实置于篇首，符合移动端与网页快速阅读规律。',
      es: 'La pirámide invertida coloca los hechos esenciales al principio.',
      tr: 'Ters piramit tekniği en önemli bilgileri haberin en başına koyarak dijital okuyucunun hızına yanıt verir.',
    },
  },
  {
    id: 'q2',
    question: {
      ar: 'ما هي الولاية التاريخية التي احتضنت هجومات 20 أوت 1955 بقيادة زيغود يوسف؟',
      zgh_tifinagh: 'ⵎⴰⵏ ⵜⴰⵎⵏⴰⴹⵜ ⵜⴰⵎⵣⵔⵓⵢⴰⵏⵜ ⵉⴷⴷⵓⴽⵍⵏ ⴷ 20 ⵖⵓⵛⵜ 1955?',
      zgh_latin: 'Anta tawilayt tamezrayt i d-yellan deg 20 Ɣuct 1955?',
      en: 'Which historic Algerian Wilaya spearheaded the August 20, 1955 offensives?',
      fr: "Quelle wilaya historique a mené l'offensive du 20 août 1955 ?",
      zh: '1955年8月20日著名起义由哪一历史大区发起？',
      es: '¿Qué wilaya histórica lideró la ofensiva del 20 de agosto de 1955?',
      tr: 'Zighoud Youcef liderliğindeki 20 Ağustos 1955 taarruzlarına hangi tarihî vilayet öncülük etti?',
    },
    options: {
      ar: ['الولاية الثانية (الشمال القسنطيني)', 'الولاية الخامسة', 'الولاية الأولى', 'الولاية الرابعة'],
      zgh_tifinagh: ['ⵜⴰⵎⵏⴰⴹⵜ ⵜⵉⵙ ⵙⵏⴰⵜ (ⵇⵙⵏⵟⵉⵏⴰ)', 'ⵜⵉⵙ ⵙⵎⵎⵓⵙⵜ', 'ⵜⴰⵎⵣⵡⴰⵔⵓⵜ', 'ⵜⵉⵙ ⴽⴽⵓⵥⵜ'],
      zgh_latin: ['Tawilayt tis 2 (Agafa n Qsenṭina)', 'Tawilayt tis 5', 'Tawilayt 1', 'Tawilayt 4'],
      en: ['Wilaya II (North Constantine)', 'Wilaya V', 'Wilaya I', 'Wilaya IV'],
      fr: ['Wilaya II (Nord-Constantinois)', 'Wilaya V', 'Wilaya I', 'Wilaya IV'],
      zh: ['第二历史大区（北君士坦丁区）', '第五历史大区', '第一历史大区', '第四历史大区'],
      es: ['Wilaya II (Norte de Constantina)', 'Wilaya V', 'Wilaya I', 'Wilaya IV'],
      tr: ['II. Vilayet (Kuzey Konstantin)', 'V. Vilayet', 'I. Vilayet', 'IV. Vilayet'],
    },
    correctIndex: 0,
    explanation: {
      ar: 'قادت الولاية الثانية التاريخية (الشمال القسنطيني) هجومات 20 أوت 1955 بقيادة الشهيد زيغود يوسف.',
      zgh_tifinagh: 'ⵜⴰⵎⵏⴰⴹⵜ ⵜⵉⵙ ⵙⵏⴰⵜ ⵏ ⵓⴳⴰⴼⴰ ⵏ ⵇⵙⵏⵟⵉⵏⴰ ⵙ ⵣⵉⵖⵓⴷ ⵢⵓⵙⴼ.',
      zgh_latin: 'Tawilayt tis 2 n ugafa n Qsenṭina s Zighud Yusef.',
      en: 'Historic Wilaya II (North Constantine), led by Zighoud Youcef, launched the August 20, 1955 offensives.',
      fr: 'La Wilaya II historique (Nord-Constantinois), conduite par Zighoud Youcef, lança cette offensive décisive.',
      zh: '由齐古德·优素福领导的第二历史大区（北君士坦丁区）发起了1955年8月20日攻势。',
      es: 'La Wilaya II histórica (Norte de Constantina) lideró esta ofensiva bajo Zighoud Youcef.',
      tr: 'Şehit Zighoud Youcef önderliğindeki II. Tarihî Vilayet (Kuzey Konstantin), 20 Ağustos 1955 taarruzunu başlatmıştır.',
    },
  },
  {
    id: 'q3',
    question: {
      ar: 'أي حرف أمازيغي يرمز إلى الإنسان الحر (ⴰⵎⴰⵣⵉⵖ) ويُستعمل شعاراً ثقافياً عريقاً؟',
      zgh_tifinagh: 'ⵎⴰⵏ ⴰⵙⴽⴽⵉⵍ ⴰⵎⴰⵣⵉⵖ ⵉⵜⵜⵓⵙⵎⵔⴰⵙⵏ ⴰⵎ ⵜⴰⵎⴰⵜⴰⵔⵜ?',
      zgh_latin: 'Anwa asekkil amaziɣ i yellan d azamul n tlelli?',
      en: 'Which Tifinagh letter symbolizes the free human being (Amazigh)?',
      fr: "Quelle lettre tifinagh symbolise l'homme libre (Amazigh) ?",
      zh: '哪个提非纳字母象征“自由人”（阿马齐格）文化标志？',
      es: '¿Qué letra tifinagh simboliza al ser libre (Amazigh)?',
      tr: 'Özgür insanı (Amazigh) simgeleyen Tifinagh harfi hangisidir?',
    },
    options: {
      ar: ['حرف ياز (ⵣ)', 'حرف ياد (ⴷ)', 'حرف يام (ⵎ)', 'حرف ياس (ⵙ)'],
      zgh_tifinagh: ['ⵢⴰⵣ (ⵣ)', 'ⵢⴰⴷ (ⴷ)', 'ⵢⴰⵎ (ⵎ)', 'ⵢⴰⵙ (ⵙ)'],
      zgh_latin: ['Yaz (ⵣ)', 'Yad (ⴷ)', 'Yam (ⵎ)', 'Yas (ⵙ)'],
      en: ['Yaz (ⵣ)', 'Yad (ⴷ)', 'Yam (ⵎ)', 'Yas (ⵙ)'],
      fr: ['Yaz (ⵣ)', 'Yad (ⴷ)', 'Yam (ⵎ)', 'Yas (ⵙ)'],
      zh: ['Yaz (ⵣ)', 'Yad (ⴷ)', 'Yam (ⵎ)', 'Yas (ⵙ)'],
      es: ['Yaz (ⵣ)', 'Yad (ⴷ)', 'Yam (ⵎ)', 'Yas (ⵙ)'],
      tr: ['Yaz (ⵣ)', 'Yad (ⴷ)', 'Yam (ⵎ)', 'Yas (ⵙ)'],
    },
    correctIndex: 0,
    explanation: {
      ar: 'حرف ياز (ⵣ) في أبجدية تيفيناغ هو الرمز التاريخي والثقافي العريق للهوية الأمازيغية.',
      zgh_tifinagh: 'ⴰⵙⴽⴽⵉⵍ ⵏ ⵢⴰⵣ (ⵣ) ⵉⴳⴰ ⵜⴰⵎⴰⵜⴰⵔⵜ ⵏ ⵜⵎⴰⴳⵉⵜ ⵜⴰⵎⴰⵣⵉⵖⵜ.',
      zgh_latin: 'Asekkil Yaz (ⵣ) d azamul amezray n tmagit tamaziɣt.',
      en: 'The letter Yaz (ⵣ) from the Tifinagh alphabet is the iconic symbol of Amazigh heritage.',
      fr: 'La lettre Yaz (ⵣ) de l’alphabet tifinagh est l’emblème culturel amazigh.',
      zh: '提非纳字母表中的 Yaz (ⵣ) 是阿马齐格历史与文化的核心象征。',
      es: 'La letra Yaz (ⵣ) del alfabeto tifinagh es el símbolo cultural amazigh.',
      tr: 'Tifinagh alfabesindeki Yaz (ⵣ) harfi, köklü Amazigh kültürünün ve özgürlüğünün simgesidir.',
    },
  },
];

export const ADULT_SCRAMBLE_PUZZLES: ScramblePuzzle[] = [
  {
    id: 'scr-1',
    hint: {
      ar: 'أقدم مدينة جزائرية عُرفت باسم «سيرتا» ومشهورة بالجسور المعلقة',
      zgh_tifinagh: 'ⵜⴰⵖⵔⵎⵜ ⵜⴰⵇⴱⵓⵔⵜ ⵏ ⵙⵉⵔⵜⴰ',
      zgh_latin: 'Taɣremt taqburt n Sirta',
      en: 'Ancient Numidian capital known as Cirta',
      fr: 'Ancienne cité numide de Cirta',
      zh: '古努米底亚首都锡尔塔今名',
      es: 'Antigua capital númida de Cirta',
      tr: 'Eski adı Sirta olan asma köprüler şehri',
    },
    answer: {
      ar: 'قسنطينة',
      zgh_tifinagh: 'ⵇⵙⵏⵟⵉⵏⴰ',
      zgh_latin: 'Qsenṭina',
      en: 'CONSTANTINE',
      fr: 'CONSTANTINE',
      zh: '君士坦丁',
      es: 'CONSTANTINA',
      tr: 'KONSTANTİN',
    },
  },
  {
    id: 'scr-2',
    hint: {
      ar: 'صناعة خزفية وهندسية جزائرية أصيلة تزين قصور تلمسان والقصبة',
      zgh_tifinagh: 'ⵜⴰⵥⵓⵕⵉ ⵏ ⵜⵍⵎⵙⴰⵏ ⴷ ⵜⵇⵚⴱⵜ',
      zgh_latin: 'Taẓuri n Tlemsan d Teqṣebt',
      en: 'Traditional geometric ceramic mosaic art of Algeria',
      fr: 'Art algérien de la mosaïque céramique',
      zh: '装饰阿尔及利亚古建筑的传统彩色镶嵌瓷砖',
      es: 'Mosaico cerámico geométrico de Argelia',
      tr: 'Tlemcen ve Kasbah saraylarını süsleyen Cezayir geometrik çini sanatı',
    },
    answer: {
      ar: 'الزليج',
      zgh_tifinagh: 'ⴰⵣⵍⵍⵉⵊ',
      zgh_latin: 'Azellij',
      en: 'ZELLIGE',
      fr: 'ZELLIGE',
      zh: '泽利吉',
      es: 'ZELLIGE',
      tr: 'ZELLİG',
    },
  },
];

export const KIDS_MEMORY_PAIRS: MemoryPair[] = [
  {
    id: 'dz',
    symbol: '🇩🇿',
    label: {
      ar: 'الجزائر',
      zgh_tifinagh: 'ⴷⵣⴰⵢⵔ',
      zgh_latin: 'Lezzayer',
      en: 'Algeria',
      fr: 'Algérie',
      zh: '阿尔及利亚',
      es: 'Argelia',
      tr: 'Cezayir',
    },
  },
  {
    id: 'yaz',
    symbol: 'ⵣ',
    label: {
      ar: 'تيفيناغ',
      zgh_tifinagh: 'ⵜⵉⴼⵉⵏⴰⵖ',
      zgh_latin: 'Tifinaɣ',
      en: 'Tifinagh',
      fr: 'Tifinagh',
      zh: '提非纳',
      es: 'Tifinagh',
      tr: 'Tifinagh',
    },
  },
  {
    id: 'sun',
    symbol: '☀️',
    label: {
      ar: 'طاقة الصحراء',
      zgh_tifinagh: 'ⵜⴰⴼⵓⴽⵜ',
      zgh_latin: 'Tafukt',
      en: 'Sahara Sun',
      fr: 'Soleil',
      zh: '撒哈拉阳光',
      es: 'Sol del Sáhara',
      tr: 'Sahra Güneşi',
    },
  },
  {
    id: 'book',
    symbol: '📚',
    label: {
      ar: 'القراءة والعلم',
      zgh_tifinagh: 'ⴰⴷⵍⵉⵙ',
      zgh_latin: 'Adlis',
      en: 'Knowledge',
      fr: 'Savoir',
      zh: '阅读',
      es: 'Lectura',
      tr: 'Bilgi ve Kitap',
    },
  },
  {
    id: 'bridge',
    symbol: '🌉',
    label: {
      ar: 'جسور قسنطينة',
      zgh_tifinagh: 'ⵜⵉⵍⴳⵯⴰ',
      zgh_latin: 'Tilgwa',
      en: 'Bridges',
      fr: 'Ponts',
      zh: '桥梁',
      es: 'Puentes',
      tr: 'Köprüler',
    },
  },
  {
    id: 'olive',
    symbol: '🫒',
    label: {
      ar: 'الزيتون والسلام',
      zgh_tifinagh: 'ⴰⵣⵎⵎⵓⵔ',
      zgh_latin: 'Azemmur',
      en: 'Olive Peace',
      fr: 'Olivier',
      zh: '橄榄和平',
      es: 'Olivo',
      tr: 'Zeytin Barışı',
    },
  },
];

export const KIDS_WORD_PUZZLES: KidsWordBuilder[] = [
  {
    id: 'kw-1',
    clue: {
      ar: 'أبجدية أمازيغية قديمة تُكتب بها لغة الأجداد',
      zgh_tifinagh: 'ⴰⵙⴽⴽⵉⵍ ⴰⵇⴱⵓⵔ',
      zgh_latin: 'Agemmay aqbur',
      en: 'Ancient alphabet of North Africa',
      fr: 'Alphabet ancien nord-africain',
      zh: '古老的北非字母文字',
      es: 'Alfabeto ancestral del Norte de África',
      tr: 'Kuzey Afrika’nın kadim alfabesi',
    },
    word: {
      ar: 'تيفيناغ',
      zgh_tifinagh: 'ⵜⵉⴼⵉⵏⴰⵖ',
      zgh_latin: 'TIFINAGH',
      en: 'TIFINAGH',
      fr: 'TIFINAGH',
      zh: '提非纳文',
      es: 'TIFINAGH',
      tr: 'TİFİNAGH',
    },
  },
  {
    id: 'kw-2',
    clue: {
      ar: 'الكتاب والمجلة والموقع الذي يجمع الأخبار المفيدة',
      zgh_tifinagh: 'ⴰⵙⵉⵜ ⵏ ⵉⵙⴰⵍⵏ',
      zgh_latin: 'Asmel n yisallen',
      en: 'Digital platform sharing verified news',
      fr: "Média qui partage l'information vérifiée",
      zh: '传播真实资讯的媒体',
      es: 'Medio que informa con verdad',
      tr: 'Doğrulanmış haberleri paylaşan basın kurumu',
    },
    word: {
      ar: 'صحافة',
      zgh_tifinagh: 'ⵜⴰⵖⵎⵙⴰ',
      zgh_latin: 'TAGHAMSA',
      en: 'PRESS',
      fr: 'PRESSE',
      zh: '新闻学',
      es: 'PRENSA',
      tr: 'BASIN',
    },
  },
];

export const CROSSWORD_PUZZLES: CrosswordPuzzle[] = [
  {
    id: 'cw-arabic',
    rows: 7,
    cols: 7,
    rtlGrid: true,
    title: {
      ar: 'الكلمات المتقاطعة العربية: حواضر الجزائر وإعلامها',
      zgh_tifinagh: 'ⵜⴰⴳⵔⴰⵡⵜ ⵏ ⵉⵡⴰⵍⵉⵡⵏ ⵙ ⵜⵄⵕⴰⴱⵜ',
      zgh_latin: 'Tirra yettwazdin s Taɛrabt',
      en: 'Arabic Crossword: Algeria’s Cities & Media',
      fr: 'Mots croisés arabes : Cités et Médias d’Algérie',
      zh: '阿拉伯语填字游戏：阿尔及利亚名城与媒体',
      es: 'Crucigrama árabe: Ciudades y medios de Argelia',
      tr: 'Arapça Çapraz Bulmaca: Cezayir Şehirleri ve Medya',
    },
    subtitle: {
      ar: 'امسح المربعات بالأحرف العربية الصحيحة انطلاقاً من التلميحات الأفقية والعمودية.',
      zgh_tifinagh: 'ⴰⵔⴰ ⵉⵙⴽⴽⵉⵍⵏ ⵉⵎⵏⵏⴰⴹⵏ ⵏ ⵜⵄⵕⴰⴱⵜ.',
      zgh_latin: 'Cčur tizeqqa s yisekkilen n Taɛrabt.',
      en: 'Complete each cell in Arabic script matching the Across and Down clues.',
      fr: 'Remplissez la grille en lettres arabes selon les définitions.',
      zh: '根据提示填入正确的阿拉伯语字母完成网格。',
      es: 'Completa las casillas en grafía árabe según las pistas.',
      tr: 'Yatay ve dikey ipuçlarına göre Arapça harfleri yerleştirin.',
    },
    clues: [
      {
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'قسنطينة',
        clue: {
          ar: 'مدينة الجسور المعلقة وحاضنة جامعة مدار برس (7 حروف)',
          zgh_tifinagh: 'ⵜⴰⵖⵔⵎⵜ ⵏ ⵜⵉⵍⴳⵯⴰ (ⵇⵙⵏⵟⵉⵏⴰ)',
          zgh_latin: 'Taɣremt n tilgwa (7 isekkilen)',
          en: 'City of Bridges & home to University Constantine 3 (قسنطينة)',
          fr: 'Cité des Ponts Suspendus en arabe (قسنطينة)',
          zh: '君士坦丁的阿拉伯语拼写 (قسنطينة)',
          es: 'Ciudad de los Puentes Colgantes (قسنطينة)',
          tr: 'Asma Köprüler Şehri Konstantin’in Arapçası (قسنطينة)',
        },
      },
      {
        number: 2,
        direction: 'across',
        row: 2,
        col: 0,
        answer: 'برمجة',
        clue: {
          ar: 'علم كتابة الخوارزميات وتطوير المنصات الرقمية (5 حروف)',
          zgh_tifinagh: 'ⵜⴰⵙⵏⴰⵜⵡⵉⵍⵜ ⵏ ⵓⵙⵓⴷⵙ (برمجة)',
          zgh_latin: 'Tasnawilt n yilɣiten (برمجة)',
          en: 'Coding & software programming in Arabic (برمجة)',
          fr: 'Programmation informatique en arabe (برمجة)',
          zh: '编程的阿拉伯语拼写 (برمجة)',
          es: 'Programación en árabe (برمجة)',
          tr: 'Yazılım ve programlama (برمجة)',
        },
      },
      {
        number: 3,
        direction: 'across',
        row: 6,
        col: 0,
        answer: 'مدار',
        clue: {
          ar: 'الكلمة الأولى من اسم شبكتنا «... برس» (4 حروف)',
          zgh_tifinagh: 'ⴰⵙⴰⵔⵓ ⵏ ⵉⵏⵖⵎⵉⵙⵏ «... ⴱⵔⵙ» (مدار)',
          zgh_latin: 'Isem amezwaru n uẓeṭṭa-nneɣ (مدار)',
          en: 'First word of our platform "... Press" in Arabic (مدار)',
          fr: 'Premier mot de notre plateforme « ... Press » (مدار)',
          zh: '本新闻网名称“马达尔”的阿拉伯语词根 (مدار)',
          es: 'Primera palabra de nuestra plataforma (مدار)',
          tr: 'Platformumuzun ilk kelimesi "... Press" (مدار)',
        },
      },
      {
        number: 4,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'قصبة',
        clue: {
          ar: 'الحي العتيق الشهير بالجزائر العاصمة المصنف تراثاً عالمياً (4 حروف)',
          zgh_tifinagh: 'ⵜⴰⵇⵚⴱⵜ ⵏ ⴷⵣⴰⵢⵔ (قصبة)',
          zgh_latin: 'Taqṣebt n Lezzayer (قصبة)',
          en: 'Historic Casbah citadel of Algiers (قصبة)',
          fr: 'La Casbah historique d’Alger (قصبة)',
          zh: '阿尔及尔古城堡区“卡斯巴” (قصبة)',
          es: 'La histórica Casbah de Argel (قصبة)',
          tr: 'Cezayir’in tarihî Kasbah bölgesi (قصبة)',
        },
      },
      {
        number: 5,
        direction: 'down',
        row: 0,
        col: 1,
        answer: 'سيرتا',
        clue: {
          ar: 'الاسم النوميدي التاريخي لمدينة قسنطينة (5 حروف)',
          zgh_tifinagh: 'ⵉⵙⵎ ⴰⵇⴱⵓⵔ ⵏ ⵇⵙⵏⵟⵉⵏⴰ (سيرتا)',
          zgh_latin: 'Isem aqbur n Qsenṭina (سيرتا)',
          en: 'Ancient Numidian name of Constantine (سيرتا)',
          fr: 'Nom numide antique de Constantine (سيرتا)',
          zh: '君士坦丁的古代努米底亚名称“锡尔塔” (سيرتا)',
          es: 'Antiguo nombre númida de Constantina (سيرتا)',
          tr: 'Konstantin’in antik Numidya adı Sirta (سيرتا)',
        },
      },
      {
        number: 6,
        direction: 'down',
        row: 0,
        col: 2,
        answer: 'نوميديا',
        clue: {
          ar: 'المملكة الأمازيغية التاريخية التي قادها الملك ماسينيسا (7 حروف)',
          zgh_tifinagh: 'ⵜⴰⴳⵍⴷⵉⵜ ⵏ ⵎⴰⵙⵉⵏⵉⵙⵙⴰ (نوميديا)',
          zgh_latin: 'Tagelda n Masinissa (نوميديا)',
          en: 'Ancient Amazigh kingdom led by Massinissa (نوميديا)',
          fr: 'Royaume antique de Massinissa (نوميديا)',
          zh: '马西尼萨领导的古阿马齐格王国“努米底亚” (نوميديا)',
          es: 'Antiguo reino de Masinisa (نوميديا)',
          tr: 'Kral Massinissa’nın tarihî Numidya Krallığı (نوميديا)',
        },
      },
      {
        number: 7,
        direction: 'down',
        row: 2,
        col: 3,
        answer: 'جزائر',
        clue: {
          ar: 'الوطن وبلد المليون ونصف المليون شهيد (5 حروف)',
          zgh_tifinagh: 'ⵜⴰⵎⵓⵔⵜ ⵏ ⴷⵣⴰⵢⵔ (جزائر)',
          zgh_latin: 'Tamurt n Lezzayer (جزائر)',
          en: 'Algeria (without definite article al-) in Arabic (جزائر)',
          fr: 'Algérie (sans article) en arabe (جزائر)',
          zh: '“阿尔及利亚”（不含定冠词）的阿拉伯语 (جزائر)',
          es: 'Argelia sin artículo en árabe (جزائر)',
          tr: 'Cezayir kelimesinin Arapça kökü (جزائر)',
        },
      },
    ],
  },
  {
    id: 'cw-latin',
    rows: 6,
    cols: 6,
    rtlGrid: false,
    title: {
      ar: 'الكلمات المتقاطعة العالمية: تراث الجزائر والصحافة',
      zgh_tifinagh: 'ⵜⴰⴳⵔⴰⵡⵜ ⵜⴰⵎⴰⴹⵍⴰⵏⵜ ⵏ ⴷⵣⴰⵢⵔ',
      zgh_latin: 'Tagrawt tamaḍlant n tgemmi',
      en: 'International Crossword: Algerian Heritage & Press',
      fr: 'Mots croisés internationaux : Patrimoine & Presse',
      zh: '国际拉丁字母填字游戏：阿尔及利亚遗产与新闻',
      es: 'Crucigrama internacional: Patrimonio y Prensa',
      tr: 'Uluslararası Çapraz Bulmaca: Cezayir Mirası ve Basın',
    },
    subtitle: {
      ar: 'املأ الشبكة بالحروف اللاتينية (A–Z) لأسماء التراث والمعالم الجزائرية.',
      zgh_tifinagh: 'ⴰⵔⴰ ⵉⵙⴽⴽⵉⵍⵏ ⵉⵍⴰⵜⵉⵏⵉⵢⵏ (A–Z).',
      zgh_latin: 'Aru isekkilen ilatiniyen (A–Z).',
      en: 'Fill in the interlocking Latin letters for Algerian monuments, attire, and Madar Press.',
      fr: 'Complétez la grille en lettres latines avec des emblèmes algériens.',
      zh: '填入对应的拉丁字母（A–Z）拼出阿尔及利亚文化遗产与地名。',
      es: 'Completa la cuadrícula en letras latinas.',
      tr: 'Cezayir mirasına ait kelimeleri Latin harfleriyle (A–Z) doldurun.',
    },
    clues: [
      {
        number: 1,
        direction: 'across',
        row: 0,
        col: 0,
        answer: 'CAFTAN',
        clue: {
          ar: 'لباس تقليدي جزائري فاخر مطرز بالفتلة والمجبود (6 حروف)',
          zgh_tifinagh: 'ⵍⴱⴰⵙ ⴰⵏⵙⴰⵢ ⴰⵣⵣⴰⵢⵔⵉ (CAFTAN)',
          zgh_latin: 'Taqendurt tansayt tazzayrit',
          en: 'Embroidered traditional Algerian ceremonial robe',
          fr: 'Tenue traditionnelle algérienne brodée d’or',
          zh: '精美的阿尔及利亚传统金线刺绣长袍',
          es: 'Vestimenta tradicional argelina bordada',
          tr: 'Altın sırma işlemeli geleneksel Cezayir kaftanı',
        },
      },
      {
        number: 2,
        direction: 'across',
        row: 4,
        col: 0,
        answer: 'AURAS',
        clue: {
          ar: 'السلسلة الجبلية الشامخة في شرق الجزائر وباتنة (5 حروف - AURAS)',
          zgh_tifinagh: 'ⵉⴷⵓⵔⴰⵔ ⵏ ⴰⵡⵔⴰⵙ (AURAS)',
          zgh_latin: 'Idurar n Awras (AURAS)',
          en: 'Historic eastern Algerian mountains (variant spelling AURAS)',
          fr: 'Chaîne montagneuse de l’Est algérien (orthographe AURAS)',
          zh: '阿尔及利亚东部著名的奥雷斯山脉 (AURAS)',
          es: 'Sierra histórica del este argelino (AURAS)',
          tr: 'Doğu Cezayir’deki tarihî Evres Dağları (AURAS)',
        },
      },
      {
        number: 3,
        direction: 'across',
        row: 5,
        col: 1,
        answer: 'MADAR',
        clue: {
          ar: 'اسم منصتنا الرقمية التي تأسست بقسنطينة 3 (5 حروف)',
          zgh_tifinagh: 'ⵉⵙⵎ ⵏ ⵜⵖⵎⵙⴰ-ⵏⵏⵖ (MADAR)',
          zgh_latin: 'Isem n tɣamsa-nneɣ (MADAR)',
          en: 'Name of this university-born Algerian digital press (... Press)',
          fr: 'Nom de notre réseau médiatique (... Press)',
          zh: '诞生于君士坦丁第三大学的本新闻平台名称',
          es: 'Nombre de este medio digital (... Press)',
          tr: 'Konstantin 3 doğumlu dijital haber ağımızın adı (... Press)',
        },
      },
      {
        number: 4,
        direction: 'down',
        row: 0,
        col: 0,
        answer: 'CIRTA',
        clue: {
          ar: 'الاسم القديم العريق لمدينة قسنطينة (5 حروف)',
          zgh_tifinagh: 'ⵉⵙⵎ ⴰⵇⴱⵓⵔ ⵏ ⵇⵙⵏⵟⵉⵏⴰ',
          zgh_latin: 'Isem aqbur n Qsenṭina',
          en: 'Ancient Numidian capital name of Constantine',
          fr: 'Nom antique de la cité de Constantine',
          zh: '君士坦丁的古代努米底亚都城名',
          es: 'Nombre antiguo de Constantina',
          tr: 'Konstantin şehrinin kadim Numidya adı',
        },
      },
      {
        number: 5,
        direction: 'down',
        row: 0,
        col: 3,
        answer: 'TIMGAD',
        clue: {
          ar: 'المدينة الأثرية الرومانية المصنفة باليونسكو في ولاية باتنة (6 حروف)',
          zgh_tifinagh: 'ⵜⴰⵖⵔⵎⵜ ⵜⴰⵎⵣⵔⵓⵢⴰⵏⵜ ⵏ ⵜⵉⵎⴳⴰⴷ',
          zgh_latin: 'Tiɣremt taqburt n Timgad deg Tbatent',
          en: 'UNESCO archaeological city near Batna founded in AD 100',
          fr: 'Cité antique classée UNESCO près de Batna',
          zh: '巴特纳省列入世界遗产的古罗马遗址城',
          es: 'Ciudad arqueológica Patrimonio UNESCO en Batna',
          tr: 'Batna yakınlarındaki UNESCO antik Roma kenti',
        },
      },
      {
        number: 6,
        direction: 'down',
        row: 0,
        col: 4,
        answer: 'ATLAS',
        clue: {
          ar: 'سلسلة الجبال الكبرى الممتدة عبر شمال إفريقيا والجزائر (5 حروف)',
          zgh_tifinagh: 'ⵉⴷⵓⵔⴰⵔ ⵏ ⵡⴰⵟⵍⴰⵙ',
          zgh_latin: 'Idurar n Waṭlas',
          en: 'Iconic mountain range stretching across Algeria',
          fr: 'Grand massif montagneux traversant l’Algérie',
          zh: '横贯阿尔及利亚与北非的阿特拉斯山脉',
          es: 'Cordillera emblemática de Argelia',
          tr: 'Cezayir ve Kuzey Afrika boyunca uzanan yüce dağ sırası',
        },
      },
    ],
  },
];

export const TRANSLATION_CHALLENGE_BANK: TranslationPhraseItem[] = [
  {
    id: 'tr-1',
    category: {
      ar: 'تحية الصباح والضيافة',
      zgh_tifinagh: 'ⴰⵣⵓⵍ ⴷ ⵜⵎⵙⵉⵡⵍⵜ',
      zgh_latin: 'Azul d temlilit',
      en: 'Morning Greeting',
      fr: 'Salutation du matin',
      zh: '早安问候',
      es: 'Saludo matinal',
      tr: 'Sabah Selamlaşması',
    },
    phrases: {
      ar: 'صباح الخير وأهلاً بكم في مدار برس',
      zgh_tifinagh: 'ⴰⵣⵓⵍ ⵜⵉⴼⴰⵡⵉⵏ, ⵎⵔⵃⴱⴰ ⵢⵉⵙ-ⵡⵏ ⴳ ⵎⴰⴷⴰⵔ ⴱⵔⵙ',
      zgh_latin: 'Azul tifawin, ansuf yis-wen deg Madar Press',
      en: 'Good morning and welcome to Madar Press',
      fr: 'Bonjour et bienvenue sur Madar Press',
      zh: '早上好，欢迎来到马达尔新闻网',
      es: 'Buenos días y bienvenidos a Madar Press',
      tr: 'Günaydın, Madar Press’e hoş geldiniz',
    },
  },
  {
    id: 'tr-2',
    category: {
      ar: 'الثقافة والزليج',
      zgh_tifinagh: 'ⵜⴰⵢⵙⵉ ⴷ ⵣⵣⵍⵉⵊ',
      zgh_latin: 'Tigemmi d uzellij',
      en: 'Cultural Heritage',
      fr: 'Patrimoine Culturel',
      zh: '文化遗产',
      es: 'Patrimonio Cultural',
      tr: 'Kültürel Miras',
    },
    phrases: {
      ar: 'الزليج الجزائري والقفطان العريق فخر التراث الوطني',
      zgh_tifinagh: 'ⴰⵣⵍⵍⵉⵊ ⴰⵣⵣⴰⵢⵔⵉ ⴷ ⵜⵇⵏⴷⵓⵔⵜ ⴷ ⵜⴰⵢⵙⵉ ⵜⴰⵏⴰⵎⵓⵔⵜ',
      zgh_latin: 'Azellij azzayri d tqendurt d igemmi aɣelnaw',
      en: 'Algerian Zellige and the ancestral Caftan are national heritage treasures',
      fr: 'Le zellige algérien et le caftan séculaire sont la fierté du patrimoine national',
      zh: '阿尔及利亚泽利日瓷砖与古老长袍是国家文化遗产的骄傲',
      es: 'El zellige argelino y el caftán ancestral son orgullo del patrimonio nacional',
      tr: 'Cezayir zelligi ve köklü kaftan ulusal mirasın gururudur',
    },
  },
  {
    id: 'tr-3',
    category: {
      ar: 'قسنطينة والجامعة',
      zgh_tifinagh: 'ⵇⵙⵏⵟⵉⵏⴰ ⴷ ⵜⵙⴷⴰⵡⵉⵜ',
      zgh_latin: 'Qsenṭina d tesdawit',
      en: 'Constantine 3 Campus',
      fr: 'Université Constantine 3',
      zh: '君士坦丁第三大学',
      es: 'Universidad Constantina 3',
      tr: 'Konstantin 3 Üniversitesi',
    },
    phrases: {
      ar: 'قسنطينة مدينة الجسور المعلقة والعلم والمعرفة',
      zgh_tifinagh: 'ⵇⵙⵏⵟⵉⵏⴰ ⵜⴰⵖⵔⵎⵜ ⵏ ⵜⵉⵍⴳⵯⴰ ⴷ ⵜⵓⵙⵙⵏⴰ',
      zgh_latin: 'Qsenṭina taɣremt n tilgwa d tussna',
      en: 'Constantine is the city of suspension bridges, science, and knowledge',
      fr: 'Constantine est la cité des ponts suspendus, de la science et du savoir',
      zh: '君士坦丁是悬索桥、科学与知识之城',
      es: 'Constantina es la ciudad de los puentes colgantes, la ciencia y el saber',
      tr: 'Konstantin; asma köprülerin, bilimin ve irfanın şehridir',
    },
  },
  {
    id: 'tr-4',
    category: {
      ar: 'شعار القناة',
      zgh_tifinagh: 'ⵜⴰⵣⵓⵍⵜ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ',
      zgh_latin: 'Azwel n Madar Press',
      en: 'Network Motto',
      fr: 'Devise du média',
      zh: '媒体格言',
      es: 'Lema del medio',
      tr: 'Ağın Sloganı',
    },
    phrases: {
      ar: 'صوت لا يغيب ومتابعة لا تهدأ',
      zgh_tifinagh: 'ⴰⵡⴰⵍ ⵓⵔ ⵉⵜⵜⵖⴰⴱⴰⵏ ⴷ ⵓⴹⴼⴰⵕ ⵉⵣⴳⴰⵏ',
      zgh_latin: 'Taɣect ur yettɣaban d uḍfar ur yeggugmen',
      en: 'An ever-present voice and relentless coverage',
      fr: 'Une voix toujours présente et une couverture sans relâche',
      zh: '永不消逝的声音，永不停歇的追踪报道',
      es: 'Una voz que no se ausenta y una cobertura incansable',
      tr: 'Hiç susmayan bir ses ve kesintisiz takip',
    },
  },
  {
    id: 'tr-5',
    category: {
      ar: 'أخلاقيات الصحافة',
      zgh_tifinagh: 'ⵉⵍⵓⴳⴰⵏ ⵏ ⵜⵖⵎⵙⴰ',
      zgh_latin: 'Ilugan n tɣamsa',
      en: 'Journalism Ethics',
      fr: 'Déontologie journalistique',
      zh: '新闻伦理',
      es: 'Ética periodística',
      tr: 'Gazetecilik Etiği',
    },
    phrases: {
      ar: 'الدقة والموضوعية والتحقق من المصادر أساس الصحافة الإلكترونية',
      zgh_tifinagh: 'ⵜⵉⴷⵜ ⴷ ⵓⵙⴼⵇⴷ ⵏ ⵉⵖⴱⵓⵍⴰ ⴷ ⵍⵙⴰⵙ ⵏ ⵜⵖⵎⵙⴰ',
      zgh_latin: 'Tidet d usfeqd n yiɣbula d llsas n tɣamsa talikṭrunit',
      en: 'Accuracy, objectivity, and source verification anchor digital journalism',
      fr: 'La précision, l’objectivité et la vérification fondent la presse numérique',
      zh: '准确、客观与信源核查是电子新闻的基石',
      es: 'La precisión, objetividad y verificación sustentan el periodismo digital',
      tr: 'Doğruluk, tarafsızlık ve kaynak teyidi dijital gazeteciliğin temelidir',
    },
  },
];
