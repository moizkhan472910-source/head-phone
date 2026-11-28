import { FormEvent, useState } from 'react';
import { ArrowRight, Check, Search } from 'lucide-react';
import {
  ALL_ARTICLES,
  getArticlesByCategory,
  getFeaturedArticles,
  getLatestGuideArticles,
  getPopularTopicArticles,
} from '../data/articles';
import { CATEGORIES, IMAGES, getCategoryBySlug } from '../data/categories';
import { HEADPHONE_FACTS } from '../data/facts';
import { ResilientImage } from './ResilientImage';

interface HomePageProps {
  onNavigate: (path: string) => void;
  onSearchWithQuery: (query: string) => void;
}

export function HomePage({ onNavigate, onSearchWithQuery }: HomePageProps) {
  const [heroQuery, setHeroQuery] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterDone, setNewsletterDone] = useState(false);
  const [newsletterError, setNewsletterError] = useState('');

  const featured = getFeaturedArticles();
  const leadFeatured = featured[0];
  const secondaryFeatured = featured.slice(1, 4);
  const popularTopics = getPopularTopicArticles();
  const latestGuides = getLatestGuideArticles().slice(0, 6);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleHeroSearch = (e: FormEvent) => {
    e.preventDefault();
    onSearchWithQuery(heroQuery);
  };

  const handleNewsletterSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = newsletterEmail.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setNewsletterError('Please enter a valid email address.');
      return;
    }
    setNewsletterError('');
    setNewsletterDone(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* Hero Section */}
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs font-medium uppercase tracking-widest text-blue-400 mb-4">
                Independent Audio Encyclopedia · 44 Educational Guides
              </p>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.25rem] font-bold tracking-tight text-white leading-[1.08] mb-5">
                Explore the World of Headphones
              </h1>
              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl mb-8">
                Understand the acoustic engineering, wireless protocols, driver physics, and
                practical maintenance behind personal listening—explained clearly without commercial
                hype or bias.
              </p>

              <form onSubmit={handleHeroSearch} className="flex flex-col sm:flex-row gap-3 mb-6 max-w-xl">
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                  <label htmlFor="hero-search-input" className="sr-only">
                    Search headphone articles
                  </label>
                  <input
                    id="hero-search-input"
                    type="search"
                    value={heroQuery}
                    onChange={(e) => setHeroQuery(e.target.value)}
                    placeholder="Search ANC, open-back, impedance, codecs..."
                    className="w-full pl-10 pr-4 py-3 text-sm text-white bg-zinc-900 border border-zinc-700 rounded-lg placeholder:text-zinc-500 focus:outline-none focus:border-blue-500"
                  />
                </div>
                <button
                  type="submit"
                  className="px-5 py-3 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Search Topics
                </button>
              </form>

              <div className="flex flex-wrap items-center gap-6 text-sm">
                <a
                  href="#categories"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('categories')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="inline-flex items-center gap-2 font-medium text-zinc-200 hover:text-white transition-colors"
                >
                  <span>Browse 5 Categories</span>
                  <ArrowRight className="w-4 h-4" />
                </a>
                <a
                  href="/articles"
                  onClick={(e) => handleLink(e, '/articles')}
                  className="font-medium text-zinc-400 hover:text-white transition-colors"
                >
                  View Complete Index ({ALL_ARTICLES.length})
                </a>
              </div>
            </div>

            <div className="lg:col-span-6 flex">
              <div className="relative w-full rounded-xl overflow-hidden border border-zinc-800 bg-zinc-900 aspect-16/10 lg:aspect-auto lg:min-h-[380px]">
                <ResilientImage
                  src={IMAGES.hero}
                  alt="Matte black reference studio headphones on brushed dark aluminum with cool blue rim lighting"
                  priority
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/75 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-5 right-5 flex items-center justify-between text-xs text-zinc-300">
                  <span>Acoustic Transducers · Circumaural Reference</span>
                  <span className="font-mono tabular-nums text-zinc-400">20 Hz – 20 kHz</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Educational Articles (3-Tier Editorial Layout) */}
      <section className="py-16 sm:py-20 border-b border-zinc-200 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-blue-600 mb-2">
                Featured Reading
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                Featured Educational Articles
              </h2>
            </div>
            <a
              href="/articles"
              onClick={(e) => handleLink(e, '/articles')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0"
            >
              <span>All {ALL_ARTICLES.length} articles</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Lead Story */}
            {leadFeatured && (
              <article className="lg:col-span-7 group">
                <a
                  href={`/article/${leadFeatured.slug}`}
                  onClick={(e) => handleLink(e, `/article/${leadFeatured.slug}`)}
                  className="block rounded-xl overflow-hidden border border-zinc-200 bg-zinc-50 hover:border-zinc-300 transition-colors"
                >
                  <div className="aspect-16/10 overflow-hidden bg-zinc-900">
                    <ResilientImage
                      src={leadFeatured.image}
                      alt={leadFeatured.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 sm:p-8">
                    <div className="text-xs text-zinc-500 mb-2.5">
                      <span className="font-medium text-blue-600">
                        {getCategoryBySlug(leadFeatured.category)?.name}
                      </span>
                      <span aria-hidden="true" className="mx-2">
                        ·
                      </span>
                      <span className="tabular-nums">{leadFeatured.readTimeMinutes} min read</span>
                    </div>
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-zinc-950 group-hover:text-blue-600 transition-colors leading-snug mb-3">
                      {leadFeatured.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-600 leading-relaxed mb-4">
                      {leadFeatured.excerpt}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-950 group-hover:text-blue-600 transition-colors">
                      Read full guide
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </a>
              </article>
            )}

            {/* Secondary Featured Stack */}
            <div className="lg:col-span-5 divide-y divide-zinc-200 border border-zinc-200 rounded-xl bg-white">
              {secondaryFeatured.map((article) => {
                const cat = getCategoryBySlug(article.category);
                return (
                  <article key={article.slug} className="p-5 sm:p-6 group">
                    <a
                      href={`/article/${article.slug}`}
                      onClick={(e) => handleLink(e, `/article/${article.slug}`)}
                      className="block"
                    >
                      <div className="text-xs text-zinc-500 mb-1.5">
                        <span className="font-medium text-blue-600">{cat?.name}</span>
                        <span aria-hidden="true" className="mx-2">
                          ·
                        </span>
                        <span className="tabular-nums">{article.readTimeMinutes} min read</span>
                      </div>
                      <h3 className="font-display text-lg font-semibold text-zinc-950 group-hover:text-blue-600 transition-colors leading-snug mb-2">
                        {article.title}
                      </h3>
                      <p className="text-sm text-zinc-600 leading-relaxed line-clamp-2">
                        {article.excerpt}
                      </p>
                    </a>
                  </article>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Main Blog Categories */}
      <section id="categories" className="py-16 sm:py-20 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="text-xs font-medium uppercase tracking-widest text-blue-600 mb-2">
              Curriculum & Archive
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight mb-3">
              Explore by Knowledge Category
            </h2>
            <p className="text-sm sm:text-base text-zinc-600 leading-relaxed">
              Five structured reference sections covering every headphone form factor, internal
              technology, daily feature, care manual, and acoustic principle.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {CATEGORIES.map((category) => {
              const count = getArticlesByCategory(category.slug).length;
              return (
                <a
                  key={category.slug}
                  href={`/category/${category.slug}`}
                  onClick={(e) => handleLink(e, `/category/${category.slug}`)}
                  className="group flex flex-col bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 transition-colors"
                >
                  <div className="aspect-4/3 overflow-hidden bg-zinc-900">
                    <ResilientImage
                      src={category.image}
                      alt={category.imageAlt}
                      className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <div className="text-xs text-zinc-500 mb-2 tabular-nums">
                      {count} Educational Articles
                    </div>
                    <h3 className="font-display text-xl font-bold text-zinc-950 group-hover:text-blue-600 transition-colors mb-2">
                      {category.name}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed flex-1 mb-4">
                      {category.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 group-hover:text-blue-600 transition-colors">
                      Explore category
                      <ArrowRight className="w-4 h-4" />
                    </span>
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Popular Headphone Topics */}
      <section className="py-16 sm:py-20 bg-white border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-blue-600 mb-2">
                Essential Concepts
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                Popular Headphone Topics
              </h2>
            </div>
            <p className="text-sm text-zinc-600 max-w-md">
              Core concepts listeners explore most when comparing architectures, sound profiles,
              and technical terms.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {popularTopics.map((topic) => {
              const cat = getCategoryBySlug(topic.category);
              return (
                <a
                  key={topic.slug}
                  href={`/article/${topic.slug}`}
                  onClick={(e) => handleLink(e, `/article/${topic.slug}`)}
                  className="group p-5 border border-zinc-200 rounded-xl bg-white hover:border-blue-500 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-zinc-500 mb-1.5">
                      <span>{cat?.shortName}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="tabular-nums">{topic.readTimeMinutes} min</span>
                    </div>
                    <h3 className="font-display text-base font-semibold text-zinc-950 group-hover:text-blue-600 transition-colors mb-1.5">
                      {topic.topicLabel}
                    </h3>
                    <p className="text-sm text-zinc-600 line-clamp-2 leading-relaxed">
                      {topic.excerpt}
                    </p>
                  </div>
                  <div className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-blue-600">
                    <span>Read explanation</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </div>
                </a>
              );
            })}
          </div>
        </div>
      </section>

      {/* Latest Headphone Guides */}
      <section className="py-16 sm:py-20 bg-zinc-50 border-b border-zinc-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-xs font-medium uppercase tracking-widest text-blue-600 mb-2">
                Practical Reference
              </p>
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight">
                Latest Headphone Guides
              </h2>
            </div>
            <a
              href="/category/headphone-guides"
              onClick={(e) => handleLink(e, '/category/headphone-guides')}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 hover:text-blue-600 transition-colors whitespace-nowrap shrink-0"
            >
              <span>All practical guides</span>
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {latestGuides.map((guide) => (
              <article
                key={guide.slug}
                className="group bg-white border border-zinc-200 rounded-xl overflow-hidden hover:border-zinc-400 transition-colors"
              >
                <a
                  href={`/article/${guide.slug}`}
                  onClick={(e) => handleLink(e, `/article/${guide.slug}`)}
                  className="block h-full p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-zinc-500 mb-2 tabular-nums">
                      Guide · {guide.readTimeMinutes} min read · {guide.publishedDate}
                    </div>
                    <h3 className="font-display text-lg font-bold text-zinc-950 group-hover:text-blue-600 transition-colors leading-snug mb-2.5">
                      {guide.title}
                    </h3>
                    <p className="text-sm text-zinc-600 leading-relaxed mb-4">{guide.excerpt}</p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-900 group-hover:text-blue-600">
                    Open guide
                    <ArrowRight className="w-4 h-4" />
                  </span>
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Interesting Headphone Facts */}
      <section className="py-16 sm:py-20 bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-12">
            <p className="text-xs font-medium uppercase tracking-widest text-blue-400 mb-2">
              Audio Science & Milestones
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-white tracking-tight mb-3">
              Interesting Headphone Facts
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 leading-relaxed">
              Verified historical turning points and acoustic measurements that shaped how we listen
              today.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {HEADPHONE_FACTS.map((fact) => (
              <div
                key={fact.id}
                className="p-6 rounded-xl bg-zinc-900 border border-zinc-800 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-4 pb-4 mb-4 border-b border-zinc-800">
                    <span className="font-mono text-2xl font-semibold text-blue-400 tabular-nums">
                      {fact.number}
                    </span>
                    <span className="text-xs text-zinc-400 uppercase tracking-wider">
                      {fact.metricLabel}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-white mb-2">
                    {fact.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">{fact.detail}</p>
                </div>
                <div className="mt-5 pt-4 border-t border-zinc-800/80">
                  <a
                    href={`/article/${fact.relatedArticleSlug}`}
                    onClick={(e) => handleLink(e, `/article/${fact.relatedArticleSlug}`)}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-blue-400 hover:text-blue-300 transition-colors"
                  >
                    <span>Explore related article</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Free Educational Newsletter Section */}
      <section className="py-16 sm:py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-xs font-medium uppercase tracking-widest text-blue-600 mb-2">
            Free Educational Digest
          </p>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-zinc-950 tracking-tight mb-3">
            Stay Curious About Personal Audio
          </h2>
          <p className="text-sm sm:text-base text-zinc-600 max-w-xl mx-auto leading-relaxed mb-8">
            Get newly published acoustic explainers, maintenance checklists, and historical deep
            dives delivered cleanly to your inbox. Always free—no product promotions or ads.
          </p>

          {newsletterDone ? (
            <div className="inline-flex items-center gap-2.5 px-5 py-3.5 rounded-lg bg-zinc-50 border border-zinc-200 text-sm font-medium text-zinc-900">
              <Check className="w-4 h-4 text-blue-600" />
              <span>Thank you for subscribing to the Headphone Knowledge Hub digest.</span>
            </div>
          ) : (
            <form
              onSubmit={handleNewsletterSubmit}
              noValidate
              className="max-w-md mx-auto flex flex-col sm:flex-row gap-3"
            >
              <label htmlFor="home-newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="home-newsletter-email"
                type="email"
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder="Enter your email address"
                className="flex-1 px-4 py-3 text-sm text-zinc-900 bg-zinc-50 border border-zinc-300 rounded-lg placeholder:text-zinc-400 focus:outline-none focus:border-blue-600"
              />
              <button
                type="submit"
                className="px-6 py-3 text-sm font-medium text-white bg-zinc-950 hover:bg-blue-600 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                Subscribe Free
              </button>
            </form>
          )}
          {newsletterError && <p className="text-xs text-red-600 mt-2">{newsletterError}</p>}
        </div>
      </section>
    </div>
  );
}
