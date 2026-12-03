import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

const REVEAL_SELECTORS = [
  '[data-reveal]',
  'main .section .container > *',
  '.ios-hero-box',
  '.ios-work-card',
  '.ios-exp-card',
  '.ios-bottom-banner',
  '.ios-section-header',
  '.contact-copy',
  '.contact-side',
  '.service-card',
  '.quick-card',
  '.process-step',
  '.value-card',
  '.area-card',
  '.faq-item',
  '.cta-inner',
  '.trust-item',
  '.site-footer .footer-col',
  '.site-footer .footer-brand-col'
].join(',');

export function useSectionReveals() {
  const location = useLocation();

  useEffect(() => {
    if (typeof window === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const timer = window.setTimeout(() => {
      const seen = new Set<Element>();
      const elements = Array.from(document.querySelectorAll<HTMLElement>(REVEAL_SELECTORS)).filter((el) => {
        if (seen.has(el) || el.closest('[data-no-reveal]')) return false;
        seen.add(el);
        return true;
      });

      const pending = elements.filter((el) => {
        if (el.dataset.revealReady === '1') return false;
        const rect = el.getBoundingClientRect();
        if (rect.top < 60) return false; // already in view at top, skip animation
        return rect.top < window.innerHeight * 1.05;
      });

      pending.forEach((el, i) => {
        el.dataset.revealReady = '1';
        el.classList.add('reveal-pending');
        const delay = Math.min(i * 40, 220);
        el.style.setProperty('--reveal-delay', `${delay}ms`);
      });

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            (entry.target as HTMLElement).classList.add('is-visible');
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0.08 }
      );

      pending.forEach((el) => observer.observe(el));

      const failsafe = window.setTimeout(() => {
        pending.forEach((el) => el.classList.add('is-visible'));
      }, 1400);

      return () => {
        observer.disconnect();
        window.clearTimeout(failsafe);
      };
    }, 70);

    return () => window.clearTimeout(timer);
  }, [location.pathname]);
}
