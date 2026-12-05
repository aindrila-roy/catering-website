import test, { after, before } from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../api/index.js';

let server;
let baseUrl;

function futureDate(daysAhead = 45) {
  const d = new Date();
  d.setUTCDate(d.getUTCDate() + daysAhead);
  return d.toISOString().slice(0, 10);
}

before(async () => {
  server = http.createServer(app);
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  const { port } = server.address();
  baseUrl = `http://127.0.0.1:${port}`;
});

after(async () => {
  if (server) {
    await new Promise((resolve) => server.close(resolve));
  }
});

test('GET /api/health responds 200 with configuration flags', async () => {
  const res = await fetch(`${baseUrl}/api/health`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.ok, true);
  assert.equal(body.service, 'shree-rajasthan-caterers-api');
});

test('GET /api/content returns complete public catalog', async () => {
  const res = await fetch(`${baseUrl}/api/content`);
  assert.equal(res.status, 200);
  const body = await res.json();
  assert.equal(body.businessInfo.business_name, 'Shree Rajasthan Caterers');
  assert.equal(body.services.length, 7);
  assert.ok(body.menuItems.length >= 16);
  assert.equal(body.galleryImages.length, 10);
  assert.equal(body.packages.length, 3);
});

test('GET /sitemap.xml and /robots.txt return valid absolute URLs from host', async () => {
  const sitemapRes = await fetch(`${baseUrl}/sitemap.xml`);
  assert.equal(sitemapRes.status, 200);
  const sitemapXml = await sitemapRes.text();
  assert.ok(sitemapXml.includes(`<loc>${baseUrl}/about</loc>`));
  assert.ok(sitemapXml.includes(`<loc>${baseUrl}/services</loc>`));
  assert.equal(sitemapXml.includes('<loc>/about</loc>'), false);

  const robotsRes = await fetch(`${baseUrl}/robots.txt`);
  assert.equal(robotsRes.status, 200);
  const robotsTxt = await robotsRes.text();
  assert.ok(robotsTxt.includes('Disallow: /admin'));
  assert.ok(robotsTxt.includes(`Sitemap: ${baseUrl}/sitemap.xml`));
});

test('POST /api/enquiries rejects invalid payload and honeypot spam', async () => {
  const invalidRes = await fetch(`${baseUrl}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ customerName: 'A', phone: '1234567890', guestCount: 0 }),
  });
  assert.equal(invalidRes.status, 400);
  const invalidBody = await invalidRes.json();
  assert.ok(invalidBody.fields.customerName);
  assert.ok(invalidBody.fields.phone);
  assert.ok(invalidBody.fields.eventDate);

  const spamRes = await fetch(`${baseUrl}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ website: 'http://spam.example' }),
  });
  assert.equal(spamRes.status, 400);
});

test('POST /api/enquiries honestly returns 503 when Supabase is not configured', async (t) => {
  const hasDb = Boolean(
    process.env.SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_ANON_KEY)
  );
  if (hasDb) {
    t.skip('Supabase env vars are configured; skipping unconfigured-DB assertion.');
    return;
  }

  const res = await fetch(`${baseUrl}/api/enquiries`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      customerName: 'Rohan Sharma',
      phone: '+91 98765 43210',
      email: 'rohan@example.com',
      eventType: 'Wedding',
      eventDate: futureDate(),
      guestCount: 300,
      eventLocation: 'Jaipur',
      dietPreference: 'Pure Vegetarian',
    }),
  });
  assert.equal(res.status, 503);
  const body = await res.json();
  assert.equal(body.code, 'DATABASE_NOT_CONFIGURED');
});

test('Unauthenticated admin access is rejected with 401 or 503', async () => {
  for (const endpoint of ['/api/admin/overview', '/api/admin/enquiries', '/api/admin/menu-items']) {
    const res = await fetch(`${baseUrl}${endpoint}`);
    assert.ok([401, 503].includes(res.status), `${endpoint} returned ${res.status}`);
  }
});

test('Disallowed third-party CORS origin is rejected', async () => {
  const res = await fetch(`${baseUrl}/api/health`, {
    headers: { Origin: 'https://untrusted-origin.example' },
  });
  assert.equal(res.status, 403);
});
