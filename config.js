/*
  Vinod Electrical Services — Shahdol, Madhya Pradesh
  ───────────────────────────────────────────────────
  CENTRAL CONTACT CONFIGURATION.

  Rules
  · Phone/WhatsApp numbers: DIGITS ONLY in international format with country
    code 91 — e.g. "91XXXXXXXXXX". A plain 10-digit Indian mobile starting with
    6–9 is also accepted; "91" is added automatically for WhatsApp links.
  · Keep unknown values as "" — the related buttons are hidden automatically
    so no broken links are ever shown to visitors.
  · This file is PUBLIC (static website code). Never put API keys,
    passwords or secrets here.
  · No photographs are shown as "completed work" until real photo files exist.
*/

window.VKV_CONFIG = {

  /* ── Electrician (owner, does the actual work) ─────────────── */
  electricianDisplayName: "Vinod Kumar Vishwakarma",
  electricianPhone: "",        // ← "Call" button, e.g. "91XXXXXXXXXX"
  electricianWhatsApp: "",     // ← "WhatsApp" button, e.g. "91XXXXXXXXXX"

  /* ── Enquiry coordinator (answers first, routes the jobs) ──── */
  coordinatorDisplayName: "",
  coordinatorPhone: "",
  coordinatorWhatsApp: "",     // the enquiry form is routed to this WhatsApp

  /* ── Optional extras (leave "" to hide those items) ────────── */
  businessEmail: "",           // shown as a mailto link when set
  instagramUrl: "",            // shown only if it starts with "https://"

  /* ── Service-area description (default text is used if "") ─── */
  serviceArea: "",

  /* ── Optional: only if you ALSO want e-mail enquiries ──────── */
  // Create a form at https://formsubmit.app/ and paste its endpoint here,
  // shaped like "https://formsubmit.app/f/YOUR_FORM_ID".
  // When empty, the email button is simply not shown.
  emailFormEndpoint: ""
};
