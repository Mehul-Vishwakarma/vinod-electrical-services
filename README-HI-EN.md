# Vinod Electrical Services (विनोद इलेक्ट्रिकल सर्विसेज) — Shahdol, Madhya Pradesh

विनोद कुमार विश्वकर्मा (**16 वर्षों का अनुभव**) की विनोद इलेक्ट्रिकल सर्विसेज के लिए एक आधुनिक, तेज़ और मोबाइल-फ्रेंडली वेब एप्लीकेशन।

---

## 📌 मुख्य विशेषताएं (Key Features)

- **16 वर्षों का अनुभव:** Vinod Ji के अनुभव और भरोसेमंद सेवा का स्पष्ट उल्लेख।
- **द्विभाषी (English & Hindi):** पहली बार आने वाले ग्राहकों के लिए भाषा चयन पॉपअप और तुरंत स्विच करने की सुविधा। `localStorage` में चुनाव सुरक्षित रहता है।
- **लाइट / डार्क मोड (Light & Dark Theme):** दिन और रात में बेहतर अनुभव के लिए थीम टॉगल।
- **व्हाट्सएप पूछताछ (WhatsApp Enquiry Generator):** फॉर्म भरते ही व्हाट्सएप संदेश तैयार हो जाता है; ग्राहक WhatsApp में **Send** दबाकर सीधे विनोद जी को भेजता है। वेबसाइट संदेश को स्वयं नहीं भेजती और न ही सेव करती है।
- **इंस्टाग्राम लिंक:** आधिकारिक इंस्टाग्राम प्रोफाइल ([@vinod_kumar_vishwakarma_sdl](https://www.instagram.com/vinod_kumar_vishwakarma_sdl/)) जुड़ा हुआ है।
- **लोकल गूगल सर्च (Local SEO & Structured Data):** Google सर्च रिज़ल्ट में दिखने के लिए Schema.org (`Electrician` और `FAQPage`) JSON-LD टैग।

---

## ⚙️ त्वरित संपर्क कॉन्फ़िगरेशन (`public/config.js`)

फोन नंबर, व्हाट्सएप या सोशल लिंक बदलने के लिए `public/config.js` फाइल में बदलाव करें (और `src/config.ts` के defaults भी मिलाकर रखें):

```javascript
window.RKV_CONFIG = {
  electricianDisplayName: "Vinod Kumar Vishwakarma",
  electricianPhone: "9752399005",
  electricianWhatsApp: "9752399005",
  coordinatorDisplayName: "Vinod Kumar Vishwakarma",
  coordinatorPhone: "9752399005",
  coordinatorWhatsApp: "9752399005",
  businessEmail: "",
  instagramUrl: "https://www.instagram.com/vinod_kumar_vishwakarma_sdl/",
  linkedinUrl: "",
  serviceArea: "Shahdol, Madhya Pradesh and nearby areas",
  emailFormEndpoint: ""
};
```

---

## 🚀 चलाने के निर्देश (How to Run)

1. **डिपेंडेंसी इंस्टॉल करें:**
   ```bash
   npm install
   ```

2. **डेवलपमेंट सर्वर चलाएं:**
   ```bash
   npm run dev
   ```
   ब्राउजर में `http://localhost:3000` खोलें।

3. **टाइपस्क्रिप्ट चेक करें:**
   ```bash
   npm run lint
   ```

4. **प्रोडक्शन बिल्ड बनाएं:**
   ```bash
   npm run build
   ```

---

**© Vinod Electrical Services — शहडोल, मध्य प्रदेश**
