import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { CATEGORIES } from '../data/categories';
import { AppRoute } from '../types/blog';

interface HeaderProps {
  route: AppRoute;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export function Header({ route, onNavigate, onOpenSearch }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-zinc-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick(e, '/')}
          className="font-display text-lg font-bold tracking-tight text-zinc-950 whitespace-nowrap shrink-0 hover:text-blue-600 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded"
        >
          Headphone Knowledge Hub
        </a>

        {/* Zone 2: 5 concise single-line category links */}
        <nav
          aria-label="Primary categories"
          className="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-600"
        >
          {CATEGORIES.map((category) => {
            const isActive = route.type === 'category' && route.slug === category.slug;
            return (
              <a
                key={category.slug}
                href={`/category/${category.slug}`}
                onClick={(e) => handleLinkClick(e, `/category/${category.slug}`)}
                className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 rounded-sm ${
                  isActive
                    ? 'text-zinc-950 border-blue-600'
                    : 'border-transparent hover:text-zinc-950 hover:border-zinc-300'
                }`}
              >
                {category.shortName}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: 1 primary action (Search) + mobile menu toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Search articles"
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white bg-zinc-950 hover:bg-blue-600 rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 cursor-pointer"
          >
            <Search className="w-4 h-4 shrink-0" />
            <span>Search</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 rounded-lg transition-colors cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <nav
          aria-label="Mobile navigation"
          className="lg:hidden border-t border-zinc-200 bg-white px-4 py-4 space-y-1"
        >
          <a
            href="/"
            onClick={(e) => handleLinkClick(e, '/')}
            className="block px-3 py-2.5 text-sm font-medium text-zinc-900 hover:bg-zinc-100 rounded-lg"
          >
            Home
          </a>
          {CATEGORIES.map((category) => (
            <a
              key={category.slug}
              href={`/category/${category.slug}`}
              onClick={(e) => handleLinkClick(e, `/category/${category.slug}`)}
              className="block px-3 py-2.5 text-sm font-medium text-zinc-700 hover:text-zinc-950 hover:bg-zinc-100 rounded-lg"
            >
              {category.name}
            </a>
          ))}
          <div className="pt-2 mt-2 border-t border-zinc-200 grid grid-cols-2 gap-1">
            <a
              href="/articles"
              onClick={(e) => handleLinkClick(e, '/articles')}
              className="px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              All 44 Articles
            </a>
            <a
              href="/about"
              onClick={(e) => handleLinkClick(e, '/about')}
              className="px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              About Us
            </a>
            <a
              href="/contact"
              onClick={(e) => handleLinkClick(e, '/contact')}
              className="px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              Contact Us
            </a>
            <a
              href="/disclaimer"
              onClick={(e) => handleLinkClick(e, '/disclaimer')}
              className="px-3 py-2 text-xs font-medium text-zinc-600 hover:text-zinc-950"
            >
              Disclaimer
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}