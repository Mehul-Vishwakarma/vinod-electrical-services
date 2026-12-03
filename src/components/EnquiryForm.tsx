import React, { useRef, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { digitsOnly, whatsappHref, buildWhatsAppMessage, EnquiryFormValues, telHref, addDaysLocalISO, toLocalISODate } from '../utils/phone';

export const EnquiryForm: React.FC = () => {
  const { language, t } = useLanguage();

  const [formValues, setFormValues] = useState<EnquiryFormValues>({
    name: '',
    phone: '',
    locality: '',
    property: '',
    service: '',
    details: '',
    contact: 'WhatsApp',
    preferredDate: '',
    preferredTime: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const fieldRefs = {
    name: useRef<HTMLInputElement>(null),
    service: useRef<HTMLInputElement>(null),
    phone: useRef<HTMLInputElement>(null),
    locality: useRef<HTMLInputElement>(null)
  };
  const FIELD_ORDER = ['name', 'service', 'phone', 'locality'] as const;

  const quickServices = [
    { id: 'Fan repair', hi: '⚡ पंखा रिपेयर', en: 'Fan repair' },
    { id: 'Wiring', hi: '🔌 नई वायरिंग', en: 'Wiring work' },
    { id: 'Switchboard', hi: '🎛️ स्विचबोर्ड', en: 'Switchboard' },
    { id: 'Geyser fitting', hi: '🔥 गीज़र फिटिंग', en: 'Geyser service' },
    { id: 'Light fitting', hi: '💡 लाइट / LED', en: 'Light / LED' },
    { id: 'MCB / Fuse', hi: '⚡ MCB / फ्यूज़', en: 'MCB / Fuse' },
    { id: 'Inverter', hi: '🔋 इन्वर्टर', en: 'Inverter' },
    { id: 'Other work', hi: '🛠️ अन्य काम', en: 'Other work' }
  ];

  const quickDates = [
    { labelHi: 'आज ही', labelEn: 'Today', days: 0 },
    { labelHi: 'कल', labelEn: 'Tomorrow', days: 1 },
    { labelHi: '2-3 दिन में', labelEn: 'In 2-3 Days', days: 2 }
  ];

  const handleQuickDateSelect = (daysAhead: number) => {
    setFormValues((prev) => ({ ...prev, preferredDate: addDaysLocalISO(daysAhead) }));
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
    if (!formValues.service.trim()) {
      newErrors.service = language === 'hi' ? 'क्या काम करवाना है चुनें या लिखें' : 'Please select or enter work needed';
    }
    if (!formValues.locality.trim()) {
      newErrors.locality = language === 'hi' ? 'इलाका या पता लिखें' : 'Please enter area or address';
    }
    setErrors(newErrors);
    const firstInvalid = FIELD_ORDER.find((field) => newErrors[field]);
    if (firstInvalid) fieldRefs[firstInvalid].current?.focus();
    return Object.keys(newErrors).length === 0;
  };

  const handleWhatsAppSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setNotice(null);
    setFallbackUrl(null);
    setCopied(false);
    if (!validate()) return;

    const target = whatsappHref(config.coordinatorWhatsApp || config.electricianWhatsApp);
    const message = buildWhatsAppMessage(formValues, language);

    if (target) {
      const cleanNumber = target.replace('https://wa.me/', '');
      const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
      setFallbackUrl(url);
      setNotice(
        language === 'hi'
          ? 'आपकी बुकिंग WhatsApp में तैयार है! कृपया WhatsApp में Send बटन दबाएँ।'
          : 'Your enquiry is ready in WhatsApp! Please press Send in WhatsApp.'
      );
      if (typeof window !== 'undefined') {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } else {
      setNotice(
        phoneCallHref
          ? t(
              'WhatsApp booking is not set up yet. Please call us directly.',
              'WhatsApp बुकिंग अभी सेट नहीं है। कृपया सीधे कॉल करें।'
            )
          : t(
              'Contact details are not set up yet. Please try again later.',
              'संपर्क विवरण अभी सेट नहीं हैं। कृपया बाद में प्रयास करें।'
            )
      );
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
    <form className="enquiry-form ios-inline-form" onSubmit={handleWhatsAppSubmit} noValidate>
      <div className="form-title">
        <span>⚡ {t('Simple Booking Form', 'आसान बुकिंग फॉर्म')}</span>
        <small>{t('Shahdol, MP', 'शाहडोल')}</small>
      </div>

      <div className="ios-modal-body">
        <div className="ios-field-group">
          <label className="ios-label" htmlFor="f_customer_name">
            <span className="ios-field-icon">👤</span>
            <span>{t('Your Name', 'आपका नाम')} <strong className="ios-req">*</strong></span>
          </label>
          <input
            id="f_customer_name"
            ref={fieldRefs.name}
            type="text"
            autoComplete="name"
            className={`ios-input ${errors.name ? 'has-error' : ''}`}
            aria-invalid={errors.name ? 'true' : undefined}
            aria-describedby={errors.name ? 'f_customer_name_error' : undefined}
            placeholder={t('Enter your name', 'अपना नाम लिखें')}
            value={formValues.name}
            onChange={(e) => handleInputChange('name', e.target.value)}
            required
          />
          {errors.name && (
            <span className="ios-field-error" id="f_customer_name_error" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        <div className="ios-field-group">
          <label className="ios-label" htmlFor="f_service">
            <span className="ios-field-icon">🛠️</span>
            <span>{t('Kya Kam Chahiye? (Work Needed)', 'क्या काम करवाना है?')} <strong className="ios-req">*</strong></span>
          </label>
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
            id="f_service"
            ref={fieldRefs.service}
            type="text"
            className={`ios-input ${errors.service ? 'has-error' : ''}`}
            aria-invalid={errors.service ? 'true' : undefined}
            aria-describedby={errors.service ? 'f_service_error' : undefined}
            style={{ marginTop: '6px' }}
            placeholder={t('Or write work here...', 'या यहाँ काम लिखें...')}
            value={formValues.service}
            onChange={(e) => handleInputChange('service', e.target.value)}
            required
          />
          {errors.service && (
            <span className="ios-field-error" id="f_service_error" role="alert">
              {errors.service}
            </span>
          )}
        </div>

        <div className="ios-field-group">
          <label className="ios-label" htmlFor="f_phone">
            <span className="ios-field-icon">📱</span>
            <span>{t('Mobile Number', 'मोबाइल नंबर')} <strong className="ios-req">*</strong></span>
          </label>
          <input
            id="f_phone"
            ref={fieldRefs.phone}
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            className={`ios-input ${errors.phone ? 'has-error' : ''}`}
            aria-invalid={errors.phone ? 'true' : undefined}
            aria-describedby={errors.phone ? 'f_phone_error' : undefined}
            placeholder={t('10-digit mobile number', '10 अंकों का मोबाइल नंबर')}
            value={formValues.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            maxLength={15}
            required
          />
          {errors.phone && (
            <span className="ios-field-error" id="f_phone_error" role="alert">
              {errors.phone}
            </span>
          )}
        </div>

        <div className="ios-field-group">
          <label className="ios-label" htmlFor="f_locality">
            <span className="ios-field-icon">📍</span>
            <span>{t('Area or Address', 'इलाका या पता (शाहडोल)')} <strong className="ios-req">*</strong></span>
          </label>
          <input
            id="f_locality"
            ref={fieldRefs.locality}
            type="text"
            autoComplete="street-address"
            className={`ios-input ${errors.locality ? 'has-error' : ''}`}
            aria-invalid={errors.locality ? 'true' : undefined}
            aria-describedby={errors.locality ? 'f_locality_error' : undefined}
            placeholder={t('e.g. Kotma Road, Gandhi Chowk', 'जैसे: कोटमा रोड, गांधी चौक')}
            value={formValues.locality}
            onChange={(e) => handleInputChange('locality', e.target.value)}
            required
          />
          {errors.locality && (
            <span className="ios-field-error" id="f_locality_error" role="alert">
              {errors.locality}
            </span>
          )}
        </div>

        <div className="ios-field-group">
          <label className="ios-label" htmlFor="f_date">
            <span className="ios-field-icon">📅</span>
            <span>{t('Date Jab Kerwana Hai (Date)', 'किस तारीख को करवाना है?')}</span>
          </label>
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
            id="f_date"
            type="date"
            className="ios-input"
            min={toLocalISODate()}
            value={formValues.preferredDate || ''}
            onChange={(e) => handleInputChange('preferredDate', e.target.value)}
          />
        </div>

        <div className="ios-field-group">
          <label className="ios-label" htmlFor="f_job_details">
            <span className="ios-field-icon">📝</span>
            <span>{t('Optional: Specially Kya Kerwana Hai?', 'वैकल्पिक: विशेष जानकारी')}</span>
          </label>
          <textarea
            id="f_job_details"
            rows={2}
            className="ios-input ios-textarea"
            placeholder={t('Any special instruction (optional)...', 'कोई विशेष बात (वैकल्पिक)...')}
            value={formValues.details}
            onChange={(e) => handleInputChange('details', e.target.value)}
          />
        </div>

        <div className="ios-actions-stack">
          <button type="submit" className="btn btn--wa">
            <span>💬 {t('Send on WhatsApp ↗', 'WhatsApp पर भेजें ↗')}</span>
          </button>
          {phoneCallHref && (
            <a href={phoneCallHref} className="btn btn--outline">
              <span>📞 {t('Or Call: ', 'या सीधे कॉल करें: ') + config.electricianPhone}</span>
            </a>
          )}
        </div>

        {notice && (
          <div className="ios-notice-box">
            <p aria-live="polite">{notice}</p>
            {fallbackUrl && (
              <div className="ios-fallback-actions">
                <a href={fallbackUrl} target="_blank" rel="noopener noreferrer" className="ios-fallback-link">
                  {t('Open WhatsApp →', 'WhatsApp खोलें →')}
                </a>
                <button type="button" onClick={handleCopyMessage} className="ios-copy-btn">
                  {copied ? t('✓ Copied', '✓ कॉपी हो गया') : t('Copy', 'कॉपी करें')}
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </form>
  );
};
