import React, { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

// Custom SVG icons matching HomePage
const HomeWiringIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 9.5 12 3l9 7.5v9a1.5 1.5 0 0 1-1.5 1.5H4.5A1.5 1.5 0 0 1 3 19.5z" />
    <path d="M12.5 7.5 9 12.5h4.5l-2 5" strokeWidth="2.2" stroke="var(--navy)" fill="var(--yellow)" />
  </svg>
);

const FanRepairIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="3" fill="var(--yellow)" fillOpacity="0.4" />
    <path d="M12 9V2.5a2.5 2.5 0 0 1 5 0c0 2.2-2.2 4.3-5 6.5" />
    <path d="M9.4 13.5 3.8 17a2.5 2.5 0 0 1-2.5-4.3c1.9-1.1 4.7-1 8.1.8" />
    <path d="M14.6 13.5 20.2 17a2.5 2.5 0 0 0 2.5-4.3c-1.9-1.1-4.7-1-8.1.8" />
    <circle cx="12" cy="12" r="1.2" fill="currentColor" />
  </svg>
);

const SwitchboardIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="3" width="18" height="18" rx="4" />
    <rect x="6" y="7" width="4.5" height="10" rx="1.5" fill="var(--yellow)" fillOpacity="0.35" strokeWidth="1.7" />
    <line x1="6" y1="12" x2="10.5" y2="12" strokeWidth="1.7" />
    <circle cx="15.5" cy="8.5" r="1.5" fill="currentColor" />
    <circle cx="15.5" cy="14.5" r="1.5" fill="currentColor" />
    <path d="M14 11.5h3" strokeWidth="1.7" />
  </svg>
);

const MCBIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="4" y="2.5" width="16" height="19" rx="3" />
    <line x1="4" y1="8" x2="20" y2="8" strokeWidth="1.6" />
    <rect x="7" y="11" width="3.5" height="7" rx="1.2" fill="var(--yellow)" strokeWidth="1.6" />
    <rect x="13.5" y="11" width="3.5" height="7" rx="1.2" strokeWidth="1.6" />
    <path d="M11.5 4.5 10 6.5h2l-1 1.5" strokeWidth="1.5" fill="currentColor" />
  </svg>
);

const CommercialIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 21h18" strokeWidth="2" />
    <path d="M4.5 21V7l1.5-3.5h12L19.5 7v14" />
    <path d="M3 7.5h18" strokeWidth="1.8" />
    <path d="M8.5 7.5v2.5a1.75 1.75 0 0 1-3.5 0V7.5" />
    <path d="M13.75 7.5v2.5a1.75 1.75 0 0 1-3.5 0V7.5" />
    <path d="M19 7.5v2.5a1.75 1.75 0 0 1-3.5 0V7.5" />
    <rect x="8.5" y="14" width="7" height="7" rx="1" fill="var(--yellow)" fillOpacity="0.3" />
  </svg>
);

export const ServicesPage: React.FC = () => {
  const { language, t } = useLanguage();
  const { openModal } = useEnquiryModal();
  const location = useLocation();
  const callHref = telHref(config.electricianPhone);
  const waHref = whatsappHref(config.electricianWhatsApp);

  useEffect(() => {
    if (location.hash) {
      const el = document.getElementById(location.hash.replace('#', ''));
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.scrollTo(0, 0);
    }
  }, [location]);

  const servicesList = [
    {
      id: 'residential',
      Icon: HomeWiringIcon,
      titleEn: 'Home & Building Wiring',
      titleHi: 'घर और बिल्डिंग की पूरी वायरिंग',
      descEn: 'New house concealed/underground wiring, room points, main boards & complete electrical fitting.',
      descHi: 'नए मकान की अंडरग्राउंड वायरिंग, रूम पॉइंट्स, मेन बोर्ड और पूरी इलेक्ट्रिकल फिटिंग।'
    },
    {
      id: 'repair',
      Icon: FanRepairIcon,
      titleEn: 'Fan, Geyser & Appliance Repair',
      titleHi: 'पंखा, गीज़र और उपकरण रिपेयर',
      descEn: 'Ceiling/wall/table fans, capacitors, geyser installation & repair, cooler & iron repair.',
      descHi: 'सीलिंग/वॉल फैन, कैपेसिटर, गीज़र फिटिंग व रिपेयर, कूलर और प्रेस रिपेयर।'
    },
    {
      id: 'switches',
      Icon: SwitchboardIcon,
      titleEn: 'Switchboards, LED & Sensor Lights',
      titleHi: 'स्विचबोर्ड, LED और सेंसर लाइट',
      descEn: 'Modular switchboard installation, socket replacement, profile/sensor lights & decorative lighting.',
      descHi: 'मॉड्यूलर स्विचबोर्ड, सॉकेट बदलना, सेंसर लाइट और फैंसी LED लाइट फिटिंग।'
    },
    {
      id: 'wiring',
      Icon: MCBIcon,
      titleEn: 'MCB, Fuse, Inverter & Motor',
      titleHi: 'MCB, फ्यूज़, इन्वर्टर और मोटर',
      descEn: 'Short-circuit fault repair, MCB distribution box, inverter-battery setup & water pump connection.',
      descHi: 'शॉर्ट-सर्किट ठीक करना, MCB बॉक्स, इन्वर्टर-बैटरी कनेक्शन और पानी की मोटर।'
    },
    {
      id: 'commercial',
      Icon: CommercialIcon,
      titleEn: 'Shop, Office & Commercial Contracts',
      titleHi: 'दुकान, ऑफिस और कॉन्ट्रैक्ट प्रोजेक्ट',
      descEn: 'Complete electrical setup, load wiring and maintenance contracts for shops, offices and buildings.',
      descHi: 'दुकानों, शोरूम, ऑफिस और बड़ी बिल्डिंग के इलेक्ट्रिकल ठेके (Contract) और मेंटेनेंस।'
    }
  ];

  return (
    <main id="main" tabIndex={-1} className="ios-clean-main">
      <section className="section section--paper ios-section-compact">
        <div className="container">
          <div className="ios-section-header">
            <span className="ios-kicker">{t('WHAT WE DO', 'हम क्या-क्या काम करते हैं')}</span>
            <h1>{t('All Electrical Services', 'हमारे मुख्य इलेक्ट्रिकल काम')}</h1>
            <p>{t('Tap on any work below to book in 1 click:', 'नीचे किसी भी काम पर टैप करके तुरंत बुक करें:')}</p>
          </div>

          <div className="ios-simple-grid">
            {servicesList.map((srv) => (
              <button
                key={srv.id}
                id={srv.id}
                type="button"
                className="ios-work-card"
                onClick={() => openModal(language === 'hi' ? srv.titleHi : srv.titleEn)}
              >
                <div className="ios-work-card-head">
                  <span className="ios-work-icon" aria-hidden="true">
                    <srv.Icon />
                  </span>
                  <span className="ios-tap-label">{t('Tap to Book →', 'बुक करें →')}</span>
                </div>
                <h3>{t(srv.titleEn, srv.titleHi)}</h3>
                <p>{t(srv.descEn, srv.descHi)}</p>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--white ios-section-compact">
        <div className="container">
          <div className="ios-bottom-banner">
            <div>
              <h3>{t('Not sure which work you need?', 'समझ नहीं आ रहा कौन-सा काम करवाना है?')}</h3>
              <p>
                {t(
                  'Send a photo or message on WhatsApp with your area in Shahdol, or call directly.',
                  'अपने इलाके के साथ WhatsApp पर फोटो या मैसेज भेजें, या सीधे कॉल करें।'
                )}
              </p>
            </div>
            <div className="ios-banner-actions">
              {callHref && (
                <a className="btn btn--outline" href={callHref}>
                  📞 {t('Call', 'कॉल करें')}
                </a>
              )}
              {waHref && (
                <a className="btn btn--wa" href={waHref} target="_blank" rel="noopener noreferrer">
                  💬 WhatsApp
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};
