import {
  Bookmark,
  CheckCircle2,
  Clock,
  Headphones,
  ShieldAlert,
  ShieldCheck,
  Volume2,
} from 'lucide-react';
import { FEATURES_2027_COPY } from '../config/features2027';
import { Article, LanguageCode } from '../types/news';

export type VerificationStatus = 'verified' | 'cross_checked' | 'developing';

export function deriveVerificationStatus(article: Article): VerificationStatus {
  if (article.isBreaking && article.isNowUpdate) return 'developing';
  if (
    article.format === 'التحقيق الاستقصائي' ||
    article.format === 'التقرير الإلكتروني'
  ) {
    return 'cross_checked';
  }
  return 'verified';
}

export function VerificationBadge({
  article,
  language,
}: {
  article: Article;
  language: LanguageCode;
}) {
  const c = FEATURES_2027_COPY[language] || FEATURES_2027_COPY.ar;
  const status = deriveVerificationStatus(article);

  if (status === 'developing') {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-amber-50 dark:bg-amber-950/60 text-amber-800 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70 whitespace-nowrap">
        <ShieldAlert className="w-3 h-3 shrink-0" />
        <span>{c.verifyDeveloping}</span>
      </span>
    );
  }

  if (status === 'cross_checked') {
    return (
      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-sky-50 dark:bg-sky-950/60 text-sky-800 dark:text-sky-300 border border-sky-200 dark:border-sky-800/70 whitespace-nowrap">
        <ShieldCheck className="w-3 h-3 shrink-0" />
        <span>{c.verifyCrossChecked}</span>
      </span>
    );
  }

  return (
    <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-bold bg-emerald-50 dark:bg-emerald-950/60 text-emerald-800 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70 whitespace-nowrap">
      <CheckCircle2 className="w-3 h-3 shrink-0" />
      <span>{c.verifyVerified}</span>
    </span>
  );
}

interface NewsroomBrief2027PanelProps {
  article: Article;
  language: LanguageCode;
  keyTakeaways: string[];
  factSource: string;
  isSaved: boolean;
  onToggleSave: () => void;
  onListenAudio: () => void;
  minutesReadLabel: string;
}

export function NewsroomBrief2027Panel({
  article,
  language,
  keyTakeaways,
  factSource,
  isSaved,
  onToggleSave,
  onListenAudio,
  minutesReadLabel,
}: NewsroomBrief2027PanelProps) {
  const c = FEATURES_2027_COPY[language] || FEATURES_2027_COPY.ar;

  return (
    <section
      aria-label={c.briefHeading}
      className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/70 p-4 space-y-3 print:hidden"
    >
      {/* Top Row: Verification Badge + Read/Audio Indicator + Bookmark Dossier */}
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2.5 border-b border-slate-200/80 dark:border-slate-800">
        <div className="flex flex-wrap items-center gap-2">
          <VerificationBadge article={article} language={language} />
          {article.editorialTag && (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[10px] font-semibold bg-slate-200/70 dark:bg-slate-800 text-slate-700 dark:text-slate-300 border border-slate-300/70 dark:border-slate-700 whitespace-nowrap">
              {language === 'ar'
                ? article.editorialTag === 'human_draft'
                  ? 'تحرير صحفي'
                  : article.editorialTag === 'semi_factual'
                    ? 'مسودة تحريرية شبه واقعية'
                    : 'توضيح بصري معزّز'
                : language === 'fr'
                  ? article.editorialTag === 'human_draft'
                    ? 'Rédaction humaine'
                    : article.editorialTag === 'semi_factual'
                      ? 'Ébauche semi-factuelle'
                      : 'Visuel illustré'
                  : article.editorialTag === 'human_draft'
                    ? 'Human-Authored'
                    : article.editorialTag === 'semi_factual'
                      ? 'Semi-Factual Draft'
                      : 'AI-Illustrated Visual'}
            </span>
          )}
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <Clock className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400" />
            <span>
              {article.readTimeMinutes} {minutesReadLabel}
            </span>
          </span>
          <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-slate-600 dark:text-slate-300">
            <Headphones className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
            <button
              type="button"
              onClick={onListenAudio}
              className="hover:underline text-sky-700 dark:text-sky-400 cursor-pointer inline-flex items-center gap-1"
            >
              <Volume2 className="w-3 h-3" />
              <span>{c.audioListenCta}</span>
            </button>
          </span>
        </div>

        <button
          type="button"
          onClick={onToggleSave}
          className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg border text-[11px] font-bold transition-colors cursor-pointer ${
            isSaved
              ? 'bg-sky-600 text-white border-sky-600'
              : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-sky-500'
          }`}
        >
          <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          <span>{c.savedDossiersBtn}</span>
        </button>
      </div>

      {/* Key Takeaways + Fact-Check Timeline */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-4 text-xs">
        <div className="md:col-span-7 space-y-1.5">
          <p className="font-bold text-slate-900 dark:text-white">
            {c.briefHeading}
          </p>
          <ul className="space-y-1 text-slate-700 dark:text-slate-300 leading-relaxed">
            {keyTakeaways.slice(0, 3).map((item, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-sky-600 dark:text-sky-400 font-bold">•</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-5 md:border-s border-slate-200 dark:border-slate-800 md:ps-4 space-y-1.5">
          <p className="font-bold text-slate-900 dark:text-white">
            {c.factTimelineHeading}
          </p>
          <ol className="space-y-1 text-[11px] text-slate-600 dark:text-slate-300">
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
              <span>
                {c.factStep1} ({factSource})
              </span>
            </li>
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-sky-600 dark:text-sky-400 shrink-0 mt-0.5" />
              <span>{c.factStep2}</span>
            </li>
            <li className="flex items-start gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-blue-700 dark:text-sky-300 shrink-0 mt-0.5" />
              <span>
                {c.factStep3} · {article.publishedAt} {article.publishedTime}
              </span>
            </li>
          </ol>
        </div>
      </div>
    </section>
  );
}
