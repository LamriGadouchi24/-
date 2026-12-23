export interface VercelRequestLike {
  method?: string;
  headers?: Record<string, string | string[] | undefined>;
}

export interface VercelResponseLike {
  setHeader: (name: string, value: string) => void;
  status: (code: number) => VercelResponseLike;
  json: (body: unknown) => void;
  end: () => void;
}

const isConfigured = (val: string | undefined, placeholders: string[] = []) => {
  if (!val || !val.trim()) return false;
  const trimmed = val.trim();
  if (trimmed.startsWith('MY_')) return false;
  return !placeholders.includes(trimmed);
};

export default function handler(req: VercelRequestLike, res: VercelResponseLike) {
  res.setHeader('Cache-Control', 'no-store, max-age=0');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  if (req.method === 'OPTIONS') {
    res.status(204).end();
    return;
  }

  const geminiConfigured = isConfigured(process.env.GEMINI_API_KEY, [
    'MY_GEMINI_API_KEY',
  ]);
  const openaiConfigured = isConfigured(process.env.OPENAI_API_KEY, [
    'MY_OPENAI_API_KEY',
  ]);
  const deepseekConfigured = isConfigured(process.env.DEEPSEEK_API_KEY, [
    'MY_DEEPSEEK_API_KEY',
  ]);

  res.status(200).json({
    ok: true,
    service: 'madar-press',
    timestamp: new Date().toISOString(),
    providers: {
      gemini: {
        id: 'gemini',
        label: 'Google Gemini',
        envVar: 'GEMINI_API_KEY',
        configured: geminiConfigured,
        defaultModel: 'gemini-3.5-flash-lite',
        models: ['gemini-3.5-flash-lite', 'gemini-helium', 'gemini-4-hydrogen'],
      },
      openai: {
        id: 'openai',
        label: 'ChatGPT / OpenAI',
        envVar: 'OPENAI_API_KEY',
        configured: openaiConfigured,
        defaultModel: 'gpt-4o-mini',
        models: ['gpt-4o-mini', 'gpt-4o'],
      },
      deepseek: {
        id: 'deepseek',
        label: 'DeepSeek',
        envVar: 'DEEPSEEK_API_KEY',
        configured: deepseekConfigured,
        defaultModel: 'deepseek-chat',
        models: ['deepseek-chat', 'deepseek-reasoner'],
      },
    },
  });
}
