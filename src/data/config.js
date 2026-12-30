// ============================================================================
// GYM CONFIGURATION FILE
// Update your phone number, WhatsApp number, address, and opening hours here.
// ============================================================================

// Digits only (country code + 10-digit number, no + or spaces) for WhatsApp links.
export const WHATSAPP_NUMBER = "917980000152";

export const GYM_INFO = {
  name: "The Power Hub Gym and Fitness Centre",
  shortName: "The Power Hub",
  phoneDisplay: "+91 79800 00152",
  phoneHref: "tel:+917980000152",
  whatsappDisplay: "+91 79800 00152",
  addressLine1: "Near Sarat Sangha Club, Sarishapara, Borothana",
  addressLine2: "G.T. Road (East), Chandannagar, Hooghly, West Bengal - 712136",
  location:
    "Near Sarat Sangha Club, Sarishapara, Borothana, G.T. Road (East), Chandannagar, Hooghly, West Bengal - 712136",
  shortLocation: "Sarishapara, Chandannagar, West Bengal 712136",
  coordinates: {
    lat: 22.8712496,
    lng: 88.3745157,
  },
  // Uses the exact place name + verified address so Google Maps points to the actual gym pin
  // instead of a generic raw-coordinate drop pin.
  googleMapsUrl:
    "https://www.google.com/maps/search/?api=1&query=The+Power+Hub+Gym+and+Fitness+Centre,+Sarat+Sangha+Club,+Sarishapara,+Chandannagar,+West+Bengal+712136",
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/dir/?api=1&destination=The+Power+Hub+Gym+and+Fitness+Centre,+Sarat+Sangha+Club,+Sarishapara,+Chandannagar,+West+Bengal+712136",
  googleMapsEmbedUrl:
    "https://maps.google.com/maps?q=The%20Power%20Hub%20Gym%20and%20Fitness%20Centre,%20Sarishapara,%20Chandannagar,%20West%20Bengal%20712136&t=&z=17&ie=UTF8&iwloc=B&output=embed",
  // Edit your real opening hours here anytime
  openingHours: [
    { day: "Monday - Saturday", time: "6:00 AM - 10:00 AM | 5:00 PM - 9:30 PM" },
    { day: "Sunday", time: "Closed (or update your Sunday slot)" },
  ],
};

// Reusable pre-filled WhatsApp messages
export const WHATSAPP_MESSAGES = {
  general:
    "Hi! I would like to know more about membership plans at The Power Hub Gym and Fitness Centre.",
  trial:
    "Hi! I want to book a trial session / join The Power Hub Gym and Fitness Centre.",
  transformation:
    "Hi! I saw the transformation results on your website and would like to start my fitness journey at The Power Hub Gym.",
  trainer:
    "Hi! I have a few questions about workouts and fitness guidance. Can I speak with a trainer at The Power Hub Gym?",
  programs:
    "Hi! Please share details about your strength, cardio, and group workout programs.",
};

/**
 * Opens WhatsApp in a new browser tab with a pre-filled message.
 * @param {string} message - The text message to pre-fill in WhatsApp.
 */
export function openWhatsApp(message = WHATSAPP_MESSAGES.general) {
  const encodedMessage = encodeURIComponent(message);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodedMessage}`;
  window.open(url, "_blank", "noopener,noreferrer");
}
