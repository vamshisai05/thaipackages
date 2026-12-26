/**
 * ThaiPackages.com - Contact Context
 * Centralized contact information and helper functions for configuration validation.
 * 
 * IMPORTANT:
 * Placeholders starting with 'REPLACE_WITH_' indicate that verified production
 * details have not yet been provided. The frontend checks these and hides or
 * disables fake data channels automatically.
 */

export const CONTACT = {
  whatsappNumber: "+918121214181",
  displayPhone: "+91 81212 14181",
  email: "info@thaipackages.com",

  address: {
    company: "ThaiPackages.com",
    area: "Sukhumvit",
    city: "Bangkok",
    country: "Thailand",
    full: "Sukhumvit, Bangkok, Thailand"
  },

  offices: [
    {
      label: "Thailand Office",
      primary: "Sukhumvit",
      subtext: "Bangkok, Thailand",
      addressLocality: "Sukhumvit, Bangkok",
      addressCountry: "TH"
    },
    {
      label: "India Office",
      primary: "Telangana",
      subtext: "Hyderabad, India",
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN"
    }
  ],

  officeLocations: [
    "Thailand Office: Sukhumvit, Bangkok, Thailand",
    "India Office: Telangana, Hyderabad, India"
  ],

  social: {
    instagram: "https://www.instagram.com/thaipackages/",
    instagramHandle: "@thaipackages",
    facebook: "",
    youtube: ""
  }
};

/**
 * Returns true if a contact field contains valid business information
 * (not empty, not null, and does not start with REPLACE_WITH_)
 */
export function isContactConfigured(value) {
  if (!value || typeof value !== 'string') return false;
  const trimmed = value.trim();
  if (trimmed === '') return false;
  if (trimmed.startsWith('REPLACE_WITH_')) return false;
  return true;
}

/**
 * Generates a clean WhatsApp web/mobile direct URL if configured, or '#' if placeholder.
 */
export function getWhatsAppUrl(customMessage = 'Hi, I want details about the Thailand Family Package') {
  if (!isContactConfigured(CONTACT.whatsappNumber)) {
    return '#';
  }
  const cleanNumber = CONTACT.whatsappNumber.replace(/[^0-9]/g, '');
  const encodedMsg = encodeURIComponent(customMessage);
  return `https://wa.me/${cleanNumber}${encodedMsg ? `?text=${encodedMsg}` : ''}`;
}

/**
 * Generates a clean tel: direct call URL if configured, or 'contact.html' if placeholder.
 */
export function getPhoneUrl() {
  if (!isContactConfigured(CONTACT.displayPhone)) {
    return 'contact.html';
  }
  const cleanNumber = CONTACT.displayPhone.replace(/[^0-9+]/g, '');
  return `tel:${cleanNumber}`;
}

if (typeof window !== 'undefined') {
  window.TRAVEL_CONTEXT = window.TRAVEL_CONTEXT || {};
  window.TRAVEL_CONTEXT.CONTACT = CONTACT;
  window.TRAVEL_CONTEXT.isContactConfigured = isContactConfigured;
  window.TRAVEL_CONTEXT.getWhatsAppUrl = getWhatsAppUrl;
  window.TRAVEL_CONTEXT.getPhoneUrl = getPhoneUrl;
}

