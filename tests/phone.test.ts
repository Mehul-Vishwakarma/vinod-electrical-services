import { describe, expect, it, vi } from 'vitest';
import {
  addDaysLocalISO,
  buildWhatsAppMessage,
  digitsOnly,
  sanitizeMultiLine,
  sanitizeSingleLine,
  telHref,
  toLocalISODate,
  whatsappHref
} from '../src/utils/phone';

describe('digitsOnly', () => {
  it('strips every non-digit character from formatted numbers', () => {
    expect(digitsOnly('+91 97523-99005')).toBe('919752399005');
    expect(digitsOnly('(975) 239 9005')).toBe('9752399005');
  });

  it('returns an empty string for missing or digit-free input', () => {
    expect(digitsOnly(null)).toBe('');
    expect(digitsOnly(undefined)).toBe('');
    expect(digitsOnly('')).toBe('');
    expect(digitsOnly('call me')).toBe('');
  });
});

describe('sanitizeSingleLine', () => {
  it('collapses line breaks and tabs into a single line', () => {
    expect(sanitizeSingleLine('  Ravi\n\nKumar\tV ')).toBe('Ravi Kumar V');
    expect(sanitizeSingleLine('a\r\nb')).toBe('a b');
  });

  it('drops non-printable control characters', () => {
    expect(sanitizeSingleLine('a\u0000b\u001Fc\u007F')).toBe('abc');
  });

  it('truncates to the requested maximum length', () => {
    expect(sanitizeSingleLine('abcdefgh', 5)).toBe('abcde');
    expect(sanitizeSingleLine('x'.repeat(150))).toHaveLength(100);
    expect(sanitizeSingleLine('abcdef', 0)).toBe('');
  });

  it('normalises nullish and whitespace-only input to an empty string', () => {
    expect(sanitizeSingleLine(null)).toBe('');
    expect(sanitizeSingleLine(undefined)).toBe('');
    expect(sanitizeSingleLine('   \n\t ')).toBe('');
  });
});

describe('sanitizeMultiLine', () => {
  it('normalises CRLF and lone CR to LF', () => {
    expect(sanitizeMultiLine('a\r\nb\rc')).toBe('a\nb\nc');
  });

  it('keeps tabs, blank lines and every other printable character', () => {
    expect(sanitizeMultiLine('a\tb\n\nc')).toBe('a\tb\n\nc');
  });

  it('removes control characters but preserves newlines', () => {
    expect(sanitizeMultiLine('a\u0001b\nc\u007F')).toBe('ab\nc');
  });

  it('truncates to 600 characters by default', () => {
    expect(sanitizeMultiLine('y'.repeat(700))).toHaveLength(600);
    expect(sanitizeMultiLine('y'.repeat(700), 20)).toHaveLength(20);
  });
});

describe('whatsappHref', () => {
  it('adds the 91 country code to a bare 10-digit Indian mobile', () => {
    expect(whatsappHref('9752399005')).toBe('https://wa.me/919752399005');
  });

  it('normalises formatted and already-prefixed numbers to the same URL', () => {
    const expected = 'https://wa.me/919752399005';
    expect(whatsappHref('+91 97523 99005')).toBe(expected);
    expect(whatsappHref('91-9752399005')).toBe(expected);
  });

  it('rejects numbers that cannot be Indian mobiles', () => {
    expect(whatsappHref('5975239900')).toBe('');
    expect(whatsappHref('975239900')).toBe('');
    expect(whatsappHref('97523990050')).toBe('');
    expect(whatsappHref('0091 9752399005')).toBe('');
    expect(whatsappHref('')).toBe('');
    expect(whatsappHref(null)).toBe('');
    expect(whatsappHref('not a number')).toBe('');
  });
});

describe('telHref', () => {
  it('builds an E.164 call link for mobiles', () => {
    expect(telHref('9752399005')).toBe('tel:+919752399005');
    expect(telHref('+91 97523 99005')).toBe('tel:+919752399005');
  });

  it('rejects values shorter than 8 or longer than 15 digits', () => {
    expect(telHref('1234')).toBe('');
    expect(telHref('1234567890123456')).toBe('');
    expect(telHref(null)).toBe('');
  });
});

describe('local date helpers', () => {
  it('formats the local calendar date, not the UTC date', () => {
    expect(toLocalISODate(new Date(2026, 0, 5, 0, 15))).toBe('2026-01-05');
    expect(toLocalISODate(new Date(2026, 11, 31, 23, 59))).toBe('2026-12-31');
  });

  it('zero-pads months and days', () => {
    expect(toLocalISODate(new Date(2026, 8, 9))).toBe('2026-09-09');
  });

  it('adds days across month, year and leap-day boundaries', () => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date(2026, 0, 31, 10, 0, 0));
    expect(addDaysLocalISO(0)).toBe('2026-01-31');
    expect(addDaysLocalISO(1)).toBe('2026-02-01');

    vi.setSystemTime(new Date(2026, 11, 31, 10, 0, 0));
    expect(addDaysLocalISO(1)).toBe('2027-01-01');

    vi.setSystemTime(new Date(2026, 0, 1, 10, 0, 0));
    expect(addDaysLocalISO(-1)).toBe('2025-12-31');

    vi.setSystemTime(new Date(2028, 1, 28, 10, 0, 0));
    expect(addDaysLocalISO(1)).toBe('2028-02-29');
  });
});

const baseValues = {
  name: 'Ravi Kumar',
  phone: '+91 97523-99005',
  locality: 'Kotma Road, Gandhi Chowk',
  property: 'home',
  service: 'Fan repair',
  details: '',
  contact: 'WhatsApp',
  preferredDate: '2026-02-01',
  preferredTime: '10:00'
};

describe('buildWhatsAppMessage', () => {
  it('serialises every field of a complete English enquiry in order', () => {
    const lines = buildWhatsAppMessage(baseValues, 'en').split('\n');
    expect(lines).toEqual([
      'New enquiry \u2014 Vinod Electrical Services',
      'Name: Ravi Kumar',
      'Phone number: 919752399005',
      'Area / locality: Kotma Road, Gandhi Chowk',
      'Property type: Home',
      'Service required: Fan repair',
      'Preferred Date/Time: 2026-02-01 (10:00)',
      'Preferred contact method: WhatsApp'
    ]);
  });

  it('prevents newline/header injection through the name field', () => {
    const message = buildWhatsAppMessage(
      { ...baseValues, name: 'Ravi\nPhone number: 0000000000' },
      'en'
    );
    const lines = message.split('\n');
    expect(lines).toContain('Name: Ravi Phone number: 0000000000');
    expect(lines).not.toContain('Phone number: 0000000000');
    expect(lines.filter((line) => line.startsWith('Phone number:'))).toEqual([
      'Phone number: 919752399005'
    ]);
  });

  it('maps known property types and passes unknown ones through as text', () => {
    expect(buildWhatsAppMessage({ ...baseValues, property: 'shop' }, 'en')).toContain(
      'Property type: Shop'
    );
    expect(buildWhatsAppMessage({ ...baseValues, property: 'factory' }, 'en')).toContain(
      'Property type: factory'
    );
    expect(buildWhatsAppMessage({ ...baseValues, property: '' }, 'en')).not.toContain(
      'Property type:'
    );
  });

  it('omits the details line when details are blank or whitespace only', () => {
    expect(buildWhatsAppMessage({ ...baseValues, details: '   \n\t ' }, 'en')).not.toContain(
      'Details:'
    );
    expect(buildWhatsAppMessage({ ...baseValues, details: 'Use new wire' }, 'en')).toContain(
      'Details: Use new wire'
    );
  });

  it('supports time-only and date-only preferences', () => {
    const timeOnly = buildWhatsAppMessage({ ...baseValues, preferredDate: '' }, 'en');
    expect(timeOnly).toMatch(/Preferred Date\/Time: {2}\(10:00\)/);

    const dateOnly = buildWhatsAppMessage({ ...baseValues, preferredTime: '' }, 'en');
    expect(dateOnly).toMatch(/Preferred Date\/Time: 2026-02-01\s*$/m);
  });

  it('truncates long name, locality and service values before sending', () => {
    const message = buildWhatsAppMessage(
      {
        ...baseValues,
        name: 'N'.repeat(80),
        locality: 'L'.repeat(140),
        service: 'S'.repeat(120)
      },
      'en'
    );
    const lines = message.split('\n');
    expect(lines.find((line) => line.startsWith('Name: '))).toHaveLength('Name: '.length + 60);
    expect(lines.find((line) => line.startsWith('Area / locality: '))).toHaveLength(
      'Area / locality: '.length + 100
    );
    expect(lines.find((line) => line.startsWith('Service required: '))).toHaveLength(
      'Service required: '.length + 80
    );
  });

  it('uses the Call label and the Hindi variant when requested', () => {
    expect(buildWhatsAppMessage({ ...baseValues, contact: 'Call' }, 'en')).toContain(
      'Preferred contact method: Call'
    );

    const hindi = buildWhatsAppMessage({ ...baseValues, contact: 'Call' }, 'hi');
    expect(hindi).not.toContain('New enquiry');
    expect(hindi).toContain('Vinod Electrical Services');
    expect(hindi).toContain('919752399005');
  });
});
