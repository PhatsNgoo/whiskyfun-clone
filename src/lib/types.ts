export type ReviewOrigin = "remote" | "local" | "sample";

export type Review = {
  id: string;
  slug: string;
  title: string;
  link: string;
  sourceUrl?: string;
  imageUrl: string;
  imageUrls?: string[];
  excerpt: string;
  description?: string;
  date: string;
  displayDate: string;
  category: string;
  distillery: string;
  abv?: string;
  age?: string;
  score?: string;
  notes?: string;
  contentHtml?: string;
  origin: ReviewOrigin;
};

export type DistilleryItem = {
  name: string;
  slug: string;
  href?: string;
  count?: string;
};

export type HomeWidget = {
  title: string;
  items: Array<{
    label: string;
    href?: string;
  }>;
};

export type TopReviewItem = {
  title: string;
  slug: string;
  link: string;
  imageUrl: string;
  distillery: string;
  category: string;
  reviewCount: number;
  averageScore: number;
  bestScore: number;
  latestDate: string;
  displayDate: string;
};
