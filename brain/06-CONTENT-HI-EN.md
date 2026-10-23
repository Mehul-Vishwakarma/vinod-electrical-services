# 06 — Content: Hindi and English

All visible copy is stored as paired `data-hi` / `data-en` attributes across the six pages (`index.html`, `services.html`, `about.html`, `area.html`, `faq.html`, `contact.html`), plus strings in `script.js` for validation and notices. English is the default; the static HTML text is English so the first paint and no-JS view match. A first-visit popup on the home page lets the visitor choose the language, and the choice persists across pages.

**Approval status:** the copy below is `IMPLEMENTED` in code. It reflects the owner brief and reads as intentional, but there is no record of explicit line-by-line owner approval. Treat it as **current approved working copy**; mark any new draft clearly and get owner sign-off before publishing. Do not silently rewrite service scope.

## Hero

| Element | Hindi | English (default) |
|---|---|---|
| Experience badge (top of hero) | 16 वर्षों का अनुभव | 16 Years of Experience |
| Eyebrow | शाहडोल में इलेक्ट्रिकल सेवाएँ | Electrical services in Shahdol |
| H1 | सही फिटिंग। भरोसेमंद काम। *हर प्रोजेक्ट में।* | Reliable electrical work. *Built around your project.* |
| Intro | घर, दुकान और कमर्शियल प्रोजेक्ट्स के लिए इलेक्ट्रिकल फिटिंग, रिपेयर, वायरिंग और कॉन्ट्रैक्ट वर्क की जानकारी के लिए संपर्क करें। | Enquire about electrical fitting, repairs, wiring and contract work for homes, shops and commercial projects. |
| Primary CTA | इलेक्ट्रिकल काम के लिए पूछें ↗ | Enquire About a Job ↗ |
| Secondary CTA | सेवाएँ देखें | See Services |
| Direct-action label | सीधे बात करें | Talk directly |
| Direct call | कॉल करें | Call now |
| Area note | शाहडोल, मध्य प्रदेश और आसपास के क्षेत्र | Shahdol, Madhya Pradesh and nearby areas |
| Visual label | इलेक्ट्रिकल सॉल्यूशंस | Electrical solutions |

The direct Call/WhatsApp group is only rendered when the electrician's number is configured. Do not show a dead or placeholder contact action.

The italic phrase in the H1 is a yellow `<em>`. The English headline is a creative equivalent, not a literal translation of the Hindi. That is acceptable unless the owner requires exact parity, which remains `PENDING` confirmation.

## Service strip (hero bottom)

1. फिटिंग और इंस्टॉलेशन / Fitting & Installation
2. रिपेयर और मेंटेनेंस / Repair & Maintenance
3. कमर्शियल प्रोजेक्ट्स / Commercial Projects

## Services section

Heading: **एक ही जगह पर *इलेक्ट्रिकल सेवाएँ।*** / **Electrical services, *all in one place.***

Intro: काम की जानकारी भेजें। उपलब्धता और अनुमानित लागत की पुष्टि के बाद ही काम तय करें। / Send your job details. Work is confirmed only after availability and an estimate are discussed.

### Card 1 — Residential

- HI: **घर की इलेक्ट्रिकल सेवाएँ** — स्विचबोर्ड, स्विच बदलना, LED और सेंसर लाइट, फैन फिटिंग, नए घर/बिल्डिंग की पूरी इलेक्ट्रिकल फिटिंग और सामान्य समस्याएँ।
- EN: **Residential Electrical** — Switchboards, switch replacement, LED and sensor lighting, fan installation, complete electrical fitting for new homes/buildings, and general issues.
- CTA: काम पूछें ↗ / Enquire ↗

### Card 2 — Repair and maintenance

- HI: **रिपेयर और मेंटेनेंस** — सीलिंग, वॉल और टेबल फैन, कैपेसिटर, गीजर की फिटिंग और रिपेयर, प्रेस और अन्य छोटे घरेलू उपकरणों का काम।
- EN: **Repair & Maintenance** — Ceiling, wall and table fans, capacitors, geyser installation and repair, electric irons and other small household appliances.
- CTA: काम पूछें ↗ / Enquire ↗

### Card 3 — Wiring and systems

- HI: **वायरिंग और इलेक्ट्रिकल सिस्टम** — नई वायरिंग, MCB, फ्यूज, डिस्ट्रीब्यूशन बोर्ड, इन्वर्टर-बैटरी और पानी की मोटर/पंप का काम।
- EN: **Wiring & Electrical Systems** — New wiring, MCBs, fuses, distribution boards, inverter-battery and water pump/motor work.
- CTA: काम पूछें ↗ / Enquire ↗

### Card 4 — Commercial and contract

- HI: **दुकान और कमर्शियल प्रोजेक्ट्स** — दुकानों, दफ्तरों, बिल्डिंगों और अन्य कमर्शियल जगहों पर फिटिंग, प्रोजेक्ट वर्क और इलेक्ट्रिकल मेंटेनेंस कॉन्ट्रैक्ट।
- EN: **Commercial & Contract Work** — Fitting, project work and electrical maintenance contracts for shops, offices, buildings and commercial spaces.
- CTA: प्रोजेक्ट पर बात करें ↗ / Discuss a Project ↗

Disclaimer: सेवाएँ काम के प्रकार और उपलब्धता के अनुसार होंगी। साइट विज़िट, सामग्री और लागत की पुष्टि अलग से की जाएगी। / Services depend on job type and availability. Site visits, materials and pricing are confirmed separately.

### Service coverage — resolved

The four cards now explicitly cover the confirmed catalogue, including **LED and sensor lighting**, **complete house/building electrical fitting**, **geyser installation and repair**, and **office/commercial spaces**. Cards remain grouped for scanning rather than listing 12 repetitive tiles. Do not add claims beyond the confirmed catalogue.

## Trust strip + CTA band (home page)

Directly below the hero:

- Highlighted item (yellow on navy): **16 वर्षों का अनुभव / 16 Years of Experience** — शाहडोल में इलेक्ट्रिकल काम / Electrical work in Shahdol. This is the owner-confirmed experience claim (no "+").
- Item 2: घर · दुकान · प्रोजेक्ट / Home · Shop · Project — छोटे-बड़े काम / Small and large jobs.
- Item 3: सीधा संपर्क / Direct contact — कॉल या WhatsApp / Call or WhatsApp.

CTA band below the services overview:

- Heading: **अपने काम की जानकारी भेजें। / Tell us about your job.**
- Line: कॉल, WhatsApp या enquiry फॉर्म से संपर्क करें। / Reach out by call, WhatsApp or the enquiry form.
- Buttons: enquiry भेजें ↗ / Send Enquiry ↗ (→ `contact.html`); सेवाएँ देखें / See Services (→ `services.html`).

The claim is exactly "16 Years of Experience". Do not extend it to "16+", "experienced team", guarantees, or brand diversification.

## Page intros (subpages)

Each section page opens with a dark `.page-hero` intro (eyebrow / H1 with yellow `<em>` / one-line note):

| Page | Eyebrow | H1 | Note |
|---|---|---|---|
| `services.html` | हमारी सेवाएँ / What We Do | एक ही जगह पर *इलेक्ट्रिकल सेवाएँ।* / Electrical services, *all in one place.* | काम की जानकारी भेजें… / Send your job details… |
| `about.html` | कैसे काम होता है / How It Works | स्पष्ट जानकारी। *सीधा समन्वय।* / Clear details. *Direct coordination.* | आपकी enquiry को सही व्यक्ति तक… / A simple process… |
| `area.html` | सेवा क्षेत्र / Service Area | शाहडोल और आसपास, *आपकी जगह पर।* / Shahdol and nearby, *at your location.* | घर, दुकान, दफ्तर या बिल्डिंग… / Homes, shops, offices or buildings… |
| `faq.html` | ज़रूरी जानकारी / Good to Know | आम सवाल, *सीधे जवाब।* / Common questions, *straight answers.* | काम शुरू करने से पहले… / Questions people often ask… |
| `contact.html` | संपर्क और enquiry / Contact & Enquiries | अपने काम की *जानकारी भेजें।* / Tell us about *your project.* | नीचे दिए संपर्क विकल्पों से… / Call or WhatsApp directly… |

## Language popup (home page, first visit)

| Element | Hindi | English |
|---|---|---|
| Title | भाषा चुनें | Choose your language |
| Line | आप अंग्रेज़ी या हिंदी में वेबसाइट देख सकते हैं। | You can view the website in English or Hindi. |
| Primary button | — (button text is "English") | English |
| Secondary button | — (button text is "हिंदी") | हिंदी |
| Skip | छोड़ें (अंग्रेज़ी) | Skip (English) |

English is the default. Escape or clicking the backdrop behaves like Skip. The choice is stored under `localStorage` key `vkv-lang` (also settable via `?lang=hi` / `?lang=en`) and the popup appears on `index.html` only.

## Process section (`about.html`)

- Eyebrow: कैसे काम होता है / How It Works
- Heading: स्पष्ट जानकारी। *सीधा समन्वय।* / Clear details. *Direct coordination.*
- Intro: आपकी enquiry को सही व्यक्ति तक पहुँचाने के लिए एक सरल प्रक्रिया। / A simple process to route your enquiry to the right person.
- Step 1: काम की जानकारी दें / Share the Job — काम, लोकेशन और अपनी सुविधा का समय बताएँ — फॉर्म या सीधे WhatsApp पर। / Tell us the job type, location and preferred time — by form or directly on WhatsApp.
- Step 2: जानकारी की पुष्टि / Details Are Reviewed — उपलब्धता और ज़रूरी विवरण चेक किए जाते हैं। / Availability and required details are checked.
- Step 3: काम की पुष्टि / Confirm the Work — समय और अनुमानित लागत पर सहमति के बाद काम तय होता है। / The job is confirmed after timing and an estimate are agreed.

## Service area section (`area.html`)

- Eyebrow: सेवा क्षेत्र / Service Area
- Heading: शाहडोल और आसपास, *आपकी जगह पर।* / Shahdol and nearby, *at your location.*
- Intro: घर, दुकान, दफ्तर या बिल्डिंग — काम की जगह पर जाकर ज़रूरत समझी जाती है और अनुमानित लागत पर बात की जाती है। / Homes, shops, offices or buildings — the work is discussed at your location after understanding the requirement and giving an estimate.
- Note: काम ग्राहक की जगह पर होता है। पहले कॉल या WhatsApp पर उपलब्धता की पुष्टि करें। / Work is carried out at the customer's location. Confirm availability first by call or WhatsApp.
- Card kicker: दिशा पहचानने के लिए / Landmark for directions
- Landmark: लगन पैलेस के सामने / Opposite Lagan Palace
- Street: स्टेशन रोड, ट्रांसफार्मर वाली गली / Station Road, Transformer Wali Gali
- City: शाहडोल, मध्य प्रदेश / Shahdol, Madhya Pradesh
- Caveat: यह लैंडमार्क केवल रास्ता पहचानने के लिए है। यह कोई दुकान, ऑफिस या सार्वजनिक पता नहीं है। / This landmark is for directions only. It is not a shop, office or public address.
- Map CTA: Google Maps में दिशा देखें / Open directions in Google Maps

The landmark is owner-supplied but **unverified**. Keep the directions-only caveat; do not promote it to a shop address or structured-data address.

## FAQ section (`faq.html`)

- Eyebrow: ज़रूरी जानकारी / Good to Know
- Heading: आम सवाल, *सीधे जवाब।* / Common questions, *straight answers.*
- Intro: काम शुरू करने से पहले अक्सर पूछे जाने वाले सवाल। / Questions people often ask before booking work.
- Questions (all six are also in `FAQPage` JSON-LD):
  1. आप किन इलाकों में काम करते हैं? / Which areas do you serve?
  2. क्या मैं WhatsApp पर फोटो या वीडियो भेज सकता/सकती हूँ? / Can I send a photo or video on WhatsApp?
  3. लागत कैसे तय होती है? / How is the cost decided?
  4. छोटा रिपेयर और बड़ा प्रोजेक्ट, दोनों करते हैं? / Do you handle both small repairs and larger projects?
  5. क्या फॉर्म भेजते ही काम बुक हो जाता है? / Does submitting the form book the work instantly?
  6. मैं कॉलबैक कैसे माँगूँ? / How do I request a callback?

The answers avoid guarantees, response times, prices, certifications, and instant-booking claims. Keep the visible copy and JSON-LD byte-identical.

## Contact section (`contact.html`)

- Eyebrow: संपर्क और enquiry / Contact & Enquiries
- Heading: अपने काम की *जानकारी भेजें।* / Tell us about *your project.*
- Intro: नीचे दिए संपर्क विकल्पों से सीधे कॉल या WhatsApp करें, या साइड में दिए फॉर्म से enquiry भेजें। काम की पुष्टि उपलब्धता और विवरण के आधार पर होगी। / Call or WhatsApp directly using the options below, or send the inquiry form. Work is confirmed based on details and availability.

Checklist heading: अपनी enquiry में यह ज़रूर बताएँ / Include these details in your enquiry. Items: work type; area/location; a clear photo or short video if safe; a convenient call/visit time.

Contact-methods list: सेवा क्षेत्र / Service area (default copy or `config.serviceArea`); शुल्क / Pricing → दर काम पर बात करने के बाद तय होती है / The rate is decided after we discuss your work (D-022); optional ईमेल / Email and Instagram rows, config-gated.

Cards: इलेक्ट्रिशियन / Electrician and Enquiry समन्वयक / Enquiry coordinator — currently both show the owner (D-023). Buttons: कॉल करें / Call now; WhatsApp करें / WhatsApp.

## Form copy

| Element | Hindi | English |
|---|---|---|
| Title | काम की जानकारी | Enquiry Details |
| Required note | * ज़रूरी जानकारी | * Required fields |
| Name | आपका नाम * | Your name * |
| Phone | मोबाइल नंबर * | Phone number * |
| Area | इलाका / लोकेशन * | Area / locality * |
| Service | किस काम की ज़रूरत है? * | Service required * |
| Details | समस्या / प्रोजेक्ट का विवरण (वैकल्पिक) | Problem / project description (optional) |
| Preferred contact | संपर्क का माध्यम * | Preferred contact method * |
| WhatsApp CTA | WhatsApp पर enquiry भेजें ↗ | Send Enquiry via WhatsApp ↗ |
| Email CTA (optional) | ईमेल से enquiry भेजें ↗ | Send Enquiry by Email ↗ |

Service options are paired with `data-hi` / `data-en` (English visible by default) and cover fan repair; geyser installation/repair; switchboard; LED/sensor/fitting; complete house/building fitting; wiring; MCB/fuse/distribution board; inverter/battery; water motor/pump; commercial/contract work; other. Preferred-contact values are stored as `Call` or `WhatsApp` and translated when the message is built.

Privacy notice (current): "आपकी जानकारी केवल इस enquiry के लिए इस्तेमाल होती है। वेबसाइट कुछ भी स्वयं नहीं भेजती या सेव नहीं करती — WhatsApp खुलने के बाद आपको वहाँ 'Send' दबाकर संदेश भेजना होता है।" / "Your details are used only for this enquiry. The site never sends or stores anything by itself — after WhatsApp opens, you press Send there to send the message."

The lock emoji was removed for a cleaner, more legible notice; the wording is unchanged.

This wording is **accurate for the WhatsApp path**. If the optional email path is enabled, update the notice to mention the third-party form provider.

## Notices and errors

Exact strings live in `script.js` (`T.hi` and `T.en`):

- `noticeSetupNoWhatsApp` — explains the coordinator number is not configured.
- `noticeSentWhatsApp` — explains the message is ready and the visitor must press Send; nothing is stored or emailed.
- `#waFallback` — after a valid submit, a visible link re-opens the prepared WhatsApp chat if the new tab was blocked.
- Field errors for name, phone, locality, service, and preferred contact.

When editing, keep both languages in sync and keep the "you must press Send" meaning intact.

## Brand and footer

- Brand: Vinod Electrical Services
- Sub-line: SHAHDOL · MADHYA PRADESH
- Footer nav: Services, About, Service Area, FAQ, Contact, Back to top
- Footer category: Residential · Commercial · Electrical Projects
- Copyright: © {current year} Vinod Electrical Services

## Terminology

| Concept | Preferred Hindi |
|---|---|
| Switchboard | स्विचबोर्ड |
| Wiring | वायरिंग |
| Geyser | गीजर |
| Inverter / battery | इन्वर्टर-बैटरी |
| Distribution board | डिस्ट्रीब्यूशन बोर्ड |
| Fuse | फ्यूज |
| Water pump / motor | पानी की मोटर / पंप |
| Commercial | कमर्शियल |
| Maintenance | मेंटेनेंस |
| Enquiry | enquiry (common local usage; keep consistent) |

## Editing rules

- Every new visible string needs **both** `data-hi` and `data-en`, unless it is a proper noun or brand name.
- `data-*` values are injected with `innerHTML`; only trusted static copy with simple `<em>` markup belongs there. Never inject user input.
- Preserve `*` on required labels and the bilingual service options.
- Do not add prices, response-time promises, certifications, or availability claims without owner evidence.

## Related

- [03-BRAND-IDENTITY.md](./03-BRAND-IDENTITY.md)
- [04-WEBSITE-STRUCTURE.md](./04-WEBSITE-STRUCTURE.md)
- [05-CONTACT-AND-LEADS.md](./05-CONTACT-AND-LEADS.md)
- [07-SEO-AND-LOCAL.md](./07-SEO-AND-LOCAL.md)
