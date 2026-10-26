import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';
import { EnquiryForm } from '../components/EnquiryForm';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();
  const electricianCallHref = telHref(config.electricianPhone);
  const electricianWaHref = whatsappHref(config.electricianWhatsApp);

  return (
    <main id="main" tabIndex={-1} className="ios-clean-main">
      <section className="contact-section ios-section-compact" id="contact">
        <div className="container contact-layout">
          <div className="contact-copy">
            <span className="ios-kicker">{t('DIRECT CONTACT', 'सीधा संपर्क')}</span>
            <h1 style={{ fontSize: 'clamp(26px, 4vw, 38px)', marginBottom: '12px', color: 'var(--navy)' }}>
              {t('Book or Call Directly', 'सीधे कॉल करें या काम बुक करें')}
            </h1>
            <p>
              {t(
                'Vinod Kumar Vishwakarma — Shahdol, Madhya Pradesh (16 Years of Experience).',
                'विनोद कुमार विश्वकर्मा — शाहडोल, मध्य प्रदेश (16 वर्षों का अनुभव)।'
              )}
            </p>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '12px', marginTop: '20px' }}>
              <button
                type="button"
                className="ios-big-action-btn ios-btn-book"
                onClick={() => openModal()}
              >
                <span className="ios-btn-emoji">⚡</span>
                <div className="ios-btn-text">
                  <strong>{t('Book Work Online', 'ऑनलाइन काम बुक करें')}</strong>
                  <small>{t('Simple 1-click booking form', 'आसान 1-क्लिक बुकिंग फॉर्म')}</small>
                </div>
              </button>

              {electricianCallHref && (
                <a className="ios-big-action-btn ios-btn-call" href={electricianCallHref}>
                  <span className="ios-btn-emoji">📞</span>
                  <div className="ios-btn-text">
                    <strong>{t('Call: ', 'कॉल करें: ') + config.electricianPhone}</strong>
                    <small>{t('Tap to dial directly', 'सीधे बात करने के लिए दबाएँ')}</small>
                  </div>
                </a>
              )}

              {electricianWaHref && (
                <a
                  className="ios-big-action-btn ios-btn-wa"
                  href={electricianWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="ios-btn-emoji">💬</span>
                  <div className="ios-btn-text">
                    <strong>{t('Direct WhatsApp: ', 'WhatsApp करें: ') + config.electricianWhatsApp}</strong>
                    <small>{t('Send photo or message on WhatsApp', 'WhatsApp पर फोटो या मैसेज भेजें')}</small>
                  </div>
                </a>
              )}

              {config.instagramUrl && (
                <a
                  className="ios-big-action-btn ios-btn-insta"
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="ios-btn-emoji" aria-hidden="true">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </span>
                  <div className="ios-btn-text">
                    <strong>{t('Instagram Profile', 'इंस्टाग्राम प्रोफाइल')}</strong>
                    <small>@vinod_kumar_vishwakarma_sdl</small>
                  </div>
                </a>
              )}
            </div>
          </div>

          <div className="contact-side">
            <EnquiryForm />
          </div>
        </div>
      </section>
    </main>
  );
};
