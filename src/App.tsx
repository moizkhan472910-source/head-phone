import { useCallback, useEffect, useState } from 'react';
import { ArticlePage } from './components/ArticlePage';
import { CategoryPage } from './components/CategoryPage';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomePage } from './components/HomePage';
import { SearchModal } from './components/SearchModal';
import {
  AboutPage,
  ContactPage,
  DisclaimerPage,
  PrivacyPolicyPage,
} from './components/StaticPages';
import { getArticleBySlug } from './data/articles';
import { getCategoryBySlug } from './data/categories';
import { AppRoute, CategorySlug } from './types/blog';
import {
  applyArticleSEO,
  applyCategorySEO,
  applyHomeSEO,
  applyStaticPageSEO,
} from './utils/seo';

function parsePath(pathname: string): AppRoute {
  const clean = pathname.replace(/\/+$/, '') || '/';

  if (clean === '/') return { type: 'home' };
  if (clean === '/articles') return { type: 'all-articles' };
  if (clean === '/about') return { type: 'about' };
  if (clean === '/contact') return { type: 'contact' };
  if (clean === '/privacy-policy') return { type: 'privacy' };
  if (clean === '/disclaimer') return { type: 'disclaimer' };

  if (clean.startsWith('/category/')) {
    const slug = clean.replace('/category/', '') as CategorySlug;
    if (getCategoryBySlug(slug)) {
      return { type: 'category', slug };
    }
  }

  if (clean.startsWith('/article/')) {
    const slug = clean.replace('/article/', '');
    if (getArticleBySlug(slug)) {
      return { type: 'article', slug };
    }
  }

  return { type: 'home' };
}

export default function App() {
  const [route, setRoute] = useState<AppRoute>(() =>
    parsePath(typeof window !== 'undefined' ? window.location.pathname : '/')
  );
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchSeed, setSearchSeed] = useState('');

  const navigate = useCallback((path: string) => {
    const nextRoute = parsePath(path);
    if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'auto' });
  }, []);

  useEffect(() => {
    const handlePopState = () => {
      setRoute(parsePath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  useEffect(() => {
    const handleShortcut = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener('keydown', handleShortcut);
    return () => window.removeEventListener('keydown', handleShortcut);
  }, []);

  useEffect(() => {
    if (route.type === 'home') {
      applyHomeSEO();
    } else if (route.type === 'category') {
      const cat = getCategoryBySlug(route.slug);
      if (cat) applyCategorySEO(cat);
    } else if (route.type === 'all-articles') {
      applyStaticPageSEO(
        'All Headphone Topics & Guides',
        'Browse all 44 educational headphone articles covering types, acoustic technology, features, guides, and sound science.',
        '/articles'
      );
    } else if (route.type === 'article') {
      const art = getArticleBySlug(route.slug);
      if (art) {
        const cat = getCategoryBySlug(art.category);
        applyArticleSEO(art, cat?.name || 'Headphone Knowledge');
      }
    } else if (route.type === 'about') {
      applyStaticPageSEO(
        'About Us',
        'Learn about Headphone Knowledge Hub, an independent, non-commercial publication dedicated to headphone education.',
        '/about'
      );
    } else if (route.type === 'contact') {
      applyStaticPageSEO(
        'Contact Us',
        'Reach the Headphone Knowledge Hub editorial team with topic suggestions or acoustic questions.',
        '/contact'
      );
    } else if (route.type === 'privacy') {
      applyStaticPageSEO(
        'Privacy Policy',
        'Read the Headphone Knowledge Hub privacy policy regarding zero commercial tracking and newsletter usage.',
        '/privacy-policy'
      );
    } else if (route.type === 'disclaimer') {
      applyStaticPageSEO(
        'Educational Disclaimer',
        'Read the Headphone Knowledge Hub informational and hearing-safety disclaimer.',
        '/disclaimer'
      );
    }
  }, [route]);

  const handleOpenSearchWithQuery = (query: string) => {
    setSearchSeed(query);
    setSearchOpen(true);
  };

  const activeArticle = route.type === 'article' ? getArticleBySlug(route.slug) : undefined;

  return (
    <div className="min-h-screen flex flex-col bg-white text-zinc-900">
      <Header
        route={route}
        onNavigate={navigate}
        onOpenSearch={() => {
          setSearchSeed('');
          setSearchOpen(true);
        }}
      />

      <main className="flex-1">
        {route.type === 'home' && (
          <HomePage
            onNavigate={navigate}
            onSearchWithQuery={handleOpenSearchWithQuery}
          />
        )}

        {route.type === 'category' && (
          <CategoryPage categorySlug={route.slug} onNavigate={navigate} />
        )}

        {route.type === 'all-articles' && (
          <CategoryPage showAllArticles onNavigate={navigate} />
        )}

        {route.type === 'article' && activeArticle && (
          <ArticlePage article={activeArticle} onNavigate={navigate} />
        )}

        {route.type === 'about' && <AboutPage onNavigate={navigate} />}
        {route.type === 'contact' && <ContactPage onNavigate={navigate} />}
        {route.type === 'privacy' && <PrivacyPolicyPage onNavigate={navigate} />}
        {route.type === 'disclaimer' && <DisclaimerPage onNavigate={navigate} />}
      </main>

      <Footer onNavigate={navigate} />

      <SearchModal
        isOpen={searchOpen}
        initialQuery={searchSeed}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />
    </div>
  );
}
