import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, X, ZoomIn } from 'lucide-react';
import { GALLERY_CATEGORIES } from '../data/cateringData';

export default function GalleryLightbox({ images, initialCategory = 'All', limit = null }) {
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [activeIndex, setActiveIndex] = useState(null);
  const touchStartX = useRef(null);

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

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null || visibleImages.length <= 1) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) {
        setActiveIndex((prev) => (prev + 1) % visibleImages.length);
      } else {
        setActiveIndex((prev) => (prev - 1 + visibleImages.length) % visibleImages.length);
      }
    }
    touchStartX.current = null;
  };

  const activePhoto = activeIndex !== null ? visibleImages[activeIndex] : null;

  return (
    <div>
      {/* Filter Tabs */}
      <div className="mb-8 flex flex-wrap gap-2" role="tablist" aria-label="Gallery categories">
        {GALLERY_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            onClick={() => {
              setSelectedCategory(category);
              setActiveIndex(null);
            }}
            className={`rounded-sm px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] transition ${
              selectedCategory === category
                ? 'bg-forest text-gold-light'
                : 'border border-beige-deep bg-ivory text-charcoal hover:border-gold'
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Editorial Varied Grid */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-12">
        {visibleImages.map((photo, idx) => {
          const isWide = idx % 5 === 0 || idx % 5 === 4;
          return (
            <button
              key={photo.id || photo.image_url + idx}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`group relative overflow-hidden rounded-sm border border-beige-deep bg-charcoal text-left ${
                isWide
                  ? 'aspect-[16/10] sm:col-span-2 lg:col-span-6'
                  : 'aspect-[4/3] lg:col-span-3'
              }`}
            >
              <img
                src={photo.image_url}
                alt={photo.title}
                loading="lazy"
                className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 flex flex-col justify-between bg-gradient-to-t from-charcoal/85 via-charcoal/15 to-transparent p-4">
                <div className="flex justify-end">
                  <span className="flex h-8 w-8 items-center justify-center rounded-full bg-charcoal/70 text-gold-light opacity-0 transition group-hover:opacity-100">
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
          );
        })}
      </div>

      {/* Fullscreen Lightbox with Touch Swipe */}
      {activePhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal/95 p-4 backdrop-blur-sm"
          onClick={() => setActiveIndex(null)}
        >
          <div
            className="relative w-full max-w-5xl overflow-hidden rounded-sm border border-gold/35 bg-charcoal-soft shadow-2xl"
            onClick={(e) => e.stopPropagation()}
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
          >
            <button
              type="button"
              onClick={() => setActiveIndex(null)}
              aria-label="Close lightbox"
              className="absolute right-3 top-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-charcoal/80 text-ivory transition hover:bg-gold hover:text-charcoal"
            >
              <X size={20} />
            </button>

            <div className="relative aspect-[16/10] w-full bg-charcoal">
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
                    className="absolute left-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal/80 text-ivory transition hover:bg-gold hover:text-charcoal"
                  >
                    <ChevronLeft size={20} />
                  </button>
                  <button
                    type="button"
                    aria-label="Next image"
                    onClick={() => setActiveIndex((prev) => (prev + 1) % visibleImages.length)}
                    className="absolute right-3 top-1/2 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-charcoal/80 text-ivory transition hover:bg-gold hover:text-charcoal"
                  >
                    <ChevronRight size={20} />
                  </button>
                </>
              )}
            </div>

            <div className="flex flex-col justify-between gap-2 border-t border-gold/20 p-5 sm:flex-row sm:items-center">
              <div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-gold">
                  {activePhoto.category}
                </span>
                <h3 className="font-serif text-xl font-medium text-ivory">{activePhoto.title}</h3>
                {activePhoto.caption && (
                  <p className="mt-0.5 text-sm text-ivory/75">{activePhoto.caption}</p>
                )}
              </div>
              <span className="text-xs text-ivory/65">
                {activeIndex + 1} / {visibleImages.length}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
