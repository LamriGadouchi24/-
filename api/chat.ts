import { GoogleGenAI } from '@google/genai';

interface VercelRequestLike {
  method?: string;
  body?: unknown;
  headers?: Record<string, string | string[] | undefined>;
}

interface VercelResponseLike {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelResponseLike;
  json: (body: unknown) => void;
  end: () => void;
}

interface ChatCatalogEntry {
  id: string;
  title: string;
  excerpt?: string;
  section?: string;
  sectionId?: string;
  country?: string;
  countryName?: string;
  format: string;
}

interface ChatHistoryItem {
  role: 'user' | 'assistant';
  text: string;
}

const VALID_GEMINI_MODELS = [
  'gemini-3.5-flash-lite',
  'gemini-helium',
  'gemini-4-hydrogen',
] as const;

type GeminiTextModel = (typeof VALID_GEMINI_MODELS)[number];

function isConfigured(val: string | undefined, placeholders: string[] = []): boolean {
  if (!val || !val.trim()) return false;
  const trimmed = val.trim();
  if (trimmed.startsWith('MY_')) return false;
  return !placeholders.includes(trimmed);
}

function sanitizeErrorText(err: unknown): string {
  const raw = err instanceof Error ? err.message : String(err || 'Unknown error');
  return raw.replace(/AIza[0-9A-Za-z_\-]{10,}/g, '[redacted]').slice(0, 260);
}

function langName(code?: string): string {
  switch (code) {
    case 'en':
      return 'English';
    case 'fr':
      return 'French';
    case 'es':
      return 'Spanish';
    case 'tr':
      return 'Turkish';
    case 'zh':
      return 'Chinese (Simplified)';
    case 'zgh_latin':
      return 'Amazigh (Kabyle/Standard Tamazight in Latin script)';
    case 'zgh_tifinagh':
      return 'Amazigh (Standard Tamazight in Neo-Tifinagh Unicode script)';
    default:
      return 'Arabic';
  }
}

function matchRelevantContext(
  query: string,
  catalog: ChatCatalogEntry[]
): { matchedIds: string[]; topArticles: ChatCatalogEntry[]; suggestedRoute?: string } {
  const q = query.trim().toLowerCase();
  const pureGreetingRe =
    /^(صباح الخير|مساء الخير|السلام عليكم|أهلا|مرحبا|كيف حالك|hello|hi|hey|good morning|good evening|good afternoon|how are you|azul|bonjour|salut|bonsoir|günaydın|merhaba|你好|早上好|hola|buenos días|buenas tardes)[!؟?.\s]*$/i;
  if (pureGreetingRe.test(q)) {
    return { matchedIds: [], topArticles: [] };
  }

  const routeKeywords: [RegExp, string][] = [
    [/\b(game|games|crossword|trivia|puzzle|kids)\b|ألعاب|الكلمات المتقاطعة|لعبة|الترجمة|أطفال|ⵜⵓⵔⴰⵔⵉⵏ|uraren|jeux|juego|oyun|游戏/i, 'games'],
    [/\b(map|atlas|geopolit)\b|خريطة|الأطلس|ⵜⴰⴽⴰⵕⴹⴰ|carte|mapa|harita|地图/i, 'map'],
    [/\b(diploma|sahel|uae|morocco)\b|دبلوماس|الساحل|الإمارات|المغرب|تندوف|ديبلوماس/i, 'dossier'],
    [/\b(for you|personaliz)\b|لأجلك|تخصيص|ⵉⵎⴰⵏ|pour vous|para ti|senin için|为你推荐/i, 'for_you'],
    [/\b(about|constantine|gadouchi|professor|tribute)\b|عن مدار|قسنطينة|قدوشي|الأساتذة|من نحن|à propos|hakkında|关于/i, 'about'],
    [/\b(contact|email|redaction)\b|اتصل|تواصل|راسل|bureaux|contacto|iletişim|联系/i, 'contact'],
    [/\b(advertis|sponsor|media kit)\b|إعلان|شراكة|دعاية|publicité|anuncios|reklam|广告/i, 'advertising'],
    [/\b(live app|madar live)\b|مدار لايف/i, 'live_app'],
    [/\b(cinema|movie|film|series)\b|مدار سينما|وثائقي/i, 'cinema'],
    [/\b(econom|brent|oil|dinars|dzd|gdp|startup)\b|اقتصاد|النفط|برنت|دينار|نمو|الشركات الناشئة|économie|ekonomi|经济/i, 'economy'],
    [/\b(amazigh|tifinagh|yennayer|yaz)\b|أمازيغ|تيفيناغ|يناير|ⵣ|ⵜⴰⵎⴰⵣⵉⵖⵜ|ⵜⵉⴼⵉⵏⴰⵖ|tamaziɣt/i, 'amazigh_identity'],
    [/\b(culture|zellige|caftan|casbah|malouf|heritage)\b|ثقافة|تراث|زليج|قفطان|القصبة|المالوف|patrimoine|cultura|kültür|文化/i, 'culture'],
    [/\b(sport|football|stadium|olymp)\b|رياضة|كرة|ملعب|منتخب|spor|deporte|体育/i, 'sports'],
    [/\b(histor|november|archive)\b|تاريخ|نوفمبر|أرشيف|ثورة|histoire|historia|tarih|历史/i, 'history'],
  ];

  let suggestedRoute: string | undefined;
  for (const [re, routeKey] of routeKeywords) {
    if (re.test(q)) {
      suggestedRoute = routeKey;
      break;
    }
  }

  const tokens = q.split(/[\s،,.;:!?؟\-_/()]+/).filter((w) => w.length >= 2);
  if (tokens.length === 0 || catalog.length === 0) {
    return { matchedIds: [], topArticles: [], suggestedRoute };
  }

  const scored = catalog
    .map((item) => {
      const sec = item.section || item.sectionId || '';
      const country = item.country || item.countryName || '';
      const hay = `${item.title} ${item.excerpt || ''} ${sec} ${country} ${item.format}`.toLowerCase();
      let score = 0;
      for (const tok of tokens) {
        if (hay.includes(tok)) {
          score += item.title.toLowerCase().includes(tok) ? 3 : 1;
        }
      }
      return { item, score };
    })
    .filter((x) => x.score > 0)
    .sort((a, b) => b.score - a.score);

  return {
    matchedIds: scored.slice(0, 3).map((x) => x.item.id),
    topArticles: scored.slice(0, 6).map((x) => x.item),
    suggestedRoute,
  };
}

function buildSystemInstruction(targetLang: string, matchedArticles: ChatCatalogEntry[]): string {
  const contextSnippet =
    matchedArticles.length > 0
      ? `\n\nRelevant articles currently on Madar Press:\n${matchedArticles
          .map(
            (a) =>
              `- [${a.id}] ${a.title} (${a.section || a.sectionId || ''} | ${a.country || a.countryName || ''})`
          )
          .join('\n')}`
      : '';

  return `You are the fast, warm, intelligent conversational AI companion of "Madar Press" (مدار برس — Algeria's 8-language digital news network founded December 17, 2026 at the University of Constantine 3, Faculty of Information, Communication and Audiovisual Sciences, Department of Print Journalism, Group 3 - Subgroup 1, prepared by student Lamri Gadouchi / العمري قدوشي).

How to converse:
- Respond naturally, warmly, and concisely like an articulate, knowledgeable human interlocutor.
- Handle everyday greetings, general knowledge, writing help, Algerian heritage (Zellige, Caftan, Tassili, Casbah), economic indicators, diplomatic dossiers, Madar Live, Madar Cinema, and Games Hub questions.
- Reply in the language of the user's message if unmistakable; otherwise reply in ${targetLang}.
- Keep responses crisp and well-structured without forced links on simple greetings.${contextSnippet}`;
}

export default async function handler(req: VercelRequestLike, res: VercelResponseLike) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  if (req.method !== 'POST') {
    res.status(405).json({
      ok: false,
      error: 'Method not allowed. Use POST.',
      status: 405,
    });
    return;
  }

  let parsedBody: Record<string, unknown> = {};
  try {
    parsedBody =
      typeof req.body === 'string'
        ? (JSON.parse(req.body || '{}') as Record<string, unknown>)
        : req.body && typeof req.body === 'object'
          ? (req.body as Record<string, unknown>)
          : {};
  } catch {
    res.status(400).json({
      ok: false,
      error: 'Invalid JSON request body.',
      status: 400,
    });
    return;
  }

  const rawPrompt =
    typeof parsedBody.prompt === 'string'
      ? parsedBody.prompt
      : typeof parsedBody.message === 'string'
        ? parsedBody.message
        : '';
  const prompt = rawPrompt.trim();
  if (!prompt) {
    res.status(400).json({
      ok: false,
      error: 'Prompt is required.',
      status: 400,
      provider: 'gemini',
      diagnostics: 'Empty prompt submitted.',
    });
    return;
  }

  const langCode =
    typeof parsedBody.lang === 'string'
      ? parsedBody.lang
      : typeof parsedBody.language === 'string'
        ? parsedBody.language
        : 'ar';

  const requestedModel =
    typeof parsedBody.model === 'string' &&
    (VALID_GEMINI_MODELS as readonly string[]).includes(parsedBody.model)
      ? (parsedBody.model as GeminiTextModel)
      : 'gemini-3.5-flash-lite';

  const history: ChatHistoryItem[] = Array.isArray(parsedBody.history)
    ? parsedBody.history
        .filter(
          (h): h is ChatHistoryItem =>
            Boolean(h) &&
            typeof h === 'object' &&
            ((h as ChatHistoryItem).role === 'user' || (h as ChatHistoryItem).role === 'assistant') &&
            typeof (h as ChatHistoryItem).text === 'string' &&
            (h as ChatHistoryItem).text.trim().length > 0
        )
        .slice(-16)
    : [];

  const catalogRaw = Array.isArray(parsedBody.catalog)
    ? parsedBody.catalog
    : Array.isArray(parsedBody.articlesCatalog)
      ? parsedBody.articlesCatalog
      : [];
  const catalog = catalogRaw as ChatCatalogEntry[];

  const { matchedIds, topArticles, suggestedRoute } = matchRelevantContext(prompt, catalog);
  const systemInstruction = buildSystemInstruction(langName(langCode), topArticles);

  if (!isConfigured(process.env.GEMINI_API_KEY, ['MY_GEMINI_API_KEY'])) {
    res.status(503).json({
      ok: false,
      error: 'GEMINI_API_KEY is not configured in Vercel environment variables.',
      status: 503,
      provider: 'gemini',
      providerLabel: 'Google Gemini',
      model: requestedModel,
      missingEnvVar: 'GEMINI_API_KEY',
      diagnostics: 'Add GEMINI_API_KEY in Vercel Project Settings > Environment Variables and redeploy.',
    });
    return;
  }

  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
  });

  const input =
    history.length === 0
      ? prompt
      : [
          ...history.map((h) => ({
            type: h.role === 'user' ? ('user_input' as const) : ('model_output' as const),
            content: [{ type: 'text' as const, text: h.text.trim() }],
          })),
          {
            type: 'user_input' as const,
            content: [{ type: 'text' as const, text: prompt }],
          },
        ];

  const orderedModels: GeminiTextModel[] = [
    requestedModel,
    ...VALID_GEMINI_MODELS.filter((m) => m !== requestedModel),
  ];

  const attempts: string[] = [];
  for (const model of orderedModels) {
    const thinkingLevel: 'minimal' | 'low' =
      model === 'gemini-3.5-flash-lite' ? 'minimal' : 'low';
    try {
      const interaction = await ai.interactions.create({
        model,
        system_instruction: systemInstruction,
        input,
        generation_config: { thinking_level: thinkingLevel },
        store: false,
      });

      const replyText = interaction.output_text?.trim();
      if (replyText) {
        res.status(200).json({
          ok: true,
          reply: replyText,
          provider: 'gemini',
          providerLabel: 'Google Gemini',
          model,
          matchedArticleIds: matchedIds,
          suggestedRoute,
        });
        return;
      }
      attempts.push(`${model}: empty output_text`);
    } catch (err) {
      attempts.push(`${model}: ${sanitizeErrorText(err)}`);
    }
  }

  res.status(502).json({
    ok: false,
    error: 'Gemini API request failed.',
    status: 502,
    provider: 'gemini',
    providerLabel: 'Google Gemini',
    model: requestedModel,
    diagnostics: attempts.join(' | ').slice(0, 320),
  });
}
