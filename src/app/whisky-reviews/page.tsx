import { redirect } from "next/navigation";

import { ReviewCard } from "@/components/review-card";
import { SiteShell } from "@/components/site-shell";
import { getAllLocalReviews } from "@/lib/uploaded-reviews";
import { getRemoteHomepageData } from "@/lib/whisky-source";

type WhiskyReviewsPageProps = {
  searchParams?: Promise<{
    q?: string | string[];
  }>;
};

export default async function WhiskyReviewsPage({ searchParams }: WhiskyReviewsPageProps) {
  const params = await searchParams;
  const searchQuery = normalizeSearchParam(params?.q);

  if (params?.q !== undefined && !searchQuery) {
    redirect("/");
  }

  const [remote, uploaded] = await Promise.all([getRemoteHomepageData(), getAllLocalReviews()]);
  const reviews = [remote.featured, ...uploaded, ...remote.reviews]
    .filter((review, index, array) => array.findIndex((item) => item.slug === review.slug) === index)
    .filter((review) => (searchQuery ? review.title.toLowerCase().includes(searchQuery.toLowerCase()) : true));

  return (
    <SiteShell activePath="/whisky-reviews" pageClass="home blog">
      <main id="main" className="site-main">
        <article className="page type-page status-publish hentry">
          <header className="entry-header archive-header">
            <h1 className="entry-title">Whisky reviews</h1>
            <p className="archive-description">
              {searchQuery
                ? `Search results for "${searchQuery}" by bottle name.`
                : "Latest whisky reviews imported for the local archive, mixed with your own written reviews in the same stream."}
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
          <p className="empty-state">No reviews found for this bottle name.</p>
        )}
      </main>
    </SiteShell>
  );
}

function normalizeSearchParam(input: string | string[] | undefined) {
  if (Array.isArray(input)) {
    return input[0]?.trim() ?? "";
  }

  return input?.trim() ?? "";
}
