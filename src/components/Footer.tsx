import { FormEvent, useState } from 'react';
import { Check } from 'lucide-react';
import { CATEGORIES } from '../data/categories';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    setErrorMsg('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-zinc-950 text-zinc-300 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-12 border-b border-zinc-800">
          {/* Editorial Mission */}
          <div className="lg:col-span-4 space-y-4">
            <a
              href="/"
              onClick={(e) => handleLink(e, '/')}
              className="font-display text-lg font-bold text-white tracking-tight inline-block"
            >
              Headphone Knowledge Hub
            </a>
            <p className="text-sm text-zinc-400 leading-relaxed max-w-sm">
              An independent educational resource dedicated strictly to headphone engineering,
              acoustic science, listening guides, and audio history. No product sales, no pricing,
              and no commercial sponsorships.
            </p>
          </div>

          {/* Categories */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Categories
            </h2>
            <ul className="space-y-2.5 text-sm">
              {CATEGORIES.map((category) => (
                <li key={category.slug}>
                  <a
                    href={`/category/${category.slug}`}
                    onClick={(e) => handleLink(e, `/category/${category.slug}`)}
                    className="text-zinc-300 hover:text-white transition-colors"
                  >
                    {category.name}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/articles"
                  onClick={(e) => handleLink(e, '/articles')}
                  className="text-blue-400 hover:text-blue-300 transition-colors"
                >
                  Browse All 44 Topics
                </a>
              </li>
            </ul>
          </div>

          {/* Publication Pages */}
          <div className="lg:col-span-2 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Publication
            </h2>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="/about"
                  onClick={(e) => handleLink(e, '/about')}
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  About Us
                </a>
              </li>
              <li>
                <a
                  href="/contact"
                  onClick={(e) => handleLink(e, '/contact')}
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  Contact Us
                </a>
              </li>
              <li>
                <a
                  href="/privacy-policy"
                  onClick={(e) => handleLink(e, '/privacy-policy')}
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  Privacy Policy
                </a>
              </li>
              <li>
                <a
                  href="/disclaimer"
                  onClick={(e) => handleLink(e, '/disclaimer')}
                  className="text-zinc-300 hover:text-white transition-colors"
                >
                  Disclaimer
                </a>
              </li>
            </ul>
          </div>

          {/* Free Informational Newsletter */}
          <div className="lg:col-span-3 space-y-3">
            <h2 className="text-xs font-semibold uppercase tracking-wider text-zinc-400">
              Free Audio Digest
            </h2>
            <p className="text-sm text-zinc-400 leading-relaxed">
              Receive occasional educational articles on acoustic science and headphone care. Free
              forever.
            </p>
            {subscribed ? (
              <div className="flex items-center gap-2 text-sm text-blue-300 bg-zinc-900 border border-zinc-800 rounded-lg px-4 py-3">
                <Check className="w-4 h-4 shrink-0" />
                <span>Subscribed to the free educational digest.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-2">
                <div className="flex flex-col sm:flex-row lg:flex-col gap-2">
                  <label htmlFor="footer-newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="footer-newsletter-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-3.5 py-2.5 text-sm text-white bg-zinc-900 border border-zinc-700 rounded-lg placeholder:text-zinc-500 focus:outline-none focus:border-blue-500"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 text-sm font-medium text-white bg-blue-600 hover:bg-blue-500 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Subscribe Free
                  </button>
                </div>
                {errorMsg && <p className="text-xs text-red-400">{errorMsg}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} Headphone Knowledge Hub. Purely educational audio publication.</p>
          <p>No commercial affiliations, pricing, or shopping links.</p>
        </div>
      </div>
    </footer>
  );
}
