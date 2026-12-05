import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  Award,
  CalendarCheck,
  HeartHandshake,
  Instagram,
  MessageCircle,
  Phone,
  ShieldCheck,
  Sparkles,
  Utensils,
} from 'lucide-react';
import PageHead from '../components/PageHead';
import BookingForm from '../components/BookingForm';
import GalleryLightbox from '../components/GalleryLightbox';
import InstagramSection from '../components/InstagramSection';
import Reveal from '../components/Reveal';
import { useContent } from '../context/ContentContext';
import { MENU_CATEGORIES, WHY_CHOOSE_US } from '../data/cateringData';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

const PROMISE_ICONS = {
  utensils: Utensils,
  sparkles: Sparkles,
  calendar: CalendarCheck,
  shield: ShieldCheck,
  award: Award,
  heart: HeartHandshake,
};

export default function HomePage() {
  const { businessInfo, services, menuItems, galleryImages } = useContent();
  const [activeCategory, setActiveCategory] = useState('Vegetarian');

  const activeDishes = useMemo(
    () => menuItems.filter((item) => item.category === activeCategory),
    [menuItems, activeCategory]
  );

  return (
    <>
      <PageHead
        title="Authentic Taste · VVIP Service"
        description="Shree Rajasthan Caterers — Serving with pride since 1972. Every Celebration Deserves a Royal Feast."
      />

      {/* SECTION 01 — HERO / FIRST IMPRESSION */}
      <section className="relative flex min-h-screen items-center overflow-hidden bg-charcoal pt-24 pb-16">
        <img
          src="/images/live-counters.jpg"
          alt="Royal Rajasthani courtyard catering counter with marigold garlands and copper vessels"
          fetchPriority="high"
          className="hero-ken-burns absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-charcoal/90 via-charcoal/65 to-forest/45" />
        <div className="absolute inset-0 bg-gradient-to-t from-charcoal/85 via-transparent to-charcoal/40" />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-gold-light">
              SHREE RAJASTHAN CATERERS
            </p>
            <div className="mt-4 h-px w-16 bg-gold" />

            <h1 className="mt-6 font-serif text-4xl font-semibold leading-[1.08] tracking-tight text-ivory sm:text-6xl lg:text-[4.2rem]">
              Every Celebration Deserves <span className="text-gold">a Royal Feast.</span>
            </h1>

            <p className="mt-4 text-sm font-semibold uppercase tracking-[0.22em] text-gold-light sm:text-base">
              {businessInfo.tagline}
            </p>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-ivory/85 sm:text-lg">
              Creating memorable celebrations through exceptional food, thoughtful presentation and
              warm hospitality.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light"
              >
                PLAN YOUR EVENT <ArrowRight size={15} />
              </Link>
              <a
                href="#services"
                className="inline-flex items-center gap-2 rounded-sm border border-ivory/40 bg-charcoal/35 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:border-gold hover:text-gold-light"
              >
                EXPLORE OUR SERVICES
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 02 — BRAND STORY / OUR LEGACY */}
      <section className="bg-ivory py-20 lg:py-28">
        <Reveal>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="relative overflow-hidden rounded-sm border border-beige-deep bg-charcoal shadow-md">
                <img
                  src="/images/event-buffet.jpg"
                  alt="Signature Indian wedding buffet setup by Shree Rajasthan Caterers"
                  loading="lazy"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                01 — OUR LEGACY
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                A Legacy of <span className="text-gold-dark">Hospitality.</span>
              </h2>
              <div className="my-5 h-px w-16 bg-gold" />

              <p className="text-sm font-semibold uppercase tracking-[0.18em] text-forest">
                Serving with pride since {businessInfo.established_year}.
              </p>

              <p className="mt-4 text-base leading-relaxed text-muted">
                {businessInfo.about_story}
              </p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Rooted in authentic Rajasthani culinary craft and elevated by attentive VVIP
                service, our approach pairs balanced regional flavors with composed buffet
                presentation and genuine care for every guest.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-5">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-sm bg-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-forest-deep"
                >
                  Explore Our Story <ArrowRight size={15} />
                </Link>
                <a
                  href={businessInfo.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.15em] text-forest hover:text-gold-dark"
                >
                  <Instagram size={15} /> @chef_shravankumar
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 03 — OUR CATERING SERVICES */}
      <section id="services" className="bg-beige py-20 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                  02 — WHAT WE DO
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                  Exceptional Catering for <span className="text-gold-dark">Every Occasion.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
                From intimate gatherings to grand celebrations, every occasion deserves exceptional
                food and hospitality.
              </p>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((svc, index) => (
                <article
                  key={svc.id}
                  className={`group flex flex-col overflow-hidden rounded-sm border border-beige-deep bg-ivory transition duration-300 hover:border-gold ${
                    index === 0 ? 'sm:col-span-2 lg:col-span-2' : ''
                  }`}
                >
                  <div className="relative aspect-[16/10] overflow-hidden bg-charcoal">
                    <img
                      src={svc.image_url}
                      alt={svc.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                    />
                    <span className="absolute left-4 top-4 rounded-sm bg-forest/90 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                      {svc.subtitle || `0${index + 1}`}
                    </span>
                  </div>

                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-serif text-2xl font-medium text-charcoal">{svc.title}</h3>
                    <div className="my-3 h-px w-10 bg-gold transition-all duration-300 group-hover:w-20" />
                    <p className="flex-1 text-sm leading-relaxed text-muted">{svc.description}</p>

                    <div className="mt-5 flex items-center justify-between gap-4 border-t border-beige-deep pt-4">
                      <Link
                        to={`/services#${svc.slug}`}
                        className="text-xs font-semibold uppercase tracking-[0.15em] text-charcoal hover:text-gold-dark"
                      >
                        Discover More
                      </Link>
                      <Link
                        to={`/book?event=${encodeURIComponent(svc.title)}`}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest hover:text-gold-dark"
                      >
                        Enquire <ArrowRight size={14} />
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 04 — FOOD / INTERACTIVE MENU */}
      <section id="menu" className="bg-ivory py-20 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                  03 — THE CULINARY EXPERIENCE
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                  A Feast Worth <span className="text-gold-dark">Remembering.</span>
                </h2>
              </div>
              <p className="max-w-md text-sm leading-relaxed text-muted sm:text-base">
                Discover a selection of culinary experiences prepared for memorable celebrations.
              </p>
            </div>

            {/* Category Tabs */}
            <div
              className="mt-8 flex flex-wrap gap-2 border-b border-beige-deep pb-4"
              role="tablist"
              aria-label="Menu categories"
            >
              {MENU_CATEGORIES.map((category) => (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={activeCategory === category}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-sm px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                    activeCategory === category
                      ? 'bg-forest text-gold-light'
                      : 'border border-beige-deep bg-beige/55 text-charcoal hover:border-gold'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Sample Menu Notice */}
            <p className="mt-4 text-xs text-muted">
              Sample showcase selection (customisable per event; editable via Admin). Contact us to
              tailor your official event menu.
            </p>

            {/* Dish Cards */}
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {activeDishes.map((dish) => (
                <article
                  key={dish.id}
                  className="flex flex-col overflow-hidden rounded-sm border border-beige-deep bg-white transition duration-300 hover:border-gold"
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
                  <div className="flex flex-1 flex-col p-6">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-serif text-xl font-medium text-charcoal">{dish.name}</h3>
                      <span
                        className={`shrink-0 rounded-sm px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${
                          dish.dietary_type === 'Non-Veg'
                            ? 'bg-[#f4e9e4] text-[#7c2d12]'
                            : 'bg-[#e8efe9] text-forest'
                        }`}
                      >
                        {dish.dietary_type}
                      </span>
                    </div>
                    <p className="mt-2.5 flex-1 text-sm leading-relaxed text-muted">
                      {dish.description}
                    </p>
                  </div>
                </article>
              ))}
            </div>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                to="/book"
                className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light"
              >
                ENQUIRE ABOUT YOUR MENU <ArrowRight size={15} />
              </Link>
              <Link
                to="/menu"
                className="inline-flex items-center gap-2 rounded-sm border border-forest px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-forest transition hover:bg-forest hover:text-ivory"
              >
                View Full Menu Catalog
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 05 — WHY CHOOSE US */}
      <section className="bg-beige py-20 lg:py-24">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                04 — OUR PROMISE
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                More Than Catering. <span className="text-gold-dark">An Experience.</span>
              </h2>
            </div>

            <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {WHY_CHOOSE_US.map((item) => {
                const Icon = PROMISE_ICONS[item.icon] || Sparkles;
                return (
                  <div
                    key={item.title}
                    className="rounded-sm border border-beige-deep bg-ivory p-7 transition hover:border-gold"
                  >
                    <Icon size={22} className="text-gold-dark" strokeWidth={1.6} />
                    <h3 className="mt-4 font-serif text-xl font-medium text-charcoal">
                      {item.title}
                    </h3>
                    <div className="my-3 h-px w-10 bg-gold/60" />
                    <p className="text-sm leading-relaxed text-muted">{item.description}</p>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </section>

      {/* SECTION 06 — EVENT GALLERY */}
      <section id="gallery" className="bg-ivory py-20 lg:py-28">
        <Reveal>
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="mb-10 flex flex-col justify-between gap-4 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                  05 — MOMENTS WE CREATE
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                  A Glimpse Into Our <span className="text-gold-dark">Celebrations.</span>
                </h2>
              </div>
              <Link
                to="/gallery"
                className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.16em] text-forest hover:text-gold-dark"
              >
                Explore Full Gallery <ArrowRight size={15} />
              </Link>
            </div>

            <GalleryLightbox images={galleryImages} />
          </div>
        </Reveal>
      </section>

      {/* Instagram Showcase */}
      <InstagramSection />

      {/* SECTION 07 — PREMIUM CALL TO ACTION */}
      <section className="jaali-hairline relative overflow-hidden bg-forest py-20 text-ivory lg:py-24">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <div className="mx-auto mb-5 h-px w-20 bg-gold" />
          <h2 className="font-serif text-3xl font-semibold text-ivory sm:text-5xl">
            Let&apos;s Plan Your <span className="text-gold">Celebration.</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-ivory/85 sm:text-lg">
            Tell us about your occasion, and let&apos;s create a memorable culinary experience for
            your guests.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href={buildGeneralWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-gold px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light"
            >
              WHATSAPP ENQUIRY <ArrowRight size={15} />
            </a>
            <a
              href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
              className="inline-flex items-center gap-2 rounded-sm border border-gold/50 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-white/5"
            >
              <Phone size={14} className="text-gold" /> {businessInfo.phone}
            </a>
          </div>
          <div className="mx-auto mt-10 h-px w-20 bg-gold/60" />
        </div>
      </section>

      {/* SECTION 08 — CONTACT / ENQUIRY FORM */}
      <section id="enquiry" className="bg-beige py-20 lg:py-28">
        <Reveal>
          <div className="mx-auto grid max-w-7xl gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-5">
              <span className="text-xs font-semibold uppercase tracking-[0.24em] text-forest">
                06 — ENQUIRIES
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-5xl">
                Let&apos;s Plan Something <span className="text-gold-dark">Extraordinary.</span>
              </h2>
              <div className="my-5 h-px w-16 bg-gold" />
              <p className="text-base leading-relaxed text-muted">
                Share your celebration date, estimated guest count, and event location. You can
                submit via our enquiry form or send your brief directly on WhatsApp.
              </p>

              <div className="mt-8 space-y-4 rounded-sm border border-beige-deep bg-ivory p-6">
                <a
                  href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 text-sm font-medium text-charcoal hover:text-forest"
                >
                  <Phone size={18} className="text-gold-dark" />
                  <span>{businessInfo.phone}</span>
                </a>
                <a
                  href={buildGeneralWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-medium text-charcoal hover:text-forest"
                >
                  <MessageCircle size={18} className="text-gold-dark" />
                  <span>WhatsApp Enquiry (+91 87339 19893)</span>
                </a>
                <a
                  href={businessInfo.instagram_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm font-medium text-charcoal hover:text-forest"
                >
                  <Instagram size={18} className="text-gold-dark" />
                  <span>@chef_shravankumar</span>
                </a>
              </div>
            </div>

            <div className="lg:col-span-7">
              <BookingForm />
            </div>
          </div>
        </Reveal>
      </section>
    </>
  );
}
