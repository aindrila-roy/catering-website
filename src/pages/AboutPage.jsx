import { Link } from 'react-router-dom';
import { ArrowRight, Award, ChefHat, HeartHandshake, Instagram, ShieldCheck, Utensils } from 'lucide-react';
import PageHead from '../components/PageHead';
import InstagramSection from '../components/InstagramSection';
import Reveal from '../components/Reveal';
import { useContent } from '../context/ContentContext';

export default function AboutPage() {
  const { businessInfo } = useContent();

  return (
    <>
      <PageHead
        title="Our Story — Serving With Pride Since 1972"
        description="Learn about Shree Rajasthan Caterers, our culinary heritage since 1972, hospitality philosophy, and @chef_shravankumar."
      />

      <section className="jaali-hairline bg-forest pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
            Since {businessInfo.established_year}
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Our <span className="text-gold">Story</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85 sm:text-lg">
            {businessInfo.tagline} — Serving with pride since {businessInfo.established_year}.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <Reveal>
          <div className="mx-auto grid max-w-7xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
            <div className="lg:col-span-6">
              <div className="overflow-hidden rounded-sm border border-beige-deep bg-charcoal shadow-md">
                <img
                  src="/images/event-buffet.jpg"
                  alt="Signature catering buffet table by Shree Rajasthan Caterers"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
            </div>

            <div className="lg:col-span-6">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                Heritage &amp; Philosophy
              </span>
              <h2 className="mt-3 font-serif text-3xl font-semibold text-charcoal sm:text-4xl">
                A Legacy of <span className="text-gold-dark">Hospitality.</span>
              </h2>
              <div className="my-4 h-px w-14 bg-gold" />
              <p className="text-base leading-relaxed text-muted">{businessInfo.about_story}</p>
              <p className="mt-4 text-base leading-relaxed text-muted">
                Every celebration deserves thoughtful planning, authentic flavors, and composed VVIP
                service. Whether hosting an intimate family dinner or a multi-day royal wedding, our
                focus stays grounded in cleanliness, freshness, and respect for your guests.
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-3">
                <div className="rounded-sm border border-beige-deep bg-beige/60 p-4">
                  <Award size={19} className="text-gold-dark" />
                  <h3 className="mt-2 font-serif text-base font-semibold text-charcoal">
                    Since 1972
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Rooted in decades of traditional Indian and Rajasthani catering.
                  </p>
                </div>
                <div className="rounded-sm border border-beige-deep bg-beige/60 p-4">
                  <Utensils size={19} className="text-gold-dark" />
                  <h3 className="mt-2 font-serif text-base font-semibold text-charcoal">
                    Authentic Taste
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Balanced recipes and freshly cooked dishes crafted for each event.
                  </p>
                </div>
                <div className="rounded-sm border border-beige-deep bg-beige/60 p-4">
                  <HeartHandshake size={19} className="text-gold-dark" />
                  <h3 className="mt-2 font-serif text-base font-semibold text-charcoal">
                    VVIP Service
                  </h3>
                  <p className="mt-1 text-xs text-muted">
                    Attentive hospitality from welcome beverages to final desserts.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </section>

      <section className="bg-beige py-20">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-sm border border-gold/40 bg-ivory p-8 shadow-sm sm:p-12">
            <div className="flex flex-col gap-8 md:flex-row md:items-center">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-sm bg-forest text-gold-light">
                <ChefHat size={38} />
              </div>

              <div className="flex-1">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-forest">
                  Instagram &amp; Culinary Craft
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
                    className="inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition hover:bg-forest-deep"
                  >
                    <Instagram size={15} className="text-gold-light" /> @chef_shravankumar
                  </a>
                  <Link
                    to="/book"
                    className="inline-flex items-center gap-2 rounded-sm border border-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-forest transition hover:bg-forest hover:text-ivory"
                  >
                    PLAN YOUR EVENT <ArrowRight size={14} />
                  </Link>
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 border-t border-beige-deep pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-forest" />
                <p className="text-sm text-muted">
                  <strong className="text-charcoal">Food Philosophy:</strong> Clean preparation,
                  fresh ingredients, and thoughtful separation of vegetarian and non-vegetarian
                  service.
                </p>
              </div>
              <div className="flex items-start gap-3">
                <ShieldCheck size={18} className="mt-0.5 shrink-0 text-forest" />
                <p className="text-sm text-muted">
                  <strong className="text-charcoal">Direct Enquiries:</strong> Connect anytime via
                  WhatsApp or call {businessInfo.phone}.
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
