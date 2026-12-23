import { useEffect, useState } from 'react';
import { BookOpen, Feather, Loader2, X } from 'lucide-react';
import { EXTENDED_UI } from '../config/extendedUi';
import { UI_TRANSLATIONS } from '../config/i18n';
import { LanguageCode, UserAccount, UserRole } from '../types/news';

interface AuthModalProps {
  open: boolean;
  initialMode?: 'login' | 'register';
  onClose: () => void;
  language: LanguageCode;
  onAuthenticated: (user: UserAccount, token: string) => void;
}

const NAME_PLACEHOLDER: Record<LanguageCode, string> = {
  ar: 'الاسم الكامل',
  zgh_tifinagh: 'ⵉⵙⵎ ⵓⵎⵎⵉⴷ',
  zgh_latin: 'Isem ummid',
  en: 'Full Name',
  fr: 'Nom complet',
  zh: '姓名',
  es: 'Nombre completo',
  tr: 'Ad Soyad',
};

const AFFILIATION_PLACEHOLDER_CONTRIB: Record<LanguageCode, string> = {
  ar: 'الصفة الأكاديمية أو الصحفية (مثال: جامعة قسنطينة 3)',
  zgh_tifinagh: 'ⵜⴰⵙⴷⴰⵡⵉⵜ ⵏⵖ ⵜⴰⵣⵣⵓⵍⵜ (ⵇⵙⵏⵟⵉⵏⴰ 3...)',
  zgh_latin: 'Tasga takadimit neɣ taɣamsant (Qsenṭina 3...)',
  en: 'Academic or Editorial Role (e.g., Constantine 3)',
  fr: 'Qualité académique ou journalistique (ex: Constantine 3)',
  zh: '学术或媒体身份（例：君士坦丁三大）',
  es: 'Afiliación académica o periodística',
  tr: 'Akademik veya Basın Unvanı (ör. Konstantin 3)',
};

const AFFILIATION_PLACEHOLDER_READER: Record<LanguageCode, string> = {
  ar: 'الولاية أو المؤسسة (اختياري)',
  zgh_tifinagh: 'ⵜⴰⵎⵏⴰⴹⵜ ⵏⵖ ⵜⴰⵙⴷⴰⵡⵉⵜ (ⴰⴼⵔⴰⵏ)',
  zgh_latin: 'Tamnaḍt neɣ tasdawit (afran)',
  en: 'Province or Affiliation (optional)',
  fr: 'Wilaya ou établissement (optionnel)',
  zh: '所在省份或单位（选填）',
  es: 'Provincia o institución (opcional)',
  tr: 'İl veya Kurum (isteğe bağlı)',
};

export function AuthModal({
  open,
  initialMode = 'login',
  onClose,
  language,
  onAuthenticated,
}: AuthModalProps) {
  const t = UI_TRANSLATIONS[language];
  const ext = EXTENDED_UI[language];
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [role, setRole] = useState<Extract<UserRole, 'reader' | 'contributor'>>('reader');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [affiliation, setAffiliation] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (open) {
      setMode(initialMode);
      setError('');
    }
  }, [open, initialMode]);

  if (!open) return null;

  const submitCredentials = async (
    targetMode: 'login' | 'register',
    payload: Record<string, string>
  ) => {
    setError('');
    setLoading(true);
    try {
      const endpoint =
        targetMode === 'login' ? '/api/auth/login' : '/api/auth/register';
      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok) {
        setError(data.error || 'Authentication error');
        setLoading(false);
        return;
      }
      onAuthenticated(data.user, data.token);
      onClose();
    } catch {
      setError('Network error');
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (mode === 'login') {
      await submitCredentials('login', { email, password });
    } else {
      await submitCredentials('register', {
        name,
        email,
        password,
        role,
        titleOrAffiliation: affiliation,
      });
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-xs p-4">
      <div className="w-full max-w-md bg-white dark:bg-slate-950 border border-slate-200 dark:border-slate-800 shadow-2xl overflow-hidden">
        <div className="px-5 py-4 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <h2 className="text-base font-bold">
            {mode === 'login' ? t.signIn : t.createAccount}
          </h2>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close"
            className="text-slate-400 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-2 border-b border-slate-200 dark:border-slate-800 text-xs font-bold">
          <button
            type="button"
            onClick={() => {
              setMode('login');
              setError('');
            }}
            className={`py-3 cursor-pointer ${
              mode === 'login'
                ? 'bg-blue-50 dark:bg-sky-950/50 text-blue-800 dark:text-sky-300 border-b-2 border-blue-700'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t.signIn}
          </button>
          <button
            type="button"
            onClick={() => {
              setMode('register');
              setError('');
            }}
            className={`py-3 cursor-pointer ${
              mode === 'register'
                ? 'bg-blue-50 dark:bg-sky-950/50 text-blue-800 dark:text-sky-300 border-b-2 border-blue-700'
                : 'text-slate-600 dark:text-slate-400'
            }`}
          >
            {t.createAccount}
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-5 space-y-3.5 text-xs sm:text-sm">
          {mode === 'register' && (
            <>
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => setRole('reader')}
                  className={`p-3 border text-start transition-colors cursor-pointer ${
                    role === 'reader'
                      ? 'border-blue-700 bg-blue-50/70 dark:bg-sky-950/50'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <BookOpen className="w-4 h-4 text-blue-700 dark:text-sky-400 mb-1" />
                  <p className="font-bold text-xs text-slate-900 dark:text-slate-100">
                    {ext.roleLabels.reader}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => setRole('contributor')}
                  className={`p-3 border text-start transition-colors cursor-pointer ${
                    role === 'contributor'
                      ? 'border-blue-700 bg-blue-50/70 dark:bg-sky-950/50'
                      : 'border-slate-200 dark:border-slate-700'
                  }`}
                >
                  <Feather className="w-4 h-4 text-blue-700 dark:text-sky-400 mb-1" />
                  <p className="font-bold text-xs text-slate-900 dark:text-slate-100">
                    {ext.roleLabels.contributor}
                  </p>
                </button>
              </div>

              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={NAME_PLACEHOLDER[language]}
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
              <input
                type="text"
                value={affiliation}
                onChange={(e) => setAffiliation(e.target.value)}
                placeholder={
                  role === 'contributor'
                    ? AFFILIATION_PLACEHOLDER_CONTRIB[language]
                    : AFFILIATION_PLACEHOLDER_READER[language]
                }
                className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
              />
            </>
          )}

          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@madarpress.dz"
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
          />

          <input
            type="password"
            required
            minLength={6}
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="••••••"
            className="w-full px-3 py-2 border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100"
          />

          {error && (
            <p className="text-xs font-semibold text-red-600 dark:text-red-400">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 bg-blue-700 hover:bg-blue-600 text-white font-bold flex items-center justify-center gap-2 cursor-pointer"
          >
            {loading && <Loader2 className="w-4 h-4 animate-spin" />}
            <span>{mode === 'login' ? t.signIn : t.createAccount}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
