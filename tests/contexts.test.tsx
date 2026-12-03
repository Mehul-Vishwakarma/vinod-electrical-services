import type { ReactNode } from 'react';
import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { LanguageProvider, useLanguage } from '../src/context/LanguageContext';
import { ThemeProvider, useTheme } from '../src/context/ThemeContext';

const languageWrapper = ({ children }: { children: ReactNode }) => (
  <LanguageProvider>{children}</LanguageProvider>
);

const themeWrapper = ({ children }: { children: ReactNode }) => <ThemeProvider>{children}</ThemeProvider>;

const themeColor = () =>
  document.head.querySelector('meta[name="theme-color"]')?.getAttribute('content') ?? null;

describe('LanguageContext', () => {
  it('defaults to English and sets the document language', () => {
    const { result } = renderHook(() => useLanguage(), { wrapper: languageWrapper });
    expect(result.current.language).toBe('en');
    expect(document.documentElement.lang).toBe('en');
    expect(result.current.t('English', 'Hindi')).toBe('English');
  });

  it('restores Hindi from localStorage', () => {
    window.localStorage.setItem('rkv-lang', 'hi');
    const { result } = renderHook(() => useLanguage(), { wrapper: languageWrapper });
    expect(result.current.language).toBe('hi');
    expect(document.documentElement.lang).toBe('hi');
    expect(result.current.t('English', 'Hindi')).toBe('Hindi');
  });

  it('prefers a valid ?lang= value over the stored preference', () => {
    window.localStorage.setItem('rkv-lang', 'en');
    window.history.replaceState({}, '', '/?lang=hi');
    const { result } = renderHook(() => useLanguage(), { wrapper: languageWrapper });
    expect(result.current.language).toBe('hi');
  });

  it('ignores an unsupported ?lang= value and falls back to storage', () => {
    window.localStorage.setItem('rkv-lang', 'hi');
    window.history.replaceState({}, '', '/?lang=fr');
    const { result } = renderHook(() => useLanguage(), { wrapper: languageWrapper });
    expect(result.current.language).toBe('hi');
  });

  it('persists explicit selections and toggles', () => {
    const { result } = renderHook(() => useLanguage(), { wrapper: languageWrapper });

    act(() => result.current.setLanguage('hi'));
    expect(result.current.language).toBe('hi');
    expect(window.localStorage.getItem('rkv-lang')).toBe('hi');
    expect(document.documentElement.lang).toBe('hi');

    act(() => result.current.toggleLanguage());
    expect(result.current.language).toBe('en');
    expect(window.localStorage.getItem('rkv-lang')).toBe('en');
    expect(document.documentElement.lang).toBe('en');
  });

  it('ignores an invalid stored value', () => {
    window.localStorage.setItem('rkv-lang', 'de');
    const { result } = renderHook(() => useLanguage(), { wrapper: languageWrapper });
    expect(result.current.language).toBe('en');
  });

  it('still works when storage throws', () => {
    const error = vi.spyOn(console, 'error').mockImplementation(() => {});
    vi.spyOn(window.localStorage, 'setItem').mockImplementation(() => {
      throw new Error('storage disabled');
    });
    const { result } = renderHook(() => useLanguage(), { wrapper: languageWrapper });
    expect(() => act(() => result.current.setLanguage('hi'))).not.toThrow();
    expect(result.current.language).toBe('hi');
    expect(error).not.toHaveBeenCalled();
  });
});

describe('ThemeContext', () => {
  it('defaults to light and applies the light palette', () => {
    const { result } = renderHook(() => useTheme(), { wrapper: themeWrapper });
    expect(result.current.theme).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(themeColor()).toBe('#0b1c2c');
  });

  it('restores a stored dark theme on mount', () => {
    window.localStorage.setItem('rkv-theme', 'dark');
    const { result } = renderHook(() => useTheme(), { wrapper: themeWrapper });
    expect(result.current.theme).toBe('dark');
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
    expect(themeColor()).toBe('#071521');
  });

  it('persists setTheme and toggleTheme and keeps the DOM in sync', () => {
    const { result } = renderHook(() => useTheme(), { wrapper: themeWrapper });

    act(() => result.current.setTheme('dark'));
    expect(window.localStorage.getItem('rkv-theme')).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);

    act(() => result.current.toggleTheme());
    expect(result.current.theme).toBe('light');
    expect(window.localStorage.getItem('rkv-theme')).toBe('light');
    expect(document.documentElement.getAttribute('data-theme')).toBe('light');
    expect(document.documentElement.classList.contains('dark')).toBe(false);
    expect(themeColor()).toBe('#0b1c2c');
  });

  it('does not crash when the theme-color meta tag is absent', () => {
    document.head.innerHTML = '';
    const { result } = renderHook(() => useTheme(), { wrapper: themeWrapper });
    expect(() => act(() => result.current.setTheme('dark'))).not.toThrow();
    expect(document.documentElement.getAttribute('data-theme')).toBe('dark');
  });

  it('ignores an invalid stored theme', () => {
    window.localStorage.setItem('rkv-theme', 'sepia');
    const { result } = renderHook(() => useTheme(), { wrapper: themeWrapper });
    expect(result.current.theme).toBe('light');
  });
});
