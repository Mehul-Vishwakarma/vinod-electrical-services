/*
 * Regression: medium severity, accessibility.
 *
 * Requirement:
 *   brain/10-TESTING-CHECKLIST.md, Accessibility: "Errors are announced via
 *   aria-live and linked with aria-describedby" and "aria-invalid is set on
 *   invalid fields and removed on correction".
 *
 * Fixed: every field error now has an id and role="alert", and each input sets
 * aria-invalid plus aria-describedby only while its message is present.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { EnquiryForm } from '../src/components/EnquiryForm';
import { LanguageProvider } from '../src/context/LanguageContext';

describe('enquiry form error semantics', () => {
  it('marks invalid inputs with aria-invalid and links the message with aria-describedby', () => {
    render(
      <LanguageProvider>
        <EnquiryForm />
      </LanguageProvider>
    );

    fireEvent.click(screen.getByRole('button', { name: /Send on WhatsApp/ }));

    const phone = screen.getByLabelText(/Mobile Number/);
    expect(phone.getAttribute('aria-invalid')).toBe('true');

    const describedBy = phone.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    const errorNode = describedBy ? document.getElementById(describedBy) : null;
    expect(errorNode?.textContent).toBe('Enter valid 10-digit mobile number');
  });
});
