import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import PageHead from '../components/PageHead';
import { useContent } from '../context/ContentContext';

export default function ServicesPage() {
  const { services } = useContent();

  return (
    <>
      <PageHead
        title="Catering Services — Weddings, Receptions, Corporate & Private Events"
        description="Dedicated catering services by Shree Rajasthan Caterers: Wedding Catering, Receptions, Birthday Parties, Anniversaries, Corporate, Private, Outdoor & Special Occasions."
      />

      <section className="royal-jaali-bg bg-forest-deep pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            VVIP Event Hospitality
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Our Catering Services
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/80 sm:text-lg">
            From multi-day royal weddings to executive corporate gatherings and intimate family
            celebrations, every service is tailored to your guests.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl space-y-12 px-4 sm:px-6 lg:px-8">
          {services.map((svc, idx) => (
            <article
              key={svc.id}
              id={svc.slug}
              className="grid items-center gap-8 overflow-hidden rounded-2xl border border-beige-deep bg-beige/45 p-5 shadow-sm lg:grid-cols-12 lg:p-8"
            >
              <div className={`lg:col-span-5 ${idx % 2 === 1 ? 'lg:order-2' : ''}`}>
                <div className="overflow-hidden rounded-xl border border-beige-deep bg-charcoal">
                  <img
                    src={svc.image_url}
                    alt={svc.title}
                    loading="lazy"
                    className="aspect-[16/11] w-full object-cover"
                  />
                </div>
              </div>

              <div className={`lg:col-span-7 ${idx % 2 === 1 ? 'lg:order-1' : ''}`}>
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-forest">
                  {svc.subtitle}
                </span>
                <h2 className="mt-2 font-serif text-2xl font-semibold text-charcoal sm:text-3xl">
                  {svc.title}
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">{svc.description}</p>

                <div className="mt-5 grid gap-2.5 sm:grid-cols-2">
                  {(svc.highlights || []).map((item) => (
                    <div
                      key={item}
                      className="flex items-center gap-2 rounded-lg border border-beige-deep bg-ivory px-3.5 py-2.5 text-xs font-medium text-charcoal"
                    >
                      <Check size={14} className="shrink-0 text-forest" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-6">
                  <Link
                    to={`/book?event=${encodeURIComponent(svc.title)}`}
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition hover:bg-forest-deep"
                  >
                    Enquire for {svc.title} <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
