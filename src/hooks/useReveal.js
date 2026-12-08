import { useEffect, useRef } from "react";

/**
 * Adds an IntersectionObserver-driven "is-visible" class to every
 * [data-reveal] element inside the returned ref once it scrolls into view.
 * Re-runs whenever `deps` changes (e.g. on route change / tab change).
 */
export function useReveal(deps = []) {
  const containerRef = useRef(null);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const els = root.querySelectorAll("[data-reveal]");
    if (!els.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    els.forEach((el, i) => {
      el.style.setProperty("--reveal-delay", `${Math.min(i * 60, 360)}ms`);
      observer.observe(el);
    });

    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);

  return containerRef;
}
