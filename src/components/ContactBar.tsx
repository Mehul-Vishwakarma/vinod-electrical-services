import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

export const ContactBar: React.FC = () => {
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();
  const { pathname } = useLocation();
  const isAdmin = /admin|schedule/i.test(pathname);
  const barCallHref = telHref(config.coordinatorPhone) || telHref(config.electricianPhone);
  const barWaHref = whatsappHref(config.coordinatorWhatsApp) || whatsappHref(config.electricianWhatsApp);

  const hasCall = Boolean(barCallHref);
  const hasWa = Boolean(barWaHref);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (isAdmin) return;
    document.body.classList.add('has-bar');
    return () => {
      document.body.classList.remove('has-bar');
    };
  }, [isAdmin]);

  useEffect(() => {
    if (isAdmin) return;
    const onScroll = () => setVisible(window.scrollY > 360);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [isAdmin]);

  if (isAdmin) return null;

  return (
    <nav
      className="contact-bar"
      id="contactBar"
      hidden={!visible}
      style={{
        gridTemplateColumns: `repeat(${[hasCall, true, hasWa].filter(Boolean).length}, 1fr)`
      }}
      aria-label={t('Quick contact', 'त्वरित संपर्क')}
    >
      {hasCall && (
        <a className="btn btn--outline bar-call" href={barCallHref} title={t('Call Electrician', 'कॉल करें')}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z"/>
          </svg>
          <span>{t('Call', 'कॉल')}</span>
        </a>
      )}

      <button
        type="button"
        className="btn btn--yellow bar-book"
        onClick={() => openModal()}
        title={t('Book Work Online', 'काम बुक करें')}
      >
        <span style={{ fontSize: '15px' }}>⚡</span>
        <span>{t('Book Work', 'काम बुक करें')}</span>
      </button>

      {hasWa && (
        <a className="btn btn--wa bar-wa" href={barWaHref} target="_blank" rel="noopener noreferrer" title="WhatsApp Chat">
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m2 4v1.5h12V8zm0 3.5V13h8v-1.5z"/>
          </svg>
          <span>WhatsApp</span>
        </a>
      )}

    </nav>
  );
};

export default ContactBar;
