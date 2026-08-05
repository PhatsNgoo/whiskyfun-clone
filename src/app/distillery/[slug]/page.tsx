import Link from "next/link";
import { notFound } from "next/navigation";

import { ReviewCard } from "@/components/review-card";
import { SiteShell } from "@/components/site-shell";
import { getAllLocalReviews } from "@/lib/uploaded-reviews";
import { filterReviewsByDistillery, getDistilleryBySlug, getRemoteReviews } from "@/lib/whisky-source";

type DistilleryDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function DistilleryDetailPage({ params }: DistilleryDetailPageProps) {
  const { slug } = await params;
  const [localReviews] = await Promise.all([getAllLocalReviews()]);
  const distillery = getDistilleryBySlug(slug);

  if (!distillery) {
    notFound();
  }

  const reviews = filterReviewsByDistillery([...localReviews, ...getRemoteReviews()], slug).filter(
    (review, index, array) => array.findIndex((item) => item.slug === review.slug) === index,
  );

  return (
    <SiteShell activePath="/whisky-reviews-by-distillery" pageClass="page has_sidebar">
      <main id="main" className="site-main">
        <article className="page type-page status-publish hentry">
          <header className="entry-header archive-header">
            <h1 className="entry-title">{distillery.name}</h1>
            <p className="archive-description">
              Snapshot count: {distillery.count || "0"}.
              {" "}Available locally in this clone: {reviews.length}.
            </p>
            <p className="archive-description">
              <Link href="/whisky-reviews-by-distillery">Back to by distillery</Link>
            </p>
          </header>
        </article>

        {reviews.length > 0 ? (
          <div id="posts" className="o-grid o-grid--3col-@desk o-grid--2col-@lap archive__grid grid masonry">
            {reviews.map((review) => (
              <ReviewCard key={`${review.origin}-${review.id}`} review={review} />
            ))}
          </div>
        ) : (
          <section className="empty-state">
            <p>No locally available review for this distillery yet in the offline clone.</p>
          </section>
        )}
      </main>
    </SiteShell>
  );
}
