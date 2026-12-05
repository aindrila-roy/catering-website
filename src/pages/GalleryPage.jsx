import PageHead from '../components/PageHead';
import GalleryLightbox from '../components/GalleryLightbox';
import { useContent } from '../context/ContentContext';

export default function GalleryPage() {
  const { galleryImages } = useContent();

  return (
    <>
      <PageHead
        title="Gallery — Food, Wedding Buffets & Catering Arrangements"
        description="View authentic food, wedding buffet, and live catering arrangement photographs from Shree Rajasthan Caterers."
      />

      <section className="royal-jaali-bg bg-forest-deep pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Visual Showcase
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Catering &amp; Event Gallery
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/80 sm:text-lg">
            Click any photograph to open the lightbox view across our Food Gallery, Wedding Buffets,
            Catering Arrangements, and Event Photography.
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
