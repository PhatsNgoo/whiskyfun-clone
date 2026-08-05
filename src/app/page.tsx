import Link from "next/link";

import { FeaturedReview } from "@/components/featured-review";
import { ReviewCard } from "@/components/review-card";
import { SiteShell } from "@/components/site-shell";
import { getAllLocalReviews, getUploadedReviews } from "@/lib/uploaded-reviews";
import { getRemoteHomepageData } from "@/lib/whisky-source";

export default async function HomePage() {
  const [remote, uploaded, localReviews] = await Promise.all([
    getRemoteHomepageData(),
    getUploadedReviews(),
    getAllLocalReviews(),
  ]);

  const featured = uploaded[0] ?? remote.featured;
  const reviews = [...localReviews, ...remote.reviews]
    .filter((review, index, array) => array.findIndex((item) => item.slug === review.slug) === index)
    .filter((review) => review.slug !== featured.slug);

  return (
    <SiteShell activePath="/" pageClass="home blog">
      <main id="main" className="site-main" role="main">
        <FeaturedReview review={featured} />

        <div id="posts" className="o-grid o-grid--3col-@desk o-grid--2col-@lap archive__grid grid masonry">
          {reviews.map((review) => (
            <ReviewCard key={`${review.origin}-${review.id}`} review={review} />
          ))}
        </div>

        <nav className="pagination" role="navigation">
          <h3 className="screen-reader-text">Posts navigation</h3>
          <div className="nav-links">
            <Link className="page-numbers current" href="/whisky-reviews">
              1
            </Link>
            <Link className="next page-numbers" href="/whisky-reviews">
              All reviews<i className="fa fa-caret-right next-arrow" />
            </Link>
          </div>
        </nav>

        <div>
          <hr className="featuredhr" />
        </div>

        <div className="home-widgets">
          {remote.widgets.map((widget) => (
            <div key={widget.title} className="home-area widget-area" role="complementary">
              <div className="home-widget">
                <h2 className="home-widget-title">{widget.title}</h2>
                <div className="textwidget">
                  <ul>
                    {widget.items.map((item) => (
                      <li key={`${widget.title}-${item.label}`}>
                        {item.href ? <Link href={item.href}>{item.label}</Link> : item.label}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ))}
        </div>
      </main>
    </SiteShell>
  );
}
