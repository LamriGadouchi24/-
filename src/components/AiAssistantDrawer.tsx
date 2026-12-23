import { useCallback, useEffect, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowUpRight,
  CheckCircle2,
  Compass,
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

export type AiProviderId = 'gemini' | 'openai' | 'deepseek';

interface ProviderHealthInfo {
  id: AiProviderId;
  label: string;
  envVar: string;
  configured: boolean;
  defaultModel: string;
  models: string[];
}

const DEFAULT_PROVIDERS: Record<AiProviderId, ProviderHealthInfo> = {
  gemini: {
    id: 'gemini',
    label: 'Google Gemini',
    envVar: 'GEMINI_API_KEY',
    configured: false,
    defaultModel: 'gemini-3.5-flash-lite',
    models: ['gemini-3.5-flash-lite', 'gemini-helium', 'gemini-4-hydrogen'],
  },
  openai: {
    id: 'openai',
    label: 'ChatGPT / OpenAI',
    envVar: 'OPENAI_API_KEY',
    configured: false,
    defaultModel: 'gpt-4o-mini',
    models: ['gpt-4o-mini', 'gpt-4o'],
  },
  deepseek: {
    id: 'deepseek',
    label: 'DeepSeek',
    envVar: 'DEEPSEEK_API_KEY',
    configured: false,
    defaultModel: 'deepseek-chat',
    models: ['deepseek-chat', 'deepseek-reasoner'],
  },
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
  isStreaming?: boolean;
  isError?: boolean;
  matchedIds?: string[];
  suggestedRoute?: string;
  providerLabel?: string;
  model?: string;
  diagnostic?: string;
  retryQuery?: string;
  retryProvider?: AiProviderId;
  retryModel?: string;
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

const DRAWER_EXTRA_LABELS: Record<
  LanguageCode,
  { resetChat: string; errorMsg: string }
> = {
  ar: {
    resetChat: 'محادثة جديدة',
    errorMsg: 'تعذّر إتمام الطلب عبر المزوّد المحدد.',
  },
  zgh_tifinagh: {
    resetChat: 'ⴰⵎⵙⴰⵡⴰⵍ ⴰⵎⴰⵢⵏⵓ',
    errorMsg: 'ⵉⵍⵍⴰ ⵓⵏⵣⴳⵓⵎ ⴳ ⵓⵣⴷⴰⵢ ⵏ AI.',
  },
  zgh_latin: {
    resetChat: 'Adiwenni amaynut',
    errorMsg: 'Tuccḍa deg tuqqna ɣer AI, ɛreḍ tikkelt-nniḍen.',
  },
  en: {
    resetChat: 'New chat',
    errorMsg: 'Unable to complete the request with the selected AI provider.',
  },
  fr: {
    resetChat: 'Nouvelle discussion',
    errorMsg: 'Impossible de joindre le fournisseur IA sélectionné.',
  },
  zh: {
    resetChat: '新对话',
    errorMsg: '无法通过所选 AI 服务商完成请求。',
  },
  es: {
    resetChat: 'Nueva conversación',
    errorMsg: 'No se pudo completar la solicitud con el proveedor seleccionado.',
  },
  tr: {
    resetChat: 'Yeni sohbet',
    errorMsg: 'Seçili yapay zekâ sağlayıcısı ile istek tamamlanamadı.',
  },
};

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

  const [providers, setProviders] = useState<Record<AiProviderId, ProviderHealthInfo>>(
    DEFAULT_PROVIDERS
  );
  const [healthLoading, setHealthLoading] = useState(false);
  const [selectedProvider, setSelectedProvider] = useState<AiProviderId>('gemini');
  const [selectedModel, setSelectedModel] = useState<string>(
    DEFAULT_PROVIDERS.gemini.defaultModel
  );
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
      const data = (await res.json()) as {
        providers?: Partial<Record<AiProviderId, ProviderHealthInfo>>;
      };
      if (data?.providers) {
        setProviders({
          gemini: data.providers.gemini || DEFAULT_PROVIDERS.gemini,
          openai: data.providers.openai || DEFAULT_PROVIDERS.openai,
          deepseek: data.providers.deepseek || DEFAULT_PROVIDERS.deepseek,
        });
      }
    } catch {
      // keep existing honest state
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

  const handleSelectProvider = (providerId: AiProviderId) => {
    setSelectedProvider(providerId);
    setSelectedModel(providers[providerId].defaultModel);
  };

  const activeProviderInfo = providers[selectedProvider];

  // Unified handler for BOTH typed messages AND suggested prompt chips -> POST /api/chat
  const sendMessage = async (
    textToSend?: string,
    overrideProvider?: AiProviderId,
    overrideModel?: string
  ) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const targetProvider = overrideProvider ?? selectedProvider;
    const targetModel = overrideModel ?? selectedModel;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };
    const botId = `a-${Date.now() + 1}`;
    const historySnapshot = messages
      .filter((m) => !m.isError && m.text.trim())
      .slice(-8)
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
        isStreaming: true,
        providerLabel: providers[targetProvider].label,
        model: targetModel,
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
    }, 25000);

    const applyError = (
      msgText: string,
      diagParts: (string | number | undefined)[]
    ) => {
      const diag = diagParts
        .filter((p) => p !== undefined && p !== null && String(p).trim() !== '')
        .join(' · ');
      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? {
                ...m,
                text: msgText,
                diagnostic: diag || undefined,
                retryQuery: query,
                retryProvider: targetProvider,
                retryModel: targetModel,
                isStreaming: false,
                isError: true,
              }
            : m
        )
      );
    };

    try {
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
          provider: targetProvider,
          model: targetModel,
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
        provider?: string;
        providerLabel?: string;
        model?: string;
        missingEnvVar?: string;
        diagnostics?: string;
        matchedArticleIds?: string[];
        suggestedRoute?: string;
      } | null;

      if (!res.ok || !data?.reply) {
        applyError(data?.error || extra.errorMsg, [
          `HTTP ${data?.status ?? res.status}`,
          `${data?.provider || targetProvider}/${data?.model || targetModel}`,
          data?.missingEnvVar ? `Missing: ${data.missingEnvVar}` : undefined,
          data?.diagnostics,
        ]);
        return;
      }

      setMessages((prev) =>
        prev.map((m) =>
          m.id === botId
            ? {
                ...m,
                text: data.reply || '',
                providerLabel: data.providerLabel || providers[targetProvider].label,
                model: data.model || targetModel,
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
          applyError(fCopy.aiTimeoutErr, [
            'TIMEOUT 25s',
            `${targetProvider}/${targetModel}`,
            '/api/chat',
          ]);
        }
        return;
      }
      const errMsg = err instanceof Error ? err.message : 'Network error';
      applyError(extra.errorMsg, [`${targetProvider}/${targetModel}`, errMsg]);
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

        {/* REAL Multi-Provider Switcher Bar (Gemini, ChatGPT/OpenAI, DeepSeek) */}
        <div className="px-3.5 py-2.5 bg-slate-100 dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 space-y-2">
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10.5px] font-bold text-slate-700 dark:text-slate-300">
              {fCopy.aiSelectProviderLabel}
            </span>
            <button
              type="button"
              onClick={fetchHealth}
              disabled={healthLoading}
              title={fCopy.aiRefreshHealthLabel}
              className="inline-flex items-center gap-1 text-[10px] font-semibold text-sky-700 dark:text-sky-400 hover:underline disabled:opacity-50 cursor-pointer"
            >
              <RefreshCw
                className={`w-3 h-3 ${healthLoading ? 'animate-spin' : ''}`}
              />
              <span>{healthLoading ? fCopy.aiCheckingLabel : fCopy.aiRefreshHealthLabel}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5">
            {(['gemini', 'openai', 'deepseek'] as AiProviderId[]).map((pid) => {
              const info = providers[pid];
              const isSelected = selectedProvider === pid;
              return (
                <button
                  key={pid}
                  type="button"
                  onClick={() => handleSelectProvider(pid)}
                  className={`px-2 py-1.5 rounded-lg border text-start transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-slate-900 dark:bg-sky-600 text-white border-slate-900 dark:border-sky-500 shadow-xs'
                      : 'bg-white dark:bg-slate-950 text-slate-700 dark:text-slate-200 border-slate-300 dark:border-slate-700 hover:border-sky-500'
                  }`}
                >
                  <span className="block text-[10.5px] font-bold truncate">
                    {pid === 'gemini'
                      ? 'Gemini'
                      : pid === 'openai'
                        ? 'ChatGPT'
                        : 'DeepSeek'}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1 text-[9px] font-semibold mt-0.5 ${
                      info.configured
                        ? isSelected
                          ? 'text-emerald-300'
                          : 'text-emerald-600 dark:text-emerald-400'
                        : isSelected
                          ? 'text-amber-300'
                          : 'text-amber-600 dark:text-amber-400'
                    }`}
                  >
                    {info.configured ? (
                      <CheckCircle2 className="w-2.5 h-2.5 shrink-0" />
                    ) : (
                      <AlertCircle className="w-2.5 h-2.5 shrink-0" />
                    )}
                    <span className="truncate">
                      {info.configured ? fCopy.aiReadyLabel : fCopy.aiKeyMissingLabel}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          {/* Model selector + Honest Env Warning if Key Missing */}
          <div className="flex flex-wrap items-center justify-between gap-2 text-[10.5px]">
            <label className="inline-flex items-center gap-1.5 text-slate-600 dark:text-slate-300 font-semibold">
              <span>{fCopy.aiModelLabel}:</span>
              <select
                value={selectedModel}
                onChange={(e) => setSelectedModel(e.target.value)}
                dir="ltr"
                className="px-2 py-0.5 rounded bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 text-slate-900 dark:text-slate-100 font-mono text-[10.5px]"
              >
                {activeProviderInfo.models.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </label>

            {!activeProviderInfo.configured && (
              <span
                dir="ltr"
                className="text-[9.5px] font-mono text-amber-700 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 px-1.5 py-0.5 rounded"
              >
                {activeProviderInfo.envVar}
              </span>
            )}
          </div>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 rounded-xl p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed space-y-3">
            <p>{t.aiAssistantWelcome}</p>
            {messages.length === 0 && (
              <div className="flex flex-wrap gap-1.5">
                {QUICK_PROMPTS[language].map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={loading}
                    onClick={() => sendMessage(q)}
                    className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-700 text-[11px] font-bold text-blue-800 dark:text-sky-300 hover:border-blue-600 disabled:opacity-50 cursor-pointer"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}
          </div>

          {!activeProviderInfo.configured && messages.length === 0 && (
            <div className="p-2.5 rounded-lg bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 text-[11px] text-amber-800 dark:text-amber-200 flex items-start gap-2">
              <AlertCircle className="w-3.5 h-3.5 shrink-0 mt-0.5" />
              <span>
                {fCopy.aiMissingKeyNote} (<code dir="ltr" className="font-mono font-bold">{activeProviderInfo.envVar}</code>)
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
                  className={`max-w-[90%] rounded-xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-blue-700 text-white'
                      : msg.isError
                        ? 'bg-red-50 dark:bg-red-950/40 text-red-800 dark:text-red-200 border border-red-200 dark:border-red-800'
                        : 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {msg.text ? (
                    <span>{msg.text}</span>
                  ) : (
                    <span className="inline-flex items-center gap-2 text-slate-500 dark:text-slate-400">
                      <Loader2 className="w-3.5 h-3.5 animate-spin text-sky-500" />
                      <span>
                        {t.aiAssistantThinking} ({msg.providerLabel})
                      </span>
                    </span>
                  )}
                </div>

                {msg.isError && !msg.isStreaming && (
                  <div className="mt-1.5 max-w-[90%] space-y-1.5">
                    {msg.diagnostic && (
                      <p
                        dir="ltr"
                        className="text-[10px] font-mono text-red-700/90 dark:text-red-300/90 bg-red-50/70 dark:bg-red-950/30 border border-red-200/70 dark:border-red-900 rounded px-2 py-1 break-words text-start"
                      >
                        {fCopy.aiDiagnosticLabel}: {msg.diagnostic}
                      </p>
                    )}
                    {msg.retryQuery && (
                      <button
                        type="button"
                        disabled={loading}
                        onClick={() =>
                          sendMessage(msg.retryQuery, msg.retryProvider, msg.retryModel)
                        }
                        className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded bg-red-600 hover:bg-red-500 disabled:opacity-50 text-white text-[11px] font-bold cursor-pointer"
                      >
                        <RotateCcw className="w-3 h-3" />
                        <span>{fCopy.aiRetryBtn}</span>
                      </button>
                    )}
                  </div>
                )}

                {msg.role === 'assistant' && !msg.isError && !msg.isStreaming && msg.providerLabel && (
                  <p className="mt-1 text-[10px] text-slate-500 dark:text-slate-400">
                    {fCopy.aiProviderLabel}: {msg.providerLabel}
                    {msg.model ? ` · ${msg.model}` : ''}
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
            placeholder={t.aiAssistantPlaceholder}
            className="flex-1 rounded-lg bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label={t.aiAssistantSend}
            className="px-3.5 py-2 rounded-lg bg-blue-700 hover:bg-blue-600 disabled:opacity-50 text-white font-semibold text-xs inline-flex items-center gap-1 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t.aiAssistantSend}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
