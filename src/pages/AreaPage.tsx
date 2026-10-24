import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CTASection } from '../components/CTASection';

export const AreaPage: React.FC = () => {
  const { t } = useLanguage();

  return (
    <main id="main" tabIndex={-1}>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow">{t('Service area', 'सेवा क्षेत्र')}</p>
          <h1>
            {t('Shahdol and ', 'शाहडोल और ')}
            <em>{t('nearby areas.', 'आसपास के क्षेत्र।')}</em>
          </h1>
          <p>
            {t(
              'Work is taken in Shahdol, Madhya Pradesh and nearby areas. Share your location first so availability can be confirmed.',
              'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में काम किया जाता है। अपनी लोकेशन पहले भेजें ताकि उपलब्धता की पुष्टि हो सके।'
            )}
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow" to="/contact">
              <span>{t('Share your location', 'अपनी लोकेशन भेजें')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
            <Link className="button button-outline-light" to="/services">
              <span>{t('See services', 'सेवाएँ देखें')}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--white">
        <div className="container split-layout">
          <div className="prose">
            <h2>{t('Where work is taken', 'काम कहाँ किया जाता है')}</h2>
            <p>
              {t(
                'Work is taken in Shahdol, Madhya Pradesh and nearby areas. The service range depends on the type of work and availability.',
                'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में काम किया जाता है। सेवा का दायरा काम के प्रकार और उपलब्धता पर निर्भर करता है।'
              )}
            </p>

            <h2>{t('Before you send your location', 'लोकेशन भेजने से पहले')}</h2>
            <p>
              {t(
                'Share the locality, a nearby landmark and the type of work. This makes it easier to discuss availability and a visit.',
                'इलाके का नाम, नज़दीकी लैंडमार्क और काम का प्रकार लिखें। इससे उपलब्धता और विज़िट के बारे में साफ़ बात हो सकेगी।'
              )}
            </p>

            <h2>{t('Outside Shahdol', 'शाहडोल से बाहर')}</h2>
            <p>
              {t(
                'For work outside Shahdol, call or WhatsApp first. Work is confirmed only after availability is checked.',
                'बाहर के काम के लिए पहले कॉल या WhatsApp करें। उपलब्धता की पुष्टि के बाद ही काम तय होगा।'
              )}
            </p>

            <div className="inline-cta">
              <strong>{t('Share your location', 'अपनी लोकेशन भेजें')}</strong>
              <p>{t('Send the area, a landmark and the job details.', 'इलाका, लैंडमार्क और काम की जानकारी भेजें।')}</p>
              <div className="button-wrap">
                <Link className="button button-yellow" to="/contact">
                  <span>{t('Send the details', 'जानकारी भेजें')}</span>
                </Link>
                <Link className="button button-outline" to="/faq">
                  <span>{t('See FAQs', 'सवाल देखें')}</span>
                </Link>
              </div>
            </div>
          </div>

          <aside className="side-panel">
            <div className="area-card">
              <div className="area-card-head">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                  <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                  <circle cx="12" cy="10" r="2.5" />
                </svg>
                <div>
                  <strong>{t('Shahdol · Madhya Pradesh', 'शाहडोल · मध्य प्रदेश')}</strong>
                  <span>{t('Service base', 'सेवा का आधार')}</span>
                </div>
              </div>
              <ul className="area-list">
                <li>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                  <span>{t('Home and shop work', 'घर और दुकान के काम')}</span>
                </li>
                <li>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                  <span>{t('Commercial and project work', 'कमर्शियल और प्रोजेक्ट वर्क')}</span>
                </li>
                <li>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                  <span>{t('Share your location first', 'स्थान पहले बताएँ')}</span>
                </li>
                <li>
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="m5 12 4 4L19 6" />
                  </svg>
                  <span>{t('Availability confirmed by phone', 'उपलब्धता फोन पर तय करें')}</span>
                </li>
              </ul>
              <p className="area-foot">
                {t('For work outside Shahdol, call or WhatsApp first.', 'शाहडोल से बाहर के काम के लिए पहले कॉल या WhatsApp करें।')}
              </p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('Where we work', 'काम के स्थान')}</p>
              <h2>
                {t('Homes, shops and ', 'घर, दुकान और ')}
                <em>{t('project sites.', 'प्रोजेक्ट साइट।')}</em>
              </h2>
            </div>
            <p>
              {t(
                'Share the work location and scope first so availability and a visit can be discussed clearly.',
                'काम का स्थान और दायरा पहले बताएँ, ताकि उपलब्धता और विज़िट पर साफ़ बात हो सके।'
              )}
            </p>
          </div>
          <div className="value-grid">
            <div className="value-card">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 10.5 12 3l9 7.5M5 9.5V21h14V9.5M9 21v-6h6v6" />
              </svg>
              <h3>{t('Work at homes', 'घर के काम')}</h3>
              <p>{t('Send your area details for fitting, repair and wiring work.', 'फिटिंग, रिपेयर और वायरिंग के लिए अपने इलाके की जानकारी भेजें।')}</p>
            </div>
            <div className="value-card">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 21h18M5 21V5h9v16M14 9h5v12M8 9h3M8 13h3M8 17h3" />
              </svg>
              <h3>{t('Shops and offices', 'दुकान और दफ्तर')}</h3>
              <p>{t('Get in touch for electrical work at a shop, office or building.', 'दुकान, दफ्तर या बिल्डिंग के इलेक्ट्रिकल काम के लिए संपर्क करें।')}</p>
            </div>
            <div className="value-card">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M4 20h16M6 20V9l6-4 6 4v11M10 20v-4h4v4" />
              </svg>
              <h3>{t('Project work', 'प्रोजेक्ट वर्क')}</h3>
              <p>{t('Send details for commercial projects and maintenance contracts.', 'कमर्शियल प्रोजेक्ट और मेंटेनेंस कॉन्ट्रैक्ट के लिए जानकारी भेजें।')}</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection secondaryTo="/faq" secondaryEn="See FAQs" secondaryHi="सवाल देखें" />
    </main>
  );
};
