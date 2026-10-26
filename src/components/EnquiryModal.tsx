import React, { useState, useEffect } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useEnquiryModal } from '../context/EnquiryModalContext';
import { config } from '../config';
import { digitsOnly, whatsappHref, buildWhatsAppMessage, EnquiryFormValues, telHref } from '../utils/phone';
import { addSchedule } from '../utils/scheduleStorage';

export const EnquiryModal: React.FC = () => {
  const { language, t } = useLanguage();
  const { isOpen, prefilledService, closeModal } = useEnquiryModal();

  const [formValues, setFormValues] = useState<EnquiryFormValues>({
    name: '',
    phone: '',
    locality: '',
    property: 'home',
    service: '',
    details: '',
    contact: 'WhatsApp',
    preferredDate: '',
    preferredTime: 'Morning (9 AM - 1 PM)'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  // Sync prefilled service when modal opens
  useEffect(() => {
    if (prefilledService) {
      setFormValues((prev) => ({ ...prev, service: prefilledService }));
    }
  }, [prefilledService, isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        closeModal();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeModal]);

  if (!isOpen) return null;

  const quickServices = [
    { id: 'Fan repair', hi: '⚡ पंखा रिपेयर', en: 'Fan repair' },
    { id: 'Wiring', hi: '🔌 नई वायरिंग', en: 'Wiring work' },
    { id: 'Switchboard', hi: '🎛️ स्विचबोर्ड', en: 'Switchboard repair' },
    { id: 'Geyser fitting', hi: '🔥 गीज़र फिटिंग', en: 'Geyser service' },
    { id: 'Light fitting', hi: '💡 लाइट / LED', en: 'Light / LED fitting' },
    { id: 'MCB / Fuse', hi: '⚡ MCB / फ्यूज़', en: 'MCB / Fuse repair' },
    { id: 'Inverter', hi: '🔋 इन्वर्टर', en: 'Inverter / Battery' },
    { id: 'Other work', hi: '🛠️ अन्य काम', en: 'Other electrical work' }
  ];

  const quickDates = [
    { labelHi: 'आज ही', labelEn: 'Today', days: 0 },
    { labelHi: 'कल', labelEn: 'Tomorrow', days: 1 },
    { labelHi: '2-3 दिन में', labelEn: 'In 2-3 Days', days: 2 }
  ];

  const handleQuickDateSelect = (daysAhead: number) => {
    const date = new Date();
    date.setDate(date.getDate() + daysAhead);
    const dateStr = date.toISOString().split('T')[0];
    setFormValues((prev) => ({ ...prev, preferredDate: dateStr }));
  };

  const handleInputChange = (field: keyof EnquiryFormValues, value: string) => {
    setFormValues((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => {
        const copy = { ...prev };
        delete copy[field];
        return copy;
      });
    }
  };

  const validate = (): boolean => {
    const newErrors: Record<string, string> = {};
    if (!formValues.name.trim()) {
      newErrors.name = language === 'hi' ? 'कृपया अपना नाम लिखें' : 'Please enter your name';
    }
    const pDigits = digitsOnly(formValues.phone);
    if (!/^(91)?[6-9]\d{9}$/.test(pDigits)) {
      newErrors.phone = language === 'hi' ? '10 अंकों का सही मोबाइल नंबर लिखें' : 'Enter valid 10-digit mobile number';
    }
    if (!formValues.service) {
      newErrors.service = language === 'hi' ? 'काम का प्रकार चुनें' : 'Please select work needed';
    }
    if (!formValues.locality.trim()) {
      newErrors.locality = language === 'hi' ? 'इलाका या पता लिखें' : 'Please enter area or address';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;

    // Save locally to Vinod's schedule storage
    addSchedule({
      customerName: formValues.name,
      phone: formValues.phone,
      locality: formValues.locality,
      propertyType: (formValues.property as 'home' | 'shop' | 'project') || 'home',
      service: formValues.service,
      details: formValues.details,
      preferredDate: formValues.preferredDate,
      preferredTime: formValues.preferredTime,
      preferredContact: 'WhatsApp',
      status: 'Pending',
      notes: 'Submitted via iPhone Quick Popup Modal'
    });

    const target = whatsappHref(config.coordinatorWhatsApp || config.electricianWhatsApp);
    const message = buildWhatsAppMessage(formValues, language);

    if (target) {
      const cleanNumber = target.replace('https://wa.me/', '');
      const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
      setFallbackUrl(url);
      setNotice(
        language === 'hi'
          ? 'आपकी बुकिंग जानकारी WhatsApp में तैयार है! WhatsApp में Send बटन दबाएँ।'
          : 'Your enquiry is ready in WhatsApp! Please press Send in WhatsApp.'
      );

      if (typeof window !== 'undefined') {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    }
  };

  const handleCopyMessage = () => {
    const message = buildWhatsAppMessage(formValues, language);
    if (navigator.clipboard) {
      navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    }
  };

  const phoneCallHref = telHref(config.coordinatorPhone || config.electricianPhone);

  return (
    <div className="ios-modal-overlay" onClick={closeModal} role="dialog" aria-modal="true" aria-labelledby="ios-modal-title">
      <div className="ios-modal-card" onClick={(e) => e.stopPropagation()}>
        {/* iOS Drag Indicator Handle */}
        <div className="ios-drag-handle" aria-hidden="true" />

        {/* Modal Header */}
        <div className="ios-modal-header">
          <div className="ios-header-title-wrap">
            <span className="ios-badge-icon">⚡</span>
            <div>
              <h2 id="ios-modal-title">
                {t('Quick Booking & Enquiry', 'त्वरित बुकिंग एवं पूछताछ')}
              </h2>
              <p className="ios-modal-subtitle">
                {t('Simple 1-Click Form · Fast Reply in Shahdol', '1-क्लिक आसान फॉर्म · शाहडोल में तुरंत जवाब')}
              </p>
            </div>
          </div>
          <button
            type="button"
            className="ios-close-btn"
            onClick={closeModal}
            aria-label={t('Close popup', 'पॉपअप बंद करें')}
          >
            ✕
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleWhatsAppSubmit} className="ios-modal-body" noValidate>
          {/* Field 1: Name (नाम) */}
          <div className="ios-field-group">
            <label className="ios-label" htmlFor="popup_name">
              <span className="ios-field-icon">👤</span>
              <span>{t('Your Name', 'आपका नाम')} <strong className="ios-req">*</strong></span>
            </label>
            <input
              id="popup_name"
              type="text"
              className={`ios-input ${errors.name ? 'has-error' : ''}`}
              placeholder={t('e.g. Ramesh Kumar', 'जैसे: रमेश कुमार')}
              value={formValues.name}
              onChange={(e) => handleInputChange('name', e.target.value)}
              autoCapitalize="words"
              required
            />
            {errors.name && <span className="ios-field-error">{errors.name}</span>}
          </div>

          {/* Field 2: Kya Kam Chahiye (क्या काम करवाना है?) */}
          <div className="ios-field-group">
            <label className="ios-label">
              <span className="ios-field-icon">🛠️</span>
              <span>{t('Kya Kam Chahiye? (Service Needed)', 'क्या काम करवाना है?')} <strong className="ios-req">*</strong></span>
            </label>

            {/* Quick Tap Chips for Elderly/Fast Selection */}
            <div className="ios-chips-grid">
              {quickServices.map((srv) => (
                <button
                  key={srv.id}
                  type="button"
                  className={`ios-chip ${formValues.service === srv.id ? 'is-selected' : ''}`}
                  onClick={() => handleInputChange('service', srv.id)}
                >
                  {language === 'hi' ? srv.hi : srv.en}
                </button>
              ))}
            </div>

            <input
              type="text"
              className={`ios-input ${errors.service ? 'has-error' : ''}`}
              style={{ marginTop: '8px' }}
              placeholder={t('Or type specific work here...', 'या यहाँ विस्तार से लिखें...')}
              value={formValues.service}
              onChange={(e) => handleInputChange('service', e.target.value)}
            />
            {errors.service && <span className="ios-field-error">{errors.service}</span>}
          </div>

          {/* Field 3: Number (मोबाइल नंबर) */}
          <div className="ios-field-group">
            <label className="ios-label" htmlFor="popup_phone">
              <span className="ios-field-icon">📱</span>
              <span>{t('Mobile Number', 'मोबाइल नंबर')} <strong className="ios-req">*</strong></span>
            </label>
            <input
              id="popup_phone"
              type="tel"
              inputMode="tel"
              className={`ios-input ${errors.phone ? 'has-error' : ''}`}
              placeholder={t('10-digit phone number (e.g. 97523XXXXX)', '10 अंकों का नंबर (जैसे: 9752399005)')}
              value={formValues.phone}
              onChange={(e) => handleInputChange('phone', e.target.value)}
              maxLength={15}
              required
            />
            {errors.phone && <span className="ios-field-error">{errors.phone}</span>}
          </div>

          {/* Field 4: Area or Address (क्षेत्र या पता) */}
          <div className="ios-field-group">
            <label className="ios-label" htmlFor="popup_locality">
              <span className="ios-field-icon">📍</span>
              <span>{t('Area or Address in Shahdol', 'क्षेत्र या शाहडोल का पता')} <strong className="ios-req">*</strong></span>
            </label>
            <input
              id="popup_locality"
              type="text"
              className={`ios-input ${errors.locality ? 'has-error' : ''}`}
              placeholder={t('e.g. Kotma Road / Gandhi Chowk / Burhar', 'जैसे: कोटमा रोड, गांधी चौक, बुढ़ार')}
              value={formValues.locality}
              onChange={(e) => handleInputChange('locality', e.target.value)}
              required
            />
            {errors.locality && <span className="ios-field-error">{errors.locality}</span>}
          </div>

          {/* Field 5: Date Jab Kerwana Hai (तारीख) */}
          <div className="ios-field-group">
            <label className="ios-label" htmlFor="popup_date">
              <span className="ios-field-icon">📅</span>
              <span>{t('Date Jab Kerwana Hai (Preferred Date)', 'किस तारीख को करवाना है?')}</span>
            </label>

            {/* Quick Date Shortcuts */}
            <div className="ios-date-shortcuts">
              {quickDates.map((qd) => (
                <button
                  key={qd.labelEn}
                  type="button"
                  className="ios-date-chip"
                  onClick={() => handleQuickDateSelect(qd.days)}
                >
                  {language === 'hi' ? qd.labelHi : qd.labelEn}
                </button>
              ))}
            </div>

            <input
              id="popup_date"
              type="date"
              className="ios-input"
              min={new Date().toISOString().split('T')[0]}
              value={formValues.preferredDate || ''}
              onChange={(e) => handleInputChange('preferredDate', e.target.value)}
            />
          </div>

          {/* Field 6: Optional me Specially Kya Kerwana Hai (विशेष जानकारी) */}
          <div className="ios-field-group">
            <label className="ios-label" htmlFor="popup_details">
              <span className="ios-field-icon">📝</span>
              <span>{t('Optional: Specially Kya Kerwana Hai?', 'वैकल्पिक: विशेष जानकारी या निर्देश')}</span>
            </label>
            <textarea
              id="popup_details"
              rows={2}
              className="ios-input ios-textarea"
              placeholder={t('Any fan model, geyser issue, or special requirement...', 'कोई विशेष निर्देश, फैन ब्रांड, गीज़र में दिक्कत...')}
              value={formValues.details}
              onChange={(e) => handleInputChange('details', e.target.value)}
            />
          </div>

          {/* Submit Action Buttons */}
          <div className="ios-actions-stack">
            <button type="submit" className="ios-primary-btn">
              <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor" aria-hidden="true">
                <path d="M12 2C6.48 2 2 6.48 2 12c0 2.17.69 4.19 1.86 5.86L2.5 21.5l3.78-1.32C7.88 21.28 9.87 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.13 14.12c-.22.62-1.28 1.18-1.78 1.23-.48.04-1.09.21-3.52-.77-2.91-1.18-4.78-4.13-4.93-4.32-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.09.93 2.24.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.32.4-.46.54-.15.15-.3.31-.13.61.17.3 0.77 1.27 1.65 2.05 1.13.99 2.08 1.3 2.38 1.45.3.15.48.13.66-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.71-.15.29.11 1.85.87 2.17 1.03.32.16.53.24.61.37.08.13.08.77-.14 1.39z" />
              </svg>
              <span>{t('Send Booking on WhatsApp ↗', 'WhatsApp पर बुकिंग भेजें ↗')}</span>
            </button>

            {phoneCallHref && (
              <a href={phoneCallHref} className="ios-secondary-btn">
                <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
                  <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1.03-.24 11.4 11.4 0 0 0 3.57.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1 11.4 11.4 0 0 0 .57 3.57 1 1 0 0 1-.24 1.03z" />
                </svg>
                <span>{t('Or Call Directly: 9752399005', 'या सीधे फोन मिलाएँ: 9752399005')}</span>
              </a>
            )}
          </div>

          {notice && (
            <div className="ios-notice-box">
              <p>{notice}</p>
              {fallbackUrl && (
                <div className="ios-fallback-actions">
                  <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="ios-fallback-link">
                    {t('Tap here if WhatsApp did not open →', 'WhatsApp न खुले तो सीधे यहाँ दबाएँ →')}
                  </a>
                  <button type="button" onClick={handleCopyMessage} className="ios-copy-btn">
                    {copied ? t('✓ Message Copied', '✓ कॉपी हो गया') : t('Copy Message', 'मेसेज कॉपी करें')}
                  </button>
                </div>
              )}
            </div>
          )}
        </form>
      </div>
    </div>
  );
};
