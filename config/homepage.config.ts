/**
 * Homepage configuration (generated per site)
 */
export const homepageConfig = {
  modules: {
    hero: true,
    featured: true,
    destinations: true,
    timeline: true,
    guides: true,
    latest: true,
    newsletter: true,
  },

  limits: {
    hero: 3,
    featured: 3,
    destinations: 6,
    guides: 4,
    itineraries: 6,
    latest: 9,
    timelineItems: 7,
  },

  categoryMapping: {
    destinations: ["deal","comparison"],
    guides: ["budget","buying","money-saving"],
  },

  autoDetection: {
    itineraryKeywords: ['itinerary', 'day trip', 'plan', 'checklist'],
    priceKeywords: ['price', 'deal', 'comparison', 'tracker'],
    guideKeywords: ['guide', 'how to', 'tips', 'tutorial'],
  },

  copy: {
    heroSubtitle: 'Pay Less, Get More',
    heroFallbackDescription: 'Price comparisons and budget buying guides for everyday shopping.',
    heroCtaText: 'Compare Now',

    featuredEyebrow: 'Value',
    featuredTitle: 'This Week’s Best Value',

    destinationsEyebrow: 'Compared',
    destinationsTitle: 'Deal Comparisons',
    destinationsSubtitle: 'Prices compared so you don’t have to',

    guidesEyebrow: 'Save',
    guidesTitle: 'Budget Buying Guides',

    latestEyebrow: 'Fresh',
    latestTitle: 'Latest Savings',

    emptyStateTitle: 'Counting The Pennies',
    emptyStateDescription: 'Fresh price comparisons are at the checkout.',

    newsletterTitle: 'Save Every Week',
    newsletterDescription: 'Price drops and budget picks in your inbox',
  },
};
