export const VERIFIED_WHATSAPP_NUMBER = '918733919893';

export function buildGeneralWhatsAppUrl(customText) {
  const text =
    customText ||
    'Namaste Shree Rajasthan Caterers! I would like to enquire about catering services for an upcoming celebration.';
  return `https://wa.me/${VERIFIED_WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
}

export function buildEnquiryWhatsAppUrl(enquiry, enquiryCode) {
  const lines = [
    '*Catering Enquiry — Shree Rajasthan Caterers*',
    enquiryCode ? `Reference ID: ${enquiryCode}` : null,
    `Full Name: ${enquiry.customerName}`,
    `Mobile Number: ${enquiry.phone}`,
    enquiry.email ? `Email: ${enquiry.email}` : null,
    `Event Type: ${enquiry.eventType}`,
    `Event Date: ${enquiry.eventDate}`,
    `Approximate Guests: ${enquiry.guestCount}`,
    `Event Location: ${enquiry.eventLocation}`,
    enquiry.dietPreference ? `Food Preference: ${enquiry.dietPreference}` : null,
    enquiry.packageInterest ? `Package Format: ${enquiry.packageInterest}` : null,
    enquiry.budgetRange ? `Approximate Budget: ${enquiry.budgetRange}` : null,
    enquiry.additionalRequirements
      ? `Additional Requirements: ${enquiry.additionalRequirements}`
      : null,
  ].filter(Boolean);

  return `https://wa.me/${VERIFIED_WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join('\n'))}`;
}
