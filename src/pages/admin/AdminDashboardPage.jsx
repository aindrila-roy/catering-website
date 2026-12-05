import { useCallback, useEffect, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  Briefcase,
  Building2,
  CheckCircle2,
  Eye,
  Image as ImageIcon,
  Inbox,
  LayoutDashboard,
  Loader2,
  LogOut,
  MessageCircle,
  Package,
  Pencil,
  Plus,
  Search,
  Trash2,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import PageHead from '../../components/PageHead';
import { useContent } from '../../context/ContentContext';
import { GALLERY_CATEGORIES, MENU_CATEGORIES } from '../../data/cateringData';
import { adminRequest } from '../../lib/api';
import { isClientSupabaseConfigured, supabase } from '../../lib/supabaseClient';
import { buildEnquiryWhatsAppUrl } from '../../lib/whatsapp';

const STATUS_BADGES = {
  new: 'bg-sky-100 text-sky-800',
  pending: 'bg-amber-100 text-amber-800',
  confirmed: 'bg-emerald-100 text-emerald-800',
  cancelled: 'bg-red-100 text-red-800',
};

const TABS = [
  { id: 'overview', label: 'Overview', icon: LayoutDashboard },
  { id: 'enquiries', label: 'Enquiries', icon: Inbox },
  { id: 'menu', label: 'Menu Items', icon: UtensilsCrossed },
  { id: 'gallery', label: 'Gallery', icon: ImageIcon },
  { id: 'services', label: 'Services', icon: Briefcase },
  { id: 'packages', label: 'Packages', icon: Package },
  { id: 'business', label: 'Business Info', icon: Building2 },
];

export default function AdminDashboardPage() {
  const navigate = useNavigate();
  const { refreshContent } = useContent();

  const [sessionToken, setSessionToken] = useState('');
  const [adminUser, setAdminUser] = useState(null);
  const [authChecking, setAuthChecking] = useState(true);

  const [activeTab, setActiveTab] = useState('overview');
  const [notice, setNotice] = useState({ type: '', text: '' });
  const [busy, setBusy] = useState(false);

  // Data states
  const [overview, setOverview] = useState({
    counts: { total: 0, new: 0, pending: 0, confirmed: 0, cancelled: 0 },
    recentEnquiries: [],
  });
  const [enquiries, setEnquiries] = useState([]);
  const [enquiryStatusFilter, setEnquiryStatusFilter] = useState('all');
  const [enquirySearch, setEnquirySearch] = useState('');
  const [selectedEnquiry, setSelectedEnquiry] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);

  const [menuItems, setMenuItems] = useState([]);
  const [menuForm, setMenuForm] = useState({
    id: null,
    name: '',
    description: '',
    category: MENU_CATEGORIES[0],
    dietary_type: 'Veg',
    image_url: '/images/real-biryani.jpg',
    is_featured: false,
    is_sample: false,
    sort_order: 0,
  });

  const [galleryItems, setGalleryItems] = useState([]);
  const [galleryForm, setGalleryForm] = useState({
    id: null,
    title: '',
    caption: '',
    category: GALLERY_CATEGORIES[1],
    image_url: '/images/live-counters.jpg',
    sort_order: 0,
  });

  const [serviceItems, setServiceItems] = useState([]);
  const [serviceForm, setServiceForm] = useState({
    id: null,
    title: '',
    slug: '',
    subtitle: '',
    description: '',
    highlightsText: '',
    image_url: '/images/event-buffet.jpg',
    is_featured: true,
    sort_order: 0,
  });

  const [packageItems, setPackageItems] = useState([]);
  const [packageForm, setPackageForm] = useState({
    id: null,
    name: '',
    tagline: '',
    description: '',
    ideal_for: '',
    inclusionsText: '',
    sort_order: 0,
  });

  const [bizForm, setBizForm] = useState({
    business_name: 'Shree Rajasthan Caterers',
    tagline: 'Authentic Taste · VVIP Service',
    contact_person: '',
    phone: '+91 87339 19893',
    whatsapp_number: '+918733919893',
    instagram_url: 'https://www.instagram.com/chef_shravankumar/',
    established_year: '1972',
    verified_address: '',
    google_maps_embed_url: '',
    about_story: '',
    chef_bio: '',
  });

  const notify = (type, text) => {
    setNotice({ type, text });
    setTimeout(() => {
      setNotice((curr) => (curr.text === text ? { type: '', text: '' } : curr));
    }, 5000);
  };

  useEffect(() => {
    if (!isClientSupabaseConfigured || !supabase) {
      navigate('/admin/login', { replace: true });
      return;
    }

    let mounted = true;
    supabase.auth.getSession().then(async ({ data }) => {
      const token = data?.session?.access_token;
      if (!token) {
        if (mounted) navigate('/admin/login', { replace: true });
        return;
      }

      try {
        const res = await adminRequest('/api/admin/me', token);
        if (mounted) {
          setSessionToken(token);
          setAdminUser(res.user);
          setAuthChecking(false);
        }
      } catch {
        if (mounted) navigate('/admin/login', { replace: true });
      }
    });

    return () => {
      mounted = false;
    };
  }, [navigate]);

  const loadTabData = useCallback(
    async (tab = activeTab) => {
      if (!sessionToken) return;
      setBusy(true);
      try {
        if (tab === 'overview') {
          const data = await adminRequest('/api/admin/overview', sessionToken);
          setOverview(data);
        } else if (tab === 'enquiries') {
          const params = new URLSearchParams();
          if (enquiryStatusFilter !== 'all') params.set('status', enquiryStatusFilter);
          if (enquirySearch.trim()) params.set('q', enquirySearch.trim());
          const data = await adminRequest(`/api/admin/enquiries?${params.toString()}`, sessionToken);
          setEnquiries(data.enquiries || []);
        } else if (tab === 'menu') {
          const data = await adminRequest('/api/admin/menu-items', sessionToken);
          setMenuItems(data.items || []);
        } else if (tab === 'gallery') {
          const data = await adminRequest('/api/admin/gallery', sessionToken);
          setGalleryItems(data.items || []);
        } else if (tab === 'services') {
          const data = await adminRequest('/api/admin/services', sessionToken);
          setServiceItems(data.items || []);
        } else if (tab === 'packages') {
          const data = await adminRequest('/api/admin/packages', sessionToken);
          setPackageItems(data.items || []);
        } else if (tab === 'business') {
          const data = await adminRequest('/api/admin/business-info', sessionToken);
          if (data.businessInfo) {
            setBizForm({
              ...data.businessInfo,
              verified_address: data.businessInfo.verified_address || '',
              google_maps_embed_url: data.businessInfo.google_maps_embed_url || '',
            });
          }
        }
      } catch (err) {
        notify('error', err.message || 'Failed to load data.');
      } finally {
        setBusy(false);
      }
    },
    [activeTab, enquirySearch, enquiryStatusFilter, sessionToken]
  );

  useEffect(() => {
    if (sessionToken) loadTabData(activeTab);
  }, [sessionToken, activeTab, loadTabData]);

  const handleLogout = async () => {
    if (supabase) await supabase.auth.signOut();
    navigate('/admin/login', { replace: true });
  };

  // Enquiry Actions
  const handleEnquiryUpdate = async (id, status, adminNotes) => {
    setBusy(true);
    try {
      const data = await adminRequest(`/api/admin/enquiries/${id}`, sessionToken, {
        method: 'PATCH',
        body: JSON.stringify({ status, adminNotes }),
      });
      setEnquiries((prev) => prev.map((e) => (e.id === id ? data.enquiry : e)));
      if (selectedEnquiry?.id === id) setSelectedEnquiry(data.enquiry);
      notify('success', `Enquiry ${data.enquiry.enquiry_code} updated.`);
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  const confirmDeleteEnquiry = async () => {
    if (!deleteTarget) return;
    setBusy(true);
    try {
      await adminRequest(`/api/admin/enquiries/${deleteTarget.id}`, sessionToken, {
        method: 'DELETE',
      });
      setEnquiries((prev) => prev.filter((e) => e.id !== deleteTarget.id));
      if (selectedEnquiry?.id === deleteTarget.id) setSelectedEnquiry(null);
      setDeleteTarget(null);
      notify('success', 'Enquiry deleted.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  // Menu CRUD
  const saveMenuItem = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const method = menuForm.id ? 'PUT' : 'POST';
      const url = menuForm.id ? `/api/admin/menu-items/${menuForm.id}` : '/api/admin/menu-items';
      await adminRequest(url, sessionToken, {
        method,
        body: JSON.stringify(menuForm),
      });
      setMenuForm({
        id: null,
        name: '',
        description: '',
        category: MENU_CATEGORIES[0],
        dietary_type: 'Veg',
        image_url: '/images/real-biryani.jpg',
        is_featured: false,
        is_sample: false,
        sort_order: 0,
      });
      await Promise.all([loadTabData('menu'), refreshContent()]);
      notify('success', 'Menu item saved.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteMenuItem = async (id) => {
    if (!window.confirm('Delete this menu item?')) return;
    setBusy(true);
    try {
      await adminRequest(`/api/admin/menu-items/${id}`, sessionToken, { method: 'DELETE' });
      await Promise.all([loadTabData('menu'), refreshContent()]);
      notify('success', 'Menu item deleted.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  // Gallery CRUD
  const saveGalleryItem = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const method = galleryForm.id ? 'PUT' : 'POST';
      const url = galleryForm.id ? `/api/admin/gallery/${galleryForm.id}` : '/api/admin/gallery';
      await adminRequest(url, sessionToken, {
        method,
        body: JSON.stringify(galleryForm),
      });
      setGalleryForm({
        id: null,
        title: '',
        caption: '',
        category: GALLERY_CATEGORIES[1],
        image_url: '/images/live-counters.jpg',
        sort_order: 0,
      });
      await Promise.all([loadTabData('gallery'), refreshContent()]);
      notify('success', 'Gallery image saved.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteGalleryItem = async (id) => {
    if (!window.confirm('Delete this gallery image?')) return;
    setBusy(true);
    try {
      await adminRequest(`/api/admin/gallery/${id}`, sessionToken, { method: 'DELETE' });
      await Promise.all([loadTabData('gallery'), refreshContent()]);
      notify('success', 'Gallery image deleted.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  // Services CRUD
  const saveServiceItem = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        ...serviceForm,
        highlights: serviceForm.highlightsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const method = serviceForm.id ? 'PUT' : 'POST';
      const url = serviceForm.id ? `/api/admin/services/${serviceForm.id}` : '/api/admin/services';
      await adminRequest(url, sessionToken, { method, body: JSON.stringify(payload) });
      setServiceForm({
        id: null,
        title: '',
        slug: '',
        subtitle: '',
        description: '',
        highlightsText: '',
        image_url: '/images/event-buffet.jpg',
        is_featured: true,
        sort_order: 0,
      });
      await Promise.all([loadTabData('services'), refreshContent()]);
      notify('success', 'Service saved.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  const deleteServiceItem = async (id) => {
    if (!window.confirm('Delete this service?')) return;
    setBusy(true);
    try {
      await adminRequest(`/api/admin/services/${id}`, sessionToken, { method: 'DELETE' });
      await Promise.all([loadTabData('services'), refreshContent()]);
      notify('success', 'Service deleted.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  // Packages CRUD
  const savePackageItem = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        ...packageForm,
        inclusions: packageForm.inclusionsText
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
      };
      const method = packageForm.id ? 'PUT' : 'POST';
      const url = packageForm.id ? `/api/admin/packages/${packageForm.id}` : '/api/admin/packages';
      await adminRequest(url, sessionToken, { method, body: JSON.stringify(payload) });
      setPackageForm({
        id: null,
        name: '',
        tagline: '',
        description: '',
        ideal_for: '',
        inclusionsText: '',
        sort_order: 0,
      });
      await Promise.all([loadTabData('packages'), refreshContent()]);
      notify('success', 'Package saved.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  const deletePackageItem = async (id) => {
    if (!window.confirm('Delete this package?')) return;
    setBusy(true);
    try {
      await adminRequest(`/api/admin/packages/${id}`, sessionToken, { method: 'DELETE' });
      await Promise.all([loadTabData('packages'), refreshContent()]);
      notify('success', 'Package deleted.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  // Business Info Update
  const saveBusinessInfo = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      await adminRequest('/api/admin/business-info', sessionToken, {
        method: 'PUT',
        body: JSON.stringify(bizForm),
      });
      await refreshContent();
      notify('success', 'Business information updated.');
    } catch (err) {
      notify('error', err.message);
    } finally {
      setBusy(false);
    }
  };

  if (authChecking) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-forest-deep text-ivory">
        <Loader2 size={28} className="animate-spin text-gold" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-ivory text-charcoal">
      <PageHead
        title="Admin Dashboard"
        description="Admin dashboard for Shree Rajasthan Caterers"
        noindex
      />

      {/* Top Bar */}
      <header className="border-b border-gold/25 bg-forest-deep text-ivory">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
          <div>
            <h1 className="font-serif text-xl font-semibold text-ivory sm:text-2xl">
              Shree Rajasthan Caterers — Admin
            </h1>
            <p className="text-xs text-gold-light">Signed in as {adminUser?.email}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="rounded-full border border-gold/40 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-white/5"
            >
              View Site
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex items-center gap-1.5 rounded-full bg-gold px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal hover:bg-gold-light"
            >
              <LogOut size={14} /> Sign Out
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="mx-auto flex max-w-7xl gap-1 overflow-x-auto px-4 pb-2 sm:px-6 lg:px-8">
          {TABS.map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`inline-flex shrink-0 items-center gap-2 rounded-t-lg px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.12em] transition ${
                  activeTab === tab.id
                    ? 'bg-ivory text-forest'
                    : 'text-ivory/80 hover:bg-white/10'
                }`}
              >
                <Icon size={14} /> {tab.label}
              </button>
            );
          })}
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {notice.text && (
          <div
            className={`mb-6 flex items-center gap-2.5 rounded-xl border p-4 text-sm ${
              notice.type === 'error'
                ? 'border-red-300 bg-red-50 text-red-900'
                : 'border-emerald-300 bg-emerald-50 text-emerald-900'
            }`}
          >
            {notice.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle2 size={18} />}
            <span>{notice.text}</span>
          </div>
        )}

        {/* 1. OVERVIEW */}
        {activeTab === 'overview' && (
          <div className="space-y-8">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {[
                { label: 'Total Enquiries', value: overview.counts.total, tone: 'border-charcoal/20' },
                { label: 'New', value: overview.counts.new, tone: 'border-sky-300 bg-sky-50/70' },
                { label: 'Pending', value: overview.counts.pending, tone: 'border-amber-300 bg-amber-50/70' },
                { label: 'Confirmed', value: overview.counts.confirmed, tone: 'border-emerald-300 bg-emerald-50/70' },
                { label: 'Cancelled', value: overview.counts.cancelled, tone: 'border-red-300 bg-red-50/70' },
              ].map((stat) => (
                <div key={stat.label} className={`rounded-2xl border bg-white p-5 shadow-sm ${stat.tone}`}>
                  <div className="text-xs font-semibold uppercase tracking-[0.14em] text-muted">
                    {stat.label}
                  </div>
                  <div className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                    {stat.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-beige-deep bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between">
                <h2 className="font-serif text-2xl font-semibold">Recent Enquiries</h2>
                <button
                  type="button"
                  onClick={() => setActiveTab('enquiries')}
                  className="text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:underline"
                >
                  Manage All
                </button>
              </div>
              <div className="mt-4 overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="border-b border-beige-deep text-xs uppercase text-muted">
                    <tr>
                      <th className="py-3 pr-4">Ref</th>
                      <th className="py-3 pr-4">Customer</th>
                      <th className="py-3 pr-4">Event</th>
                      <th className="py-3 pr-4">Date</th>
                      <th className="py-3 pr-4">Guests</th>
                      <th className="py-3">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-beige">
                    {overview.recentEnquiries.map((item) => (
                      <tr key={item.id}>
                        <td className="py-3 pr-4 font-mono text-xs">{item.enquiry_code}</td>
                        <td className="py-3 pr-4 font-medium">{item.customer_name}</td>
                        <td className="py-3 pr-4">{item.event_type}</td>
                        <td className="py-3 pr-4">{item.event_date}</td>
                        <td className="py-3 pr-4">{item.guest_count}</td>
                        <td className="py-3">
                          <span
                            className={`rounded-full px-2.5 py-0.5 text-xs font-semibold capitalize ${
                              STATUS_BADGES[item.status] || 'bg-gray-100'
                            }`}
                          >
                            {item.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {overview.recentEnquiries.length === 0 && (
                      <tr>
                        <td colSpan={6} className="py-6 text-center text-muted">
                          No enquiries recorded yet.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* 2. ENQUIRIES */}
        {activeTab === 'enquiries' && (
          <div className="space-y-6">
            <div className="flex flex-col gap-3 rounded-2xl border border-beige-deep bg-white p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="relative flex-1 sm:max-w-sm">
                <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-muted" />
                <input
                  type="search"
                  placeholder="Search by name, phone, ref, or city..."
                  value={enquirySearch}
                  onChange={(e) => setEnquirySearch(e.target.value)}
                  className="w-full rounded-full border border-beige-deep py-2 pl-9 pr-4 text-sm focus:border-gold focus:outline-none"
                />
              </div>
              <div className="flex flex-wrap gap-2">
                {['all', 'new', 'pending', 'confirmed', 'cancelled'].map((st) => (
                  <button
                    key={st}
                    type="button"
                    onClick={() => setEnquiryStatusFilter(st)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold uppercase ${
                      enquiryStatusFilter === st
                        ? 'bg-forest text-gold-light'
                        : 'border border-beige-deep bg-ivory text-charcoal'
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            <div className="overflow-x-auto rounded-2xl border border-beige-deep bg-white shadow-sm">
              <table className="w-full text-left text-sm">
                <thead className="border-b border-beige-deep bg-beige/40 text-xs uppercase text-muted">
                  <tr>
                    <th className="p-4">Ref</th>
                    <th className="p-4">Customer</th>
                    <th className="p-4">Phone</th>
                    <th className="p-4">Event &amp; Date</th>
                    <th className="p-4">Guests</th>
                    <th className="p-4">Status</th>
                    <th className="p-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-beige">
                  {enquiries.map((enq) => (
                    <tr key={enq.id} className="hover:bg-beige/20">
                      <td className="p-4 font-mono text-xs">{enq.enquiry_code}</td>
                      <td className="p-4 font-medium">{enq.customer_name}</td>
                      <td className="p-4">{enq.phone}</td>
                      <td className="p-4">
                        <div>{enq.event_type}</div>
                        <div className="text-xs text-muted">
                          {enq.event_date} • {enq.event_location}
                        </div>
                      </td>
                      <td className="p-4">{enq.guest_count}</td>
                      <td className="p-4">
                        <select
                          aria-label={`Status for ${enq.customer_name}`}
                          value={enq.status}
                          onChange={(e) => handleEnquiryUpdate(enq.id, e.target.value, enq.admin_notes)}
                          className={`rounded-full border px-3 py-1 text-xs font-semibold capitalize ${
                            STATUS_BADGES[enq.status] || ''
                          }`}
                        >
                          <option value="new">new</option>
                          <option value="pending">pending</option>
                          <option value="confirmed">confirmed</option>
                          <option value="cancelled">cancelled</option>
                        </select>
                      </td>
                      <td className="p-4 text-right">
                        <div className="inline-flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => setSelectedEnquiry(enq)}
                            className="rounded-lg border border-beige-deep p-2 hover:border-gold"
                            title="View Details"
                          >
                            <Eye size={15} />
                          </button>
                          <button
                            type="button"
                            onClick={() => setDeleteTarget(enq)}
                            className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50"
                            title="Delete Enquiry"
                          >
                            <Trash2 size={15} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                  {enquiries.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-muted">
                        No enquiries match the current filter.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* 3. MENU ITEMS */}
        {activeTab === 'menu' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={saveMenuItem}
              className="space-y-4 rounded-2xl border border-beige-deep bg-white p-6 shadow-sm lg:col-span-4"
            >
              <h2 className="font-serif text-xl font-semibold">
                {menuForm.id ? 'Edit Menu Dish' : 'Add Menu Dish'}
              </h2>
              <input
                type="text"
                required
                placeholder="Dish name"
                value={menuForm.name}
                onChange={(e) => setMenuForm({ ...menuForm, name: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="Description"
                value={menuForm.description}
                onChange={(e) => setMenuForm({ ...menuForm, description: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <div className="grid grid-cols-2 gap-3">
                <select
                  value={menuForm.category}
                  onChange={(e) => setMenuForm({ ...menuForm, category: e.target.value })}
                  className="rounded-lg border border-beige-deep px-3 py-2.5 text-sm"
                >
                  {MENU_CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>
                      {cat}
                    </option>
                  ))}
                </select>
                <select
                  value={menuForm.dietary_type}
                  onChange={(e) => setMenuForm({ ...menuForm, dietary_type: e.target.value })}
                  className="rounded-lg border border-beige-deep px-3 py-2.5 text-sm"
                >
                  <option value="Veg">Veg</option>
                  <option value="Non-Veg">Non-Veg</option>
                </select>
              </div>
              <input
                type="text"
                placeholder="Image URL (e.g. /images/real-biryani.jpg)"
                value={menuForm.image_url}
                onChange={(e) => setMenuForm({ ...menuForm, image_url: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <label className="flex items-center gap-2 text-xs text-charcoal">
                <input
                  type="checkbox"
                  checked={Boolean(menuForm.is_sample)}
                  onChange={(e) => setMenuForm({ ...menuForm, is_sample: e.target.checked })}
                />
                <span>Mark as sample dish (uncheck for confirmed menu dish)</span>
              </label>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={busy}
                  className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase text-ivory"
                >
                  <Plus size={14} /> {menuForm.id ? 'Update Dish' : 'Add Dish'}
                </button>
                {menuForm.id && (
                  <button
                    type="button"
                    onClick={() =>
                      setMenuForm({
                        id: null,
                        name: '',
                        description: '',
                        category: MENU_CATEGORIES[0],
                        dietary_type: 'Veg',
                        image_url: '/images/real-biryani.jpg',
                        is_featured: false,
                        is_sample: false,
                        sort_order: 0,
                      })
                    }
                    className="rounded-full border border-beige-deep px-4 py-2.5 text-xs font-semibold"
                  >
                    Cancel
                  </button>
                )}
              </div>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {menuItems.map((item) => (
                <div
                  key={item.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-beige-deep bg-white p-4 shadow-sm"
                >
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-serif text-lg font-semibold">{item.name}</span>
                      <span className="rounded-full bg-beige px-2.5 py-0.5 text-[11px] font-medium">
                        {item.category}
                      </span>
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] font-semibold text-emerald-800">
                        {item.dietary_type}
                      </span>
                    </div>
                    <p className="mt-1 text-xs text-muted">{item.description}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() => setMenuForm(item)}
                      className="rounded-lg border border-beige-deep p-2 hover:border-gold"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteMenuItem(item.id)}
                      className="rounded-lg border border-red-200 p-2 text-red-700 hover:bg-red-50"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 4. GALLERY */}
        {activeTab === 'gallery' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={saveGalleryItem}
              className="space-y-4 rounded-2xl border border-beige-deep bg-white p-6 shadow-sm lg:col-span-4"
            >
              <h2 className="font-serif text-xl font-semibold">
                {galleryForm.id ? 'Edit Gallery Photo' : 'Add Gallery Photo'}
              </h2>
              <input
                type="text"
                required
                placeholder="Photo title"
                value={galleryForm.title}
                onChange={(e) => setGalleryForm({ ...galleryForm, title: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Caption"
                value={galleryForm.caption}
                onChange={(e) => setGalleryForm({ ...galleryForm, caption: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <select
                value={galleryForm.category}
                onChange={(e) => setGalleryForm({ ...galleryForm, category: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              >
                {GALLERY_CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
              <input
                type="text"
                required
                placeholder="Image URL (e.g. /images/event-buffet.jpg)"
                value={galleryForm.image_url}
                onChange={(e) => setGalleryForm({ ...galleryForm, image_url: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase text-ivory"
              >
                <Plus size={14} /> {galleryForm.id ? 'Update Photo' : 'Add Photo'}
              </button>
            </form>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
              {galleryItems.map((img) => (
                <div
                  key={img.id}
                  className="overflow-hidden rounded-xl border border-beige-deep bg-white shadow-sm"
                >
                  <img src={img.image_url} alt={img.title} className="aspect-[16/10] w-full object-cover" />
                  <div className="flex items-center justify-between gap-2 p-4">
                    <div>
                      <div className="text-[10px] font-semibold uppercase text-forest">
                        {img.category}
                      </div>
                      <div className="font-serif text-base font-semibold">{img.title}</div>
                    </div>
                    <div className="flex gap-1.5">
                      <button
                        type="button"
                        onClick={() => setGalleryForm(img)}
                        className="rounded-lg border border-beige-deep p-2"
                      >
                        <Pencil size={14} />
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteGalleryItem(img.id)}
                        className="rounded-lg border border-red-200 p-2 text-red-700"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 5. SERVICES */}
        {activeTab === 'services' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={saveServiceItem}
              className="space-y-4 rounded-2xl border border-beige-deep bg-white p-6 shadow-sm lg:col-span-4"
            >
              <h2 className="font-serif text-xl font-semibold">
                {serviceForm.id ? 'Edit Service' : 'Add Service'}
              </h2>
              <input
                type="text"
                required
                placeholder="Service title"
                value={serviceForm.title}
                onChange={(e) => setServiceForm({ ...serviceForm, title: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Subtitle"
                value={serviceForm.subtitle}
                onChange={(e) => setServiceForm({ ...serviceForm, subtitle: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="Description"
                value={serviceForm.description}
                onChange={(e) => setServiceForm({ ...serviceForm, description: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                placeholder="Highlights (one per line)"
                value={serviceForm.highlightsText}
                onChange={(e) => setServiceForm({ ...serviceForm, highlightsText: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Image URL"
                value={serviceForm.image_url}
                onChange={(e) => setServiceForm({ ...serviceForm, image_url: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase text-ivory"
              >
                <Plus size={14} /> {serviceForm.id ? 'Update Service' : 'Add Service'}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {serviceItems.map((svc) => (
                <div
                  key={svc.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-beige-deep bg-white p-4 shadow-sm"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase text-forest">
                      {svc.subtitle}
                    </div>
                    <div className="font-serif text-lg font-semibold">{svc.title}</div>
                    <p className="mt-1 text-xs text-muted">{svc.description}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setServiceForm({
                          ...svc,
                          highlightsText: (svc.highlights || []).join('\n'),
                        })
                      }
                      className="rounded-lg border border-beige-deep p-2"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteServiceItem(svc.id)}
                      className="rounded-lg border border-red-200 p-2 text-red-700"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 6. PACKAGES */}
        {activeTab === 'packages' && (
          <div className="grid gap-8 lg:grid-cols-12">
            <form
              onSubmit={savePackageItem}
              className="space-y-4 rounded-2xl border border-beige-deep bg-white p-6 shadow-sm lg:col-span-4"
            >
              <h2 className="font-serif text-xl font-semibold">
                {packageForm.id ? 'Edit Package' : 'Add Package'}
              </h2>
              <input
                type="text"
                required
                placeholder="Package name"
                value={packageForm.name}
                onChange={(e) => setPackageForm({ ...packageForm, name: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                required
                placeholder="Tagline"
                value={packageForm.tagline}
                onChange={(e) => setPackageForm({ ...packageForm, tagline: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <input
                type="text"
                placeholder="Ideal for..."
                value={packageForm.ideal_for}
                onChange={(e) => setPackageForm({ ...packageForm, ideal_for: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={3}
                required
                placeholder="Description"
                value={packageForm.description}
                onChange={(e) => setPackageForm({ ...packageForm, description: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <textarea
                rows={4}
                placeholder="Inclusions (one per line)"
                value={packageForm.inclusionsText}
                onChange={(e) => setPackageForm({ ...packageForm, inclusionsText: e.target.value })}
                className="w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
              <button
                type="submit"
                disabled={busy}
                className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase text-ivory"
              >
                <Plus size={14} /> {packageForm.id ? 'Update Package' : 'Add Package'}
              </button>
            </form>

            <div className="space-y-3 lg:col-span-8">
              {packageItems.map((pkg) => (
                <div
                  key={pkg.id}
                  className="flex items-start justify-between gap-4 rounded-xl border border-beige-deep bg-white p-5 shadow-sm"
                >
                  <div>
                    <div className="text-[11px] font-semibold uppercase text-forest">
                      {pkg.tagline}
                    </div>
                    <div className="font-serif text-xl font-semibold">{pkg.name}</div>
                    <p className="mt-1 text-xs text-muted">{pkg.description}</p>
                  </div>
                  <div className="flex shrink-0 gap-2">
                    <button
                      type="button"
                      onClick={() =>
                        setPackageForm({
                          ...pkg,
                          inclusionsText: (pkg.inclusions || []).join('\n'),
                        })
                      }
                      className="rounded-lg border border-beige-deep p-2"
                    >
                      <Pencil size={14} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deletePackageItem(pkg.id)}
                      className="rounded-lg border border-red-200 p-2 text-red-700"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* 7. BUSINESS INFO */}
        {activeTab === 'business' && (
          <form
            onSubmit={saveBusinessInfo}
            className="mx-auto max-w-3xl space-y-5 rounded-2xl border border-beige-deep bg-white p-7 shadow-sm"
          >
            <h2 className="font-serif text-2xl font-semibold">Business Information</h2>
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="text-xs font-semibold uppercase text-muted">Contact Person</label>
                <input
                  type="text"
                  value={bizForm.contact_person}
                  onChange={(e) => setBizForm({ ...bizForm, contact_person: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-muted">Phone Number</label>
                <input
                  type="text"
                  value={bizForm.phone}
                  onChange={(e) => setBizForm({ ...bizForm, phone: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-muted">WhatsApp Number</label>
                <input
                  type="text"
                  value={bizForm.whatsapp_number}
                  onChange={(e) => setBizForm({ ...bizForm, whatsapp_number: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
                />
              </div>
              <div>
                <label className="text-xs font-semibold uppercase text-muted">Instagram URL</label>
                <input
                  type="url"
                  value={bizForm.instagram_url}
                  onChange={(e) => setBizForm({ ...bizForm, instagram_url: e.target.value })}
                  className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-muted">
                Verified Address (Optional — enables Google Map on Contact page)
              </label>
              <input
                type="text"
                placeholder="Leave blank until verified address is confirmed"
                value={bizForm.verified_address}
                onChange={(e) => setBizForm({ ...bizForm, verified_address: e.target.value })}
                className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-muted">
                Google Maps Embed URL (https://www.google.com/maps/embed...)
              </label>
              <input
                type="url"
                placeholder="Optional verified Google Maps embed URL"
                value={bizForm.google_maps_embed_url}
                onChange={(e) => setBizForm({ ...bizForm, google_maps_embed_url: e.target.value })}
                className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-muted">About Story</label>
              <textarea
                rows={3}
                value={bizForm.about_story}
                onChange={(e) => setBizForm({ ...bizForm, about_story: e.target.value })}
                className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
            </div>

            <div>
              <label className="text-xs font-semibold uppercase text-muted">
                Chef Shravan Kumar Introduction
              </label>
              <textarea
                rows={3}
                value={bizForm.chef_bio}
                onChange={(e) => setBizForm({ ...bizForm, chef_bio: e.target.value })}
                className="mt-1 w-full rounded-lg border border-beige-deep px-3.5 py-2.5 text-sm"
              />
            </div>

            <button
              type="submit"
              disabled={busy}
              className="rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-ivory hover:bg-forest-deep"
            >
              Save Business Information
            </button>
          </form>
        )}
      </main>

      {/* Enquiry Details Modal */}
      {selectedEnquiry && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-xl rounded-2xl bg-white p-6 shadow-2xl">
            <div className="flex items-start justify-between">
              <div>
                <span className="font-mono text-xs text-forest">
                  {selectedEnquiry.enquiry_code}
                </span>
                <h3 className="font-serif text-2xl font-semibold">
                  {selectedEnquiry.customer_name}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedEnquiry(null)}
                className="rounded-full p-1.5 hover:bg-beige"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-4 grid gap-3 rounded-xl bg-beige/40 p-4 text-sm sm:grid-cols-2">
              <div><strong>Phone:</strong> {selectedEnquiry.phone}</div>
              <div><strong>Email:</strong> {selectedEnquiry.email || '—'}</div>
              <div><strong>Event:</strong> {selectedEnquiry.event_type}</div>
              <div><strong>Date:</strong> {selectedEnquiry.event_date}</div>
              <div><strong>Guests:</strong> {selectedEnquiry.guest_count}</div>
              <div><strong>Location:</strong> {selectedEnquiry.event_location}</div>
              <div><strong>Diet:</strong> {selectedEnquiry.diet_preference}</div>
              <div><strong>Budget:</strong> {selectedEnquiry.budget_range || '—'}</div>
            </div>

            {selectedEnquiry.additional_requirements && (
              <div className="mt-4 rounded-xl border border-beige-deep p-3.5 text-sm">
                <div className="text-xs font-semibold uppercase text-muted">Requirements</div>
                <p className="mt-1">{selectedEnquiry.additional_requirements}</p>
              </div>
            )}

            <div className="mt-4">
              <label className="text-xs font-semibold uppercase text-muted">Admin Notes</label>
              <textarea
                rows={2}
                value={selectedEnquiry.admin_notes || ''}
                onChange={(e) =>
                  setSelectedEnquiry({ ...selectedEnquiry, admin_notes: e.target.value })
                }
                className="mt-1 w-full rounded-lg border border-beige-deep p-2.5 text-sm"
              />
            </div>

            <div className="mt-5 flex flex-wrap justify-between gap-3">
              <a
                href={buildEnquiryWhatsAppUrl(
                  {
                    customerName: selectedEnquiry.customer_name,
                    phone: selectedEnquiry.phone,
                    email: selectedEnquiry.email,
                    eventType: selectedEnquiry.event_type,
                    eventDate: selectedEnquiry.event_date,
                    guestCount: selectedEnquiry.guest_count,
                    eventLocation: selectedEnquiry.event_location,
                    dietPreference: selectedEnquiry.diet_preference,
                    budgetRange: selectedEnquiry.budget_range,
                    packageInterest: selectedEnquiry.package_interest,
                    additionalRequirements: selectedEnquiry.additional_requirements,
                  },
                  selectedEnquiry.enquiry_code
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[#1f7a4c] px-4 py-2 text-xs font-semibold text-white"
              >
                <MessageCircle size={14} /> Message Customer
              </a>
              <button
                type="button"
                onClick={() =>
                  handleEnquiryUpdate(
                    selectedEnquiry.id,
                    selectedEnquiry.status,
                    selectedEnquiry.admin_notes
                  )
                }
                className="rounded-full bg-forest px-5 py-2 text-xs font-semibold uppercase text-ivory"
              >
                Save Notes
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Delete Confirmation Modal */}
      {deleteTarget && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4">
          <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-2xl">
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              Confirm Delete Enquiry
            </h3>
            <p className="mt-2 text-sm text-muted">
              Are you sure you want to permanently delete enquiry{' '}
              <strong>{deleteTarget.enquiry_code}</strong> from{' '}
              <strong>{deleteTarget.customer_name}</strong>?
            </p>
            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => setDeleteTarget(null)}
                className="rounded-full border border-beige-deep px-5 py-2 text-xs font-semibold"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={confirmDeleteEnquiry}
                className="rounded-full bg-red-600 px-5 py-2 text-xs font-semibold text-white hover:bg-red-700"
              >
                Delete Permanently
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
