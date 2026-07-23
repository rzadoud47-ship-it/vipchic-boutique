"use client";

import { useEffect } from "react";

/**
 * Adds the "is-visible" class to elements with the "reveal" class
 * when they scroll into view. Runs once on mount and observes new elements.
 */
export function useReveal() {
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
    );

    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);
}
