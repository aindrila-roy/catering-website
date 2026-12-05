import { ArrowUpRight, Instagram } from 'lucide-react';
import { useContent } from '../context/ContentContext';

const SHOWCASE_PHOTOS = [
  {
    src: '/images/live-counters.jpg',
    alt: 'Courtyard live catering counter with marigold garlands and copper vessels',
    label: 'Live Culinary Counters',
  },
  {
    src: '/images/event-buffet.jpg',
    alt: 'Brass chafing dishes and Indian wedding buffet presentation',
    label: 'Wedding Buffet Styling',
  },
  {
    src: '/images/real-biryani.jpg',
    alt: 'Traditional hammered copper Indian thali presentation',
    label: 'Royal Thali Heritage',
  },
  {
    src: '/images/artisan-sweets.jpg',
    alt: 'Traditional Indian sweets platter on hammered copper',
    label: 'Artisan Mithai',
  },
];

export default function InstagramSection() {
  const { businessInfo } = useContent();

  return (
    <section className="border-y border-beige-deep bg-beige/65 py-20">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.22em] text-forest">
              <Instagram size={15} className="text-gold-dark" />
              Instagram Showcase
            </span>
            <h2 className="mt-3 font-serif text-3xl font-medium text-charcoal sm:text-4xl">
              Follow @chef_shravankumar
            </h2>
            <p className="mt-3 max-w-2xl text-sm text-muted sm:text-base">
              {businessInfo.chef_bio}
            </p>
          </div>

          <a
            href={businessInfo.instagram_url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-sm bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-ivory transition hover:bg-forest-deep"
          >
            <Instagram size={15} className="text-gold-light" />
            Open Instagram Profile
            <ArrowUpRight size={14} />
          </a>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {SHOWCASE_PHOTOS.map((photo) => (
            <a
              key={photo.src}
              href={businessInfo.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative aspect-square overflow-hidden rounded-sm border border-beige-deep bg-charcoal"
            >
              <img
                src={photo.src}
                alt={photo.alt}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-end bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent p-4">
                <span className="text-xs font-medium text-ivory">{photo.label}</span>
                <span className="mt-0.5 inline-flex items-center gap-1 text-[11px] text-gold-light">
                  <Instagram size={11} /> @chef_shravankumar
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
