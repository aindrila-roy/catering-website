import test from 'node:test';
import assert from 'node:assert/strict';
import {
  isSafeImageUrl,
  isValidIndianMobile,
  isValidUuid,
  normalizePhone,
  validateBusinessInfo,
  validateEnquiryPayload,
  validateGalleryItem,
  validateMenuItem,
  validateStatusUpdate,
} from '../server/lib/validation.js';

function futureDate(daysAhead = 30) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + daysAhead);
  return d.toISOString().slice(0, 10);
}

function pastDate(daysBack = 5) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() - daysBack);
  return d.toISOString().slice(0, 10);
}

test('Indian mobile validation accepts valid formats and rejects invalid numbers', () => {
  assert.equal(isValidIndianMobile(normalizePhone('9876543210').digits), true);
  assert.equal(isValidIndianMobile(normalizePhone('+91 87339 19893').digits), true);
  assert.equal(isValidIndianMobile(normalizePhone('08733919893').digits), true);

  // Invalid leading digit or wrong length
  assert.equal(isValidIndianMobile(normalizePhone('1234567890').digits), false);
  assert.equal(isValidIndianMobile(normalizePhone('5876543210').digits), false);
  assert.equal(isValidIndianMobile(normalizePhone('98765').digits), false);

  // Canonicalizes equivalent formats identically for duplicate detection
  assert.equal(
    normalizePhone('8733919893').canonical,
    normalizePhone('+91 87339 19893').canonical
  );
});

test('validateEnquiryPayload checks required enquiry fields', () => {
  const res = validateEnquiryPayload({});
  assert.equal(res.isSpam, false);
  assert.ok(res.errors.customerName);
  assert.ok(res.errors.phone);
  assert.ok(res.errors.eventType);
  assert.ok(res.errors.eventDate);
  assert.ok(res.errors.guestCount);
  assert.ok(res.errors.eventLocation);
});

test('validateEnquiryPayload rejects invalid email', () => {
  const res = validateEnquiryPayload({
    customerName: 'Ananya Verma',
    phone: '+91 98765 43210',
    email: 'not-an-email',
    eventType: 'Wedding',
    eventDate: futureDate(),
    guestCount: 250,
    eventLocation: 'Jaipur',
  });
  assert.ok(res.errors.email);
});

test('validateEnquiryPayload rejects past event dates', () => {
  const res = validateEnquiryPayload({
    customerName: 'Ananya Verma',
    phone: '+91 98765 43210',
    eventType: 'Reception',
    eventDate: pastDate(),
    guestCount: 250,
    eventLocation: 'Udaipur',
  });
  assert.ok(res.errors.eventDate);
});

test('validateEnquiryPayload enforces guest count limits (1 to 50000)', () => {
  for (const badGuests of [0, -10, 50001, 12.5, 'abc']) {
    const res = validateEnquiryPayload({
      customerName: 'Ananya Verma',
      phone: '+91 98765 43210',
      eventType: 'Wedding',
      eventDate: futureDate(),
      guestCount: badGuests,
      eventLocation: 'Jaipur',
    });
    assert.ok(res.errors?.guestCount, `Expected error for guestCount=${badGuests}`);
  }

  const good = validateEnquiryPayload({
    customerName: 'Ananya Verma',
    phone: '9876543210',
    eventType: 'Wedding',
    eventDate: futureDate(),
    guestCount: 300,
    eventLocation: 'Jaipur',
  });
  assert.equal(good.errors, null);
  assert.equal(good.data.phone, '+91 98765 43210');
});

test('validateEnquiryPayload flags honeypot submissions as spam', () => {
  const res = validateEnquiryPayload({
    customerName: 'Bot User',
    phone: '9876543210',
    website: 'https://spam.example',
  });
  assert.equal(res.isSpam, true);
});

test('validateMenuItem rejects invalid categories and unsafe image URLs', () => {
  const badCat = validateMenuItem({
    name: 'Test Dish',
    description: 'Sample description',
    category: 'Unknown Category',
    dietaryType: 'Veg',
  });
  assert.ok(badCat.error);

  const badImg = validateMenuItem({
    name: 'Test Dish',
    description: 'Sample description',
    category: 'Vegetarian',
    dietaryType: 'Veg',
    imageUrl: 'javascript:alert(1)',
  });
  assert.ok(badImg.error);

  const valid = validateMenuItem({
    name: 'Dal Baati Churma',
    description: 'Traditional dish',
    category: 'Rajasthani Specialities',
    dietaryType: 'Veg',
    imageUrl: '/images/real-biryani.jpg',
    isSample: true,
  });
  assert.equal(valid.error, undefined);
  assert.equal(valid.data.is_sample, true);
});

test('validateGalleryItem rejects invalid gallery categories and unsafe URLs', () => {
  const badCat = validateGalleryItem({
    title: 'Buffet Photo',
    category: 'Random Category',
    imageUrl: '/images/event-buffet.jpg',
  });
  assert.ok(badCat.error);

  const badImg = validateGalleryItem({
    title: 'Buffet Photo',
    category: 'Weddings',
    imageUrl: 'http://insecure.example/photo.jpg',
  });
  assert.ok(badImg.error);
  assert.equal(isSafeImageUrl('/images/event-buffet.jpg'), true);
  assert.equal(isSafeImageUrl('https://cdn.example.com/photo.jpg'), true);
});

test('validateStatusUpdate rejects invalid enquiry statuses', () => {
  const bad = validateStatusUpdate({ status: 'archived' });
  assert.ok(bad.error);

  const ok = validateStatusUpdate({ status: 'confirmed', adminNotes: 'Confirmed call' });
  assert.equal(ok.error, undefined);
  assert.equal(ok.data.status, 'confirmed');
});

test('isValidUuid and validateBusinessInfo enforce safe formats', () => {
  assert.equal(isValidUuid('not-a-uuid'), false);
  assert.equal(isValidUuid('550e8400-e29b-41d4-a716-446655440000'), true);

  const badMap = validateBusinessInfo({
    googleMapsEmbedUrl: 'https://evil.example/embed',
  });
  assert.ok(badMap.error);
});
