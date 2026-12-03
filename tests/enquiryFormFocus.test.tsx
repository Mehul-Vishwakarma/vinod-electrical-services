/*
 * Regression: medium severity, accessibility / usability.
 *
 * Requirement:
 *   brain/10-TESTING-CHECKLIST.md, Enquiry form: "Submitting empty required
 *   fields shows inline errors and focuses the first invalid field."
 *
 * Fixed: validate() walks the visual field order (name, service, phone,
 * locality) and focuses the first field that failed via fieldRefs.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EnquiryForm } from '../src/components/EnquiryForm';
import { LanguageProvider } from '../src/context/LanguageContext';

describe('enquiry form validation focus', () => {
  it('moves focus to the first invalid field after an empty submit', () => {
    render(
      <LanguageProvider>
        <EnquiryForm />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Send on WhatsApp/ }));

    expect(document.activeElement).toBe(screen.getByLabelText(/Your Name/));
  });
});
