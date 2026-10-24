import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { digitsOnly, whatsappHref, buildWhatsAppMessage, EnquiryFormValues } from '../utils/phone';
import { addSchedule } from '../utils/scheduleStorage';

export const EnquiryForm: React.FC = () => {
  const { language, t } = useLanguage();

  const [formValues, setFormValues] = useState<EnquiryFormValues>({
    name: '',
    phone: '',
    locality: '',
    property: 'home',
    service: '',
    details: '',
    contact: 'Call',
    preferredDate: '',
    preferredTime: 'Morning (9 AM - 1 PM)'
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [isNoticeError, setIsNoticeError] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [honeypot, setHoneypot] = useState('');

  const errorMessages = {
    hi: {
      name: 'कृपया अपना नाम लिखें।',
      phone: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें (जैसे 98XXXXXXXX)।',
      locality: 'कृपया अपना इलाका / शाहडोल एड्रेस लिखें।',
      service: 'कृपया काम का प्रकार चुनें।',
      contact: 'कृपया बताएँ कि आपको किस माध्यम पर संपर्क करना है।',
      noWhatsApp: 'Enquiry coordinator का WhatsApp नंबर उपलब्ध नहीं है।',
      savedSuccess: 'आपकी enquiry WhatsApp में तैयार है! कृपया WhatsApp में Send बटन दबाएँ।'
    },
    en: {
      name: 'Please enter your name.',
      phone: 'Please enter a valid 10-digit mobile number (e.g. 98XXXXXXXX).',
      locality: 'Please enter your area / locality in Shahdol.',
      service: 'Please select the service required.',
      contact: 'Please choose how you would like to be contacted.',
      noWhatsApp: "Enquiry coordinator WhatsApp is not configured.",
      savedSuccess: "Your enquiry is ready in WhatsApp! Please press Send in WhatsApp."
    }
  };

  const currentMsg = errorMessages[language];

  const validate = (): boolean => {
    if (honeypot) return false;
    const newErrors: Record<string, string> = {};
    let firstInputId = '';

    if (!formValues.name.trim()) {
      newErrors.name = currentMsg.name;
      if (!firstInputId) firstInputId = 'f_customer_name';
    }
    const pDigits = digitsOnly(formValues.phone);
    if (!/^(91)?[6-9]\d{9}$/.test(pDigits)) {
      newErrors.phone = currentMsg.phone;
      if (!firstInputId) firstInputId = 'f_phone';
    }
    if (!formValues.locality.trim()) {
      newErrors.locality = currentMsg.locality;
      if (!firstInputId) firstInputId = 'f_locality';
    }
    if (!formValues.service) {
      newErrors.service = currentMsg.service;
      if (!firstInputId) firstInputId = 'f_service';
    }

    setErrors(newErrors);
    if (firstInputId) {
      const el = document.getElementById(firstInputId);
      el?.focus();
    }
    return Object.keys(newErrors).length === 0;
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

  const handleWhatsAppSubmit = () => {
    setFallbackUrl(null);
    if (honeypot || !validate()) return;

    // Save locally to Vinod Schedules secret storage first!
    addSchedule({
      customerName: formValues.name,
      phone: formValues.phone,
      locality: formValues.locality,
      propertyType: (formValues.property as 'home' | 'shop' | 'project') || 'home',
      service: formValues.service,
      details: formValues.details,
      preferredDate: formValues.preferredDate,
      preferredTime: formValues.preferredTime,
      preferredContact: formValues.contact,
      status: 'Pending',
      notes: 'New submission from website enquiry form.'
    });

    const target = whatsappHref(config.coordinatorWhatsApp || config.electricianWhatsApp);
    const message = buildWhatsAppMessage(formValues, language);

    if (target) {
      const cleanNumber = target.replace('https://wa.me/', '');
      const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;
      setFallbackUrl(url);
      setIsNoticeError(false);
      setNotice(currentMsg.savedSuccess);

      if (typeof window !== 'undefined') {
        window.open(url, '_blank', 'noopener,noreferrer');
      }
    } else {
      setIsNoticeError(false);
      setNotice(t('Your enquiry has been prepared!', 'आपकी enquiry तैयार हो गई है!'));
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

  const serviceOptions = [
    { en: 'Fan repair', hi: 'पंखा रिपेयर' },
    { en: 'Geyser installation or repair', hi: 'गीजर की फिटिंग या रिपेयर' },
    { en: 'Switchboard', hi: 'स्विचबोर्ड' },
    { en: 'LED, sensor light or fitting', hi: 'LED, सेंसर लाइट या फिटिंग' },
    { en: 'Complete house or building fitting', hi: 'घर या बिल्डिंग की पूरी फिटिंग' },
    { en: 'Wiring', hi: 'वायरिंग' },
    { en: 'MCB, fuse or distribution board', hi: 'MCB, फ्यूज या डिस्ट्रीब्यूशन बोर्ड' },
    { en: 'Inverter or battery', hi: 'इन्वर्टर या बैटरी' },
    { en: 'Water motor or pump', hi: 'पानी की मोटर या पंप' },
    { en: 'Commercial project or contract work', hi: 'कमर्शियल प्रोजेक्ट या कॉन्ट्रैक्ट वर्क' },
    { en: 'Other work', hi: 'अन्य काम' }
  ];

  return (
    <form className="enquiry-form" onSubmit={(e) => { e.preventDefault(); handleWhatsAppSubmit(); }} noValidate>
      <div className="form-title">
        <span>{t('Quick Booking & Enquiry', 'त्वरित बुकिंग और पूछताछ')}</span>
        <small>{t('Fast response in Shahdol', 'शाहडोल में तेज़ प्रतिक्रिया')}</small>
      </div>

      <label>
        <span>{t('Your Name *', 'आपका नाम *')}</span>
        <input
          id="f_customer_name"
          name="customer_name"
          type="text"
          autoComplete="name"
          autoCapitalize="words"
          maxLength={60}
          value={formValues.name}
          onChange={(e) => handleInputChange('name', e.target.value)}
          aria-invalid={!!errors.name}
          placeholder={t('Enter full name', 'पूरा नाम लिखें')}
          required
        />
        {errors.name && <small className="field-error">{errors.name}</small>}
      </label>

      <div className="form-row">
        <label>
          <span>{t('Phone Number *', 'मोबाइल नंबर *')}</span>
          <input
            id="f_phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={15}
            value={formValues.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            placeholder={t('10-digit mobile number', '10 अंकों का मोबाइल नंबर')}
            required
          />
          {errors.phone && <small className="field-error">{errors.phone}</small>}
        </label>

        <label>
          <span>{t('Area / Locality *', 'इलाका / स्थान *')}</span>
          <input
            id="f_locality"
            name="locality"
            type="text"
            autoComplete="address-level3"
            autoCapitalize="words"
            maxLength={100}
            value={formValues.locality}
            onChange={(e) => handleInputChange('locality', e.target.value)}
            aria-invalid={!!errors.locality}
            placeholder={t('e.g. Kotma Road, Gandhi Chowk', 'जैसे: कोटमा रोड, गांधी चौक')}
            required
          />
          {errors.locality && <small className="field-error">{errors.locality}</small>}
        </label>
      </div>

      <div className="form-row">
        <label>
          <span>{t('Service Required *', 'किस काम की ज़रूरत है? *')}</span>
          <select
            id="f_service"
            name="service"
            value={formValues.service}
            onChange={(e) => handleInputChange('service', e.target.value)}
            aria-invalid={!!errors.service}
            required
          >
            <option value="">{t('Select work type', 'काम चुनें')}</option>
            {serviceOptions.map((opt) => (
              <option key={opt.en} value={opt.en}>
                {t(opt.en, opt.hi)}
              </option>
            ))}
          </select>
          {errors.service && <small className="field-error">{errors.service}</small>}
        </label>

        <fieldset className="property-fieldset" style={{ border: 'none', padding: 0, margin: 0 }}>
          <legend style={{ fontSize: '13px', fontWeight: 600, color: 'var(--text-main)', marginBottom: '6px' }}>
            {t('Property Type', 'स्थान का प्रकार')}
          </legend>
          <div className="property-options" style={{ display: 'flex', gap: '8px' }}>
            <label className={`property-option ${formValues.property === 'home' ? 'is-selected' : ''}`} style={{ flex: 1, padding: '8px', textAlign: 'center', cursor: 'pointer', borderRadius: '6px' }}>
              <input
                type="radio"
                name="property_type"
                value="home"
                checked={formValues.property === 'home'}
                onChange={() => handleInputChange('property', 'home')}
                style={{ display: 'none' }}
              />
              <span>{t('Home', 'घर')}</span>
            </label>
            <label className={`property-option ${formValues.property === 'shop' ? 'is-selected' : ''}`} style={{ flex: 1, padding: '8px', textAlign: 'center', cursor: 'pointer', borderRadius: '6px' }}>
              <input
                type="radio"
                name="property_type"
                value="shop"
                checked={formValues.property === 'shop'}
                onChange={() => handleInputChange('property', 'shop')}
                style={{ display: 'none' }}
              />
              <span>{t('Shop', 'दुकान')}</span>
            </label>
            <label className={`property-option ${formValues.property === 'project' ? 'is-selected' : ''}`} style={{ flex: 1, padding: '8px', textAlign: 'center', cursor: 'pointer', borderRadius: '6px' }}>
              <input
                type="radio"
                name="property_type"
                value="project"
                checked={formValues.property === 'project'}
                onChange={() => handleInputChange('property', 'project')}
                style={{ display: 'none' }}
              />
              <span>{t('Project', 'प्रोजेक्ट')}</span>
            </label>
          </div>
        </fieldset>
      </div>

      <div className="form-row">
        <label>
          <span>{t('Preferred Date (Optional)', 'पसंदीदा तारीख (वैकल्पिक)')}</span>
          <input
            type="date"
            name="preferredDate"
            value={formValues.preferredDate || ''}
            min={new Date().toISOString().split('T')[0]}
            onChange={(e) => handleInputChange('preferredDate', e.target.value)}
          />
        </label>

        <label>
          <span>{t('Preferred Time Slot', 'पसंदीदा समय स्लॉट')}</span>
          <select
            name="preferredTime"
            value={formValues.preferredTime || ''}
            onChange={(e) => handleInputChange('preferredTime', e.target.value)}
          >
            <option value="Morning (9 AM - 1 PM)">{t('Morning (9 AM - 1 PM)', 'सुबह (9 AM - 1 PM)')}</option>
            <option value="Afternoon (1 PM - 5 PM)">{t('Afternoon (1 PM - 5 PM)', 'दोपहर (1 PM - 5 PM)')}</option>
            <option value="Evening (5 PM - 8 PM)">{t('Evening (5 PM - 8 PM)', 'शाम (5 PM - 8 PM)')}</option>
            <option value="Urgent / As Soon As Possible">{t('Urgent / Immediate', 'तुरंत / अर्जेंट')}</option>
          </select>
        </label>
      </div>

      <label>
        <span>{t('Work Details / Notes (Optional)', 'काम की विस्तृत जानकारी (वैकल्पिक)')}</span>
        <textarea
          id="f_job_details"
          name="job_details"
          rows={3}
          maxLength={500}
          value={formValues.details}
          onChange={(e) => handleInputChange('details', e.target.value)}
          placeholder={t('Any extra detail about fan model, geyser brand, or issue...', 'कोई विशेष बात, फैन, गीजर मॉडल या समस्या...')}
        />
      </label>

      {/* Security Honeypot: Anti-Spam Bot Trap */}
      <input
        type="text"
        name="website_url_hp"
        value={honeypot}
        onChange={(e) => setHoneypot(e.target.value)}
        tabIndex={-1}
        autoComplete="off"
        className="honeypot"
        aria-hidden="true"
        style={{ display: 'none' }}
      />

      <button
        className="button button-yellow form-submit w-full"
        type="submit"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px', padding: '14px 20px', fontWeight: 700, fontSize: '15px' }}
      >
        <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
          <path d="M12 2C6.48 2 2 6.48 2 12c0 2.17.69 4.19 1.86 5.86L2.5 21.5l3.78-1.32C7.88 21.28 9.87 22 12 22c5.52 0 10-4.48 10-10S17.52 2 12 2zm5.13 14.12c-.22.62-1.28 1.18-1.78 1.23-.48.04-1.09.21-3.52-.77-2.91-1.18-4.78-4.13-4.93-4.32-.14-.2-1.18-1.57-1.18-2.99 0-1.42.74-2.12 1.01-2.41.27-.29.59-.36.79-.36.2 0 .4 0 .58.01.19.01.44-.07.69.53.25.6.86 2.09.93 2.24.07.15.12.33.02.53-.1.2-.15.32-.3.5-.15.18-.32.4-.46.54-.15.15-.3.31-.13.61.17.3 0.77 1.27 1.65 2.05 1.13.99 2.08 1.3 2.38 1.45.3.15.48.13.66-.08.18-.21.78-.91.99-1.22.21-.31.42-.26.71-.15.29.11 1.85.87 2.17 1.03.32.16.53.24.61.37.08.13.08.77-.14 1.39z" />
        </svg>
        <span>{t('Send Booking Enquiry via WhatsApp ↗', 'WhatsApp पर बुकिंग/enquiry भेजें ↗')}</span>
      </button>

      {notice && (
        <p className={`form-notice ${isNoticeError ? 'is-error' : ''}`} role="status" style={{ background: '#e0f2fe', color: '#0369a1', padding: '10px 14px', borderRadius: '8px', borderLeft: '4px solid #0284c7', marginTop: '12px' }}>
          {notice}
        </p>
      )}

      {fallbackUrl && (
        <div style={{ marginTop: '10px', display: 'flex', flexWrap: 'wrap', gap: '8px', alignItems: 'center' }}>
          <p className="form-fallback" style={{ margin: 0 }}>
            <a href={fallbackUrl} target="_blank" rel="noopener noreferrer">
              {t("WhatsApp didn't open? Tap here directly →", 'WhatsApp नहीं खुला? सीधे यहाँ दबाएँ →')}
            </a>
          </p>
          <button
            type="button"
            className="button button-small button-outline"
            style={{ marginLeft: 'auto', minHeight: '34px', padding: '4px 10px', fontSize: '11.5px' }}
            onClick={handleCopyMessage}
          >
            {copied
              ? t('✓ Message copied!', '✓ संदेश कॉपी हो गया!')
              : t('Copy enquiry message', 'संदेश कॉपी करें')}
          </button>
        </div>
      )}

      <p className="form-notice privacy-note" style={{ marginTop: '12px', fontSize: '12px', color: 'var(--text-muted)' }}>
        {t(
          "Direct communication with Vinod Kumar Vishwakarma via WhatsApp.",
          "विनोद कुमार विश्वकर्मा जी के साथ सीधे WhatsApp पर संपर्क।"
        )}
      </p>
    </form>
  );
};
