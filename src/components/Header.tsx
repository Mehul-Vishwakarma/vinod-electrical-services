import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';

export const Header: React.FC = () => {
  const { language, setLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { openModal } = useEnquiryModal();
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <a className="skip-link" href="#main">
        {t('Skip to content', 'मुख्य सामग्री पर जाएँ')}
      </a>

      <header className={`site-header ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container header-inner" style={{ justifyContent: 'space-between', gap: '16px' }}>
          <Link to="/" className="brand" aria-label="Vinod Electrical Services home">
            <img
              className="brand-logo"
              src="/assets/logo.png"
              alt="Vinod Electrical Services"
              width={44}
              height={44}
              loading="eager"
            />
            <span className="brand-copy">
              <strong>Vinod Electrical Services</strong>
              <small>SHAHDOL · MADHYA PRADESH</small>
            </span>
          </Link>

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
              className="theme-toggle"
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
              className="button button-small button-yellow header-booking-btn"
              onClick={() => openModal()}
              style={{
                fontWeight: 800,
                whiteSpace: 'nowrap',
                gap: '6px',
                borderRadius: '12px',
                padding: '9px 15px',
                fontSize: '13px'
              }}
            >
              <span>⚡</span>
              <span>{t('Book Work', 'काम बुक करें')}</span>
            </button>
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
