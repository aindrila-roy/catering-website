export const VERIFIED_WHATSAPP_NUMBER = '918733919893';

export function buildGeneralWhatsAppUrl(customText) {
  const text =
    customText ||
    'Namaste Shree Rajasthan Caterers! I would like to enquire about catering services for an upcoming event.';
  return `https://wa.me/${VERIFIED_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildEnquiryWhatsAppUrl(enquiry, enquiryCode) {
  const lines = [
    '*New Catering Enquiry — Shree Rajasthan Caterers*',
    enquiryCode ? `Reference ID: ${enquiryCode}` : null,
    `Name: ${enquiry.customerName}`,
    `Phone: ${enquiry.phone}`,
    enquiry.email ? `Email: ${enquiry.email}` : null,
    `Event Type: ${enquiry.eventType}`,
    `Event Date: ${enquiry.eventDate}`,
    `Guests: ${enquiry.guestCount}`,
    `Location: ${enquiry.eventLocation}`,
    `Preference: ${enquiry.dietPreference}`,
    enquiry.packageInterest ? `Package Interest: ${enquiry.packageInterest}` : null,
    enquiry.budgetRange ? `Budget Range: ${enquiry.budgetRange}` : null,
    enquiry.additionalRequirements
      ? `Requirements: ${enquiry.additionalRequirements}`
      : null,
  ].filter(Boolean);

  return `https://wa.me/${VERIFIED_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
