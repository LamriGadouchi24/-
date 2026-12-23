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
      </section>

      {/* 3. Creator Profile: Lamri Gadouchi with Background-Blended Portrait */}
      <section className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
          <div className="md:col-span-4 flex justify-center">
            <img
              src={SITE_CONFIG.creatorPortraitPath}
              alt={t.aboutCreatorTitle}
              referrerPolicy="no-referrer"
              onError={(e) => {
                e.currentTarget.style.display = 'none';
              }}
              className="w-48 h-48 sm:w-56 sm:h-56 object-cover portrait-vignette-mask"
            />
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
