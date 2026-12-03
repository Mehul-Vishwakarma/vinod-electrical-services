import { afterEach, beforeEach, vi } from 'vitest';
import { cleanup } from '@testing-library/react';
import { installIntersectionObserver, installMatchMedia, setReducedMotion } from './testUtils';

installMatchMedia();
installIntersectionObserver();

// Node 26 ships an experimental Web Storage global that is `undefined` unless
// --localstorage-file is passed. It shadows jsdom's Storage, so install an
// in-memory implementation for tests.
class MemoryStorage implements Storage {
  private store = new Map<string, string>();

  get length(): number {
    return this.store.size;
  }

  clear(): void {
    this.store.clear();
  }

  getItem(key: string): string | null {
    return this.store.has(key) ? (this.store.get(key) as string) : null;
  }

  key(index: number): string | null {
    return Array.from(this.store.keys())[index] ?? null;
  }

  removeItem(key: string): void {
    this.store.delete(key);
  }

  setItem(key: string, value: string): void {
    this.store.set(key, String(value));
  }
}

const storageShims: Array<[string, Storage]> = [
  ['localStorage', new MemoryStorage()],
  ['sessionStorage', new MemoryStorage()]
];

for (const [key, value] of storageShims) {
  Object.defineProperty(globalThis, key, {
    configurable: true,
    writable: true,
    value
  });
}

beforeEach(() => {
  try {
    window.localStorage.clear();
  } catch {
    // jsdom storage unavailable in this runtime
  }
  setReducedMotion(false);
  document.head.innerHTML = '<meta name="theme-color" content="#0b1c2c">';
  document.documentElement.removeAttribute('data-theme');
  document.documentElement.classList.remove('dark');
  document.documentElement.lang = 'en';
  window.history.replaceState({}, '', '/');
});

afterEach(() => {
  cleanup();
  vi.useRealTimers();
});
