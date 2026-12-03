/*
 * Regression: medium severity, preference did not stick.
 *
 * Requirement: a visitor who arrives via a shared `?lang=hi` link can switch
 * to English and keep that choice after reload.
 *
 * Fixed: setLanguage() rewrites an existing `?lang=` parameter via
 * history.replaceState, so the URL and localStorage agree from then on.
 */
import type { ReactNode } from 'react';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { LanguageProvider, useLanguage } from '../src/context/LanguageContext';

const wrapper = ({ children }: { children: ReactNode }) => (
  <LanguageProvider>{children}</LanguageProvider>
);

describe('language preference persistence', () => {
  it('keeps the toggled language after a reload from a ?lang= link', () => {
    window.history.replaceState({}, '', '/?lang=hi');

    const first = renderHook(() => useLanguage(), { wrapper });
    expect(first.result.current.language).toBe('hi');

    act(() => first.result.current.toggleLanguage());
    expect(first.result.current.language).toBe('en');
    expect(window.localStorage.getItem('rkv-lang')).toBe('en');

    first.unmount();

    const reloaded = renderHook(() => useLanguage(), { wrapper });
    expect(reloaded.result.current.language).toBe('en');
  });
});
