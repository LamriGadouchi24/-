import { useState } from 'react';
import { ArrowRight, CheckCircle2, Mail, MapPin, Send } from 'lucide-react';
import { SITE_CONFIG } from '../config/site';
import { UI_TRANSLATIONS } from '../config/i18n';
import { LanguageCode } from '../types/news';

interface ContactPageProps {
  language: LanguageCode;
  onBackHome: () => void;
}

export function ContactPage({ language, onBackHome }: ContactPageProps) {
  const t = UI_TRANSLATIONS[language];
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, subject, message }),
      });
    } catch {
      // Fallback
    }
    setSent(true);
    setName('');
    setEmail('');
    setSubject('');
    setMessage('');
  };

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 space-y-6">
      <button
        type="button"
        onClick={onBackHome}
        className="inline-flex items-center gap-1.5 text-xs font-bold text-blue-700 dark:text-sky-400 hover:underline cursor-pointer"
      >
        <ArrowRight className="w-4 h-4" />
        <span>{t.backHome}</span>
      </button>

      <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 space-y-6">
        <div className="border-b border-slate-200 dark:border-slate-800 pb-4">
          <h1 className="text-2xl font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Mail className="w-6 h-6 text-blue-700 dark:text-sky-400" />
            <span>{t.contactTitle}</span>
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 mt-1">
            {t.contactSubtitle}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-blue-800 dark:text-sky-400 flex items-center gap-1.5">
              <MapPin className="w-4 h-4" />
              <span>{t.aboutSection1Title}</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              {t.footerHeadquarters}
            </p>
          </div>
          <div className="p-4 bg-slate-50 dark:bg-slate-950 border border-slate-200 dark:border-slate-800 space-y-1">
            <div className="font-bold text-blue-800 dark:text-sky-400 flex items-center gap-1.5">
              <Mail className="w-4 h-4" />
              <span>{SITE_CONFIG.contactEmail}</span>
            </div>
            <p className="text-slate-600 dark:text-slate-300">
              {t.footerPreparedBy}
            </p>
          </div>
        </div>

        {sent ? (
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
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.commentNamePlaceholder}
                className="px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="email@domain.dz"
                className="px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
              />
            </div>

            <input
              type="text"
              required
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              placeholder={t.contactTitle}
              className="w-full px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />

            <textarea
              required
              rows={5}
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={t.commentBodyPlaceholder}
              className="w-full px-3 py-2.5 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950"
            />

            <button
              type="submit"
              className="px-6 py-2.5 bg-blue-700 hover:bg-blue-600 text-white font-bold inline-flex items-center gap-2 cursor-pointer"
            >
              <Send className="w-4 h-4" />
              <span>{t.aiAssistantSend}</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
