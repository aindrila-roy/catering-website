import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Instagram, MessageCircle, Phone } from 'lucide-react';
import PageHead from '../components/PageHead';
import BookingForm from '../components/BookingForm';
import { useContent } from '../context/ContentContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export default function BookPage() {
  const [searchParams] = useSearchParams();
  const { businessInfo } = useContent();
  const initialEventType = searchParams.get('event') || '';
  const initialPackage = searchParams.get('package') || '';

  return (
    <>
      <PageHead
        title="Plan Your Event — Catering Enquiry"
        description="Submit your wedding, reception, corporate, or private party catering enquiry to Shree Rajasthan Caterers."
      />

      <section className="jaali-hairline bg-forest pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.24em] text-gold-light">
            PLAN YOUR CELEBRATION
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Let&apos;s Plan Something <span className="text-gold">Extraordinary.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/85 sm:text-lg">
            Complete the enquiry form below or connect directly on WhatsApp ({businessInfo.phone}).
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-sm border border-beige-deep bg-beige/60 p-6">
              <h2 className="font-serif text-2xl font-medium text-charcoal">Enquiry Process</h2>
              <div className="my-3 h-px w-10 bg-gold" />
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" />
                  <span>Share your event type, date, guest count, and location.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" />
                  <span>We receive your brief with your preferences and dietary needs.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" />
                  <span>Direct WhatsApp option pre-fills all submitted details automatically.</span>
                </li>
              </ul>
            </div>

            <div className="space-y-3 rounded-sm border border-beige-deep bg-white p-6">
              <a
                href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 text-sm font-medium text-charcoal hover:text-forest"
              >
                <Phone size={16} className="text-gold-dark" /> {businessInfo.phone}
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-medium text-forest hover:underline"
              >
                <MessageCircle size={16} className="text-gold-dark" /> WhatsApp Enquiry
              </a>
              <a
                href={businessInfo.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 text-sm font-medium text-charcoal hover:text-forest"
              >
                <Instagram size={16} className="text-gold-dark" /> @chef_shravankumar
              </a>
            </div>
          </div>

          <div className="lg:col-span-8">
            <BookingForm
              initialEventType={initialEventType}
              initialPackage={initialPackage}
            />
          </div>
        </div>
      </section>
    </>
  );
}
