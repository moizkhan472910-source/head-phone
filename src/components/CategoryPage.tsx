import { useMemo, useState } from 'react';
import { ArrowRight, ChevronRight, Search } from 'lucide-react';
import { ALL_ARTICLES, getArticlesByCategory } from '../data/articles';
import { CATEGORIES, getCategoryBySlug } from '../data/categories';
import { CategorySlug } from '../types/blog';
import { ResilientImage } from './ResilientImage';

interface CategoryPageProps {
  categorySlug?: CategorySlug;
  showAllArticles?: boolean;
  onNavigate: (path: string) => void;
}

export function CategoryPage({
  categorySlug,
  showAllArticles = false,
  onNavigate,
}: CategoryPageProps) {
  const [filterText, setFilterText] = useState('');
  const category = categorySlug ? getCategoryBySlug(categorySlug) : undefined;

  const baseArticles = useMemo(() => {
    if (showAllArticles || !categorySlug) {
      return ALL_ARTICLES;
    }
    return getArticlesByCategory(categorySlug);
  }, [categorySlug, showAllArticles]);

  const filteredArticles = useMemo(() => {
    const q = filterText.trim().toLowerCase();
    if (!q) return baseArticles;
    return baseArticles.filter(
      (a) =>
        a.title.toLowerCase().includes(q) ||
        a.topicLabel.toLowerCase().includes(q) ||
        a.excerpt.toLowerCase().includes(q) ||
        a.keywords.some((k) => k.toLowerCase().includes(q))
    );
  }, [baseArticles, filterText]);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setFilterText('');
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      {/* Category Header */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
            <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-200">
              {showAllArticles ? 'Complete Topic Index' : category?.name}
            </span>
          </nav>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8">
              <p className="text-xs font-medium uppercase tracking-widest text-blue-400 mb-2 tabular-nums">
                {baseArticles.length} Informational Articles
              </p>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white mb-4">
                {showAllArticles ? 'All Headphone Topics & Guides' : category?.name}
              </h1>
              <p className="text-base text-zinc-300 leading-relaxed max-w-2xl">
                {showAllArticles
                  ? 'Browse our entire 44-article educational library spanning headphone form factors, acoustic drivers, wireless codecs, practical care manuals, and sound science.'
                  : category?.longDescription}
              </p>
            </div>

            {category && !showAllArticles && (
              <div className="lg:col-span-4">
                <div className="aspect-4/3 rounded-xl overflow-hidden border border-zinc-800">
                  <ResilientImage
                    src={category.image}
                    alt={category.imageAlt}
                    priority
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Interactive Category Tabs + Filter Bar */}
      <section className="border-b border-zinc-200 bg-zinc-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 lg:pb-0">
            <button
              type="button"
              onClick={() => onNavigate('/articles')}
              className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                showAllArticles
                  ? 'bg-zinc-950 text-white'
                  : 'bg-white text-zinc-700 border border-zinc-200 hover:border-zinc-400'
              }`}
            >
              All ({ALL_ARTICLES.length})
            </button>
            {CATEGORIES.map((cat) => {
              const active = !showAllArticles && cat.slug === categorySlug;
              return (
                <button
                  key={cat.slug}
                  type="button"
                  onClick={() => {
                    setFilterText('');
                    onNavigate(`/category/${cat.slug}`);
                  }}
                  className={`px-3.5 py-2 text-xs font-medium rounded-lg whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white'
                      : 'bg-white text-zinc-700 border border-zinc-200 hover:border-zinc-400'
                  }`}
                >
                  {cat.shortName}
                </button>
              );
            })}
          </div>

          <div className="relative w-full lg:w-72 shrink-0">
            <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            <label htmlFor="category-filter" className="sr-only">
              Filter topics in this view
            </label>
            <input
              id="category-filter"
              type="search"
              value={filterText}
              onChange={(e) => setFilterText(e.target.value)}
              placeholder="Filter topics by keyword..."
              className="w-full pl-9 pr-3 py-2 text-sm bg-white border border-zinc-300 rounded-lg text-zinc-900 placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
            />
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredArticles.length === 0 ? (
            <div className="py-16 text-center border border-zinc-200 rounded-xl bg-zinc-50">
              <p className="text-base font-medium text-zinc-900">
                No topics match "{filterText}"
              </p>
              <button
                type="button"
                onClick={() => setFilterText('')}
                className="mt-3 px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-700 cursor-pointer"
              >
                Reset filter
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredArticles.map((article) => {
                const cat = getCategoryBySlug(article.category);
                return (
                  <article
                    key={article.slug}
                    className="group border border-zinc-200 rounded-xl bg-white overflow-hidden hover:border-zinc-400 transition-colors flex flex-col"
                  >
                    <a
                      href={`/article/${article.slug}`}
                      onClick={(e) => handleLink(e, `/article/${article.slug}`)}
                      className="flex flex-col h-full"
                    >
                      <div className="aspect-4/3 overflow-hidden bg-zinc-900">
                        <ResilientImage
                          src={article.image}
                          alt={article.imageAlt}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="text-xs text-zinc-500 mb-2">
                            <span className="font-medium text-blue-600">{cat?.shortName}</span>
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            <span>{article.topicLabel}</span>
                            <span aria-hidden="true" className="mx-1.5">
                              ·
                            </span>
                            <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                          </div>
                          <h2 className="font-display text-lg font-bold text-zinc-950 group-hover:text-blue-600 transition-colors leading-snug mb-2.5">
                            {article.title}
                          </h2>
                          <p className="text-sm text-zinc-600 leading-relaxed mb-4">
                            {article.excerpt}
                          </p>
                        </div>
                        <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 group-hover:text-blue-600">
                          Read article
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </div>
                    </a>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
