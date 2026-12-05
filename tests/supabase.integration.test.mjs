import 'dotenv/config';
import test from 'node:test';
import assert from 'node:assert/strict';
import http from 'node:http';
import app from '../api/index.js';
import { getServiceSupabase, isSupabaseAdminConfigured } from '../server/lib/supabase.js';

const hasLiveSupabase = isSupabaseAdminConfigured();

test(
  'Live Supabase integration: enquiry persistence, duplicate protection, and cleanup',
  {
    skip: !hasLiveSupabase
      ? 'SUPABASE_URL, SUPABASE_ANON_KEY, and SUPABASE_SERVICE_ROLE_KEY are not configured.'
      : false,
  },
  async () => {
    const server = http.createServer(app);
    await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
    const { port } = server.address();
    const baseUrl = `http://127.0.0.1:${port}`;
    let createdId = null;

    try {
      const future = new Date();
      future.setUTCDate(future.getUTCDate() + 60);
      const eventDate = future.toISOString().slice(0, 10);

      const payload = {
        customerName: 'Automated Integration Test',
        phone: '+91 98989 89898',
        email: 'integration-test@example.com',
        eventType: 'Corporate Event',
        eventDate,
        guestCount: 120,
        eventLocation: 'Jaipur Test Venue',
        dietPreference: 'Pure Vegetarian',
        additionalRequirements: 'Automated integration verification record',
      };

      const createRes = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(createRes.status, 201);
      const created = await createRes.json();
      assert.equal(created.ok, true);
      assert.match(created.enquiryCode, /^SRC-\d{8}-[A-F0-9]{6}$/);
      createdId = created.enquiryId;

      // Duplicate submission within 10 minutes must return 409
      const dupRes = await fetch(`${baseUrl}/api/enquiries`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      });
      assert.equal(dupRes.status, 409);
      const dupBody = await dupRes.json();
      assert.equal(dupBody.code, 'DUPLICATE_ENQUIRY');
    } finally {
      if (createdId) {
        const db = getServiceSupabase();
        await db.from('enquiries').delete().eq('id', createdId);
      }
      await new Promise((resolve) => server.close(resolve));
    }
  }
);
