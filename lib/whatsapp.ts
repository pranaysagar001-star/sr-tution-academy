const WHATSAPP_NUMBER = "919000000000";

export function buildWhatsAppUrl(message: string): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const WHATSAPP_URL_DEFAULT = buildWhatsAppUrl(
  "Hi, I'd like to know more about SR Tuition Academy's premium tutor matching in Hyderabad."
);

export const WHATSAPP_URL_CHAT = buildWhatsAppUrl(
  "Hi, I'd like to chat about tutor matching for my family in Hyderabad."
);

export const WHATSAPP_URL_INSTANT = buildWhatsAppUrl(
  "Hi, I want to get a qualified tutor matched for my child as soon as possible."
);

export const WHATSAPP_URL_TUTOR = buildWhatsAppUrl(
  "Hi, I'm a tutor and I'd like to get access to verified student leads."
);
