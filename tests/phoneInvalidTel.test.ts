/*
 * Regression: low-medium severity, broken tel: link.
 *
 * Requirement:
 *   brain/10-TESTING-CHECKLIST.md: "Invalid/empty numbers leave the relevant
 *   button hidden."
 *
 * Fixed: telHref() rejects any value whose digits start with 0 after mobile
 * normalisation, so it can no longer emit `tel:+00000000` / `tel:+0712223344`.
 */
import { describe, expect, it } from 'vitest';
import { telHref } from '../src/utils/phone';

describe('telHref invalid numbers', () => {
  it('does not build a call link for an all-zero number', () => {
    expect(telHref('00000000')).toBe('');
  });

  it('does not build an E.164 link from a landline with a leading 0', () => {
    expect(telHref('0712223344')).toBe('');
  });
});
