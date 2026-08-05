import Link from "next/link";
import { Suspense } from "react";
import { clsx } from "clsx";

import { mainMenu, siteDescription, siteTitle } from "@/lib/whisky-source";
import { MainNavigation } from "@/components/main-navigation";
import { MobileHeaderBehavior } from "@/components/mobile-header-behavior";
import { SearchToolbar } from "@/components/search-toolbar";

type PostNavigation = {
  previous?: { href: string; label: string };
  next?: { href: string; label: string };
};

type SiteShellProps = {
  children: React.ReactNode;
  activePath?: "/" | "/whisky-reviews" | "/whisky-reviews-by-distillery" | "/top-30-review" | "/upload";
  pageClass?: string;
  postNavigation?: PostNavigation;
};

export function SiteShell({ children, activePath = "/", pageClass = "", postNavigation }: SiteShellProps) {
  return (
    <div id="page" className={clsx("hfeed site page-shell", pageClass)}>
      <MobileHeaderBehavior />
      <a className="skip-link screen-reader-text" href="#content">
        Skip to content
      </a>

      <div className="mobile-header-bar" role="banner" aria-label="Mobile header">
        <MainNavigation
          id="mobile-site-navigation"
          menuId="mobile-menu-main-menu"
          className="mobile-header-bar__navigation"
          activePath={activePath}
          items={mainMenu}
        />
        <Suspense fallback={<div className="toolbar-search toolbar-search--loading" />}>
          <SearchToolbar />
        </Suspense>
      </div>

      <header id="masthead" className="site-header" role="banner">
        <div className="container">
          <div className="site-branding">
            <h2 className="site-title site-title--large">
              <Link href="/" rel="home">
                {siteTitle}
              </Link>
            </h2>

            <div className="site-description">
              <span className="site-description-text">{siteDescription}</span>
            </div>
          </div>

          <MainNavigation activePath={activePath} items={mainMenu} />
        </div>
      </header>

      <div id="content" className="site-content">
        <div className="container">{children}</div>
      </div>

      <div className="toolbar">
        <div className="toolbar__head">
          <Suspense fallback={<div className="toolbar-search toolbar-search--loading" />}>
            <SearchToolbar />
          </Suspense>
        </div>

        <div className="toolbar__body">
          {postNavigation ? (
            <nav className="navigation post-navigation" role="navigation">
              <h3 className="screen-reader-text">Post navigation</h3>
              <div className="nav-links">
                <div className="nav-home" aria-hidden="true">
                  <Link href="/" title="nav-home-link">
                    <i className="fa fa-th-large" />
                  </Link>
                </div>
                {postNavigation.previous ? (
                  <div className="nav-previous">
                    <Link href={postNavigation.previous.href} rel="prev">
                      <i className="fa fa-caret-left prev-arrow" />
                      <span>{postNavigation.previous.label}</span>
                    </Link>
                  </div>
                ) : null}
                {postNavigation.next ? (
                  <div className="nav-next">
                    <Link href={postNavigation.next.href} rel="next">
                      <span>{postNavigation.next.label}</span>
                      <i className="fa fa-caret-right next-arrow" />
                    </Link>
                  </div>
                ) : (
                  <div className="nav-next disabled">
                    <i className="fa fa-caret-right next-arrow" />
                  </div>
                )}
              </div>
            </nav>
          ) : null}
        </div>
      </div>
    </div>
  );
}
