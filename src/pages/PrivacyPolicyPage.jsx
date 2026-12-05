import PageHead from '../components/PageHead';
import { useContent } from '../context/ContentContext';

export default function PrivacyPolicyPage() {
  const { businessInfo } = useContent();

  return (
    <>
      <PageHead
        title="Privacy Policy"
        description="Privacy Policy for catering enquiries submitted to Shree Rajasthan Caterers."
      />

      <section className="jaali-hairline bg-forest pt-32 pb-14 text-ivory">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <h1 className="font-serif text-4xl font-semibold">Privacy Policy</h1>
          <p className="mt-3 text-sm text-ivory/80">{businessInfo.business_name}</p>
        </div>
      </section>

      <section className="bg-ivory py-16">
        <div className="mx-auto max-w-4xl space-y-6 px-4 text-sm leading-relaxed text-muted sm:px-6 lg:px-8">
          <div className="rounded-sm border border-beige-deep bg-white p-7 space-y-4">
            <h2 className="font-serif text-2xl font-medium text-charcoal">
              Enquiry Information We Collect
            </h2>
            <p>
              When you submit a catering enquiry on this website, we collect only the details you
              provide—such as your name, mobile number, optional email address, event type, event
              date, approximate guest count, event location, and any requirements you share.
            </p>
            <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
              How Your Details Are Used
            </h2>
            <p>
              Your enquiry details are used solely by {businessInfo.business_name} to respond to
              your catering request, prepare customised menu or quotation discussions, and coordinate
              event planning with you. We do not sell or share your personal information with third
              parties for marketing.
            </p>
            <h2 className="font-serif text-2xl font-medium text-charcoal pt-2">
              Contact Regarding Your Data
            </h2>
            <p>
              To update or request deletion of an enquiry you submitted, please call or message{' '}
              <strong className="text-charcoal">{businessInfo.phone}</strong>.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}
