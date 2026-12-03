import React, { useState, useEffect } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

const NAV_ITEMS = [
  { to: '/services', en: 'Services', hi: 'सेवाएँ' },
  { to: '/about', en: 'About', hi: 'परिचय' },
  { to: '/area', en: 'Area', hi: 'इलाका' },
  { to: '/faq', en: 'FAQ', hi: 'सवाल-जवाब' },
  { to: '/contact', en: 'Contact', hi: 'संपर्क' }
];

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { openModal } = useEnquiryModal();
  const { pathname } = useLocation();
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  const callHref = telHref(config.electricianPhone) || telHref(config.coordinatorPhone);
  const waHref = whatsappHref(config.electricianWhatsApp) || whatsappHref(config.coordinatorWhatsApp);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [menuOpen]);

  return (
    <>
      <a className="skip-link" href="#main">
        {t('Skip to content', 'मुख्य सामग्री पर जाएँ')}
      </a>

      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''} ${menuOpen ? 'is-menu-open' : ''}`}>
        <div className="container header-inner" style={{ justifyContent: 'space-between', gap: '16px' }}>
          <Link to="/" className="brand" aria-label="Vinod Electrical Services home">
            <img
              className="brand-logo"
              src="/assets/logo.png"
              alt="Vinod Electrical Services"
              width={44}
              height={44}
              loading="eager"
              decoding="async"
            />
            <span className="brand-copy">
              <strong>Vinod Electrical Services</strong>
              <small>SHAHDOL · MADHYA PRADESH</small>
            </span>
          </Link>

          <nav className="desktop-nav" aria-label={t('Primary navigation', 'मुख्य नेविगेशन')}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              >
                {t(item.en, item.hi)}
              </NavLink>
            ))}
          </nav>

          <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            {/* Prominent, Clean Language Switcher */}
            <div className="ios-lang-segment" role="group" aria-label={t('Select language', 'भाषा चुनें')}>
              <button
                type="button"
                className={`ios-lang-btn ${language === 'hi' ? 'is-active' : ''}`}
                onClick={() => setLanguage('hi')}
                title="हिंदी में देखें"
              >
                हिंदी
              </button>
              <button
                type="button"
                className={`ios-lang-btn ${language === 'en' ? 'is-active' : ''}`}
                onClick={() => setLanguage('en')}
                title="View in English"
              >
                English
              </button>
            </div>

            {config.instagramUrl && (
              <a
                className="header-insta-circle"
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram @vinod_kumar_vishwakarma_sdl"
                aria-label="Instagram"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: '38px',
                  height: '38px',
                  borderRadius: '11px',
                  background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                  color: '#ffffff',
                  boxShadow: '0 4px 12px rgba(220, 39, 67, 0.25)',
                  flexShrink: 0
                }}
              >
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
              </a>
            )}

            <button
              className="theme-toggle header-theme-toggle"
              id="themeToggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('Switch to light mode', 'लाइट मोड में बदलें') : t('Switch to dark mode', 'डार्क मोड में बदलें')}
              title={theme === 'dark' ? t('Switch to light mode', 'लाइट मोड में बदलें') : t('Switch to dark mode', 'डार्क मोड में बदलें')}
              style={{ minWidth: '38px', height: '38px', padding: 0 }}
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
              type="button"
              className="btn btn--sm btn--yellow header-book-btn"
              onClick={() => openModal()}
              aria-label={t('Book Work', 'काम बुक करें')}
            >
              <span>⚡</span>
              <span>{t('Book Work', 'काम बुक करें')}</span>
            </button>

            <button
              type="button"
              className="nav-toggle"
              aria-expanded={menuOpen}
              aria-controls="primary-mobile-nav"
              aria-label={menuOpen ? t('Close menu', 'मेन्यू बंद करें') : t('Open menu', 'मेन्यू खोलें')}
              onClick={() => setMenuOpen((open) => !open)}
            >
              {menuOpen ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M6 6l12 12M18 6L6 18" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        <div className={`mobile-nav ${menuOpen ? 'is-open' : ''}`} id="primary-mobile-nav">
          <nav className="mobile-nav-links" aria-label={t('Mobile navigation', 'मोबाइल नेविगेशन')}>
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) => (isActive ? 'is-active' : undefined)}
              >
                {t(item.en, item.hi)}
              </NavLink>
            ))}
          </nav>

          <div className="mobile-nav-actions">
            <button
              type="button"
              className="btn btn--yellow"
              onClick={() => {
                setMenuOpen(false);
                openModal();
              }}
            >
              ⚡ {t('Book Work Online', 'काम बुक करें')}
            </button>
            {callHref && (
              <a className="btn btn--outline" href={callHref}>
                📞 {t('Call', 'कॉल करें')}
              </a>
            )}
            {waHref && (
              <a className="btn btn--wa" href={waHref} target="_blank" rel="noopener noreferrer">
                💬 WhatsApp
              </a>
            )}
            <button
              type="button"
              className="btn btn--outline mobile-nav-theme"
              onClick={toggleTheme}
            >
              {theme === 'dark'
                ? t('☀️ Switch to light mode', '☀️ लाइट मोड चुनें')
                : t('🌙 Switch to dark mode', '🌙 डार्क मोड चुनें')}
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
