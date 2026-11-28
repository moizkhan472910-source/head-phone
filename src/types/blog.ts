export type CategorySlug =
  | 'types-of-headphones'
  | 'headphone-technology'
  | 'headphone-features'
  | 'headphone-guides'
  | 'educational-articles';

export interface CategoryInfo {
  slug: CategorySlug;
  name: string;
  shortName: string;
  description: string;
  longDescription: string;
  image: string;
  imageAlt: string;
}

export interface ArticleSubheading {
  title: string;
  body: string;
}

export interface ArticleSection {
  id: string;
  heading: string;
  paragraphs: string[];
  subheadings?: ArticleSubheading[];
}

export interface ProsCons {
  advantages: string[];
  disadvantages: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface AcousticSpecMetric {
  label: string;
  value: string;
}

export interface Article {
  slug: string;
  title: string;
  topicLabel: string;
  category: CategorySlug;
  excerpt: string;
  intro: string;
  image: string;
  imageAlt: string;
  imageCaption: string;
  readTimeMinutes: number;
  publishedDate: string;
  featured?: boolean;
  popularTopic?: boolean;
  latestGuide?: boolean;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  sections: ArticleSection[];
  beginnerExplanation: string;
  prosAndCons?: ProsCons;
  technicalReference?: AcousticSpecMetric[];
  faqs: FAQItem[];
  relatedSlugs: string[];
}

export interface HeadphoneFact {
  id: string;
  number: string;
  metricLabel: string;
  title: string;
  detail: string;
  relatedArticleSlug: string;
}

export type AppRoute =
  | { type: 'home' }
  | { type: 'category'; slug: CategorySlug }
  | { type: 'article'; slug: string }
  | { type: 'about' }
  | { type: 'contact' }
  | { type: 'privacy' }
  | { type: 'disclaimer' }
  | { type: 'all-articles' };
