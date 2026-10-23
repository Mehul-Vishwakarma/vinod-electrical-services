/*
  Vinod Electrical Services — Shahdol, Madhya Pradesh
  Behaviour:
  · Hindi/English switching via [data-hi] / [data-en]
  · Call/WhatsApp buttons stay hidden until valid numbers exist in config.js
  · WhatsApp links: digits only, country code 91 added/verified
  · Enquiry form: bilingual validation + readable WhatsApp message routed to
    the enquiry coordinator. The site never sends anything by itself —
    the visitor presses Send in WhatsApp.
*/
(() => {
  "use strict";

  const config = window.VKV_CONFIG || {};
  const $ = (id) => document.getElementById(id);
  let language = "en";
  let noticeState = null; // null | "setupNoWhatsApp" | "sentWhatsApp"

  const T = {
    hi: {
      toggleAria: "English में बदलें",
      navAria: "मोबाइल नेविगेशन",
      desktopNavAria: "मुख्य नेविगेशन",
      footerNavAria: "फुटर नेविगेशन",
      barAria: "त्वरित संपर्क",
      coordinatorFallback: "Enquiry समन्वयक",
      electricianAriaFallback: "विनोद जी (इलेक्ट्रिशियन)",
      coordinatorAriaFallback: "Enquiry समन्वयक",
      callAria: (who) => `${who} को कॉल करें`,
      waAria: (who) => `${who} को WhatsApp करें`,
      errors: {
        customer_name: "कृपया अपना नाम लिखें।",
        phone: "कृपया सही 10 अंकों का मोबाइल नंबर लिखें (जैसे 98XXXXXXXX)।",
        locality: "कृपया काम का इलाका / लोकेशन लिखें।",
        service: "कृपया काम का प्रकार चुनें।",
        preferred_contact: "कृपया बताएँ कि आपको किस माध्यम पर संपर्क करना है।"
      },
      labels: {
        name: "नाम",
        phone: "मोबाइल नंबर",
        locality: "इलाका / लोकेशन",
        service: "काम का प्रकार",
        details: "विवरण",
        contact: "संपर्क का माध्यम"
      },
      contactCall: "कॉल",
      msgHeader: "नई enquiry — Vinod Electrical Services",
      noticeSetupNoWhatsApp:
        "Enquiry coordinator का WhatsApp नंबर अभी config.js में सेट नहीं है, इसलिए फॉर्म से enquiry नहीं भेजी जा सकती। सेटअप पूरा होने पर यह बटन काम करेगा — तब तक ऊपर दिए किसी संपर्क विकल्प से बात करें।",
      noticeEmailUnavailable:
        "ईमेल से enquiry भेजने की सुविधा अभी सेट नहीं है। कृपया 'WhatsApp पर enquiry भेजें' बटन का उपयोग करें।",
      noticeSentWhatsApp:
        "आपकी enquiry WhatsApp में तैयार है। WhatsApp खुलेगा — वहाँ 'Send' दबाएँ, तभी संदेश enquiry संपर्क तक जाएगा। यह वेबसाइट कुछ भी अपने-आप नहीं भेजती; enquiry न सेव होती है, न ईमेल।"
    },
    en: {
      toggleAria: "Switch to Hindi",
      navAria: "Mobile navigation",
      desktopNavAria: "Primary navigation",
      footerNavAria: "Footer navigation",
      barAria: "Quick contact",
      coordinatorFallback: "Enquiry coordinator",
      electricianAriaFallback: "Vinod ji (electrician)",
      coordinatorAriaFallback: "the enquiry coordinator",
      callAria: (who) => `Call ${who}`,
      waAria: (who) => `WhatsApp ${who}`,
      errors: {
        customer_name: "Please enter your name.",
        phone: "Please enter a valid 10-digit mobile number (e.g. 98XXXXXXXX).",
        locality: "Please enter the area / locality of the job.",
        service: "Please choose the type of work.",
        preferred_contact: "Please choose how you would like to be contacted."
      },
      labels: {
        name: "Name",
        phone: "Phone number",
        locality: "Area / locality",
        service: "Service required",
        details: "Details",
        contact: "Preferred contact method"
      },
      contactCall: "Call",
      msgHeader: "New enquiry — Vinod Electrical Services",
      noticeSetupNoWhatsApp:
        "The enquiry coordinator's WhatsApp number is not set in config.js yet, so the form enquiry cannot be prepared. This button will work once the setup is complete — meanwhile use any of the direct contact options above.",
      noticeEmailUnavailable:
        "Email enquiries are not set up yet. Please use the WhatsApp button to send your enquiry.",
      noticeSentWhatsApp:
        "Your enquiry is ready in WhatsApp. It opens now — press Send there so the enquiry coordinator actually receives it. The website never sends anything by itself; nothing is stored or emailed."
    }
  };

  const txt = () => T[language];
  const SAFE_COPY = /^(?:[^<>]|<em>[^<>]*<\/em>)*$/;

  function renderCopy(el, value) {
    if (value === null) return;
    if (value.includes("<em>") && SAFE_COPY.test(value)) {
      el.innerHTML = value;
    } else {
      el.textContent = value;
    }
  }

  /* ── Number validation ─────────────────────────────────────── */

  const digitsOnly = (v) => String(v || "").replace(/\D/g, "");

  // WhatsApp: digits only, country code 91. Accepts "91XXXXXXXXXX" or a
  // 10-digit Indian mobile (91 is added automatically). Returns wa.me URL or "".
  function whatsappHref(value) {
    let d = digitsOnly(value);
    if (/^[6-9]\d{9}$/.test(d)) d = "91" + d;
    if (!/^91[6-9]\d{9}$/.test(d)) return "";
    return `https://wa.me/${d}`;
  }

  // Call: digits only (8–15 digits), rendered as tel: with + prefix.
  function telHref(value) {
    const d = digitsOnly(value);
    return /^\d{8,15}$/.test(d) ? `tel:+${d}` : "";
  }

  /* ── Contact buttons: hide unconfigured, link configured ───── */

  function setLink(id, href) {
    const el = $(id);
    if (!el) return null;
    if (href) {
      el.hidden = false;
      el.href = href;
      const isWa = id.toLowerCase().includes("whatsapp");
      if (isWa) {
        el.target = "_blank";
        el.rel = "noopener noreferrer";
      } else {
        el.removeAttribute("target");
      }
      return el;
    }
    el.hidden = true;
    el.removeAttribute("href");
    return null;
  }

  const electrician = {
    call: setLink("electricianCall", telHref(config.electricianPhone)),
    wa: setLink("electricianWhatsApp", whatsappHref(config.electricianWhatsApp))
  };
  const coordinator = {
    call: setLink("coordinatorCall", telHref(config.coordinatorPhone)),
    wa: setLink("coordinatorWhatsApp", whatsappHref(config.coordinatorWhatsApp))
  };

  const electricianName = String(config.electricianDisplayName || "").trim() || "Vinod Kumar Vishwakarma";
  const coordinatorNameFilled = String(config.coordinatorDisplayName || "").trim();

  const electricianRow = $("electricianRow");
  const coordinatorRow = $("coordinatorRow");
  if (electricianRow) {
    if (!electrician.call && !electrician.wa) electricianRow.hidden = true;
    else electricianRow.hidden = false;
  }
  if (coordinatorRow) {
    const sameAsElectrician =
      Boolean(coordinatorNameFilled) &&
      coordinatorNameFilled === electricianName &&
      digitsOnly(config.coordinatorPhone) === digitsOnly(config.electricianPhone) &&
      digitsOnly(config.coordinatorWhatsApp) === digitsOnly(config.electricianWhatsApp);
    coordinatorRow.hidden = sameAsElectrician || (!coordinator.call && !coordinator.wa);
  }

  const heroCall = setLink("heroCall", telHref(config.electricianPhone));
  const heroWhatsApp = setLink("heroWhatsApp", whatsappHref(config.electricianWhatsApp));
  const heroDirect = $("heroDirect");
  if (heroDirect) heroDirect.hidden = !(heroCall || heroWhatsApp);

  /* ── Email + Instagram methods (shown only when valid) ────── */

  const businessEmail = String(config.businessEmail || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(businessEmail)) {
    const methodEmail = $("methodEmail");
    const link = $("emailLink");
    if (methodEmail && link) {
      methodEmail.hidden = false;
      link.textContent = businessEmail;
      link.href = `mailto:${businessEmail}`;
    }
  }
  const instagram = String(config.instagramUrl || "").trim();
  if (/^https:\/\/(www\.)?instagram\.com\//i.test(instagram)) {
    const methodInstagram = $("methodInstagram");
    const igLink = $("instagramLink");
    if (methodInstagram && igLink) {
      methodInstagram.hidden = false;
      igLink.textContent = "Instagram";
      igLink.href = instagram;
    }
  }

  /* ── Service area ─────────────────────────────────────────── */

  const serviceArea = String(config.serviceArea || "").trim();
  if (serviceArea) {
    document.querySelectorAll("[data-service-area]").forEach((el) => {
      el.textContent = serviceArea;
      el.setAttribute("data-hi", serviceArea);
      el.setAttribute("data-en", serviceArea);
    });
  }

  /* ── Mobile fixed contact bar ─────────────────────────────── */

  const barCallHref = telHref(config.coordinatorPhone) || telHref(config.electricianPhone);
  const barWaHref = whatsappHref(config.coordinatorWhatsApp) || whatsappHref(config.electricianWhatsApp);
  const bar = $("contactBar");
  const barCall = $("barCall");
  const barWhatsApp = $("barWhatsApp");
  if (bar && (barCallHref || barWaHref)) {
    bar.hidden = false;
    document.body.classList.add("has-bar");
    if (barCallHref && barCall) {
      barCall.href = barCallHref;
      barCall.hidden = false;
    } else if (barCall) {
      barCall.hidden = true;
    }
    if (barWaHref && barWhatsApp) {
      barWhatsApp.href = barWaHref;
      barWhatsApp.hidden = false;
    } else if (barWhatsApp) {
      barWhatsApp.hidden = true;
    }
  }

  /* ── Mobile navigation ────────────────────────────────────── */

  const navToggle = $("navToggle");
  const mobileNav = $("mobileNav");
  function closeNav() {
    if (!mobileNav) return;
    mobileNav.hidden = true;
    navToggle.setAttribute("aria-expanded", "false");
  }
  if (navToggle && mobileNav) {
    navToggle.addEventListener("click", () => {
      mobileNav.hidden = !mobileNav.hidden;
      navToggle.setAttribute("aria-expanded", String(!mobileNav.hidden));
    });
    mobileNav.querySelectorAll("a").forEach((a) => a.addEventListener("click", closeNav));
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !mobileNav.hidden) closeNav();
    });
    document.addEventListener("click", (e) => {
      if (mobileNav.hidden) return;
      if (mobileNav.contains(e.target) || navToggle.contains(e.target)) return;
      closeNav();
    });
    window.addEventListener("resize", () => {
      if (window.innerWidth > 900 && !mobileNav.hidden) closeNav();
    });
  }

  /* ── Logo placeholder → real logo (assets/logo.png) ───────── */

  const logoSrc = "assets/logo.png";
  const logoProbe = new Image();
  logoProbe.addEventListener("load", () => {
    document.querySelectorAll(".brand-mark").forEach((mark) => {
      const img = document.createElement("img");
      img.src = logoSrc;
      img.alt = "";
      mark.textContent = "";
      mark.appendChild(img);
    });
    const fav = $("favicon");
    if (fav) fav.href = logoSrc;
  });
  logoProbe.src = logoSrc;

  /* ── Form: values, validation, error display ──────────────── */

  const form = $("enquiryForm");
  const notice = $("formNotice");
  const waFallback = $("waFallback");
  const waFallbackLink = $("waFallbackLink");
  const waFromForm = $("waFromForm");
  const emailSubmit = $("emailSubmit");

  function getValues() {
    const e = form.elements;
    return {
      name: String(e.customer_name.value || "").trim(),
      phone: String(e.phone.value || "").trim(),
      locality: String(e.locality.value || "").trim(),
      service: String(e.service.value || "").trim(),
      details: String(e.job_details.value || "").trim(),
      contact: String(e.preferred_contact.value || "").trim()
    };
  }

  function collectErrors(v) {
    const errs = {};
    if (!v.name) errs.customer_name = txt().errors.customer_name;
    const phoneDigits = digitsOnly(v.phone);
    // Indian mobile: 10 digits starting 6–9, optionally prefixed by 91.
    if (!/^(91)?[6-9]\d{9}$/.test(phoneDigits)) errs.phone = txt().errors.phone;
    if (!v.locality) errs.locality = txt().errors.locality;
    if (!v.service) errs.service = txt().errors.service;
    if (!v.contact) errs.preferred_contact = txt().errors.preferred_contact;
    return errs;
  }

  function clearErrors() {
    form.querySelectorAll(".field-error").forEach((el) => {
      el.textContent = "";
      el.classList.remove("visible");
    });
    form.querySelectorAll("[aria-invalid]").forEach((el) => el.removeAttribute("aria-invalid"));
  }

  function showErrors(errs) {
    clearErrors();
    let firstInput = null;
    Object.entries(errs).forEach(([key, message]) => {
      const errEl = $(`err_${key}`);
      const input = $(`f_${key}`);
      if (errEl) {
        errEl.textContent = message;
        errEl.classList.add("visible");
      }
      if (input) {
        input.setAttribute("aria-invalid", "true");
        if (!firstInput) firstInput = input;
      }
    });
    if (firstInput) firstInput.focus();
  }

  ["f_customer_name", "f_phone", "f_locality", "f_service", "f_preferred_contact"].forEach((id) => {
    const el = $(id);
    if (!el) return;
    el.addEventListener("input", () => {
      const errEl = el.closest("label") ? el.closest("label").querySelector(".field-error") : null;
      if (errEl) {
        errEl.textContent = "";
        errEl.classList.remove("visible");
      }
      el.removeAttribute("aria-invalid");
    });
    el.addEventListener("change", () => el.dispatchEvent(new Event("input")));
  });

  function notify(stateKey) {
    noticeState = stateKey;
    renderNotice();
  }

  function renderNotice() {
    if (!notice) return;
    if (!noticeState) {
      notice.hidden = true;
      notice.textContent = "";
      return;
    }
    notice.hidden = false;
    notice.textContent = txt()[noticeState];
  }

  /* ── Readable WhatsApp message ────────────────────────────── */

  function waMessage(v) {
    const hi = language === "hi";
    const contactLabel = hi
      ? (v.contact === "Call" ? txt().contactCall : "WhatsApp")
      : v.contact;
    const lines = [
      txt().msgHeader,
      `${txt().labels.name}: ${v.name}`,
      `${txt().labels.phone}: ${v.phone}`,
      `${txt().labels.locality}: ${v.locality}`,
      `${txt().labels.service}: ${v.service}`
    ];
    if (v.details) lines.push(`${txt().labels.details}: ${v.details}`);
    lines.push(`${txt().labels.contact}: ${contactLabel}`);
    return lines.join("\n");
  }

  function prepareWhatsApp(v) {
    const target = whatsappHref(config.coordinatorWhatsApp);
    if (!target) {
      notify("noticeSetupNoWhatsApp");
      return false;
    }
    const url = `https://wa.me/${target.replace("https://wa.me/", "")}?text=${encodeURIComponent(waMessage(v))}`;
    if (waFallback && waFallbackLink) {
      waFallbackLink.href = url;
      waFallback.hidden = false;
    }
    window.open(url, "_blank", "noopener,noreferrer");
    notify("noticeSentWhatsApp");
    return true;
  }

  /* ── Enquiry → coordinator WhatsApp ───────────────────────── */

  if (waFromForm) waFromForm.addEventListener("click", () => {
    const v = getValues();
    const errs = collectErrors(v);
    if (Object.values(errs).some(Boolean)) {
      showErrors(errs);
      return;
    }
    prepareWhatsApp(v);
  });

  /* ── Optional email path (FormSubmit) ── */

  const emailEndpoint = String(config.emailFormEndpoint || "").trim();
  if (emailEndpoint.startsWith("https://formsubmit.app/f/")) {
    if (emailSubmit) emailSubmit.hidden = false;
  }

  if (form) form.addEventListener("submit", (event) => {
    event.preventDefault();
    const v = getValues();
    const errs = collectErrors(v);
    if (Object.values(errs).some(Boolean)) {
      showErrors(errs);
      return;
    }
    if (!emailEndpoint.startsWith("https://formsubmit.app/f/")) {
      prepareWhatsApp(v);
      return;
    }
    const subjectInput = document.createElement("input");
    subjectInput.type = "hidden";
    subjectInput.name = "_subject";
    subjectInput.value = `Vinod Electrical Services enquiry: ${v.service}`;
    form.appendChild(subjectInput);
    form.action = emailEndpoint;
    form.method = "POST";
    form.submit();
  });

  /* ── Hindi / English toggle ───────────────────────────────── */

  const toggle = $("langToggle");

  function applyLanguage(next) {
    language = next;
    document.documentElement.lang = language;
    document.querySelectorAll("[data-hi][data-en]").forEach((el) => {
      renderCopy(el, el.getAttribute(`data-${language}`));
    });
    if (toggle) {
      toggle.textContent = language === "hi" ? "EN" : "हि";
      toggle.setAttribute("aria-label", txt().toggleAria);
    }
    if (navToggle) navToggle.setAttribute("aria-label", language === "hi" ? "मेनू खोलें या बंद करें" : "Open or close the menu");
    if (mobileNav) mobileNav.setAttribute("aria-label", txt().navAria);
    setAria("desktopNav", txt().desktopNavAria);
    document.querySelectorAll(".footer-nav").forEach((el) => el.setAttribute("aria-label", txt().footerNavAria));
    setAria("contactBar", txt().barAria);

    // Person names + grouping labels
    const electricianNameEl = $("electricianName");
    if (electricianNameEl) electricianNameEl.textContent = electricianName;
    const coordinatorNameEl = $("coordinatorName");
    if (coordinatorNameEl) coordinatorNameEl.textContent = coordinatorNameFilled || txt().coordinatorFallback;

    // Accessible button labels with the person's name
    setAria("electricianCall", txt().callAria(electricianName || txt().electricianAriaFallback));
    setAria("electricianWhatsApp", txt().waAria(electricianName || txt().electricianAriaFallback));
    setAria("heroCall", txt().callAria(electricianName || txt().electricianAriaFallback));
    setAria("heroWhatsApp", txt().waAria(electricianName || txt().electricianAriaFallback));
    const coordAriaName = coordinatorNameFilled || txt().coordinatorAriaFallback;
    setAria("coordinatorCall", txt().callAria(coordAriaName));
    setAria("coordinatorWhatsApp", txt().waAria(coordAriaName));

    renderNotice();
  }

  function setAria(id, label) {
    const el = $(id);
    if (el) el.setAttribute("aria-label", label);
  }

  const LANG_KEY = "vkv-lang";

  function savedLanguage() {
    try {
      const fromUrl = new URLSearchParams(window.location.search).get("lang");
      if (fromUrl === "hi" || fromUrl === "en") return fromUrl;
      const stored = window.localStorage.getItem(LANG_KEY);
      if (stored === "hi" || stored === "en") return stored;
    } catch (error) { /* storage/URL unavailable */ }
    return null;
  }

  function rememberLanguage(value) {
    try { window.localStorage.setItem(LANG_KEY, value); } catch (error) { /* ignore */ }
  }

  if (toggle) toggle.addEventListener("click", () => {
    applyLanguage(language === "hi" ? "en" : "hi");
    rememberLanguage(language);
  });

  /* ── Small misc: year ─────────────────────────────────────── */

  const yearEl = $("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  const initialLanguage = savedLanguage();
  applyLanguage(initialLanguage || "en");

  /* ── First-visit language popup (home only) ───────────────── */

  const langModal = $("langModal");
  if (langModal && !initialLanguage) {
    langModal.hidden = false;
    document.body.classList.add("modal-open");
    const choose = (value) => {
      rememberLanguage(value);
      applyLanguage(value);
      langModal.hidden = true;
      document.body.classList.remove("modal-open");
    };
    const chooseEn = $("langChooseEn");
    const chooseHi = $("langChooseHi");
    const skip = $("langSkip");
    if (chooseEn) chooseEn.addEventListener("click", () => choose("en"));
    if (chooseHi) chooseHi.addEventListener("click", () => choose("hi"));
    if (skip) skip.addEventListener("click", () => choose("en"));
    langModal.addEventListener("click", (event) => {
      if (event.target === langModal) choose("en");
    });
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && !langModal.hidden) choose("en");
    });
    if (chooseEn) chooseEn.focus();
  }

  /* ── Progressive section reveals ─────────────────────────── */

  function setupReveals() {
    if (!("IntersectionObserver" in window)) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const sections = Array.from(document.querySelectorAll("[data-reveal]"));
    const pending = sections.filter((el) => el.getBoundingClientRect().top > window.innerHeight * 0.92);
    if (!pending.length) return;
    pending.forEach((el) => el.classList.add("reveal-pending"));
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.06 });
    pending.forEach((el) => observer.observe(el));
    window.setTimeout(() => {
      pending.forEach((el) => {
        el.classList.add("is-visible");
        observer.unobserve(el);
      });
    }, 5000);
  }

  

  // Back to top button
  const backToTop = ;
  if (backToTop) {
    // Show/hide button on scroll
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTop.style.opacity = "1";
        backToTop.style.visibility = "visible";
        backToTop.style.transform = "translateY(0)";
      } else {
        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";
        backToTop.style.transform = "translateY(10px)";
      }
    });
    // Scroll to top on click
    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
setupReveals();

  // Back to top button
  const backToTop = $("back-to-top");
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTop.style.opacity = "1";
        backToTop.style.visibility = "visible";
        backToTop.style.transform = "translateY(0)";
      } else {
        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";
        backToTop.style.transform = "translateY(10px)";
      }
    });
    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // Back to top button
  const backToTop = ;
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTop.style.opacity = "1";
        backToTop.style.visibility = "visible";
        backToTop.style.transform = "translateY(0)";
      } else {
        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";
        backToTop.style.transform = "translateY(10px)";
      }
    });
    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
})();

  // Back to top button
  const backToTop = ;
  if (backToTop) {
    window.addEventListener("scroll", () => {
      if (window.pageYOffset > 300) {
        backToTop.style.opacity = "1";
        backToTop.style.visibility = "visible";
        backToTop.style.transform = "translateY(0)";
      } else {
        backToTop.style.opacity = "0";
        backToTop.style.visibility = "hidden";
        backToTop.style.transform = "translateY(10px)";
      }
    });
    backToTop.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}