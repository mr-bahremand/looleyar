export type SeoField = {
  title: string;
  description: string;
  keywords: string[];
};

export type FAQ = {
  question: string;
  answer: string;
};

export type City = {
  slug: string;
  name: string;
  province: string;
  latitude: number;
  longitude: number;
  streets: string[];
  nearbySlugs: string[];
  populationLabel: string;
  intro: string;
  description: string;
  seo: SeoField;
};

export type Service = {
  slug: string;
  name: string;
  shortName: string;
  icon: string;
  description: string;
  benefits: string[];
  seo: SeoField;
  faqs: FAQ[];
};

export type LocalService = {
  city: City;
  service: Service;
  path: string;
  h1: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  intro: string;
  introParagraphs: string[];
  benefits: { title: string; body: string }[];
  faqs: FAQ[];
  responseTime: string;
  guarantee: string;
};

export type Review = {
  name: string;
  citySlug: string;
  rating: number;
  text: string;
  date: string;
  serviceSlug?: string;
};

export type ArticleCategory = {
  slug: string;
  name: string;
  description: string;
};

export type Article = {
  slug: string;
  title: string;
  excerpt: string;
  body: string[];
  categorySlug: string;
  author: string;
  date: string;
  tags: string[];
  cover?: string;
  featured?: boolean;
};

export type MenuLink = {
  label: string;
  href: string;
};

export type Menus = {
  primary: MenuLink[];
  services: MenuLink[];
  footer: MenuLink[];
};
