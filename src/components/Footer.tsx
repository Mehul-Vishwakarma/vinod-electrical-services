import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

export const Footer: React.FC = () => {
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();
  const callHref = telHref(config.electricianPhone);
  const waHref = whatsappHref(config.electricianWhatsApp);

  const scrollToTop = (e: React.MouseEvent) => {
    e.preventDefault();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="site-footer">
      <div className="container footer-main">
        <div className="footer-brand-col">
          <Link className="brand footer-brand" to="/" aria-label="Vinod Electrical Services home">
            <img className="brand-logo" src="/assets/logo.png" alt="" width={48} height={48} loading="lazy" decoding="async" />
            <span className="brand-copy">
              <strong>Vinod Electrical Services</strong>
              <small>SHAHDOL · MADHYA PRADESH</small>
            </span>
          </Link>
          <p className="footer-about">
            {t(
              'Electrical fitting, repairs and wiring for homes, shops and commercial projects in Shahdol, Madhya Pradesh.',
              'शाहडोल, मध्य प्रदेश में घर, दुकान और कमर्शियल प्रोजेक्ट्स के लिए इलेक्ट्रिकल फिटिंग, रिपेयर और वायरिंग।'
            )}
          </p>
        </div>

        <div className="footer-col">
          <h3>{t('Direct Actions', 'सीधा संपर्क व बुकिंग')}</h3>
          <div className="footer-contact">
            <button
              type="button"
              className="btn btn--yellow btn--sm"
              onClick={() => openModal()}
              style={{ width: '100%', justifyContent: 'center', fontWeight: 800 }}
            >
              ⚡ {t('Book Electrical Work', 'बिजली का काम बुक करें')}
            </button>
          </div>
        </div>

        <div className="footer-col">
          <h3>{t('Contact', 'संपर्क')}</h3>
          <div className="footer-contact">
            {callHref && (
              <a href={callHref}>
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z"/>
                </svg>
                <span>{t('Call', 'कॉल करें')}</span>
              </a>
            )}
            {waHref && (
              <a href={waHref} target="_blank" rel="noopener noreferrer">
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m2 4v1.5h12V8zm0 3.5V13h8v-1.5z"/>
                </svg>
                <span>WhatsApp</span>
              </a>
            )}
            {config.instagramUrl && (
              <a href={config.instagramUrl} target="_blank" rel="noopener noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: '6px' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', width: '20px', height: '20px', borderRadius: '4px', background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color: '#fff' }}>
                  <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                </span>
                <span>Instagram (@vinod_kumar_vishwakarma_sdl)</span>
              </a>
            )}
            {config.linkedinUrl && (
              <a href={config.linkedinUrl} target="_blank" rel="noopener noreferrer">
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                  <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.64a1.6 1.6 0 1 0 1.6 1.6 1.6 1.6 0 0 0-1.6-1.6z"/>
                </svg>
                <span>LinkedIn</span>
              </a>
            )}
            <span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/>
                <circle cx="12" cy="10" r="2.5"/>
              </svg>
              <span>{t(config.serviceArea || 'Shahdol, Madhya Pradesh and nearby', 'शाहडोल, मध्य प्रदेश और आसपास')}</span>
            </span>
            <Link to="/contact">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 4h16v16H4zM4 6l8 6 8-6"/>
              </svg>
              <span>{t('Enquiry form', 'enquiry फॉर्म')}</span>
            </Link>
          </div>
        </div>
      </div>

      <div className="container footer-meta">
        <span>
          © {new Date().getFullYear()} Vinod Electrical Services
          <Link
            to="/admin"
            aria-label="Admin"
            title="Admin Panel"
            style={{
              display: 'inline-block',
              width: '2px',
              height: '2px',
              backgroundColor: 'rgba(255, 255, 255, 0.4)',
              borderRadius: '50%',
              marginLeft: '6px',
              verticalAlign: 'middle',
              cursor: 'pointer',
              textDecoration: 'none'
            }}
          />
        </span>
        <div className="footer-utility">
          <span>{t('Residential · Commercial · Projects', 'घर · दुकान · प्रोजेक्ट')}</span>
          <a className="back-to-top" href="#top" onClick={scrollToTop} aria-label="Back to top" title="Back to top">
            ↑
          </a>
        </div>
      </div>
    </footer>
  );
};
