import Link from "next/link";

import type { Review } from "@/lib/types";

type ReviewCardProps = {
  review: Review;
};

export function ReviewCard({ review }: ReviewCardProps) {
  const title = (
    <h1 className="entry-title">
      {review.title}
      {review.origin === "local" ? <span className="local-badge">New review</span> : null}
    </h1>
  );

  return (
    <article id={review.id} className="hasxlimage post type-post status-publish format-standard has-post-thumbnail hentry grid__item">
      <aside className="entry-thumbnail">
        <Link href={review.link} title={review.title}>
          <img src={review.imageUrl} alt={review.title} width={100} height={250} />
        </Link>
      </aside>

      <footer className="entry-footer">
        <div className="entry-meta">
          <span className="entry-meta__primary">
            <time className="entry-date published" dateTime={review.date}>
              {review.displayDate}
            </time>
          </span>
          <span className="entry-meta__secondary">
            <span className="cat-links">{review.category}</span>
          </span>
        </div>
      </footer>

      <header className="entry-header">
        <Link href={review.link} className="entry-permalink" rel="bookmark">
          {title}
        </Link>
      </header>

      <div className="entry-content">
        <p>{review.excerpt}</p>
      </div>
    </article>
  );
}
