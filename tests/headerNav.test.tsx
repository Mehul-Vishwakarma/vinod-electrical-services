import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { Header } from '../src/components/Header';
import { LanguageProvider } from '../src/context/LanguageContext';
import { ThemeProvider } from '../src/context/ThemeContext';
import { EnquiryModalProvider } from '../src/context/EnquiryModalContext';

const renderHeader = () =>
  render(
    <MemoryRouter initialEntries={['/']}>
      <LanguageProvider>
        <ThemeProvider>
          <EnquiryModalProvider>
            <Header />
          </EnquiryModalProvider>
        </ThemeProvider>
      </LanguageProvider>
    </MemoryRouter>
  );

describe('Header navigation', () => {
  it('renders the primary routes in both desktop and mobile navigation', () => {
    renderHeader();

    for (const label of ['Services', 'About', 'Area', 'FAQ', 'Contact']) {
      expect(screen.getAllByRole('link', { name: label }).length).toBe(2);
    }
  });

  it('opens and closes the mobile menu from the toggle', () => {
    renderHeader();
    const toggle = screen.getByRole('button', { name: 'Open menu' });
    const mobileNav = document.getElementById('primary-mobile-nav');

    expect(toggle.getAttribute('aria-expanded')).toBe('false');
    expect(mobileNav?.classList.contains('is-open')).toBe(false);

    fireEvent.click(toggle);

    expect(toggle.getAttribute('aria-expanded')).toBe('true');
    expect(mobileNav?.classList.contains('is-open')).toBe(true);

    fireEvent.click(screen.getByRole('button', { name: 'Close menu' }));
    expect(mobileNav?.classList.contains('is-open')).toBe(false);
  });

  it('closes the mobile menu after a navigation link is used', () => {
    renderHeader();
    fireEvent.click(screen.getByRole('button', { name: 'Open menu' }));

    const mobileNav = document.getElementById('primary-mobile-nav');
    expect(mobileNav?.classList.contains('is-open')).toBe(true);

    const contactLinks = screen.getAllByRole('link', { name: 'Contact' });
    fireEvent.click(contactLinks[contactLinks.length - 1]);

    expect(mobileNav?.classList.contains('is-open')).toBe(false);
  });
});
