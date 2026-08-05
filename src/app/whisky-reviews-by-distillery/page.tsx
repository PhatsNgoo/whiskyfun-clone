import Link from "next/link";

import { SiteShell } from "@/components/site-shell";
import { getAllLocalReviews } from "@/lib/uploaded-reviews";
import { getByDistilleryData } from "@/lib/whisky-source";

export default async function ByDistilleryPage() {
  const [pageData, localReviews] = await Promise.all([Promise.resolve(getByDistilleryData()), getAllLocalReviews()]);

  return (
    <SiteShell activePath="/whisky-reviews-by-distillery" pageClass="page has_sidebar">
      <div className="distillery-layout">
        <main id="main" className="site-main">
          <article className="page type-page status-publish hentry">
            <header className="entry-header">
              <h1 className="entry-title">Whisky reviews by distillery</h1>
            </header>

            <div className="entry-content distillery-content" dangerouslySetInnerHTML={{ __html: pageData.contentHtml }} />
          </article>
        </main>

        <aside className="widget-area sidebar">
          <aside className="widget widget_categories">
            <h2 className="widget-title">Reviews by distillery</h2>
            <ul className="distillery-list">
              {pageData.items.map((item) => (
                <li key={item.name}>
                  <Link href={item.href || `/distillery/${item.slug}`}>{item.name}</Link>{" "}
                  {item.count ? <span>({item.count})</span> : null}
                </li>
              ))}
            </ul>
          </aside>

          <aside className="widget widget_recent_entries">
            <h2 className="widget-title">Recent local reviews</h2>
            <ul>
              {localReviews.length > 0 ? (
                localReviews.slice(0, 5).map((review) => (
                  <li key={review.id}>
                    <Link href={`/reviews/${review.slug}`}>{review.title}</Link>
                  </li>
                ))
              ) : (
                <li>
                  <Link href="/upload">Upload the first bottle</Link>
                </li>
              )}
            </ul>
          </aside>
        </aside>
      </div>
    </SiteShell>
  );
}
