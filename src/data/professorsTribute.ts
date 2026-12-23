import { LanguageCode } from '../types/news';

export interface ProfessorTributeCard {
  id: 'benreguia' | 'djerboua' | 'kermiche' | 'boudada' | 'lamine' | 'mesili';
  name: Record<LanguageCode, string>;
  academicTitle: Record<LanguageCode, string>;
  courseTaught: Record<LanguageCode, string>;
  gratitudeNote: Record<LanguageCode, string>;
}

export const TRIBUTE_SECTION_META: Record<
  LanguageCode,
  {
    badge: string;
    heading: string;
    intro: string;
  }
> = {
  ar: {
    badge: 'شكر وتقدير خاص — قسم الصحافة المكتوبة (الفوج الثالث - المجموعة الأولى)',
    heading: 'تحية إجلال وعرفان لأساتذتنا الأجلاء في السداسي الخامس 2026/2027',
    intro:
      'يتقدم طلبة السنة الثالثة ليسانس إعلام — تخصص الصحافة المكتوبة بجامعة قسنطينة 3، كلية علوم الإعلام والاتصال والسمعي البصري (الفوج الثالث - المجموعة الأولى) بأسمى عبارات الشكر والتقدير إلى الأساتذة الأفاضل الستة الذين أناروا مسارنا العلمي خلال السداسي الخامس 2026/2027:',
  },
  zgh_tifinagh: {
    badge: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵜⵓⵙⵍⵉⴳⵜ — ⴰⴳⵣⵣⵓⵎ ⵏ ⵜⵖⴰⵎⵙⴰ',
    heading: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵉ ⵉⵙⵍⵎⴰⴷⵏ-ⵏⵏⵖ ⵉⵎⵇⵇⵔⴰⵏⵏ (2026/2027)',
    intro:
      'ⵉⵏⵍⵎⴰⴷⵏ ⵏ ⵜⵙⴷⴰⵡⵉⵜ ⵏ ⵇⵙⵏⵟⵉⵏⴰ 3 (ⵜⴰⵔⴱⴰⵄⵜ ⵜⵉⵙ 3 - ⴰⴳⵣⵣⵓⵎ 1) ⵙⵙⵉⵡⵉⴹⵏ ⵜⴰⵏⵎⵎⵉⵔⵜ-ⵏⵏⵙⵏ ⵉ ⵙⴹⵉⵙ ⵏ ⵉⵙⵍⵎⴰⴷⵏ:',
  },
  zgh_latin: {
    badge: 'Tanemmirt tusligt — Agezdu n Tɣamsa (Tagrawt 3 - Asdukkel 1)',
    heading: 'Tajmilt d tanemmirt i yiselmaden-nneɣ n S5 (2026/2027)',
    intro:
      'Inelmaden n useggas wis 3 n tesdawit n Qsenṭina 3 (Tagrawt 3 - Asdukkel 1) ttaken-d tajmilt tameqqrant i sḍis n yiselmaden i aɣ-yesselmaden deg usdukkel wis 5:',
  },
  en: {
    badge: 'Special Tribute & Gratitude — Department of Print Journalism (Group 3, Subgroup 1)',
    heading: 'Heartfelt Appreciation to Our Six Esteemed Professors (5th Semester 2026/2027)',
    intro:
      'On behalf of 3rd-Year Bachelor (Licence) Media students at the University of Constantine 3, Faculty of Information, Communication and Audiovisual Sciences (Group 3, Subgroup 1), we extend our deepest gratitude to our six distinguished professors who taught and enriched our academic journey throughout the 5th Semester 2026/2027:',
  },
  fr: {
    badge: 'Hommage & Gratitude Spéciale — Département de Presse Écrite (Groupe 3, Sous-groupe 1)',
    heading: 'Profonde reconnaissance envers nos six éminents professeurs (Semestre 5 — 2026/2027)',
    intro:
      'Les étudiants de 3e année Licence Médias à l’Université Constantine 3, Faculté des Sciences de l’Information, de la Communication et de l’Audiovisuel (Groupe 3, Sous-groupe 1), expriment leur vive gratitude aux six professeurs qui nous ont formés durant ce 5e semestre 2026/2027 :',
  },
  zh: {
    badge: '特别致谢 — 印刷新闻系（第三大组第一小组）',
    heading: '向2026/2027学年第五学期悉心授课的六位尊敬教授致敬',
    intro:
      '君士坦丁第三大学信息、传播与视听科学学院印刷新闻系三年级（第三大组第一小组）全体学子，谨向在2026/2027学年第五学期倾心授课的六位杰出教授致以最诚挚的谢意：',
  },
  es: {
    badge: 'Reconocimiento y Gratitud Especial — Departamento de Prensa Escrita (Grupo 3, Subgrupo 1)',
    heading: 'Profundo agradecimiento a nuestros seis distinguidos profesores (5.º Semestre 2026/2027)',
    intro:
      'Los estudiantes de 3.er año de Licenciatura en Medios de la Universidad Constantina 3 (Grupo 3, Subgrupo 1) expresamos nuestra más sincera gratitud a los seis profesores que nos formaron en este quinto semestre 2026/2027:',
  },
  tr: {
    badge: 'Özel Teşekkür ve Şükran — Yazılı Basın Bölümü (3. Grup - 1. Alt Grup)',
    heading: '2026/2027 Akademik Yılı 5. Yarıyıl Değerli Altı Hocamıza Saygı ve Teşekkür',
    intro:
      'Konstantin 3 Üniversitesi Enformasyon, İletişim ve Görsel-İşitsel Bilimler Fakültesi Yazılı Basın Bölümü 3. Sınıf öğrencileri (3. Grup - 1. Alt Grup) adına, 2026/2027 5. yarıyılında bizlere ilham veren ve derslerimize rehberlik eden altı kıymetli akademisyenimize en içten şükranlarımızı sunarız:',
  },
};

export const PROFESSORS_TRIBUTE: ProfessorTributeCard[] = [
  {
    id: 'benreguia',
    name: {
      ar: 'الدكتورة حسينة بن رقية',
      zgh_tifinagh: 'ⴷ. ⵃⴰⵙⵉⵏⴰ ⴱⵏ ⵔⵇⵢⴰ',
      zgh_latin: 'Dr. Hassina Benreguia',
      en: 'Dr. Hassina BENREGUIA',
      fr: 'Dr Hassina BENREGUIA',
      zh: '哈西娜·本雷吉亚 博士 (Dr. Hassina BENREGUIA)',
      es: 'Dra. Hassina BENREGUIA',
      tr: 'Dr. Hassina BENREGUIA',
    },
    academicTitle: {
      ar: 'أستاذة مقياس — كلية علوم الإعلام والاتصال والسمعي البصري',
      zgh_tifinagh: 'ⵜⴰⵙⵍⵎⴰⴷⵜ ⵏ ⵜⵖⴰⵎⵙⴰ ⵜⴰⵍⵉⴽⵜⵕⵓⵏⵉⵜ',
      zgh_latin: 'Taselmadt deg tesdawit n Qsenṭina 3',
      en: 'Course Professor — Faculty of Information, Communication and Audiovisual Sciences',
      fr: 'Professeure de matière — Faculté des Sciences de l’Information, de la Communication et de l’Audiovisuel',
      zh: '信息、传播与视听科学学院 课程主讲教授',
      es: 'Profesora de asignatura — Ciencias de la Información, Comunicación y Audiovisual',
      tr: 'Ders Öğretim Üyesi — Enformasyon, İletişim ve Görsel-İşitsel Bilimler Fakültesi',
    },
    courseTaught: {
      ar: 'مقياس: فنيات التحرير في الصحافة الإلكترونية',
      zgh_tifinagh: 'ⴰⵙⴰⵔⴰⴳ: ⵜⵉⵜⵉⵇⵏⵉⵢⵉⵏ ⵏ ⵜⵖⴰⵎⵙⴰ ⵜⴰⵍⵉⴽⵜⵕⵓⵏⵉⵜ',
      zgh_latin: 'Tamazirt: Titikniyin n tira deg tɣamsa taliktrunit',
      en: 'Course: Electronic Journalism Editing Techniques',
      fr: 'Matière : Techniques de rédaction dans la presse électronique',
      zh: '主讲课程：电子新闻采编技术',
      es: 'Asignatura: Técnicas de Redacción en Periodismo Electrónico',
      tr: 'Ders: Elektronik Gazetecilik Yazım Teknikleri',
    },
    gratitudeNote: {
      ar: 'شكراً لعطائكم العلمي الرصين وشرحكم الدقيق في إرساء قواعد الكتابة الرقمية والهرم المقلوب وصناعة المحتوى الإعلامي المسؤول.',
      zgh_tifinagh: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵖⴼ ⵓⵙⵍⵎⴷ ⵏ ⵜⵖⴰⵎⵙⴰ ⵜⴰⵍⵉⴽⵜⵕⵓⵏⵉⵜ ⵙ ⵜⵖⴰⵔⴰ.',
      zgh_latin: 'Tanemmirt tameqqrant ɣef uselmed-nwen yelhan deg tɣamsa tamaynut.',
      en: 'Deep gratitude for your rigorous academic teaching in digital editing structures, hypertextual journalism, and responsible online reporting.',
      fr: 'Merci pour votre enseignement rigoureux des techniques d’écriture numérique, de la pyramide inversée et du journalisme responsable.',
      zh: '衷心感谢您在数字新闻采编架构、倒金字塔写法与负责任的现代网络报道教学中的严谨讲授。',
      es: 'Sincero agradecimiento por su rigurosa enseñanza en técnicas de redacción digital, pirámide invertida y periodismo responsable.',
      tr: 'Dijital haber yazım teknikleri, ters piramit kurgusu ve sorumlu çevrimiçi habercilik ilkelerini öğretmedeki değerli katkılarınız için teşekkür ederiz.',
    },
  },
  {
    id: 'djerboua',
    name: {
      ar: 'الأستاذ الدكتور عادل جربوعة',
      zgh_tifinagh: 'ⵓ. ⴷ. ⵄⴰⴷⵍ ⵊⵔⴱⵓⵄⴰ',
      zgh_latin: 'Pr. Dr. Adel Djerboua',
      en: 'Prof. Dr. Adel DJERBOUA',
      fr: 'Pr Dr Adel DJERBOUA',
      zh: '阿德尔·杰尔布阿 教授博士 (Prof. Dr. Adel DJERBOUA)',
      es: 'Prof. Dr. Adel DJERBOUA',
      tr: 'Prof. Dr. Adel DJERBOUA',
    },
    academicTitle: {
      ar: 'أستاذ التعليم العالي — قسم الصحافة المكتوبة',
      zgh_tifinagh: 'ⴰⵙⵍⵎⴰⴷ ⴰⵎⵇⵇⵔⴰⵏ — ⴰⴳⵣⵣⵓⵎ ⵏ ⵜⵖⴰⵎⵙⴰ',
      zgh_latin: 'Aselmad ameqqran — Agezdu n Tɣamsa',
      en: 'Professor of Higher Education — Department of Print Journalism',
      fr: 'Professeur de l’Enseignement Supérieur — Presse Écrite',
      zh: '印刷新闻系 高等教育正教授',
      es: 'Catedrático de Educación Superior — Prensa Escrita',
      tr: 'Yükseköğretim Profesörü — Yazılı Basın Bölümü',
    },
    courseTaught: {
      ar: 'مقياس: تدريب على عمل فني متخصص',
      zgh_tifinagh: 'ⴰⵙⴰⵔⴰⴳ: ⴰⵙⵎⵓⵜⵜⴳ ⵖⴼ ⵜⵡⵓⵔⵉ ⵜⴰⵜⵉⵇⵏⵉⵜ ⵜⵓⵙⵍⵉⴳⵜ',
      zgh_latin: 'Tamazirt: Asileɣ ɣef uxeddim atikni uzzig',
      en: 'Course: Training on a Specialized Technical Work',
      fr: 'Matière : Formation sur un travail technique spécialisé',
      zh: '主讲课程：专业技术实训工坊',
      es: 'Asignatura: Formación en Trabajo Técnico Especializado',
      tr: 'Ders: Uzmanlaşmış Teknik Çalışma Eğitimi',
    },
    gratitudeNote: {
      ar: 'خالص العرفان على تأطيركم التطبيقي المتميز الذي صقل مهاراتنا الميدانية والتقنية في تحويل الأفكار الصحفية إلى مشاريع مهنية متكاملة.',
      zgh_tifinagh: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵖⴼ ⵓⵙⵎⵓⵜⵜⴳ ⴰⵜⵉⵇⵏⵉ ⴷ ⵓⵎⵢⴰⵡⴰⵙ.',
      zgh_latin: 'Tanemmirt ɣef usileɣ atikni i d-yefkan afud i yisenfaren-nneɣ.',
      en: 'Heartfelt thanks for your outstanding practical mentorship that sharpened our technical media production skills into a cohesive real-world newsroom.',
      fr: 'Toute notre gratitude pour votre encadrement technique d’excellence qui a transformé nos acquis en véritables réalisations médiatiques.',
      zh: '诚挚感谢您在专业技术实践中的悉心辅导，助力我们将新闻理念转化为成熟、立体的融媒体项目。',
      es: 'Profundo agradecimiento por su destacada tutoría técnica que transformó nuestras ideas en proyectos periodísticos sólidos.',
      tr: 'Gazetecilik fikirlerini bütünleşik profesyonel medya projelerine dönüştürme sürecinde teknik becerilerimizi geliştiren uygulamalı eğitimleriniz için teşekkürler.',
    },
  },
  {
    id: 'kermiche',
    name: {
      ar: 'الأستاذة الدكتورة بشرى كرميش',
      zgh_tifinagh: 'ⵜ. ⴷ. ⴱⵓⵛⵔⴰ ⴽⵔⵎⵉⵛ',
      zgh_latin: 'Pr. Dr. Bouchra Kermiche',
      en: 'Prof. Dr. Bouchra KERMICHE',
      fr: 'Pr Dr Bouchra KERMICHE',
      zh: '布什拉·凯尔米什 教授博士 (Prof. Dr. Bouchra KERMICHE)',
      es: 'Prof. Dra. Bouchra KERMICHE',
      tr: 'Prof. Dr. Bouchra KERMICHE',
    },
    academicTitle: {
      ar: 'أستاذة التعليم العالي — قسم الصحافة المكتوبة',
      zgh_tifinagh: 'ⵜⴰⵙⵍⵎⴰⴷⵜ ⵜⴰⵎⵇⵇⵔⴰⵏⵜ — ⴰⴳⵣⵣⵓⵎ ⵏ ⵜⵖⴰⵎⵙⴰ',
      zgh_latin: 'Taselmadt tameqqrant — Agezdu n Tɣamsa',
      en: 'Professor of Higher Education — Department of Print Journalism',
      fr: 'Professeure de l’Enseignement Supérieur — Presse Écrite',
      zh: '印刷新闻系 高等教育正教授',
      es: 'Catedrática de Educación Superior — Prensa Escrita',
      tr: 'Yükseköğretim Profesörü — Yazılı Basın Bölümü',
    },
    courseTaught: {
      ar: 'مقياس: إخراج صحيفة مطبوعة وإلكترونية',
      zgh_tifinagh: 'ⴰⵙⴰⵔⴰⴳ: ⴰⵙⵓⴼⵖ ⵏ ⵓⵖⵎⵉⵙ ⴰⵎⴰⴳⵏⵓ ⴷ ⵓⵍⵉⴽⵜⵕⵓⵏⵉ',
      zgh_latin: 'Tamazirt: Asufeɣ n uɣmis yettwaẓergen d waliktrun',
      en: 'Course: Newspaper Layout & Design — Print and Electronic',
      fr: 'Matière : Maquette et mise en page de journal — Imprimé et Électronique',
      zh: '主讲课程：纸质与电子报纸版面编排设计',
      es: 'Asignatura: Maquetación y Diseño de Periódico — Impreso y Electrónico',
      tr: 'Ders: Basılı ve Elektronik Gazete Tasarımı ve Mizanpaj',
    },
    gratitudeNote: {
      ar: 'كل التقدير لعطائكم المعرفي والفني في هندسة الإخراج الصحفي، والتوازن البصري، وتنسيق الخطوط والألوان لبناء واجهة رقمية مريحة للقارئ.',
      zgh_tifinagh: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵖⴼ ⵜⵓⵙⵙⵏⴰ ⵏ ⵓⵙⵓⴼⵖ ⵏ ⵓⵖⵎⵉⵙ ⴷ ⵜⵖⴰⵔⴰ.',
      zgh_latin: 'Tanemmirt ɣef tmussni n usufeɣ d tneflit n wudem n uɣmis.',
      en: 'Warmest appreciation for teaching visual editorial architecture, typographic balance, and layout harmony across print and digital publications.',
      fr: 'Notre profonde reconnaissance pour vos enseignements précieux sur l’architecture visuelle, la typographie et l’harmonie graphique numérique.',
      zh: '深深感谢您在报刊视觉架构、排版美学与字色平衡方面的宝贵教诲，使平台呈现出优雅舒适的阅读界面。',
      es: 'Sincero reconocimiento por su valiosa enseñanza en arquitectura editorial, equilibrio tipográfico y armonía visual.',
      tr: 'Görsel yayın mimarisi, tipografik denge ve okuyucu dostu dijital arayüz tasarımı konusundaki değerli katkılarınız için gönülden teşekkür ederiz.',
    },
  },
  {
    id: 'boudada',
    name: {
      ar: 'الأستاذ أحمد بودادة',
      zgh_tifinagh: 'ⵓ. ⴰⵃⵎⴷ ⴱⵓⴷⴰⴷⴰ',
      zgh_latin: 'Pr. Ahmed Boudada',
      en: 'Prof. Ahmed BOUDADA',
      fr: 'Pr Ahmed BOUDADA',
      zh: '艾哈迈德·布达达 教授 (Prof. Ahmed BOUDADA)',
      es: 'Prof. Ahmed BOUDADA',
      tr: 'Prof. Ahmed BOUDADA',
    },
    academicTitle: {
      ar: 'أستاذ مقياس — قسم الصحافة المكتوبة',
      zgh_tifinagh: 'ⴰⵙⵍⵎⴰⴷ — ⴰⴳⵣⵣⵓⵎ ⵏ ⵜⵖⴰⵎⵙⴰ',
      zgh_latin: 'Aselmad — Agezdu n Tɣamsa',
      en: 'Course Professor — Department of Print Journalism',
      fr: 'Professeur de matière — Département de Presse Écrite',
      zh: '印刷新闻系 课程主讲教授',
      es: 'Profesor de asignatura — Departamento de Prensa Escrita',
      tr: 'Ders Öğretim Üyesi — Yazılı Basın Bölümü',
    },
    courseTaught: {
      ar: 'مقياس: نظريات الإعلام والاتصال',
      zgh_tifinagh: 'ⴰⵙⴰⵔⴰⴳ: ⵜⵉⵥⵉⵕⵉⵏ ⵏ ⵉⵙⴰⵍⵏ ⴷ ⵓⵎⵢⴰⵡⴰⴹ',
      zgh_latin: 'Tamazirt: Tiẓirin n yisallen d umyawaḍ',
      en: 'Course: Media and Communication Theories',
      fr: 'Matière : Théories des Médias et de la Communication',
      zh: '主讲课程：新闻与传播理论',
      es: 'Asignatura: Teorías de los Medios y la Comunicación',
      tr: 'Ders: Medya ve İletişim Kuramları',
    },
    gratitudeNote: {
      ar: 'جزيل الشكر والامتنان على إثرائكم النظري والمنهجي في تحليل المدارس والنظريات الإعلامية والاتصالية، مما رسّخ فهمنا العميق لوظائف الإعلام الرقمي وتأثيراته المجتمعية.',
      zgh_tifinagh: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵜⴰⵎⵇⵇⵔⴰⵏⵜ ⵖⴼ ⵜⵓⵙⵙⵏⴰ ⵏ ⵜⵥⵉⵕⵉⵏ ⵏ ⵓⵎⵢⴰⵡⴰⴹ ⴷ ⵉⵙⴰⵍⵏ.',
      zgh_latin: 'Tanemmirt tameqqrant ɣef tmussni-nwen deg tiẓirin n yisallen d umyawaḍ.',
      en: 'Sincere gratitude for your rich theoretical and methodological insights into media and communication paradigms, deepening our grasp of digital journalism’s societal impact.',
      fr: 'Toute notre reconnaissance pour la richesse de votre enseignement théorique et méthodologique sur les sciences de la communication et les médias numériques.',
      zh: '衷心感谢您在传媒与传播学理论流派解析中的深厚学术引领，使我们深刻把握了数字媒体的社会功能与传播规律。',
      es: 'Sincero agradecimiento por su sólida guía teórica y metodológica en el análisis de la comunicación y el impacto social del periodismo digital.',
      tr: 'Medya ve iletişim kuramlarına yönelik zengin kuramsal ve yöntemsel katkılarınız sayesinde dijital gazeteciliğin toplumsal etkilerini derinlemesine kavramamızı sağladığınız için teşekkür ederiz.',
    },
  },
  {
    id: 'lamine',
    name: {
      ar: 'الدكتورة إيمان لمين',
      zgh_tifinagh: 'ⴷ. ⵉⵎⴰⵏ ⵍⵎⵉⵏ',
      zgh_latin: 'Dr. Imane Lamine',
      en: 'Dr. Imane Lamine',
      fr: 'Dr Imane Lamine',
      zh: '伊曼·拉明 博士 (Dr. Imane Lamine)',
      es: 'Dra. Imane Lamine',
      tr: 'Dr. Imane Lamine',
    },
    academicTitle: {
      ar: 'أستاذة مقياس — قسم الصحافة المكتوبة',
      zgh_tifinagh: 'ⵜⴰⵙⵍⵎⴰⴷⵜ — ⴰⴳⵣⵣⵓⵎ ⵏ ⵜⵖⴰⵎⵙⴰ',
      zgh_latin: 'Taselmadt — Agezdu n Tɣamsa',
      en: 'Course Professor — Department of Print Journalism',
      fr: 'Professeure de matière — Département de Presse Écrite',
      zh: '印刷新闻系 课程主讲教授',
      es: 'Profesora de asignatura — Departamento de Prensa Escrita',
      tr: 'Ders Öğretim Üyesi — Yazılı Basın Bölümü',
    },
    courseTaught: {
      ar: 'مقياس: الصحافة المتخصصة المكتوبة والإلكترونية',
      zgh_tifinagh: 'ⴰⵙⴰⵔⴰⴳ: ⵜⴰⵖⴰⵎⵙⴰ ⵜⵓⵙⵍⵉⴳⵜ ⵜⴰⵎⴰⴳⵏⵓⵜ ⴷ ⵜⴰⵍⵉⴽⵜⵕⵓⵏⵉⵜ',
      zgh_latin: 'Tamazirt: Taɣamsa tuzzigt yettwarin d taliktrunit',
      en: 'Course: Specialized Print and Electronic Journalism',
      fr: 'Matière : Presse spécialisée écrite et électronique',
      zh: '主讲课程：专业纸质与电子新闻',
      es: 'Asignatura: Periodismo Especializado Impreso y Electrónico',
      tr: 'Ders: Uzmanlık Alanına Dayalı Basılı ve Elektronik Gazetecilik',
    },
    gratitudeNote: {
      ar: 'وافر الشكر والتقدير لإسهامكم العلمي المتميز في ترسيخ أسس الصحافة المتخصصة بشقّيها المطبوع والإلكتروني، وتنمية مهارتنا في المعالجة الدقيقة للملفات القطاعية والموضوعية.',
      zgh_tifinagh: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵖⴼ ⵓⵙⵍⵎⴷ ⵏ ⵜⵖⴰⵎⵙⴰ ⵜⵓⵙⵍⵉⴳⵜ ⵜⴰⵎⴰⴳⵏⵓⵜ ⴷ ⵜⴰⵍⵉⴽⵜⵕⵓⵏⵉⵜ.',
      zgh_latin: 'Tanemmirt ɣef uselmed-nwen deg tɣamsa tuzzigt yettwarin d taliktrunit.',
      en: 'Warm gratitude for your dedicated guidance in specialized print and electronic journalism, strengthening our analytical rigor across thematic beats and in-depth reporting.',
      fr: 'Toute notre gratitude pour votre enseignement éclairé en presse spécialisée écrite et électronique, qui a renforcé notre rigueur dans le traitement des dossiers thématiques.',
      zh: '衷心感谢您在专业纸质与电子新闻教学中的悉心指导，提升了我们在专题领域深度采编与精准报道方面的专业素养。',
      es: 'Sincero agradecimiento por su valiosa enseñanza en periodismo especializado impreso y electrónico, fortaleciendo nuestro rigor en la cobertura temática.',
      tr: 'Uzmanlık alanına dayalı basılı ve elektronik gazetecilikteki değerli rehberliğinizle tematik dosya ve derinlemesine habercilik becerilerimizi geliştirdiğiniz için teşekkür ederiz.',
    },
  },
  {
    id: 'mesili',
    name: {
      ar: 'الأستاذة لامية مسيلي',
      zgh_tifinagh: 'ⵜ. ⵍⴰⵎⵢⴰ ⵎⵙⵉⵍⵉ',
      zgh_latin: 'Prof. Lamia Mesili',
      en: 'Prof. Lamia Mesili',
      fr: 'Pr Lamia Mesili',
      zh: '拉米娅·梅西利 教授 (Prof. Lamia Mesili)',
      es: 'Prof. Lamia Mesili',
      tr: 'Prof. Lamia Mesili',
    },
    academicTitle: {
      ar: 'أستاذة مقياس — كلية علوم الإعلام والاتصال والسمعي البصري',
      zgh_tifinagh: 'ⵜⴰⵙⵍⵎⴰⴷⵜ — ⵜⴰⵖⵉⵡⴰⵏⵜ ⵏ ⵜⵓⵙⵙⵏⵉⵡⵉⵏ ⵏ ⵉⵙⴰⵍⵏ',
      zgh_latin: 'Taselmadt — Taɣiwant n Tussniwin n Yisallen',
      en: 'Course Professor — Faculty of Information, Communication and Audiovisual Sciences',
      fr: 'Professeure de matière — Faculté des Sciences de l’Information, de la Communication et de l’Audiovisuel',
      zh: '信息、传播与视听科学学院 课程主讲教授',
      es: 'Profesora de asignatura — Ciencias de la Información, Comunicación y Audiovisual',
      tr: 'Ders Öğretim Üyesi — Enformasyon, İletişim ve Görsel-İşitsel Bilimler Fakültesi',
    },
    courseTaught: {
      ar: 'مقياس: اللغة الإنجليزية',
      zgh_tifinagh: 'ⴰⵙⴰⵔⴰⴳ: ⵜⵓⵜⵍⴰⵢⵜ ⵜⴰⵏⴳⵍⵉⵣⵉⵜ',
      zgh_latin: 'Tamazirt: Tutlayt tanglizit',
      en: 'Course: English Language',
      fr: 'Matière : Langue anglaise',
      zh: '主讲课程：英语',
      es: 'Asignatura: Lengua Inglesa',
      tr: 'Ders: İngilizce',
    },
    gratitudeNote: {
      ar: 'أسمى عبارات الشكر والامتنان لجهودكم القيّمة في تعزيز قدراتنا اللغوية والتواصلية باللغة الإنجليزية، وفتح آفاقنا على المصادر والممارسات الإعلامية الدولية.',
      zgh_tifinagh: 'ⵜⴰⵏⵎⵎⵉⵔⵜ ⵖⴼ ⵓⵙⵍⵎⴷ ⵏ ⵜⵓⵜⵍⴰⵢⵜ ⵜⴰⵏⴳⵍⵉⵣⵉⵜ ⴷ ⵓⵎⵢⴰⵡⴰⴹ ⴰⴳⵔⴰⵖⵍⴰⵏ.',
      zgh_latin: 'Tanemmirt ɣef uselmed n tutlayt tanglizit d usnerni n tzemmar-nneɣ deg umyawaḍ.',
      en: 'Heartfelt thanks for your inspiring teaching in English language skills, empowering us to engage confidently with global media sources and international journalism.',
      fr: 'Profonde reconnaissance pour votre enseignement de la langue anglaise, qui nous a permis d’enrichir nos compétences communicationnelles et de nous ouvrir aux médias internationaux.',
      zh: '诚挚感谢您在英语教学中的倾心付出，帮助我们提升了跨文化沟通能力，并自信地对接国际新闻信源与媒体实践。',
      es: 'Profundo agradecimiento por su inspiradora enseñanza del idioma inglés, permitiéndonos interactuar con seguridad con fuentes y medios internacionales.',
      tr: 'İngilizce dil becerilerimizi geliştirerek uluslararası medya kaynakları ve küresel habercilikle güvenle buluşmamızı sağlayan değerli katkılarınız için teşekkür ederiz.',
    },
  },
];
