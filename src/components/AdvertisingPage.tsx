import { useState } from 'react';
import { ArrowRight, CheckCircle2, Megaphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { UI_TRANSLATIONS } from '../config/i18n';
import { LanguageCode } from '../types/news';

interface AdvertisingPageProps {
  language: LanguageCode;
  onBackHome: () => void;
}

export function AdvertisingPage({
  language,
  onBackHome,
}: AdvertisingPageProps) {
  const t = UI_TRANSLATIONS[language];
  const [organization, setOrganization] = useState('');
  const [email, setEmail] = useState('');
  const [campaignType, setCampaignType] = useState('display');
  const [budget, setBudget] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/advertising', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ organization, email, campaignType, budget }),
      });
    } catch {
      // Fallback
    }
    setSubmitted(true);
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>{t.backHome}</span>
      </button>

      <div className="bg-slate-950 text-white border border-slate-800 p-6 sm:p-8 space-y-2">
        <div className="inline-flex items-center gap-2 text-xs font-bold text-sky-400">
          <Megaphone className="w-4 h-4" />
          <span>{t.advertising}</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-bold">{t.adsTitle}</h1>
        <p className="text-sm text-slate-300 max-w-2xl leading-relaxed">
          {t.adsSubtitle} · {SITE_CONFIG.adsEmail}
        </p>
      </div>

      {/* Placement Tiers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
        {[
          { code: '01', name: 'Homepage Banner & Native Lead', reach: '120K+ / mo' },
          { code: '02', name: 'Sponsored Dossier & Native Content', reach: '85K+ / mo' },
          { code: '03', name: 'Multi-Channel Video & Newsletter', reach: '200K+ / mo' },
        ].map((pkg) => (
          <div
            key={pkg.code}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-2"
          >
            <span className="text-xs font-bold text-blue-700 dark:text-sky-400">
              Tier {pkg.code}
            </span>
            <h2 className="text-base font-bold text-slate-900 dark:text-white">
              {pkg.name}
            </h2>
            <p className="text-xs font-semibold text-emerald-700 dark:text-emerald-400">
              {pkg.reach}
            </p>
          </div>
        ))}
      </div>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8">
        {submitted ? (
          <div className="p-5 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-300 dark:border-emerald-700 flex items-center gap-3 text-sm font-bold text-emerald-800 dark:text-emerald-200">
            <CheckCircle2 className="w-5 h-5" />
            <span>{t.newsletterSuccess}</span>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <input
                type="text"
                required
                value={organization}
                onChange={(e) => setOrganization(e.target.value)}
                placeholder={t.commentNamePlaceholder}
                className="px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="pub@company.dz"
                className="px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <select
                value={campaignType}
                onChange={(e) => setCampaignType(e.target.value)}
                className="px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                <option value="display">Homepage Banner</option>
                <option value="sponsored">Sponsored Report</option>
                <option value="newsletter">Newsletter & Video</option>
              </select>

              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder="DZD / EUR"
                className="px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-700 hover:bg-blue-600 text-white font-bold cursor-pointer"
            >
              {t.aiAssistantSend}
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
