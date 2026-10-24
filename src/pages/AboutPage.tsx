import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';
import { CTASection } from '../components/CTASection';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  const electricianCallHref = telHref(config.electricianPhone);
  const electricianWaHref = whatsappHref(config.electricianWhatsApp);
  const electricianName = config.electricianDisplayName || 'Vinod Kumar Vishwakarma';

  return (
    <main id="main" tabIndex={-1}>
      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow">{t('About', 'परिचय')}</p>
          <h1>
            {t('A local electrician, ', 'स्थानीय इलेक्ट्रिशियन, ')}
            <em>{t('directly reachable.', 'सीधे संपर्क में।')}</em>
          </h1>
          <p>
            {t(
              'Vinod Electrical Services is the electrical work of Vinod Kumar Vishwakarma, based in Shahdol, Madhya Pradesh, with 16 years of experience.',
              'विनोद इलेक्ट्रिकल सर्विसेज, विनोद कुमार विश्वकर्मा का इलेक्ट्रिकल काम है — शाहडोल, मध्य प्रदेश में, 16 वर्षों के अनुभव के साथ।'
            )}
          </p>
          <div className="hero-actions">
            <Link className="button button-yellow" to="/contact">
              <span>{t('Get in touch', 'संपर्क करें')}</span>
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
            <h2>{t('Who you are contacting', 'आप किससे बात कर रहे हैं')}</h2>
            <p>
              {t(
                'Enquiries and the electrical work are handled by Vinod Kumar Vishwakarma. There is no call centre in between — you speak directly about the job.',
                'enquiry और इलेक्ट्रिकल काम विनोद कुमार विश्वकर्मा द्वारा संभाला जाता है। बीच में कोई कॉल सेंटर नहीं है — आप सीधे काम के बारे में बात करते हैं।'
              )}
            </p>
            <p>
              {t(
                'Work covers homes, shops, offices and buildings: fitting, repairs, wiring, inverters, MCBs, pumps and commercial project work. The exact scope is discussed before work is scheduled.',
                'काम में घर, दुकान, दफ्तर और बिल्डिंग शामिल हैं: फिटिंग, रिपेयर, वायरिंग, इन्वर्टर, MCB, पंप और कमर्शियल प्रोजेक्ट वर्क। काम का सही दायरा तय होने के बाद ही समय तय होता है।'
              )}
            </p>

            <h2>{t('What to expect', 'क्या अपेक्षा करें')}</h2>
            <p>
              {t(
                'You share the job, area and timing. Availability, materials and pricing are discussed, and work is confirmed only after agreement.',
                'आप काम, इलाका और समय की जानकारी देते हैं। उपलब्धता, सामग्री और लागत पर बात होती है, और सहमति के बाद ही काम तय होता है।'
              )}
            </p>
            <p>
              {t(
                'The form only prepares a WhatsApp message. The website never sends, stores or emails anything by itself.',
                'फॉर्म केवल WhatsApp के लिए संदेश तैयार करता है। वेबसाइट अपने-आप कुछ नहीं भेजती, सेव नहीं करती और ईमेल नहीं करती।'
              )}
            </p>

            <h2>{t('Where the work is taken', 'काम कहाँ किया जाता है')}</h2>
            <p>
              {t(
                'Work is taken in Shahdol, Madhya Pradesh and nearby areas. Share your location first so availability can be confirmed.',
                'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में काम किया जाता है। अपनी लोकेशन पहले भेजें ताकि उपलब्धता की पुष्टि हो सके।'
              )}
            </p>

            <div className="inline-cta">
              <strong>{t('Have a job in mind?', 'कोई काम है?')}</strong>
              <p>{t('Send the type of work, the area and your preferred contact method.', 'काम का प्रकार, इलाका और संपर्क का तरीका भेजें।')}</p>
              <div className="button-wrap">
                <Link className="button button-yellow" to="/contact">
                  <span>{t('Send the details', 'जानकारी भेजें')}</span>
                </Link>
                <Link className="button button-outline" to="/services">
                  <span>{t('See services', 'सेवाएँ देखें')}</span>
                </Link>
              </div>
            </div>
          </div>

          <aside className="side-panel">
            <h3>{t('Direct contact', 'सीधा संपर्क')}</h3>
            <p>{t('Call or WhatsApp directly.', 'कॉल या WhatsApp पर सीधे बात करें।')}</p>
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
            </div>
            <p className="side-panel-note">{t('Or send the details through the enquiry form.', 'या enquiry फॉर्म से जानकारी भेजें।')}</p>
            <Link className="button button-outline" to="/contact">
              <span>{t('Enquiry form', 'enquiry फॉर्म')}</span>
            </Link>
          </aside>
        </div>
      </section>

      <section className="section section--paper">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('How we work', 'काम करने का तरीका')}</p>
              <h2>
                {t('Simple, direct and ', 'सरल, सीधा और ')}
                <em>{t('clear.', 'साफ़।')}</em>
              </h2>
            </div>
            <p>{t('No call centre in between — job details go directly to the electrician.', 'बिना बीच में किसी कॉल सेंटर के — काम की जानकारी सीधे इलेक्ट्रिशियन तक।')}</p>
          </div>
          <div className="value-grid">
            <div className="value-card">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z"/>
              </svg>
              <h3>{t('Direct contact', 'सीधा संपर्क')}</h3>
              <p>{t('Job details go directly to the electrician.', 'काम की जानकारी सीधे इलेक्ट्रिशियन तक पहुँचती है।')}</p>
            </div>
            <div className="value-card">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M8 3h8a2 2 0 0 1 2 2v16l-6-3-6 3V5a2 2 0 0 1 2-2Z"/>
                <path d="M9 8h6M9 12h6"/>
              </svg>
              <h3>{t('Details first', 'पहले जानकारी')}</h3>
              <p>{t('Availability, scope, materials and pricing are discussed first.', 'उपलब्धता, दायरा, सामग्री और लागत पहले तय की जाती है।')}</p>
            </div>
            <div className="value-card">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2m2 0h2M9 13h2m2 0h2M9 17h2m2 0h2"/>
              </svg>
              <h3>{t('Home to project', 'घर से प्रोजेक्ट तक')}</h3>
              <p>{t('Send an enquiry for home, shop, office and building work.', 'घर, दुकान, दफ्तर और बिल्डिंग के काम के लिए enquiry भेजें।')}</p>
            </div>
          </div>
        </div>
      </section>

      <CTASection secondaryTo="/faq" secondaryEn="See FAQs" secondaryHi="सवाल देखें" />
    </main>
  );
};
