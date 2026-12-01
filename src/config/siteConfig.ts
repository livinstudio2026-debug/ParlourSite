// src/config/siteConfig.ts
// ─────────────────────────────────────────────────────────────
// ONE place to edit contact details. Everything on the site
// (buttons, forms, footer, floating WhatsApp) reads from here.
// ─────────────────────────────────────────────────────────────

export const SITE = {
  brand: "LushGlow Beauty Studio",

  /** Your agency name, shown in the footer credit. Keep it identical everywhere. */
  studioName: "Livin Studio",
  studioUrl: "https://livinstudio2026-debug.github.io/Portfolio-Livin-Studio/",

  /**
   * WhatsApp number in international format, digits only (no +, spaces or dashes).
   * Example: "919876543210"  →  +91 98765 43210
   * If left empty, the WhatsApp buttons still work: WhatsApp opens with the
   * message pre-filled and lets the person pick a contact.
   */
  whatsappNumber: "",

  /** Shown on the page. Replace with the real salon's details for each client. */
  phoneDisplay: "+91 98765 43210",
  email: "hello@lushglowstudio.com",
  addressLine1: "RS Puram, Cross Cut Road",
  addressLine2: "Coimbatore, Tamil Nadu",
  hoursWeek: "Mon – Sat: 9:00 AM – 9:00 PM",
  hoursSun: "Sunday: 10:00 AM – 6:00 PM",

  /** Social profile URLs. Leave "" to hide an icon (no dead links). */
  socials: {
    instagram: "",
    facebook: "",
    pinterest: "",
    tiktok: "",
  },

  /** Small "Concept demo" tag in the footer. Set to false for the live client site. */
  showDemoTag: true,
} as const;

/** Builds a wa.me link with a pre-filled message. */
export function whatsappLink(message: string): string {
  const text = encodeURIComponent(message);
  const num = SITE.whatsappNumber.replace(/\D/g, "");
  return num ? `https://wa.me/${num}?text=${text}` : `https://wa.me/?text=${text}`;
}

export const GENERAL_ENQUIRY = `Hi ${SITE.brand}! I'd like to book an appointment. Could you share the available slots?`;
