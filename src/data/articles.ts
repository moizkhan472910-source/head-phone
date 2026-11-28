import { Article, CategorySlug } from '../types/blog';
import { ARTICLES_PART_1 } from './articles_part1';
import { ARTICLES_PART_2 } from './articles_part2';
import { ARTICLES_PART_3 } from './articles_part3';

export const ALL_ARTICLES: Article[] = [
  ...ARTICLES_PART_1,
  ...ARTICLES_PART_2,
  ...ARTICLES_PART_3,
];

export function getArticleBySlug(slug: string): Article | undefined {
  return ALL_ARTICLES.find((article) => article.slug === slug);
}

export function getArticlesByCategory(category: CategorySlug): Article[] {
  return ALL_ARTICLES.filter((article) => article.category === category);
}

export function getFeaturedArticles(): Article[] {
  return ALL_ARTICLES.filter((article) => article.featured);
}

export function getPopularTopicArticles(): Article[] {
  return ALL_ARTICLES.filter((article) => article.popularTopic);
}

export function getLatestGuideArticles(): Article[] {
  return ALL_ARTICLES.filter((article) => article.latestGuide);
}

export function getRelatedArticles(article: Article, limit = 3): Article[] {
  const explicit = article.relatedSlugs
    .map((slug) => getArticleBySlug(slug))
    .filter((item): item is Article => Boolean(item));

  if (explicit.length >= limit) {
    return explicit.slice(0, limit);
  }

  const sameCategoryFallback = ALL_ARTICLES.filter(
    (item) =>
      item.slug !== article.slug &&
      item.category === article.category &&
      !explicit.some((e) => e.slug === item.slug)
  );

  return [...explicit, ...sameCategoryFallback].slice(0, limit);
}

export function searchArticles(query: string): Article[] {
  const normalized = query.trim().toLowerCase();
  if (!normalized) {
    return ALL_ARTICLES;
  }

  return ALL_ARTICLES.filter((article) => {
    const haystack = [
      article.title,
      article.topicLabel,
      article.excerpt,
      article.intro,
      article.beginnerExplanation,
      ...article.keywords,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalized);
  });
}
