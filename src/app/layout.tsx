import type { Metadata } from "next";

import { localStylesheets, siteDescription, siteTitle } from "@/lib/whisky-source";

import "./globals.css";

const finalLayoutOverrides = `
  .archive__grid .post > * {
    opacity: 1 !important;
    transition: none !important;
  }

  .home.blog #page,
  .home.blog #content,
  .home.blog .site-content,
  .home.blog .site-content .container,
  .home.blog #main.site-main {
    overflow: visible !important;
  }

  .home.blog #main.site-main {
    display: block !important;
    position: relative !important;
    padding-left: 3.5em !important;
    padding-right: 3.5em !important;
  }

  .home.blog #featured,
  .home.blog #posts,
  .home.blog .pagination,
  .home.blog .home-widgets {
    position: relative !important;
    z-index: 2 !important;
  }

  .home.blog #featured {
    display: block !important;
    overflow: visible !important;
    min-height: 0 !important;
    padding: 0 !important;
    margin: 0 !important;
  }

  .home.blog #featured .featured-block {
    width: 100% !important;
  }

  .home.blog #featured article {
    display: grid !important;
    grid-template-columns: minmax(0, 1fr) 240px !important;
    align-items: start !important;
    column-gap: 4rem !important;
    min-height: 0 !important;
  }

  .home.blog #featured .entry-header,
  .home.blog #featured .whiskyoftheday,
  .home.blog #featured .entry-permalink,
  .home.blog #featured .reference,
  .home.blog #featured .featured-media {
    position: static !important;
    inset: auto !important;
    width: auto !important;
    margin: 0 !important;
  }

  .home.blog #featured .whiskyoftheday {
    display: inline-block !important;
    margin-bottom: 1.25rem !important;
  }

  .home.blog #featured .entry-permalink {
    display: block !important;
    margin-bottom: 2rem !important;
  }

  .home.blog #featured .entry-title {
    max-width: 12ch !important;
  }

  .home.blog #featured .featured-media {
    justify-self: end !important;
    text-align: center !important;
  }

  .home.blog #featured img {
    display: block !important;
    float: none !important;
    width: 240px !important;
    height: auto !important;
    max-height: 600px !important;
    margin: 0 !important;
  }

  .home.blog #posts {
    clear: both !important;
    display: grid !important;
    grid-template-columns: repeat(3, minmax(0, 1fr)) !important;
    gap: 3rem 2.25rem !important;
    margin: 0 !important;
    padding: 0 !important;
    list-style: none !important;
  }

  .home.blog #posts > .grid__item {
    display: block !important;
    position: relative !important;
    width: auto !important;
    float: none !important;
    left: auto !important;
    top: auto !important;
    border-left-width: 0 !important;
  }

  .home.blog .home-widgets {
    clear: both !important;
  }

  @media (max-width: 1199px) {
    .home.blog #featured article {
      grid-template-columns: minmax(0, 1fr) 220px !important;
      column-gap: 2.5rem !important;
    }

    .home.blog #featured img {
      width: 220px !important;
    }

    .home.blog #posts {
      grid-template-columns: repeat(2, minmax(0, 1fr)) !important;
    }
  }

  @media (max-width: 767px) {
    .home.blog #main.site-main {
      padding-left: 1.125em !important;
      padding-right: 1.125em !important;
    }

    .home.blog #featured article {
      grid-template-columns: 1fr !important;
      row-gap: 1.5rem !important;
    }

    .home.blog #featured .entry-title {
      max-width: none !important;
    }

    .home.blog #featured .featured-media {
      justify-self: center !important;
    }

    .home.blog #posts {
      grid-template-columns: 1fr !important;
    }
  }

  @media (min-width: 1000px) {
    body {
      padding-top: 0 !important;
    }

    .main-navigation .navigation__trigger {
      display: none !important;
    }

    .main-navigation .nav--main {
      display: block !important;
    }
  }

  @media (max-width: 999px) {
    body {
      padding-top: 70px !important;
    }

    .toolbar {
      position: fixed !important;
      top: 0 !important;
      right: 0 !important;
      left: 0 !important;
      z-index: 9000 !important;
      display: block !important;
      width: auto !important;
      height: 70px !important;
      min-height: 70px !important;
      padding: 0 !important;
      margin: 0 !important;
      background: #fff !important;
      border-bottom: 1px solid #ddd !important;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04) !important;
      pointer-events: none !important;
      transition: transform 180ms ease !important;
    }

    .toolbar::before,
    .toolbar__body {
      display: none !important;
    }

    .toolbar__head {
      display: flex !important;
      align-items: stretch !important;
      justify-content: flex-start !important;
      width: 100% !important;
      min-height: 70px !important;
      padding: 0 0 0 70px !important;
      margin: 0 !important;
      background: transparent !important;
      border: 0 !important;
      text-align: left !important;
    }

    .toolbar-search {
      position: relative !important;
      display: block !important;
      width: 70px !important;
      min-width: 70px !important;
      min-height: 70px !important;
      padding: 0 !important;
      margin: 0 !important;
      background: #fff !important;
      border: 0 !important;
      border-right: 1px solid #ddd !important;
      border-bottom: 0 !important;
      pointer-events: auto !important;
    }

    .toolbar-search__trigger,
    .toolbar-search button {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 70px !important;
      height: 70px !important;
      padding: 0 !important;
      margin: 0 !important;
      border: 0 !important;
      background: #fff !important;
      color: #000 !important;
    }

    .toolbar-search__panel {
      position: fixed !important;
      top: 76px !important;
      left: 12px !important;
      right: 12px !important;
      z-index: 9200 !important;
      display: flex !important;
      align-items: center !important;
      gap: 8px !important;
      width: auto !important;
      max-width: none !important;
      padding: 12px !important;
      background: #fff !important;
      border: 1px solid #ddd !important;
      box-shadow: 0 14px 34px rgba(23, 22, 23, 0.16) !important;
    }

    .toolbar-search__panel input {
      width: 100% !important;
      min-width: 0 !important;
      flex: 1 1 auto !important;
      height: 44px !important;
    }

    .toolbar-search__panel button {
      flex: 0 0 44px !important;
      width: 44px !important;
      height: 44px !important;
      background: #171617 !important;
      color: #fff !important;
    }

    .site-header,
    .site-header .container,
    .main-navigation {
      position: relative !important;
    }

    .main-navigation .navigation__trigger {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      z-index: 9300 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 70px !important;
      height: 70px !important;
      padding: 0 !important;
      margin: 0 !important;
      border: 0 !important;
      border-right: 1px solid #ddd !important;
      border-bottom: 1px solid #ddd !important;
      background: #fff !important;
      color: #171617 !important;
      font-size: 0 !important;
      line-height: 1 !important;
      cursor: pointer !important;
      opacity: 1 !important;
      visibility: visible !important;
      transform: translateY(0) !important;
      transition: transform 180ms ease !important;
    }

    .main-navigation .navigation__trigger .fa {
      display: none !important;
    }

    .main-navigation .navigation__trigger::before,
    .main-navigation .navigation__trigger::after {
      content: "" !important;
      position: absolute !important;
      left: 21px !important;
      display: block !important;
      width: 28px !important;
      height: 3px !important;
      border-radius: 2px !important;
      background: currentColor !important;
      transition: transform 160ms ease, box-shadow 160ms ease !important;
    }

    .main-navigation .navigation__trigger::before {
      box-shadow: 0 -9px 0 currentColor, 0 9px 0 currentColor !important;
    }

    .main-navigation .navigation__trigger::after {
      opacity: 0 !important;
    }

    .main-navigation.main-navigation--open .navigation__trigger::before {
      box-shadow: none !important;
      transform: rotate(45deg) !important;
    }

    .main-navigation.main-navigation--open .navigation__trigger::after {
      opacity: 1 !important;
      transform: rotate(-45deg) !important;
    }

    .main-navigation .nav--main {
      display: none !important;
    }

    .main-navigation.main-navigation--open .nav--main {
      position: fixed !important;
      top: 70px !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 9100 !important;
      display: block !important;
      width: 100vw !important;
      max-width: none !important;
      box-sizing: border-box !important;
      max-height: calc(100vh - 70px) !important;
      overflow-y: auto !important;
      margin: 0 !important;
      padding: 12px 22px 18px !important;
      background: #fff !important;
      border-top: 1px solid rgba(23, 22, 23, 0.12) !important;
      border-bottom: 1px solid rgba(23, 22, 23, 0.16) !important;
      box-shadow: 0 18px 35px rgba(23, 22, 23, 0.14) !important;
      text-align: left !important;
      transform: translateY(0) !important;
      transition: transform 180ms ease !important;
    }

    .main-navigation.main-navigation--open .nav--main > li {
      display: block !important;
      margin: 0 !important;
      padding: 0 !important;
      border-bottom: 1px solid rgba(23, 22, 23, 0.08) !important;
    }

    .main-navigation.main-navigation--open .nav--main > li:last-child {
      border-bottom: 0 !important;
    }

    .main-navigation.main-navigation--open .nav--main > li > a {
      display: block !important;
      padding: 14px 0 !important;
      color: #171617 !important;
      font-size: 17px !important;
      font-weight: 700 !important;
      line-height: 1.25 !important;
      text-decoration: none !important;
    }

    .main-navigation.main-navigation--open .sub-menu {
      position: static !important;
      display: block !important;
      max-height: none !important;
      margin: 0 !important;
      padding: 0 0 10px 16px !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }

    .main-navigation.main-navigation--open .sub-menu li {
      display: block !important;
      margin: 0 !important;
    }

    .main-navigation.main-navigation--open .sub-menu a {
      display: block !important;
      padding: 7px 0 !important;
      color: #5d594f !important;
      font-size: 15px !important;
      line-height: 1.3 !important;
      text-decoration: none !important;
    }

    .mobile-header-hidden .toolbar,
    .mobile-header-hidden .main-navigation .navigation__trigger {
      transform: translateY(-100%) !important;
    }

    .mobile-header-hidden .main-navigation.main-navigation--open .nav--main,
    .mobile-header-hidden .toolbar-search__panel {
      transform: translateY(calc(-100% - 70px)) !important;
    }
  }

  .mobile-header-bar {
    display: none !important;
  }

  @media (min-width: 1000px) {
    .site-header .main-navigation .navigation__trigger {
      display: none !important;
    }
  }

  @media (max-width: 999px) {
    body {
      padding-top: 70px !important;
    }

    .mobile-header-bar {
      position: fixed !important;
      top: 0 !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 20000 !important;
      display: flex !important;
      align-items: stretch !important;
      justify-content: flex-start !important;
      width: 100vw !important;
      height: 70px !important;
      background: #fff !important;
      border-bottom: 1px solid #ddd !important;
      box-shadow: 0 1px 0 rgba(0, 0, 0, 0.04) !important;
      transition: transform 180ms ease !important;
    }

    .site-header .main-navigation {
      display: none !important;
    }

    .page-shell > .toolbar {
      display: none !important;
    }

    .mobile-header-bar__navigation {
      position: static !important;
      display: block !important;
      flex: 0 0 70px !important;
      width: 70px !important;
      height: 70px !important;
      margin: 0 !important;
      padding: 0 !important;
    }

    .mobile-header-bar__navigation .navigation__trigger {
      position: relative !important;
      inset: auto !important;
      z-index: 2 !important;
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 70px !important;
      height: 70px !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      border-right: 1px solid #ddd !important;
      background: #fff !important;
      color: #171617 !important;
      font-size: 0 !important;
      opacity: 1 !important;
      visibility: visible !important;
      transform: none !important;
      cursor: pointer !important;
    }

    .mobile-header-bar__navigation .navigation__trigger .fa {
      display: none !important;
    }

    .mobile-header-bar__navigation .navigation__trigger::before,
    .mobile-header-bar__navigation .navigation__trigger::after {
      content: "" !important;
      position: absolute !important;
      left: 21px !important;
      display: block !important;
      width: 28px !important;
      height: 3px !important;
      border-radius: 2px !important;
      background: #171617 !important;
      opacity: 1 !important;
      transition: transform 160ms ease, box-shadow 160ms ease !important;
    }

    .mobile-header-bar__navigation .navigation__trigger::before {
      box-shadow: 0 -9px 0 #171617, 0 9px 0 #171617 !important;
    }

    .mobile-header-bar__navigation .navigation__trigger::after {
      opacity: 0 !important;
    }

    .mobile-header-bar__navigation.main-navigation--open .navigation__trigger::before {
      box-shadow: none !important;
      transform: rotate(45deg) !important;
    }

    .mobile-header-bar__navigation.main-navigation--open .navigation__trigger::after {
      opacity: 1 !important;
      transform: rotate(-45deg) !important;
    }

    .mobile-header-bar .toolbar-search {
      position: static !important;
      display: block !important;
      flex: 0 0 70px !important;
      width: 70px !important;
      min-width: 70px !important;
      height: 70px !important;
      min-height: 70px !important;
      margin: 0 !important;
      padding: 0 !important;
      background: #fff !important;
      border: 0 !important;
      border-right: 1px solid #ddd !important;
    }

    .mobile-header-bar .toolbar-search__trigger {
      display: inline-flex !important;
      align-items: center !important;
      justify-content: center !important;
      width: 70px !important;
      height: 70px !important;
      margin: 0 !important;
      padding: 0 !important;
      border: 0 !important;
      background: #fff !important;
      color: #000 !important;
    }

    .mobile-header-bar .toolbar-search__trigger .fa {
      font-size: 24px !important;
    }

    .mobile-header-bar .toolbar-search__panel {
      position: fixed !important;
      top: 76px !important;
      left: 12px !important;
      right: 12px !important;
      z-index: 20100 !important;
      width: auto !important;
      max-width: none !important;
      transform: none !important;
    }

    .mobile-header-bar__navigation .nav--main {
      display: none !important;
    }

    .mobile-header-bar__navigation.main-navigation--open .nav--main {
      position: fixed !important;
      top: 70px !important;
      left: 0 !important;
      right: 0 !important;
      z-index: 20050 !important;
      display: block !important;
      width: 100vw !important;
      max-width: none !important;
      max-height: calc(100vh - 70px) !important;
      overflow-y: auto !important;
      box-sizing: border-box !important;
      margin: 0 !important;
      padding: 12px 22px 18px !important;
      background: #fff !important;
      border-top: 1px solid rgba(23, 22, 23, 0.12) !important;
      border-bottom: 1px solid rgba(23, 22, 23, 0.16) !important;
      box-shadow: 0 18px 35px rgba(23, 22, 23, 0.14) !important;
      text-align: left !important;
      transform: none !important;
    }

    .mobile-header-bar__navigation.main-navigation--open .nav--main > li {
      display: block !important;
      width: 100% !important;
      margin: 0 !important;
      padding: 0 !important;
      border-bottom: 1px solid rgba(23, 22, 23, 0.08) !important;
    }

    .mobile-header-bar__navigation.main-navigation--open .nav--main > li > a {
      display: block !important;
      padding: 14px 0 !important;
      color: #171617 !important;
      font-size: 17px !important;
      font-weight: 700 !important;
      text-decoration: none !important;
    }

    .mobile-header-bar__navigation.main-navigation--open .sub-menu {
      position: static !important;
      display: block !important;
      max-height: none !important;
      margin: 0 !important;
      padding: 0 0 10px 16px !important;
      background: transparent !important;
      border: 0 !important;
      box-shadow: none !important;
    }

    .mobile-header-bar__navigation.main-navigation--open .sub-menu a {
      display: block !important;
      padding: 7px 0 !important;
      color: #5d594f !important;
      font-size: 15px !important;
      text-decoration: none !important;
    }

    .mobile-header-hidden .mobile-header-bar {
      transform: translateY(-100%) !important;
    }
  }
`;

export const metadata: Metadata = {
  title: siteTitle,
  description: siteDescription,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <head>
        {localStylesheets.map((href) => (
          <link key={href} rel="stylesheet" href={href} />
        ))}
        <style dangerouslySetInnerHTML={{ __html: finalLayoutOverrides }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
