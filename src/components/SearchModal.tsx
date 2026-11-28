import { useEffect, useMemo, useRef, useState } from 'react';
import { ArrowRight, Search, X } from 'lucide-react';
import { searchArticles } from '../data/articles';
import { getCategoryBySlug } from '../data/categories';

interface SearchModalProps {
  isOpen: boolean;
  initialQuery?: string;
  onClose: () => void;
  onNavigate: (path: string) => void;
}

export function SearchModal({
  isOpen,
  initialQuery = '',
  onClose,
  onNavigate,
}: SearchModalProps) {
  const [query, setQuery] = useState(initialQuery);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    setQuery(initialQuery);
  }, [initialQuery]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => inputRef.current?.focus(), 20);
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    return searchArticles(query).slice(0, 12);
  }, [query]);

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-zinc-950/60 backdrop-blur-xs pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Search headphone articles"
      onClick={onClose}
    >
      <div
        className="w-full max-w-2xl bg-white border border-zinc-200 rounded-xl shadow-2xl overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-zinc-200">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search topics like open-back, ANC, impedance, codecs, cleaning..."
            className="w-full text-sm sm:text-base text-zinc-900 placeholder:text-zinc-400 focus:outline-none bg-transparent"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery('')}
              className="text-xs font-medium text-zinc-500 hover:text-zinc-900 px-2 py-1 cursor-pointer"
            >
              Clear
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="p-2 text-zinc-500 hover:text-zinc-900 rounded-lg hover:bg-zinc-100 cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto divide-y divide-zinc-100">
          {results.length === 0 ? (
            <div className="px-6 py-12 text-center">
              <p className="text-sm font-medium text-zinc-900">No matching educational articles found</p>
              <p className="text-xs text-zinc-500 mt-1">
                Try keywords such as Bluetooth, drivers, frequency response, or over-ear.
              </p>
            </div>
          ) : (
            results.map((article) => {
              const cat = getCategoryBySlug(article.category);
              return (
                <button
                  key={article.slug}
                  type="button"
                  onClick={() => {
                    onNavigate(`/article/${article.slug}`);
                    onClose();
                  }}
                  className="w-full text-left px-5 py-4 hover:bg-zinc-50 transition-colors flex items-start justify-between gap-4 cursor-pointer"
                >
                  <div className="min-w-0">
                    <div className="text-xs text-zinc-500 mb-1">
                      <span>{cat?.name}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-900 leading-snug">
                      {article.title}
                    </h3>
                    <p className="text-xs text-zinc-600 mt-1 line-clamp-1">{article.excerpt}</p>
                  </div>
                  <ArrowRight className="w-4 h-4 text-zinc-400 shrink-0 mt-1" />
                </button>
              );
            })
          )}
        </div>

        <div className="px-5 py-3 bg-zinc-50 border-t border-zinc-200 flex items-center justify-between text-xs text-zinc-500">
          <span className="tabular-nums">
            Showing {results.length} {results.length === 1 ? 'article' : 'articles'}
          </span>
          <button
            type="button"
            onClick={() => {
              onNavigate('/articles');
              onClose();
            }}
            className="font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
          >
            View all 44 topics
          </button>
        </div>
      </div>
    </div>
  );
}
