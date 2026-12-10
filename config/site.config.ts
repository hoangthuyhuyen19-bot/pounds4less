/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Pounds 4 Less',

  description: 'Supermarket price comparisons, budget buying guides and money-saving tips from Pounds 4 Less.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://pounds4less.co.uk',

  contactEmail: 'contact@example.com',

  categories: [
    {
      id: 'category-1',
      name: 'Deal Comparisons',
      slug: 'deal-comparisons',
      description: 'Deal Comparisons articles and buying advice',
    },
    {
      id: 'category-2',
      name: 'Budget Buying Guides',
      slug: 'budget-buying-guides',
      description: 'Budget Buying Guides articles and buying advice',
    },
    {
      id: 'category-3',
      name: 'Money Saving Tips',
      slug: 'money-saving',
      description: 'Money Saving Tips articles and buying advice',
    },
    {
      id: 'category-4',
      name: 'Seasonal Deals',
      slug: 'seasonal-deals',
      description: 'Seasonal Deals articles and buying advice',
    },
    {
      id: 'category-5',
      name: 'Shopping Hacks',
      slug: 'shopping-hacks',
      description: 'Shopping Hacks articles and buying advice',
    },
  ],
};


/** 分类 slug → 展示名（文章卡片/标签等处避免直接显示 slug） */
export function categoryName(slug: string): string {
  const matched = siteConfig.categories.find(
    (c) => c.slug.toLowerCase() === String(slug).toLowerCase()
  );
  return matched ? matched.name : String(slug);
}
