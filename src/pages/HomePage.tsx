import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { telHref, whatsappHref } from '../utils/phone';
import { CTASection } from '../components/CTASection';
import { TestimonialSection } from '../components/TestimonialSection';

export const HomePage: React.FC = () => {
  const { t } = useLanguage();
  const heroCallHref = telHref(config.electricianPhone);
  const heroWaHref = whatsappHref(config.electricianWhatsApp);

  return (
    <main id="main" tabIndex={-1}>
      {/* ── Hero ─────────────────────────────────────────────── */}
      <section className="hero" id="home">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-badge">
              <span className="hero-badge-icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M13 2 4.5 13.5H11l-1.5 8.5L18 10h-6.5z" />
                </svg>
              </span>
              <span>{t('16 Years of Experience', '16 वर्षों का अनुभव')}</span>
            </p>

            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>{t('Electrical services in Shahdol', 'शाहडोल में इलेक्ट्रिकल सेवाएँ')}</span>
            </p>

            <h1>
              {t(
                'Electricity, simplified.',
                'बिजली का काम, आसान भाषा में।'
              )}
              <em>
                {t(
                  ' Work built around your project.',
                  ' आपके प्रोजेक्ट के हिसाब से।'
                )}
              </em>
            </h1>

            <p className="hero-intro">
              {t(
                'Enquire about electrical fitting, repairs, wiring and contract work for homes, shops and commercial projects.',
                'घर, दुकान और कमर्शियल प्रोजेक्ट्स के लिए इलेक्ट्रिकल फिटिंग, रिपेयर, वायरिंग और कॉन्ट्रैक्ट वर्क की जानकारी के लिए संपर्क करें।'
              )}
            </p>

            <div className="hero-actions">
              <Link className="button button-yellow" to="/contact">
                <span>{t('Discuss Your Electrical Work', 'काम के बारे में बात करें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>

              {heroCallHref ? (
                <a className="button button-outline-light" href={heroCallHref}>
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z" />
                  </svg>
                  <span>{t('Call for Service', 'सेवा के लिए कॉल करें')}</span>
                </a>
              ) : (
                <Link className="button button-outline-light" to="/contact">
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z" />
                  </svg>
                  <span>{t('Call for Service', 'सेवा के लिए कॉल करें')}</span>
                </Link>
              )}
            </div>

            {heroWaHref && (
              <div className="hero-direct">
                <span className="hero-direct-label">{t('Talk directly', 'सीधे बात करें')}</span>
                <a
                  className="button button-small button-outline-light"
                  href={heroWaHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M4 4h16a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1H9l-5 4v-4a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1m2 4v1.5h12V8zm0 3.5V13h8v-1.5z" />
                  </svg>
                  <span>WhatsApp</span>
                </a>
              </div>
            )}

            <div className="lead-reassurance-strip">
              <div className="lead-reassurance-item">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <span>{t('16 Years of Experience', '16 वर्षों का अनुभव')}</span>
              </div>
              <div className="lead-reassurance-item">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>{t('Clear Estimates on Call', 'कॉल पर स्पष्ट अनुमान')}</span>
              </div>
              <div className="lead-reassurance-item">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
                </svg>
                <span>{t('Direct Electrician · No Middleman', 'सीधे इलेक्ट्रीशियन · कोई बिचौलिया नहीं')}</span>
              </div>
            </div>

            <p className="hero-note">
              <span className="note-line" aria-hidden="true" />
              <span>{t('Shahdol, Madhya Pradesh and nearby areas', 'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्र')}</span>
            </p>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <span className="hero-ring hero-ring--1" />
            <span className="hero-ring hero-ring--2" />
            <span className="hero-node hero-node--1" />
            <span className="hero-node hero-node--2" />
            <span className="hero-node hero-node--3" />
            <svg className="hero-bolt" viewBox="0 0 100 120" fill="currentColor">
              <path d="M60 2 18 70h26l-8 48 48-70H56z" />
            </svg>
            <span className="hero-visual-label">SHAHDOL · MADHYA PRADESH</span>
          </div>
        </div>
      </section>

      {/* ── Trust strip ──────────────────────────────────────── */}
      <section className="trust-strip" aria-label="Experience and coverage">
        <div className="container trust-inner">
          <div className="trust-item is-highlight">
            <strong>{t('16 Years of Experience', '16 वर्षों का अनुभव')}</strong>
            <span>{t('Electrical work in Shahdol', 'शाहडोल में इलेक्ट्रिकल काम')}</span>
          </div>
          <div className="trust-item">
            <strong>{t('Home · Shop · Project', 'घर · दुकान · प्रोजेक्ट')}</strong>
            <span>{t('Small and large jobs', 'छोटे और बड़े काम')}</span>
          </div>
          <div className="trust-item">
            <strong>{t('Direct contact', 'सीधा संपर्क')}</strong>
            <span>{t('Call or WhatsApp', 'कॉल या WhatsApp')}</span>
          </div>
        </div>
      </section>

      {/* ── Quick paths & Beginner Friendly Guide ─────────────── */}
      <section className="section section--white">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('Where to start', 'कहाँ से शुरू करें')}</p>
              <h2>
                {t('Start with ', 'अपनी ज़रूरत के हिसाब से ')}
                <em>{t('what you need.', 'शुरुआत करें।')}</em>
              </h2>
            </div>
            <p>
              {t(
                'Whether it is a small repair or new work, send the job details first. Availability and scope are discussed on call.',
                'छोटा रिपेयर हो या नया काम, पहले काम की जानकारी भेजें। उपलब्धता और दायरा फोन पर तय होगा।'
              )}
            </p>
          </div>

          {/* Beginner Friendly 3-Step Guide */}
          <div className="beginner-guide-banner">
            <span className="beginner-badge">
              <span className="beginner-badge-dot" aria-hidden="true" />
              <span>{t('Beginner-Friendly · Simple 3 Steps', 'आसान 3 कदम · बिना किसी उलझन के')}</span>
            </span>
            <h3 className="beginner-guide-title">
              {t('New to getting electrical work done? Here is how easy it is:', 'पहली बार काम करवा रहे हैं? जानिए यह कितना आसान है:')}
            </h3>
            <div className="beginner-steps-grid">
              <div className="beginner-step-card">
                <span className="beginner-step-num">1</span>
                <h4>{t('Send Details or Photo', 'काम की जानकारी या फोटो भेजें')}</h4>
                <p>{t('Share what is broken or needed via WhatsApp or phone. No complicated jargon required.', 'WhatsApp या कॉल पर समस्या बताएँ। किसी तकनीकी भाषा की ज़रूरत नहीं।')}</p>
              </div>
              <div className="beginner-step-card">
                <span className="beginner-step-num">2</span>
                <h4>{t('Discuss Cost & Time', 'खर्च और समय पर बात करें')}</h4>
                <p>{t('Get a direct discussion on materials, availability, and realistic estimate from 16 years of hands-on experience.', '16 वर्षों के अनुभव के आधार पर काम का सही तरीका, सामान और अनुमानित खर्च जानें।')}</p>
              </div>
              <div className="beginner-step-card">
                <span className="beginner-step-num">3</span>
                <h4>{t('Safe & On-Time Service', 'सुरक्षित और समय पर काम')}</h4>
                <p>{t('Work is scheduled and completed safely at your home, shop or site in Shahdol.', 'शाहडोल में आपके घर, दुकान या साइट पर सुरक्षित और गुणवत्तापूर्ण काम पूरा किया जाता है।')}</p>
              </div>
            </div>
          </div>

          <div className="quick-grid">
            <article className="quick-card">
              <span className="quick-icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M12 9v4m0 4h.01M10.3 3.9 2.4 18a2 2 0 0 0 1.7 3h15.8a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
                </svg>
              </span>
              <h3>{t("Something isn't working?", 'कुछ काम नहीं कर रहा?')}</h3>
              <p>{t('Tell us about a fan, switchboard, geyser, MCB or wiring problem.', 'फैन, स्विचबोर्ड, गीजर, MCB या वायरिंग की समस्या बताएँ।')}</p>
              <Link className="card-link" to="/services#repair">
                <span>{t('See repairs', 'रिपेयर देखें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>

            <article className="quick-card">
              <span className="quick-icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M14 7h5v5M19 7l-7.5 7.5M5 12v6a1 1 0 0 0 1 1h6" />
                </svg>
              </span>
              <h3>{t('New fitting or wiring?', 'नई फिटिंग या वायरिंग?')}</h3>
              <p>{t('Light, fan, switch and new wiring work for a home or shop.', 'घर या दुकान में लाइट, फैन, स्विच और नई वायरिंग का काम।')}</p>
              <Link className="card-link" to="/services#wiring">
                <span>{t('See fitting work', 'फिटिंग देखें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>

            <article className="quick-card">
              <span className="quick-icon" aria-hidden="true">
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <path d="M3 21h18M5 21V7l7-4 7 4v14M9 9h2m2 0h2M9 13h2m2 0h2M9 17h2m2 0h2" />
                </svg>
              </span>
              <h3>{t('Shop or commercial project?', 'दुकान या प्रोजेक्ट?')}</h3>
              <p>{t('Discuss electrical work for a shop, office or building.', 'दुकान, दफ्तर या बिल्डिंग के इलेक्ट्रिकल काम के लिए बात करें।')}</p>
              <Link className="card-link" to="/services#commercial">
                <span>{t('Discuss a project', 'प्रोजेक्ट पर बात करें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* ── Services ─────────────────────────────────────────── */}
      <section className="section section--paper" id="services" data-reveal>
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('What we do', 'हमारी सेवाएँ')}</p>
              <h2>
                {t('Electrical work, ', 'इलेक्ट्रिकल काम, ')}
                <em>{t('in one place.', 'एक ही जगह।')}</em>
              </h2>
            </div>
            <p>
              {t(
                'Send your job details. Work is confirmed only after availability and an estimate are discussed.',
                'काम की जानकारी भेजें। उपलब्धता और अनुमानित लागत की पुष्टि के बाद ही काम तय करें।'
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
              <h3>{t('Residential Electrical', 'घर की इलेक्ट्रिकल सेवाएँ')}</h3>
              <p>
                {t(
                  'Switchboards, switch replacement, LED and sensor lighting, fan installation, complete electrical fitting for new homes/buildings, and general issues.',
                  'स्विचबोर्ड, स्विच बदलना, LED और सेंसर लाइट, फैन फिटिंग, नए घर/बिल्डिंग की पूरी इलेक्ट्रिकल फिटिंग और सामान्य समस्याएँ।'
                )}
              </p>
              <Link to="/services#residential">
                <span>{t('See home services', 'घर की सेवाएँ देखें')}</span>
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
              <h3>{t('Repair & Maintenance', 'रिपेयर और मेंटेनेंस')}</h3>
              <p>
                {t(
                  'Ceiling, wall and table fans, capacitors, geyser installation and repair, electric irons and other small household appliances.',
                  'सीलिंग, वॉल और टेबल फैन, कैपेसिटर, गीजर की फिटिंग और रिपेयर, प्रेस और अन्य छोटे घरेलू उपकरणों का काम।'
                )}
              </p>
              <Link to="/services#repair">
                <span>{t('See repairs', 'रिपेयर देखें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </article>

            <article className="service-card" id="wiring">
              <div className="service-card-top">
                <span className="service-icon" aria-hidden="true">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                    <path d="M9 2v6m6-6v6M7 8h10v4a5 5 0 0 1-5 5v5M12 22h0" />
                  </svg>
                </span>
                <span className="service-number" aria-hidden="true">03</span>
              </div>
              <h3>{t('Wiring & Electrical Systems', 'वायरिंग और इलेक्ट्रिकल सिस्टम')}</h3>
              <p>
                {t(
                  'New wiring, MCBs, fuses, distribution boards, inverter-battery and water pump/motor work.',
                  'नई वायरिंग, MCB, फ्यूज, डिस्ट्रीब्यूशन बोर्ड, इन्वर्टर-बैटरी और पानी की मोटर/पंप का काम।'
                )}
              </p>
              <Link to="/services#wiring">
                <span>{t('See wiring work', 'वायरिंग देखें')}</span>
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
              <h3>{t('Commercial & Contract Work', 'दुकान और कमर्शियल प्रोजेक्ट्स')}</h3>
              <p>
                {t(
                  'Fitting, project work and electrical maintenance contracts for shops, offices, buildings and commercial spaces.',
                  'दुकानों, दफ्तरों, बिल्डिंगों और अन्य कमर्शियल जगहों पर फिटिंग, प्रोजेक्ट वर्क और इलेक्ट्रिकल मेंटेनेंस कॉन्ट्रैक्ट।'
                )}
              </p>
              <Link to="/services#commercial">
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

      {/* ── Why section ──────────────────────────────────────── */}
      <section className="section section--navy" data-reveal>
        <div className="container why-layout">
          <div>
            <p className="eyebrow">{t('Why Vinod Electrical', 'क्यों विनोद इलेक्ट्रिकल')}</p>
            <h2>
              {t('Straightforward ', 'सीधा-सादा ')}
              <em>{t('electrical work.', 'इलेक्ट्रिकल काम।')}</em>
            </h2>
            <p className="why-intro">
              {t(
                'No call centre in between — job details go directly to the electrician.',
                'बिना बीच में किसी कॉल सेंटर के — काम की जानकारी सीधे इलेक्ट्रिशियन तक।'
              )}
            </p>
            <Link className="button button-yellow" to="/contact">
              <span>{t('Tell us about the job', 'काम के बारे में बताएँ')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>

          <div className="why-list">
            <div className="why-item">
              <span className="why-num" aria-hidden="true">01</span>
              <div>
                <h3>{t('Direct contact', 'सीधा संपर्क')}</h3>
                <p>{t('Speak directly by call or WhatsApp.', 'कॉल या WhatsApp पर सीधे बात करें।')}</p>
              </div>
            </div>
            <div className="why-item">
              <span className="why-num" aria-hidden="true">02</span>
              <div>
                <h3>{t('Details first', 'पहले जानकारी, फिर काम')}</h3>
                <p>{t('Share the job, area and timing; availability and scope are confirmed first.', 'काम, इलाका और समय बताएँ; उपलब्धता और दायरा पहले तय करें।')}</p>
              </div>
            </div>
            <div className="why-item">
              <span className="why-num" aria-hidden="true">03</span>
              <div>
                <h3>{t('Home to project', 'घर से प्रोजेक्ट तक')}</h3>
                <p>{t('Send an enquiry for home, shop, office and building work.', 'घर, दुकान, दफ्तर और बिल्डिंग के काम के लिए enquiry भेजें।')}</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── Process ──────────────────────────────────────────── */}
      <section className="section section--white">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('Process', 'प्रक्रिया')}</p>
              <h2>
                {t('How work ', 'काम कैसे ')}
                <em>{t('gets started.', 'शुरू होता है।')}</em>
              </h2>
            </div>
            <p>
              {t(
                'Three simple steps. Submitting the form does not book the work automatically — availability and details are checked first.',
                'तीन सीधे कदम। फॉर्म भरने के बाद अपने-आप बुकिंग नहीं होती — उपलब्धता और जानकारी की पुष्टि पहले की जाती है।'
              )}
            </p>
          </div>

          <div className="process-grid">
            <div className="process-step">
              <span className="process-num" aria-hidden="true">01</span>
              <h3>{t('Share the job', 'काम की जानकारी भेजें')}</h3>
              <p>{t('Call, WhatsApp or use the enquiry form to share the work, area and preferred contact method.', 'कॉल, WhatsApp या enquiry फॉर्म से काम, इलाका और संपर्क का तरीका बताएँ।')}</p>
            </div>
            <div className="process-step">
              <span className="process-num" aria-hidden="true">02</span>
              <h3>{t('Confirm the details', 'जानकारी की पुष्टि')}</h3>
              <p>{t('Availability, scope, materials and pricing are discussed.', 'उपलब्धता, काम का दायरा, सामग्री और लागत पर बात होती है।')}</p>
            </div>
            <div className="process-step">
              <span className="process-num" aria-hidden="true">03</span>
              <h3>{t('Arrange the work', 'काम तय करें')}</h3>
              <p>{t('Work is scheduled only after both sides agree on the details.', 'दोनों तरफ़ से सहमति के बाद ही काम का समय तय होता है।')}</p>
            </div>
          </div>
        </div>
      </section>

      {/* ── Testimonials ────────────────────────────────────── */}
      <TestimonialSection />

      {/* ── Service Area ─────────────────────────────────────── */}
      <section className="section section--paper">
        <div className="container area-layout">
          <div className="area-copy">
            <p className="eyebrow">{t('Service area', 'सेवा क्षेत्र')}</p>
            <h2>
              {t('Shahdol and ', 'शाहडोल और ')}
              <em>{t('nearby.', 'आसपास।')}</em>
            </h2>
            <p>
              {t(
                'Work is taken in Shahdol, Madhya Pradesh and nearby areas. Share your location first so availability can be confirmed.',
                'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में काम किया जाता है। अपनी लोकेशन पहले भेजें ताकि उपलब्धता की पुष्टि हो सके।'
              )}
            </p>
            <div className="hero-actions">
              <Link className="button button-outline" to="/area">
                <span>{t('View service area', 'सेवा क्षेत्र देखें')}</span>
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M7 17 17 7M9 7h8v8" />
                </svg>
              </Link>
            </div>
          </div>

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
        </div>
      </section>

      {/* ── FAQ preview ──────────────────────────────────────── */}
      <section className="section section--white" data-reveal>
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('FAQ', 'सवाल-जवाब')}</p>
              <h2>
                {t('Common ', 'आम ')}
                <em>{t('questions.', 'सवाल।')}</em>
              </h2>
            </div>
            <p>
              {t(
                'Straight answers about work, cost and contact. For anything else, call or WhatsApp.',
                'काम, लागत और संपर्क के बारे में सीधे जवाब। और सवाल हों तो कॉल या WhatsApp करें।'
              )}
            </p>
          </div>

          <div className="faq-list">
            <details className="faq-item">
              <summary>{t('Which areas do you serve?', 'आप किन इलाकों में काम करते हैं?')}</summary>
              <div className="faq-answer">
                <p>{t('Work is taken in Shahdol, Madhya Pradesh and nearby areas. Share your location first so availability can be confirmed.', 'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में काम किया जाता है। अपनी लोकेशन भेजकर पहले उपलब्धता की पुष्टि कर लें।')}</p>
              </div>
            </details>
            <details className="faq-item">
              <summary>{t('Can I send a photo or video on WhatsApp?', 'क्या मैं WhatsApp पर फोटो या वीडियो भेज सकता/सकती हूँ?')}</summary>
              <div className="faq-answer">
                <p>{t('Yes. A photo or short video of the problem helps explain the work. The job is confirmed based on the details and availability.', 'हाँ। समस्या की फोटो या छोटा वीडियो भेजने से काम समझने में मदद मिलती है। काम की पुष्टि जानकारी और उपलब्धता के आधार पर होती है।')}</p>
              </div>
            </details>
            <details className="faq-item">
              <summary>{t('How is the cost decided?', 'लागत कैसे तय होती है?')}</summary>
              <div className="faq-answer">
                <p>{t('An estimate is given after reviewing the job type, material needs and the site. Work is confirmed only after agreement.', 'काम का प्रकार, सामान की ज़रूरत और मौके का निरीक्षण देखकर अनुमानित लागत बताई जाती है। सहमति के बाद ही काम तय होता है।')}</p>
              </div>
            </details>
            <details className="faq-item">
              <summary>{t('Do you handle both small repairs and larger projects?', 'छोटा रिपेयर और बड़ा प्रोजेक्ट, दोनों करते हैं?')}</summary>
              <div className="faq-answer">
                <p>{t('Yes — send an enquiry for small or larger electrical work in homes, shops, offices and buildings. Availability and scope are confirmed first.', 'हाँ — घरों, दुकानों, दफ्तरों और बिल्डिंगों के छोटे-बड़े इलेक्ट्रिकल काम के लिए enquiry भेजें। उपलब्धता और दायरे की पुष्टि पहले की जाएगी।')}</p>
              </div>
            </details>
          </div>

          <div className="faq-more">
            <Link className="button button-outline" to="/faq">
              <span>{t('See all FAQs', 'सभी सवाल देखें')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      {/* ── CTA ──────────────────────────────────────────────── */}
      <CTASection secondaryTo="/contact" secondaryEn="See contact options" secondaryHi="संपर्क विकल्प देखें" />
    </main>
  );
};
