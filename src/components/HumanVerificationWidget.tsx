import { useEffect, useMemo, useRef, useState } from 'react';
import { CheckCircle2, RefreshCw, ShieldCheck } from 'lucide-react';
import { LanguageCode } from '../types/news';

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        opts: {
          sitekey: string;
          theme?: 'light' | 'dark' | 'auto';
          callback?: (token: string) => void;
          'expired-callback'?: () => void;
          'error-callback'?: () => void;
        }
      ) => string;
      remove?: (id: string) => void;
    };
    grecaptcha?: {
      ready: (cb: () => void) => void;
      execute: (siteKey: string, opts: { action: string }) => Promise<string>;
    };
  }
}

interface HumanVerificationWidgetProps {
  language: LanguageCode;
  verified: boolean;
  onChange: (verified: boolean, token?: string) => void;
  resetKey?: number;
}

const TURNSTILE_KEY = (import.meta.env.VITE_TURNSTILE_SITE_KEY as string | undefined)?.trim() || '';
const RECAPTCHA_KEY = (import.meta.env.VITE_RECAPTCHA_SITE_KEY as string | undefined)?.trim() || '';

const WIDGET_COPY: Record<
  LanguageCode,
  {
    title: string;
    verifyCheckbox: string;
    verifiedLabel: string;
    challengePrompt: (a: number, b: number) => string;
    placeholder: string;
    checkBtn: string;
    wrongMsg: string;
    refreshAria: string;
    fallbackNote: string;
    providerTurnstile: string;
    providerRecaptcha: string;
  }
> = {
  ar: {
    title: 'التحقق البشري (حماية ضد البوتات)',
    verifyCheckbox: 'أنا إنسان — اضغط للتحقق',
    verifiedLabel: 'تم التحقق بنجاح',
    challengePrompt: (a, b) => `للتأكيد، ما ناتج ${a} + ${b}؟`,
    placeholder: 'الإجابة',
    checkBtn: 'تحقق',
    wrongMsg: 'إجابة غير صحيحة، حاول مرة أخرى.',
    refreshAria: 'تحديث السؤال',
    fallbackNote: 'تحقق تفاعلي محلي نشط (لربط Turnstile أو reCAPTCHA أضف المفتاح في Vercel).',
    providerTurnstile: 'محمي عبر Cloudflare Turnstile',
    providerRecaptcha: 'محمي عبر Google reCAPTCHA v3',
  },
  en: {
    title: 'Human Verification (Anti-Bot)',
    verifyCheckbox: 'Verify you are human',
    verifiedLabel: 'Human verified',
    challengePrompt: (a, b) => `Quick check: what is ${a} + ${b}?`,
    placeholder: 'Answer',
    checkBtn: 'Verify',
    wrongMsg: 'Incorrect answer, please try again.',
    refreshAria: 'Refresh challenge',
    fallbackNote: 'Interactive local check active (add Turnstile or reCAPTCHA key in Vercel for live provider verification).',
    providerTurnstile: 'Protected by Cloudflare Turnstile',
    providerRecaptcha: 'Protected by Google reCAPTCHA v3',
  },
  fr: {
    title: 'Vérification humaine (Anti-bot)',
    verifyCheckbox: 'Je suis humain — vérifier',
    verifiedLabel: 'Vérification réussie',
    challengePrompt: (a, b) => `Vérification rapide : combien font ${a} + ${b} ?`,
    placeholder: 'Réponse',
    checkBtn: 'Valider',
    wrongMsg: 'Réponse incorrecte, réessayez.',
    refreshAria: 'Changer la question',
    fallbackNote: 'Contrôle interactif local actif (ajoutez la clé Turnstile ou reCAPTCHA sur Vercel).',
    providerTurnstile: 'Protégé par Cloudflare Turnstile',
    providerRecaptcha: 'Protégé par Google reCAPTCHA v3',
  },
  zgh_tifinagh: {
    title: 'ⴰⵙⴼⵇⴷ ⵏ ⵓⴼⴳⴰⵏ',
    verifyCheckbox: 'ⵏⴽⴽ ⴷ ⴰⴼⴳⴰⵏ — ⵙⴼⵇⴷ',
    verifiedLabel: 'ⵉⵜⵜⵓⵙⴼⵇⴷ',
    challengePrompt: (a, b) => `ⵎⵛⵜⴰ ⴰⵢⴷ ⵉⴳⴰ ${a} + ${b}?`,
    placeholder: '...',
    checkBtn: 'ⵙⴼⵇⴷ',
    wrongMsg: 'ⵄⴰⵡⴷ.',
    refreshAria: 'ⵙⵎⴰⵢⵏⵓ',
    fallbackNote: 'ⴰⵙⴼⵇⴷ ⴰⵎⴰⴹⵍⴰⵏ (Turnstile / reCAPTCHA).',
    providerTurnstile: 'Cloudflare Turnstile',
    providerRecaptcha: 'Google reCAPTCHA v3',
  },
  zgh_latin: {
    title: 'Asqed n umdan',
    verifyCheckbox: 'Nekk d amdan — sqed',
    verifiedLabel: 'Yettwaqbel',
    challengePrompt: (a, b) => `Acḥal i d-yettawi ${a} + ${b}?`,
    placeholder: 'Tiririt',
    checkBtn: 'Sqed',
    wrongMsg: 'Tiririt ur teṣḥi ara.',
    refreshAria: 'Beddel asteqsi',
    fallbackNote: 'Asqed adigan yermed (rnu tasarut Turnstile neɣ reCAPTCHA deg Vercel).',
    providerTurnstile: 'Cloudflare Turnstile',
    providerRecaptcha: 'Google reCAPTCHA v3',
  },
  zh: {
    title: '人机验证（防机器人保护）',
    verifyCheckbox: '我是人类 — 点击验证',
    verifiedLabel: '已通过人机验证',
    challengePrompt: (a, b) => `快速验证：${a} + ${b} 等于多少？`,
    placeholder: '答案',
    checkBtn: '验证',
    wrongMsg: '答案不正确，请重试。',
    refreshAria: '刷新题目',
    fallbackNote: '当前使用交互式本地验证（在 Vercel 配置 Turnstile 或 reCAPTCHA 密钥即可切换实时防护）。',
    providerTurnstile: '由 Cloudflare Turnstile 保护',
    providerRecaptcha: '由 Google reCAPTCHA v3 保护',
  },
  es: {
    title: 'Verificación humana (Anti-bot)',
    verifyCheckbox: 'Verificar que soy humano',
    verifiedLabel: 'Verificación completada',
    challengePrompt: (a, b) => `Comprobación rápida: ¿cuánto es ${a} + ${b}?`,
    placeholder: 'Respuesta',
    checkBtn: 'Verificar',
    wrongMsg: 'Respuesta incorrecta, inténtalo de nuevo.',
    refreshAria: 'Actualizar pregunta',
    fallbackNote: 'Control interactivo local activo (añade la clave Turnstile o reCAPTCHA en Vercel).',
    providerTurnstile: 'Protegido por Cloudflare Turnstile',
    providerRecaptcha: 'Protegido por Google reCAPTCHA v3',
  },
  tr: {
    title: 'İnsan Doğrulaması (Bot Koruması)',
    verifyCheckbox: 'İnsan olduğumu doğrula',
    verifiedLabel: 'Doğrulandı',
    challengePrompt: (a, b) => `Hızlı kontrol: ${a} + ${b} kaç eder?`,
    placeholder: 'Yanıt',
    checkBtn: 'Doğrula',
    wrongMsg: 'Yanlış yanıt, lütfen tekrar deneyin.',
    refreshAria: 'Soruyu yenile',
    fallbackNote: 'Etkileşimli yerel kontrol aktif (Vercel’e Turnstile veya reCAPTCHA anahtarı ekleyin).',
    providerTurnstile: 'Cloudflare Turnstile koruması',
    providerRecaptcha: 'Google reCAPTCHA v3 koruması',
  },
};

export function HumanVerificationWidget({
  language,
  verified,
  onChange,
  resetKey = 0,
}: HumanVerificationWidgetProps) {
  const copy = WIDGET_COPY[language] || WIDGET_COPY.ar;
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const [challengeSeed, setChallengeSeed] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [answer, setAnswer] = useState('');
  const [err, setErr] = useState('');
  const [providerLoaded, setProviderLoaded] = useState(false);

  const challenge = useMemo(() => {
    const a = 2 + ((challengeSeed * 7 + resetKey * 3 + Math.floor(Math.random() * 6)) % 7);
    const b = 1 + ((challengeSeed * 5 + resetKey * 2 + Math.floor(Math.random() * 6)) % 7);
    return { a, b, sum: a + b };
  }, [challengeSeed, resetKey]);

  // Reset challenge on external resetKey
  useEffect(() => {
    setExpanded(false);
    setAnswer('');
    setErr('');
  }, [resetKey]);

  // Optional Cloudflare Turnstile integration when VITE_TURNSTILE_SITE_KEY is configured
  useEffect(() => {
    if (!TURNSTILE_KEY || !turnstileRef.current) return;
    let widgetId: string | undefined;

    const renderWidget = () => {
      if (!window.turnstile || !turnstileRef.current) return;
      turnstileRef.current.innerHTML = '';
      widgetId = window.turnstile.render(turnstileRef.current, {
        sitekey: TURNSTILE_KEY,
        theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
        callback: (token: string) => onChange(true, token),
        'expired-callback': () => onChange(false),
        'error-callback': () => setProviderLoaded(false),
      });
      setProviderLoaded(true);
    };

    if (window.turnstile) {
      renderWidget();
    } else {
      const script = document.createElement('script');
      script.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
      script.async = true;
      script.defer = true;
      script.onload = renderWidget;
      script.onerror = () => setProviderLoaded(false);
      document.head.appendChild(script);
    }

    return () => {
      if (widgetId && window.turnstile?.remove) {
        try {
          window.turnstile.remove(widgetId);
        } catch {
          // ignore cleanup error
        }
      }
    };
  }, [resetKey, onChange]);

  // Optional Google reCAPTCHA v3 integration when VITE_RECAPTCHA_SITE_KEY is configured
  useEffect(() => {
    if (TURNSTILE_KEY || !RECAPTCHA_KEY) return;
    const executeRecaptcha = () => {
      window.grecaptcha?.ready(() => {
        window.grecaptcha
          ?.execute(RECAPTCHA_KEY, { action: 'madar_auth' })
          .then((token) => {
            setProviderLoaded(true);
            onChange(true, token);
          })
          .catch(() => setProviderLoaded(false));
      });
    };

    if (window.grecaptcha) {
      executeRecaptcha();
    } else {
      const script = document.createElement('script');
      script.src = `https://www.google.com/recaptcha/api.js?render=${encodeURIComponent(RECAPTCHA_KEY)}`;
      script.async = true;
      script.defer = true;
      script.onload = executeRecaptcha;
      script.onerror = () => setProviderLoaded(false);
      document.head.appendChild(script);
    }
  }, [resetKey, onChange]);

  const handleCheck = () => {
    const parsed = Number.parseInt(answer.trim(), 10);
    if (parsed === challenge.sum) {
      setErr('');
      onChange(true);
    } else {
      setErr(copy.wrongMsg);
      setAnswer('');
    }
  };

  if (TURNSTILE_KEY) {
    return (
      <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-3 space-y-2">
        <div className="flex items-center gap-1.5 text-[11px] font-bold text-slate-600 dark:text-slate-300">
          <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
          <span>{copy.providerTurnstile}</span>
        </div>
        <div ref={turnstileRef} />
        {!providerLoaded && !verified && (
          <p className="text-[11px] text-slate-500">{copy.title}...</p>
        )}
      </div>
    );
  }

  if (RECAPTCHA_KEY && providerLoaded) {
    return (
      <div className="rounded-xl border border-emerald-200 dark:border-emerald-800/70 bg-emerald-50/70 dark:bg-emerald-950/30 px-3.5 py-2.5 flex items-center gap-2 text-xs font-semibold text-emerald-800 dark:text-emerald-300">
        <CheckCircle2 className="w-4 h-4 shrink-0" />
        <span>{copy.providerRecaptcha}</span>
      </div>
    );
  }

  // Honest, polished interactive fallback when external captcha site key is not yet configured
  return (
    <div className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/90 dark:bg-slate-900/90 p-3 space-y-2.5">
      <div className="flex items-center justify-between gap-2">
        <button
          type="button"
          onClick={() => {
            if (!verified) setExpanded((v) => !v);
          }}
          className="inline-flex items-center gap-2.5 text-xs font-bold text-slate-800 dark:text-slate-100 cursor-pointer"
        >
          <span
            className={`w-5 h-5 rounded-md border flex items-center justify-center transition-colors ${
              verified
                ? 'bg-emerald-600 border-emerald-600 text-white'
                : 'bg-white dark:bg-slate-950 border-slate-300 dark:border-slate-600'
            }`}
          >
            {verified && <CheckCircle2 className="w-3.5 h-3.5" />}
          </span>
          <span>{verified ? copy.verifiedLabel : copy.verifyCheckbox}</span>
        </button>
        <ShieldCheck className="w-4 h-4 text-sky-600 dark:text-sky-400 shrink-0" />
      </div>

      {!verified && expanded && (
        <div className="pt-2 border-t border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-700 dark:text-slate-200 tabular-nums">
              {copy.challengePrompt(challenge.a, challenge.b)}
            </span>
            <button
              type="button"
              aria-label={copy.refreshAria}
              onClick={() => {
                setChallengeSeed((s) => s + 1);
                setAnswer('');
                setErr('');
              }}
              className="p-1 text-slate-400 hover:text-sky-600 cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
            </button>
          </div>
          <div className="flex items-center gap-2">
            <input
              type="number"
              inputMode="numeric"
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault();
                  handleCheck();
                }
              }}
              placeholder={copy.placeholder}
              className="w-24 px-2.5 py-1.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-950 text-xs text-slate-900 dark:text-white focus:outline-none focus:border-sky-600 tabular-nums"
            />
            <button
              type="button"
              onClick={handleCheck}
              className="px-3 py-1.5 rounded-lg bg-slate-900 dark:bg-sky-600 hover:bg-slate-800 dark:hover:bg-sky-500 text-white text-xs font-bold cursor-pointer"
            >
              {copy.checkBtn}
            </button>
          </div>
          {err && (
            <p className="text-[11px] font-semibold text-red-600 dark:text-red-400">{err}</p>
          )}
        </div>
      )}

      <p className="text-[10px] text-slate-500 dark:text-slate-400 leading-relaxed">
        {copy.fallbackNote}
      </p>
    </div>
  );
}
