import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface PageMeta {
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

const SITE_URL = 'https://ravi-electrical-services.vercel.app';

const META_MAP: Record<string, PageMeta> = {
  '/': {
    titleEn: 'Electrician in Shahdol | 16 Years | Ravi Electrical Services',
    titleHi: 'शाहडोल में इलेक्ट्रिशियन | 16 वर्षों का अनुभव | Ravi Electrical Services',
    descEn: 'Electrical services in Shahdol, MP with 16 years of experience — wiring, switches, fans, LED/sensor lights, geysers, inverters, MCBs, pumps, repairs and commercial work.',
    descHi: 'शाहडोल, म.प्र. में 16 वर्षों के अनुभव के साथ इलेक्ट्रिकल सेवाएँ — वायरिंग, स्विच, पंखे, LED लाइट, गीजर, इन्वर्टर, MCB, मोटर और कमर्शियल काम।'
  },
  '/services': {
    titleEn: 'Electrical Services in Shahdol | Ravi Electrical Services',
    titleHi: 'इलेक्ट्रिकल सेवाएँ | Ravi Electrical Services | शाहडोल',
    descEn: 'Residential, repair, wiring and commercial electrical services in Shahdol, Madhya Pradesh. 16 years of experience. Send your job details by call or WhatsApp.',
    descHi: 'शाहडोल, मध्य प्रदेश में घरेलू, रिपेयर, वायरिंग और कमर्शियल इलेक्ट्रिकल सेवाएँ। 16 वर्षों का अनुभव।'
  },
  '/about': {
    titleEn: 'About Us | Local Electrician | Ravi Electrical Services',
    titleHi: 'हमारे बारे में | स्थानीय इलेक्ट्रिशियन | Ravi Electrical Services',
    descEn: 'Ravi Electrical Services is the electrical work of Ravi Kumar Vishwakarma in Shahdol, MP with 16 years of experience. Direct contact without call centres.',
    descHi: 'रवि इलेक्ट्रिकल सर्विसेज — रवि कुमार विश्वकर्मा का इलेक्ट्रिकल कार्य, शाहडोल, मध्य प्रदेश। बिना कॉल सेंटर सीधा संपर्क।'
  },
  '/area': {
    titleEn: 'Service Area — Shahdol, MP | Ravi Electrical Services',
    titleHi: 'सेवा क्षेत्र — शाहडोल, म.प्र. | Ravi Electrical Services',
    descEn: 'Electrical services coverage in Shahdol, Madhya Pradesh and surrounding localities. Share your location first to confirm availability.',
    descHi: 'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में इलेक्ट्रिकल सेवा। काम की उपलब्धता के लिए अपनी लोकेशन साझा करें।'
  },
  '/faq': {
    titleEn: 'FAQ — Questions & Answers | Ravi Electrical Services',
    titleHi: 'सवाल-जवाब — FAQ | Ravi Electrical Services',
    descEn: 'Frequently asked questions about electrical work, pricing, WhatsApp estimates, and service areas in Shahdol, MP.',
    descHi: 'शाहडोल में इलेक्ट्रिकल काम, अनुमानित लागत, WhatsApp फोटो और सेवा क्षेत्र के बारे में अक्सर पूछे जाने वाले सवाल।'
  },
  '/contact': {
    titleEn: 'Contact & Enquiries | Ravi Electrical Services | Shahdol, MP',
    titleHi: 'संपर्क और Enquiry | Ravi Electrical Services | शाहडोल',
    descEn: 'Contact Ravi Electrical Services in Shahdol, MP. Call, WhatsApp, or send job details through our quick enquiry form.',
    descHi: 'शाहडोल, म.प्र. में संपर्क करें — कॉल, WhatsApp या ऑनलाइन enquiry फॉर्म से काम की जानकारी भेजें।'
  }
};

const ADMIN_META: PageMeta = {
  titleEn: 'Admin — Local Schedule Book | Ravi Electrical Services',
  titleHi: 'एडमिन — लोकल शेड्यूल बुक | Ravi Electrical Services',
  descEn: 'Device-local schedule book for Ravi Electrical Services.',
  descHi: 'रवि इलेक्ट्रिकल सर्विसेज के लिए डिवाइस-लोकल शेड्यूल बुक।'
};

const NOT_FOUND_META: PageMeta = {
  titleEn: 'Page not found | Ravi Electrical Services',
  titleHi: 'पेज नहीं मिला | Ravi Electrical Services',
  descEn: 'The page you are looking for does not exist.',
  descHi: 'जिस पेज को आप ढूंढ रहे हैं वह मौजूद नहीं है।'
};

const setMeta = (attribute: 'name' | 'property', key: string, value: string) => {
  let tag = document.head.querySelector(`meta[${attribute}="${key}"]`);
  if (!tag) {
    tag = document.createElement('meta');
    tag.setAttribute(attribute, key);
    document.head.appendChild(tag);
  }
  tag.setAttribute('content', value);
};

const normalisePath = (pathname: string): string => {
  let clean = pathname.replace(/\.html$/, '');
  if (clean === '/index' || clean === '') clean = '/';
  if (clean.length > 1 && clean.endsWith('/')) clean = clean.slice(0, -1);
  return clean;
};

export function usePageMeta() {
  const location = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const cleanPath = normalisePath(location.pathname);
    const isAdmin = ['/admin', '/schedules', '/ravi-schedules'].includes(cleanPath);
    const knownMeta = META_MAP[cleanPath];
    const meta = isAdmin ? ADMIN_META : knownMeta || NOT_FOUND_META;
    const noIndex = isAdmin || !knownMeta;

    const title = language === 'hi' ? meta.titleHi : meta.titleEn;
    const desc = language === 'hi' ? meta.descHi : meta.descEn;

    document.title = title;

    setMeta('name', 'description', desc);
    setMeta('name', 'robots', noIndex ? 'noindex,nofollow' : 'index,follow');
    setMeta('property', 'og:title', title);
    setMeta('property', 'og:description', desc);
    setMeta('name', 'twitter:title', title);
    setMeta('name', 'twitter:description', desc);
    setMeta('property', 'og:locale', language === 'hi' ? 'hi_IN' : 'en_IN');

    const canonicalUrl = `${SITE_URL}${cleanPath === '/' ? '/' : cleanPath}`;
    const canonical = document.head.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (canonical) {
      canonical.setAttribute('href', canonicalUrl);
    } else {
      const link = document.createElement('link');
      link.rel = 'canonical';
      link.href = canonicalUrl;
      document.head.appendChild(link);
    }

    setMeta('property', 'og:url', canonicalUrl);
  }, [location.pathname, language]);
}
