import { afterEach, describe, expect, it, vi } from 'vitest';

const windowWithConfig = window as unknown as Record<string, unknown>;

const loadConfig = async () => {
  vi.resetModules();
  const module = await import('../src/config');
  return module.config;
};

afterEach(() => {
  delete windowWithConfig.RKV_CONFIG;
  vi.resetModules();
});

describe('runtime config merge', () => {
  it('uses the typed defaults when public/config.js has not been loaded', async () => {
    delete windowWithConfig.RKV_CONFIG;
    const config = await loadConfig();
    expect(config.electricianDisplayName).toBe('Vinod Kumar Vishwakarma');
    expect(config.electricianPhone).toBe('9752399005');
    expect(config.electricianWhatsApp).toBe('9752399005');
    expect(config.serviceArea).toBe('Shahdol, Madhya Pradesh and nearby areas');
    expect(config.businessEmail).toBe('');
  });

  it('overrides only the fields supplied at runtime', async () => {
    windowWithConfig.RKV_CONFIG = {
      electricianPhone: '9000000000',
      instagramUrl: 'https://www.instagram.com/example/'
    };
    const config = await loadConfig();
    expect(config.electricianPhone).toBe('9000000000');
    expect(config.instagramUrl).toBe('https://www.instagram.com/example/');
    expect(config.coordinatorPhone).toBe('9752399005');
    expect(config.serviceArea).toBe('Shahdol, Madhya Pradesh and nearby areas');
  });

  it('trims a configured service area and falls back when it is blank', async () => {
    windowWithConfig.RKV_CONFIG = { serviceArea: '  Shahdol  ' };
    expect((await loadConfig()).serviceArea).toBe('Shahdol');

    windowWithConfig.RKV_CONFIG = { serviceArea: '   ' };
    expect((await loadConfig()).serviceArea).toBe('Shahdol, Madhya Pradesh and nearby areas');
  });

  it('lets an explicitly empty contact value override the default', async () => {
    // Documents the precondition behind the "silent submit" defect: callers
    // must handle an empty string, which is why the form needs a setup notice.
    windowWithConfig.RKV_CONFIG = { electricianWhatsApp: '', coordinatorWhatsApp: '' };
    const config = await loadConfig();
    expect(config.electricianWhatsApp).toBe('');
    expect(config.coordinatorWhatsApp).toBe('');
  });

});
