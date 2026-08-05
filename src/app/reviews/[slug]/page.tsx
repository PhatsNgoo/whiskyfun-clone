import Link from "next/link";
import { notFound } from "next/navigation";

import { ReviewImageGallery } from "@/components/review-image-gallery";
import { SiteShell } from "@/components/site-shell";
import { getAllLocalReviews } from "@/lib/uploaded-reviews";
import { getByDistilleryData, getRemoteReviews } from "@/lib/whisky-source";

import type { Review } from "@/lib/types";

type ReviewDetailPageProps = {
  params: Promise<{ slug: string }>;
};

export default async function ReviewDetailPage({ params }: ReviewDetailPageProps) {
  const { slug } = await params;
  const localReviews = await getAllLocalReviews();
  const allReviews = dedupeReviews([...localReviews, ...getRemoteReviews()]);
  const review = allReviews.find((item) => item.slug === slug);
  const distilleryData = getByDistilleryData();

  if (!review) {
    notFound();
  }

  const currentIndex = allReviews.findIndex((item) => item.slug === review.slug);
  const previousReview = currentIndex >= 0 ? allReviews[currentIndex + 1] : undefined;
  const nextReview = currentIndex > 0 ? allReviews[currentIndex - 1] : undefined;
  const relatedReviews = allReviews
    .filter((item) => item.slug !== review.slug)
    .filter((item) => item.category === review.category || item.distillery === review.distillery)
    .slice(0, 4);
  const recentReviews = allReviews.slice(0, 10);
  const categoryHref = `/distillery/${toInternalSlug(review.category)}`;
  const imageUrls = review.imageUrls?.length ? review.imageUrls : [review.imageUrl];

  return (
    <SiteShell
      pageClass="single has_sidebar"
      postNavigation={{
        previous: previousReview ? { href: previousReview.link, label: previousReview.title } : undefined,
        next: nextReview ? { href: nextReview.link, label: nextReview.title } : undefined,
      }}
    >
      <div id="primary" className="content-area">
        <main id="main" className="site-main hasxlimage" role="main">
          <article
            id={`post-${review.id}`}
            className="hasxlimage post type-post status-publish format-standard has-post-thumbnail hentry"
          >
            <header className="entry-header">
              <div className="entry-meta">
                <span className="posted-on">
                  <time className="entry-date published" dateTime={review.date}>
                    {review.displayDate}
                  </time>
                </span>
                <span className="posted-by">
                  <span className="author vcard">Ruben</span>
                </span>
                <span className="cat-links">
                  <Link href={categoryHref}>{review.category}</Link>
                </span>
              </div>
              <h1 className="entry-title">{review.title}</h1>
            </header>

            <ReviewImageGallery title={review.title} imageUrls={imageUrls} />

            <div className="entry-content" data-first_letter={review.title.charAt(0)}>
              {review.contentHtml ? (
                <div dangerouslySetInnerHTML={{ __html: review.contentHtml }} />
              ) : (
                <>
                  <p>{review.excerpt}</p>
                  {review.notes ? <p>{review.notes}</p> : null}
                  {relatedReviews.length > 0 ? (
                    <div className="yarpp yarpp-related yarpp-related-website yarpp-template-list">
                      <h3>Related posts</h3>
                      <ul>
                        {relatedReviews.map((item) => (
                          <li key={item.slug}>
                            <Link href={item.link}>{item.title}</Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ) : null}
                </>
              )}

            </div>

            {review.score ? <div className="entry-score">{review.score}</div> : null}

            <footer className="entry-footer">
              Posted in <Link href={categoryHref}>{review.category}</Link>
              {review.abv ? <> and tagged <span>{review.abv}</span></> : null}
              .
            </footer>
          </article>
        </main>
      </div>

      <div id="secondary" className="sidebar sidebar--main" role="complementary">
        <aside className="widget widget_categories">
          <h2 className="widget-title">Reviews by distillery</h2>
          <ul className="distillery-list">
            {distilleryData.items.slice(0, 24).map((item) => (
              <li key={item.slug}>
                <Link href={item.href || `/distillery/${item.slug}`}>{item.name}</Link>
              </li>
            ))}
          </ul>
        </aside>

        <aside className="widget widget_recent_entries">
          <h2 className="widget-title">Recent Posts</h2>
          <ul>
            {recentReviews.map((item) => (
              <li key={item.slug}>
                <Link href={item.link} aria-current={item.slug === review.slug ? "page" : undefined}>
                  {item.title}
                </Link>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </SiteShell>
  );
}

function dedupeReviews(reviews: Review[]) {
  return reviews.filter((review, index, array) => array.findIndex((item) => item.slug === review.slug) === index);
}

function toInternalSlug(input: string) {
  return input
    .replace(/^\*\s*/, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
