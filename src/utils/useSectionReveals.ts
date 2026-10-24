import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

export function useSectionReveals() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (!('IntersectionObserver' in window)) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    // Small delay to allow react DOM paint
    const timer = setTimeout(() => {
      const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'));
      const pending = sections.filter(
        (el) => el.getBoundingClientRect().top > window.innerHeight * 0.92
      );

      if (!pending.length) return;

      pending.forEach((el) => el.classList.add('reveal-pending'));

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.06 }
      );

      pending.forEach((el) => observer.observe(el));
    }, 50);

    return () => {
      clearTimeout(timer);
    };
  }, [location.pathname]);
}
