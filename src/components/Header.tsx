import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

export const Header: React.FC = () => {
  const { language, toggleLanguage, t } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const { openModal } = useEnquiryModal();
  const [isScrolled, setIsScrolled] = useState(false);

  const callHref = telHref(config.electricianPhone);
  const waHref = whatsappHref(config.electricianWhatsApp);

  // Handle scroll effect for subtle glassmorphism header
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
        <div className="container header-inner" style={{ justifyContent: 'space-between', gap: '12px' }}>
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

          {/* Direct Action Hub: Call, Book Form, WhatsApp, Instagram (Replacing old nav) */}
          <div className="header-actions" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            {callHref && (
              <a
                className="header-direct-btn header-call-btn"
                href={callHref}
                title={t('Call 9752399005', 'सीधे कॉल करें')}
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  border: '1px solid var(--line-strong)',
                  background: 'var(--white)',
                  color: 'var(--navy)',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                <span>📞</span>
                <span className="header-btn-label">{t('Call', 'कॉल')}</span>
              </a>
            )}

            <button
              type="button"
              className="button button-small button-yellow header-booking-btn"
              onClick={() => openModal()}
              title={t('1-Click Booking Form', 'बुकिंग फॉर्म')}
              style={{
                fontWeight: 800,
                whiteSpace: 'nowrap',
                gap: '5px',
                borderRadius: '10px',
                padding: '8px 12px',
                fontSize: '12.5px'
              }}
            >
              <span>⚡</span>
              <span>{t('Book Form', 'बुकिंग फॉर्म')}</span>
            </button>

            {waHref && (
              <a
                className="header-direct-btn header-wa-btn"
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                title="WhatsApp Direct"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  background: '#25D366',
                  color: '#ffffff',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                <span>💬</span>
                <span className="header-btn-label">WhatsApp</span>
              </a>
            )}

            {config.instagramUrl && (
              <a
                className="header-direct-btn header-insta-btn"
                href={config.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                title="Instagram @vinod_kumar_vishwakarma_sdl"
                aria-label="Instagram"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '8px 12px',
                  borderRadius: '10px',
                  background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)',
                  color: '#ffffff',
                  fontSize: '12.5px',
                  fontWeight: 700,
                  textDecoration: 'none'
                }}
              >
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                </svg>
                <span className="header-btn-label">Insta</span>
              </a>
            )}

            <button
              className="lang-toggle"
              type="button"
              onClick={toggleLanguage}
              aria-label={language === 'hi' ? 'Switch to English' : 'हिंदी में बदलें'}
              title={language === 'hi' ? 'English' : 'हिंदी'}
              style={{ minWidth: '38px', height: '38px', padding: '0 8px' }}
            >
              {language === 'hi' ? 'EN' : 'हि'}
            </button>

            <button
              className="theme-toggle"
              id="themeToggle"
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? t('Switch to light mode', 'लाइट मोड में बदलें') : t('Switch to dark mode', 'डार्क मोड में बदलें')}
              title={theme === 'dark' ? t('Switch to light mode', 'लाइट मोड में बदलें') : t('Switch to dark mode', 'डार्क मोड में बदलें')}
              style={{ minWidth: '38px', height: '38px', padding: '0 8px' }}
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
          </div>
        </div>
      </header>
    </>
  );
};

export default Header;
