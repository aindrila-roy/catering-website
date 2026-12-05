import PageHead from '../components/PageHead';
import { useContent } from '../context/ContentContext';

export default function TermsPage() {
  const { businessInfo } = useContent();

  return (
    <>
      <PageHead
        title="Terms & Conditions"
        description="General enquiry and service terms for Shree Rajasthan Caterers."
      />

      <section className="jaali-hairline bg-forest pt-32 pb-14 text-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-semibold">Terms &amp; Conditions</h1>
          <p className="mt-3 text-sm text-ivory/80">{businessInfo.business_name}</p>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-muted sm:px-6 lg:px-8">
          <div className="rounded-sm border border-beige-deep bg-white p-7 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-charcoal">
              Enquiries &amp; Quotations
            </h2>
            <p>
              Submitting an enquiry form or WhatsApp message constitutes a request for catering
              information and does not automatically confirm a booking or date reservation. Event
              dates, final menus, guest counts, and commercial terms are confirmed directly with{' '}
              {businessInfo.business_name}.
            </p>
            <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
              Sample Menu Content
            </h2>
            <p>
              Dishes and package formats displayed on this website are illustrative and
              customisable. Seasonal ingredients, regional dishes, and service requirements are
              finalised during consultation.
            </p>
            <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
              Direct Contact
            </h2>
            <p>
              For official booking confirmations and enquiries, contact{' '}
              <strong className="text-charcoal">{businessInfo.phone}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
