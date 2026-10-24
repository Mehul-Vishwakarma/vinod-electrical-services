import React, { useRef, useState, useEffect, useCallback } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface Testimonial {
  id: string;
  nameEn: string;
  nameHi: string;
  locationEn: string;
  locationHi: string;
  serviceEn: string;
  serviceHi: string;
  rating: number;
  textEn: string;
  textHi: string;
  dateEn: string;
  dateHi: string;
  badgeEn?: string;
  badgeHi?: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: '1',
    nameEn: 'Ramesh Prasad Patel',
    nameHi: 'रमेश प्रसाद पटेल',
    locationEn: 'Gharola Mohalla, Shahdol',
    locationHi: 'घरौला मोहल्ला, शाहडोल',
    serviceEn: 'Full House Wiring & Main Panel',
    serviceHi: 'पूरे घर की वायरिंग और मेन पैनल',
    rating: 5,
    textEn: '16 Years of Experience shows in Vinod ji\'s work! He completed our full new house wiring and MCB box installation safely and neatly. No hidden costs, very fair estimate.',
    textHi: 'विनोद जी के काम में 16 वर्षों का अनुभव साफ़ दिखता है! उन्होंने हमारे नए घर की पूरी वायरिंग और MCB बॉक्स का काम बेहद सुरक्षित और सफाई से किया। कोई छुपा खर्च नहीं, बिल्कुल सही अनुमान।',
    dateEn: 'Recent Homeowner',
    dateHi: 'हाल ही में कराया गया काम',
    badgeEn: 'Verified Homeowner',
    badgeHi: 'सत्यापित मकान मालिक'
  },
  {
    id: '2',
    nameEn: 'Sanjay Gupta',
    nameHi: 'संजय गुप्ता',
    locationEn: 'Main Market, Shahdol',
    locationHi: 'मुख्य बाज़ार, शाहडोल',
    serviceEn: 'Shop Commercial Lighting & Breaker Fix',
    serviceHi: 'दुकान की कमर्शियल लाइट और ब्रेकर रिपेयर',
    rating: 5,
    textEn: 'We needed urgent switchboard and spotlight fitting before opening our shop. Vinod ji came promptly, checked the load, and fixed everything directly without any middleman hassle.',
    textHi: 'दुकान की ओपनिंग से पहले अर्जेंट स्विचबोर्ड और स्पॉटलाइट फिटिंग चाहिए थी। विनोद जी तुरंत आए, लोड चेक किया और बिना किसी बिचौलिए के सीधे काम पूरा किया।',
    dateEn: 'Retail Shop Owner',
    dateHi: 'दुकानदार',
    badgeEn: 'Commercial Project',
    badgeHi: 'कमर्शियल प्रोजेक्ट'
  },
  {
    id: '3',
    nameEn: 'Pooja Sharma',
    nameHi: 'पूजा शर्मा',
    locationEn: 'Housing Board Colony, Shahdol',
    locationHi: 'हाउसिंग बोर्ड कॉलोनी, शाहडोल',
    serviceEn: 'Inverter & Geyser Heavy Line Setup',
    serviceHi: 'इन्वर्टर व गीजर हैवी लाइन सेटअप्प',
    rating: 5,
    textEn: 'Installed heavy power line for winter geyser and inverter battery setup. Explained switch safety rules clearly to my family. Very polite and trustworthy electrician.',
    textHi: 'सर्दियों के लिए गीजर की हैवी पावर लाइन और इन्वर्टर बैटरी का काम बहुत ही बढ़िया किया। घर के लोगों को सेफ्टी रूल्स भी समझाए। बहुत ही विनम्र और भरोसेमंद इलेक्ट्रिशियन।',
    dateEn: 'Residential Client',
    dateHi: 'निवासी ग्राहक',
    badgeEn: 'Safety & Fitting',
    badgeHi: 'सुरक्षा और फिटिंग'
  },
  {
    id: '4',
    nameEn: 'Anil Kumar Verma',
    nameHi: 'अनिल कुमार वर्मा',
    locationEn: 'Soagpur, Shahdol',
    locationHi: 'सोहागपुर, शाहडोल',
    serviceEn: 'Ceiling Fan & Switchboard Fault Repairs',
    serviceHi: 'सीलिंग फैन और स्विचबोर्ड फॉल्ट रिपेयर',
    rating: 5,
    textEn: 'MCB was tripping repeatedly due to an old short circuit. Vinod ji located the bad wire quickly and replaced it. Very skilled and reasonable charges.',
    textHi: 'पुरानी वायरिंग में शॉर्ट सर्किट की वजह से MCB बार-बार ट्रिप हो रही थी। विनोद जी ने तुरंत खराब तार ढूंढकर बदल दिया। बहुत ही अनुभवी और वाजिब रेट।',
    dateEn: 'Repair Client',
    dateHi: 'रिपेयर ग्राहक',
    badgeEn: 'Quick Fault Fix',
    badgeHi: 'त्वरित फॉल्ट रिपेयर'
  },
  {
    id: '5',
    nameEn: 'Dr. Vivek Tiwari',
    nameHi: 'डॉ. विवेक तिवारी',
    locationEn: 'Kothi Marg, Shahdol',
    locationHi: 'कोठी मार्ग, शाहडोल',
    serviceEn: 'Clinic Lighting & Inverter Backup Wiring',
    serviceHi: 'क्लिनिक लाइटिंग और इन्वर्टर बैकअप वायरिंग',
    rating: 5,
    textEn: 'Prompt call response and accurate work. Fitted LED panels and continuous power backup line for clinic equipment seamlessly. Highly recommended in Shahdol.',
    textHi: 'कॉल पर तुरंत जवाब और सटीक काम। क्लिनिक के इक्विपमेंट के लिए LED पैनल और इन्वर्टर बैकअप लाइन का काम बेहतरीन तरीके से किया। शाहडोल में अत्यधिक अनुशंसित।',
    dateEn: 'Clinic Owner',
    dateHi: 'क्लिनिक संचालक',
    badgeEn: 'Professional Service',
    badgeHi: 'प्रोफेशनल सेवा'
  }
];

export const TestimonialSection: React.FC = () => {
  const { t } = useLanguage();
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Update active dot indicator based on scroll position
  const handleScroll = useCallback(() => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const scrollLeft = track.scrollLeft;
    const cardWidth = track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 20 : 320;
    const index = Math.round(scrollLeft / cardWidth);
    setActiveIndex(Math.min(Math.max(index, 0), TESTIMONIALS.length - 1));
  }, []);

  const scrollToSlide = (index: number) => {
    if (!trackRef.current) return;
    const track = trackRef.current;
    const cardWidth = track.firstElementChild ? track.firstElementChild.getBoundingClientRect().width + 20 : 320;
    track.scrollTo({
      left: index * cardWidth,
      behavior: 'smooth'
    });
    setActiveIndex(index);
  };

  const handlePrev = () => {
    const nextIndex = activeIndex > 0 ? activeIndex - 1 : TESTIMONIALS.length - 1;
    scrollToSlide(nextIndex);
  };

  const handleNext = () => {
    const nextIndex = activeIndex < TESTIMONIALS.length - 1 ? activeIndex + 1 : 0;
    scrollToSlide(nextIndex);
  };

  // Auto scroll every 5 seconds unless paused by user interaction
  useEffect(() => {
    if (isPaused) return;
    const timer = setInterval(() => {
      handleNext();
    }, 5000);
    return () => clearInterval(timer);
  }, [activeIndex, isPaused]);

  return (
    <section 
      className="section section--paper testimonial-section" 
      aria-labelledby="testimonials-heading"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={() => setIsPaused(true)}
      onTouchEnd={() => setIsPaused(false)}
    >
      <div className="container">
        <div className="section-heading testimonial-header">
          <div>
            <p className="eyebrow">
              <span className="status-dot" aria-hidden="true" />
              <span>{t('Client Trust & Feedback', 'ग्राहकों का भरोसा और अनुभव')}</span>
            </p>
            <h2 id="testimonials-heading">
              {t('What local clients say in ', 'शाहडोल के लोग हमारे बारे में ')}
              <em>{t('Shahdol.', 'क्या कहते हैं।')}</em>
            </h2>
          </div>
          <div className="testimonial-header-right">
            <p className="testimonial-subtitle">
              {t(
                'Built on 16 Years of Experience and direct service. Here is feedback from real home and business owners in Shahdol.',
                '16 वर्षों के अनुभव और सीधी सेवा पर आधारित। शाहडोल के स्थानीय ग्राहकों के वास्तविक अनुभव पढ़ें।'
              )}
            </p>
            <div className="carousel-nav-buttons" aria-label="Carousel Controls">
              <button
                type="button"
                className="carousel-btn carousel-btn-prev"
                onClick={handlePrev}
                aria-label={t('Previous feedback', 'पिछला अनुभव')}
                title={t('Previous', 'पिछला')}
              >
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <button
                type="button"
                className="carousel-btn carousel-btn-next"
                onClick={handleNext}
                aria-label={t('Next feedback', 'अगला अनुभव')}
                title={t('Next', 'अगला')}
              >
                <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" aria-hidden="true">
                  <path d="m9 18 6-6-6-6" />
                </svg>
              </button>
            </div>
          </div>
        </div>

        {/* Swipeable Carousel Track */}
        <div
          ref={trackRef}
          className="testimonial-track"
          onScroll={handleScroll}
          role="region"
          aria-label={t('Client reviews carousel', 'ग्राहक समीक्षाएं')}
          tabIndex={0}
        >
          {TESTIMONIALS.map((item, idx) => (
            <article
              key={item.id}
              className={`testimonial-card ${idx === activeIndex ? 'is-active' : ''}`}
            >
              <div className="testimonial-card-top">
                <div className="testimonial-badge">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                  </svg>
                  <span>{t(item.badgeEn || 'Verified Client', item.badgeHi || 'सत्यापित ग्राहक')}</span>
                </div>
                <div className="testimonial-rating" aria-label={`Rating: ${item.rating} out of 5 stars`}>
                  {Array.from({ length: item.rating }).map((_, i) => (
                    <svg key={i} className="star-icon" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                      <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                    </svg>
                  ))}
                </div>
              </div>

              <div className="testimonial-body">
                <p className="testimonial-text">
                  “{t(item.textEn, item.textHi)}”
                </p>
                <div className="testimonial-service-tag">
                  <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M13 2 4.5 13.5H11l-1.5 8.5L18 10h-6.5z" />
                  </svg>
                  <span>{t(item.serviceEn, item.serviceHi)}</span>
                </div>
              </div>

              <div className="testimonial-author">
                <div className="testimonial-avatar" aria-hidden="true">
                  {item.nameEn.charAt(0)}
                </div>
                <div className="testimonial-author-info">
                  <strong className="testimonial-name">{t(item.nameEn, item.nameHi)}</strong>
                  <span className="testimonial-location">
                    <svg className="icon inline-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
                      <circle cx="12" cy="10" r="2.5" />
                    </svg>
                    {t(item.locationEn, item.locationHi)}
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Carousel Indicators / Step Dots */}
        <div className="carousel-bottom-bar">
          <div className="carousel-dots" role="tablist" aria-label="Review slide navigation">
            {TESTIMONIALS.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={idx === activeIndex}
                aria-label={t(`Go to review ${idx + 1}`, `समीक्षा ${idx + 1} पर जाएँ`)}
                className={`carousel-dot ${idx === activeIndex ? 'is-active' : ''}`}
                onClick={() => scrollToSlide(idx)}
              />
            ))}
          </div>

          <div className="testimonial-cta-inline">
            <span className="testimonial-trust-note">
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M20 6 9 17l-5-5" />
              </svg>
              {t('16 Years of Experience · Direct Electrician Service', '16 वर्षों का अनुभव · सीधी इलेक्ट्रीशियन सेवा')}
            </span>
            <Link className="button button-yellow button-small" to="/contact">
              <span>{t('Discuss Your Electrical Work', 'अपने काम पर बात करें')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8" />
              </svg>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
