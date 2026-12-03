import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';

// Lightweight inline icons for the hero actions — no badge squares.
const BoltIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M13.5 2 5 13h5.5L9.5 22 19 10.5h-5.5L13.5 2z" />
  </svg>
);

const PhoneIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M6.6 10.8a15 15 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.5 11.5 0 0 0 3.6.58 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.2.2 2.4.6 3.5a1 1 0 0 1-.25 1z" />
  </svg>
);

const ChatIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20.5 11.5a8.5 8.5 0 0 1-12.3 7.6L3 20.5l1.4-5.2A8.5 8.5 0 1 1 20.5 11.5z" />
    <path d="M8.5 11.5h7M8.5 8h4.5" />
  </svg>
);

// Custom SVG icons for each service type - designed for clear visual understanding across all ages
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

const WaterMotorIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="2.5" y="7.5" width="12" height="11" rx="2.5" fill="var(--yellow)" fillOpacity="0.25" />
    <path d="M6 7.5V4a1 1 0 0 1 1-1h3a1 1 0 0 1 1 1v3.5" />
    <circle cx="8.5" cy="13" r="3" strokeWidth="1.8" />
    <path d="M8.5 10v6M5.5 13h6" strokeWidth="1.5" />
    <path d="M14.5 11h4a2 2 0 0 1 2 2v1.5a2 2 0 0 1-2 2h-4" />
    <path d="M18.5 18c0 1.5-1.5 2.5-1.5 2.5s-1.5-1-1.5-2.5a1.5 1.5 0 0 1 3 0z" fill="currentColor" />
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

export const HomePage: React.FC = () => {
  const { language, t } = useLanguage();
  const { openModal } = useEnquiryModal();
  const heroCallHref = telHref(config.electricianPhone);
  const heroWaHref = whatsappHref(config.electricianWhatsApp);

  const mainServices = [
    {
      id: 'Complete house or building fitting',
      Icon: HomeWiringIcon,
      titleEn: 'Complete Home & Building Wiring',
      titleHi: 'घर और बिल्डिंग की पूरी वायरिंग',
      descEn: 'New house underground wiring, room points, main board & full fitting.',
      descHi: 'नए मकान की अंडरग्राउंड वायरिंग, रूम पॉइंट्स और पूरी फिटिंग।'
    },
    {
      id: 'Fan & Geyser repair',
      Icon: FanRepairIcon,
      titleEn: 'Fan, Geyser & Appliance Repair',
      titleHi: 'पंखा, गीज़र और रिपेयर काम',
      descEn: 'Ceiling/wall fan, capacitor, geyser fitting & repair, cooler & iron.',
      descHi: 'सीलिंग/वॉल फैन, कैपेसिटर, गीज़र फिटिंग व रिपेयर और छोटे उपकरण।'
    },
    {
      id: 'Switchboard & LED Lights',
      Icon: SwitchboardIcon,
      titleEn: 'Switchboard, LED & Sensor Lights',
      titleHi: 'स्विचबोर्ड, LED और सेंसर लाइट',
      descEn: 'Modular switches, sockets, profile lights, sensor lights & fancy fittings.',
      descHi: 'मॉड्यूलर स्विचबोर्ड, सॉकेट, सेंसर लाइट और फैंसी लाइट फिटिंग।'
    },
    {
      id: 'MCB, Fuse & Inverter',
      Icon: MCBIcon,
      titleEn: 'MCB, Fuse & Inverter Setup',
      titleHi: 'MCB, फ्यूज़ और इन्वर्टर-बैटरी',
      descEn: 'Short-circuit fault fixing, MCB box installation & inverter wiring.',
      descHi: 'शॉर्ट-सर्किट फॉल्ट ठीक करना, MCB बॉक्स और इन्वर्टर-बैटरी कनेक्शन।'
    },
    {
      id: 'Water Motor & Pump',
      Icon: WaterMotorIcon,
      titleEn: 'Water Motor & Pump Connection',
      titleHi: 'पानी की मोटर और पंप कनेक्शन',
      descEn: 'Submersible/monoblock starter, motor wiring & switch setup.',
      descHi: 'समर्सिबल/मोटर स्टार्टर, पंप वायरिंग और स्विच कनेक्शन।'
    },
    {
      id: 'Commercial Shop & Contract Work',
      Icon: CommercialIcon,
      titleEn: 'Shop, Office & Contract Projects',
      titleHi: 'दुकान, ऑफिस और कॉन्ट्रैक्ट काम',
      descEn: 'Full electrical contract work & maintenance for shops, showrooms & buildings.',
      descHi: 'दुकान, शोरूम, ऑफिस और बड़ी बिल्डिंग के इलेक्ट्रिकल ठेके (Contract)।'
    }
  ];

  const experienceHighlights = [
    {
      badge: '16 Years',
      badgeHi: '16 साल',
      titleEn: '16 Years of Hands-On Work in Shahdol',
      titleHi: 'शाहडोल में 16 वर्षों का लगातार अनुभव',
      descEn: 'Trusted local electrical service handled directly by Vinod Kumar Vishwakarma without any middleman.',
      descHi: 'विनोद कुमार विश्वकर्मा जी द्वारा बिना किसी बिचौलिए के सीधे और भरोसेमंद इलेक्ट्रिकल काम।'
    },
    {
      badge: 'Homes',
      badgeHi: 'मकान व घर',
      titleEn: 'Complete Residential Wiring & Fittings',
      titleHi: 'सैकड़ों घरों की सुरक्षित वायरिंग और फिटिंग',
      descEn: 'From new house concealed wiring and distribution boards to complete room lighting and earthing setups.',
      descHi: 'नए मकानों की अंडरग्राउंड पाइपिंग, वायरिंग, मेन बोर्ड और पूरी लाइट-पंखे की फिटिंग का गहरा अनुभव।'
    },
    {
      badge: 'Commercial',
      badgeHi: 'दुकान व प्रोजेक्ट',
      titleEn: 'Shops, Offices & Building Contracts',
      titleHi: 'दुकानों, दफ्तरों और बिल्डिंग के बड़े काम',
      descEn: 'Heavy electrical setups, panel boards, display lighting and regular maintenance for local businesses.',
      descHi: 'शाहडोल की दुकानों, शोरूम और कमर्शियल बिल्डिंग्स में लोड सेटअप, लाइटिंग और मेंटेनेंस कॉन्ट्रैक्ट।'
    },
    {
      badge: 'Fast Fix',
      badgeHi: 'तुरंत समाधान',
      titleEn: 'Quick Fault Diagnosis & Appliance Care',
      titleHi: 'शॉर्ट-सर्किट और रिपेयर का पक्का समाधान',
      descEn: ' Accurate troubleshooting for power trips, burnt wiring, geysers, inverters, fans and water motors.',
      descHi: 'बिजली ट्रिप होना, लाइन फॉल्ट, गीज़र, इन्वर्टर, मोटर और पंखों की रिपेयरिंग का त्वरित व सुरक्षित काम।'
    }
  ];

  return (
    <main id="main" tabIndex={-1} className="ios-clean-main">
      {/* ── Compact iPhone-Style Hero ─────────────────────────── */}
      <section className="hero ios-hero-compact" id="home">
        <div className="container">
          <div className="ios-hero-box">
            <div className="ios-hero-top-pills">
              <span className="hero-badge" style={{ margin: 0 }}>
                <span className="hero-badge-icon" aria-hidden="true">⚡</span>
                <span>{t('16 Years of Experience', '16 वर्षों का अनुभव')}</span>
              </span>
              <span className="ios-location-tag">
                📍 {t('Shahdol, MP', 'शाहडोल, म.प्र.')}
              </span>
            </div>

            <h1 className="ios-hero-title">
              {t('Vinod Electrical Services', 'विनोद इलेक्ट्रिकल सर्विसेज')}
            </h1>

            <p className="ios-hero-owner">
              {t(
                'Vinod Kumar Vishwakarma — Direct Electrician for Home, Shop & Project Work',
                'विनोद कुमार विश्वकर्मा — घर, दुकान और बिल्डिंग के हर इलेक्ट्रिकल काम के लिए सीधा संपर्क'
              )}
            </p>

            {/* Compact pill actions: short labels, supporting copy moved below the row */}
            <div className="ios-hero-cta">
              <div className="ios-hero-actions">
                <button
                  type="button"
                  className="ios-pill-btn ios-pill-primary"
                  onClick={() => openModal()}
                >
                  <BoltIcon />
                  <span>{t('Book Work Online', 'काम बुक करें')}</span>
                </button>

                {heroCallHref && (
                  <a className="ios-pill-btn ios-pill-call" href={heroCallHref}>
                    <PhoneIcon />
                    <span>{config.electricianPhone}</span>
                  </a>
                )}

                {heroWaHref && (
                  <a
                    className="ios-pill-btn ios-pill-wa"
                    href={heroWaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <ChatIcon />
                    <span>WhatsApp</span>
                  </a>
                )}
              </div>

              <p className="ios-hero-helper">
                {t(
                  'Form: name, work & area · WhatsApp: send a photo or message',
                  'फॉर्म: नाम, काम और इलाका · WhatsApp: फोटो या मैसेज भेजें'
                )}
              </p>

              {config.instagramUrl && (
                <a
                  className="ios-insta-link"
                  href={config.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram @vinod_kumar_vishwakarma_sdl"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <rect x="2" y="2" width="20" height="20" rx="5" ry="5"/>
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/>
                    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/>
                  </svg>
                  {t('Instagram profile', 'इंस्टाग्राम प्रोफाइल')}
                  <span aria-hidden="true">→</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. KYA KERTE HA (What We Do) ──────────────────────── */}
      <section className="section section--paper ios-section-compact" id="services">
        <div className="container">
          <div className="ios-section-header">
            <h2>{t('All Electrical Work in Shahdol', 'बिजली का हर काम')}</h2>
            <p>{t('Tap any service below to open the booking form:', 'जिस काम की जरूरत हो, उस पर टैप करके तुरंत बताएं:')}</p>
          </div>

          <div className="ios-simple-grid">
            {mainServices.map((srv) => (
              <button
                key={srv.id}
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

      {/* ── 2. KYA KER LIYA HA ITTE SAL ME (16 Years Track Record) ── */}
      <section className="section section--white ios-section-compact" id="experience">
        <div className="container">
          <div className="ios-section-header">
            <h2>{t('16 Years of Direct Service in Shahdol', 'शाहडोल में 16 वर्षों से लगातार सेवा')}</h2>
            <p>
              {t(
                'Direct work by Vinod Kumar Vishwakarma with honest rates and on-time service:',
                'विनोद कुमार विश्वकर्मा द्वारा बिना बिचौलिए के सीधा, पक्का और भरोसेमंद काम:'
              )}
            </p>
          </div>

          <div className="ios-exp-grid">
            {experienceHighlights.map((item, idx) => (
              <div key={idx} className="ios-exp-card">
                <span className="ios-exp-pill">{t(item.badge, item.badgeHi)}</span>
                <h3>{t(item.titleEn, item.titleHi)}</h3>
                <p>{t(item.descEn, item.descHi)}</p>
              </div>
            ))}
          </div>

          {/* Simple Bottom Direct Strip */}
          <div className="ios-bottom-banner">
            <div>
              <h3>{t('Need any electrical work in Shahdol?', 'शाहडोल में बिजली का कोई भी काम करवाना है?')}</h3>
              <p>{t('Send your work details directly on WhatsApp or book online.', 'अपनी जानकारी सीधे WhatsApp पर भेजें या ऑनलाइन फॉर्म भरें।')}</p>
            </div>
            <button
              type="button"
              className="btn btn--yellow"
              style={{ minHeight: '52px', padding: '14px 26px', fontSize: '15px', fontWeight: 800, borderRadius: '14px' }}
              onClick={() => openModal()}
            >
              ⚡ {t('Book Work Online', 'काम बुक करें')}
            </button>
          </div>
        </div>
      </section>
    </main>
  );
};
