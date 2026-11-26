/**
 * Scalable insights/blog data module ready for future editorial articles.
 * Kept empty until original studio case notes and articles are authored.
 */
export interface InsightArticle {
  slug: string;
  title: string;
  category: string;
  publishedAt: string;
  readingTime: string;
  excerpt: string;
  body: string[];
}

export const INSIGHTS_ARTICLES: InsightArticle[] = [];
