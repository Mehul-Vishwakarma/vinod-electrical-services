import { act, render } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { useSectionReveals } from '../src/utils/useSectionReveals';
import {
  MockIntersectionObserver,
  installIntersectionObserver,
  setReducedMotion,
  stubRects
} from './testUtils';

const Harness = ({ tops }: { tops: number[] }) => {
  useSectionReveals();
  return (
    <div>
      {tops.map((top, index) => (
        <div key={index} data-reveal data-top={String(top)} data-testid={`reveal-${index}`} />
      ))}
    </div>
  );
};

const mount = (tops: number[]) => {
  stubRects();
  const view = render(
    <MemoryRouter>
      <Harness tops={tops} />
    </MemoryRouter>
  );
  act(() => {
    vi.advanceTimersByTime(70);
  });
  return view;
};

const reveals = (container: HTMLElement) =>
  Array.from(container.querySelectorAll<HTMLElement>('[data-reveal]'));

beforeEach(() => {
  vi.useFakeTimers();
  installIntersectionObserver();
});

describe('useSectionReveals', () => {
  it('prepares near-viewport elements with a capped stagger delay', () => {
    const { container } = mount([200, 210, 220, 230, 240, 250, 260]);
    const elements = reveals(container);

    expect(elements.every((element) => element.classList.contains('reveal-pending'))).toBe(true);
    expect(elements.map((element) => element.style.getPropertyValue('--reveal-delay'))).toEqual([
      '0ms',
      '40ms',
      '80ms',
      '120ms',
      '160ms',
      '200ms',
      '220ms'
    ]);
    expect(elements.every((element) => element.dataset.revealReady === '1')).toBe(true);
  });

  it('skips elements that are already at the top or far below the viewport', () => {
    const { container } = mount([20, 300, 2000]);
    const [alreadyVisible, nearViewport, deep] = reveals(container);

    expect(alreadyVisible.classList.contains('reveal-pending')).toBe(false);
    expect(alreadyVisible.dataset.revealReady).toBeUndefined();

    expect(nearViewport.classList.contains('reveal-pending')).toBe(true);

    expect(deep.classList.contains('reveal-pending')).toBe(false);
    expect(deep.style.getPropertyValue('--reveal-delay')).toBe('');
  });

  it('reveals and unobserves an element when it intersects', () => {
    const { container } = mount([200, 300]);
    const [first, second] = reveals(container);
    const observer = MockIntersectionObserver.instances.at(-1);

    expect(observer?.targets.size).toBe(2);

    act(() => observer?.trigger(true, first));

    expect(first.classList.contains('is-visible')).toBe(true);
    expect(second.classList.contains('is-visible')).toBe(false);
    expect(observer?.targets.has(first)).toBe(false);
    expect(observer?.targets.has(second)).toBe(true);
  });

  it('reveals everything after the 1400ms failsafe even without intersection', () => {
    const { container } = mount([200, 400]);
    const elements = reveals(container);

    act(() => {
      vi.advanceTimersByTime(1400);
    });

    expect(elements.every((element) => element.classList.contains('is-visible'))).toBe(true);
  });

  it('does nothing when the visitor prefers reduced motion', () => {
    setReducedMotion(true);
    const { container } = mount([200, 300]);
    const elements = reveals(container);

    expect(elements.every((element) => !element.classList.contains('reveal-pending'))).toBe(true);
    expect(elements.every((element) => element.style.getPropertyValue('--reveal-delay') === '')).toBe(
      true
    );
    expect(MockIntersectionObserver.instances.at(-1)?.targets.size ?? 0).toBe(0);
  });

  it('ignores elements inside a data-no-reveal subtree', () => {
    stubRects();
    const { container } = render(
      <MemoryRouter>
        <div data-no-reveal>
          <div data-reveal data-top="200" />
        </div>
      </MemoryRouter>
    );
    act(() => {
      vi.advanceTimersByTime(70);
    });
    expect(reveals(container)[0].classList.contains('reveal-pending')).toBe(false);
  });

  it('drops the pending timer when it unmounts before the delay elapses', () => {
    stubRects();
    const { container, unmount } = render(
      <MemoryRouter>
        <Harness tops={[200]} />
      </MemoryRouter>
    );
    const element = reveals(container)[0];

    unmount();
    act(() => {
      vi.advanceTimersByTime(2000);
    });

    expect(element.classList.contains('reveal-pending')).toBe(false);
    expect(element.classList.contains('is-visible')).toBe(false);
  });
});
