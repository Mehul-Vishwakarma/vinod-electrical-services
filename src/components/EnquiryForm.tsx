import React, { useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { config } from '../config';
import { digitsOnly, whatsappHref, buildWhatsAppMessage, EnquiryFormValues } from '../utils/phone';

export const EnquiryForm: React.FC = () => {
  const { language, t } = useLanguage();

  const [formValues, setFormValues] = useState<EnquiryFormValues>({
    name: '',
    phone: '',
    locality: '',
    property: 'home',
    service: '',
    details: '',
    contact: ''
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [notice, setNotice] = useState<string | null>(null);
  const [isNoticeError, setIsNoticeError] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const errorMessages = {
    hi: {
      name: 'कृपया अपना नाम लिखें।',
      phone: 'कृपया सही 10 अंकों का मोबाइल नंबर लिखें (जैसे 98XXXXXXXX)।',
      locality: 'कृपया काम का इलाका / लोकेशन लिखें।',
      service: 'कृपया काम का प्रकार चुनें।',
      contact: 'कृपया बताएँ कि आपको किस माध्यम पर संपर्क करना है।',
      noWhatsApp: 'Enquiry coordinator का WhatsApp नंबर अभी config में सेट नहीं है, इसलिए फॉर्म से enquiry नहीं भेजी जा सकती।',
      sentWhatsApp: "आपकी enquiry WhatsApp में तैयार है। WhatsApp खुलेगा — वहाँ 'Send' दबाएँ, तभी संदेश enquiry संपर्क तक जाएगा। यह वेबसाइट कुछ भी अपने-आप नहीं भेजती; enquiry न सेव होती है, न ईमेल।"
    },
    en: {
      name: 'Please enter your name.',
      phone: 'Please enter a valid 10-digit mobile number (e.g. 98XXXXXXXX).',
      locality: 'Please enter the area / locality of the job.',
      service: 'Please choose the type of work.',
      contact: 'Please choose how you would like to be contacted.',
      noWhatsApp: "The enquiry coordinator's WhatsApp number is not set in config yet, so the form enquiry cannot be prepared.",
      sentWhatsApp: "Your enquiry is ready in WhatsApp. It opens now — press Send there so the enquiry coordinator actually receives it. The website never sends anything by itself; nothing is stored or emailed."
    }
  };

  const [honeypot, setHoneypot] = useState('');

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
    if (!formValues.contact) {
      newErrors.contact = currentMsg.contact;
      if (!firstInputId) firstInputId = 'f_preferred_contact';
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

    const target = whatsappHref(config.coordinatorWhatsApp || config.electricianWhatsApp);
    if (!target) {
      setIsNoticeError(true);
      setNotice(currentMsg.noWhatsApp);
      return;
    }

    const message = buildWhatsAppMessage(formValues, language);
    const cleanNumber = target.replace('https://wa.me/', '');
    const url = `https://wa.me/${cleanNumber}?text=${encodeURIComponent(message)}`;

    setFallbackUrl(url);
    setIsNoticeError(false);
    setNotice(currentMsg.sentWhatsApp);

    // Open WhatsApp in new tab safely
    if (typeof window !== 'undefined') {
      window.open(url, '_blank', 'noopener,noreferrer');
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

  const handleEmailSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (honeypot || !validate()) return;
    const endpoint = String(config.emailFormEndpoint || '').trim();
    if (!endpoint.startsWith('https://formsubmit.app/f/')) {
      setIsNoticeError(true);
      setNotice(currentMsg.noWhatsApp);
      return;
    }
    const form = e.currentTarget as HTMLFormElement;
    form.action = endpoint;
    form.method = 'POST';
    form.submit();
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

  const hasEmailEndpoint = String(config.emailFormEndpoint || '').startsWith('https://formsubmit.app/f/');

  return (
    <form className="enquiry-form" onSubmit={handleEmailSubmit} noValidate>
      <div className="form-title">
        <span>{t('Enquiry details', 'काम की जानकारी')}</span>
        <small>{t('* Required fields', '* ज़रूरी जानकारी')}</small>
      </div>

      <label>
        <span>{t('Your name *', 'आपका नाम *')}</span>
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
          aria-describedby={errors.name ? 'err_customer_name' : undefined}
          placeholder={t('Name / नाम', 'नाम / Name')}
          required
        />
        {errors.name && <small className="field-error" id="err_customer_name" aria-live="polite">{errors.name}</small>}
      </label>

      <div className="form-row">
        <label>
          <span>{t('Phone number *', 'मोबाइल नंबर *')}</span>
          <input
            id="f_phone"
            name="phone"
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            maxLength={16}
            value={formValues.phone}
            onChange={(e) => handleInputChange('phone', e.target.value)}
            aria-invalid={!!errors.phone}
            aria-describedby={errors.phone ? 'err_phone' : undefined}
            placeholder={t('Mobile number', 'मोबाइल नंबर')}
            required
          />
          {errors.phone && <small className="field-error" id="err_phone" aria-live="polite">{errors.phone}</small>}
        </label>

        <label>
          <span>{t('Area / locality *', 'इलाका / लोकेशन *')}</span>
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
            aria-describedby={errors.locality ? 'err_locality' : undefined}
            placeholder={t('Shahdol locality', 'शाहडोल का इलाका')}
            required
          />
          {errors.locality && <small className="field-error" id="err_locality" aria-live="polite">{errors.locality}</small>}
        </label>
      </div>

      <fieldset className="property-fieldset">
        <legend>{t('Property type', 'प्रॉपर्टी का प्रकार')}</legend>
        <div className="property-options">
          <label className={`property-option ${formValues.property === 'home' ? 'is-selected' : ''}`}>
            <input
              type="radio"
              name="property_type"
              value="home"
              checked={formValues.property === 'home'}
              onChange={() => handleInputChange('property', 'home')}
            />
            <span>{t('Home', 'घर')}</span>
          </label>
          <label className={`property-option ${formValues.property === 'shop' ? 'is-selected' : ''}`}>
            <input
              type="radio"
              name="property_type"
              value="shop"
              checked={formValues.property === 'shop'}
              onChange={() => handleInputChange('property', 'shop')}
            />
            <span>{t('Shop', 'दुकान')}</span>
          </label>
          <label className={`property-option ${formValues.property === 'project' ? 'is-selected' : ''}`}>
            <input
              type="radio"
              name="property_type"
              value="project"
              checked={formValues.property === 'project'}
              onChange={() => handleInputChange('property', 'project')}
            />
            <span>{t('Project', 'प्रोजेक्ट')}</span>
          </label>
        </div>
      </fieldset>

      <label>
        <span>{t('Service required *', 'किस काम की ज़रूरत है? *')}</span>
        <select
          id="f_service"
          name="service"
          value={formValues.service}
          onChange={(e) => handleInputChange('service', e.target.value)}
          aria-invalid={!!errors.service}
          aria-describedby={errors.service ? 'err_service' : undefined}
          required
        >
          <option value="">{t('Select a service', 'सेवा चुनें')}</option>
          {serviceOptions.map((opt) => (
            <option key={opt.en} value={opt.en}>
              {t(opt.en, opt.hi)}
            </option>
          ))}
        </select>
        {errors.service && <small className="field-error" id="err_service" aria-live="polite">{errors.service}</small>}
      </label>

      <label>
        <span>{t('Problem / project description (optional)', 'समस्या / प्रोजेक्ट का विवरण (वैकल्पिक)')}</span>
        <textarea
          id="f_job_details"
          name="job_details"
          rows={4}
          maxLength={600}
          value={formValues.details}
          onChange={(e) => handleInputChange('details', e.target.value)}
          placeholder={t(
            'Describe the work / समस्या, काम का प्रकार, समय आदि',
            'काम, समस्या, समय आदि के बारे में लिखें'
          )}
        />
      </label>

      <label>
        <span>{t('Preferred contact method *', 'संपर्क का माध्यम *')}</span>
        <select
          id="f_preferred_contact"
          name="preferred_contact"
          value={formValues.contact}
          onChange={(e) => handleInputChange('contact', e.target.value)}
          aria-invalid={!!errors.contact}
          aria-describedby={errors.contact ? 'err_preferred_contact' : undefined}
          required
        >
          <option value="">{t('Select', 'चुनें')}</option>
          <option value="Call">{t('Contact me by call', 'कॉल पर संपर्क करें')}</option>
          <option value="WhatsApp">{t('Contact me on WhatsApp', 'WhatsApp पर संपर्क करें')}</option>
        </select>
        {errors.contact && <small className="field-error" id="err_preferred_contact" aria-live="polite">{errors.contact}</small>}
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
      />

      <button
        className="button button-yellow form-submit"
        type="button"
        onClick={handleWhatsAppSubmit}
      >
        {t('Send enquiry via WhatsApp ↗', 'WhatsApp पर enquiry भेजें ↗')}
      </button>

      {hasEmailEndpoint && (
        <button className="button button-dark form-submit" type="submit">
          {t('Send enquiry by email ↗', 'ईमेल से enquiry भेजें ↗')}
        </button>
      )}

      {notice && (
        <p className={`form-notice ${isNoticeError ? 'is-error' : ''}`} role="status">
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

      <p className="form-notice privacy-note">
        {t(
          "Your details are used only for this enquiry. The site never sends or stores anything by itself — after WhatsApp opens, you press Send there to send the message.",
          "आपकी जानकारी केवल इस enquiry के लिए इस्तेमाल होती है। वेबसाइट कुछ भी स्वयं नहीं भेजती या सेव नहीं करती — WhatsApp खुलने के बाद आपको वहाँ 'Send' दबाकर संदेश भेजना होता है।"
        )}
      </p>
    </form>
  );
};
