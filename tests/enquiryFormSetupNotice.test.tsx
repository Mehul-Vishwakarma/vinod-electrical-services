/*
 * Regression: high severity, lead-loss.
 *
 * Requirement:
 *   - AGENTS.md: "Unconfigured contact actions must stay hidden or show an
 *     honest setup message."
 *   - brain/10-TESTING-CHECKLIST.md, Enquiry form: "With coordinator WhatsApp
 *     empty, the form shows the honest setup notice and opens nothing."
 *
 * Fixed: handleWhatsAppSubmit() now has an else branch that sets an honest
 * notice (call us directly / contact details not set up) and never opens a
 * window when whatsappHref() returns ''.
 */
import { fireEvent, render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

const windowWithConfig = window as unknown as Record<string, unknown>;

describe('enquiry form with no WhatsApp number configured', () => {
  beforeEach(() => {
    vi.resetModules();
    windowWithConfig.RKV_CONFIG = {
      coordinatorWhatsApp: '',
      electricianWhatsApp: ''
    };
  });

  it('shows an honest setup notice and opens nothing', async () => {
    const [{ EnquiryForm }, { LanguageProvider }] = await Promise.all([
      import('../src/components/EnquiryForm'),
      import('../src/context/LanguageContext')
    ]);
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);

    render(
      <LanguageProvider>
        <EnquiryForm />
      </LanguageProvider>
    );

    fireEvent.change(screen.getByLabelText(/Your Name/), { target: { value: 'Ravi Kumar' } });
    fireEvent.change(screen.getByLabelText(/Mobile Number/), { target: { value: '9752399005' } });
    fireEvent.change(screen.getByLabelText(/Area or Address/), {
      target: { value: 'Kotma Road' }
    });
    fireEvent.click(screen.getByRole('button', { name: 'Fan repair' }));
    fireEvent.click(screen.getByRole('button', { name: /Send on WhatsApp/ }));

    expect(openSpy).not.toHaveBeenCalled();
    expect(screen.getByText(/not configured|setup|call us|call directly/i)).toBeTruthy();
  });
});
