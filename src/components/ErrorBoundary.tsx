import React from 'react';
import { safeSetHash } from '../utils/safeBrowser';

interface ErrorBoundaryProps {
  children: React.ReactNode;
  variant?: 'page' | 'widget';
  fallback?: React.ReactNode;
}

interface ErrorBoundaryState {
  hasError: boolean;
  errorMessage: string;
}

export class ErrorBoundary extends React.Component<
  ErrorBoundaryProps,
  ErrorBoundaryState
> {
  constructor(props: ErrorBoundaryProps) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: unknown): ErrorBoundaryState {
    const message =
      error instanceof Error
        ? error.message
        : typeof error === 'string'
        ? error
        : 'Unexpected runtime error';
    return { hasError: true, errorMessage: message };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo): void {
    if (typeof console !== 'undefined' && console.error) {
      console.error('[Madar Press ErrorBoundary]', error, errorInfo);
    }
  }

  handleRetry = (): void => {
    this.setState({ hasError: false, errorMessage: '' });
  };

  handleGoHome = (): void => {
    safeSetHash('home');
    this.setState({ hasError: false, errorMessage: '' });
  };

  handleReload = (): void => {
    try {
      if (typeof window !== 'undefined' && window.location) {
        window.location.reload();
        return;
      }
    } catch {
      // Fallback to clearing error state if reload is restricted in sandboxed frame
    }
    this.handleGoHome();
  };

  render(): React.ReactNode {
    if (!this.state.hasError) {
      return this.props.children;
    }

    if (this.props.fallback !== undefined) {
      return this.props.fallback;
    }

    if (this.props.variant === 'widget') {
      return (
        <div
          dir="rtl"
          className="rounded-xl border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/40 p-3 text-xs text-amber-900 dark:text-amber-200 flex items-center justify-between gap-2"
        >
          <span>تعذّر تحميل هذه الأداة مؤقتاً — يمكنك إعادة المحاولة.</span>
          <button
            type="button"
            onClick={this.handleRetry}
            className="px-2.5 py-1 rounded bg-amber-600 hover:bg-amber-500 text-white font-bold shrink-0 cursor-pointer"
          >
            إعادة المحاولة
          </button>
        </div>
      );
    }

    return (
      <div
        dir="rtl"
        className="min-h-screen flex items-center justify-center p-6 bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-slate-100"
      >
        <div className="max-w-lg w-full rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 shadow-xl p-8 text-center">
          <div className="mb-5">
            <div className="inline-flex items-baseline justify-center gap-0.5 text-3xl font-black tracking-tight text-slate-900 dark:text-white">
              <span>مدار برس</span>
              <span className="text-sky-600 dark:text-sky-400">.</span>
            </div>
            <p className="mt-1.5 text-sm font-medium text-slate-500 dark:text-slate-400">
              صوت لا يغيب... ومتابعة لا تهدأ
            </p>
          </div>

          <div className="mx-auto mb-5 w-12 h-12 rounded-full bg-sky-50 dark:bg-sky-900/30 border border-sky-200 dark:border-sky-800 flex items-center justify-center text-sky-600 dark:text-sky-400 font-bold text-xl">
            <span dir="ltr" style={{ transform: 'none', unicodeBidi: 'isolate' }}>
              ⵣ
            </span>
          </div>

          <h1 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
            تعذّر عرض هذا الجزء مؤقتاً
          </h1>
          <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-2">
            حدث خطأ غير متوقع أثناء تحميل الواجهة. يمكنك إعادة المحاولة أو العودة إلى الصفحة
            الرئيسية دون فقدان باقي أقسام المنصة.
          </p>
          <p
            dir="ltr"
            className="text-xs text-slate-500 dark:text-slate-400 mb-6"
          >
            A temporary display issue occurred. You can retry, return home, or reload the page.
          </p>

          <div className="flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={this.handleGoHome}
              className="px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-700 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              العودة للرئيسية / Home
            </button>
            <button
              type="button"
              onClick={this.handleRetry}
              className="px-4 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200 text-sm font-semibold transition-colors cursor-pointer"
            >
              إعادة المحاولة / Retry
            </button>
            <button
              type="button"
              onClick={this.handleReload}
              className="px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 text-sm font-medium transition-colors cursor-pointer"
            >
              تحديث الصفحة / Reload
            </button>
          </div>
        </div>
      </div>
    );
  }
}
