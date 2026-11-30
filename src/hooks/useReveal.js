import { useEffect, useLayoutEffect, useState } from 'react';

export function useScrollAnimations() {
  useLayoutEffect(() => {
    const root = document.documentElement;
    const elements = Array.from(document.querySelectorAll('[data-reveal]'));

    if (!elements.length) return undefined;

    if (typeof IntersectionObserver === 'undefined') {
      root.classList.remove('animations-ready');
      return undefined;
    }

    let observer;
    try {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-revealed');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.1, rootMargin: '0px 0px -8% 0px' },
      );
    } catch {
      root.classList.remove('animations-ready');
      return undefined;
    }

    root.classList.add('animations-ready');

    try {
      elements.forEach((element) => observer.observe(element));
    } catch {
      observer.disconnect();
      root.classList.remove('animations-ready');
      elements.forEach((element) => element.classList.add('is-revealed'));
      return undefined;
    }

    const watchdog = window.setTimeout(() => {
      elements.forEach((element) => {
        if (element.classList.contains('is-revealed')) return;
        const rect = element.getBoundingClientRect();
        if (rect.top < window.innerHeight && rect.bottom > 0) {
          element.classList.add('is-revealed');
          observer.unobserve(element);
        }
      });
    }, 1400);

    return () => {
      observer.disconnect();
      window.clearTimeout(watchdog);
      root.classList.remove('animations-ready');
    };
  }, []);
}

export function useScrolled(offset = 12) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > offset);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [offset]);

  return scrolled;
}
