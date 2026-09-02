import { useEffect, useRef } from 'react';

interface UseScrollRevealOptions {
  threshold?: number;
  rootMargin?: string;
  once?: boolean;
}

/**
 * Hook that uses IntersectionObserver to add `.reveal--visible`
 * to child `.reveal` elements when they enter the viewport.
 * Uses MutationObserver to automatically observe dynamically added elements.
 */
export function useScrollReveal<T extends HTMLElement = HTMLElement>(
  options: UseScrollRevealOptions = {}
) {
  const ref = useRef<T>(null);
  const { threshold = 0.12, rootMargin = '0px 0px -40px 0px', once = true } = options;

  useEffect(() => {
    const container = ref.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal--visible');
            if (once) {
              observer.unobserve(entry.target);
            }
          } else if (!once) {
            entry.target.classList.remove('reveal--visible');
          }
        });
      },
      { threshold, rootMargin }
    );

    // Initial query
    const revealEls = container.querySelectorAll('.reveal, .reveal--scale, .reveal--left, .reveal--right');
    revealEls.forEach((el) => observer.observe(el));

    // Observe future additions
    const mutationObserver = new MutationObserver((mutations) => {
      mutations.forEach((mutation) => {
        mutation.addedNodes.forEach((node) => {
          if (node.nodeType === 1) { // ELEMENT_NODE
            const el = node as HTMLElement;
            if (
              el.classList?.contains('reveal') || 
              el.classList?.contains('reveal--scale') || 
              el.classList?.contains('reveal--left') || 
              el.classList?.contains('reveal--right')
            ) {
              observer.observe(el);
            }
            // Also check children of added node
            const childReveals = el.querySelectorAll?.('.reveal, .reveal--scale, .reveal--left, .reveal--right');
            if (childReveals) {
              childReveals.forEach((child) => observer.observe(child));
            }
          }
        });
      });
    });

    mutationObserver.observe(container, { childList: true, subtree: true });

    return () => {
      observer.disconnect();
      mutationObserver.disconnect();
    };
  }, [threshold, rootMargin, once]);

  return ref;
}
