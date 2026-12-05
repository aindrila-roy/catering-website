import { createClient } from '@supabase/supabase-js';

export function getSupabaseEnv() {
  const url = process.env.SUPABASE_URL || process.env.VITE_SUPABASE_URL || '';
  const anonKey = process.env.SUPABASE_ANON_KEY || process.env.VITE_SUPABASE_ANON_KEY || '';
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || '';
  return { url, anonKey, serviceRoleKey };
}

export function isSupabaseConfigured() {
  const { url, anonKey, serviceRoleKey } = getSupabaseEnv();
  return Boolean(url && (serviceRoleKey || anonKey));
}

export function isSupabaseAdminConfigured() {
  const { url, anonKey, serviceRoleKey } = getSupabaseEnv();
  return Boolean(url && anonKey && serviceRoleKey);
}

export function getPublicSupabase() {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey) return null;
  return createClient(url, anonKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getServiceSupabase() {
  const { url, serviceRoleKey } = getSupabaseEnv();
  if (!url || !serviceRoleKey) return null;
  return createClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function getUserSupabase(accessToken) {
  const { url, anonKey } = getSupabaseEnv();
  if (!url || !anonKey || !accessToken) return null;
  return createClient(url, anonKey, {
    global: {
      headers: {
        Authorization: `Bearer ${accessToken}`,
      },
    },
    auth: { persistSession: false, autoRefreshToken: false },
  });
}
