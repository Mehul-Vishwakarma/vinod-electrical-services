import type { ReactNode } from 'react';
import { act, renderHook } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { LanguageProvider, useLanguage } from '../src/context/LanguageContext';
import { usePageMeta } from '../src/utils/usePageMeta';

const SITE_URL = 'https://vinod-electrical-services.vercel.app';

const wrapperFor = (path: string) => {
  return ({ children }: { children: ReactNode }) => (
    <MemoryRouter initialEntries={[path]}>
      <LanguageProvider>{children}</LanguageProvider>
    </MemoryRouter>
  );
};

const metaContent = (selector: string) =>
  document.head.querySelector(selector)?.getAttribute('content') ?? null;

const canonicalHref = () =>
  document.head.querySelector('link[rel="canonical"]')?.getAttribute('href') ?? null;

const mountMeta = (path: string) =>
  renderHook(() => ({ page: usePageMeta(), language: useLanguage() }), {
    wrapper: wrapperFor(path)
  });

describe('usePageMeta', () => {
  it('applies the home page metadata with self-referencing canonical URLs', () => {
    mountMeta('/');

    expect(document.title).toBe('Electrician in Shahdol | 16 Years | Vinod Electrical Services');
    expect(metaContent('meta[name="description"]')).toContain(
      'Electrical services in Shahdol, MP with 16 years of experience'
    );
    expect(metaContent('meta[name="robots"]')).toBe('index,follow');
    expect(metaContent('meta[property="og:title"]')).toBe(document.title);
    expect(metaContent('meta[property="og:locale"]')).toBe('en_IN');
    expect(canonicalHref()).toBe(`${SITE_URL}/`);
    expect(metaContent('meta[property="og:url"]')).toBe(`${SITE_URL}/`);
  });

  it('normalises a trailing slash before building the canonical URL', () => {
    mountMeta('/services/');
    expect(document.title).toBe('Electrical Services in Shahdol | Vinod Electrical Services');
    expect(canonicalHref()).toBe(`${SITE_URL}/services`);
    expect(metaContent('meta[name="robots"]')).toBe('index,follow');
  });

  it('maps legacy .html aliases to the same route metadata', () => {
    mountMeta('/about.html');
    expect(document.title).toBe('About Us | Local Electrician | Vinod Electrical Services');
    expect(canonicalHref()).toBe(`${SITE_URL}/about`);
    expect(metaContent('meta[name="robots"]')).toBe('index,follow');
  });

  it('treats /index and /index.html as the home page', () => {
    mountMeta('/index.html');
    expect(document.title).toBe(
      'Electrician in Shahdol | 16 Years | Vinod Electrical Services'
    );
    expect(canonicalHref()).toBe(`${SITE_URL}/`);
  });

  it('marks every admin alias as noindex and keeps it out of the sitemap', () => {
    for (const path of ['/admin', '/admin.html', '/schedules', '/ravi-schedules']) {
      const { unmount } = mountMeta(path);
      expect(document.title).toBe(
        'Admin \u2014 Local Schedule Book | Vinod Electrical Services'
      );
      expect(metaContent('meta[name="robots"]')).toBe('noindex,nofollow');
      unmount();
    }
  });

  it('returns not-found metadata and noindex for unknown routes', () => {
    mountMeta('/pricing');
    expect(document.title).toBe('Page not found | Vinod Electrical Services');
    expect(metaContent('meta[name="robots"]')).toBe('noindex,nofollow');
    expect(canonicalHref()).toBe(`${SITE_URL}/pricing`);
  });

  it('switches title, description and og:locale with the language', () => {
    const { result } = mountMeta('/faq');
    const englishTitle = document.title;
    const englishDescription = metaContent('meta[name="description"]');
    expect(metaContent('meta[property="og:locale"]')).toBe('en_IN');

    act(() => result.current.language.setLanguage('hi'));

    expect(document.title).not.toBe(englishTitle);
    expect(document.title).toContain('Vinod Electrical Services');
    expect(metaContent('meta[name="description"]')).not.toBe(englishDescription);
    expect(metaContent('meta[property="og:locale"]')).toBe('hi_IN');
    expect(canonicalHref()).toBe(`${SITE_URL}/faq`);

    act(() => result.current.language.setLanguage('en'));
    expect(document.title).toBe(englishTitle);
    expect(metaContent('meta[property="og:locale"]')).toBe('en_IN');
  });

  it('reuses an existing canonical tag instead of duplicating it', () => {
    const link = document.createElement('link');
    link.rel = 'canonical';
    link.href = `${SITE_URL}/stale`;
    document.head.appendChild(link);

    mountMeta('/contact');

    expect(document.head.querySelectorAll('link[rel="canonical"]')).toHaveLength(1);
    expect(canonicalHref()).toBe(`${SITE_URL}/contact`);
    expect(document.title).toBe('Contact & Enquiries | Vinod Electrical Services | Shahdol, MP');
  });
});
