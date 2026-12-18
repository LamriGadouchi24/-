import { useState } from 'react';
import { ArrowUpRight, Compass, Loader2, Send, Sparkles, X } from 'lucide-react';
import { UI_TRANSLATIONS } from '../config/i18n';
import { getLocalizedArticle } from '../data/articles';
import { Article, LanguageCode, RoutePage } from '../types/news';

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
  matchedIds?: string[];
  suggestedRoute?: string;
}

const QUICK_PROMPTS: Record<LanguageCode, string[]> = {
  ar: ['صباح الخير', 'أحدث أخبار الزليج والقفطان الجزائري', 'الألعاب التفاعلية والذكاء الاصطناعي'],
  zgh_tifinagh: ['ⴰⵣⵓⵍ ⵜⵉⴼⴰⵡⵉⵏ', 'ⵉⵏⵖⵎⵉⵙⵏ ⵏ ⵜⴰⵢⵙⵉ ⴷ ⵣⵣⵍⵉⵊ', 'ⵜⵓⵔⴰⵔⵉⵏ ⵏ ⵎⴰⴷⴰⵔ ⴱⵔⵙ'],
  zgh_latin: ['Azul fell-awen', 'Isallen n tgemmi d uzellij', 'Uraren umḍinen n Madar Press'],
  en: ['Good morning', 'Algerian Zellige & Caftan heritage', 'Interactive games & 2027 economy'],
  fr: ['Bonjour', 'Patrimoine zellige & caftan algérien', 'Jeux interactifs & économie 2027'],
  zh: ['早上好', '阿尔及利亚泽利日瓷砖与长袍遗产', '互动游戏与2027年经济'],
  es: ['Buenos días', 'Patrimonio del zellige y caftán argelino', 'Juegos interactivos y economía'],
  tr: ['Günaydın', 'Cezayir Zelligi ve Kaftan mirası', 'Etkileşimli oyunlar ve ekonomi'],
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
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([]);

  if (!open) return null;

  const sendMessage = async (textToSend?: string) => {
    const query = (textToSend ?? input).trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };
    const historySnapshot = messages.slice(-6).map((m) => ({
      role: m.role,
      text: m.text,
    }));
    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput('');
    setLoading(true);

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
          message: query,
          language,
          articlesCatalog,
          history: historySnapshot,
        }),
      });
      const data = await res.json();
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: data.reply || t.aiAssistantWelcome,
          matchedIds: Array.isArray(data.matchedArticleIds)
            ? data.matchedArticleIds
            : [],
          suggestedRoute: typeof data.suggestedRoute === 'string' ? data.suggestedRoute : undefined,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text: t.aiAssistantWelcome,
          matchedIds: articles.slice(0, 2).map((a) => a.id),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/50 backdrop-blur-xs">
      <div className="w-full max-w-md bg-white dark:bg-slate-950 h-full flex flex-col border-s border-slate-200 dark:border-slate-800 shadow-2xl">
        {/* Header */}
        <div className="px-4 py-3.5 bg-slate-950 text-white flex items-center justify-between border-b border-slate-800">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-full bg-gradient-to-br from-sky-500 to-blue-700 flex items-center justify-center font-bold text-base ring-2 ring-sky-400/50">
              ⵣ
            </div>
            <div>
              <h2 className="text-sm font-bold flex items-center gap-1.5">
                <span>{t.aiAssistantTitle}</span>
                <Sparkles className="w-3.5 h-3.5 text-sky-400" />
              </h2>
              <p className="text-[11px] text-slate-300">{t.aiAssistantSubtitle}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close AI Assistant"
            className="p-1.5 hover:bg-slate-800 text-slate-300 hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Message Feed */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          <div className="bg-sky-50 dark:bg-sky-950/40 border border-sky-200 dark:border-sky-800 p-3.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200 leading-relaxed space-y-3">
            <p>{t.aiAssistantWelcome}</p>
            <div className="flex flex-wrap gap-1.5">
              {QUICK_PROMPTS[language].map((q) => (
                <button
                  key={q}
                  type="button"
                  onClick={() => sendMessage(q)}
                  className="px-2.5 py-1 bg-white dark:bg-slate-900 border border-sky-300 dark:border-sky-700 text-[11px] font-bold text-blue-800 dark:text-sky-300 hover:border-blue-600 cursor-pointer"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>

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
                  className={`max-w-[90%] px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-line ${
                    msg.role === 'user'
                      ? 'bg-blue-700 text-white'
                      : 'bg-slate-100 dark:bg-slate-900 text-slate-900 dark:text-slate-100 border border-slate-200 dark:border-slate-800'
                  }`}
                >
                  {msg.text}
                </div>

                {targetRoute && onNavigate && (
                  <button
                    type="button"
                    onClick={() => {
                      onNavigate(targetRoute);
                      onClose();
                    }}
                    className="mt-1.5 inline-flex items-center gap-1.5 px-3 py-1.5 bg-sky-50 dark:bg-sky-950/50 border border-sky-300 dark:border-sky-700 text-[11px] font-bold text-blue-800 dark:text-sky-300 hover:border-blue-600 cursor-pointer"
                  >
                    <Compass className="w-3.5 h-3.5" />
                    <span>{ROUTE_OPEN_LABEL[language]}</span>
                  </button>
                )}

                {msg.matchedIds && msg.matchedIds.length > 0 && (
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
                          className="w-full text-start p-2.5 bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 hover:border-sky-500 flex items-center justify-between gap-2 text-xs font-semibold text-slate-800 dark:text-slate-100 transition-colors cursor-pointer"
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

          {loading && (
            <div className="inline-flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400">
              <Loader2 className="w-4 h-4 animate-spin text-sky-600" />
              <span>{t.aiAssistantThinking}</span>
            </div>
          )}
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
            className="flex-1 bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-700 px-3 py-2 text-xs sm:text-sm text-slate-900 dark:text-slate-100 focus:outline-none focus:border-sky-600"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label={t.aiAssistantSend}
            className="px-3 py-2 bg-blue-700 hover:bg-blue-600 disabled:opacity-50 text-white font-semibold text-xs inline-flex items-center gap-1 cursor-pointer"
          >
            <Send className="w-3.5 h-3.5" />
            <span>{t.aiAssistantSend}</span>
          </button>
        </form>
      </div>
    </div>
  );
}
