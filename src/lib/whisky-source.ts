import snapshot from "@/data/whiskynotes-snapshot.json";

import type { DistilleryItem, HomeWidget, Review } from "@/lib/types";

type SnapshotShape = {
  site: {
    title: string;
    description: string;
    logoUrl: string;
    stylesheets: string[];
  };
  homepage: {
    featuredSlug: string;
    widgets: HomeWidget[];
    stats: {
      articleCount: string;
      reviewCount: string;
      importedReviewCount: number;
    };
  };
  distilleryPage: {
    contentHtml: string;
    items: DistilleryItem[];
  };
  reviews: Array<Omit<Review, "link"> & { sourceUrl?: string }>;
};

const data = snapshot as unknown as SnapshotShape;

export const SITE_URL = "";
export const LOGO_URL = data.site.logoUrl;
export const siteTitle = data.site.title;
export const siteDescription = data.site.description;
export const localStylesheets = data.site.stylesheets;

export const mainMenu = [
  {
    label: "Whisky reviews",
    href: "/",
  },
  {
    label: "By distillery",
    href: "/whisky-reviews-by-distillery",
    children: [
      "Ardbeg",
      "BenRiach",
      "Bowmore",
      "Bruichladdich",
      "Bunnahabhain",
      "Caol Ila",
      "Clynelish",
      "GlenDronach",
      "Glenfarclas",
      "Highland Park",
      "Lagavulin",
      "Laphroaig",
      "Port Ellen",
      "Springbank",
      "* Blends",
      "* Ireland",
      "* Japan",
      "* USA",
      "* Undisclosed",
      "* World",
    ],
  },
  {
    label: "Top 30 review",
    href: "/top-30-review",
  },
  {
    label: "Write Review",
    href: "/upload",
  },
];

function normalizeDistillerySlug(input: string) {
  return input
    .replace(/^\*\s*/, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}

function toInternalReview(review: Omit<Review, "link"> & { sourceUrl?: string }): Review {
  return {
    ...review,
    link: `/reviews/${review.slug}`,
    contentHtml: review.contentHtml
      ?.replace(/<picture[\s\S]*?<\/picture>/g, "")
      .replace(/<img[^>]*>/g, "")
      .replace(/<source[^>]*>/g, "")
      .replace(/<noscript[\s\S]*?<\/noscript>/g, ""),
  };
}

function internalizeWidgets(widgets: HomeWidget[]) {
  const slugBySource = new Map(
    data.reviews
      .filter((review) => review.sourceUrl)
      .map((review) => [review.sourceUrl as string, `/reviews/${review.slug}`]),
  );

  return widgets.map((widget) => ({
    ...widget,
    items: widget.items.map((item) => ({
      label: item.label,
      href: item.href && slugBySource.has(item.href) ? slugBySource.get(item.href) : undefined,
    })),
  }));
}

export function getRemoteReviews(): Review[] {
  return data.reviews.map(toInternalReview);
}

export function getReviewBySlugFromSnapshot(slug: string): Review | undefined {
  const review = data.reviews.find((item) => item.slug === slug);
  return review ? toInternalReview(review) : undefined;
}

export function getRemoteHomepageData(): {
  featured: Review;
  reviews: Review[];
  widgets: HomeWidget[];
  stats: {
    articleCount: string;
    reviewCount: string;
    importedReviewCount: number;
  };
} {
  const reviews = getRemoteReviews();
  const featured = reviews.find((review) => review.slug === data.homepage.featuredSlug) ?? reviews[0];

  return {
    featured,
    reviews: reviews.filter((review) => review.slug !== featured.slug),
    widgets: internalizeWidgets(data.homepage.widgets),
    stats: data.homepage.stats,
  };
}

export function getByDistilleryData(): {
  contentHtml: string;
  items: DistilleryItem[];
} {
  return {
    contentHtml: data.distilleryPage.contentHtml,
    items: data.distilleryPage.items.map((item) => ({
      ...item,
      href: `/distillery/${item.slug || normalizeDistillerySlug(item.name)}`,
    })),
  };
}

export function getDistilleryBySlug(slug: string) {
  return data.distilleryPage.items.find((item) => (item.slug || normalizeDistillerySlug(item.name)) === slug);
}

export function filterReviewsByDistillery(allReviews: Review[], slug: string) {
  return allReviews.filter((review) => {
    const distillerySlug = normalizeDistillerySlug(review.distillery);
    const categorySlug = normalizeDistillerySlug(review.category);
    return distillerySlug === slug || categorySlug === slug;
  });
}
