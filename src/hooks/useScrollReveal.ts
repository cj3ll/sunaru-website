import { useEffect, useRef, useCallback } from "react";

type UseScrollRevealOptions = {
  /** CSS class(es) added when element enters the viewport */
  visibleClass?: string;
  /** IntersectionObserver threshold — 0 to 1 */
  threshold?: number;
  /** Root margin for the observer */
  rootMargin?: string;
  /** Only trigger once (default true) */
  once?: boolean;
};

/**
 * Returns a ref callback to attach to a container element.
 * Every child with [data-reveal] will animate in when it scrolls into view.
 * Stagger delay is read from [data-reveal-delay] in milliseconds.
 */
export function useScrollReveal(options: UseScrollRevealOptions = {}) {
  const {
    visibleClass = "is-visible",
    threshold = 0.12,
    rootMargin = "0px 0px -60px 0px",
    once = true,
  } = options;

  const observerRef = useRef<IntersectionObserver | null>(null);
  const containerRef = useRef<HTMLElement | null>(null);

  const setupObserver = useCallback(
    (container: HTMLElement | null) => {
      // Tear down old observer
      observerRef.current?.disconnect();
      containerRef.current = container;
      if (!container) return;

      const targets = Array.from(
        container.querySelectorAll<HTMLElement>("[data-reveal]"),
      );
      if (targets.length === 0) return;

      observerRef.current = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            const el = entry.target as HTMLElement;
            if (entry.isIntersecting) {
              const delay = parseInt(el.dataset["revealDelay"] ?? "0", 10);
              setTimeout(() => {
                el.classList.add(visibleClass);
              }, delay);
              if (once) observerRef.current?.unobserve(el);
            } else if (!once) {
              el.classList.remove(visibleClass);
            }
          });
        },
        { threshold, rootMargin },
      );

      targets.forEach((el) => observerRef.current?.observe(el));
    },
    [visibleClass, threshold, rootMargin, once],
  );

  useEffect(() => {
    return () => observerRef.current?.disconnect();
  }, []);

  // Return a ref callback — attaches directly to any JSX element as ref={...}
  // No type cast needed in the component.
  return setupObserver as unknown as React.RefCallback<HTMLElement>;
}
