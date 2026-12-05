import crypto from 'node:crypto';
import express from 'express';
import cors from 'cors';
import {
  getPublicSupabase,
  getServiceSupabase,
  getSupabaseEnv,
  getUserSupabase,
  isSupabaseAdminConfigured,
  isSupabaseConfigured,
} from '../server/lib/supabase.js';
import { createRateLimiter } from '../server/lib/rateLimit.js';
import {
  isValidUuid,
  validateBusinessInfo,
  validateEnquiryPayload,
  validateGalleryItem,
  validateMenuItem,
  validatePackageItem,
  validateServiceItem,
  validateStatusUpdate,
} from '../server/lib/validation.js';
import {
  DEFAULT_BUSINESS_INFO,
  DEFAULT_GALLERY_IMAGES,
  DEFAULT_MENU_ITEMS,
  DEFAULT_PACKAGES,
  DEFAULT_SERVICES,
} from '../src/data/cateringData.js';

const app = express();

app.set('trust proxy', 1);

function isOriginAllowed(origin) {
  if (!origin) return true; // Same-origin, curl, or server-to-server requests
  const configured = (process.env.ALLOWED_ORIGINS || '')
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean);

  if (configured.includes(origin)) return true;

  if (process.env.SITE_URL && origin === process.env.SITE_URL.replace(/\/$/, '')) {
    return true;
  }

  if (
    process.env.VERCEL_PROJECT_PRODUCTION_URL &&
    origin === `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
  ) {
    return true;
  }

  if (process.env.VERCEL_URL && origin === `https://${process.env.VERCEL_URL}`) {
    return true;
  }

  // Allow localhost / 127.0.0.1 in development and test runs
  if (/^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)) {
    return true;
  }

  return false;
}

app.use(
  cors({
    origin(origin, callback) {
      if (isOriginAllowed(origin)) {
        return callback(null, true);
      }
      return callback(new Error('Origin not allowed by CORS policy'));
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
    allowedHeaders: ['Content-Type', 'Authorization'],
  })
);

app.use(express.json({ limit: '1mb' }));

app.use((req, res, next) => {
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
  next();
});

const enquiryRateLimit = createRateLimiter({
  windowMs: 10 * 60 * 1000,
  maxRequests: 10,
  keyPrefix: 'enquiry',
});

const adminRateLimit = createRateLimiter({
  windowMs: 60 * 1000,
  maxRequests: 60,
  keyPrefix: 'admin',
});

function generateEnquiryCode() {
  const now = new Date();
  const y = now.getUTCFullYear();
  const m = String(now.getUTCMonth() + 1).padStart(2, '0');
  const d = String(now.getUTCDate()).padStart(2, '0');
  const rand = crypto.randomBytes(3).toString('hex').toUpperCase();
  return `SRC-${y}${m}${d}-${rand}`;
}

function getAllowedAdminEmails() {
  return (process.env.ADMIN_EMAILS || '')
    .split(',')
    .map((s) => s.trim().toLowerCase())
    .filter((email) => email && !email.endsWith('.example'));
}

function resolveSiteBaseUrl(req) {
  if (process.env.SITE_URL) {
    return process.env.SITE_URL.replace(/\/$/, '');
  }
  if (process.env.VERCEL_PROJECT_PRODUCTION_URL) {
    return `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`;
  }
  const forwardedHost = req.headers['x-forwarded-host'];
  const host = (Array.isArray(forwardedHost) ? forwardedHost[0] : forwardedHost) || req.headers.host;
  const protoHeader = req.headers['x-forwarded-proto'];
  const proto =
    (Array.isArray(protoHeader) ? protoHeader[0] : protoHeader) ||
    (host && /^(localhost|127\.0\.0\.1)/.test(host) ? 'http' : 'https');

  return host ? `${proto}://${host}` : '';
}

function validateIdParam(req, res, next) {
  if (!isValidUuid(req.params.id)) {
    return res.status(400).json({ error: 'Invalid record identifier format.' });
  }
  return next();
}

async function requireAdmin(req, res, next) {
  try {
    if (!isSupabaseAdminConfigured()) {
      return res.status(503).json({
        error:
          'Supabase environment variables (SUPABASE_URL, SUPABASE_ANON_KEY, SUPABASE_SERVICE_ROLE_KEY) are not configured on the server.',
        code: 'SUPABASE_NOT_CONFIGURED',
      });
    }

    const authHeader = req.headers.authorization || '';
    const token = authHeader.startsWith('Bearer ') ? authHeader.slice(7).trim() : '';
    if (!token) {
      return res.status(401).json({ error: 'Authentication required.' });
    }

    const publicClient = getPublicSupabase();
    const { data: userData, error: userError } = await publicClient.auth.getUser(token);
    if (userError || !userData?.user) {
      return res.status(401).json({ error: 'Invalid or expired session token.' });
    }

    const user = userData.user;
    const serviceClient = getServiceSupabase();

    const { data: adminRow, error: adminErr } = await serviceClient
      .from('admin_users')
      .select('user_id, email, role')
      .eq('user_id', user.id)
      .maybeSingle();

    const allowlist = getAllowedAdminEmails();
    const isAllowlisted = Boolean(user.email && allowlist.includes(user.email.toLowerCase()));

    if (adminErr) {
      console.error('Admin verification error:', adminErr);
      return res.status(500).json({ error: 'Failed to verify admin privileges.' });
    }

    if (!adminRow && !isAllowlisted) {
      return res.status(403).json({
        error: 'Your account is authenticated but not authorized as an admin.',
        code: 'NOT_ADMIN',
      });
    }

    req.adminUser = {
      id: user.id,
      email: user.email,
      role: adminRow?.role || 'admin',
    };
    req.supabaseAdmin = serviceClient;
    req.supabaseUser = getUserSupabase(token);
    return next();
  } catch (err) {
    console.error('requireAdmin error:', err);
    return res.status(500).json({ error: 'Authentication verification failed.' });
  }
}

// Dynamic SEO files using real request/environment domain (no hardcoded fake domains)
app.get('/robots.txt', (req, res) => {
  const baseUrl = resolveSiteBaseUrl(req);
  const lines = [
    'User-agent: *',
    'Allow: /',
    'Disallow: /admin',
    'Disallow: /api/',
    '',
    baseUrl ? `Sitemap: ${baseUrl}/sitemap.xml` : '# Set SITE_URL to emit absolute Sitemap URL',
  ];
  res.type('text/plain').send(`${lines.join('\n')}\n`);
});

app.get('/sitemap.xml', (req, res) => {
  const baseUrl = resolveSiteBaseUrl(req);
  const routes = [
    { path: '/', changefreq: 'weekly', priority: '1.0' },
    { path: '/about', changefreq: 'monthly', priority: '0.8' },
    { path: '/services', changefreq: 'monthly', priority: '0.9' },
    { path: '/menu', changefreq: 'weekly', priority: '0.9' },
    { path: '/gallery', changefreq: 'monthly', priority: '0.8' },
    { path: '/packages', changefreq: 'monthly', priority: '0.8' },
    { path: '/contact', changefreq: 'monthly', priority: '0.8' },
    { path: '/book', changefreq: 'monthly', priority: '0.8' },
    { path: '/privacy', changefreq: 'yearly', priority: '0.3' },
    { path: '/terms', changefreq: 'yearly', priority: '0.3' },
  ];

  const urlsXml = routes
    .map(
      (r) => `  <url>
    <loc>${baseUrl}${r.path}</loc>
    <changefreq>${r.changefreq}</changefreq>
    <priority>${r.priority}</priority>
  </url>`
    )
    .join('\n');

  res
    .type('application/xml')
    .send(`<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`);
});

app.get('/api/health', (req, res) => {
  const env = getSupabaseEnv();
  res.json({
    ok: true,
    service: 'shree-rajasthan-caterers-api',
    supabaseConfigured: isSupabaseConfigured(),
    supabaseAdminConfigured: isSupabaseAdminConfigured(),
    hasUrl: Boolean(env.url),
  });
});

app.get('/api/content', async (req, res) => {
  const client = getServiceSupabase() || getPublicSupabase();
  if (!client) {
    return res.json({
      source: 'fallback',
      supabaseConfigured: false,
      businessInfo: DEFAULT_BUSINESS_INFO,
      services: DEFAULT_SERVICES,
      menuItems: DEFAULT_MENU_ITEMS,
      galleryImages: DEFAULT_GALLERY_IMAGES,
      packages: DEFAULT_PACKAGES,
    });
  }

  try {
    const [bizRes, svcRes, menuRes, galRes, pkgRes] = await Promise.all([
      client.from('business_info').select('*').eq('id', 1).maybeSingle(),
      client.from('services').select('*').order('sort_order', { ascending: true }),
      client.from('menu_items').select('*').order('sort_order', { ascending: true }),
      client.from('gallery_images').select('*').order('sort_order', { ascending: true }),
      client.from('packages').select('*').order('sort_order', { ascending: true }),
    ]);

    const anyError = bizRes.error || svcRes.error || menuRes.error || galRes.error || pkgRes.error;
    if (anyError) {
      console.error('Supabase content fetch error:', anyError);
      return res.json({
        source: 'fallback',
        supabaseConfigured: true,
        businessInfo: DEFAULT_BUSINESS_INFO,
        services: DEFAULT_SERVICES,
        menuItems: DEFAULT_MENU_ITEMS,
        galleryImages: DEFAULT_GALLERY_IMAGES,
        packages: DEFAULT_PACKAGES,
      });
    }

    return res.json({
      source: 'supabase',
      supabaseConfigured: true,
      businessInfo: bizRes.data || DEFAULT_BUSINESS_INFO,
      services: svcRes.data?.length ? svcRes.data : DEFAULT_SERVICES,
      menuItems: menuRes.data?.length ? menuRes.data : DEFAULT_MENU_ITEMS,
      galleryImages: galRes.data?.length ? galRes.data : DEFAULT_GALLERY_IMAGES,
      packages: pkgRes.data?.length ? pkgRes.data : DEFAULT_PACKAGES,
    });
  } catch (err) {
    console.error('Content endpoint error:', err);
    return res.json({
      source: 'fallback',
      supabaseConfigured: isSupabaseConfigured(),
      businessInfo: DEFAULT_BUSINESS_INFO,
      services: DEFAULT_SERVICES,
      menuItems: DEFAULT_MENU_ITEMS,
      galleryImages: DEFAULT_GALLERY_IMAGES,
      packages: DEFAULT_PACKAGES,
    });
  }
});

app.post('/api/enquiries', enquiryRateLimit, async (req, res) => {
  try {
    const validation = validateEnquiryPayload(req.body);
    if (validation.isSpam) {
      return res.status(400).json({ error: 'Submission rejected.' });
    }
    if (validation.errors) {
      return res.status(400).json({
        error: 'Please review the highlighted fields.',
        fields: validation.errors,
      });
    }

    const db = getServiceSupabase() || getPublicSupabase();
    if (!db) {
      return res.status(503).json({
        error:
          'Database is not configured yet. Your enquiry was NOT saved—please connect Supabase credentials or send your enquiry via WhatsApp (+91 87339 19893).',
        code: 'DATABASE_NOT_CONFIGURED',
      });
    }

    const payload = validation.data;
    const serviceDb = getServiceSupabase();

    if (serviceDb) {
      const tenMinsAgo = new Date(Date.now() - 10 * 60 * 1000).toISOString();
      const { data: existing, error: dupErr } = await serviceDb
        .from('enquiries')
        .select('id, enquiry_code, created_at')
        .eq('phone', payload.phone)
        .eq('event_date', payload.event_date)
        .eq('event_type', payload.event_type)
        .gte('created_at', tenMinsAgo)
        .limit(1);

      if (!dupErr && existing && existing.length > 0) {
        return res.status(409).json({
          error: `An enquiry for this mobile number, event type, and date was already recorded (Reference: ${existing[0].enquiry_code}).`,
          code: 'DUPLICATE_ENQUIRY',
          enquiryCode: existing[0].enquiry_code,
        });
      }

      // Insert with retry in the rare case of enquiry_code unique-constraint collision (23505)
      for (let attempt = 0; attempt < 3; attempt += 1) {
        const enquiryCode = generateEnquiryCode();
        const { data: inserted, error: insertErr } = await serviceDb
          .from('enquiries')
          .insert({ ...payload, enquiry_code: enquiryCode, status: 'new' })
          .select('id, enquiry_code, created_at')
          .single();

        if (!insertErr && inserted) {
          return res.status(201).json({
            ok: true,
            enquiryId: inserted.id,
            enquiryCode: inserted.enquiry_code,
            createdAt: inserted.created_at,
          });
        }

        if (insertErr?.code === '23505') {
          continue;
        }

        console.error('Supabase insert error:', insertErr);
        return res.status(500).json({
          error:
            'Could not save your enquiry to the database. Please try again or reach us via WhatsApp (+91 87339 19893).',
          code: 'DB_INSERT_FAILED',
        });
      }

      return res.status(500).json({
        error: 'Could not generate a unique enquiry reference. Please try again.',
        code: 'REFERENCE_COLLISION',
      });
    }

    const enquiryCode = generateEnquiryCode();
    const { error: anonErr } = await db
      .from('enquiries')
      .insert({ ...payload, enquiry_code: enquiryCode, status: 'new' });
    if (anonErr) {
      console.error('Supabase anon insert error:', anonErr);
      return res.status(500).json({
        error:
          'Could not confirm database save. Please check Supabase configuration or reach us via WhatsApp (+91 87339 19893).',
        code: 'DB_INSERT_FAILED',
      });
    }

    return res.status(201).json({
      ok: true,
      enquiryId: null,
      enquiryCode,
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('POST /api/enquiries error:', err);
    return res.status(500).json({
      error: 'An unexpected server error occurred while saving your enquiry.',
    });
  }
});

// ==================================================
// ADMIN ROUTES (Protected by Supabase Auth + Admin check)
// ==================================================
app.use('/api/admin', adminRateLimit, requireAdmin);

app.get('/api/admin/me', (req, res) => {
  res.json({ ok: true, user: req.adminUser });
});

app.get('/api/admin/overview', async (req, res) => {
  try {
    const { data, error } = await req.supabaseAdmin
      .from('enquiries')
      .select(
        'id, enquiry_code, customer_name, phone, event_type, event_date, guest_count, status, created_at'
      )
      .order('created_at', { ascending: false });

    if (error) {
      console.error('Overview query error:', error);
      return res.status(500).json({ error: 'Failed to load dashboard overview.' });
    }

    const rows = data || [];
    const counts = {
      total: rows.length,
      new: rows.filter((r) => r.status === 'new').length,
      pending: rows.filter((r) => r.status === 'pending').length,
      confirmed: rows.filter((r) => r.status === 'confirmed').length,
      cancelled: rows.filter((r) => r.status === 'cancelled').length,
    };

    return res.json({
      counts,
      recentEnquiries: rows.slice(0, 8),
    });
  } catch (err) {
    console.error('GET /api/admin/overview error:', err);
    return res.status(500).json({ error: 'Failed to load overview.' });
  }
});

app.get('/api/admin/enquiries', async (req, res) => {
  try {
    const status = typeof req.query.status === 'string' ? req.query.status.trim() : '';
    const q = typeof req.query.q === 'string' ? req.query.q.trim().toLowerCase() : '';

    let query = req.supabaseAdmin
      .from('enquiries')
      .select('*')
      .order('created_at', { ascending: false });

    if (status && status !== 'all') {
      query = query.eq('status', status);
    }

    const { data, error } = await query;
    if (error) {
      console.error('Enquiries list error:', error);
      return res.status(500).json({ error: 'Failed to load enquiries.' });
    }

    let rows = data || [];
    if (q) {
      rows = rows.filter(
        (r) =>
          r.customer_name?.toLowerCase().includes(q) ||
          r.phone?.toLowerCase().includes(q) ||
          r.enquiry_code?.toLowerCase().includes(q) ||
          r.event_type?.toLowerCase().includes(q) ||
          r.event_location?.toLowerCase().includes(q)
      );
    }

    return res.json({ enquiries: rows });
  } catch (err) {
    console.error('GET /api/admin/enquiries error:', err);
    return res.status(500).json({ error: 'Failed to load enquiries.' });
  }
});

app.patch('/api/admin/enquiries/:id', validateIdParam, async (req, res) => {
  try {
    const { id } = req.params;
    const validated = validateStatusUpdate(req.body);
    if (validated.error) {
      return res.status(400).json({ error: validated.error });
    }

    const { data, error } = await req.supabaseAdmin
      .from('enquiries')
      .update(validated.data)
      .eq('id', id)
      .select('*')
      .single();

    if (error) {
      console.error('Update enquiry error:', error);
      return res.status(500).json({ error: 'Failed to update enquiry.' });
    }

    return res.json({ enquiry: data });
  } catch (err) {
    console.error('PATCH /api/admin/enquiries/:id error:', err);
    return res.status(500).json({ error: 'Failed to update enquiry.' });
  }
});

app.delete('/api/admin/enquiries/:id', validateIdParam, async (req, res) => {
  try {
    const { id } = req.params;
    const { error } = await req.supabaseAdmin.from('enquiries').delete().eq('id', id);
    if (error) {
      console.error('Delete enquiry error:', error);
      return res.status(500).json({ error: 'Failed to delete enquiry.' });
    }
    return res.json({ ok: true });
  } catch (err) {
    console.error('DELETE /api/admin/enquiries/:id error:', err);
    return res.status(500).json({ error: 'Failed to delete enquiry.' });
  }
});

// Menu Items CRUD
app.get('/api/admin/menu-items', async (req, res) => {
  const { data, error } = await req.supabaseAdmin
    .from('menu_items')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) return res.status(500).json({ error: 'Failed to load menu items.' });
  return res.json({ items: data || [] });
});

app.post('/api/admin/menu-items', async (req, res) => {
  const validated = validateMenuItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('menu_items')
    .insert(validated.data)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to create menu item.' });
  return res.status(201).json({ item: data });
});

app.put('/api/admin/menu-items/:id', validateIdParam, async (req, res) => {
  const validated = validateMenuItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('menu_items')
    .update(validated.data)
    .eq('id', req.params.id)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to update menu item.' });
  return res.json({ item: data });
});

app.delete('/api/admin/menu-items/:id', validateIdParam, async (req, res) => {
  const { error } = await req.supabaseAdmin.from('menu_items').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: 'Failed to delete menu item.' });
  return res.json({ ok: true });
});

// Gallery CRUD
app.get('/api/admin/gallery', async (req, res) => {
  const { data, error } = await req.supabaseAdmin
    .from('gallery_images')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) return res.status(500).json({ error: 'Failed to load gallery images.' });
  return res.json({ items: data || [] });
});

app.post('/api/admin/gallery', async (req, res) => {
  const validated = validateGalleryItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('gallery_images')
    .insert(validated.data)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to add gallery image.' });
  return res.status(201).json({ item: data });
});

app.put('/api/admin/gallery/:id', validateIdParam, async (req, res) => {
  const validated = validateGalleryItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('gallery_images')
    .update(validated.data)
    .eq('id', req.params.id)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to update gallery image.' });
  return res.json({ item: data });
});

app.delete('/api/admin/gallery/:id', validateIdParam, async (req, res) => {
  const { error } = await req.supabaseAdmin
    .from('gallery_images')
    .delete()
    .eq('id', req.params.id);
  if (error) return res.status(500).json({ error: 'Failed to delete gallery image.' });
  return res.json({ ok: true });
});

// Services CRUD
app.get('/api/admin/services', async (req, res) => {
  const { data, error } = await req.supabaseAdmin
    .from('services')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) return res.status(500).json({ error: 'Failed to load services.' });
  return res.json({ items: data || [] });
});

app.post('/api/admin/services', async (req, res) => {
  const validated = validateServiceItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('services')
    .insert(validated.data)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to create service.' });
  return res.status(201).json({ item: data });
});

app.put('/api/admin/services/:id', validateIdParam, async (req, res) => {
  const validated = validateServiceItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('services')
    .update(validated.data)
    .eq('id', req.params.id)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to update service.' });
  return res.json({ item: data });
});

app.delete('/api/admin/services/:id', validateIdParam, async (req, res) => {
  const { error } = await req.supabaseAdmin.from('services').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: 'Failed to delete service.' });
  return res.json({ ok: true });
});

// Packages CRUD
app.get('/api/admin/packages', async (req, res) => {
  const { data, error } = await req.supabaseAdmin
    .from('packages')
    .select('*')
    .order('sort_order', { ascending: true });
  if (error) return res.status(500).json({ error: 'Failed to load packages.' });
  return res.json({ items: data || [] });
});

app.post('/api/admin/packages', async (req, res) => {
  const validated = validatePackageItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('packages')
    .insert(validated.data)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to create package.' });
  return res.status(201).json({ item: data });
});

app.put('/api/admin/packages/:id', validateIdParam, async (req, res) => {
  const validated = validatePackageItem(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('packages')
    .update(validated.data)
    .eq('id', req.params.id)
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to update package.' });
  return res.json({ item: data });
});

app.delete('/api/admin/packages/:id', validateIdParam, async (req, res) => {
  const { error } = await req.supabaseAdmin.from('packages').delete().eq('id', req.params.id);
  if (error) return res.status(500).json({ error: 'Failed to delete package.' });
  return res.json({ ok: true });
});

// Business Info GET/PUT
app.get('/api/admin/business-info', async (req, res) => {
  const { data, error } = await req.supabaseAdmin
    .from('business_info')
    .select('*')
    .eq('id', 1)
    .maybeSingle();
  if (error) return res.status(500).json({ error: 'Failed to load business information.' });
  return res.json({ businessInfo: data || DEFAULT_BUSINESS_INFO });
});

app.put('/api/admin/business-info', async (req, res) => {
  const validated = validateBusinessInfo(req.body);
  if (validated.error) return res.status(400).json({ error: validated.error });
  const { data, error } = await req.supabaseAdmin
    .from('business_info')
    .upsert(validated.data, { onConflict: 'id' })
    .select('*')
    .single();
  if (error) return res.status(500).json({ error: 'Failed to update business information.' });
  return res.json({ businessInfo: data });
});

// CORS / JSON parse error handler without leaking stack traces
app.use((err, req, res, next) => {
  if (err?.message === 'Origin not allowed by CORS policy') {
    return res.status(403).json({ error: 'Origin not allowed.' });
  }
  if (err instanceof SyntaxError && 'body' in err) {
    return res.status(400).json({ error: 'Invalid JSON request body.' });
  }
  console.error('Unhandled API error:', err);
  return res.status(500).json({ error: 'Internal server error.' });
});

export default app;
