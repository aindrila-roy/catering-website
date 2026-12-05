import { useSearchParams } from 'react-router-dom';
import { CheckCircle2, Phone, ShieldCheck } from 'lucide-react';
import PageHead from '../components/PageHead';
import BookingForm from '../components/BookingForm';
import { useContent } from '../context/ContentContext';

export default function BookPage() {
  const [searchParams] = useSearchParams();
  const { businessInfo } = useContent();
  const initialEventType = searchParams.get('event') || '';
  const initialPackage = searchParams.get('package') || '';

  return (
    <>
      <PageHead
        title="Book Catering Enquiry"
        description="Submit your wedding, reception, corporate, or private event catering enquiry to Shree Rajasthan Caterers."
      />

      <section className="royal-jaali-bg bg-forest-deep pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Event Enquiry &amp; Custom Quotation
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Plan Your Catering Event
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/80 sm:text-lg">
            Complete the enquiry form below. Once saved, you will receive a unique enquiry ID and
            an instant WhatsApp option to share your brief directly with {businessInfo.contact_person}.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto grid max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          <div className="space-y-5 lg:col-span-4">
            <div className="rounded-2xl border border-beige-deep bg-beige/55 p-6">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">How It Works</h2>
              <ul className="mt-4 space-y-3 text-sm text-muted">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" />
                  <span>Submit your event date, estimated guests, and dietary preference.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" />
                  <span>Receive a unique enquiry reference ID saved in our booking desk.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 size={17} className="mt-0.5 shrink-0 text-forest" />
                  <span>Optional one-tap WhatsApp summary directly to {businessInfo.phone}.</span>
                </li>
              </ul>
            </div>

            <div className="rounded-2xl border border-beige-deep bg-white p-6">
              <div className="flex items-center gap-2.5 text-forest">
                <ShieldCheck size={18} />
                <span className="text-xs font-semibold uppercase tracking-[0.16em]">
                  Direct Support
                </span>
              </div>
              <p className="mt-2 text-sm text-muted">
                Prefer speaking directly? Call {businessInfo.contact_person} on{' '}
                <a
                  href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-1 font-semibold text-charcoal hover:text-forest"
                >
                  <Phone size={13} /> {businessInfo.phone}
                </a>
                .
              </p>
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
