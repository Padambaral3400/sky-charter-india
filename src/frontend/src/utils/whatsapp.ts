export const WHATSAPP_NUMBER = "918000978809";
export const DEFAULT_WHATSAPP_MESSAGE =
  "I am interested in Sky Charter India aviation services";

/** City-specific WhatsApp pre-filled messages — one per SEO landing page */
export const CITY_MESSAGES: Record<string, string> = {
  jodhpur: "I'm interested in helicopter booking from Jodhpur. Can you help?",
  jaisalmer:
    "Looking for helicopter tour over Jaisalmer desert. What's available?",
  jaipur: "Need helicopter ride in Jaipur. Please share options.",
  udaipur: "Need luxury charter from Udaipur. Can you provide options?",
  kedarnath: "Interested in helicopter transfer to Kedarnath shrine.",
  vaishnoDevi: "Need helicopter service to Vaishno Devi. Please assist.",
  rajasthan: "Looking for helicopter tourism across Rajasthan.",
  helicopterBaraat: "Need helicopter baraat booking for wedding.",
  airAmbulance:
    "Emergency air ambulance assistance needed. Please respond urgently.",
  medicalAirTransfer: "Need medical air transfer for patient. Urgent.",
  privateJetCharter: "Interested in private jet charter in India.",
};

/** Service-page WhatsApp pre-filled messages */
export const SERVICE_MESSAGES: Record<string, string> = {
  privateJets:
    "I'd like to inquire about private jet charter options. Please share details.",
  helicopters:
    "Looking for helicopter booking services. Can you help with availability?",
  weddingHelicopter:
    "Need helicopter for wedding ceremony. Kindly share options and pricing.",
  luxuryTourism:
    "Interested in luxury aviation tourism packages. Please share itineraries.",
  vipConcierge:
    "Looking for VIP concierge travel services. Please get in touch.",
  emptyLegDeals:
    "Interested in empty leg deals. Please share available routes.",
  fleetCategories:
    "Want to know about available aircraft categories. Please assist.",
  popularRoutes:
    "Looking for charter availability on popular India routes. Please share details.",
  operatorPartners:
    "Interested in joining your operator partner network. Please contact me.",
};

/**
 * Returns a pre-filled WhatsApp URL for a given message.
 * Falls back to DEFAULT_WHATSAPP_MESSAGE if no message is provided.
 */
export function getWhatsAppUrl(message?: string): string {
  const text = message ?? DEFAULT_WHATSAPP_MESSAGE;
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

/** Convenience: get URL using a city key from CITY_MESSAGES */
export function getCityWhatsAppUrl(
  cityKey: keyof typeof CITY_MESSAGES,
): string {
  return getWhatsAppUrl(CITY_MESSAGES[cityKey] ?? DEFAULT_WHATSAPP_MESSAGE);
}

/** Convenience: get URL using a service key from SERVICE_MESSAGES */
export function getServiceWhatsAppUrl(
  serviceKey: keyof typeof SERVICE_MESSAGES,
): string {
  return getWhatsAppUrl(
    SERVICE_MESSAGES[serviceKey] ?? DEFAULT_WHATSAPP_MESSAGE,
  );
}
