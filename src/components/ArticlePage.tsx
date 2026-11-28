import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  Mail,
  Share2,
} from 'lucide-react';
import { getRelatedArticles } from '../data/articles';
import { getCategoryBySlug } from '../data/categories';
import { Article } from '../types/blog';
import { ResilientImage } from './ResilientImage';

interface ArticlePageProps {
  article: Article;
  onNavigate: (path: string) => void;
}

export function ArticlePage({ article, onNavigate }: ArticlePageProps) {
  const [readProgress, setReadProgress] = useState(0);
  const [copiedLink, setCopiedLink] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const category = getCategoryBySlug(article.category);
  const related = getRelatedArticles(article, 3);

  useEffect(() => {
    setOpenFaqIndex(0);
    setCopiedLink(false);

    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      if (docHeight <= 0) {
        setReadProgress(0);
        return;
      }
      const ratio = Math.min(1, Math.max(0, scrollTop / docHeight));
      setReadProgress(ratio);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [article.slug]);

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const shareUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}/article/${article.slug}`
      : `/article/${article.slug}`;

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2500);
    } catch {
      setCopiedLink(false);
    }
  };

  const encodedUrl = encodeURIComponent(shareUrl);
  const encodedTitle = encodeURIComponent(article.title);

  return (
    <article className="bg-white">
      {/* Reading Progress Bar (compositor scaleX) */}
      <div
        aria-hidden="true"
        className="fixed top-16 left-0 right-0 h-0.5 bg-zinc-200 z-30 pointer-events-none"
      >
        <div
          className="h-full bg-blue-600 origin-left transition-transform duration-75"
          style={{ transform: `scaleX(${readProgress})` }}
        />
      </div>

      {/* Article Header */}
      <header className="border-b border-zinc-200 bg-zinc-50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 sm:pt-12 sm:pb-12">
          <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-2 text-xs text-zinc-500 mb-6">
            <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-zinc-950">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            {category && (
              <>
                <a
                  href={`/category/${category.slug}`}
                  onClick={(e) => handleLink(e, `/category/${category.slug}`)}
                  className="hover:text-zinc-950"
                >
                  {category.name}
                </a>
                <ChevronRight className="w-3.5 h-3.5" />
              </>
            )}
            <span className="text-zinc-900 font-medium">{article.topicLabel}</span>
          </nav>

          <div className="text-xs text-zinc-600 mb-3">
            <span className="font-semibold text-blue-600">{category?.name}</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <span className="tabular-nums">{article.readTimeMinutes} min read</span>
            <span aria-hidden="true" className="mx-2">
              ·
            </span>
            <time dateTime={article.publishedDate} className="tabular-nums">
              Published {article.publishedDate}
            </time>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-bold text-zinc-950 tracking-tight leading-[1.12] mb-5">
            {article.title}
          </h1>

          <p className="text-base sm:text-lg text-zinc-700 leading-relaxed max-w-3xl mb-6">
            {article.intro}
          </p>

          {/* Social Sharing Row */}
          <div className="flex flex-wrap items-center gap-3 pt-4 border-t border-zinc-200">
            <span className="inline-flex items-center gap-1.5 text-xs font-medium text-zinc-500 mr-1">
              <Share2 className="w-3.5 h-3.5" />
              Share guide:
            </span>
            <button
              type="button"
              onClick={handleCopyLink}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-300 hover:border-zinc-500 rounded-lg transition-colors cursor-pointer"
            >
              {copiedLink ? (
                <>
                  <Check className="w-3.5 h-3.5 text-blue-600" />
                  <span className="text-blue-600">Link copied</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  <span>Copy link</span>
                </>
              )}
            </button>
            <a
              href={`https://twitter.com/intent/tweet?url=${encodedUrl}&text=${encodedTitle}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-300 hover:border-zinc-500 rounded-lg transition-colors"
            >
              Share on X
            </a>
            <a
              href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodedUrl}`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-300 hover:border-zinc-500 rounded-lg transition-colors"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:?subject=${encodedTitle}&body=${encodedUrl}`}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-zinc-700 bg-white border border-zinc-300 hover:border-zinc-500 rounded-lg transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>Email</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content Body */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14">
        {/* Hero Figure */}
        <figure className="mb-12">
          <div className="aspect-16/9 rounded-xl overflow-hidden border border-zinc-200 bg-zinc-900">
            <ResilientImage
              src={article.image}
              alt={article.imageAlt}
              priority
              className="w-full h-full object-cover"
            />
          </div>
          <figcaption className="text-xs text-zinc-500 italic mt-2.5">
            {article.imageCaption}
          </figcaption>
        </figure>

        {/* Asymmetric 2-column reading layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Primary Reading Column */}
          <div className="lg:col-span-8 max-w-prose">
            {/* Sections */}
            <div className="space-y-10">
              {article.sections.map((section) => (
                <section key={section.id} id={section.id} className="scroll-mt-24">
                  <h2 className="font-display text-2xl font-bold text-zinc-950 tracking-tight mb-4">
                    {section.heading}
                  </h2>
                  <div className="space-y-4 text-base text-zinc-700 leading-[1.75]">
                    {section.paragraphs.map((p, idx) => (
                      <p key={idx}>{p}</p>
                    ))}
                  </div>

                  {section.subheadings && section.subheadings.length > 0 && (
                    <div className="mt-6 space-y-6">
                      {section.subheadings.map((sub) => (
                        <div key={sub.title}>
                          <h3 className="font-display text-lg font-semibold text-zinc-950 mb-2">
                            {sub.title}
                          </h3>
                          <p className="text-base text-zinc-700 leading-[1.75]">{sub.body}</p>
                        </div>
                      ))}
                    </div>
                  )}
                </section>
              ))}
            </div>

            {/* Technical Explanation for Beginners */}
            <section
              id="beginner-explanation"
              className="mt-12 p-6 sm:p-7 rounded-xl border border-blue-200 bg-blue-50/50 scroll-mt-24"
            >
              <p className="text-xs font-semibold uppercase tracking-widest text-blue-700 mb-2">
                Technical Explanation for Beginners
              </p>
              <h2 className="font-display text-xl font-bold text-zinc-950 mb-3">
                In Plain Language
              </h2>
              <p className="text-base text-zinc-800 leading-relaxed">
                {article.beginnerExplanation}
              </p>
            </section>

            {/* Advantages and Disadvantages (when relevant) */}
            {article.prosAndCons && (
              <section id="pros-and-cons" className="mt-12 scroll-mt-24">
                <h2 className="font-display text-2xl font-bold text-zinc-950 tracking-tight mb-5">
                  Advantages and Disadvantages
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="p-6 rounded-xl border border-zinc-200 bg-zinc-50">
                    <h3 className="font-display text-base font-bold text-zinc-950 pb-3 mb-3 border-b border-zinc-200">
                      Advantages
                    </h3>
                    <ul className="space-y-2.5 text-sm text-zinc-700 leading-relaxed">
                      {article.prosAndCons.advantages.map((adv, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-blue-600 font-semibold mt-0.5">
                            +
                          </span>
                          <span>{adv}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-6 rounded-xl border border-zinc-200 bg-white">
                    <h3 className="font-display text-base font-bold text-zinc-950 pb-3 mb-3 border-b border-zinc-200">
                      Disadvantages
                    </h3>
                    <ul className="space-y-2.5 text-sm text-zinc-700 leading-relaxed">
                      {article.prosAndCons.disadvantages.map((dis, idx) => (
                        <li key={idx} className="flex items-start gap-2.5">
                          <span className="font-mono text-xs text-zinc-500 font-semibold mt-0.5">
                            −
                          </span>
                          <span>{dis}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </section>
            )}

            {/* Frequently Asked Questions */}
            <section id="faqs" className="mt-12 pt-10 border-t border-zinc-200 scroll-mt-24">
              <h2 className="font-display text-2xl font-bold text-zinc-950 tracking-tight mb-5">
                Frequently Asked Questions
              </h2>
              <div className="divide-y divide-zinc-200 border border-zinc-200 rounded-xl overflow-hidden">
                {article.faqs.map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div key={faq.question} className="bg-white">
                      <button
                        type="button"
                        aria-expanded={isOpen}
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 hover:bg-zinc-50 transition-colors cursor-pointer"
                      >
                        <h3 className="font-display text-base font-semibold text-zinc-950">
                          {faq.question}
                        </h3>
                        <ChevronDown
                          className={`w-4 h-4 text-zinc-500 shrink-0 transition-transform duration-150 ${
                            isOpen ? 'rotate-180' : ''
                          }`}
                        />
                      </button>
                      {isOpen && (
                        <div className="px-5 pb-5 text-sm sm:text-base text-zinc-700 leading-relaxed">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>

          {/* Right Sidebar: Technical Reference & Table of Contents */}
          <aside className="lg:col-span-4 space-y-6 lg:sticky lg:top-24">
            {article.technicalReference && article.technicalReference.length > 0 && (
              <div className="p-5 rounded-xl border border-zinc-200 bg-zinc-50">
                <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 pb-3 mb-3 border-b border-zinc-200">
                  Acoustic Reference
                </h2>
                <dl className="space-y-3">
                  {article.technicalReference.map((metric) => (
                    <div key={metric.label} className="flex flex-col gap-0.5">
                      <dt className="text-xs text-zinc-500">{metric.label}</dt>
                      <dd className="font-mono text-sm font-medium text-zinc-950 tabular-nums">
                        {metric.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div className="p-5 rounded-xl border border-zinc-200 bg-white">
              <h2 className="text-xs font-semibold uppercase tracking-widest text-zinc-500 pb-3 mb-3 border-b border-zinc-200">
                In This Article
              </h2>
              <nav aria-label="Table of contents" className="space-y-2 text-sm">
                {article.sections.map((section) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="block text-zinc-600 hover:text-blue-600 transition-colors leading-snug"
                  >
                    {section.heading}
                  </a>
                ))}
                <a
                  href="#beginner-explanation"
                  className="block text-zinc-600 hover:text-blue-600 transition-colors"
                >
                  Plain-Language Summary
                </a>
                {article.prosAndCons && (
                  <a
                    href="#pros-and-cons"
                    className="block text-zinc-600 hover:text-blue-600 transition-colors"
                  >
                    Advantages & Disadvantages
                  </a>
                )}
                <a
                  href="#faqs"
                  className="block text-zinc-600 hover:text-blue-600 transition-colors"
                >
                  Frequently Asked Questions
                </a>
              </nav>
            </div>

            {category && (
              <a
                href={`/category/${category.slug}`}
                onClick={(e) => handleLink(e, `/category/${category.slug}`)}
                className="inline-flex items-center gap-2 text-sm font-medium text-zinc-700 hover:text-blue-600 transition-colors"
              >
                <ArrowLeft className="w-4 h-4" />
                <span>Back to {category.name}</span>
              </a>
            )}
          </aside>
        </div>
      </div>

      {/* Related Informational Articles */}
      <section className="py-14 sm:py-16 bg-zinc-50 border-t border-zinc-200">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between mb-8">
            <h2 className="font-display text-2xl font-bold text-zinc-950 tracking-tight">
              Related Informational Articles
            </h2>
            <a
              href="/articles"
              onClick={(e) => handleLink(e, '/articles')}
              className="text-sm font-medium text-blue-600 hover:text-blue-700"
            >
              Explore all topics
            </a>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((rel) => {
              const relCat = getCategoryBySlug(rel.category);
              return (
                <a
                  key={rel.slug}
                  href={`/article/${rel.slug}`}
                  onClick={(e) => handleLink(e, `/article/${rel.slug}`)}
                  className="group p-5 rounded-xl border border-zinc-200 bg-white hover:border-zinc-400 transition-colors flex flex-col justify-between"
                >
                  <div>
                    <div className="text-xs text-zinc-500 mb-2">
                      <span className="font-medium text-blue-600">{relCat?.shortName}</span>
                      <span aria-hidden="true" className="mx-1.5">
                        ·
                      </span>
                      <span className="tabular-nums">{rel.readTimeMinutes} min</span>
                    </div>
                    <h3 className="font-display text-base font-bold text-zinc-950 group-hover:text-blue-600 transition-colors leading-snug mb-2">
                      {rel.title}
                    </h3>
                    <p className="text-xs text-zinc-600 line-clamp-2 leading-relaxed">
                      {rel.excerpt}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-medium text-zinc-900 group-hover:text-blue-600">
                    Read article
                    <ArrowRight className="w-3.5 h-3.5" />
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
}
