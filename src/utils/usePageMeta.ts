import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useLanguage } from '../context/LanguageContext';

interface PageMeta {
  titleEn: string;
  titleHi: string;
  descEn: string;
  descHi: string;
}

const META_MAP: Record<string, PageMeta> = {
  '/': {
    titleEn: 'Electrician in Shahdol | 16 Years | Vinod Electrical Services',
    titleHi: 'शाहडोल में इलेक्ट्रिशियन | 16 वर्षों का अनुभव | Vinod Electrical Services',
    descEn: 'Electrical services in Shahdol, MP with 16 years of experience — wiring, switches, fans, LED/sensor lights, geysers, inverters, MCBs, pumps, repairs and commercial work.',
    descHi: 'शाहडोल, म.प्र. में 16 वर्षों के अनुभव के साथ इलेक्ट्रिकल सेवाएँ — वायरिंग, स्विच, पंखे, LED लाइट, गीजर, इन्वर्टर, MCB, मोटर और कमर्शियल काम।'
  },
  '/services': {
    titleEn: 'Electrical Services in Shahdol | Vinod Electrical Services',
    titleHi: 'इलेक्ट्रिकल सेवाएँ | Vinod Electrical Services | शाहडोल',
    descEn: 'Residential, repair, wiring and commercial electrical services in Shahdol, Madhya Pradesh. 16 years of experience. Send your job details by call or WhatsApp.',
    descHi: 'शाहडोल, मध्य प्रदेश में घरेलू, रिपेयर, वायरिंग और कमर्शियल इलेक्ट्रिकल सेवाएँ। 16 वर्षों का अनुभव।'
  },
  '/about': {
    titleEn: 'About Us | Local Electrician | Vinod Electrical Services',
    titleHi: 'हमारे बारे में | स्थानीय इलेक्ट्रिशियन | Vinod Electrical Services',
    descEn: 'Vinod Electrical Services is the electrical work of Vinod Kumar Vishwakarma in Shahdol, MP with 16 years of experience. Direct contact without call centres.',
    descHi: 'विनोद इलेक्ट्रिकल सर्विसेज — विनोद कुमार विश्वकर्मा का इलेक्ट्रिकल कार्य, शाहडोल, मध्य प्रदेश। बिना कॉल सेंटर सीधा संपर्क।'
  },
  '/area': {
    titleEn: 'Service Area — Shahdol, MP | Vinod Electrical Services',
    titleHi: 'सेवा क्षेत्र — शाहडोल, म.प्र. | Vinod Electrical Services',
    descEn: 'Electrical services coverage in Shahdol, Madhya Pradesh and surrounding localities. Share your location first to confirm availability.',
    descHi: 'शाहडोल, मध्य प्रदेश और आसपास के क्षेत्रों में इलेक्ट्रिकल सेवा। काम की उपलब्धता के लिए अपनी लोकेशन साझा करें।'
  },
  '/faq': {
    titleEn: 'FAQ — Questions & Answers | Vinod Electrical Services',
    titleHi: 'सवाल-जवाब — FAQ | Vinod Electrical Services',
    descEn: 'Frequently asked questions about electrical work, pricing, WhatsApp estimates, and service areas in Shahdol, MP.',
    descHi: 'शाहडोल में इलेक्ट्रिकल काम, अनुमानित लागत, WhatsApp फोटो और सेवा क्षेत्र के बारे में अक्सर पूछे जाने वाले सवाल।'
  },
  '/contact': {
    titleEn: 'Contact & Enquiries | Vinod Electrical Services | Shahdol, MP',
    titleHi: 'संपर्क और Enquiry | Vinod Electrical Services | शाहडोल',
    descEn: 'Contact Vinod Electrical Services in Shahdol, MP. Call, WhatsApp, or send job details through our quick enquiry form.',
    descHi: 'शाहडोल, म.प्र. में संपर्क करें — कॉल, WhatsApp या ऑनलाइन enquiry फॉर्म से काम की जानकारी भेजें।'
  }
};

export function usePageMeta() {
  const location = useLocation();
  const { language } = useLanguage();

  useEffect(() => {
    const cleanPath = location.pathname.replace(/\.html$/, '') || '/';
    const meta = META_MAP[cleanPath] || META_MAP['/'];

    const title = language === 'hi' ? meta.titleHi : meta.titleEn;
    const desc = language === 'hi' ? meta.descHi : meta.descEn;

    document.title = title;

    // Update meta description tag
    let metaDescTag = document.querySelector('meta[name="description"]');
    if (!metaDescTag) {
      metaDescTag = document.createElement('meta');
      metaDescTag.setAttribute('name', 'description');
      document.head.appendChild(metaDescTag);
    }
    metaDescTag.setAttribute('content', desc);

    // Update og:title and og:description
    const ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', title);
    const ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', desc);
  }, [location.pathname, language]);
}
