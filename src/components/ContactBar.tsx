import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

export const ContactBar: React.FC = () => {
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();
  const barCallHref = telHref(config.coordinatorPhone) || telHref(config.electricianPhone);
  const barWaHref = whatsappHref(config.coordinatorWhatsApp) || whatsappHref(config.electricianWhatsApp);

  const hasCall = Boolean(barCallHref);
  const hasWa = Boolean(barWaHref);
  const hasInsta = Boolean(config.instagramUrl);

  useEffect(() => {
    document.body.classList.add('has-bar');
    return () => {
      document.body.classList.remove('has-bar');
    };
  }, []);

  return (
    <nav
      className="contact-bar"
      id="contactBar"
      style={{
        gridTemplateColumns: `repeat(${[hasCall, true, hasWa, hasInsta].filter(Boolean).length}, 1fr)`
      }}
      aria-label={t('Quick contact', 'त्वरित संपर्क')}
    >
      {hasCall && (
        <a className="bar-call" href={barCallHref} title={t('Call Electrician', 'कॉल करें')}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z"/>
          </svg>
          <span>{t('Call', 'कॉल')}</span>
        </a>
      )}

      <button
        type="button"
        className="bar-book"
        onClick={() => openModal()}
        title={t('Book Work Online', 'काम बुक करें')}
        style={{
          background: 'var(--yellow)',
          color: 'var(--navy)',
          fontWeight: 800,
          border: 'none',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: '5px',
          cursor: 'pointer'
        }}
      >
        <span style={{ fontSize: '15px' }}>⚡</span>
        <span>{t('Book Work', 'काम बुक करें')}</span>
      </button>

      {hasWa && (
        <a className="bar-wa" href={barWaHref} target="_blank" rel="noopener noreferrer" title="WhatsApp Chat">
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m2 4v1.5h12V8zm0 3.5V13h8v-1.5z"/>
          </svg>
          <span>WhatsApp</span>
        </a>
      )}

      {hasInsta && (
        <a
          className="bar-insta"
          href={config.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          title="Instagram @vinod_kumar_vishwakarma_sdl"
          aria-label="Instagram"
        >
          <span className="insta-icon-badge" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
              <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
              <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
              <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
            </svg>
          </span>
          <span>{t('Insta', 'इंस्टा')}</span>
        </a>
      )}
    </nav>
  );
};

export default ContactBar;
