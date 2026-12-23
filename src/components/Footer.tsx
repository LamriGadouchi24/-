import { Sparkles } from 'lucide-react';
import {
  SOCIAL_PLATFORM_LINKS,
  JOURNALISTIC_FORMATS,
  NAV_SECTIONS,
  SITE_CONFIG,
} from '../config/site';
import { EXTENDED_UI } from '../config/extendedUi';
import { UI_TRANSLATIONS } from '../config/i18n';
import { SEASONAL_COPY } from '../config/seasonalCopy';
import { LanguageCode, RoutePage, UserAccount } from '../types/news';
import { EmblemsBar } from './EmblemsBar';
import { LogoMark } from './LogoMark';

interface FooterProps {
  language: LanguageCode;
  user?: UserAccount | null;
  onNavigate: (page: RoutePage) => void;
  onOpenCelebration?: () => void;
}

export function Footer({
  language,
  user,
  onNavigate,
  onOpenCelebration,
}: FooterProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];
  const seasonalCopy = SEASONAL_COPY[language] || SEASONAL_COPY.ar;
  const isEditorOrAdmin =
    user && (user.role === 'editor' || user.role === 'admin');

  return (
    <footer className="bg-slate-950 text-slate-200 border-t border-slate-800 mt-12 print:hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10 space-y-8">
        {/* Top Row: Adaptive Logo + Emblems + Brief */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pb-8 border-b border-slate-800">
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <LogoMark variant="footer" language={language} />
              <EmblemsBar variant="footer" />
            </div>
            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              {t.footerBrief}
            </p>
            <p className="text-xs text-sky-400 font-semibold">
              {t.footerHeadquarters}
            </p>
            <p className="text-xs text-slate-400">{t.footerPreparedBy}</p>
          </div>

          {/* Sections Column */}
          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.footerSectionsTitle}
            </h3>
            <div className="grid grid-cols-2 gap-1.5 text-xs">
              {NAV_SECTIONS.map((sec) => (
                <button
                  key={sec.id}
                  type="button"
                  onClick={() =>
                    onNavigate(
                      sec.id === 'home'
                        ? { type: 'home' }
                        : { type: 'section', sectionId: sec.id }
                    )
                  }
                  className="text-start text-slate-300 hover:text-sky-400 transition-colors cursor-pointer"
                >
                  {t.sections[sec.id]}
                </button>
              ))}
            </div>
          </div>

          {/* Formats & Institutional Links Column */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.footerFormatsTitle}
            </h3>
            <div className="flex flex-col gap-1.5 text-xs">
              {JOURNALISTIC_FORMATS.map((fmt) => (
                <button
                  key={fmt.id}
                  type="button"
                  onClick={() => onNavigate({ type: 'format', format: fmt.id })}
                  className="text-start text-slate-300 hover:text-sky-400 transition-colors cursor-pointer"
                >
                  {t.formats[fmt.id]}
                </button>
              ))}
            </div>
          </div>

          {/* Social Platforms & Special Links */}
          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-bold text-white uppercase tracking-wider">
              {t.footerSocialTitle}
            </h3>
            <div className="flex flex-wrap gap-2 text-xs">
              {SOCIAL_PLATFORM_LINKS.map((soc) => (
                <a
                  key={soc.id}
                  href={soc.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-2.5 py-1 bg-slate-900 border border-slate-800 hover:border-sky-400 text-slate-300 hover:text-white transition-colors"
                >
                  {
                    t.socialLabels[
                      soc.id as keyof typeof t.socialLabels
                    ]
                  }
                </a>
              ))}
            </div>

            <div className="pt-2 flex flex-col gap-1.5 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onNavigate({ type: 'about' })}
                className="text-start text-sky-400 hover:underline cursor-pointer"
              >
                {t.aboutUs}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'contact' })}
                className="text-start text-sky-400 hover:underline cursor-pointer"
              >
                {t.contactUs}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'advertising' })}
                className="text-start text-sky-400 hover:underline cursor-pointer"
              >
                {t.advertising}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'for_you' })}
                className="text-start text-sky-400 hover:underline cursor-pointer"
              >
                {ext.forYouNav}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'games' })}
                className="text-start text-emerald-400 hover:underline cursor-pointer"
              >
                {t.funGamesNav}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'live_app' })}
                className="text-start text-sky-400 hover:underline cursor-pointer"
              >
                {language === 'ar' ? 'تطبيق «مدار لايف»' : 'Madar Live App'}
              </button>
              <button
                type="button"
                onClick={() => onNavigate({ type: 'cinema' })}
                className="text-start text-amber-400 hover:underline cursor-pointer"
              >
                {language === 'ar' ? 'منصة «مدار سينما»' : 'Madar Cinema'}
              </button>
              {isEditorOrAdmin && (
                <button
                  type="button"
                  onClick={() => onNavigate({ type: 'studio' })}
                  className="text-start text-amber-400 hover:underline cursor-pointer"
                >
                  {ext.studioNavBtn}
                </button>
              )}
              {onOpenCelebration && (
                <button
                  type="button"
                  onClick={onOpenCelebration}
                  className="mt-1 self-start inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border border-amber-500/40 bg-amber-950/30 hover:bg-amber-900/40 text-amber-300 text-[11px] font-bold transition-colors cursor-pointer"
                >
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>{seasonalCopy.reopenPill}</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Exact Copyright & Institutional Attribution Block */}
        <div className="text-center space-y-2 text-[11px] sm:text-xs text-slate-400 leading-relaxed">
          <p className="font-semibold text-slate-200">{t.copyrightLine}</p>
          {language !== 'ar' && language !== 'en' && (
            <p className="text-[11px] text-slate-400/90">
              {SITE_CONFIG.copyrightEnglishExact}
            </p>
          )}
          {language === 'en' && (
            <p dir="rtl" className="text-[11px] text-slate-400/90">
              {SITE_CONFIG.copyrightArabicExact}
            </p>
          )}
        </div>
      </div>
    </footer>
  );
}
