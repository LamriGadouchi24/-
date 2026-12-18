import { useState } from 'react';
import { ArrowRight, CheckCircle2, Megaphone } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { UI_TRANSLATIONS } from '../config/i18n';
import { LanguageCode } from '../types/news';

interface AdvertisingPageProps {
  language: LanguageCode;
  onBackHome: () => void;
}

const ADS_UI: Record<
  LanguageCode,
  {
    tiers: { label: string; name: string; reach: string }[];
    campaignLabels: { display: string; sponsored: string; newsletter: string };
    budgetPlaceholder: string;
  }
> = {
  ar: {
    tiers: [
      { label: 'الباقة 01', name: 'واجهة الصفحة الرئيسية والمقال الريادي', reach: '+120 ألف / شهر' },
      { label: 'الباقة 02', name: 'ملف دبلوماسي مدعوم ومحتوى تحريري', reach: '+85 ألف / شهر' },
      { label: 'الباقة 03', name: 'تقارير فيديو متعددة القنوات ونشرة بريدية', reach: '+200 ألف / شهر' },
    ],
    campaignLabels: {
      display: 'إعلان واجهة رئيسية',
      sponsored: 'تقرير مؤسساتي مدعوم',
      newsletter: 'فيديو ونشرة بريدية',
    },
    budgetPlaceholder: 'الميزانية التقديرية (DZD / EUR)',
  },
  zgh_tifinagh: {
    tiers: [
      { label: 'ⴰⵙⵡⵉⵔ 01', name: 'ⵜⴰⵙⵏⴰ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ ⴷ ⵓⵎⴰⴳⵔⴰⴷ', reach: '+120K / ⴰⵢⵢⵓⵔ' },
      { label: 'ⴰⵙⵡⵉⵔ 02', name: 'ⴰⵙⴷⴰⵡ ⴰⴷⵉⴱⵍⵓⵎⴰⵙⵉ', reach: '+85K / ⴰⵢⵢⵓⵔ' },
      { label: 'ⴰⵙⵡⵉⵔ 03', name: 'ⴰⵙⴼⵉⵍⵎ ⴷ ⵜⴱⵔⴰⵜ ⵏ ⵉⵙⴰⵍⵍⵏ', reach: '+200K / ⴰⵢⵢⵓⵔ' },
    ],
    campaignLabels: {
      display: 'ⵜⴰⵙⵏⴰ ⵜⴰⵎⵣⵡⴰⵔⵓⵜ',
      sponsored: 'ⴰⵏⴰⵇⵉⵙ ⵉⵜⵜⵓⵙⵏⴰⵍⵏ',
      newsletter: 'ⴰⵙⴼⵉⵍⵎ ⴷ ⵜⴱⵔⴰⵜ',
    },
    budgetPlaceholder: 'DZD / EUR',
  },
  zgh_latin: {
    tiers: [
      { label: 'Aswir 01', name: 'Asebter amezwaru d umagrad agejdan', reach: '+120K / ayyur' },
      { label: 'Aswir 02', name: 'Asdaw adiplumasi yettwasneln', reach: '+85K / ayyur' },
      { label: 'Aswir 03', name: 'Tavidyut d tebrat n yisallen', reach: '+200K / ayyur' },
    ],
    campaignLabels: {
      display: 'Asebter amezwaru',
      sponsored: 'Aneqqis yettwasneln',
      newsletter: 'Tavidyut d tebrat',
    },
    budgetPlaceholder: 'Amagrad n tedrimt (DZD / EUR)',
  },
  en: {
    tiers: [
      { label: 'Tier 01', name: 'Homepage Banner & Native Lead', reach: '120K+ / mo' },
      { label: 'Tier 02', name: 'Sponsored Dossier & Native Content', reach: '85K+ / mo' },
      { label: 'Tier 03', name: 'Multi-Channel Video & Newsletter', reach: '200K+ / mo' },
    ],
    campaignLabels: {
      display: 'Homepage Banner',
      sponsored: 'Sponsored Report',
      newsletter: 'Newsletter & Video',
    },
    budgetPlaceholder: 'Estimated Budget (DZD / EUR)',
  },
  fr: {
    tiers: [
      { label: 'Offre 01', name: 'Bannière Accueil & Article Principal', reach: '120K+ / mois' },
      { label: 'Offre 02', name: 'Dossier Sponsorisé & Contenu Natif', reach: '85K+ / mois' },
      { label: 'Offre 03', name: 'Vidéo Multi-Chaînes & Infolettre', reach: '200K+ / mois' },
    ],
    campaignLabels: {
      display: 'Bannière Page d’Accueil',
      sponsored: 'Dossier Sponsorisé',
      newsletter: 'Infolettre & Vidéo',
    },
    budgetPlaceholder: 'Budget estimatif (DZD / EUR)',
  },
  zh: {
    tiers: [
      { label: '方案 01', name: '首页横幅与头条原生报道', reach: '12万+ / 月' },
      { label: '方案 02', name: '外交专题赞助与深度内容', reach: '8.5万+ / 月' },
      { label: '方案 03', name: '全频道视频报道与新闻邮件', reach: '20万+ / 月' },
    ],
    campaignLabels: {
      display: '首页展示广告',
      sponsored: '品牌专题报道',
      newsletter: '视频与邮件简报',
    },
    budgetPlaceholder: '预算范围 (DZD / EUR)',
  },
  es: {
    tiers: [
      { label: 'Nivel 01', name: 'Banner Principal y Portada Nativa', reach: '120K+ / mes' },
      { label: 'Nivel 02', name: 'Dossier Patrocinado y Contenido Editorial', reach: '85K+ / mes' },
      { label: 'Nivel 03', name: 'Video Multicanal y Boletín Informativo', reach: '200K+ / mes' },
    ],
    campaignLabels: {
      display: 'Banner en Portada',
      sponsored: 'Reportaje Patrocinado',
      newsletter: 'Boletín y Video',
    },
    budgetPlaceholder: 'Presupuesto (DZD / EUR)',
  },
  tr: {
    tiers: [
      { label: 'Paket 01', name: 'Ana Sayfa Banner ve Manşet Yerleşimi', reach: 'Aylık 120B+' },
      { label: 'Paket 02', name: 'Sponsorlu Dosya ve Doğal İçerik', reach: 'Aylık 85B+' },
      { label: 'Paket 03', name: 'Çok Kanallı Video ve E-Bülten', reach: 'Aylık 200B+' },
    ],
    campaignLabels: {
      display: 'Ana Sayfa Banner',
      sponsored: 'Sponsorlu Rapor',
      newsletter: 'E-Bülten ve Video',
    },
    budgetPlaceholder: 'Tahmini Bütçe (DZD / EUR)',
  },
};

export function AdvertisingPage({
  language,
  onBackHome,
}: AdvertisingPageProps) {
  const t = UI_TRANSLATIONS[language];
  const adsUi = ADS_UI[language] || ADS_UI.ar;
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
        {adsUi.tiers.map((pkg, idx) => (
          <div
            key={idx}
            className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-5 space-y-2"
          >
            <span className="text-xs font-bold text-blue-700 dark:text-sky-400">
              {pkg.label}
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
                <option value="display">{adsUi.campaignLabels.display}</option>
                <option value="sponsored">{adsUi.campaignLabels.sponsored}</option>
                <option value="newsletter">{adsUi.campaignLabels.newsletter}</option>
              </select>

              <input
                type="text"
                value={budget}
                onChange={(e) => setBudget(e.target.value)}
                placeholder={adsUi.budgetPlaceholder}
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
