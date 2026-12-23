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

const IMAGE_MODEL = 'gemini-3.1-flash-lite-image';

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

function detectBillingOrQuotaStatus(err: unknown): number {
  const msg = (err instanceof Error ? err.message : String(err || '')).toLowerCase();
  if (msg.includes('402') || msg.includes('billing') || msg.includes('payment')) return 402;
  if (msg.includes('403') || msg.includes('permission_denied') || msg.includes('denied')) return 403;
  if (msg.includes('429') || msg.includes('resource_exhausted') || msg.includes('quota')) return 429;
  if (msg.includes('404') || msg.includes('not_found')) return 404;
  return 503;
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
    res.status(405).json({ ok: false, error: 'Method not allowed. Use POST.', status: 405 });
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
    res.status(400).json({ ok: false, error: 'Invalid JSON request body.', status: 400 });
    return;
  }

  const prompt = typeof parsedBody.prompt === 'string' ? parsedBody.prompt.trim() : '';
  if (!prompt) {
    res.status(400).json({ ok: false, error: 'Prompt is required.', status: 400 });
    return;
  }

  const rawRatio = typeof parsedBody.aspectRatio === 'string' ? parsedBody.aspectRatio : '1:1';
  const aspectRatio = ['1:1', '16:9', '4:3', '3:4'].includes(rawRatio) ? rawRatio : '1:1';

  if (!isConfigured(process.env.GEMINI_API_KEY, ['MY_GEMINI_API_KEY'])) {
    res.status(503).json({
      ok: false,
      available: false,
      code: 'FREE_TIER_IMAGE_UNAVAILABLE',
      status: 503,
      model: IMAGE_MODEL,
      error: 'Free image generation is currently unavailable because GEMINI_API_KEY is not configured.',
      diagnostics: 'Missing GEMINI_API_KEY.',
    });
    return;
  }

  try {
    const ai = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: { headers: { 'User-Agent': 'aistudio-build' } },
    });

    const interaction = await ai.interactions.create({
      model: IMAGE_MODEL,
      input: prompt,
      response_format: {
        type: 'image',
        aspect_ratio: aspectRatio,
      },
      store: false,
    });

    const img = interaction.output_image;
    if (!img?.data) {
      res.status(503).json({
        ok: false,
        available: false,
        code: 'FREE_TIER_IMAGE_UNAVAILABLE',
        status: 503,
        model: IMAGE_MODEL,
        error: 'Free image generation returned no image on this key.',
        diagnostics: 'output_image.data was empty.',
      });
      return;
    }

    const mimeType = img.mime_type || 'image/png';
    res.status(200).json({
      ok: true,
      available: true,
      model: IMAGE_MODEL,
      mimeType,
      imageUrl: `data:${mimeType};base64,${img.data}`,
    });
  } catch (err) {
    const status = detectBillingOrQuotaStatus(err);
    const isGuardrail = status === 402 || status === 403 || status === 429 || status === 404;
    res.status(status).json({
      ok: false,
      available: false,
      code: 'FREE_TIER_IMAGE_UNAVAILABLE',
      status,
      model: IMAGE_MODEL,
      error: isGuardrail
        ? 'Free image generation is currently unavailable on this API tier (quota/billing guardrail active).'
        : 'Image generation could not be completed right now.',
      diagnostics: sanitizeErrorText(err),
    });
  }
}
