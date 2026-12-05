import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Instagram, Menu, Phone, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
  { label: 'Packages', to: '/packages' },
  { label: 'Contact', to: '/contact' },
];

export default function Navbar() {
  const { businessInfo } = useContent();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-forest-deep/95 backdrop-blur-md border-b border-gold/20 py-3 shadow-lg'
          : 'bg-gradient-to-b from-charcoal/80 via-charcoal/40 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link to="/" className="flex items-center gap-3 text-ivory group shrink-0">
          <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/70 bg-forest/70 font-serif text-lg font-semibold text-gold transition-transform duration-300 group-hover:scale-105">
            SR
          </span>
          <span className="flex flex-col leading-tight">
            <span className="font-serif text-base sm:text-lg font-semibold tracking-wide text-ivory">
              {businessInfo.business_name}
            </span>
            <span className="text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-gold-light">
              Since {businessInfo.established_year} • VVIP Service
            </span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-6" aria-label="Main navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `text-xs font-medium uppercase tracking-[0.14em] transition-colors py-1.5 border-b-2 ${
                  isActive
                    ? 'border-gold text-gold-light'
                    : 'border-transparent text-ivory/85 hover:text-gold-light'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <a
            href={businessInfo.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Follow Chef Shravan Kumar on Instagram"
            className="flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 text-ivory/85 transition hover:border-gold hover:text-gold-light"
          >
            <Instagram size={16} />
          </a>
          <Link
            to="/book"
            className="inline-flex items-center gap-1.5 rounded-full bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-charcoal transition hover:bg-gold-light"
          >
            Book Now <ArrowUpRight size={15} />
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-charcoal/40 text-ivory lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-gold/20 bg-forest-deep/98 px-4 pb-6 pt-4 lg:hidden">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-lg px-3 text-sm font-medium tracking-wide transition ${
                    isActive
                      ? 'bg-gold/15 text-gold-light'
                      : 'text-ivory/90 hover:bg-white/5'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="mt-4 grid gap-2.5 border-t border-gold/15 pt-4">
            <Link
              to="/book"
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-gold px-5 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal"
            >
              Book Catering Enquiry <ArrowUpRight size={16} />
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold/35 text-xs font-medium text-ivory"
              >
                <Phone size={14} className="text-gold" /> Call Now
              </a>
              <a
                href={businessInfo.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-gold/35 text-xs font-medium text-ivory"
              >
                <Instagram size={14} className="text-gold" /> Instagram
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
