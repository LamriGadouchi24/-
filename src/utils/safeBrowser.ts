const memoryStorage = new Map<string, string>();

export const safeStorage = {
  getItem(key: string): string | null {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        return window.localStorage.getItem(key);
      }
    } catch {
      // Restricted/sandboxed iframe or privacy mode — fall back to memory map.
    }
    return memoryStorage.has(key) ? memoryStorage.get(key)! : null;
  },

  setItem(key: string, value: string): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.setItem(key, value);
        return;
      }
    } catch {
      // Fall back to memory map.
    }
    memoryStorage.set(key, value);
  },

  removeItem(key: string): void {
    try {
      if (typeof window !== 'undefined' && window.localStorage) {
        window.localStorage.removeItem(key);
      }
    } catch {
      // Ignore storage access errors.
    }
    memoryStorage.delete(key);
  },
};

export function safeGetHash(): string {
  try {
    if (typeof window !== 'undefined' && window.location) {
      return window.location.hash || '';
    }
  } catch {
    // Ignore restricted location reads.
  }
  return '';
}

export function safeSetHash(nextHash: string): void {
  try {
    if (typeof window === 'undefined' || !window.location) return;
    const normalized = nextHash.startsWith('#') ? nextHash : `#${nextHash}`;
    if (window.location.hash !== normalized) {
      window.location.hash = normalized;
    }
  } catch {
    // Some sandboxed/srcdoc contexts disallow mutating location.hash.
  }
}

export function safeGetHref(): string {
  try {
    if (typeof window !== 'undefined' && window.location && window.location.href) {
      return window.location.href;
    }
  } catch {
    // Ignore restricted location reads.
  }
  return '';
}

export interface SafeJsonResult<T> {
  ok: boolean;
  status: number;
  data: T | null;
  error?: string;
}

export async function safeJsonFetch<T = unknown>(
  input: RequestInfo | URL,
  init?: RequestInit
): Promise<SafeJsonResult<T>> {
  try {
    const response = await fetch(input, init);
    const contentType = response.headers.get('content-type') || '';
    const isJson = contentType.includes('application/json');

    if (!response.ok) {
      if (isJson) {
        const errPayload = (await response.json().catch(() => null)) as
          | { error?: string; message?: string }
          | null;
        return {
          ok: false,
          status: response.status,
          data: null,
          error: errPayload?.error || errPayload?.message || `HTTP ${response.status}`,
        };
      }
      return {
        ok: false,
        status: response.status,
        data: null,
        error: `HTTP ${response.status}`,
      };
    }

    if (!isJson) {
      return {
        ok: false,
        status: response.status,
        data: null,
        error: 'Unexpected non-JSON response',
      };
    }

    const data = (await response.json()) as T;
    return { ok: true, status: response.status, data };
  } catch (err) {
    return {
      ok: false,
      status: 0,
      data: null,
      error: err instanceof Error ? err.message : 'Network error',
    };
  }
}
