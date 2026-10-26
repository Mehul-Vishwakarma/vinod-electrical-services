import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { CTASection } from '../components/CTASection';
import { config } from '../config';

export const FAQPage: React.FC = () => {
  const { t } = useLanguage();

  const faqItems = [
    {
      qEn: 'Which areas do you serve?',
      qHi: 'आप किन इलाकों में काम करते हैं?',
      aEn: 'Work is taken in Shahdol, Madhya Pradesh and nearby areas. Share your location first so availability can be confirmed.',
      aHi: 'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में काम किया जाता है। अपनी लोकेशन भेजकर पहले उपलब्धता की पुष्टि कर लें।'
    },
    {
      qEn: 'Can I send a photo or video on WhatsApp?',
      qHi: 'क्या मैं WhatsApp पर फोटो या वीडियो भेज सकता/सकती हूँ?',
      aEn: 'Yes. A photo or short video of the problem helps explain the work. The job is confirmed based on the details and availability.',
      aHi: 'हाँ। समस्या की फोटो या छोटा वीडियो भेजने से काम समझने में मदद मिलती है। काम की पुष्टि जानकारी और उपलब्धता के आधार पर होती है।'
    },
    {
      qEn: 'How is the cost decided?',
      qHi: 'लागत कैसे तय होती है?',
      aEn: 'An estimate is given after reviewing the job type, material needs and the site. Work is confirmed only after agreement.',
      aHi: 'काम का प्रकार, सामान की ज़रूरत और मौके का निरीक्षण देखकर अनुमानित लागत बताई जाती है। सहमति के बाद ही काम तय होता है।'
    },
    {
      qEn: 'Do you handle both small repairs and larger projects?',
      qHi: 'छोटा रिपेयर और बड़ा प्रोजेक्ट, दोनों करते हैं?',
      aEn: 'Yes — send an enquiry for small or larger electrical work in homes, shops, offices and buildings. Availability and scope are confirmed first.',
      aHi: 'हाँ — घरों, दुकानों, दफ्तरों और बिल्डिंगों के छोटे-बड़े इलेक्ट्रिकल काम के लिए enquiry भेजें। उपलब्धता और दायरे की पुष्टि पहले की जाएगी।'
    },
    {
      qEn: 'Does submitting the form book the work instantly?',
      qHi: 'क्या फॉर्म भेजते ही काम बुक हो जाता है?',
      aEn: 'No. The form only prepares a WhatsApp message. You must press Send in WhatsApp, and the job is confirmed after availability is checked.',
      aHi: 'नहीं। फॉर्म केवल WhatsApp के लिए एक संदेश तैयार करता है। आपको WhatsApp में Send दबाना होता है, और काम उपलब्धता की पुष्टि के बाद तय होता है।'
    },
    {
      qEn: 'How do I request a callback?',
      qHi: 'मैं कॉलबैक कैसे माँगूँ?',
      aEn: 'Share your name, number, area and a convenient time by form or WhatsApp. A callback is confirmed subject to availability.',
      aHi: 'फॉर्म या WhatsApp पर अपना नाम, नंबर, इलाका और सुविधा का समय लिखें। कॉलबैक की पुष्टि उपलब्धता के अनुसार की जाएगी।'
    }
  ];

  const faqLdJson = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    'mainEntity': faqItems.map(item => ({
      '@type': 'Question',
      'name': t(item.qEn, item.qHi),
      'acceptedAnswer': {
        '@type': 'Answer',
        'text': t(item.aEn, item.aHi)
      }
    }))
  };

  const businessLdJson = {
    '@context': 'https://schema.org',
    '@type': 'Electrician',
    'name': 'Vinod Electrical Services',
    'founder': 'Vinod Kumar Vishwakarma',
    'telephone': `+${config.electricianPhone.replace(/\D/g, '')}`,
    'description': 'Professional electrical services, fitting, repairs, and house wiring with 16 Years of Experience in Shahdol, Madhya Pradesh.',
    'address': {
      '@type': 'PostalAddress',
      'addressLocality': 'Shahdol',
      'addressRegion': 'Madhya Pradesh',
      'addressCountry': 'IN'
    },
    'sameAs': [
      'https://www.instagram.com/vinod_kumar_vishwakarma_sdl/'
    ].filter(Boolean)
  };

  return (
    <main id="main" tabIndex={-1}>
      {/* ── JSON-LD Structured Data for FAQPage & LocalBusiness ── */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLdJson) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(businessLdJson) }}
      />

      <section className="page-hero">
        <div className="container page-hero-inner">
          <p className="eyebrow">{t('FAQ', 'सवाल-जवाब')}</p>
          <h1>
            {t('Questions, ', 'सवाल, ')}
            <em>{t('answered directly.', 'सीधे जवाब।')}</em>
          </h1>
          <p>
            {t(
              'Common questions about the service area, cost, WhatsApp photos and how enquiries work. If something is still unclear, call or WhatsApp.',
              'सेवा क्षेत्र, लागत, WhatsApp फोटो और enquiry के तरीके पर आम सवाल। कुछ और पूछना हो तो कॉल या WhatsApp करें।'
            )}
          </p>
          <div className="hero-actions">
            <Link className="btn btn--yellow" to="/contact">
              <span>{t('Send an enquiry', 'enquiry भेजें')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
            <Link className="btn btn--outline-light" to="/services">
              <span>{t('See services', 'सेवाएँ देखें')}</span>
            </Link>
          </div>
        </div>
      </section>

      <section className="section section--white" id="faq">
        <div className="container">
          <div className="section-heading">
            <div>
              <p className="eyebrow">{t('Answers', 'जवाब')}</p>
              <h2>
                {t('Frequently asked ', 'अक्सर पूछे जाने वाले ')}
                <em>{t('questions.', 'सवाल।')}</em>
              </h2>
            </div>
            <p>{t('Straight answers about work, cost and contact.', 'काम, लागत और संपर्क के बारे में सीधे जवाब।')}</p>
          </div>

          <div className="faq-list">
            {faqItems.map((item, idx) => (
              <details key={idx} className="faq-item">
                <summary>{t(item.qEn, item.qHi)}</summary>
                <div className="faq-answer">
                  <p>{t(item.aEn, item.aHi)}</p>
                </div>
              </details>
            ))}
          </div>

          <div className="faq-more">
            <p className="disclaimer">{t('Question not listed? Get in touch directly.', 'अपना सवाल नहीं मिला? सीधे संपर्क करें।')}</p>
            <Link className="btn btn--outline" to="/contact">
              <span>{t('Contact us', 'संपर्क करें')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>
        </div>
      </section>

      <CTASection secondaryTo="/services" secondaryEn="See services" secondaryHi="सेवाएँ देखें" />
    </main>
  );
};
