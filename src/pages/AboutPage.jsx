import { Link } from 'react-router-dom';
import { ArrowUpRight, Award, ChefHat, HeartHandshake, Instagram, ShieldCheck, Utensils } from 'lucide-react';
import PageHead from '../components/PageHead';
import InstagramSection from '../components/InstagramSection';
import { useContent } from '../context/ContentContext';

export default function AboutPage() {
  const { businessInfo } = useContent();

  return (
    <>
      <PageHead
        title="About Us — Serving Delicious Memories Since 1972"
        description="Learn about Shree Rajasthan Caterers, our legacy since 1972, VVIP hospitality philosophy, and Chef Shravan Kumar."
      />

      {/* Page Banner */}
      <section className="royal-jaali-bg bg-forest-deep pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Since {businessInfo.established_year}
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            About {businessInfo.business_name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/80 sm:text-lg">
            {businessInfo.tagline} — Serving delicious memories since{' '}
            {businessInfo.established_year}.
          </p>
        </div>
      </section>

      {/* Heritage & Philosophy */}
      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-beige-deep shadow-lg">
              <img
                src="/images/event-buffet.jpg"
                alt="Signature catering buffet table prepared by Shree Rajasthan Caterers"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>

          <div className="lg:col-span-6">
            <span className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
              Our Journey Since 1972
            </span>
            <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
              Crafted With Heritage, Served With Dignity
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{businessInfo.about_story}</p>
            <p className="mt-4 text-base leading-relaxed text-muted">
              From royal Rajasthani feasts to refined vegetarian and non-vegetarian spreads, our
              focus remains constant: honest ingredients, balanced flavors, spotless kitchen
              discipline, and attentive VVIP hospitality for every single guest at your table.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border border-beige-deep bg-beige/60 p-4">
                <Award size={19} className="text-gold-dark" />
                <h3 className="mt-2 font-serif text-base font-semibold text-charcoal">
                  Est. 1972
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Over 50 years of catering craftsmanship and family trust.
                </p>
              </div>
              <div className="rounded-xl border border-beige-deep bg-beige/60 p-4">
                <Utensils size={19} className="text-gold-dark" />
                <h3 className="mt-2 font-serif text-base font-semibold text-charcoal">
                  Authentic Taste
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Traditional spice blends and freshly cooked dishes for every event.
                </p>
              </div>
              <div className="rounded-xl border border-beige-deep bg-beige/60 p-4">
                <HeartHandshake size={19} className="text-gold-dark" />
                <h3 className="mt-2 font-serif text-base font-semibold text-charcoal">
                  VVIP Service
                </h3>
                <p className="mt-1 text-xs text-muted">
                  Courteous stewards and seamless timing from welcome drinks to dessert.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Chef Shravan Kumar Introduction (Verified info only) */}
      <section className="bg-beige/70 py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl border border-gold/35 bg-ivory p-8 shadow-sm sm:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              <div className="flex h-24 w-24 shrink-0 items-center justify-center rounded-2xl bg-forest text-gold-light shadow-md">
                <ChefHat size={42} />
              </div>

              <div className="flex-1">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                  Culinary Leadership
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold text-charcoal">
                  Chef Shravan Kumar
                </h2>
                <p className="mt-3 text-base leading-relaxed text-muted">
                  {businessInfo.chef_bio}
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={businessInfo.instagram_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-full bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition hover:bg-forest-deep"
                  >
                    <Instagram size={15} className="text-gold-light" /> @chef_shravankumar
                  </a>
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-2 rounded-full border border-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition hover:bg-forest hover:text-ivory"
                  >
                    Plan Your Event <ArrowUpRight size={15} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-beige-deep pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-forest" />
                <p className="text-sm text-muted">
                  <strong className="text-charcoal">Quality &amp; Hygiene:</strong> Clean kitchen
                  practices, temperature-controlled buffet service, and separate vegetarian and
                  non-vegetarian preparation standards.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-forest" />
                <p className="text-sm text-muted">
                  <strong className="text-charcoal">Personal Coordination:</strong> Direct
                  planning support led by {businessInfo.contact_person} ({businessInfo.phone}).
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <InstagramSection />
    </>
  );
}
