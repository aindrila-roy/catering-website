const ALLOWED_DIET_PREFS = ['Pure Vegetarian', 'Non-Vegetarian', 'Both Veg & Non-Veg'];
const ALLOWED_ENQUIRY_STATUSES = ['new', 'pending', 'confirmed', 'cancelled'];
const ALLOWED_MENU_CATEGORIES = [
  'Vegetarian',
  'Non-Vegetarian',
  'Rajasthani Specialities',
  'Starters',
  'Main Course',
  'Desserts',
  'Beverages',
];
const ALLOWED_GALLERY_CATEGORIES = [
  'Weddings',
  'Food Presentation',
  'Buffet Setups',
  'Private Events',
  'Corporate Events',
];

const UUID_REGEX = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

function cleanStr(val, maxLen = 500) {
  if (typeof val !== 'string') return '';
  return val.trim().replace(/\s+/g, ' ').slice(0, maxLen);
}

function cleanMultiline(val, maxLen = 2000) {
  if (typeof val !== 'string') return '';
  return val.trim().slice(0, maxLen);
}

export function isValidUuid(id) {
  return typeof id === 'string' && UUID_REGEX.test(id.trim());
}

export function isSafeImageUrl(url) {
  if (!url) return false;
  // Allow safe relative local image assets (no protocol-relative // or traversal)
  if (/^\/images\/[a-zA-Z0-9._/-]+$/.test(url) && !url.includes('..')) {
    return true;
  }
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:';
  } catch {
    return false;
  }
}

export function normalizePhone(phone) {
  const trimmed = cleanStr(phone, 30);
  const digits = trimmed.replace(/\D/g, '');
  let canonical = trimmed;
  if (/^[6-9]\d{9}$/.test(digits)) {
    canonical = `+91 ${digits.slice(0, 5)} ${digits.slice(5)}`;
  } else if (/^0[6-9]\d{9}$/.test(digits)) {
    const d = digits.slice(1);
    canonical = `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  } else if (/^91[6-9]\d{9}$/.test(digits)) {
    const d = digits.slice(2);
    canonical = `+91 ${d.slice(0, 5)} ${d.slice(5)}`;
  }
  return { formatted: trimmed, digits, canonical };
}

export function isValidIndianMobile(digits) {
  if (/^[6-9]\d{9}$/.test(digits)) return true;
  if (/^0[6-9]\d{9}$/.test(digits)) return true;
  if (/^91[6-9]\d{9}$/.test(digits)) return true;
  return false;
}

export function validateEnquiryPayload(body = {}) {
  if (body.website && String(body.website).trim().length > 0) {
    return { isSpam: true, errors: { form: 'Spam detected.' } };
  }

  const errors = {};
  const customerName = cleanStr(body.customerName, 120);
  const { digits: phoneDigits, canonical: canonicalPhone } = normalizePhone(body.phone);
  const email = cleanStr(body.email, 160);
  const eventType = cleanStr(body.eventType, 100);
  const eventDate = cleanStr(body.eventDate, 20);
  const guestCountRaw = Number(body.guestCount);
  const eventLocation = cleanStr(body.eventLocation, 200);
  const dietPreference = cleanStr(body.dietPreference, 50);
  const budgetRange = cleanStr(body.budgetRange, 100);
  const additionalRequirements = cleanMultiline(body.additionalRequirements, 2000);
  const packageInterest = cleanStr(body.packageInterest, 120);

  if (customerName.length < 2) {
    errors.customerName = 'Please enter your full name (at least 2 characters).';
  }

  if (!isValidIndianMobile(phoneDigits)) {
    errors.phone = 'Please enter a valid 10-digit Indian mobile number (e.g. +91 98XXX XXXXX).';
  }

  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!eventType) {
    errors.eventType = 'Please select an event type.';
  }

  if (!/^\d{4}-\d{2}-\d{2}$/.test(eventDate)) {
    errors.eventDate = 'Please select a valid event date.';
  } else {
    const parsed = new Date(`${eventDate}T00:00:00Z`);
    if (Number.isNaN(parsed.getTime())) {
      errors.eventDate = 'Invalid event date.';
    } else {
      const yesterday = new Date();
      yesterday.setUTCDate(yesterday.getUTCDate() - 1);
      yesterday.setUTCHours(0, 0, 0, 0);
      if (parsed < yesterday) {
        errors.eventDate = 'Event date cannot be in the past.';
      }
    }
  }

  if (!Number.isInteger(guestCountRaw) || guestCountRaw < 1 || guestCountRaw > 50000) {
    errors.guestCount = 'Please enter an estimated number of guests between 1 and 50,000.';
  }

  if (eventLocation.length < 2) {
    errors.eventLocation = 'Please enter the event location or city.';
  }

  if (dietPreference && !ALLOWED_DIET_PREFS.includes(dietPreference)) {
    errors.dietPreference = 'Invalid food preference selection.';
  }

  if (Object.keys(errors).length > 0) {
    return { isSpam: false, errors };
  }

  return {
    isSpam: false,
    errors: null,
    data: {
      customer_name: customerName,
      phone: canonicalPhone,
      email: email || null,
      event_type: eventType,
      event_date: eventDate,
      guest_count: guestCountRaw,
      event_location: eventLocation,
      diet_preference: dietPreference || null,
      budget_range: budgetRange || null,
      additional_requirements: additionalRequirements || null,
      package_interest: packageInterest || null,
    },
  };
}

export function validateStatusUpdate(body = {}) {
  const status = cleanStr(body.status, 30);
  const adminNotes =
    typeof body.adminNotes === 'string' ? cleanMultiline(body.adminNotes, 2000) : undefined;
  if (status && !ALLOWED_ENQUIRY_STATUSES.includes(status)) {
    return { error: `Status must be one of: ${ALLOWED_ENQUIRY_STATUSES.join(', ')}` };
  }
  const update = {};
  if (status) update.status = status;
  if (adminNotes !== undefined) update.admin_notes = adminNotes;
  if (Object.keys(update).length === 0) {
    return { error: 'Nothing to update.' };
  }
  return { data: update };
}

export function validateMenuItem(body = {}) {
  const name = cleanStr(body.name, 120);
  const description = cleanMultiline(body.description, 600);
  const category = cleanStr(body.category, 60);
  const dietaryType = cleanStr(body.dietaryType || body.dietary_type || 'Veg', 20);
  const imageUrl = cleanStr(body.imageUrl || body.image_url || '', 500);
  const isFeatured = Boolean(body.isFeatured ?? body.is_featured);
  const isSample =
    body.isSample !== undefined ? Boolean(body.isSample) : Boolean(body.is_sample);
  const sortOrder = Number.isFinite(Number(body.sortOrder ?? body.sort_order))
    ? Number(body.sortOrder ?? body.sort_order)
    : 0;

  if (!name || !description) {
    return { error: 'Dish name and description are required.' };
  }
  if (!ALLOWED_MENU_CATEGORIES.includes(category)) {
    return { error: 'Invalid menu category.' };
  }
  if (!['Veg', 'Non-Veg'].includes(dietaryType)) {
    return { error: 'Dietary type must be Veg or Non-Veg.' };
  }
  if (imageUrl && !isSafeImageUrl(imageUrl)) {
    return { error: 'Image URL must be a local /images/... path or an https:// URL.' };
  }

  return {
    data: {
      name,
      description,
      category,
      dietary_type: dietaryType,
      image_url: imageUrl || null,
      is_featured: isFeatured,
      is_sample: isSample,
      sort_order: sortOrder,
    },
  };
}

export function validateGalleryItem(body = {}) {
  const title = cleanStr(body.title, 140);
  const caption = cleanMultiline(body.caption || '', 400);
  const category = cleanStr(body.category, 60);
  const imageUrl = cleanStr(body.imageUrl || body.image_url, 500);
  const sortOrder = Number.isFinite(Number(body.sortOrder ?? body.sort_order))
    ? Number(body.sortOrder ?? body.sort_order)
    : 0;

  if (!title || !imageUrl) {
    return { error: 'Image title and URL are required.' };
  }
  if (!isSafeImageUrl(imageUrl)) {
    return { error: 'Image URL must be a local /images/... path or an https:// URL.' };
  }
  if (!ALLOWED_GALLERY_CATEGORIES.includes(category)) {
    return { error: 'Invalid gallery category.' };
  }

  return {
    data: {
      title,
      caption,
      category,
      image_url: imageUrl,
      sort_order: sortOrder,
    },
  };
}

export function validateServiceItem(body = {}) {
  const title = cleanStr(body.title, 120);
  const slugInput = cleanStr(
    body.slug || title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''),
    120
  );
  const subtitle = cleanStr(body.subtitle, 160);
  const description = cleanMultiline(body.description, 800);
  const imageUrl = cleanStr(body.imageUrl || body.image_url || '/images/event-buffet.jpg', 500);
  const isFeatured = Boolean(body.isFeatured ?? body.is_featured);
  const sortOrder = Number.isFinite(Number(body.sortOrder ?? body.sort_order))
    ? Number(body.sortOrder ?? body.sort_order)
    : 0;
  const highlights = Array.isArray(body.highlights)
    ? body.highlights.map((h) => cleanStr(String(h), 80)).filter(Boolean).slice(0, 8)
    : [];

  if (!title || !subtitle || !description) {
    return { error: 'Title, subtitle, and description are required.' };
  }
  if (!isSafeImageUrl(imageUrl)) {
    return { error: 'Image URL must be a local /images/... path or an https:// URL.' };
  }

  return {
    data: {
      slug: slugInput,
      title,
      subtitle,
      description,
      highlights,
      image_url: imageUrl,
      is_featured: isFeatured,
      sort_order: sortOrder,
    },
  };
}

export function validatePackageItem(body = {}) {
  const name = cleanStr(body.name, 120);
  const tagline = cleanStr(body.tagline, 160);
  const description = cleanMultiline(body.description, 800);
  const idealFor = cleanStr(body.idealFor || body.ideal_for || '', 200);
  const sortOrder = Number.isFinite(Number(body.sortOrder ?? body.sort_order))
    ? Number(body.sortOrder ?? body.sort_order)
    : 0;
  const inclusions = Array.isArray(body.inclusions)
    ? body.inclusions.map((i) => cleanStr(String(i), 120)).filter(Boolean).slice(0, 15)
    : [];

  if (!name || !tagline || !description) {
    return { error: 'Package name, tagline, and description are required.' };
  }

  return {
    data: {
      name,
      tagline,
      description,
      inclusions,
      ideal_for: idealFor,
      sort_order: sortOrder,
    },
  };
}

export function validateBusinessInfo(body = {}) {
  const contactPerson = cleanStr(body.contactPerson ?? body.contact_person ?? '', 120);
  const phone = cleanStr(body.phone || '+91 87339 19893', 30);
  const whatsappNumber = cleanStr(
    body.whatsappNumber || body.whatsapp_number || '+918733919893',
    30
  );
  const instagramUrl = cleanStr(
    body.instagramUrl || body.instagram_url || 'https://www.instagram.com/chef_shravankumar/',
    300
  );
  const tagline = cleanStr(body.tagline || 'Authentic Taste · VVIP Service', 160);
  const verifiedAddress = cleanMultiline(body.verifiedAddress ?? body.verified_address ?? '', 400);
  const googleMapsEmbedUrl = cleanStr(
    body.googleMapsEmbedUrl ?? body.google_maps_embed_url ?? '',
    600
  );
  const aboutStory = cleanMultiline(body.aboutStory ?? body.about_story ?? '', 2000);
  const chefBio = cleanMultiline(body.chefBio ?? body.chef_bio ?? '', 1200);

  if (instagramUrl && !/^https:\/\/(www\.)?instagram\.com\//i.test(instagramUrl)) {
    return { error: 'Instagram URL must be a valid https://www.instagram.com/... URL.' };
  }

  if (
    googleMapsEmbedUrl &&
    !/^https:\/\/(www\.)?google\.[a-z.]+\/maps\/embed/i.test(googleMapsEmbedUrl)
  ) {
    return {
      error: 'Google Maps Embed URL must be a valid https://www.google.com/maps/embed... URL.',
    };
  }

  return {
    data: {
      id: 1,
      business_name: 'Shree Rajasthan Caterers',
      tagline,
      contact_person: contactPerson || null,
      phone,
      whatsapp_number: whatsappNumber,
      instagram_url: instagramUrl,
      established_year: '1972',
      verified_address: verifiedAddress || null,
      google_maps_embed_url: googleMapsEmbedUrl || null,
      about_story: aboutStory,
      chef_bio: chefBio,
    },
  };
}
