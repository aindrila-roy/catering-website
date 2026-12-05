import { Instagram, MapPin, MessageCircle, Phone, User } from 'lucide-react';
import PageHead from '../components/PageHead';
import BookingForm from '../components/BookingForm';
import { useContent } from '../context/ContentContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export default function ContactPage() {
  const { businessInfo } = useContent();
  const hasVerifiedMap = Boolean(
    businessInfo.verified_address && businessInfo.google_maps_embed_url
  );

  return (
    <>
      <PageHead
        title="Contact Us — Book Shree Rajasthan Caterers"
        description="Contact Vaishnav Shubham at +91 87339 19893 or connect via WhatsApp and Instagram (@chef_shravankumar) for Shree Rajasthan Caterers."
      />

      <section className="royal-jaali-bg bg-forest-deep pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Get in Touch
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Contact {businessInfo.business_name}
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/80 sm:text-lg">
            Reach out directly to {businessInfo.contact_person} by phone, WhatsApp, or submit your
            event enquiry below.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {/* Contact Details */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-beige-deep bg-white p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Business Information
              </h2>
              <p className="mt-2 text-sm text-muted">
                {businessInfo.tagline} • Serving delicious memories since{' '}
                {businessInfo.established_year}.
              </p>

              <div className="mt-6 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <User size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      Contact Person
                    </div>
                    <div className="mt-0.5 font-medium text-charcoal">
                      {businessInfo.contact_person}
                    </div>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                    <Phone size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      Phone Number
                    </div>
                    <a
                      href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                      className="mt-0.5 inline-block font-medium text-charcoal hover:text-forest"
                    >
                      {businessInfo.phone}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-800">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      WhatsApp Direct
                    </div>
                    <a
                      href={buildGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-emerald-800 hover:underline"
                    >
                      Chat on WhatsApp ({businessInfo.phone})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-100 text-gold-dark">
                    <Instagram size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      Instagram (Chef Shravan Kumar)
                    </div>
                    <a
                      href={businessInfo.instagram_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-forest hover:underline"
                    >
                      @chef_shravankumar
                    </a>
                  </div>
                </div>

                {businessInfo.verified_address && (
                  <div className="flex items-start gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-forest/10 text-forest">
                      <MapPin size={18} />
                    </div>
                    <div>
                      <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                        Verified Address
                      </div>
                      <div className="mt-0.5 text-sm text-charcoal">
                        {businessInfo.verified_address}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>

            {hasVerifiedMap && (
              <div className="overflow-hidden rounded-2xl border border-beige-deep bg-white shadow-sm">
                <iframe
                  title="Shree Rajasthan Caterers Verified Location Map"
                  src={businessInfo.google_maps_embed_url}
                  className="h-64 w-full border-0"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            )}
          </div>

          {/* Contact / Enquiry Form */}
          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
