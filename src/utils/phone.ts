export const digitsOnly = (v: string | null | undefined): string =>
  String(v || '').replace(/\D/g, '');

// Clean single-line text (prevent newline injection/header splitting)
export function sanitizeSingleLine(v: string | null | undefined, maxLength = 100): string {
  if (!v) return '';
  return String(v)
    .replace(/[\r\n\t]+/g, ' ')
    // remove non-printable ASCII control characters
    .replace(/[\x00-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLength);
}

// Clean multiline text safely
export function sanitizeMultiLine(v: string | null | undefined, maxLength = 600): string {
  if (!v) return '';
  return String(v)
    .replace(/\r\n/g, '\n')
    .replace(/\r/g, '\n')
    // remove non-printable ASCII control characters except \n and \t
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F]/g, '')
    .trim()
    .slice(0, maxLength);
}

// WhatsApp: digits only, country code 91. Accepts "91XXXXXXXXXX" or a
// 10-digit Indian mobile (91 is added automatically). Returns wa.me URL or "".
export function whatsappHref(value: string | null | undefined): string {
  let d = digitsOnly(value);
  if (/^[6-9]\d{9}$/.test(d)) d = '91' + d;
  if (!/^91[6-9]\d{9}$/.test(d)) return '';
  return `https://wa.me/${d}`;
}

// Call: normalise Indian numbers to country code 91, then render tel:+<digits>.
export function telHref(value: string | null | undefined): string {
  let d = digitsOnly(value);
  if (/^[6-9]\d{9}$/.test(d)) d = '91' + d;
  // A leading zero is never a valid country code, so "0712..." and "000..."
  // must not become tel:+0... links.
  if (d.startsWith('0') || !/^\d{8,15}$/.test(d)) return '';
  return `tel:+${d}`;
}

// Local (not UTC) date helpers — toISOString() can return yesterday's date in
// India before 05:30 local time.
export function toLocalISODate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function addDaysLocalISO(daysAhead: number): string {
  const date = new Date();
  date.setDate(date.getDate() + daysAhead);
  return toLocalISODate(date);
}

export interface EnquiryFormValues {
  name: string;
  phone: string;
  locality: string;
  property: string;
  service: string;
  details: string;
  contact: string;
  preferredDate?: string;
  preferredTime?: string;
}

export function buildWhatsAppMessage(v: EnquiryFormValues, language: 'en' | 'hi'): string {
  const hi = language === 'hi';
  const cleanName = sanitizeSingleLine(v.name, 60);
  const cleanPhone = digitsOnly(v.phone);
  const cleanLocality = sanitizeSingleLine(v.locality, 100);
  const cleanService = sanitizeSingleLine(v.service, 80);
  const cleanDetails = sanitizeMultiLine(v.details, 600);
  const cleanDate = sanitizeSingleLine(v.preferredDate, 40);
  const cleanTime = sanitizeSingleLine(v.preferredTime, 40);

  const labels = hi
    ? {
        header: 'नई enquiry — Vinod Electrical Services',
        name: 'नाम',
        phone: 'मोबाइल नंबर',
        locality: 'इलाका / लोकेशन',
        property: 'प्रॉपर्टी का प्रकार',
        service: 'काम का प्रकार',
        details: 'विवरण',
        dateTime: 'पसंदीदा समय/तारीख',
        contact: 'संपर्क का माध्यम',
        propertyValues: { home: 'घर', shop: 'दुकान', project: 'प्रोजेक्ट' } as Record<string, string>,
        contactCall: 'कॉल'
      }
    : {
        header: 'New enquiry — Vinod Electrical Services',
        name: 'Name',
        phone: 'Phone number',
        locality: 'Area / locality',
        property: 'Property type',
        service: 'Service required',
        details: 'Details',
        dateTime: 'Preferred Date/Time',
        contact: 'Preferred contact method',
        propertyValues: { home: 'Home', shop: 'Shop', project: 'Project' } as Record<string, string>,
        contactCall: 'Call'
      };

  const contactLabel = hi
    ? v.contact === 'Call'
      ? labels.contactCall
      : 'WhatsApp'
    : v.contact === 'Call'
    ? 'Call'
    : 'WhatsApp';

  const lines = [
    labels.header,
    `${labels.name}: ${cleanName}`,
    `${labels.phone}: ${cleanPhone}`,
    `${labels.locality}: ${cleanLocality}`
  ];

  if (v.property) {
    const cleanProp = sanitizeSingleLine(v.property, 20);
    const propertyLabel = labels.propertyValues[cleanProp] || cleanProp;
    lines.push(`${labels.property}: ${propertyLabel}`);
  }

  lines.push(`${labels.service}: ${cleanService}`);
  if (cleanDate || cleanTime) {
    lines.push(`${labels.dateTime}: ${cleanDate ? cleanDate : ''} ${cleanTime ? '(' + cleanTime + ')' : ''}`);
  }
  if (cleanDetails) lines.push(`${labels.details}: ${cleanDetails}`);
  lines.push(`${labels.contact}: ${contactLabel}`);

  return lines.join('\n');
}
