import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/cateringData';

export default function GalleryLightbox({ images, initialCategory = 'All', limit = null }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeIndex, setActiveIndex] = useState(null);

  const filtered =
    selectedCategory === 'All'
      ? images
      : images.filter((img) => img.category === selectedCategory);

  const visibleImages = limit ? filtered.slice(0, limit) : filtered;

  useEffect(() => {
    if (activeIndex === null) return undefined;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setActiveIndex(null);
      if (e.key === 'ArrowRight') {
        setActiveIndex((prev) => (prev + 1) % visibleImages.length);
      }
      if (e.key === 'ArrowLeft') {
        setActiveIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeIndex, visibleImages.length]);

  const activePhoto = activeIndex !== null ? visibleImages[activeIndex] : null;

  return (
    <div>
      {/* Filter Pills */}
      <div className="mb-8 flex flex-wrap gap-2">
        {GALLERY_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => {
              setSelectedCategory(category);
              setActiveIndex(null);
            }}
            className={`rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              selectedCategory === category
                ? 'bg-forest text-gold-light shadow-sm'
                : 'border border-beige-deep bg-ivory text-charcoal hover:border-gold'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Responsive Grid */}
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {visibleImages.map((photo, idx) => (
          <button
            key={photo.id || photo.image_url + idx}
            type="button"
            onClick={() => setActiveIndex(idx)}
            className="group relative aspect-[4/3] overflow-hidden rounded-2xl border border-beige-deep bg-charcoal text-left shadow-sm"
          >
            <img
              src={photo.image_url}
              alt={photo.title}
              loading="lazy"
              className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent p-4 opacity-95 transition">
              <div className="flex justify-end">
                <span className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/65 text-gold-light opacity-0 transition group-hover:opacity-100">
                  <ZoomIn size={15} />
                </span>
              </div>
              <div>
                <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-gold-light">
                  {photo.category}
                </span>
                <div className="mt-0.5 font-serif text-base font-medium text-ivory">
                  {photo.title}
                </div>
              </div>
            </div>
          </button>
        ))}
      </div>

      {/* Lightbox Modal */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-4xl overflow-hidden rounded-2xl border border-gold/30 bg-charcoal-soft shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-ivory hover:bg-gold hover:text-charcoal"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-[16/10] w-full bg-black">
              <img
                src={activePhoto.image_url}
                alt={activePhoto.title}
                className="h-full w-full object-contain"
              />
              {visibleImages.length > 1 && (
                <>
                  <button
                    type="button"
                    aria-label="Previous image"
                    onClick={() =>
                      setActiveIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length)
                    }
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal/80 text-ivory hover:bg-gold hover:text-charcoal"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % visibleImages.length)}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal/80 text-ivory hover:bg-gold hover:text-charcoal"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-white/10 p-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {activePhoto.category}
                </span>
                <h3 className="font-serif text-xl font-semibold text-ivory">{activePhoto.title}</h3>
                {activePhoto.caption && (
                  <p className="mt-0.5 text-sm text-ivory/75">{activePhoto.caption}</p>
                )}
              </div>
              <span className="text-xs text-ivory/60">
                {activeIndex + 1} / {visibleImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
