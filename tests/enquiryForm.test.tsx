import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { EnquiryForm } from '../src/components/EnquiryForm';
import { LanguageProvider } from '../src/context/LanguageContext';

const renderForm = () =>
  render(
    <LanguageProvider>
      <EnquiryForm />
    </LanguageProvider>
  );

const fillRequiredFields = (values: { name?: string; phone?: string; locality?: string } = {}) => {
  fireEvent.change(screen.getByLabelText(/Your Name/), {
    target: { value: values.name ?? 'Ravi Kumar' }
  });
  fireEvent.change(screen.getByLabelText(/Mobile Number/), {
    target: { value: values.phone ?? '9752399005' }
  });
  fireEvent.change(screen.getByLabelText(/Area or Address/), {
    target: { value: values.locality ?? 'Kotma Road, Gandhi Chowk' }
  });
};

const chooseService = (label = 'Fan repair') => {
  fireEvent.click(screen.getByRole('button', { name: label }));
};

const submit = () => {
  fireEvent.click(screen.getByRole('button', { name: /Send on WhatsApp/ }));
};

const decodeMessage = (url: string) => decodeURIComponent(url.split('text=')[1] ?? '');

describe('EnquiryForm validation', () => {
  it('blocks submission and reports every missing required field', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    renderForm();
    submit();

    expect(screen.getByText('Please enter your name')).toBeTruthy();
    expect(screen.getByText('Enter valid 10-digit mobile number')).toBeTruthy();
    expect(screen.getByText('Please select or enter work needed')).toBeTruthy();
    expect(screen.getByText('Please enter area or address')).toBeTruthy();
    expect(openSpy).not.toHaveBeenCalled();
    expect(screen.queryByText(/Your enquiry is ready in WhatsApp/)).toBeNull();
  });

  it('rejects a phone number that cannot be an Indian mobile', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    renderForm();
    fillRequiredFields({ phone: '12345' });
    chooseService();
    submit();

    expect(screen.getByText('Enter valid 10-digit mobile number')).toBeTruthy();
    expect(openSpy).not.toHaveBeenCalled();
  });

  it('rejects a mobile number starting with 0-5', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    renderForm();
    fillRequiredFields({ phone: '5975239900' });
    chooseService();
    submit();

    expect(screen.getByText('Enter valid 10-digit mobile number')).toBeTruthy();
    expect(openSpy).not.toHaveBeenCalled();
  });

  it('clears a field error as soon as the visitor edits that field', () => {
    renderForm();
    submit();
    expect(screen.getByText('Enter valid 10-digit mobile number')).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/Mobile Number/), {
      target: { value: '9752399005' }
    });

    expect(screen.queryByText('Enter valid 10-digit mobile number')).toBeNull();
    expect(screen.getByText('Please enter your name')).toBeTruthy();
  });
});

describe('EnquiryForm WhatsApp handoff', () => {
  it('opens WhatsApp for the configured coordinator with a complete message', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    renderForm();
    fillRequiredFields({ phone: '+91 97523 99005' });
    chooseService('Fan repair');
    submit();

    expect(openSpy).toHaveBeenCalledTimes(1);
    const [url, target, features] = openSpy.mock.calls[0];
    expect(url).toMatch(/^https:\/\/wa\.me\/919752399005\?text=/);
    expect(target).toBe('_blank');
    expect(features).toBe('noopener,noreferrer');

    const message = decodeMessage(url as string);
    expect(message).toContain('Name: Ravi Kumar');
    expect(message).toContain('Phone number: 919752399005');
    expect(message).toContain('Area / locality: Kotma Road, Gandhi Chowk');
    expect(message).toContain('Service required: Fan repair');
    expect(message).toContain('Preferred contact method: WhatsApp');

    expect(
      screen.getByText('Your enquiry is ready in WhatsApp! Please press Send in WhatsApp.')
    ).toBeTruthy();
    const fallback = screen.getByRole('link', { name: /Open WhatsApp/ });
    expect(fallback.getAttribute('href')).toBe(url);
  });

  it('keeps the enquiry local: no fetch/XHR leaves the page', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const fetchSpy = vi.fn();
    vi.stubGlobal('fetch', fetchSpy);
    renderForm();
    fillRequiredFields();
    chooseService();
    submit();

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(fetchSpy).not.toHaveBeenCalled();
    expect(window.location.search).toBe('');
  });

  it('URL-encodes multi-line details without losing line breaks', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    renderForm();
    fillRequiredFields();
    chooseService();
    fireEvent.change(screen.getByLabelText(/Specially Kya Kerwana Hai/), {
      target: { value: 'Fan fitting 50% & fuse\nBring ladder' }
    });
    submit();

    const url = openSpy.mock.calls[0][0] as string;
    expect(url).toContain('%0A');
    expect(url).toContain('50%25%20%26');
    expect(decodeMessage(url)).toContain('Details: Fan fitting 50% & fuse\nBring ladder');
  });

  it('renders the Call button with the configured tel: link', () => {
    renderForm();
    const call = screen.getByRole('link', { name: /Or Call/ });
    expect(call.getAttribute('href')).toBe('tel:+919752399005');
  });

  it('copies the prepared message without opening a second WhatsApp window', () => {
    const openSpy = vi.spyOn(window, 'open').mockImplementation(() => null);
    const writeText = vi.fn().mockResolvedValue(undefined);
    Object.defineProperty(navigator, 'clipboard', {
      configurable: true,
      value: { writeText }
    });

    renderForm();
    fillRequiredFields();
    chooseService();
    submit();

    fireEvent.click(screen.getByRole('button', { name: 'Copy' }));

    expect(openSpy).toHaveBeenCalledTimes(1);
    expect(writeText).toHaveBeenCalledTimes(1);
    expect(writeText.mock.calls[0][0]).toBe(decodeMessage(openSpy.mock.calls[0][0] as string));
    expect(screen.getByRole('button', { name: /Copied/ })).toBeTruthy();
  });
});
