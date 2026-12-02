export const CONTACT_PHONE_DISPLAY = "+212 710-129729";
export const CONTACT_PHONE_SCHEMA = "+212-710-129729";
export const CONTACT_PHONE_TEL = "tel:+212710129729";
export const CONTACT_WA_NUMBER = "212710129729";
export const CONTACT_WA_BASE_URL = `https://wa.me/${CONTACT_WA_NUMBER}`;
export const CONTACT_EMAIL = "contact@extrasmiletravel.com";

export function buildWhatsAppUrl(message?: string): string {
  if (!message) return CONTACT_WA_BASE_URL;
  return `${CONTACT_WA_BASE_URL}?text=${encodeURIComponent(message)}`;
}
