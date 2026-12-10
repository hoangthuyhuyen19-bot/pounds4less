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
  ],
};
