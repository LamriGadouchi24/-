import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Compass,
  Download,
  Image as ImageIcon,
  Loader2,
  RefreshCw,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import { FEATURES_2027_COPY } from '../config/features2027';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode, RoutePage } from '../types/news';
import { ErrorBoundary } from './ErrorBoundary';

interface GeminiHealthInfo {
  id: 'gemini';
  label: string;
  envVar: string;
  configured: boolean;
  defaultModel: string;
  models: string[];
}

const DEFAULT_GEMINI: GeminiHealthInfo = {
  id: 'gemini',
  label: 'Google Gemini',
  envVar: 'GEMINI_API_KEY',
  configured: false,
  defaultModel: 'gemini-3.5-flash-lite',
  models: ['gemini-3.5-flash-lite', 'gemini-helium', 'gemini-4-hydrogen'],
};

interface AiAssistantDrawerProps {
  open: boolean;
  onClose: () => void;
  language: LanguageCode;
  articles: Article[];
  onSelectArticle: (id: string) => void;
  onNavigate?: (route: RoutePage) => void;
}

interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  imageUrl?: string;
  imageMode?: boolean;
  isStreaming?: boolean;
  isError?: boolean;
  isGuardrailNotice?: boolean;
  matchedIds?: string[];
  suggestedRoute?: string;
  model?: string;
  diagnostic?: string;
  retryQuery?: string;
  retryAsImage?: boolean;
}

const QUICK_PROMPTS: Record<LanguageCode, string[]> = {
  ar: ['صباح الخير', 'أحدث أخبار الزليج والقفطان الجزائري', 'ما هي مؤشرات الاقتصاد اليوم؟'],
  zgh_tifinagh: ['ⴰⵣⵓⵍ ⵜⵉⴼⴰⵡⵉⵏ', 'ⵉⵏⵖⵎⵉⵙⵏ ⵏ ⵜⴰⵢⵙⵉ ⴷ ⵣⵣⵍⵉⵊ', 'ⵜⵓⵔⴰⵔⵉⵏ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ'],
  zgh_latin: ['Azul fell-awen', 'Isallen n tgemmi d uzellij', 'Uraren umḍinen n Madar Press'],
  en: ['Good morning!', 'Tell me about Algerian Zellige heritage', 'Summarize today’s economic indicators'],
  fr: ['Bonjour !', 'Parle-moi du patrimoine zellige algérien', 'Résume les indicateurs économiques'],
  zh: ['早上好！', '介绍一下阿尔及利亚泽利日陶瓷遗产', '今天的互动游戏有哪些？'],
  es: ['¡Buenos días!', 'Háblame del patrimonio zellige argelino', '¿Qué secciones tiene Madar Press?'],
  tr: ['Günaydın!', 'Cezayir Zellige mirasını anlat', 'Bugünkü ekonomi göstergeleri neler?'],
};

const ROUTE_OPEN_LABEL: Record<LanguageCode, string> = {
  ar: 'انتقال مباشر إلى القسم المقترح',
  zgh_tifinagh: 'ⵔⵣⵓ ⵖⵔ ⵓⴳⵣⵣⵓⵎ',
  zgh_latin: 'Ddu ɣer uḥric yettwasumren',
  en: 'Open Suggested Section',
  fr: 'Ouvrir la rubrique suggérée',
  zh: '前往推荐栏目',
  es: 'Abrir sección sugerida',
  tr: 'Önerilen Bölüme Git',
};

const IMAGE_UI_COPY: Record<
  LanguageCode,
  {
    toggleLabel: string;
    placeholder: string;
    generating: string;
    unavailable: string;
    download: string;
    guardrailBadge: string;
  }
> = {
  ar: {
    toggleLabel: 'تصميم صورة (مجاني فقط)',
    placeholder: 'صف الصورة أو التصميم المطلوب...',
    generating: 'جارٍ التحقق من توفر التوليد المجاني وتصميم الصورة...',
    unavailable:
      'توليد الصور المجاني (Nano Banana Free) غير متاح حالياً على مفتاح API المستخدم (تم تفعيل الحماية من الفوترة المدفوعة). يمكنك متابعة المحادثة النصية مجاناً عبر Google Gemini.',
    download: 'تنزيل الصورة',
    guardrailBadge: 'حماية التكلفة نشطة — بدون فوترة مدفوعة',
  },
  en: {
    toggleLabel: 'Image Mode (Free Only)',
    placeholder: 'Describe the graphic or illustration...',
    generating: 'Checking free-tier availability and generating image...',
    unavailable:
      'Free-tier image generation (Nano Banana Free) is currently unavailable on this API key (billing guardrail active). You can continue chatting normally via Google Gemini.',
    download: 'Download image',
    guardrailBadge: 'Cost guardrail active — no paid billing triggered',
  },
  fr: {
    toggleLabel: 'Mode Image (Gratuit)',
    placeholder: 'Décrivez l’illustration souhaitée...',
    generating: 'Vérification du quota gratuit et génération...',
    unavailable:
      'La génération d’images gratuite (Nano Banana Free) est indisponible sur cette clé API (protection anti-facturation active). Continuez la discussion texte avec Google Gemini.',
    download: 'Télécharger',
    guardrailBadge: 'Garde-fou coût actif — aucune facturation',
  },
  zgh_tifinagh: {
    toggleLabel: 'ⵜⴰⵡⵍⴰⴼⵜ (ⴼⴰⴱⵓⵔ)',
    placeholder: 'ⴳⵍⵎ ⵜⴰⵡⵍⴰⴼⵜ...',
    generating: 'ⴰⵙⵏⵓⵍⴼⵓ ⵏ ⵜⵡⵍⴰⴼⵜ...',
    unavailable:
      'ⴰⵙⵏⵓⵍⴼⵓ ⵏ ⵜⵡⵍⴰⴼⵉⵏ ⴼⴰⴱⵓⵔ ⵓⵔ ⵢⵓⵊⵉⴷ ⵜⵓⵔⴰ. ⴽⵎⵎⵍ ⴰⵎⵙⴰⵡⴰⵍ ⵙ Google Gemini.',
    download: 'ⵙⴰⴳⵎ',
    guardrailBadge: 'ⴰⵃⵟⵟⵓ ⵏ ⵜⴼⴰⵜⵓⵔⵜ',
  },
  zgh_latin: {
    toggleLabel: 'Tugna (Bennan)',
    placeholder: 'Glem tugna i tebɣiḍ...',
    generating: 'Asqdec n tugna...',
    unavailable:
      'Asnulfu n tugniwin bennan ur yelli ara tura. Kemmel amsawal s Google Gemini.',
    download: 'Sider',
    guardrailBadge: 'Aḥraz n tfaturt yermed',
  },
  zh: {
    toggleLabel: '免费生图模式',
    placeholder: '描述您想要生成的插画或图形...',
    generating: '正在检查免费额度并生成图片...',
    unavailable:
      '当前 API 密钥暂不支持免费图片生成（已启用防计费保护）。您仍可继续使用 Google Gemini 文本对话。',
    download: '下载图片',
    guardrailBadge: '防计费保护已开启',
  },
  es: {
    toggleLabel: 'Modo Imagen (Gratis)',
    placeholder: 'Describe la ilustración deseada...',
    generating: 'Comprobando cuota gratuita y generando...',
    unavailable:
      'La generación gratuita de imágenes (Nano Banana Free) no está disponible en esta clave API (protección de facturación activa). Puedes seguir chateando con Google Gemini.',
    download: 'Descargar',
    guardrailBadge: 'Protección de costes activa',
  },
  tr: {
    toggleLabel: 'Görsel Modu (Ücretsiz)',
    placeholder: 'Oluşturmak istediğiniz görseli tarif edin...',
    generating: 'Ücretsiz kota kontrol ediliyor ve görsel oluşturuluyor...',
    unavailable:
      'Ücretsiz görsel oluşturma (Nano Banana Free) bu API anahtarında şu an kullanılamıyor (faturalandırma koruması aktif). Google Gemini ile yazılı sohbete devam edebilirsiniz.',
    download: 'İndir',
    guardrailBadge: 'Maliyet koruması aktif',
  },
};

const DRAWER_EXTRA_LABELS: Record<
  LanguageCode,
  { resetChat: string; errorMsg: string; geminiOnlyLabel: string }
> = {
  ar: {
    resetChat: 'محادثة جديدة',
    errorMsg: 'تعذّر إتمام الطلب عبر Google Gemini.',
    geminiOnlyLabel: 'يعمل حصرياً بمحرك Google Gemini (GEMINI_API_KEY)',
  },
  zgh_tifinagh: {
    resetChat: 'ⴰⵎⵙⴰⵡⴰⵍ ⴰⵎⴰⵢⵏⵓ',
    errorMsg: 'ⵉⵍⵍⴰ ⵓⵏⵣⴳⵓⵎ ⴳ ⵓⵣⴷⴰⵢ ⵏ Google Gemini.',
    geminiOnlyLabel: 'Google Gemini (GEMINI_API_KEY)',
  },
  zgh_latin: {
    resetChat: 'Adiwenni amaynut',
    errorMsg: 'Tuccḍa deg tuqqna ɣer Google Gemini.',
    geminiOnlyLabel: 'Google Gemini (GEMINI_API_KEY)',
  },
  en: {
    resetChat: 'New chat',
    errorMsg: 'Unable to complete the request via Google Gemini.',
    geminiOnlyLabel: 'Powered solely by Google Gemini (GEMINI_API_KEY)',
  },
  fr: {
    resetChat: 'Nouvelle discussion',
    errorMsg: 'Impossible de joindre Google Gemini.',
    geminiOnlyLabel: 'Propulsé uniquement par Google Gemini (GEMINI_API_KEY)',
  },
  zh: {
    resetChat: '新对话',
    errorMsg: '无法通过 Google Gemini 完成请求。',
    geminiOnlyLabel: '由 Google Gemini 独家驱动 (GEMINI_API_KEY)',
  },
  es: {
    resetChat: 'Nueva conversación',
    errorMsg: 'No se pudo completar la solicitud con Google Gemini.',
    geminiOnlyLabel: 'Impulsado exclusivamente por Google Gemini (GEMINI_API_KEY)',
  },
  tr: {
    resetChat: 'Yeni sohbet',
    errorMsg: 'Google Gemini ile istek tamamlanamadı.',
    geminiOnlyLabel: 'Yalnızca Google Gemini tarafından desteklenir (GEMINI_API_KEY)',
  },
};

function looksLikeImageRequest(text: string): boolean {
  return /^(draw|illustrate|design|generate an? image|create an? image|paint)\b|(ارسم|صمم صورة|صمّم صورة|أنشئ صورة|توليد صورة|رسم بياني|dessine|génère une image)/i.test(
    text.trim()
  );
}

function mapSuggestedRoute(rawRoute?: string): RoutePage | null {
  if (!rawRoute) return null;
  const r = rawRoute.trim().toLowerCase();
  if (r === 'home') return { type: 'home' };
  if (r === 'for_you') return { type: 'for_you' };
  if (r === 'games') return { type: 'games' };
  if (r === 'about') return { type: 'about' };
  if (r === 'contact') return { type: 'contact' };
  if (r === 'advertising') return { type: 'advertising' };
  if (r === 'map') return { type: 'map' };
  if (r === 'dossier') return { type: 'dossier' };
  if (r === 'live_app') return { type: 'live_app' };
  if (r === 'cinema') return { type: 'cinema' };
  const sectionIds = [
    'national', 'local', 'international', 'politics', 'economy', 'history',
    'education', 'culture', 'amazigh_identity', 'women_affairs', 'religion_thought',
    'society', 'sports',
  ] as const;
  if ((sectionIds as readonly string[]).includes(r)) {
    return { type: 'section', sectionId: r as (typeof sectionIds)[number] };
  }
  return null;
}

export function AiAssistantDrawer({
  open,
  onClose,
  language,
  articles,
  onSelectArticle,
  onNavigate,
}: AiAssistantDrawerProps) {
  const t = UI_TRANSLATIONS[language];
  const fCopy = FEATURES_2027_COPY[language] || FEATURES_2027_COPY.ar;
  const extra = DRAWER_EXTRA_LABELS[language] || DRAWER_EXTRA_LABELS.ar;
  const imgCopy = IMAGE_UI_COPY[language] || IMAGE_UI_COPY.ar;

  const [geminiInfo, setGeminiInfo] = useState<GeminiHealthInfo>(DEFAULT_GEMINI);
  const [healthLoading, setHealthLoading] = useState(false);
  const [selectedModel, setSelectedModel] = useState<string>(DEFAULT_GEMINI.defaultModel);
  const [imageMode, setImageMode] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const feedEndRef = useRef<HTMLDivElement | null>(null);
  const abortRef = useRef<AbortController | null>(null);

  const fetchHealth = useCallback(async () => {
    setHealthLoading(true);
    try {
      const res = await fetch('/api/health', { cache: 'no-store' });
      if (!res.ok) return;
      const data = (await res.json()) as { provider?: GeminiHealthInfo };
      if (data?.provider) {
        setGeminiInfo(data.provider);
      }
    } catch {
      // Keep honest default state
    } finally {
      setHealthLoading(false);
    }
  }, []);

  useEffect(() => {
    if (open) {
      fetchHealth();
    }
  }, [open, fetchHealth]);

  useEffect(() => {
    feedEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, open]);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  if (!open) return null;

  const sendImageRequest = async (query: string, botId: string, signal: AbortSignal) => {
    const res = await fetch('/api/image', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ prompt: query, aspectRatio: '1:1' }),
      signal,
    });

    const data = (await res.json().catch(() => null)) as {
      ok?: boolean;
      available?: boolean;
      code?: string;
      status?: number;
      model?: string;
      imageUrl?: string;
      error?: string;
      diagnostics?: string;
    } | null;

    if (!res.ok || !data?.imageUrl) {
      const diag = [
        `HTTP ${data?.status ?? res.status}`,
        data?.code || 'FREE_TIER_IMAGE_UNAVAILABLE',
        data?.diagnostics,
      ]
        .filter(Boolean)
        .join(' · ');
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? {
                ...m,
                text: imgCopy.unavailable,
                diagnostic: diag,
                model: data?.model || 'gemini-3.1-flash-lite-image',
                isStreaming: false,
                isError: true,
                isGuardrailNotice: true,
                retryQuery: query,
                retryAsImage: true,
              }
            : m
        )
      );
      return;
    }

    setMessages((prev) =>
      prev.map((m) =>
        m.id === botId
          ? {
              ...m,
              text: query,
              imageUrl: data.imageUrl,
              imageMode: true,
              model: data.model || 'gemini-3.1-flash-lite-image',
              isStreaming: false,
              isError: false,
            }
          : m
      )
    );
  };

  const sendMessage = async (textToSend?: string, forceImage?: boolean) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const runAsImage = forceImage ?? (imageMode || looksLikeImageRequest(query));
    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };
    const botId = `a-${Date.now() + 1}`;
    const historySnapshot = messages
      .filter((m) => !m.isError && !m.imageUrl && m.text.trim())
      .slice(-16)
      .map((m) => ({
        role: m.role,
        text: m.text,
      }));

    setMessages((prev) => [
      ...prev,
      userMsg,
      {
        id: botId,
        role: 'assistant',
        text: '',
        imageMode: runAsImage,
        isStreaming: true,
        model: runAsImage ? 'gemini-3.1-flash-lite-image' : selectedModel,
      },
    ]);
    if (!textToSend) setInput('');
    setLoading(true);

    const controller = new AbortController();
    abortRef.current = controller;
    let timedOut = false;
    const timeoutId = window.setTimeout(() => {
      timedOut = true;
      controller.abort();
    }, 30000);

    try {
      if (runAsImage) {
        await sendImageRequest(query, botId, controller.signal);
        return;
      }

      const articlesCatalog = articles.map((a) => {
        const loc = getLocalizedArticle(a, language);
        return {
          id: a.id,
          sectionId: a.sectionId,
          format: a.format,
          title: loc.title,
          excerpt: loc.excerpt,
          countryName: loc.countryName,
        };
      });

      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: query,
          message: query,
          lang: language,
          language,
          model: selectedModel,
          articlesCatalog,
          history: historySnapshot,
        }),
        signal: controller.signal,
      });

      const data = (await res.json().catch(() => null)) as {
        ok?: boolean;
        reply?: string;
        error?: string;
        status?: number;
        model?: string;
        missingEnvVar?: string;
        diagnostics?: string;
        matchedArticleIds?: string[];
        suggestedRoute?: string;
      } | null;

      if (!res.ok || !data?.reply) {
        const diag = [
          `HTTP ${data?.status ?? res.status}`,
          `gemini/${data?.model || selectedModel}`,
          data?.missingEnvVar ? `Missing: ${data.missingEnvVar}` : undefined,
          data?.diagnostics,
        ]
          .filter(Boolean)
          .join(' · ');
        setMessages((prev) =>
          prev.map((m) =>
            m.id === botId
              ? {
                  ...m,
                  text: data?.error || extra.errorMsg,
                  diagnostic: diag,
                  retryQuery: query,
                  retryAsImage: false,
                  isStreaming: false,
                  isError: true,
                }
              : m
          )
        );
        return;
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? {
                ...m,
                text: data.reply || '',
                model: data.model || selectedModel,
                matchedIds: Array.isArray(data.matchedArticleIds)
                  ? data.matchedArticleIds
                  : [],
                suggestedRoute:
                  typeof data.suggestedRoute === 'string'
                    ? data.suggestedRoute
                    : undefined,
                isStreaming: false,
                isError: false,
              }
            : m
        )
      );
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') {
        if (timedOut) {
          setMessages((prev) =>
            prev.map((m) =>
              m.id === botId
                ? {
                    ...m,
                    text: fCopy.aiTimeoutErr,
                    diagnostic: `TIMEOUT 30s · gemini/${selectedModel}`,
                    retryQuery: query,
                    retryAsImage: runAsImage,
                    isStreaming: false,
                    isError: true,
                  }
                : m
            )
          );
        }
        return;
      }
      const errMsg = err instanceof Error ? err.message : 'Network error';
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? {
                ...m,
                text: extra.errorMsg,
                diagnostic: errMsg,
                retryQuery: query,
                retryAsImage: runAsImage,
                isStreaming: false,
                isError: true,
              }
            : m
        )
      );
    } finally {
      window.clearTimeout(timeoutId);
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/55 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-slate-950 h-full flex flex-col border-s border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="px-4 py-3.5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center ring-2 ring-sky-400/50">
              <span
                dir="ltr"
                aria-hidden="true"
                style={{
                  transform: 'none',
                  fontFamily: '"Noto Sans Tifinagh", "Plus Jakarta Sans", sans-serif',
                  unicodeBidi: 'isolate',
                }}
                className="font-bold text-lg leading-none select-none not-italic text-white"
              >
                ⵣ
              </span>
            </div>
            <div>
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <span>{t.aiAssistantTitle}</span>
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              </h2>
              <p className="text-[11px] text-slate-300">{t.aiAssistantSubtitle}</p>
            </div>
          </div>

          <div className="flex items-center gap-1">
            {messages.length > 0 && (
              <button
                type="button"
                onClick={() => {
                  abortRef.current?.abort();
                  setMessages([]);
                  setLoading(false);
                }}
                title={extra.resetChat}
                aria-label={extra.resetChat}
                className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" />
              </button>
            )}
            <button
              type="button"
              onClick={onClose}
              aria-label="Close AI Assistant"
              className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Google Gemini ONLY Status & Optional Free Image Mode Bar */}
        <div className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-[11px] font-bold text-slate-900 dark:text-white truncate">
                Google Gemini
              </span>
              <span
                className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded text-[9.5px] font-bold ${
                  geminiInfo.configured
                    ? 'bg-emerald-100 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300'
                    : 'bg-amber-100 dark:bg-amber-950/70 text-amber-800 dark:text-amber-300'
                }`}
              >
                {geminiInfo.configured ? (
                  <CheckCircle2 className="w-2.5 h-2.5" />
                ) : (
                  <AlertCircle className="w-2.5 h-2.5" />
                )}
                <span>
                  {geminiInfo.configured ? fCopy.aiReadyLabel : fCopy.aiKeyMissingLabel}
                </span>
              </span>
            </div>

            <button
              type="button"
              onClick={fetchHealth}
              disabled={healthLoading}
              title={fCopy.aiRefreshHealthLabel}
              className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-700 dark:text-sky-400 hover:underline disabled:opacity-50 cursor-pointer shrink-0"
            >
              <RefreshCw className={`w-3 h-3 ${healthLoading ? 'animate-spin' : ''}`} />
              <span>{healthLoading ? fCopy.aiCheckingLabel : fCopy.aiRefreshHealthLabel}</span>
            </button>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
            <label className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-semibold">
              <span>{fCopy.aiModelLabel}:</span>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                disabled={imageMode}
                dir="ltr"
                className="px-2 py-0.5 rounded bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-mono text-[10.5px] disabled:opacity-50"
              >
                {geminiInfo.models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => setImageMode((v) => !v)}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg border text-[10px] font-bold transition-colors cursor-pointer ${
                imageMode
                  ? 'bg-amber-500 text-slate-950 border-amber-400'
                  : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-amber-500'
              }`}
            >
              <ImageIcon className="w-3 h-3" />
              <span>{imgCopy.toggleLabel}</span>
            </button>
          </div>

          {imageMode && (
            <p className="text-[10px] font-semibold text-amber-800 dark:text-amber-300">
              {imgCopy.guardrailBadge}
            </p>
          )}
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed space-y-3">
            <p>{t.aiAssistantWelcome}</p>
            <p className="text-[10.5px] text-sky-700 dark:text-sky-300 font-semibold">
              {extra.geminiOnlyLabel}
            </p>
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS[language].map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(q, false)}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-700 text-[11px] font-bold text-blue-800 dark:text-sky-300 hover:border-blue-600 disabled:opacity-50 cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {!geminiInfo.configured && messages.length === 0 && (
            <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-200 flex items-start gap-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                {fCopy.aiMissingKeyNote} (
                <code dir="ltr" className="font-mono font-bold">
                  GEMINI_API_KEY
                </code>
                )
              </span>
            </div>
          )}

          {messages.map((msg) => {
            const targetRoute = mapSuggestedRoute(msg.suggestedRoute);
            return (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[92%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-blue-700 text-white'
                      : msg.isGuardrailNotice
                        ? 'bg-amber-50 dark:bg-amber-950/40 text-amber-900 dark:text-amber-200 border border-amber-300 dark:border-amber-800'
                        : msg.isError
                          ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
                          : 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {msg.isStreaming ? (
                    <span className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500" />
                      <span>
                        {msg.imageMode ? imgCopy.generating : t.aiAssistantThinking}
                      </span>
                    </span>
                  ) : msg.imageUrl ? (
                    <ErrorBoundary variant="widget">
                      <div className="space-y-2">
                        <img
                          src={msg.imageUrl}
                          alt={msg.text}
                          className="w-full rounded-lg border border-slate-200 dark:border-slate-700"
                        />
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-medium truncate">
                            {msg.text}
                          </span>
                          <a
                            href={msg.imageUrl}
                            download={`madar-press-${msg.id}.png`}
                            className="inline-flex items-center gap-1 px-2 py-1 rounded bg-sky-600 text-white text-[10px] font-bold shrink-0"
                          >
                            <Download className="w-3 h-3" />
                            <span>{imgCopy.download}</span>
                          </a>
                        </div>
                      </div>
                    </ErrorBoundary>
                  ) : (
                    <span>{msg.text}</span>
                  )}
                </div>

                {msg.isError && !msg.isStreaming && (
                  <div className="mt-1.5 max-w-[92%] space-y-1.5">
                    {msg.diagnostic && (
                      <p
                        dir="ltr"
                        className="text-[10px] font-mono text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded px-2 py-1 break-words text-start"
                      >
                        {fCopy.aiDiagnosticLabel}: {msg.diagnostic}
                      </p>
                    )}
                    {msg.retryQuery && (
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() => sendMessage(msg.retryQuery, msg.retryAsImage)}
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-900 dark:bg-sky-600 hover:opacity-90 disabled:opacity-50 text-white text-[11px] font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{fCopy.aiRetryBtn}</span>
                      </button>
                    )}
                  </div>
                )}

                {msg.role === 'assistant' && !msg.isError && !msg.isStreaming && msg.model && (
                  <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                    Google Gemini · {msg.model}
                  </p>
                )}

                {targetRoute && onNavigate && !msg.isStreaming && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(targetRoute);
                      onClose();
                    }}
                    className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-sky-50 dark:bg-sky-950/50 border border-sky-300 dark:border-sky-700 text-[11px] font-bold text-blue-800 dark:text-sky-300 hover:border-blue-600 cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>{ROUTE_OPEN_LABEL[language]}</span>
                  </button>
                )}

                {msg.matchedIds && msg.matchedIds.length > 0 && !msg.isStreaming && (
                  <div className="mt-2 w-full space-y-1.5">
                    <p className="text-[11px] font-bold text-slate-500 dark:text-slate-400">
                      {t.aiMatchedArticles}:
                    </p>
                    {msg.matchedIds.map((aid) => {
                      const art = articles.find((item) => item.id === aid);
                      if (!art) return null;
                      const loc = getLocalizedArticle(art, language);
                      return (
                        <button
                          key={aid}
                          type="button"
                          onClick={() => {
                            onSelectArticle(aid);
                            onClose();
                          }}
                          className="w-full text-start p-2.5 rounded-lg bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-500 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
                        >
                          <span className="line-clamp-2">{loc.title}</span>
                          <ArrowUpRight className="w-4 h-4 text-sky-600 shrink-0" />
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
            );
          })}
          <div ref={feedEndRef} />
        </div>

        {/* Input Form */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage();
          }}
          className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder={imageMode ? imgCopy.placeholder : t.aiAssistantPlaceholder}
            className="flex-1 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label={t.aiAssistantSend}
            className={`px-3.5 py-2 rounded-lg disabled:opacity-50 text-white font-semibold text-xs inline-flex items-center gap-1 cursor-pointer ${
              imageMode
                ? 'bg-amber-600 hover:bg-amber-500'
                : 'bg-blue-700 hover:bg-blue-600'
            }`}
          >
            {imageMode ? <ImageIcon className="w-3.5 h-3.5" /> : <Send className="w-3.5 h-3.5" />}
            <span>{t.aiAssistantSend}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
