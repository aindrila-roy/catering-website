import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  Award,
  Check,
  ChefHat,
  Instagram,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import BookingForm from '../components/BookingForm';
import GalleryLightbox from '../components/GalleryLightbox';
import InstagramSection from '../components/InstagramSection';
import { useContent } from '../context/ContentContext';
import { MENU_CATEGORIES } from '../data/cateringData';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export default function HomePage() {
  const { businessInfo, services, menuItems, galleryImages, packages } = useContent();
  const [activeCategory, setActiveCategory] = useState(MENU_CATEGORIES[0]);

  const featuredServices = useMemo(() => {
    const featured = services.filter((s) => s.is_featured);
    return (featured.length ? featured : services).slice(0, 4);
  }, [services]);

  const activeDishes = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory).slice(0, 4),
    [menuItems, activeCategory]
  );

  return (
    <>
      <PageHead
        title="Authentic Taste • VVIP Service Since 1972"
        description="Shree Rajasthan Caterers — Serving delicious memories since 1972. Premium catering for weddings, receptions, corporate events, and private celebrations."
      />

      {/* 1. Cinematic Full-Screen Hero */}
      <section className="relative flex min-h-[92vh] items-end overflow-hidden bg-charcoal pt-28 pb-16 sm:items-center sm:py-28">
        <img
          src="/images/live-counters.jpg"
          alt="Shree Rajasthan Caterers courtyard live culinary counter with marigold garlands and copper vessels"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/95 via-charcoal/75 to-forest-deep/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/90 via-transparent to-charcoal/50" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl animate-fade-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-gold/40 bg-forest-deep/75 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light backdrop-blur-sm">
              <Sparkles size={13} /> Serving Delicious Memories Since {businessInfo.established_year}
            </div>

            <h1 className="mt-5 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-[4.25rem]">
              {businessInfo.business_name}
            </h1>

            <p className="mt-3 font-serif text-xl italic text-gold-light sm:text-2xl">
              {businessInfo.tagline}
            </p>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              {businessInfo.about_story}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal shadow-lg transition hover:bg-gold-light"
              >
                Book Now <ArrowUpRight size={16} />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-full border border-ivory/35 bg-charcoal/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory backdrop-blur-sm transition hover:border-gold hover:text-gold-light"
              >
                Explore Menu
              </Link>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-emerald-400/40 bg-[#1f7a4c]/85 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#19643e]"
              >
                <MessageCircle size={15} /> WhatsApp
              </a>
            </div>

            <div className="mt-10 grid max-w-xl grid-cols-2 gap-4 border-t border-white/15 pt-6 sm:grid-cols-3">
              <div>
                <div className="font-serif text-2xl font-semibold text-gold-light">Since 1972</div>
                <div className="text-xs text-ivory/75">Over Five Decades of Heritage</div>
              </div>
              <div>
                <div className="font-serif text-2xl font-semibold text-gold-light">VVIP Service</div>
                <div className="text-xs text-ivory/75">Attentive Uniformed Hospitality</div>
              </div>
              <div className="col-span-2 sm:col-span-1">
                <div className="font-serif text-2xl font-semibold text-gold-light">Veg &amp; Non-Veg</div>
                <div className="text-xs text-ivory/75">Dedicated Preparation Care</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Business Introduction & Trust Pillars */}
      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="overflow-hidden rounded-2xl border border-beige-deep shadow-md">
                <img
                  src="/images/real-biryani.jpg"
                  alt="Copper Indian thali spread served by Shree Rajasthan Caterers"
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
              <div className="mt-8 overflow-hidden rounded-2xl border border-beige-deep shadow-md">
                <img
                  src="/images/artisan-sweets.jpg"
                  alt="Traditional Indian mithai platter with saffron halwa and gulab jamun"
                  loading="lazy"
                  className="aspect-[4/5] h-full w-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
              Trusted Since {businessInfo.established_year}
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-charcoal sm:text-4xl">
              Royal Rajasthani Hospitality Built on Authentic Taste
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">
              For generations, families and corporate hosts have trusted{' '}
              <strong className="font-semibold text-charcoal">{businessInfo.business_name}</strong>{' '}
              to look after every detail of their celebration table—from heirloom Rajasthani
              recipes to crisp live counters and disciplined VVIP service.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-xl border border-beige-deep bg-beige/60 p-4">
                <Award size={20} className="text-gold-dark" />
                <h3 className="mt-2.5 font-serif text-lg font-semibold text-charcoal">
                  Legacy Since 1972
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Decades of time-tested recipes and disciplined event execution across celebrations
                  large and intimate.
                </p>
              </div>
              <div className="rounded-xl border border-beige-deep bg-beige/60 p-4">
                <ShieldCheck size={20} className="text-gold-dark" />
                <h3 className="mt-2.5 font-serif text-lg font-semibold text-charcoal">
                  VVIP Service Standards
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">
                  Hygienic preparation, thoughtful buffet flow, and warm uniformed stewards led
                  personally.
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition hover:bg-forest-deep"
              >
                Read Our Story <ArrowRight size={15} />
              </Link>
              <a
                href={businessInfo.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-forest hover:text-gold-dark"
              >
                <Instagram size={16} /> Meet @chef_shravankumar
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Featured Services */}
      <section className="royal-jaali-bg bg-forest-deep py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
                Our Catering Services
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
                Curated Dining for Every Occasion
              </h2>
            </div>
            <Link
              to="/services"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-gold-light hover:underline"
            >
              View All 8 Services <ArrowRight size={15} />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {featuredServices.map((svc) => (
              <article
                key={svc.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-gold/25 bg-charcoal/55 transition duration-300 hover:-translate-y-1 hover:border-gold/60"
              >
                <div className="aspect-[16/10] overflow-hidden bg-charcoal">
                  <img
                    src={svc.image_url}
                    alt={svc.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold">
                    {svc.subtitle}
                  </span>
                  <h3 className="mt-1.5 font-serif text-xl font-semibold text-ivory">
                    {svc.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-ivory/75">
                    {svc.description}
                  </p>
                  <Link
                    to={`/book?event=${encodeURIComponent(svc.title)}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light hover:text-gold"
                  >
                    Enquire Now <ArrowUpRight size={14} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Interactive Culinary Menu Preview */}
      <section className="bg-beige/65 py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                <UtensilsCrossed size={14} className="text-gold-dark" />
                Culinary Showcase
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Authentic Veg, Non-Veg &amp; Rajasthani Menus
              </h2>
            </div>
            <Link
              to="/menu"
              className="inline-flex items-center gap-2 rounded-full border border-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition hover:bg-forest hover:text-ivory"
            >
              Browse Full Menu <ArrowRight size={14} />
            </Link>
          </div>

          {/* Category Tabs */}
          <div className="mt-8 flex flex-wrap gap-2">
            {MENU_CATEGORIES.map((category) => (
              <button
                key={category}
                type="button"
                onClick={() => setActiveCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                  activeCategory === category
                    ? 'bg-forest text-gold-light shadow-sm'
                    : 'border border-beige-deep bg-ivory text-charcoal hover:border-gold'
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {activeDishes.length > 0 ? (
              activeDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="flex flex-col overflow-hidden rounded-2xl border border-beige-deep bg-ivory shadow-sm transition hover:border-gold"
                >
                  {dish.image_url && (
                    <div className="aspect-[16/10] overflow-hidden bg-charcoal">
                      <img
                        src={dish.image_url}
                        alt={dish.name}
                        loading="lazy"
                        className="h-full w-full object-cover"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-lg font-semibold text-charcoal">{dish.name}</h3>
                      <span
                        className={`shrink-0 rounded-full px-2.5 py-0.5 text-[10px] font-semibold uppercase ${
                          dish.dietary_type === 'Non-Veg'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-emerald-100 text-emerald-800'
                        }`}
                      >
                        {dish.dietary_type}
                      </span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-muted">{dish.description}</p>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-span-full rounded-2xl border border-beige-deep bg-ivory p-8 text-center text-sm text-muted">
                Custom dishes in {activeCategory} are tailored on request.{' '}
                <Link to="/menu" className="font-semibold text-forest underline">
                  Explore all categories
                </Link>
                .
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 5. Gallery Preview */}
      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                Real Catering Photography
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                Buffets, Thalis &amp; Live Stations
              </h2>
            </div>
            <Link
              to="/gallery"
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-forest hover:text-gold-dark"
            >
              Open Full Gallery <ArrowRight size={15} />
            </Link>
          </div>

          <GalleryLightbox images={galleryImages} limit={4} />
        </div>
      </section>

      {/* 6. Customisable Packages Preview */}
      <section className="bg-charcoal py-20 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Tailored Quotations
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-ivory sm:text-4xl">
              Bespoke Catering Packages
            </h2>
            <p className="mx-auto mt-3 max-w-2xl text-sm text-ivory/75 sm:text-base">
              Every celebration has a unique guest count, menu selection, and venue format. Request
              a personalised quotation built around your exact requirements.
            </p>
          </div>

          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-7 ${
                  idx === 1
                    ? 'border-gold bg-forest-deep/85 shadow-xl'
                    : 'border-gold/25 bg-charcoal-soft'
                }`}
              >
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {pkg.tagline}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-semibold text-ivory">{pkg.name}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ivory/75">{pkg.description}</p>
                <ul className="mt-5 flex-1 space-y-2.5 border-t border-white/10 pt-5 text-sm text-ivory/85">
                  {(pkg.inclusions || []).map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check size={16} className="mt-0.5 shrink-0 text-gold" />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to={`/book?package=${encodeURIComponent(pkg.name)}`}
                  className="mt-7 inline-flex items-center justify-center gap-2 rounded-full bg-gold px-5 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-charcoal transition hover:bg-gold-light"
                >
                  Request Customised Quotation <ArrowUpRight size={15} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Official Instagram Section */}
      <InstagramSection />

      {/* 8. Direct Booking & Enquiry Section */}
      <section id="book-enquiry" className="bg-forest py-20 text-ivory">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-5">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
              Plan Your Celebration
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold leading-tight text-ivory sm:text-4xl">
              Reserve Shree Rajasthan Caterers for Your Event
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ivory/80 sm:text-base">
              Share your event date, guest count, and preferred cuisine style. Every enquiry is
              logged with a unique reference ID and can also be sent directly to Vaishnav Shubham on
              WhatsApp.
            </p>

            <div className="mt-8 space-y-4 rounded-2xl border border-gold/30 bg-forest-deep/75 p-6">
              <div className="flex items-center gap-3">
                <ChefHat size={20} className="text-gold-light" />
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-gold-light">
                    Direct Coordinator
                  </div>
                  <div className="font-medium text-ivory">{businessInfo.contact_person}</div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Phone size={20} className="text-gold-light" />
                <div>
                  <div className="text-xs uppercase tracking-[0.16em] text-gold-light">
                    Phone &amp; WhatsApp
                  </div>
                  <a
                    href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                    className="font-medium text-ivory hover:text-gold-light"
                  >
                    {businessInfo.phone}
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
