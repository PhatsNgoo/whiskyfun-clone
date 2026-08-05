"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { clsx } from "clsx";

type MenuItem = {
  label: string;
  href: string;
  children?: string[];
};

type ActivePath = "/" | "/whisky-reviews" | "/whisky-reviews-by-distillery" | "/top-30-review" | "/upload";

type MainNavigationProps = {
  activePath: ActivePath;
  items: MenuItem[];
  id?: string;
  menuId?: string;
  className?: string;
};

export function MainNavigation({
  activePath,
  items,
  id = "site-navigation",
  menuId = "menu-main-menu",
  className,
}: MainNavigationProps) {
  const [isOpen, setIsOpen] = useState(false);
  const navigationRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!isOpen) {
      return;
    }

    function handlePointerDown(event: PointerEvent) {
      if (!navigationRef.current?.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIsOpen(false);
      }
    }

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <nav
      ref={navigationRef}
      id={id}
      className={clsx("main-navigation", className, { "main-navigation--open": isOpen })}
      role="navigation"
      aria-label="Main navigation"
    >
      <h5 className="screen-reader-text">Main navigation</h5>
      <button
        className="navigation__trigger"
        aria-controls={menuId}
        aria-expanded={isOpen}
        aria-label={isOpen ? "Close navigation" : "Open navigation"}
        type="button"
        onClick={() => setIsOpen((current) => !current)}
      >
        <i className={clsx("fa", isOpen ? "fa-times" : "fa-bars")} aria-hidden="true" />
        <span className="screen-reader-text">Menu</span>
      </button>
      <ul id={menuId} className="nav nav--main">
        {items.map((item) => {
          const isReviews = item.href === "/" && (activePath === "/" || activePath === "/whisky-reviews");
          const isActive =
            isReviews ||
            (item.href === "/whisky-reviews-by-distillery" && activePath === "/whisky-reviews-by-distillery") ||
            (item.href === "/top-30-review" && activePath === "/top-30-review") ||
            (item.href === "/upload" && activePath === "/upload");

          return (
            <li
              key={item.label}
              className={clsx("menu-item", {
                "current-menu-item current_page_item": isActive,
                "menu-item-has-children": item.children?.length,
              })}
            >
              <Link href={item.href} aria-current={isActive ? "page" : undefined} onClick={() => setIsOpen(false)}>
                {item.label}
              </Link>
              {item.children?.length ? (
                <ul className="sub-menu">
                  {item.children.map((child) => (
                    <li key={child} className="menu-item">
                      <Link href={`/distillery/${buildCategoryHref(child)}`} onClick={() => setIsOpen(false)}>
                        {child}
                      </Link>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          );
        })}
      </ul>
    </nav>
  );
}

function buildCategoryHref(input: string) {
  return input
    .replace(/^\*\s*/, "")
    .toLowerCase()
    .replace(/&/g, "and")
    .replace(/[^\w\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");
}
