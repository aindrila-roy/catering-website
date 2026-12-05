import PageHead from '../components/PageHead';
import GalleryLightbox from '../components/GalleryLightbox';
import { useContent } from '../context/ContentContext';

export default function GalleryPage() {
  const { galleryImages } = useContent();

  return (
    <>
      <PageHead
        title="Moments We Create — Event Gallery"
        description="Explore Weddings, Food Presentation, Buffet Setups, Private Events, and Corporate Events by Shree Rajasthan Caterers."
      />

      <section className="jaali-hairline bg-forest pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
            05 — MOMENTS WE CREATE
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            A Glimpse Into Our <span className="text-gold">Celebrations.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85 sm:text-lg">
            Filter by event style or click any photograph to open the full-screen lightbox view.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryLightbox images={galleryImages} />
        </div>
      </section>
    </>
  );
}
