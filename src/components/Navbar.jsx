import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowRight, Instagram, Menu, Phone, X } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const NAV_ITEMS = [
  { label: 'Home', to: '/' },
  { label: 'Our Story', to: '/about' },
  { label: 'Services', to: '/services' },
  { label: 'Menu', to: '/menu' },
  { label: 'Gallery', to: '/gallery' },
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

  useEffect(() => {
    if (!mobileOpen) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const solidHeader = !isHome || scrolled || mobileOpen;

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        solidHeader
          ? 'bg-forest/98 backdrop-blur-md border-b border-gold/25 py-3 shadow-md'
          : 'bg-gradient-to-b from-charcoal/80 via-charcoal/35 to-transparent py-4'
      }`}
    >
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Wordmark */}
        <Link
          to="/"
          className="group flex flex-col leading-tight text-ivory focus-visible:outline-2 focus-visible:outline-gold"
        >
          <span className="font-serif text-base font-semibold tracking-[0.06em] uppercase text-ivory sm:text-lg">
            {businessInfo.business_name}
          </span>
          <span className="text-[10px] font-medium uppercase tracking-[0.22em] text-gold-light">
            {businessInfo.tagline}
          </span>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Primary navigation">
          {NAV_ITEMS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `relative py-1.5 text-xs font-medium uppercase tracking-[0.16em] transition-colors after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:bg-gold after:transition-all after:duration-300 ${
                  isActive
                    ? 'text-gold-light after:w-full'
                    : 'text-ivory/85 hover:text-gold-light after:w-0 hover:after:w-full'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        {/* Right CTA */}
        <div className="hidden items-center gap-3 lg:flex">
          <Link
            to="/book"
            className="inline-flex items-center gap-2 rounded-sm border border-gold bg-gold px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light"
          >
            PLAN YOUR EVENT <ArrowRight size={14} />
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="flex h-11 w-11 items-center justify-center rounded-sm border border-gold/45 bg-forest/70 text-ivory transition hover:border-gold lg:hidden"
        >
          {mobileOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {/* Mobile Drawer */}
      <div
        className={`overflow-hidden transition-all duration-300 lg:hidden ${
          mobileOpen ? 'max-h-[480px] border-t border-gold/20 opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <div className="bg-forest px-4 pb-6 pt-4">
          <nav className="grid gap-1" aria-label="Mobile navigation">
            {NAV_ITEMS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  `flex min-h-[44px] items-center rounded-sm px-3 text-sm font-medium uppercase tracking-[0.14em] transition ${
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

          <div className="mt-4 grid gap-2.5 border-t border-gold/20 pt-4">
            <Link
              to="/book"
              onClick={() => setMobileOpen(false)}
              className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm bg-gold px-5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal"
            >
              PLAN YOUR EVENT <ArrowRight size={15} />
            </Link>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-gold/40 text-xs font-medium text-ivory"
              >
                <Phone size={14} className="text-gold" /> {businessInfo.phone}
              </a>
              <a
                href={businessInfo.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center justify-center gap-2 rounded-sm border border-gold/40 text-xs font-medium text-ivory"
              >
                <Instagram size={14} className="text-gold" /> Instagram
              </a>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
