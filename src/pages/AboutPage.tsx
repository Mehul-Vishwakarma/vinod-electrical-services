import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

export const AboutPage: React.FC = () => {
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();
  const callHref = telHref(config.electricianPhone);
  const waHref = whatsappHref(config.electricianWhatsApp);

  const milestones = [
    {
      badge: '16 Years',
      badgeHi: '16 वर्ष',
      titleEn: '16 Years of Experience in Shahdol',
      titleHi: 'शाहडोल में 16 वर्षों का लगातार अनुभव',
      descEn: 'Direct electrical services by Vinod Kumar Vishwakarma across Shahdol, MP and nearby localities.',
      descHi: 'विनोद कुमार विश्वकर्मा जी द्वारा शाहडोल और आसपास के क्षेत्रों में 16 वर्षों से सीधा और भरोसेमंद काम।'
    },
    {
      badge: 'Homes & Buildings',
      badgeHi: 'मकान व बिल्डिंग',
      titleEn: 'Complete House Wiring & Fitting',
      titleHi: 'नए मकानों और बिल्डिंग की संपूर्ण फिटिंग',
      descEn: 'Completed full underground piping, wiring, MCB distribution boards, switchboards, fans and lighting for homes.',
      descHi: 'सैकड़ों घरों में शुरू से अंत तक अंडरग्राउंड वायरिंग, मेन बोर्ड, स्विचबोर्ड और लाइट-पंखे की सुरक्षित फिटिंग।'
    },
    {
      badge: 'Shops & Projects',
      badgeHi: 'दुकान व प्रोजेक्ट',
      titleEn: 'Commercial Shops & Contract Work',
      titleHi: 'दुकानों, शोरूम और ऑफिस के बड़े ठेके',
      descEn: 'Handled heavy load wiring, display lighting, inverter setups and regular maintenance for commercial spaces.',
      descHi: 'व्यापारिक दुकानों, गोदामों, दफ्तरों और कमर्शियल बिल्डिंग्स में इलेक्ट्रिकल फिटिंग और मेंटेनेंस कॉन्ट्रैक्ट।'
    },
    {
      badge: 'Repairs & Faults',
      badgeHi: 'रिपेयर व फॉल्ट',
      titleEn: 'Fast Fault Finding & Appliance Repair',
      titleHi: 'शॉर्ट-सर्किट और उपकरण रिपेयर',
      descEn: 'Thousands of quick repairs for ceiling fans, geysers, MCB trips, inverters, water motors and line faults.',
      descHi: 'सीलिंग फैन, गीज़र, इन्वर्टर, पानी की मोटर और बिजली लाइन के फॉल्ट को तुरंत पकड़कर ठीक करने का अनुभव।'
    }
  ];

  return (
    <main id="main" tabIndex={-1} className="ios-clean-main">
      <section className="section section--white ios-section-compact">
        <div className="container">
          <div className="ios-section-header">
            <span className="ios-kicker">{t('16 YEARS TRACK RECORD', '16 वर्षों का काम और अनुभव')}</span>
            <h1>{t('Vinod Kumar Vishwakarma', 'विनोद कुमार विश्वकर्मा')}</h1>
            <p>
              {t(
                '16 Years of Electrical Work in Shahdol, Madhya Pradesh — What we have done:',
                'शाहडोल, मध्य प्रदेश में 16 वर्षों का इलेक्ट्रिकल अनुभव — अब तक क्या-क्या काम किया है:'
              )}
            </p>
          </div>

          <div className="ios-exp-grid">
            {milestones.map((item, idx) => (
              <div key={idx} className="ios-exp-card">
                <span className="ios-exp-pill">{t(item.badge, item.badgeHi)}</span>
                <h3>{t(item.titleEn, item.titleHi)}</h3>
                <p>{t(item.descEn, item.descHi)}</p>
              </div>
            ))}
          </div>

          <div className="ios-bottom-banner" style={{ marginTop: '28px' }}>
            <div>
              <h3>{t('Speak Directly with Vinod Ji', 'सीधे विनोद जी से बात करें')}</h3>
              <p>{t('No middleman or call center. Book via popup or call directly.', 'कोई बिचौलिया नहीं — सीधे कॉल करें या पॉपअप फॉर्म से बुकिंग भेजें।')}</p>
            </div>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '10px' }}>
              <button
                type="button"
                className="button button-yellow"
                onClick={() => openModal()}
              >
                ⚡ {t('Book Work', 'काम बुक करें')}
              </button>
              {callHref && (
                <a className="button button-outline" href={callHref}>
                  📞 {t('Call: 9752399005', 'कॉल: 9752399005')}
                </a>
              )}
              {waHref && (
                <a className="button button-outline" href={waHref} target="_blank" rel="noopener noreferrer">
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
