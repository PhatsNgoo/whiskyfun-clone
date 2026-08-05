import Link from "next/link";

import type { Review } from "@/lib/types";

type FeaturedReviewProps = {
  review: Review;
};

export function FeaturedReview({ review }: FeaturedReviewProps) {
  const image = <img src={review.imageUrl} alt={review.title} width={400} height={1000} />;

  return (
    <div id="featured" className="featured-area">
      <div className="featured-block">
        <article id={review.id} className="post type-post status-publish format-standard has-post-thumbnail hentry category-world grid__item">
          <header className="entry-header">
            <div className="whiskyoftheday">{review.displayDate}</div>
            <Link href={review.link} className="entry-permalink" rel="bookmark">
              <h1 className="entry-title">
                <span className="innerfeatured">{review.title}</span>
              </h1>
            </Link>
            <div className="reference">
              {review.excerpt}
              <p className="readmore">
                <Link href={review.link}>Read more  →</Link>
              </p>
            </div>
          </header>

          <div className="featured-media">
            <Link href={review.link}>{image}</Link>
          </div>
        </article>
      </div>
      <div>
        <hr className="featuredhr" />
      </div>
    </div>
  );
}
