import {
  ArrowRight,
  Award,
  BookOpen,
  Building2,
  GraduationCap,
  HeartHandshake,
} from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { UI_TRANSLATIONS } from '../config/i18n';
import { PROFESSORS_TRIBUTE, TRIBUTE_SECTION_META } from '../data/professorsTribute';
import { LanguageCode } from '../types/news';
import { EmblemsBar } from './EmblemsBar';
import { LogoMark } from './LogoMark';

interface AboutPageProps {
  language: LanguageCode;
  onBackHome: () => void;
}

/**
 * Dedicated Standalone About Us Page strictly ordered as:
 * 1) Madar Press Identity, Vision & Dec 17, 2026 Constantine 3 Origin
 * 2) Special Tribute & Gratitude (4 harmonious academic recognition cards for all 4 professors in 8 languages)
 * 3) Platform Creator & Supervisor Lamri Gadouchi (العمري قدوشي) with background-blended vignette portrait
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
    'يتقدّم الطالب العمري قدوشي بخالص الشكر والامتنان للأساتذة الستة المكرّمين على توجيهاتهم العلمية ومرافقتهم المنهجية خلال حصص الأعمال الموجّهة لهذا السداسي بجامعة قسنطينة 3.',
    'ففي مقياس فنيات التحرير في الصحافة الإلكترونية ومقياس الصحافة المتخصصة، ترسّخت مهارات الكتابة الرقمية السريعة، وبناء العناوين الدقيقة، والتحقق الصارم من المصادر وتفكيك المعطيات الميدانية.',
    'كما أتاح مقياس التدريب على الأعمال التقنية المتخصصة ومقياس إخراج وتصميم الصحف الورقية والإلكترونية إتقان سير العمل الرقمي، وتنظيم الشبكات التحريرية، وضبط التسلسل البصري وتجربة القارئ.',
    'وأسهم مقياس نظريات الإعلام والاتصال في تأصيل الفهم النقدي لصناعة الرأي العام والمنصات المعاصرة، بينما صقل مقياس اللغة الإنجليزية القدرة على صياغة المصطلح الصحفي الدولي والتغطية متعددة اللغات.',
    'وبفضل هذا التكامل البيداغوجي والجهد التطبيقي داخل الورشات، تمكّن الطالب من تحويل المعرفة النظرية إلى مشروع إخباري تفاعلي متكامل يجمع بين الدقة التحريرية، والتصميم المعاصر، والابتكار الرقمي.',
  ],
  en: [
    'Student Lamri Gadouchi expresses sincere gratitude to the six honored professors for their rigorous guidance and mentorship throughout the semester’s tutorials (TDs) at the University of Constantine 3.',
    'Through Electronic Journalism Editing Techniques and Specialized Print and Electronic Journalism, concrete skills in rapid digital writing, accurate headlines, and disciplined source verification were firmly built.',
    'Training on Specialized Technical Work and Newspaper Layout & Design instilled hands-on mastery of modern newsroom workflows, visual hierarchy, responsive editorial grids, and reader-first presentation.',
    'Media and Communication Theories anchored critical framing of public discourse and digital platforms, while the English Language module strengthened international press terminology and bilingual reporting fluency.',
    'Together, these six courses enabled Lamri Gadouchi to translate classroom theory and TD practice directly into Madar Press, a cohesive multilingual news platform uniting editorial rigor with modern design.',
  ],
  fr: [
    'L’étudiant Lamri Gadouchi exprime sa sincère gratitude aux six professeurs honorés pour leur accompagnement méthodique durant les travaux dirigés (TD) du semestre à l’Université de Constantine 3.',
    'Les modules de techniques de rédaction en ligne et de journalisme spécialisé ont consolidé l’écriture numérique concise, le titrage rigoureux et la vérification méthodique des sources.',
    'La formation aux travaux techniques spécialisés et la mise en page de presse ont permis de maîtriser les flux éditoriaux modernes, la hiérarchie visuelle et le confort de lecture multi-écrans.',
    'Les théories des médias et de la communication ont approfondi l’analyse critique des plateformes, tandis que l’anglais a enrichi le lexique journalistique international et la rédaction bilingue.',
    'Grâce à cette synergie pédagogique, la théorie s’est transformée concrètement en une salle de rédaction numérique multilingue alliant exigence académique, éthique et innovation éditoriale.',
  ],
  zgh_tifinagh: [
    'ⴰⵏⵍⵎⴰⴷ ⵍⵄⵎⵔⵉ ⵇⴷⵓⵛⵉ ⵉⵙⵏⵎⵎⵉⵔ ⵙⴹⵉⵚ ⵉⵙⵍⵎⴰⴷⵏ ⵉⵜⵜⵓⵙⵔⴰⵎⵏ ⵖⴼ ⵜⵏⵙⵎⵎⴰⵔⵜ ⵏⵏⵙⵏ ⴳ ⵜⵙⴷⴰⵡⵉⵜ ⵏ ⵇⵙⵏⵟⵉⵏⴰ 3.',
    'ⵜⴰⵖⵔⵎⴰ ⵏ ⵜⵉⵔⵔⴰ ⵜⵓⵎⴹⵉⵏⵜ ⴷ ⵜⵖⴰⵎⵙⴰ ⵜⴰⵎⵥⵍⵉⵜ ⵜⵙⵙⵃⵎⴰ ⵜⵉⵣⵎⵎⴰⵔ ⵏ ⵓⵙⴼⵇⴷ ⵏ ⵉⵙⴰⴳⵎⵏ ⴷ ⵓⵙⵏⵓⴱⴳ ⴰⵏⵖⵎⴰⵙ.',
    'ⴰⵙⵎⵓⵜⵜⴳ ⴰⵜⵉⵇⵏⵉ ⴷ ⵓⵙⵏⵓⵍⴼⵓ ⵏ ⵜⵙⵏⵉⵡⵉⵏ ⵏ ⵉⵖⵎⵉⵙⵏ ⵙⵙⵍⵎⴷⵏ ⴰⵙⵏⵎⴰⵍⴰ ⵏ ⵜⵖⵓⵔⵉ ⴷ ⵓⵙⴼⵍⴷ.',
    'ⵜⵉⵥⵔⵉⵡⵉⵏ ⵏ ⵜⵖⴰⵎⵙⴰ ⵙⵙⵔⵙⵏⵜ ⴰⵙⵖⴷ ⴰⵏⴰⵎⵓⵏ, ⵎⴰ ⵜⵓⵜⵍⴰⵢⵜ ⵜⴰⵏⴳⵍⵉⵣⵉⵜ ⵜⵙⵙⵉⵎⵖⵓⵔ ⴰⵎⴰⵡⴰⵍ ⴰⵎⴰⴹⵍⴰⵏ.',
    'ⵙ ⵜⵡⵉⵙⵉ ⵏ ⵉⵙⵍⵎⴰⴷⵏ-ⴰ, ⵢⵓⵖⴰⵍ ⵓⵙⵏⴼⴰⵔ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ ⴷ ⵜⴰⵍⵍⵓⵏⵜ ⵜⵓⵎⴹⵉⵏⵜ ⵜⴰⵎⴰⴹⵍⴰⵏⵜ ⵙ 8 ⵜⵓⵜⵍⴰⵢⵉⵏ.',
  ],
  zgh_latin: [
    'Anelmad Lamri Gadouchi yesnemmir sḍis n yiselmaden yettwakermen ɣef lmendad-nsen deg yimuhal (TD) di tesdawit n Qsenṭina 3.',
    'Tizrawin n tira tumḍint d tɣamsa tamuzzigt snernant tazmert n usqed n yiɣbula d tezdeg n yizwilen.',
    'Asileɣ atiqni d usbeddi n yisebtaren n yiɣmisen sselmden asuddes n tɣuri d uxeddim deg tzeqqa n yisallen.',
    'Tiẓriwin n yimidyaten snernant asleḍ aɣamsan, ma d tutlayt taglizit tesnerna amawal agraɣlan.',
    'S lmendad-agi, yuɣal usenfar n Madar Press d tɣamsa tumḍint yettwabnan s tmusni d usnulfu.',
  ],
  zh: [
    '学生拉姆里·加杜希诚挚感谢君士坦丁第三大学六位受敬重的教授在本学期指导课（TD）中的悉心培养。',
    '电子新闻编辑技术与专业新闻课程夯实了数字写作、精准标题拟定与严格信源核查的核心能力。',
    '专业技术实训与报刊电子版面设计课程使学生掌握了现代编辑部流程、视觉层级及多端阅读体验规范。',
    '传播学理论课程深化了对当代舆论与平台机制的批判理解，英语课程强化了国际新闻术语表达能力。',
    '在六门课程的协同训练下，课堂理论转化为多语种数字新闻平台“马达尔新闻”的完整实践成果。',
  ],
  es: [
    'El estudiante Lamri Gadouchi agradece sinceramente a los seis profesores homenajeados por su orientación durante las tutorías (TD) en la Universidad de Constantina 3.',
    'Las asignaturas de edición digital y periodismo especializado fortalecieron la redacción web ágil, la titulación precisa y la verificación rigurosa de fuentes.',
    'La formación técnica especializada y el diseño editorial consolidaron el dominio de flujos modernos de redacción y jerarquía visual orientada al lector.',
    'Las teorías de la comunicación aportaron marco crítico sobre plataformas digitales, mientras que el inglés reforzó la terminología periodística internacional.',
    'Gracias a esta integración académica, la teoría se transformó en una plataforma informativa multilingüe real y rigurosa.',
  ],
  tr: [
    'Öğrenci Lamri Gadouchi, Konstantin 3 Üniversitesi’ndeki dönem içi uygulama derslerinde (TD) rehberlik eden altı değerli hocaya içtenlikle teşekkür eder.',
    'Elektronik gazetecilik ve uzmanlaşmış basın dersleri, hızlı dijital yazım, doğru başlık ve titiz kaynak doğrulama becerilerini pekiştirdi.',
    'Teknik uygulama ve gazete mizanpaj/tasarım dersleri, modern haber odası iş akışları ve görsel hiyerarşi yetkinliği kazandırdı.',
    'Medya ve iletişim kuramları eleştirel çerçeveyi derinleştirirken, İngilizce dersi uluslararası basın terminolojisini güçlendirdi.',
    'Bu altı dersin bütüncül katkısıyla sınıf içi kuram, çok dilli ve çağdaş Madar Press haber platformuna dönüştürüldü.',
  ],
};

export function AboutPage({ language, onBackHome }: AboutPageProps) {
  const t = UI_TRANSLATIONS[language];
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

      {/* 1. Madar Press Platform Overview & Dec 17 2026 Origin */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-200 dark:border-slate-800">
          <LogoMark variant="header" language={language} />
          <EmblemsBar variant="surface" />
        </div>

        <div className="space-y-3">
          <div className="inline-flex items-center gap-2 text-xs font-bold text-blue-700 dark:text-sky-400">
            <Building2 className="w-4 h-4" />
            <span>{t.foundedDate}</span>
          </div>
          <h1 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white leading-snug">
            {t.aboutSection1Title}
          </h1>
          <p className="text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed">
            {t.aboutSection1Body}
          </p>
          <p className="text-xs font-semibold text-slate-500 dark:text-slate-400 pt-2">
            {t.footerHeadquarters}
          </p>
        </div>
      </section>

      {/* 2. Special Tribute & Gratitude Section — Four Dignified Professor Recognition Cards */}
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
          {PROFESSORS_TRIBUTE.map((prof) => (
            <article
              key={prof.id}
              className="bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 border-t-4 border-t-blue-800 dark:border-t-sky-500 p-5 flex flex-col justify-between space-y-4 transition-colors hover:border-blue-700/60 dark:hover:border-sky-400/60"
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
          ))}
        </div>

        {/* 5-Line Academic Reflection & Skills Acquired Paragraph */}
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

      {/* 3. Creator Profile: Lamri Gadouchi with Background-Blended Portrait */}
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
