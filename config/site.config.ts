/**
 * 网站配置（由 new-site.mjs 生成，可随时手动调整）
 */

import { SiteConfig } from '@/types/article';

export const siteConfig: SiteConfig = {
  name: 'Pounds 4 Less',

  description: 'Supermarket price comparisons, budget buying guides and money-saving tips from Pounds 4 Less.',

  url: process.env.NEXT_PUBLIC_SITE_URL || 'https://pounds4less.co.uk',

  contactEmail: 'info@pounds4less.co.uk',

  categories: [
    {
      id: 'category-1',
      name: 'Deal Comparisons',
      slug: 'deal-comparisons',
      description: 'Supermarket prices and deals compared properly',
    },
    {
      id: 'category-2',
      name: 'Budget Buying Guides',
      slug: 'budget-buying-guides',
      description: 'Buying well on a tight budget',
    },
    {
      id: 'category-3',
      name: 'Best Budget Picks',
      slug: 'best-budget-picks',
      description: 'Cheapest options that are actually good',
    },
    {
      id: 'category-4',
      name: 'Money Saving',
      slug: 'money-saving',
      description: 'Household savings without the gimmicks',
    },
    {
      id: 'category-5',
      name: 'Smart Shopping',
      slug: 'shopping-hacks',
      description: 'Shopping tactics that hold up',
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
