import { FormEvent, useState } from 'react';
import { ArrowRight, Check, ChevronRight } from 'lucide-react';
import { CATEGORIES, IMAGES } from '../data/categories';
import { ResilientImage } from './ResilientImage';

interface StaticPageProps {
  onNavigate: (path: string) => void;
}

export function AboutPage({ onNavigate }: StaticPageProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
            <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-200">About Us</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight mb-4">
            About Headphone Knowledge Hub
          </h1>
          <p className="text-base sm:text-lg text-zinc-300 leading-relaxed">
            An independent, strictly non-commercial educational publication helping curious
            listeners understand how headphones work, why they sound the way they do, and how to
            care for them.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-10">
        <div className="aspect-16/9 rounded-xl overflow-hidden border border-zinc-200">
          <ResilientImage
            src={IMAGES.history}
            alt="Historical and contemporary studio headphones illustrating decades of audio engineering"
            priority
            className="w-full h-full object-cover"
          />
        </div>

        <div className="space-y-6 text-base text-zinc-700 leading-[1.75] max-w-prose">
          <h2 className="font-display text-2xl font-bold text-zinc-950">
            Our Educational Mission
          </h2>
          <p>
            Most websites covering headphones focus on product promotions, affiliate links, or
            rapid sales lists. Headphone Knowledge Hub exists for a completely different purpose:
            pure audio education. Whether you are learning why open-back headphones create wider
            soundstages or trying to decode Ohms and dB/mW on a specification sheet, our guides are
            written to clarify complex acoustic physics in plain language.
          </p>

          <h2 className="font-display text-2xl font-bold text-zinc-950 pt-2">
            Zero Commercial Bias
          </h2>
          <p>
            We do not sell headphones, publish pricing tables, host shopping carts, or accept
            sponsored placements. Every explanation—from Active Noise Cancellation to Bluetooth
            codecs and lithium-ion battery care—is grounded in physics, electrical engineering, and
            verifiable industry standards.
          </p>

          <h2 className="font-display text-2xl font-bold text-zinc-950 pt-2">
            Five Pillars of Coverage
          </h2>
          <ul className="space-y-3 text-sm sm:text-base">
            {CATEGORIES.map((cat) => (
              <li key={cat.slug}>
                <a
                  href={`/category/${cat.slug}`}
                  onClick={(e) => handleLink(e, `/category/${cat.slug}`)}
                  className="font-semibold text-blue-600 hover:text-blue-700"
                >
                  {cat.name}
                </a>{' '}
                — {cat.description}
              </li>
            ))}
          </ul>
        </div>
      </section>
    </div>
  );
}

export function ContactPage({ onNavigate }: StaticPageProps) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Suggest an Educational Topic');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || !message.trim()) {
      setError('Please complete your name, a valid email address, and your message.');
      return;
    }
    setError('');
    setSubmitted(true);
  };

  return (
    <div className="bg-white">
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
            <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-200">Contact Us</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight mb-3">
            Contact Editorial Team
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed max-w-2xl">
            Have a question about an acoustic concept, want to suggest a new headphone guide, or
            spotted a technical detail we can clarify? Send our editorial team a note online.
          </p>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            {submitted ? (
              <div className="p-8 rounded-xl border border-blue-200 bg-blue-50/50 space-y-3">
                <div className="inline-flex items-center gap-2 text-blue-700 font-semibold text-base">
                  <Check className="w-5 h-5" />
                  <span>Message Received</span>
                </div>
                <p className="text-sm sm:text-base text-zinc-700 leading-relaxed">
                  Thank you, {name}. Our editorial team has logged your note regarding “{topic}”
                  and appreciates your contribution to Headphone Knowledge Hub.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSubmitted(false);
                    setName('');
                    setEmail('');
                    setMessage('');
                  }}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-blue-600 hover:text-blue-700 pt-2 cursor-pointer"
                >
                  <span>Send another inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-zinc-900 mb-1.5">
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-zinc-900 mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full px-4 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>

                <div>
                  <label htmlFor="contact-topic" className="block text-sm font-medium text-zinc-900 mb-1.5">
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value)}
                    className="w-full px-4 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-blue-600"
                  >
                    <option value="Suggest an Educational Topic">Suggest an Educational Topic</option>
                    <option value="Technical Question or Correction">Technical Question or Correction</option>
                    <option value="Accessibility Feedback">Accessibility Feedback</option>
                    <option value="General Editorial Inquiry">General Editorial Inquiry</option>
                  </select>
                </div>

                <div>
                  <label htmlFor="contact-message" className="block text-sm font-medium text-zinc-900 mb-1.5">
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Share your headphone question, topic request, or editorial feedback..."
                    className="w-full px-4 py-2.5 text-sm bg-white border border-zinc-300 rounded-lg focus:outline-none focus:border-blue-600"
                  />
                </div>

                {error && <p className="text-sm text-red-600">{error}</p>}

                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-medium text-white bg-zinc-950 hover:bg-blue-600 rounded-lg transition-colors cursor-pointer"
                >
                  Send Message
                </button>
              </form>
            )}
          </div>

          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 rounded-xl border border-zinc-200 bg-zinc-50 space-y-3">
              <h2 className="font-display text-lg font-bold text-zinc-950">
                Editorial Correspondence Only
              </h2>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Headphone Knowledge Hub operates exclusively as an online educational resource. We do
                not operate physical retail storefronts, repair depots, or product sales desks.
              </p>
              <p className="text-sm text-zinc-600 leading-relaxed">
                Direct digital contact:{' '}
                <span className="font-mono text-xs text-zinc-900">
                  editorial@headphoneknowledgehub.example
                </span>
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export function PrivacyPolicyPage({ onNavigate }: StaticPageProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
            <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-200">Privacy Policy</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Privacy Policy
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-base text-zinc-700 leading-[1.75]">
        <p className="text-sm text-zinc-500">Last updated: November 2026</p>
        <h2 className="font-display text-2xl font-bold text-zinc-950">
          1. Minimal Data Collection
        </h2>
        <p>
          Headphone Knowledge Hub is a free educational publication. You can browse all 44
          articles, guides, and technical explanations without creating an account, signing in, or
          providing personal details.
        </p>

        <h2 className="font-display text-2xl font-bold text-zinc-950">
          2. Newsletter and Contact Forms
        </h2>
        <p>
          When you voluntarily submit your email address through the free newsletter digest or send
          a question through the Contact Us form, that information is used solely to deliver
          requested educational updates or respond to your inquiry. We never sell, rent, or trade
          reader information with advertisers, retailers, or third-party data brokers.
        </p>

        <h2 className="font-display text-2xl font-bold text-zinc-950">
          3. No Commercial Tracking or Affiliate Pixels
        </h2>
        <p>
          Because we carry no shopping carts, advertisements, or affiliate links, Headphone
          Knowledge Hub does not embed third-party retail tracking cookies or behavioral ad-targeting
          profiles.
        </p>
      </section>
    </div>
  );
}

export function DisclaimerPage({ onNavigate }: StaticPageProps) {
  const handleLink = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    onNavigate(path);
  };

  return (
    <div className="bg-white">
      <section className="bg-zinc-950 text-white border-b border-zinc-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-zinc-400 mb-6">
            <a href="/" onClick={(e) => handleLink(e, '/')} className="hover:text-white">
              Home
            </a>
            <ChevronRight className="w-3.5 h-3.5" />
            <span className="text-zinc-200">Disclaimer</span>
          </nav>
          <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight">
            Educational Disclaimer
          </h1>
        </div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-6 text-base text-zinc-700 leading-[1.75]">
        <h2 className="font-display text-2xl font-bold text-zinc-950">
          Purely Informational Content
        </h2>
        <p>
          All articles, technical definitions, historical overviews, and maintenance checklists on
          Headphone Knowledge Hub are published strictly for general educational and informational
          purposes. We do not sell hardware, endorse commercial retailers, or provide purchasing
          transactions.
        </p>

        <h2 className="font-display text-2xl font-bold text-zinc-950">
          Hearing Health & Medical Notice
        </h2>
        <p>
          Discussions of safe decibel thresholds (such as 85 dBA guidelines), ear canal hygiene, or
          bone conduction hearing pathways are general acoustic science references and do not
          constitute medical advice, diagnosis, or audiological treatment. Always consult a licensed
          audiologist or physician regarding hearing loss, ear pain, or tinnitus.
        </p>

        <h2 className="font-display text-2xl font-bold text-zinc-950">
          Hardware Care & Warranty Care
        </h2>
        <p>
          Maintenance and cleaning instructions describe standard non-abrasive practices. Always
          follow specific manufacturer care manuals when cleaning coated earpads, acoustic meshes,
          or water-resistant seals so you do not inadvertently void device protections.
        </p>
      </section>
    </div>
  );
}
