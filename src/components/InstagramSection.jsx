import { ArrowUpRight, Instagram, Sparkles } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const SHOWCASE_PHOTOS = [
  {
    src: '/images/live-counters.jpg',
    alt: 'Royal courtyard live chaat and mocktails counter by Shree Rajasthan Caterers',
    label: 'Live Culinary Counters',
  },
  {
    src: '/images/event-buffet.jpg',
    alt: 'Brass chafing dishes and luxury Indian wedding buffet spread',
    label: 'VVIP Buffet Styling',
  },
  {
    src: '/images/real-biryani.jpg',
    alt: 'Traditional hammered copper Indian royal thali presentation',
    label: 'Royal Thali Heritage',
  },
  {
    src: '/images/artisan-sweets.jpg',
    alt: 'Traditional Indian sweets including saffron halwa and gulab jamun on copper plate',
    label: 'Artisan Mithai',
  },
];

export default function InstagramSection() {
  const { businessInfo } = useContent();

  return (
    <section className="border-y border-beige-deep bg-beige/70 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest">
              <Instagram size={15} className="text-gold-dark" />
              Official Instagram
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Chef Shravan Kumar on Instagram
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
              Explore our catering presentations, live counters, and royal celebration spreads via
              Chef Shravan Kumar&apos;s official Instagram profile.
            </p>
          </div>

          <a
            href={businessInfo.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-forest-deep"
          >
            <Instagram size={16} className="text-gold-light" />
            Follow @chef_shravankumar
            <ArrowUpRight size={15} />
          </a>
        </div>

        {/* Profile Highlight Card */}
        <div className="mt-10 rounded-2xl border border-gold/30 bg-ivory p-6 shadow-sm sm:p-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-4">
              <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-gradient-to-tr from-gold-dark via-gold to-gold-light p-0.5">
                <div className="flex h-full w-full items-center justify-center rounded-full bg-forest font-serif text-xl font-semibold text-gold-light">
                  SK
                </div>
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="font-serif text-xl font-semibold text-charcoal">
                    Chef Shravan Kumar
                  </h3>
                  <span className="inline-flex items-center gap-1 rounded-full bg-forest/10 px-2.5 py-0.5 text-[11px] font-semibold text-forest">
                    <Sparkles size={11} /> @chef_shravankumar
                  </span>
                </div>
                <p className="mt-1 text-sm text-muted">
                  {businessInfo.business_name} • {businessInfo.tagline} • Since{' '}
                  {businessInfo.established_year}
                </p>
              </div>
            </div>

            <a
              href={businessInfo.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-forest/25 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-forest transition hover:border-forest hover:bg-forest hover:text-ivory"
            >
              View Profile on Instagram <ArrowUpRight size={14} />
            </a>
          </div>

          <div className="mt-7 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {SHOWCASE_PHOTOS.map((photo) => (
              <a
                key={photo.src}
                href={businessInfo.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative aspect-square overflow-hidden rounded-xl border border-beige-deep bg-charcoal"
              >
                <img
                  src={photo.src}
                  alt={photo.alt}
                  loading="lazy"
                  className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/80 via-charcoal/15 to-transparent p-3.5">
                  <span className="text-xs font-medium text-ivory">{photo.label}</span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-gold-light">
                    <Instagram size={11} /> @chef_shravankumar
                  </span>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
