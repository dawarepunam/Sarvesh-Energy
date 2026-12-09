export const CACHE_TAGS = {
  globalSettings: "strapi:global-setting",
  homePage: "strapi:home-page",
  company: "strapi:company",
  businessVerticals: "strapi:business-vertical",
  projects: "strapi:projects",
  technology: "strapi:technology",
  developmentProcess: "strapi:development-process",
  sustainability: "strapi:sustainability",
  futureGrowth: "strapi:future-growth",
  contact: "strapi:contact",
  careers: "strapi:careers",
  news: "strapi:news",
} as const;

export const STRAPI_MODEL_TO_TAGS: Record<string, string[]> = {
  "global-setting": [CACHE_TAGS.globalSettings],
  "home-page": [CACHE_TAGS.homePage],
  company: [CACHE_TAGS.company],
  "business-vertical": [CACHE_TAGS.businessVerticals],
  project: [CACHE_TAGS.projects, CACHE_TAGS.homePage],
  technology: [CACHE_TAGS.technology, CACHE_TAGS.homePage],
  "development-process": [CACHE_TAGS.developmentProcess],
  sustainability: [CACHE_TAGS.sustainability],
  "future-growth": [CACHE_TAGS.futureGrowth],
  contact: [CACHE_TAGS.contact],
  job: [CACHE_TAGS.careers],
  news: [CACHE_TAGS.news],
};
