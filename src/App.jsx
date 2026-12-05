import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowUpRight,
  Check,
  MapPin,
  Menu,
  Sparkles,
  UtensilsCrossed,
  X,
} from 'lucide-react';
import {
  BRAND,
  EVENT_TYPES,
  MENU_CATEGORIES,
  MILESTONE_CARDS,
  QUOTE_PACKAGES,
} from './data/cateringData';

function AnimatedCounter({ target, suffix, duration = 900 }) {
  const [count, setCount] = useState(0);
  const [hasRun, setHasRun] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el || hasRun) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setHasRun(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [hasRun]);

  useEffect(() => {
    if (!hasRun) return;
    let rafId;
    const start = performance.now();

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        rafId = requestAnimationFrame(tick);
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [hasRun, target, duration]);

  return (
    <span ref={ref} style={{ fontVariantNumeric: 'tabular-nums' }}>
      {count.toLocaleString('en-US')}
      {suffix}
    </span>
  );
}

export default function App() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeMenuId, setActiveMenuId] = useState(MENU_CATEGORIES[0].id);

  // Inquiry form state
  const [eventType, setEventType] = useState('Wedding or Reception');
  const [cuisinePref, setCuisinePref] = useState('Both Veg & Non-Veg');
  const [guestCount, setGuestCount] = useState(250);
  const [selectedPkgId, setSelectedPkgId] = useState('signature');
  const [extraCounters, setExtraCounters] = useState(2);
  const [eventDate, setEventDate] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientPhone, setClientPhone] = useState('');
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 48);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activeCategory = useMemo(
    () => MENU_CATEGORIES.find((cat) => cat.id === activeMenuId) || MENU_CATEGORIES[0],
    [activeMenuId]
  );

  const handleQuoteSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const getDietClass = (type) => {
    if (type === 'Non-Veg') return 'diet-pill--nonveg';
    if (type === 'Both') return 'diet-pill--both';
    return 'diet-pill--veg';
  };

  return (
    <div id="top">
      {/* Navigation */}
      <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
        <div className="container site-header__inner">
          <a href="#top" className="brand-mark">
            <span className="brand-mark__crest">{BRAND.crest}</span>
            <span className="brand-mark__text">
              <span className="brand-mark__name">{BRAND.name}</span>
              <span className="brand-mark__sub">Since 1998 • Veg &amp; Non-Veg</span>
            </span>
          </a>

          <nav className="nav-links" aria-label="Primary Navigation">
            <a href="#top">Home</a>
            <a href="#heritage">About</a>
            <a href="#events">Services</a>
            <a href="#menus">Menu</a>
            <a href="#gallery">Gallery</a>
            <a href="#contact">Contact</a>
          </nav>

          <a href="#quote" className="btn btn--brass header-cta">
            Book Now <ArrowUpRight size={16} />
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            aria-label="Toggle navigation"
            onClick={() => setMobileMenuOpen((v) => !v)}
          >
            {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>

        {mobileMenuOpen && (
          <div
            style={{
              background: '#141210',
              color: '#f8f5ee',
              padding: '1.5rem',
              marginTop: '0.75rem',
              borderTop: '1px solid rgba(248,245,238,0.12)',
              display: 'grid',
              gap: '1rem',
            }}
          >
            {[
              ['Home', '#top'],
              ['About', '#heritage'],
              ['Services', '#events'],
              ['Menu', '#menus'],
              ['Gallery', '#gallery'],
              ['Contact', '#contact'],
            ].map(([label, href]) => (
              <a
                key={href}
                href={href}
                onClick={() => setMobileMenuOpen(false)}
                style={{ fontSize: '1.05rem', fontWeight: 500 }}
              >
                {label}
              </a>
            ))}
          </div>
        )}
      </header>

      {/* Hero */}
      <section className="hero">
        <div className="hero__media">
          <img
            src="/images/real-buffet.jpg"
            alt="Aurelia Catering buffet with freshly cooked vegetarian and non-vegetarian dishes"
          />
          <div className="hero__scrim" />
        </div>

        <div className="container">
          <div className="hero__content">
            <span className="eyebrow eyebrow--light">
              Since 1998 • Vegetarian &amp; Non-Vegetarian
            </span>
            <h1 className="display-title hero__title">
              Great Food, Served With <em>Heart.</em>
            </h1>
            <p className="hero__lead">
              For nearly thirty years, {BRAND.name} has been part of life’s happiest tables—cooking
              fresh vegetarian and non-vegetarian meals from scratch and looking after your guests
              like family.
            </p>
            <div className="hero__actions">
              <a href="#quote" className="btn btn--brass">
                Book Now <ArrowUpRight size={17} />
              </a>
              <a href="#menus" className="btn btn--ghost-light">
                See Our Menu
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Visual Milestones with Oval Stamp */}
      <section className="milestones-strip" aria-label="Key Milestones">
        <div className="container milestones-grid">
          {MILESTONE_CARDS.map((card) => (
            <div key={card.title} className="milestone-photo-card">
              <img src={card.image} alt={card.alt} loading="lazy" />
              <div className="milestone-photo-card__scrim">
                <div className="oval-stamp">
                  <span className="oval-stamp__value">
                    <AnimatedCounter target={card.target} suffix={card.suffix} />
                  </span>
                  <span className="oval-stamp__title">{card.title}</span>
                  <span className="oval-stamp__sub">{card.subtitle}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Services / Event Types */}
      <section id="events" className="section section--dark">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow eyebrow--light">How We Serve You</span>
              <h2 className="display-title section-header__title">
                Food for Every Kind of Gathering
              </h2>
            </div>
            <p className="section-header__desc">
              Whether you’re hosting fifty people at home or a thousand guests in a hall, we bring
              fresh veg and non-veg menus and a calm, caring team.
            </p>
          </div>

          <div className="events-grid">
            {EVENT_TYPES.map((evt) => (
              <article key={evt.id} className="event-card">
                <div className="event-card__media">
                  <img src={evt.image} alt={evt.title} loading="lazy" />
                </div>
                <div className="event-card__body">
                  <span className="event-card__sub">{evt.subtitle}</span>
                  <h3 className="event-card__title">{evt.title}</h3>
                  <p className="event-card__desc">{evt.description}</p>
                  <div className="event-card__tags">
                    {evt.highlights.map((item) => (
                      <span key={item} className="pill-tag">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3D Interactive Menu Explorer */}
      <section id="menus" className="section section--sand">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Our Kitchen</span>
              <h2 className="display-title section-header__title">
                Fresh Veg &amp; Non-Veg Menus
              </h2>
            </div>
            <p className="section-header__desc">
              Pick a category below to browse the dishes our guests love most—cooked fresh for your
              event.
            </p>
          </div>

          <div className="menu-3d-tabs" role="tablist" aria-label="Menu Categories">
            {MENU_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={activeMenuId === cat.id}
                className={`menu-3d-tab ${activeMenuId === cat.id ? 'active' : ''}`}
                onClick={() => setActiveMenuId(cat.id)}
              >
                <span className="menu-3d-tab__tag">{cat.tag}</span>
                <span className="menu-3d-tab__name">{cat.name}</span>
              </button>
            ))}
          </div>

          <div className="menu-3d-stage" role="tabpanel">
            <div className="menu-3d-visual">
              <div className="menu-3d-photo-frame">
                <img src={activeCategory.image} alt={activeCategory.name} />
              </div>

              <div className="menu-panel__intro">
                <span className="menu-panel__badge">{activeCategory.tag}</span>
                <h3>{activeCategory.name}</h3>
                <p>{activeCategory.description}</p>
                <a href="#quote" className="btn btn--primary">
                  Add to Your Menu <UtensilsCrossed size={16} />
                </a>
              </div>
            </div>

            <div className="menu-3d-items">
              {activeCategory.items.map((item) => (
                <div key={item.name} className="menu-3d-card">
                  <div className="menu-3d-card__top">
                    <div className="menu-item__name">{item.name}</div>
                    <span className={`diet-pill ${getDietClass(item.type)}`}>{item.type}</span>
                  </div>
                  <div className="menu-item__note">{item.note}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* About / Our Story */}
      <section id="heritage" className="section">
        <div className="container heritage-split">
          <div className="heritage-media">
            <img
              src="/images/buf-3.jpg"
              alt="Guests enjoying freshly served food at an Aurelia Catering buffet"
              loading="lazy"
            />
          </div>

          <div>
            <span className="eyebrow">Our Story • Since 1998</span>
            <h2 className="display-title section-header__title" style={{ maxWidth: '18ch' }}>
              Nearly Thirty Years of Cooking for People We Care About
            </h2>
            <p style={{ color: 'var(--ink-muted)', marginTop: '1.25rem', fontSize: '1.02rem' }}>
              We started {BRAND.name} in 1998 with one simple promise: cook honest, delicious food
              and look after every guest with genuine warmth. Today, our cooks and servers still
              treat every wedding, birthday, and family dinner as if we were hosting in our own
              home.
            </p>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section id="gallery" className="section section--sand">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow">Gallery</span>
              <h2 className="display-title section-header__title">
                From Our Kitchen to Your Table
              </h2>
            </div>
          </div>

          <div className="gallery-grid">
            {[
              { src: '/images/gal-3.jpg', alt: 'Guests enjoying freshly served catering buffet' },
              { src: '/images/gal-2.jpg', alt: 'Hosts and guests sharing food at a catering table' },
              { src: '/images/gallery-people-4.jpg', alt: 'Family enjoying a warm meal together' },
              { src: '/images/gal-4.jpg', alt: 'Guests dining at an evening catering buffet' },
            ].map((photo) => (
              <div key={photo.src} className="gallery-item">
                <img src={photo.src} alt={photo.alt} loading="lazy" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Book / Plan Your Menu */}
      <section id="quote" className="section section--leaf">
        <div className="container">
          <div className="section-header">
            <div>
              <span className="eyebrow eyebrow--light">Get in Touch</span>
              <h2 className="display-title section-header__title">Plan Your Menu With Us</h2>
            </div>
            <p className="section-header__desc">
              Tell us a little about your event and what kind of veg or non-veg food you have in
              mind. We’ll get back to you with menu ideas and a tasting invite.
            </p>
          </div>

          <form className="builder-form" onSubmit={handleQuoteSubmit}>
            <div className="form-row">
              <div className="field">
                <label htmlFor="eventType">Type of Event</label>
                <select
                  id="eventType"
                  value={eventType}
                  onChange={(e) => setEventType(e.target.value)}
                >
                  <option>Wedding or Reception</option>
                  <option>Milestone Anniversary</option>
                  <option>Engagement / Baby Shower</option>
                  <option>Housewarming / Birthday</option>
                  <option>Office / Team Gathering</option>
                </select>
              </div>

              <div className="field">
                <label htmlFor="cuisinePref">Menu Preference</label>
                <select
                  id="cuisinePref"
                  value={cuisinePref}
                  onChange={(e) => setCuisinePref(e.target.value)}
                >
                  <option>Both Veg &amp; Non-Veg</option>
                  <option>Pure Vegetarian</option>
                  <option>Non-Veg Specialty Spread</option>
                </select>
              </div>
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="guestCount">Approximate Guests</label>
                <input
                  id="guestCount"
                  type="number"
                  min="25"
                  max="10000"
                  step="25"
                  value={guestCount}
                  onChange={(e) => setGuestCount(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="eventDate">Event Date</label>
                <input
                  id="eventDate"
                  type="date"
                  value={eventDate}
                  onChange={(e) => setEventDate(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label>Meal Style</label>
              <div className="package-options">
                {QUOTE_PACKAGES.map((pkg) => (
                  <button
                    key={pkg.id}
                    type="button"
                    className={`pkg-option ${selectedPkgId === pkg.id ? 'selected' : ''}`}
                    onClick={() => setSelectedPkgId(pkg.id)}
                  >
                    <div className="pkg-option__name">{pkg.label}</div>
                    <div className="pkg-option__note">{pkg.note}</div>
                  </button>
                ))}
              </div>
            </div>

            <div className="field">
              <label htmlFor="extraCounters">
                Live Food Counters ({extraCounters} Stations)
              </label>
              <input
                id="extraCounters"
                type="range"
                min="0"
                max="8"
                value={extraCounters}
                onChange={(e) => setExtraCounters(Number(e.target.value))}
                style={{ padding: '0.5rem 0', accentColor: '#c89b3c' }}
              />
            </div>

            <div className="form-row">
              <div className="field">
                <label htmlFor="clientName">Your Name</label>
                <input
                  id="clientName"
                  type="text"
                  required
                  placeholder="Your full name"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                />
              </div>

              <div className="field">
                <label htmlFor="clientPhone">Phone / WhatsApp</label>
                <input
                  id="clientPhone"
                  type="tel"
                  required
                  placeholder="+91 98409 35064"
                  value={clientPhone}
                  onChange={(e) => setClientPhone(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn--brass" style={{ width: '100%' }}>
              {submitted ? (
                <>
                  <Check size={18} /> Thanks! We Received Your Note — We’ll Call Soon
                </>
              ) : (
                <>
                  Send Inquiry <Sparkles size={17} />
                </>
              )}
            </button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer id="contact" className="site-footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="brand-mark" style={{ marginBottom: '1rem' }}>
                <span className="brand-mark__crest">{BRAND.crest}</span>
                <span className="brand-mark__text">
                  <span className="brand-mark__name">{BRAND.name}</span>
                  <span className="brand-mark__sub">Since {BRAND.established} • Veg &amp; Non-Veg</span>
                </span>
              </div>
              <p style={{ color: 'rgba(248,245,238,0.72)', maxWidth: '38ch', fontSize: '0.92rem' }}>
                Fresh vegetarian and non-vegetarian catering made with care for weddings, family
                milestones, and team gatherings.
              </p>
            </div>

            <div>
              <div className="footer-heading">Kitchen &amp; Tasting Room</div>
              <p
                style={{
                  display: 'flex',
                  gap: '0.6rem',
                  color: 'rgba(248,245,238,0.78)',
                  fontSize: '0.9rem',
                }}
              >
                <MapPin size={18} style={{ flexShrink: 0, marginTop: '3px', color: '#c89b3c' }} />
                <span>{BRAND.address}</span>
              </p>
            </div>

            <div>
              <div className="footer-heading">Call or Email</div>
              <div style={{ display: 'grid', gap: '0.5rem', fontSize: '0.92rem' }}>
                {BRAND.phones.map((phone) => (
                  <a key={phone} href={`tel:${phone.replace(/\s+/g, '')}`}>
                    {phone}
                  </a>
                ))}
                <a href={`mailto:${BRAND.email}`} style={{ color: '#c89b3c' }}>
                  {BRAND.email}
                </a>
              </div>
            </div>
          </div>

          <div className="footer-bottom">
            <span>© {new Date().getFullYear()} {BRAND.name}. All rights reserved.</span>
            <span>Veg &amp; Non-Veg Catering • Made With Care</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
