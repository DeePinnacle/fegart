export const contactDetails = {
  whatsappNumber: "2348105690080",
  phoneDisplay: "+234 810 569 0080",
  location: "Abuja, FCT, Nigeria",
  mapCoordinates: [9.0780053, 7.4448171] as [number, number],
} as const;

export const contactMessages = {
  general: "Hello FEGART, I would like to learn more about your art.",
  commission: "Hello FEGART, I'd like to ask about commission availability.",
  futureCommission:
    "Hello FEGART, I would like to ask about future commission availability.",
  booking: "Hello FEGART, I'd like to book a session.",
  exhibition: "Hello FEGART, I would like to send an exhibition invitation.",
  collaboration: "Hello FEGART, I would like to discuss a collaboration.",
  representation:
    "Hello FEGART, I would like to discuss gallery representation.",
  press: "Hello FEGART, I have a press or media inquiry.",
} as const;

export const phoneHref = `tel:+${contactDetails.whatsappNumber}`;

export function createWhatsAppLink(message?: string) {
  const url = `https://wa.me/${contactDetails.whatsappNumber}`;
  return message ? `${url}?text=${encodeURIComponent(message)}` : url;
}
