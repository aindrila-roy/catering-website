import { Instagram, MapPin, MessageCircle, Phone } from 'lucide-react';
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
        title="Contact — Shree Rajasthan Caterers"
        description="Reach Shree Rajasthan Caterers on +91 87339 19893, WhatsApp, or Instagram (@chef_shravankumar), or submit an event enquiry."
      />

      <section className="jaali-hairline bg-forest pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
            06 — CONTACT
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Let&apos;s Plan Something <span className="text-gold">Extraordinary.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85 sm:text-lg">
            Reach out by phone, WhatsApp, or submit your event details below.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-sm border border-beige-deep bg-white p-7 shadow-sm">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                {businessInfo.business_name}
              </h2>
              <p className="mt-1.5 text-xs font-semibold uppercase tracking-[0.18em] text-forest">
                {businessInfo.tagline}
              </p>
              <div className="my-4 h-px w-12 bg-gold" />

              <div className="space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-beige text-forest">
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
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-beige text-forest">
                    <MessageCircle size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      WhatsApp Enquiry
                    </div>
                    <a
                      href={buildGeneralWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-0.5 inline-block font-medium text-forest hover:underline"
                    >
                      Message on WhatsApp ({businessInfo.phone})
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-beige text-gold-dark">
                    <Instagram size={18} />
                  </div>
                  <div>
                    <div className="text-xs font-semibold uppercase tracking-[0.15em] text-muted">
                      Instagram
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
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-sm bg-beige text-forest">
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
              <div className="overflow-hidden rounded-sm border border-beige-deep bg-white shadow-sm">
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

          <div className="lg:col-span-7">
            <BookingForm />
          </div>
        </div>
      </section>
    </>
  );
}
