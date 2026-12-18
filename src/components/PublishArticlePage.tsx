import { useState } from 'react';
import { ArrowRight, CheckCircle2, FilePlus2, Loader2 } from 'lucide-react';
import { JOURNALISTIC_FORMATS, NAV_SECTIONS, NETWORK_CHANNELS } from '../config/site';
import { UI_TRANSLATIONS } from '../config/i18n';
import {
  Article,
  JournalisticFormat,
  LanguageCode,
  NetworkChannelId,
  SectionId,
  UserAccount,
} from '../types/news';
import { hydrateCustomArticle } from '../data/articles';

interface PublishArticlePageProps {
  language: LanguageCode;
  user: UserAccount | null;
  token: string | null;
  onOpenAuth: () => void;
  onPublished: (article: Article) => void;
  onBackHome: () => void;
}

const IMAGE_PRESETS = [
  {
    label: 'Algiers Morning',
    url: '/src/assets/images/algiers_white_city_morning_1797539064826.jpg',
  },
  {
    label: 'University Lab',
    url: '/src/assets/images/algiers_university_research_lab_1797539065836.jpg',
  },
  {
    label: 'Sahara Solar Energy',
    url: '/src/assets/images/algeria_solar_sahara_energy_1797539065042.jpg',
  },
  {
    label: 'Culture & Heritage',
    url: '/src/assets/images/algiers_casbah_culture_books_1797539066468.jpg',
  },
  {
    label: 'Diplomatic Summit',
    url: '/src/assets/images/diplomatic_summit_hall_1797539065917.jpg',
  },
];

export function PublishArticlePage({
  language,
  user,
  token,
  onOpenAuth,
  onPublished,
  onBackHome,
}: PublishArticlePageProps) {
  const t = UI_TRANSLATIONS[language];
  const [title, setTitle] = useState('');
  const [subheadline, setSubheadline] = useState('');
  const [excerpt, setExcerpt] = useState('');
  const [contentText, setContentText] = useState('');
  const [sectionId, setSectionId] = useState<Exclude<SectionId, 'home'>>('national');
  const [format, setFormat] = useState<JournalisticFormat>('المقال الرقمي');
  const [channelId, setChannelId] = useState<NetworkChannelId>('live');
  const [imageUrl, setImageUrl] = useState(IMAGE_PRESETS[0].url);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  if (!user || user.role !== 'contributor') {
    return (
      <div className="max-w-3xl mx-auto px-4 py-12 text-center space-y-4">
        <FilePlus2 className="w-10 h-10 text-blue-700 dark:text-sky-400 mx-auto" />
        <h1 className="text-xl font-bold text-slate-900 dark:text-white">
          {t.contributorRole}
        </h1>
        <p className="text-sm text-slate-600 dark:text-slate-300">
          {t.contributorRoleDesc}
        </p>
        <div className="flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={onOpenAuth}
            className="px-5 py-2.5 bg-blue-700 text-white text-sm font-bold cursor-pointer"
          >
            {t.signIn}
          </button>
          <button
            type="button"
            onClick={onBackHome}
            className="px-5 py-2.5 border border-slate-300 dark:border-slate-700 text-sm font-semibold cursor-pointer"
          >
            {t.backHome}
          </button>
        </div>
      </div>
    );
  }

  const handlePublish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!token) return;
    setError('');
    setSubmitting(true);
    try {
      const res = await fetch('/api/articles', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          title,
          subheadline,
          excerpt,
          contentText,
          sectionId,
          format,
          channelId,
          imageUrl,
          countryCode: 'DZ',
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Failed to publish');
        setSubmitting(false);
        return;
      }
      const hydrated = hydrateCustomArticle(data.article);
      onPublished(hydrated);
      setDone(true);
    } catch {
      setError('Connection failed');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>{t.backHome}</span>
      </button>

      <div className="border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 p-6">
        <div className="flex items-center gap-3 pb-4 mb-5 border-b border-slate-200 dark:border-slate-800">
          <FilePlus2 className="w-6 h-6 text-blue-700 dark:text-sky-400" />
          <div>
            <h1 className="text-xl font-bold text-slate-900 dark:text-white">
              {t.publishArticleBtn}
            </h1>
            <p className="text-xs text-slate-500 dark:text-slate-400">
              {user.name} — {user.titleOrAffiliation}
            </p>
          </div>
        </div>

        {done ? (
          <div className="p-6 bg-emerald-50 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800 text-center space-y-3">
            <CheckCircle2 className="w-8 h-8 text-emerald-600 mx-auto" />
            <p className="text-sm font-bold text-emerald-900 dark:text-emerald-200">
              {title}
            </p>
            <button
              type="button"
              onClick={onBackHome}
              className="px-4 py-2 bg-blue-700 text-white text-xs font-bold cursor-pointer"
            >
              {t.backHome}
            </button>
          </div>
        ) : (
          <form onSubmit={handlePublish} className="space-y-4 text-sm">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold mb-1 text-slate-700 dark:text-slate-300">
                  {t.footerSectionsTitle}
                </label>
                <select
                  value={sectionId}
                  onChange={(e) =>
                    setSectionId(e.target.value as Exclude<SectionId, 'home'>)
                  }
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {NAV_SECTIONS.filter((s) => s.id !== 'home').map((s) => (
                    <option key={s.id} value={s.id}>
                      {t.sections[s.id]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 text-slate-700 dark:text-slate-300">
                  {t.footerFormatsTitle}
                </label>
                <select
                  value={format}
                  onChange={(e) => setFormat(e.target.value as JournalisticFormat)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {JOURNALISTIC_FORMATS.map((f) => (
                    <option key={f.id} value={f.id}>
                      {t.formats[f.id]}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold mb-1 text-slate-700 dark:text-slate-300">
                  {t.networkTitle}
                </label>
                <select
                  value={channelId}
                  onChange={(e) => setChannelId(e.target.value as NetworkChannelId)}
                  className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
                >
                  {NETWORK_CHANNELS.map((c) => (
                    <option key={c.id} value={c.id}>
                      {t.channels[c.id].name}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder={
                language === 'ar' ? 'العنوان الرئيسي للمقال (8 - 12 كلمة)...' : 'Main Headline...'
              }
              className="w-full px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 font-bold"
            />

            <input
              type="text"
              required
              value={subheadline}
              onChange={(e) => setSubheadline(e.target.value)}
              placeholder={language === 'ar' ? 'العنوان الفرعي / التمهيد...' : 'Subheadline...'}
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />

            <input
              type="text"
              required
              value={excerpt}
              onChange={(e) => setExcerpt(e.target.value)}
              placeholder={language === 'ar' ? 'مختصر يظهر في البطاقة...' : 'Short summary excerpt...'}
              className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />

            <div>
              <label className="block text-xs font-bold mb-1 text-slate-700 dark:text-slate-300">
                Cover Visual
              </label>
              <select
                value={imageUrl}
                onChange={(e) => setImageUrl(e.target.value)}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              >
                {IMAGE_PRESETS.map((p) => (
                  <option key={p.url} value={p.url}>
                    {p.label}
                  </option>
                ))}
              </select>
            </div>

            <textarea
              required
              rows={8}
              value={contentText}
              onChange={(e) => setContentText(e.target.value)}
              placeholder={
                language === 'ar'
                  ? 'اكتب نص المقال كاملاً مع مراعاة قواعد التحرير الإلكتروني (الفقرات القصيرة، الدقة، الموضوعية)...'
                  : 'Write full article body...'
              }
              className="w-full px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 leading-relaxed"
            />

            {error && <p className="text-xs text-red-600 font-semibold">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="px-6 py-3 bg-blue-700 hover:bg-blue-600 text-white font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              {submitting && <Loader2 className="w-4 h-4 animate-spin" />}
              <span>{t.publishArticleBtn}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
