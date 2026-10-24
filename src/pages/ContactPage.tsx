import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { telHref, whatsappHref, digitsOnly } from '../utils/phone';
import { EnquiryForm } from '../components/EnquiryForm';
import { CTASection } from '../components/CTASection';

export const ContactPage: React.FC = () => {
  const { t } = useLanguage();

  const electricianCallHref = telHref(config.electricianPhone);
  const electricianWaHref = whatsappHref(config.electricianWhatsApp);
  const electricianName = config.electricianDisplayName || 'Vinod Kumar Vishwakarma';

  const coordinatorCallHref = telHref(config.coordinatorPhone);
  const coordinatorWaHref = whatsappHref(config.coordinatorWhatsApp);
  const coordinatorName = config.coordinatorDisplayName || '';

  const isCoordinatorDuplicate =
    (coordinatorName && coordinatorName === electricianName) ||
    (digitsOnly(config.electricianPhone) !== '' &&
      digitsOnly(config.electricianPhone) === digitsOnly(config.coordinatorPhone) &&
      digitsOnly(config.electricianWhatsApp) !== '' &&
      digitsOnly(config.electricianWhatsApp) === digitsOnly(config.coordinatorWhatsApp));

  const showCoordinatorRow = !isCoordinatorDuplicate && (coordinatorCallHref || coordinatorWaHref);

  const businessEmail = String(config.businessEmail || '').trim();
  const isEmailValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail);

  const instagramUrl = String(config.instagramUrl || '').trim();
  const isInstagramValid = /^https:\/\/(www\.)?instagram\.com\//i.test(instagramUrl);

  const linkedinUrl = String(config.linkedinUrl || '').trim();
  const isLinkedInValid = /^https:\/\/(www\.)?linkedin\.com\//i.test(linkedinUrl);

  return (
    <main id="main" tabIndex={-1}>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow">{t('Contact & enquiries', 'संपर्क और enquiry')}</p>
          <h1>
            {t('Tell us about ', 'अपने काम के बारे में ')}
            <em>{t('your work.', 'बताएँ।')}</em>
          </h1>
          <p>
            {t(
              'Call or WhatsApp directly, or use the enquiry form below. Work is confirmed based on details and availability.',
              'कॉल या WhatsApp पर सीधे बात करें, या नीचे enquiry फॉर्म भरें। काम की पुष्टि जानकारी और उपलब्धता के आधार पर होती है।'
            )}
          </p>
        </div>
      </section>

      <section className="contact-section" id="contact">
        <div className="container contact-layout">
          <div className="contact-copy">
            <h2>{t('Contact & enquiries', 'संपर्क और enquiry')}</h2>
            <p>
              {t(
                'Call or WhatsApp directly, or send the details through the enquiry form. Work is confirmed based on details and availability.',
                'कॉल या WhatsApp पर सीधे बात करें, या enquiry फॉर्म से जानकारी भेजें। काम जानकारी और उपलब्धता के आधार पर तय होता है।'
              )}
            </p>

            <div className="contact-methods">
              <div>
                <span className="contact-symbol" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                    <circle cx="12" cy="10" r="2.5" />
                  </svg>
                </span>
                <span>
                  <small>{t('Service area', 'सेवा क्षेत्र')}</small>
                  <strong>{t(config.serviceArea || 'Shahdol, Madhya Pradesh and nearby areas', 'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्र')}</strong>
                </span>
              </div>

              <div>
                <span className="contact-symbol" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M12 2v20M17 6H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
                  </svg>
                </span>
                <span>
                  <small>{t('Pricing', 'लागत')}</small>
                  <strong>{t('The rate is decided after we discuss your work', 'काम पर बात करने के बाद दर तय होती है')}</strong>
                </span>
              </div>

              {isEmailValid && (
                <div>
                  <span className="contact-symbol" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                      <path d="M4 4h16v16H4zM4 6l8 6 8-6" />
                    </svg>
                  </span>
                  <span>
                    <small>{t('Email', 'ईमेल')}</small>
                    <strong>
                      <a className="text-linkish" href={`mailto:${businessEmail}`}>
                        {businessEmail}
                      </a>
                    </strong>
                  </span>
                </div>
              )}

              {isInstagramValid && (
                <div>
                  <span className="contact-symbol" aria-hidden="true" style={{ background: 'linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%)', color: '#ffffff', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', justifyContent: 'center' }}>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                      <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                    </svg>
                  </span>
                  <span>
                    <small>Instagram Profile</small>
                    <strong>
                      <a className="text-linkish" href={instagramUrl} target="_blank" rel="noopener noreferrer" style={{ color: '#e1306c', fontWeight: 700 }}>
                        @vinod_kumar_vishwakarma_sdl
                      </a>
                    </strong>
                  </span>
                </div>
              )}

              {isLinkedInValid && (
                <div>
                  <span className="contact-symbol" aria-hidden="true">
                    <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.46 10.9v8.37H9.25V10.9H6.46M7.86 6.64a1.6 1.6 0 1 0 1.6 1.6 1.6 1.6 0 0 0-1.6-1.6z"/>
                    </svg>
                  </span>
                  <span>
                    <small>LinkedIn</small>
                    <strong>
                      <a className="text-linkish" href={linkedinUrl} target="_blank" rel="noopener noreferrer">
                        LinkedIn Profile
                      </a>
                    </strong>
                  </span>
                </div>
              )}
            </div>

            <div className="contact-prep">
              <h3>{t('Include these details in your enquiry', 'enquiry में ये जानकारी शामिल करें')}</h3>
              <ul>
                <li>{t('The type of work (fan, switchboard, wiring, etc.)', 'काम का प्रकार (फैन, स्विचबोर्ड, वायरिंग आदि)')}</li>
                <li>{t('Your area or locality', 'आपका इलाका या लोकेशन')}</li>
                <li>{t('A photo or short video, if available', 'फोटो या छोटा वीडियो, अगर उपलब्ध हो')}</li>
                <li>{t('Preferred contact method — call or WhatsApp', 'संपर्क का पसंदीदा तरीका — कॉल या WhatsApp')}</li>
              </ul>
            </div>

            <div className="contact-persons">
              {(electricianCallHref || electricianWaHref) && (
                <div className="contact-person">
                  <div className="person-label">
                    <small>{t('Electrician', 'इलेक्ट्रिशियन')}</small>
                    <strong>{electricianName}</strong>
                  </div>
                  <div className="person-actions">
                    {electricianCallHref && (
                      <a className="button button-small button-yellow" href={electricianCallHref}>
                        <span>{t('Call', 'कॉल')}</span>
                      </a>
                    )}
                    {electricianWaHref && (
                      <a className="button button-small button-outline" href={electricianWaHref} target="_blank" rel="noopener noreferrer">
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              )}

              {showCoordinatorRow && (
                <div className="contact-person">
                  <div className="person-label">
                    <small>{t('Enquiry coordinator', 'Enquiry समन्वयक')}</small>
                    <strong>{coordinatorName || t('Enquiry coordinator', 'Enquiry समन्वयक')}</strong>
                  </div>
                  <div className="person-actions">
                    {coordinatorCallHref && (
                      <a className="button button-small button-yellow" href={coordinatorCallHref}>
                        <span>{t('Call', 'कॉल')}</span>
                      </a>
                    )}
                    {coordinatorWaHref && (
                      <a className="button button-small button-outline" href={coordinatorWaHref} target="_blank" rel="noopener noreferrer">
                        WhatsApp
                      </a>
                    )}
                  </div>
                </div>
              )}
            </div>
          </div>

          <div className="contact-side">
            <EnquiryForm />
          </div>
        </div>
      </section>

      <CTASection secondaryTo="/faq" secondaryEn="See FAQs" secondaryHi="सवाल देखें" />
    </main>
  );
};
