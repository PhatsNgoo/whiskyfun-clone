import Link from "next/link";

import { SiteShell } from "@/components/site-shell";
import { getTopReviewedBottles } from "@/lib/top-reviews";
import { getAllLocalReviews } from "@/lib/uploaded-reviews";
import { getRemoteHomepageData } from "@/lib/whisky-source";

export default async function Top30ReviewPage() {
  const [remote, localReviews] = await Promise.all([getRemoteHomepageData(), getAllLocalReviews()]);
  const reviews = [remote.featured, ...localReviews, ...remote.reviews].filter(
    (review, index, array) => array.findIndex((item) => item.slug === review.slug) === index,
  );
  const topReviews = getTopReviewedBottles(reviews, 30);

  return (
    <SiteShell activePath="/top-30-review" pageClass="home blog top-reviews-page">
      <main id="main" className="site-main">
        <article className="page type-page status-publish hentry">
          <header className="entry-header archive-header">
            <h1 className="entry-title">Top 30 review</h1>
            <p className="archive-description">
              The 30 bottles with the highest average review score in the local archive.
            </p>
          </header>
        </article>

        {topReviews.length > 0 ? (
          <ol className="top-review-list">
            {topReviews.map((review, index) => (
              <li key={review.slug} className="top-review-item">
                <div className="top-review-rank">{index + 1}</div>
                <Link className="top-review-image" href={review.link} aria-label={review.title}>
                  <img src={review.imageUrl} alt={review.title} width={72} height={180} />
                </Link>
                <div className="top-review-body">
                  <Link className="top-review-title" href={review.link}>
                    {review.title}
                  </Link>
                  <div className="top-review-meta">
                    <span>{review.distillery}</span>
                    <span>{review.category}</span>
                    <span>{review.displayDate}</span>
                  </div>
                </div>
                <div className="top-review-score" aria-label={`Average score ${formatScore(review.averageScore)}`}>
                  <strong>{formatScore(review.averageScore)}</strong>
                  <span>
                    {review.reviewCount} {review.reviewCount === 1 ? "review" : "reviews"}
                  </span>
                </div>
              </li>
            ))}
          </ol>
        ) : (
          <p className="empty-state">No scored reviews found yet.</p>
        )}
      </main>
    </SiteShell>
  );
}

function formatScore(score: number) {
  return Number.isInteger(score) ? String(score) : score.toFixed(1);
}
