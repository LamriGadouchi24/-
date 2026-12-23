import { useEffect, useState } from 'react';
import { BookOpen, CheckCircle2, Mail, Vote } from 'lucide-react';
import {
  DIGITAL_MEDIA_TRAIT_IDS,
  JOURNALISTIC_FORMATS,
  WEB_EDITING_PRINCIPLE_IDS,
} from '../config/site';
import { UI_TRANSLATIONS } from '../config/i18n';
import { JournalisticFormat, LanguageCode } from '../types/news';
import { safeJsonFetch } from '../utils/safeBrowser';

interface JournalismStudioSectionProps {
  language: LanguageCode;
  onSelectFormat: (format: JournalisticFormat) => void;
}

interface PollOption {
  id: string;
  label: string;
  votes: number;
}

export function JournalismStudioSection({
  language,
  onSelectFormat,
}: JournalismStudioSectionProps) {
  const t = UI_TRANSLATIONS[language];
  const [pollOptions, setPollOptions] = useState<PollOption[]>([
    { id: 'story', label: t.formats['القصة الصحفية الإلكترونية'], votes: 42 },
    { id: 'report', label: t.formats['التقرير الإلكتروني'], votes: 35 },
    { id: 'investigation', label: t.formats['التحقيق الاستقصائي'], votes: 28 },
    { id: 'news', label: t.formats['الخبر الإلكتروني'], votes: 24 },
  ]);
  const [votedId, setVotedId] = useState<string | null>(null);

  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    safeJsonFetch<{ options?: PollOption[] }>('/api/polls').then((res) => {
      if (!res.ok || !Array.isArray(res.data?.options)) return;
      setPollOptions(
        res.data.options.map((opt: PollOption) => {
          const mapFmt: Record<string, JournalisticFormat> = {
            story: 'القصة الصحفية الإلكترونية',
            report: 'التقرير الإلكتروني',
            investigation: 'التحقيق الاستقصائي',
            news: 'الخبر الإلكتروني',
          };
          const fmt = mapFmt[opt.id];
          return {
            ...opt,
            label: fmt ? t.formats[fmt] : opt.label,
          };
        })
      );
    });
  }, [language, t]);

  const handleVote = async (optionId: string) => {
    if (votedId) return;
    setVotedId(optionId);
    const res = await safeJsonFetch<{ options?: PollOption[] }>(
      '/api/polls/vote',
      {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ optionId }),
      }
    );
    if (res.ok && Array.isArray(res.data?.options)) {
      const updated = res.data.options;
      setPollOptions((prev) =>
        prev.map((p) => {
          const match = updated.find((d: PollOption) => d.id === p.id);
          return match ? { ...p, votes: match.votes } : p;
        })
      );
    } else {
      setPollOptions((prev) =>
        prev.map((p) => (p.id === optionId ? { ...p, votes: p.votes + 1 } : p))
      );
    }
  };

  const handleNewsletter = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    try {
      await fetch('/api/newsletter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email }),
      });
    } catch {
      // Fallback gracefully
    }
    setSubscribed(true);
    setEmail('');
  };

  const totalVotes = pollOptions.reduce((sum, item) => sum + item.votes, 0);

  return (
    <section className="space-y-6">
      {/* Studio Grid: 6 Web Genres */}
      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
          <div>
            <span className="text-[11px] font-bold text-blue-700 dark:text-sky-400">
              {t.studioTag}
            </span>
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white flex items-center gap-2 mt-0.5">
              <BookOpen className="w-5 h-5 text-blue-700 dark:text-sky-400" />
              <span>{t.studioTitle}</span>
            </h2>
            <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
              {t.studioSubtitle}
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-6">
          {JOURNALISTIC_FORMATS.map((fmt) => {
            const detail = t.formatDetails[fmt.id];
            return (
              <button
                key={fmt.id}
                type="button"
                onClick={() => onSelectFormat(fmt.id)}
                className="text-start p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 hover:border-blue-700 dark:hover:border-sky-400 transition-colors cursor-pointer space-y-1.5"
              >
                <div className="text-sm font-bold text-blue-800 dark:text-sky-400">
                  {t.formats[fmt.id]}
                </div>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                  {detail.desc}
                </p>
                <div className="text-[11px] text-slate-500 dark:text-slate-400 pt-1">
                  {detail.structure}
                </div>
              </button>
            );
          })}
        </div>

        {/* Characteristics of Digital Media + 7 Editing Principles */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-5 border-t border-slate-200 dark:border-slate-800">
          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              {t.traitsTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {DIGITAL_MEDIA_TRAIT_IDS.map((id) => (
                <div
                  key={id}
                  className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                >
                  <div className="text-xs font-bold text-blue-800 dark:text-sky-400">
                    {t.traits[id].title}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    {t.traits[id].desc}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-sm font-bold text-slate-900 dark:text-white mb-3">
              {t.principlesTitle}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {WEB_EDITING_PRINCIPLE_IDS.map((id) => (
                <div
                  key={id}
                  className="p-3 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800"
                >
                  <div className="text-xs font-bold text-emerald-700 dark:text-emerald-400">
                    {t.principles[id].title}
                  </div>
                  <div className="text-[11px] text-slate-600 dark:text-slate-300 mt-0.5">
                    {t.principles[id].desc}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Poll + Newsletter Bar */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Interactive Poll */}
        <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 sm:p-6 space-y-3">
          <div className="flex items-center gap-2 text-blue-800 dark:text-sky-400 font-bold text-sm">
            <Vote className="w-4 h-4" />
            <span>{t.pollTitle}</span>
          </div>
          <p className="text-sm font-bold text-slate-900 dark:text-white">
            {t.pollQuestion}
          </p>
          <div className="space-y-2">
            {pollOptions.map((opt) => {
              const pct =
                totalVotes > 0 ? Math.round((opt.votes / totalVotes) * 100) : 0;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => handleVote(opt.id)}
                  className="w-full text-start p-2.5 border border-slate-200 dark:border-slate-700 relative overflow-hidden cursor-pointer hover:border-blue-600"
                >
                  <div
                    className="absolute inset-y-0 start-0 bg-blue-100/70 dark:bg-sky-900/40 transition-all"
                    style={{ width: `${votedId ? pct : 0}%` }}
                  />
                  <div className="relative flex items-center justify-between text-xs font-semibold text-slate-900 dark:text-slate-100">
                    <span>{opt.label}</span>
                    {votedId && (
                      <span className="font-bold text-blue-800 dark:text-sky-300">
                        {pct}%
                      </span>
                    )}
                  </div>
                </button>
              );
            })}
          </div>
          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {t.pollTotalVotes}: {totalVotes}
          </p>
        </div>

        {/* Newsletter */}
        <div className="bg-slate-950 text-white border border-slate-800 p-5 sm:p-6 flex flex-col justify-between space-y-4">
          <div>
            <span className="text-[11px] font-bold text-sky-400">
              {t.newsletterTag}
            </span>
            <h3 className="text-lg font-bold mt-1 flex items-center gap-2">
              <Mail className="w-5 h-5 text-sky-400" />
              <span>{t.newsletterTitle}</span>
            </h3>
            <p className="text-xs text-slate-300 mt-1.5 leading-relaxed">
              {t.newsletterDesc}
            </p>
          </div>

          {subscribed ? (
            <div className="p-3 bg-emerald-950/60 border border-emerald-700 text-xs font-bold text-emerald-300 flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{t.newsletterSuccess}</span>
            </div>
          ) : (
            <form onSubmit={handleNewsletter} className="flex items-center gap-2">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@domain.dz"
                className="flex-1 px-3 py-2 bg-slate-900 border border-slate-700 text-xs text-white focus:outline-none focus:border-sky-400"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-sky-600 hover:bg-sky-500 text-white text-xs font-bold cursor-pointer shrink-0"
              >
                {t.newsletterBtn}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
