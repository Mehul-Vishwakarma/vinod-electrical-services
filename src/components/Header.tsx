import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

export const Header: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const headerRef = useRef<HTMLElement>(null);

  const callHref = telHref(config.electricianPhone);
  const waHref = whatsappHref(config.electricianWhatsApp);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  // Handle scroll effect for glassmorphism header
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Click outside and escape key handling
  useEffect(() => {
    if (!mobileOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setMobileOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth > 900) {
        setMobileOpen(false);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('click', handleClickOutside);
    window.addEventListener('resize', handleResize);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('click', handleClickOutside);
      window.removeEventListener('resize', handleResize);
    };
  }, [mobileOpen]);

  const navLinks = [
    { to: '/services', en: 'Services', hi: 'सेवाएँ' },
    { to: '/about', en: 'About', hi: 'हमारे बारे में' },
    { to: '/area', en: 'Service Area', hi: 'सेवा क्षेत्र' },
    { to: '/faq', en: 'FAQ', hi: 'सवाल-जवाब' },
    { to: '/contact', en: 'Contact', hi: 'संपर्क' }
  ];

  return (
    <>
      <a className="skip-link" href="#main">
        {t('Skip to content', 'मुख्य सामग्री पर जाएँ')}
      </a>

      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`} ref={headerRef}>
        <div className="container header-inner">
          <Link to="/" className="brand" aria-label="Vinod Electrical Services home">
            <img
              className="brand-logo"
              src="/assets/logo.png"
              alt="Vinod Electrical Services"
              width={46}
              height={46}
              loading="eager"
            />
            <span className="brand-copy">
              <strong>Vinod Electrical Services</strong>
              <small>SHAHDOL · MADHYA PRADESH</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label={t('Primary navigation', 'मुख्य नेविगेशन')}>
            {navLinks.map((link) => {
              const isActive = location.pathname === link.to;
              return (
                <Link
                  key={link.to}
                  to={link.to}
                  className={isActive ? 'is-active' : ''}
                  aria-current={isActive ? 'page' : undefined}
                >
                  {t(link.en, link.hi)}
                </Link>
              );
            })}
          </nav>

          <div className="header-actions">
            {config.instagramUrl && (
              <a
                className="instagram-header-btn"
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram @vinod_kumar_vishwakarma_sdl"
                title="Instagram @vinod_kumar_vishwakarma_sdl"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '50%',
                  background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                  color: '#ffffff',
                  transition: 'transform 0.2s ease, opacity 0.2s ease',
                  flexShrink: 0
                }}
              >
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            )}

            <button
              className="theme-toggle"
              id="themeToggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('Switch to light mode', 'लाइट मोड में बदलें') : t('Switch to dark mode', 'डार्क मोड में बदलें')}
              title={theme === 'dark' ? t('Switch to light mode', 'लाइट मोड में बदलें') : t('Switch to dark mode', 'डार्क मोड में बदलें')}
            >
              {theme === 'dark' ? (
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
                </svg>
              )}
            </button>

            <button
              className="lang-toggle"
              type="button"
              onClick={toggleLanguage}
              aria-label={language === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
            >
              {language === 'hi' ? 'EN' : 'हि'}
            </button>

            <Link className="button button-small button-yellow desktop-only-cta" to="/contact">
              {t('Request Service', 'सेवा के लिए पूछें')}
            </Link>

            <button
              className={`nav-toggle ${mobileOpen ? 'is-open' : ''}`}
              type="button"
              onClick={() => setMobileOpen(!mobileOpen)}
              aria-expanded={mobileOpen}
              aria-controls="mobileNav"
              aria-label={t('Open or close the menu', 'मेनू खोलें या बंद करें')}
            >
              <svg className="icon nav-toggle-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                {mobileOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
              <span>{mobileOpen ? t('Close', 'बंद करें') : t('Menu', 'मेनू')}</span>
            </button>
          </div>

          <nav
            className={`mobile-nav ${mobileOpen ? 'is-active' : ''}`}
            id="mobileNav"
            aria-label={t('Mobile navigation', 'मोबाइल नेविगेशन')}
            hidden={!mobileOpen}
          >
            <div className="mobile-nav-links">
              {navLinks.map((link) => {
                const isActive = location.pathname === link.to;
                return (
                  <Link
                    key={link.to}
                    to={link.to}
                    className={isActive ? 'is-active' : ''}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={() => setMobileOpen(false)}
                  >
                    <span>{t(link.en, link.hi)}</span>
                    <svg className="icon nav-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  </Link>
                );
              })}
            </div>

            <div className="mobile-nav-actions">
              <Link
                className="button button-yellow w-full"
                to="/contact"
                onClick={() => setMobileOpen(false)}
              >
                {t('Request Electrical Service', 'इलेक्ट्रिकल सेवा के लिए संपर्क करें')}
              </Link>

              {callHref && (
                <a className="button button-outline w-full" href={callHref}>
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z" />
                  </svg>
                  <span>{t('Call Electrician Now', 'अभी इलेक्ट्रीशियन को कॉल करें')}</span>
                </a>
              )}

              {waHref && (
                <a className="button button-outline w-full" href={waHref} target="_blank" rel="noopener noreferrer">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m2 4v1.5h12V8zm0 3.5V13h8v-1.5z" />
                  </svg>
                  <span>{t('WhatsApp Direct', 'WhatsApp सीधा संपर्क')}</span>
                </a>
              )}
            </div>
          </nav>
        </div>
      </header>
    </>
  );
};

export default Header;
