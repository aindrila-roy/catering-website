import { useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AlertCircle, ArrowLeft, Loader2, Lock, ShieldCheck } from 'lucide-react';
import PageHead from '../../components/PageHead';
import { isClientSupabaseConfigured, supabase } from '../../lib/supabaseClient';
import { adminRequest } from '../../lib/api';

export default function AdminLoginPage() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (!supabase) return;
    supabase.auth.getSession().then(async ({ data }) => {
      const token = data?.session?.access_token;
      if (!token) return;
      try {
        await adminRequest('/api/admin/me', token);
        navigate('/admin', { replace: true });
      } catch {
        // Stay on login page if session is not an admin
      }
    });
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!supabase) return;

    setLoading(true);
    setError('');

    try {
      const { data, error: authErr } = await supabase.auth.signInWithPassword({
        email: email.trim(),
        password,
      });

      if (authErr || !data?.session?.access_token) {
        throw new Error(authErr?.message || 'Invalid email or password.');
      }

      await adminRequest('/api/admin/me', data.session.access_token);
      navigate('/admin', { replace: true });
    } catch (err) {
      await supabase.auth.signOut().catch(() => {});
      setError(err.message || 'Sign in failed.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen flex-col justify-center bg-forest-deep px-4 py-12 text-ivory">
      <PageHead
        title="Admin Sign In"
        description="Authorized administrator portal for Shree Rajasthan Caterers."
        noindex
      />

      <div className="mx-auto w-full max-w-md">
        <Link
          to="/"
          className="mb-6 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light hover:underline"
        >
          <ArrowLeft size={14} /> Back to Website
        </Link>

        <div className="rounded-2xl border border-gold/30 bg-charcoal p-8 shadow-2xl">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/50 bg-forest text-gold">
              <ShieldCheck size={20} />
            </div>
            <div>
              <h1 className="font-serif text-2xl font-semibold text-ivory">Admin Portal</h1>
              <p className="text-xs text-ivory/70">Shree Rajasthan Caterers</p>
            </div>
          </div>

          {!isClientSupabaseConfigured ? (
            <div className="mt-6 rounded-xl border border-amber-400/40 bg-amber-950/40 p-4 text-sm text-amber-100">
              <p className="font-semibold">Supabase Auth Not Configured</p>
              <p className="mt-1 text-xs leading-relaxed text-amber-200/90">
                Set <code className="font-mono">VITE_SUPABASE_URL</code> and{' '}
                <code className="font-mono">VITE_SUPABASE_ANON_KEY</code> in your environment, plus{' '}
                <code className="font-mono">SUPABASE_SERVICE_ROLE_KEY</code> on the backend, and add
                your Supabase Auth user to <code className="font-mono">public.admin_users</code>.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {error && (
                <div className="flex items-start gap-2 rounded-xl border border-red-400/50 bg-red-950/50 p-3.5 text-xs text-red-100">
                  <AlertCircle size={16} className="mt-0.5 shrink-0 text-red-300" />
                  <span>{error}</span>
                </div>
              )}

              <div>
                <label htmlFor="adminEmail" className="block text-xs uppercase tracking-[0.14em] text-gold-light">
                  Admin Email
                </label>
                <input
                  id="adminEmail"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@example.com"
                  className="mt-1.5 w-full rounded-lg border border-gold/30 bg-black/40 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <div>
                <label htmlFor="adminPassword" className="block text-xs uppercase tracking-[0.14em] text-gold-light">
                  Password
                </label>
                <input
                  id="adminPassword"
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="mt-1.5 w-full rounded-lg border border-gold/30 bg-black/40 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 size={15} className="animate-spin" /> Verifying...
                  </>
                ) : (
                  <>
                    <Lock size={14} /> Sign In Securely
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
