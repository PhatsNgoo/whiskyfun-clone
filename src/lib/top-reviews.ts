import type { Review, TopReviewItem } from "@/lib/types";

export function getTopReviewedBottles(reviews: Review[], limit = 30): TopReviewItem[] {
  const bottles = new Map<
    string,
    {
      reviews: Review[];
      scoreTotal: number;
      bestScore: number;
      latestReview: Review;
    }
  >();

  for (const review of reviews) {
    const score = parseReviewScore(review.score);

    if (score === undefined) {
      continue;
    }

    const key = normalizeBottleKey(review.title);
    const existing = bottles.get(key);

    if (existing) {
      existing.reviews.push(review);
      existing.scoreTotal += score;
      existing.bestScore = Math.max(existing.bestScore, score);

      if (new Date(review.date).getTime() > new Date(existing.latestReview.date).getTime()) {
        existing.latestReview = review;
      }
    } else {
      bottles.set(key, {
        reviews: [review],
        scoreTotal: score,
        bestScore: score,
        latestReview: review,
      });
    }
  }

  return Array.from(bottles.values())
    .map(({ reviews: bottleReviews, scoreTotal, bestScore, latestReview }) => ({
      title: latestReview.title,
      slug: latestReview.slug,
      link: latestReview.link,
      imageUrl: latestReview.imageUrl,
      distillery: latestReview.distillery,
      category: latestReview.category,
      reviewCount: bottleReviews.length,
      averageScore: scoreTotal / bottleReviews.length,
      bestScore,
      latestDate: latestReview.date,
      displayDate: latestReview.displayDate,
    }))
    .sort((a, b) => {
      if (b.averageScore !== a.averageScore) {
        return b.averageScore - a.averageScore;
      }

      if (b.reviewCount !== a.reviewCount) {
        return b.reviewCount - a.reviewCount;
      }

      if (b.bestScore !== a.bestScore) {
        return b.bestScore - a.bestScore;
      }

      return new Date(b.latestDate).getTime() - new Date(a.latestDate).getTime();
    })
    .slice(0, limit);
}

function parseReviewScore(score: Review["score"]) {
  if (!score) {
    return undefined;
  }

  const match = score.match(/\d+(?:\.\d+)?/);
  const parsed = match ? Number(match[0]) : Number.NaN;

  return Number.isFinite(parsed) ? parsed : undefined;
}

function normalizeBottleKey(title: string) {
  return title
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\w\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}
