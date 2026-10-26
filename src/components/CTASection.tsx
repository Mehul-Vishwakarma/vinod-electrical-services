import React from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';

interface CTASectionProps {
  secondaryTo?: string;
  secondaryEn?: string;
  secondaryHi?: string;
}

export const CTASection: React.FC<CTASectionProps> = ({
  secondaryTo = '/faq',
  secondaryEn = 'See FAQs',
  secondaryHi = 'सवाल देखें'
}) => {
  const { t } = useLanguage();
  const { openModal } = useEnquiryModal();

  return (
    <section className="section-cta">
      <div className="container cta-wrap">
        <div className="cta-inner">
          <div>
            <p className="eyebrow">{t('Next step', 'अगला कदम')}</p>
            <h2>{t('Tell us about your job.', 'अपने काम के बारे में बताएँ।')}</h2>
            <p>
              {t(
                'Reach out by call, WhatsApp or the quick enquiry form. Work is confirmed after availability and details are checked.',
                'कॉल, WhatsApp या 1-क्लिक enquiry फॉर्म से संपर्क करें। काम उपलब्धता और जानकारी की पुष्टि के बाद तय होगा।'
              )}
            </p>
          </div>
          <div className="cta-actions">
            <button
              type="button"
              className="button button-dark"
              onClick={() => openModal()}
            >
              <span>⚡ {t('Book Work (Quick Form)', '1-क्लिक बुकिंग फॉर्म')}</span>
              <svg className="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M7 17 17 7M9 7h8v8"/>
              </svg>
            </button>
            <Link className="button button-outline" to={secondaryTo}>
              <span>{t(secondaryEn, secondaryHi)}</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

