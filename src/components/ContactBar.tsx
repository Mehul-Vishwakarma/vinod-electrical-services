import React, { useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

export const ContactBar: React.FC = () => {
  const { t } = useLanguage();
  const barCallHref = telHref(config.coordinatorPhone) || telHref(config.electricianPhone);
  const barWaHref = whatsappHref(config.coordinatorWhatsApp) || whatsappHref(config.electricianWhatsApp);

  const hasCall = Boolean(barCallHref);
  const hasWa = Boolean(barWaHref);
  const count = (hasCall ? 1 : 0) + (hasWa ? 1 : 0);

  useEffect(() => {
    if (count > 0) {
      document.body.classList.add('has-bar');
    } else {
      document.body.classList.remove('has-bar');
    }
    return () => {
      document.body.classList.remove('has-bar');
    };
  }, [count]);

  if (count === 0) return null;

  return (
    <nav
      className="contact-bar"
      id="contactBar"
      hidden={false}
      style={count === 1 ? { gridTemplateColumns: '1fr' } : undefined}
      aria-label={t('Quick contact', 'त्वरित संपर्क')}
    >
      {hasCall && (
        <a className="bar-call" href={barCallHref}>
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z"/>
          </svg>
          <span>{t('Call', 'कॉल करें')}</span>
        </a>
      )}
      {hasWa && (
        <a className="bar-wa" href={barWaHref} target="_blank" rel="noopener noreferrer">
          <svg className="icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
            <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m2 4v1.5h12V8zm0 3.5V13h8v-1.5z"/>
          </svg>
          <span>WhatsApp</span>
        </a>
      )}
    </nav>
  );
};
