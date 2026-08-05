"use client";

import { useEffect } from "react";

const HIDDEN_CLASS = "mobile-header-hidden";

export function MobileHeaderBehavior() {
  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    function updateHeaderState() {
      const currentScrollY = window.scrollY;
      const delta = currentScrollY - lastScrollY;

      if (currentScrollY <= 8 || delta < -6) {
        document.body.classList.remove(HIDDEN_CLASS);
      } else if (delta > 6) {
        document.body.classList.add(HIDDEN_CLASS);
      }

      lastScrollY = currentScrollY;
      ticking = false;
    }

    function handleScroll() {
      if (!ticking) {
        window.requestAnimationFrame(updateHeaderState);
        ticking = true;
      }
    }

    document.body.classList.remove(HIDDEN_CLASS);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.body.classList.remove(HIDDEN_CLASS);
    };
  }, []);

  return null;
}
