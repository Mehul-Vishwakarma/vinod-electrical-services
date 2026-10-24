import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { whatsappHref } from '../utils/phone';

export const NotFoundPage: React.FC = () => {
  const { t } = useLanguage();
  const waHref = whatsappHref(config.electricianWhatsApp);

  return (
    <main id="main" tabIndex={-1} className="section section--paper" style={{ minHeight: '65vh', display: 'grid', placeItems: 'center' }}>
      <div className="container" style={{ maxWidth: '640px', textAlign: 'center' }}>
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          justifyContent: 'center',
          width: '72px',
          height: '72px',
          borderRadius: '50%',
          background: 'var(--yellow-soft)',
          color: 'var(--navy)',
          marginBottom: '20px'
        }}>
          <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" style={{ width: '36px', height: '36px' }} aria-hidden="true">
            <path d="M12 9v4m0 4h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
          </svg>
        </div>

        <p className="eyebrow" style={{ justifyContent: 'center' }}>
          <span>404 · {t('Page Not Found', 'पेज नहीं मिला')}</span>
        </p>

        <h1 style={{ fontSize: 'clamp(28px, 4vw, 40px)', margin: '0 0 16px', color: 'var(--navy)' }}>
          {t('Page link not found', 'पेज का लिंक नहीं मिला')}
        </h1>

        <p style={{ fontSize: '16px', color: 'var(--muted)', marginBottom: '32px', lineHeight: 1.7 }}>
          {t(
            'The page you are looking for might have been moved or does not exist. Choose where you would like to go next.',
            'जिस पेज को आप ढूंढ रहे हैं वह बदल दिया गया है या मौजूद नहीं है। नीचे दिए गए विकल्पों में से चुनें।'
          )}
        </p>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', justifyContent: 'center' }}>
          <Link to="/" className="button button-yellow">
            <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>{t('Go to Home', 'होम पेज पर जाएँ')}</span>
          </Link>

          <Link to="/services" className="button button-outline">
            <span>{t('View Services', 'सेवाएँ देखें')}</span>
          </Link>

          {waHref && (
            <a href={waHref} target="_blank" rel="noopener noreferrer" className="button button-outline">
              <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m2 4v1.5h12V8zm0 3.5V13h8v-1.5z" />
              </svg>
              <span>{t('WhatsApp Support', 'WhatsApp मदद')}</span>
            </a>
          )}
        </div>
      </div>
    </main>
  );
};

export default NotFoundPage;
