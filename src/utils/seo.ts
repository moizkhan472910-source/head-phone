import { Article, CategoryInfo } from '../types/blog';

const SITE_NAME = 'Headphone Knowledge Hub';

function upsertMetaTag(
  selector: string,
  attrName: 'name' | 'property',
  attrValue: string,
  content: string
) {
  let el = document.querySelector<HTMLMetaElement>(selector);
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attrName, attrValue);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonical(url: string) {
  let link = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setStructuredData(data: Record<string, unknown>) {
  let script = document.getElementById('structured-data') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'structured-data';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(data);
}

export function applyHomeSEO() {
  const title = 'Headphone Knowledge Hub – Explore the World of Headphones';
  const description =
    'Explore clear, factual guides on headphone types, active noise cancellation, acoustic drivers, audio codecs, specifications, maintenance, and sound science.';
  const currentUrl = window.location.origin + '/';

  document.title = title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', description);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertCanonical(currentUrl);

  setStructuredData({
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: SITE_NAME,
    url: currentUrl,
    description,
    inLanguage: 'en',
  });
}

export function applyCategorySEO(category: CategoryInfo) {
  const title = `${category.name} – ${SITE_NAME}`;
  const description = category.description;
  const currentUrl = window.location.origin + `/category/${category.slug}`;

  document.title = title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', description);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertCanonical(currentUrl);

  setStructuredData({
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: category.name,
    description: category.longDescription,
    url: currentUrl,
    isPartOf: {
      '@type': 'WebSite',
      name: SITE_NAME,
      url: window.location.origin,
    },
  });
}

export function applyArticleSEO(article: Article, categoryName: string) {
  const title = `${article.metaTitle} – ${SITE_NAME}`;
  const description = article.metaDescription;
  const currentUrl = window.location.origin + `/article/${article.slug}`;

  document.title = title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', description);
  upsertMetaTag('meta[name="keywords"]', 'name', 'keywords', article.keywords.join(', '));
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', 'article');
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertCanonical(currentUrl);

  setStructuredData({
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        headline: article.title,
        description: article.metaDescription,
        datePublished: article.publishedDate,
        dateModified: article.publishedDate,
        articleSection: categoryName,
        keywords: article.keywords.join(', '),
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': currentUrl,
        },
        publisher: {
          '@type': 'Organization',
          name: SITE_NAME,
        },
      },
      {
        '@type': 'FAQPage',
        mainEntity: article.faqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: {
            '@type': 'Answer',
            text: faq.answer,
          },
        })),
      },
    ],
  });
}

export function applyStaticPageSEO(pageTitle: string, description: string, path: string) {
  const title = `${pageTitle} – ${SITE_NAME}`;
  const currentUrl = window.location.origin + path;

  document.title = title;
  upsertMetaTag('meta[name="description"]', 'name', 'description', description);
  upsertMetaTag('meta[property="og:title"]', 'property', 'og:title', title);
  upsertMetaTag('meta[property="og:description"]', 'property', 'og:description', description);
  upsertMetaTag('meta[property="og:type"]', 'property', 'og:type', 'website');
  upsertMetaTag('meta[property="og:url"]', 'property', 'og:url', currentUrl);
  upsertMetaTag('meta[name="twitter:title"]', 'name', 'twitter:title', title);
  upsertMetaTag('meta[name="twitter:description"]', 'name', 'twitter:description', description);
  upsertCanonical(currentUrl);

  setStructuredData({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: pageTitle,
    description,
    url: currentUrl,
  });
}
