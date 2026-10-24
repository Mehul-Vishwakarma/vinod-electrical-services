import React, { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { telHref } from '../utils/phone';
import { CTASection } from '../components/CTASection';

export const ServicesPage: React.FC = () => {
  const { t } = useLanguage();
  const heroCallHref = telHref(config.electricianPhone);
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace('#', ''));
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  return (
    <main id="main" tabIndex={-1}>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow">{t('Services', 'सेवाएँ')}</p>
          <h1>
            {t('Electrical services, ', 'इलेक्ट्रिकल सेवाएँ, ')}
            <em>{t('clearly explained.', 'साफ़ भाषा में।')}</em>
          </h1>
          <p>
            {t(
              'From a single switch to complete wiring and commercial work — send the job details first. Availability and scope are confirmed before work is scheduled.',
              'एक स्विच से लेकर पूरी वायरिंग और कमर्शियल काम तक — पहले काम की जानकारी भेजें। उपलब्धता और दायरा तय होने के बाद ही काम का समय तय होता है।'
            )}
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow" to="/contact">
              <span>{t('Discuss your work', 'काम के बारे में बात करें')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
            {heroCallHref ? (
              <a className="button button-outline-light" href={heroCallHref}>
                <span>{t('Call for service', 'सेवा के लिए कॉल करें')}</span>
              </a>
            ) : (
              <Link className="button button-outline-light" to="/contact">
                <span>{t('Call for service', 'सेवा के लिए कॉल करें')}</span>
              </Link>
            )}
          </div>
        </div>
      </section>

      <section className="section section--paper" id="services">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('Service categories', 'सेवा की श्रेणियाँ')}</p>
              <h2>
                {t('Find the ', 'काम के हिसाब से ')}
                <em>{t('right service.', 'सही सेवा चुनें।')}</em>
              </h2>
            </div>
            <p>
              {t(
                'Every job is different — review what fits and include the details in your enquiry.',
                'हर काम की जानकारी अलग है — नीचे अपनी ज़रूरत देखें और enquiry में काम का विवरण भेजें।'
              )}
            </p>
          </div>

          <div className="service-grid">
            <article className="service-card" id="residential">
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M9 21v-6h6v6" />
                  </svg>
                </span>
                <span className="service-number" aria-hidden="true">01</span>
              </div>
              <h3>{t('Residential electrical', 'घर की इलेक्ट्रिकल सेवाएँ')}</h3>
              <p>
                {t(
                  'Switchboards and switch replacement, sockets, LED and sensor lighting, fan installation, complete electrical fitting for a new home or building, and general issues.',
                  'स्विचबोर्ड और स्विच बदलना, सॉकेट, LED और सेंसर लाइट, फैन फिटिंग, नए घर या बिल्डिंग की पूरी इलेक्ट्रिकल फिटिंग और सामान्य समस्याएँ।'
                )}
              </p>
              <Link to="/contact">
                <span>{t('Enquire about this work', 'इस काम के लिए पूछें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>

            <article className="service-card" id="repair">
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4l-6 6a1.5 1.5 0 0 0 2.1 2.1l6-6a4 4 0 0 0 5.4-5.4l-2.1 2.1-2.1-2.1z" />
                  </svg>
                </span>
                <span className="service-number" aria-hidden="true">02</span>
              </div>
              <h3>{t('Repair & maintenance', 'रिपेयर और मेंटेनेंस')}</h3>
              <p>
                {t(
                  'Ceiling, wall and table fans, capacitors, geyser installation and repair, electric irons and other small household appliances.',
                  'सीलिंग, वॉल और टेबल फैन, कैपेसिटर, गीजर की फिटिंग और रिपेयर, प्रेस और अन्य छोटे घरेलू उपकरणों का काम।'
                )}
              </p>
              <Link to="/contact">
                <span>{t('Enquire about this work', 'इस काम के लिए पूछें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>

            <article className="service-card" id="wiring">
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 2v6m6-6v6M7 8h10v4a5 5 0 0 1-5 5v5" />
                  </svg>
                </span>
                <span className="service-number" aria-hidden="true">03</span>
              </div>
              <h3>{t('Wiring & electrical systems', 'वायरिंग और इलेक्ट्रिकल सिस्टम')}</h3>
              <p>
                {t(
                  'New wiring, MCBs, fuses, distribution boards, inverter-battery and water pump or motor work.',
                  'नई वायरिंग, MCB, फ्यूज, डिस्ट्रीब्यूशन बोर्ड, इन्वर्टर-बैटरी और पानी की मोटर या पंप का काम।'
                )}
              </p>
              <Link to="/contact">
                <span>{t('Enquire about this work', 'इस काम के लिए पूछें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>

            <article className="service-card" id="commercial">
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M3 21h18M5 21V5h9v16M14 9h5v12M8 9h3M8 13h3M8 17h3" />
                  </svg>
                </span>
                <span className="service-number" aria-hidden="true">04</span>
              </div>
              <h3>{t('Commercial & contract work', 'दुकान और कमर्शियल प्रोजेक्ट्स')}</h3>
              <p>
                {t(
                  'Fitting, project work and electrical maintenance contracts for shops, offices, buildings and commercial spaces.',
                  'दुकानों, दफ्तरों, बिल्डिंगों और अन्य कमर्शियल जगहों पर फिटिंग, प्रोजेक्ट वर्क और इलेक्ट्रिकल मेंटेनेंस कॉन्ट्रैक्ट।'
                )}
              </p>
              <Link to="/contact">
                <span>{t('Discuss a project', 'प्रोजेक्ट पर बात करें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>
          </div>

          <p className="disclaimer">
            {t(
              'Services depend on job type and availability. Site visits, materials and pricing are confirmed separately.',
              'सेवाएँ काम के प्रकार और उपलब्धता के अनुसार होंगी। साइट विज़िट, सामग्री और लागत की पुष्टि अलग से की जाएगी।'
            )}
          </p>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split-layout">
          <div className="prose">
            <h2>{t('What to include in your enquiry', 'enquiry में क्या लिखें')}</h2>
            <p>{t('The clearer the details you share, the easier it is to understand the work.', 'जितनी साफ़ जानकारी देंगे, काम को समझना उतना आसान होगा।')}</p>
            <ul>
              <li>{t('The type of work — for example a fan, switchboard, wiring or a full project', 'काम का प्रकार — जैसे फैन, स्विचबोर्ड, वायरिंग या पूरा प्रोजेक्ट')}</li>
              <li>{t('The area or location', 'इलाका या लोकेशन')}</li>
              <li>{t('A photo or short video of the problem, if available', 'समस्या की फोटो या छोटा वीडियो, अगर उपलब्ध हो')}</li>
              <li>{t('Your preferred contact method — call or WhatsApp', 'संपर्क का पसंदीदा तरीका — कॉल या WhatsApp')}</li>
            </ul>
            <p>{t('Submitting the form does not book the work automatically. Availability and scope are confirmed first.', 'फॉर्म भेजने से काम अपने-आप बुक नहीं होता। पहले उपलब्धता और दायरे की पुष्टि की जाती है।')}</p>
          </div>

          <aside className="side-panel">
            <h3>{t('Not sure which service?', 'कौन-सी सेवा चुनें, समझ नहीं आ रहा?')}</h3>
            <p>
              {t(
                'Describe the problem or work in your own words. A photo or short video on WhatsApp can help explain it.',
                'अपनी भाषा में समस्या या काम लिखें। WhatsApp पर फोटो या छोटा वीडियो भेजने से काम समझने में मदद मिलती है।'
              )}
            </p>
            <Link className="button button-yellow" to="/contact">
              <span>{t('Send the details', 'जानकारी भेजें')}</span>
            </Link>
          </aside>
        </div>
      </section>

      <CTASection secondaryTo="/faq" secondaryEn="See FAQs" secondaryHi="सवाल देखें" />
    </main>
  );
};
