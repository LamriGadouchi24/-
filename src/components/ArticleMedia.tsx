import { useState } from 'react';
import { Newspaper } from 'lucide-react';

interface ArticleMediaProps {
  src?: string;
  alt: string;
  aspectClass?: string;
  categoryLabel: string;
  location: string;
}

export function ArticleMedia({
  src,
  alt,
  aspectClass = 'aspect-[16/9]',
  categoryLabel,
  location,
}: ArticleMediaProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    return (
      <div
        className={`${aspectClass} w-full bg-gradient-to-br from-slate-100 via-slate-50 to-blue-950/5 dark:from-slate-900 dark:via-slate-800 dark:to-slate-950 border border-slate-200 dark:border-slate-700 flex flex-col items-center justify-center p-6 text-center`}
      >
        <Newspaper className="w-7 h-7 text-blue-900/50 dark:text-sky-400/60 mb-2" aria-hidden="true" />
        <span className="text-xs font-medium text-slate-600 dark:text-slate-300">
          {categoryLabel} · {location}
        </span>
      </div>
    );
  }

  return (
    <div className={`${aspectClass} w-full overflow-hidden bg-slate-100 dark:bg-slate-800`}>
      <img
        src={src}
        alt={alt}
        referrerPolicy="no-referrer"
        onError={() => setHasError(true)}
        className="w-full h-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.02]"
      />
    </div>
  );
}
