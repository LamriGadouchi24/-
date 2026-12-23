import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  Compass,
  FileCheck2,
  FolderTree,
  Globe2,
  GraduationCap,
  HeartHandshake,
  Layers,
  ShieldCheck,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { UI_TRANSLATIONS } from '../config/i18n';
import {
  ABOUT_PROFILE_DATA,
  METHODOLOGY_PILLARS,
  METHODOLOGY_SECTION_META,
  MethodologyPillar,
} from '../data/aboutMethodologyData';
import { PROFESSORS_TRIBUTE, TRIBUTE_SECTION_META } from '../data/professorsTribute';
import { LanguageCode } from '../types/news';
import { EmblemsBar } from './EmblemsBar';
import { LogoMark } from './LogoMark';

interface AboutPageProps {
  language: LanguageCode;
  onBackHome: () => void;
}

const METHODOLOGY_ICONS: Record<MethodologyPillar['key'], typeof Compass> = {
  scope: Compass,
  verification: ShieldCheck,
  taxonomy: FolderTree,
  comparative: Globe2,
  transparency: FileCheck2,
};

/**
 * Dedicated Standalone About Us Page ordered as:
 * 1) Madar Press 2027 Academic-Editorial Profile, Identity & Dec 17, 2026 Constantine 3 Origin
 * 2) Academic Research Methodology Projected onto «Madar Press» (Methodology Seminar)
 * 3) Special Tribute & Gratitude (7 harmonious recognition cards in 8 languages, incl. Dr. Fatima Zahra Teniou)
 * 4) Updated Gratitude & 5-Line Semester Skills Reflection (all 7 courses & professors)
 * 5) Platform Creator & Supervisor Lamri Gadouchi (العمري قدوشي) with official formal portrait
 */
const ACADEMIC_REFLECTION_HEADING: Record<LanguageCode, string> = {
  ar: 'كلمة عرفان وحصيلة المهارات المكتسبة خلال السداسي (5 أسطر)',
  zgh_tifinagh: 'ⴰⵡⴰⵍ ⵏ ⵓⵙⵏⵎⵎⵔ ⴷ ⵜⵙⵓⴳⴰⵔ ⵏ ⵓⵙⴷⵓⵙ',
  zgh_latin: 'Awal n usnemmer d tsugar n uḥric',
  en: 'Academic Gratitude & Semester Skills Reflection (5 Lines)',
  fr: 'Gratitude académique et bilan des compétences du semestre (5 lignes)',
  zh: '致谢与本学期专业技能总结（五行）',
  es: 'Gratitud académica y balance de competencias del semestre (5 líneas)',
  tr: 'Akademik Teşekkür ve Dönem Kazanımları Değerlendirmesi (5 Satır)',
};

const ACADEMIC_REFLECTION_FIVE_LINES: Record<LanguageCode, string[]> = {
  ar: [
    'يتقدّم الطالب العمري قدوشي بخالص الشكر والامتنان للأساتذة السبعة المكرّمين، وفي مقدّمتهم الدكتورة فاطمة الزهراء تنيو في مقياس ملتقى المنهجية، على توجيهاتهم العلمية ومرافقتهم المنهجية خلال السداسي الخامس بجامعة قسنطينة 3.',
    'ففي ملتقى المنهجية، ترسّخت أدوات صياغة الإشكالية، وتوثيق المصادر، والتصنيف العلمي، وفصل الوقائع عن الفرضيات؛ وهي المرجعية التي وجّهت مباشرةً معمارية «مدار برس» وأرشيفها (270 مادة) وشفافية وسم Beta.',
    'وفي مقاييس فنيات التحرير في الصحافة الإلكترونية والصحافة المتخصصة، تعمّقت مهارات الكتابة الرقمية الدقيقة، وبناء العناوين المهنية، والتحقق متعدد الزوايا من المعطيات الرسمية والميدانية.',
    'كما أتاح مقياسا التدريب على العمل الفني المتخصص وإخراج الصحف إتقان سير العمل الرقمي والتوازن البصري، بينما أسّست نظريات الإعلام والاتصال للفهم النقدي وصقلت اللغة الإنجليزية صياغة المصطلح الدولي.',
    'وبفضل تكامل هذه المقاييس السبعة والجهد التطبيقي داخل الورشات، تحوّلت المعرفة النظرية والمنهجية إلى منصة إخبارية رقمية متكاملة بثماني لغات تجمع بين الصرامة الأكاديمية، والأمانة العلمية، والابتكار التحريري.',
  ],
  en: [
    'Student Lamri Gadouchi expresses sincere gratitude to all seven honored professors—and specially to Dr. Fatima Zahra Teniou for the Methodology Seminar—for their rigorous guidance during the 5th Semester at the University of Constantine 3.',
    'The Methodology Seminar anchored problem formulation, source triangulation, scientific categorization, and transparent documentation, directly shaping Madar Press’s editorial charter, 270-article archive taxonomy, and explicit Beta labeling.',
    'Electronic Journalism Editing Techniques and Specialized Print and Electronic Journalism reinforced concise digital writing, disciplined headline craft, and multi-source factual verification.',
    'Training on Specialized Technical Work and Newspaper Layout & Design built mastery of modern newsroom workflows and visual hierarchy, while Media Theories deepened critical analysis and English strengthened international terminology.',
    'Together, these seven complementary courses turned classroom theory and research methodology into a cohesive, 8-language digital newsroom grounded in academic integrity and editorial innovation.',
  ],
  fr: [
    'L’étudiant Lamri Gadouchi exprime sa sincère gratitude aux sept professeurs honorés, et tout particulièrement au Dr Fatima Zahra Teniou pour le Séminaire de Méthodologie, durant ce 5e semestre à l’Université de Constantine 3.',
    'Le Séminaire de Méthodologie a consolidé la formulation des problématiques, la triangulation des sources et la traçabilité scientifique, structurant directement la charte éditoriale, l’archive de 270 articles et la signalisation Beta de Madar Press.',
    'Les modules de techniques de rédaction en ligne et de journalisme spécialisé ont renforcé l’écriture numérique concise, le titrage rigoureux et la vérification méthodique des données officielles.',
    'La formation technique spécialisée et la mise en page ont assuré la maîtrise des flux éditoriaux et de la hiérarchie visuelle, tandis que les théories des médias et l’anglais ont enrichi l’analyse critique et le lexique international.',
    'La convergence de ces sept enseignements a permis de convertir la théorie et la méthodologie en une salle de rédaction numérique multilingue exigeante, transparente et innovante.',
  ],
  zgh_tifinagh: [
    'ⴰⵏⵍⵎⴰⴷ ⵍⵄⵎⵔⵉ ⵇⴷⵓⵛⵉ ⵉⵙⵏⵎⵎⵉⵔ ⵙⴰ ⵉⵙⵍⵎⴰⴷⵏ ⵉⵜⵜⵓⵙⵔⴰⵎⵏ, ⵙ ⵜⵓⵙⵍⵉⴳⵜ ⴷ. ⴼⴰⵟⵉⵎⴰ ⵣⵀⵔⴰ ⵜⵏⵢⵓ ⴳ ⵓⵏⵎⵓⴳⴳⴰⵔ ⵏ ⵜⵎⴰⴳⵔⴰⵡⵜ.',
    'ⵜⴰⵎⴰⴳⵔⴰⵡⵜ ⵜⵓⵙⵙⵏⴰⵏⵜ ⵜⵙⵙⴱⴷⴷ ⴰⵙⵏⴼⴰⵍ ⵏ ⵜⵎⵓⴽⵔⵉⵙⵜ, ⴰⵙⴼⵇⴷ ⵏ ⵉⵙⴰⴳⵎⵏ ⴷ ⵓⵙⵏⵎⴰⵍⴰ ⵏ 270 ⵏ ⵉⵎⴰⴳⵔⴰⴷⵏ.',
    'ⵜⵉⵔⵔⴰ ⵜⵓⵎⴹⵉⵏⵜ ⴷ ⵜⵖⴰⵎⵙⴰ ⵜⴰⵎⵥⵍⵉⵜ ⵙⵙⵃⵎⴰⵏ ⵜⵉⵣⵎⵎⴰⵔ ⵏ ⵓⵙⴼⵇⴷ ⴷ ⵓⵙⵏⵓⴱⴳ ⴰⵏⵖⵎⴰⵙ.',
    'ⴰⵙⵎⵓⵜⵜⴳ ⴰⵜⵉⵇⵏⵉ, ⴰⵙⵓⴼⵖ ⵏ ⵉⵖⵎⵉⵙⵏ, ⵜⵉⵥⵔⵉⵡⵉⵏ ⵏ ⵜⵖⴰⵎⵙⴰ ⴷ ⵜⵏⴳⵍⵉⵣⵉⵜ ⵙⵙⵉⵎⵖⵓⵔⵏ ⴰⵙⵏⴼⴰⵔ.',
    'ⵙ ⵜⵡⵉⵙⵉ ⵏ 7 ⵉⵙⵍⵎⴰⴷⵏ-ⴰ, ⵢⵓⵖⴰⵍ «ⵎⴰⴷⴰⵔ ⴱⵔⵙ» ⴷ ⵜⴰⵍⵍⵓⵏⵜ ⵜⵓⵎⴹⵉⵏⵜ ⵜⴰⵎⴰⴹⵍⴰⵏⵜ ⵙ 8 ⵜⵓⵜⵍⴰⵢⵉⵏ.',
  ],
  zgh_latin: [
    'Anelmad Lamri Gadouchi yesnemmir sa n yiselmaden yettwakermen, ladɣa Dr. Fatima Zahra Teniou deg unmugar n tarrayt di tesdawit n Qsenṭina 3.',
    'Anmugar n tarrayt yessers ilugan n usbadu n ugur, asqed n yiɣbula d usuddes n 270 n yimagraden s tezdeg.',
    'Tira tumḍint d tɣamsa tamuzzigt snernant tazmert n usqed d tezdeg n yizwilen.',
    'Asileɣ atikni, asufeɣ n yiɣmisen, tiẓriwin n yimidyaten d tutlayt taglizit snernan asleḍ d umawal agraɣlan.',
    'S lmendad n 7 n temsirin-agi, yuɣal Madar Press d taɣerɣart tumḍint yettwabnan s tarrayt d usnulfu.',
  ],
  zh: [
    '学生拉姆里·加杜希诚挚感谢君士坦丁第三大学七位受敬重的教授，特别感谢法蒂玛·扎赫拉·特尼乌博士在研究方法论研讨课上的悉心指导。',
    '方法论研讨课夯实了问题界定、信源交叉验证、学术分类与规范记录，直接塑造了“马达尔新闻”的编辑宪章、270篇档案架构与 Beta 透明标注。',
    '电子新闻编辑技术与专业新闻课程进一步巩固了数字写作、精准标题拟定与多源核查能力。',
    '专业技术实训与报刊版面设计掌握了现代编辑部流程与视觉层级，传播学理论与英语课程拓展了批判视角与国际术语表达。',
    '在七门课程的协同训练下，理论与研究方法成功转化为兼顾学术严谨、科学诚信与数字创新的八语种新闻平台。',
  ],
  es: [
    'El estudiante Lamri Gadouchi agradece sinceramente a los siete profesores homenajeados —y especialmente a la Dra. Fatima Zahra Teniou por el Seminario de Metodología— en la Universidad de Constantina 3.',
    'El Seminario de Metodología consolidó la formulación de problemas, la triangulación de fuentes y la trazabilidad científica que sustentan la carta editorial, el archivo de 270 artículos y el etiquetado Beta de Madar Press.',
    'Edición Digital y Periodismo Especializado fortalecieron la redacción web ágil, la titulación precisa y la verificación rigurosa de fuentes oficiales.',
    'La formación técnica y el diseño editorial aportaron dominio visual y flujo de redacción, mientras que Teorías de la Comunicación e Inglés reforzaron el análisis crítico y el léxico internacional.',
    'La convergencia de estas siete asignaturas transformó la teoría y la metodología en una plataforma informativa multilingüe rigurosa y transparente.',
  ],
  tr: [
    'Öğrenci Lamri Gadouchi, Konstantin 3 Üniversitesi’nde 5. yarıyıl boyunca rehberlik eden yedi değerli hocaya ve özellikle Metodoloji Semineri için Dr. Fatima Zahra Teniou’ya içtenlikle teşekkür eder.',
    'Metodoloji Semineri; problem kurgulama, kaynak üçgenleme ve bilimsel belgelendirme ilkeleriyle Madar Press’in yayın çizgisini, 270 içeriklik arşiv yapısını ve açık Beta etiketlemesini doğrudan şekillendirdi.',
    'Elektronik Gazetecilik ve Uzmanlaşmış Basın dersleri, hızlı dijital yazım, doğru başlık ve çoklu kaynak doğrulama becerilerini güçlendirdi.',
    'Teknik uygulama ve gazete mizanpaj dersleri haber odası iş akışı ve görsel hiyerarşi yetkinliği kazandırırken, İletişim Kuramları ve İngilizce eleştirel çerçeve ve uluslararası terminolojiyi pekiştirdi.',
    'Bu yedi dersin bütüncül katkısı, kuramsal ve yöntemsel bilgiyi sekiz dilli, şeffaf ve çağdaş bir dijital haber platformuna dönüştürdü.',
  ],
};

export function AboutPage({ language, onBackHome }: AboutPageProps) {
  const t = UI_TRANSLATIONS[language];
  const profile = ABOUT_PROFILE_DATA[language];
  const methodologyMeta = METHODOLOGY_SECTION_META[language];
  const methodologyPillars = METHODOLOGY_PILLARS[language];
  const tributeMeta = TRIBUTE_SECTION_META[language];

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 space-y-8">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>{t.backHome}</span>
      </button>

      {/* 1. Authoritative 2027 Academic-Editorial Profile */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <LogoMark variant="header" language={language} />
          <EmblemsBar variant="surface" />
        </div>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs font-bold">
            <span className="inline-flex items-center gap-1.5 text-blue-700 dark:text-sky-400">
              <Building2 className="w-4 h-4 shrink-0" />
              <span>{t.foundedDate}</span>
            </span>
            <span className="text-slate-300 dark:text-slate-700 hidden sm:inline">|</span>
            <span className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-400">
              <Layers className="w-3.5 h-3.5 shrink-0" />
              <span>{profile.eyebrow}</span>
            </span>
          </div>

          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
            {profile.headline}
          </h1>

          <div className="space-y-3 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed max-w-5xl">
            <p>{profile.lead}</p>
            <p className="text-slate-600 dark:text-slate-400">{profile.secondaryLead}</p>
          </div>
        </div>

        {/* Key Institutional Metrics Strip */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 pt-2">
          {profile.metrics.map((metric) => (
            <div
              key={metric.label}
              className="bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 p-4 text-center space-y-1"
            >
              <div className="text-xl sm:text-2xl font-extrabold text-blue-800 dark:text-sky-400 tracking-tight">
                {metric.value}
              </div>
              <div className="text-xs font-semibold text-slate-600 dark:text-slate-400">
                {metric.label}
              </div>
            </div>
          ))}
        </div>

        {/* 3 Scannable Core Pillars */}
        <div className="pt-2 space-y-3">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
            {profile.pillarsTitle}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {profile.pillars.map((pillar) => (
              <div
                key={pillar.title}
                className="bg-slate-50/70 dark:bg-slate-950/60 border border-slate-200 dark:border-slate-800 border-s-4 border-s-blue-800 dark:border-s-sky-500 p-4 space-y-1.5"
              >
                <h3 className="text-sm font-bold text-slate-900 dark:text-white leading-snug">
                  {pillar.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>

        <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 pt-2 border-t border-slate-100 dark:border-slate-800">
          {t.footerHeadquarters}
        </p>
      </section>

      {/* 2. Methodological Projection on «Madar Press» (Methodology Seminar) */}
      <section
        id="methodology-projection"
        className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6"
      >
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="space-y-2.5 max-w-3xl">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-emerald-700 dark:text-emerald-400">
              <Compass className="w-4 h-4 shrink-0" />
              <span>{methodologyMeta.eyebrow}</span>
            </div>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug">
              {methodologyMeta.heading}
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {methodologyMeta.intro}
            </p>
          </div>

          <div className="shrink-0 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 px-4 py-3 space-y-0.5">
            <div className="text-[11px] font-semibold text-emerald-800 dark:text-emerald-300">
              {methodologyMeta.professorLabel}
            </div>
            <div className="text-sm font-bold text-slate-900 dark:text-white">
              {methodologyMeta.professorName}
            </div>
            <div className="text-xs font-medium text-emerald-700 dark:text-emerald-400">
              {methodologyMeta.moduleName}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {methodologyPillars.map((item, idx) => {
            const Icon = METHODOLOGY_ICONS[item.key];
            const isLastOdd =
              idx === methodologyPillars.length - 1 && methodologyPillars.length % 2 === 1;

            return (
              <article
                key={item.key}
                className={`bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 border-t-4 border-t-emerald-700 dark:border-t-emerald-500 p-5 flex flex-col justify-between space-y-3 ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-2">
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800 dark:text-emerald-400">
                      <Icon className="w-4 h-4 shrink-0" />
                      <span>{item.academicConcept}</span>
                    </span>
                    <span className="text-xs font-extrabold text-slate-400 dark:text-slate-600 tabular-nums">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed">
                    {item.projection}
                  </p>
                </div>

                <div className="pt-2.5 border-t border-slate-200/70 dark:border-slate-800 text-[11px] font-bold text-slate-600 dark:text-slate-400">
                  {item.evidenceTag}
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* 3. Special Tribute & Gratitude Section — Seven Dignified Professor Recognition Cards */}
      <section className="bg-slate-50 dark:bg-slate-900/80 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="space-y-2.5 border-b border-slate-200 dark:border-slate-800 pb-5">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-amber-700 dark:text-amber-400">
            <HeartHandshake className="w-4 h-4" />
            <span>{tributeMeta.badge}</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white leading-snug flex items-center gap-2.5">
            <Award className="w-6 h-6 text-amber-600 dark:text-amber-400 shrink-0" />
            <span>{tributeMeta.heading}</span>
          </h2>
          <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed max-w-4xl">
            {tributeMeta.intro}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {PROFESSORS_TRIBUTE.map((prof, idx) => {
            const isLastOdd =
              idx === PROFESSORS_TRIBUTE.length - 1 && PROFESSORS_TRIBUTE.length % 2 === 1;

            return (
              <article
                key={prof.id}
                className={`bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-800 dark:border-t-sky-500 p-5 flex flex-col justify-between space-y-4 transition-colors hover:border-blue-700/60 dark:hover:border-sky-400/60 ${
                  isLastOdd ? 'md:col-span-2' : ''
                }`}
              >
                <div className="space-y-2">
                  <span className="text-[11px] font-bold text-blue-800 dark:text-sky-400 block">
                    {prof.academicTitle[language]}
                  </span>
                  <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white leading-snug">
                    {prof.name[language]}
                  </h3>
                  <div className="p-2.5 bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-800 dark:text-slate-200 flex items-start gap-2">
                    <BookOpen className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400 shrink-0 mt-0.5" />
                    <span>{prof.courseTaught[language]}</span>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800 pt-3">
                  {prof.gratitudeNote[language]}
                </p>
              </article>
            );
          })}
        </div>

        {/* 5-Line Academic Reflection & Skills Acquired Paragraph (Includes Methodology Seminar & Dr. Teniou) */}
        <div className="bg-white dark:bg-slate-950 border border-amber-200/80 dark:border-amber-800/60 border-s-4 border-s-amber-600 dark:border-s-amber-400 p-5 sm:p-6 space-y-2.5">
          <h3 className="text-xs sm:text-sm font-bold text-amber-800 dark:text-amber-300 flex items-center gap-2">
            <GraduationCap className="w-4 h-4 shrink-0" />
            <span>{ACADEMIC_REFLECTION_HEADING[language]}</span>
          </h3>
          <div className="space-y-1.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {ACADEMIC_REFLECTION_FIVE_LINES[language].map((line, idx) => (
              <p key={idx}>{line}</p>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Creator Profile: Lamri Gadouchi (العمري قدوشي) with Official Formal Portrait */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex justify-center">
            <div className="w-44 sm:w-52 aspect-[4/5] rounded-2xl overflow-hidden border-2 border-slate-200 dark:border-slate-700 bg-white shadow-lg ring-1 ring-black/5 dark:ring-white/10">
              <img
                src={SITE_CONFIG.creatorPortraitPath}
                alt={t.aboutCreatorTitle}
                referrerPolicy="no-referrer"
                onError={(e) => {
                  e.currentTarget.style.display = 'none';
                }}
                className="w-full h-full object-cover object-top"
              />
            </div>
          </div>

          <div className="md:col-span-8 space-y-3">
            <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-sky-400">
              <GraduationCap className="w-4 h-4" />
              <span>{t.aboutCreatorRole}</span>
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
              {t.aboutCreatorTitle}
            </h2>

            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
              {t.aboutCreatorBio}
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
