import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import {
  BUDGET_RANGE_OPTIONS,
  DIET_PREFERENCE_OPTIONS,
  EVENT_TYPE_OPTIONS,
} from '../data/cateringData';
import { submitEnquiry } from '../lib/api';
import { buildEnquiryWhatsAppUrl } from '../lib/whatsapp';

export default function BookingForm({ initialEventType = '', initialPackage = '' }) {
  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    email: '',
    eventType: initialEventType || EVENT_TYPE_OPTIONS[0],
    eventDate: '',
    guestCount: '250',
    eventLocation: '',
    dietPreference: DIET_PREFERENCE_OPTIONS[0],
    budgetRange: BUDGET_RANGE_OPTIONS[0],
    packageInterest: initialPackage || '',
    additionalRequirements: '',
    website: '', // honeypot
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [savedResult, setSavedResult] = useState(null);
  const lastFingerprintRef = useRef('');

  useEffect(() => {
    if (initialEventType || initialPackage) {
      setForm((prev) => ({
        ...prev,
        eventType: initialEventType || prev.eventType,
        packageInterest: initialPackage || prev.packageInterest,
      }));
    }
  }, [initialEventType, initialPackage]);

  const updateField = (key, value) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => {
        const next = { ...prev };
        delete next[key];
        return next;
      });
    }
    if (submitError) setSubmitError('');
  };

  const validateClient = () => {
    const errs = {};
    if (form.customerName.trim().length < 2) {
      errs.customerName = 'Please enter your full name.';
    }
    const digits = form.phone.replace(/\D/g, '');
    if (digits.length < 10 || digits.length > 15) {
      errs.phone = 'Enter a valid 10 to 15 digit phone / WhatsApp number.';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.eventDate) {
      errs.eventDate = 'Please choose your event date.';
    }
    const guests = Number(form.guestCount);
    if (!Number.isInteger(guests) || guests < 1 || guests > 50000) {
      errs.guestCount = 'Enter an estimated guest count (1 - 50,000).';
    }
    if (form.eventLocation.trim().length < 2) {
      errs.eventLocation = 'Please enter your event city or venue location.';
    }
    return errs;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;

    const clientErrs = validateClient();
    if (Object.keys(clientErrs).length > 0) {
      setFieldErrors(clientErrs);
      return;
    }

    const fingerprint = `${form.phone.trim()}|${form.eventDate}|${form.eventType}|${form.guestCount}`;
    if (savedResult && lastFingerprintRef.current === fingerprint) {
      return;
    }

    setSubmitting(true);
    setSubmitError('');

    try {
      const payload = {
        ...form,
        guestCount: Number(form.guestCount),
      };
      const result = await submitEnquiry(payload);
      if (!result?.ok || !result?.enquiryCode) {
        throw new Error('Database did not return a confirmation code.');
      }
      lastFingerprintRef.current = fingerprint;
      setSavedResult({
        enquiryCode: result.enquiryCode,
        createdAt: result.createdAt,
        submittedData: { ...form },
      });
    } catch (err) {
      if (err.fields) {
        setFieldErrors(err.fields);
      }
      setSubmitError(
        err.message ||
          'Unable to save your enquiry right now. Please try again or contact us on WhatsApp.'
      );
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappUrl = savedResult
    ? buildEnquiryWhatsAppUrl(savedResult.submittedData, savedResult.enquiryCode)
    : buildEnquiryWhatsAppUrl(form, null);

  if (savedResult) {
    return (
      <div className="rounded-2xl border border-gold/40 bg-forest-deep p-6 text-ivory shadow-xl sm:p-10">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-emerald-500/20 text-emerald-300">
            <CheckCircle2 size={26} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Enquiry Confirmed in Database
            </p>
            <h3 className="mt-1 font-serif text-2xl font-semibold text-ivory sm:text-3xl">
              Thank you, {savedResult.submittedData.customerName}
            </h3>
            <p className="mt-2 text-sm text-ivory/80">
              Your catering enquiry has been saved with Shree Rajasthan Caterers. Our team
              (Vaishnav Shubham) will contact you shortly.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 rounded-xl border border-gold/25 bg-black/25 p-5 sm:grid-cols-2">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-gold-light">
              Unique Enquiry ID
            </div>
            <div className="mt-1 font-mono text-lg font-semibold text-ivory">
              {savedResult.enquiryCode}
            </div>
          </div>
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-gold-light">
              Event Summary
            </div>
            <div className="mt-1 text-sm text-ivory/90">
              {savedResult.submittedData.eventType} • {savedResult.submittedData.guestCount} Guests •{' '}
              {savedResult.submittedData.eventDate}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-[#1f7a4c] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-white transition hover:bg-[#19643e]"
          >
            <MessageCircle size={17} /> Send Details on WhatsApp (+91 87339 19893)
          </a>
          <button
            type="button"
            onClick={() => {
              setSavedResult(null);
              lastFingerprintRef.current = '';
            }}
            className="inline-flex items-center justify-center rounded-full border border-gold/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light transition hover:bg-white/5"
          >
            Submit Another Enquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-2xl border border-gold/30 bg-forest-deep/95 p-6 text-ivory shadow-xl sm:p-9"
    >
      {/* Honeypot field for spam bots */}
      <div className="hidden" aria-hidden="true">
        <label htmlFor="website">Website</label>
        <input
          id="website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={form.website}
          onChange={(e) => updateField('website', e.target.value)}
        />
      </div>

      {submitError && (
        <div
          role="alert"
          className="mb-6 flex flex-col gap-3 rounded-xl border border-red-400/50 bg-red-950/50 p-4 text-sm text-red-100"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-red-300" />
            <span>{submitError}</span>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-fit items-center gap-2 rounded-full bg-[#1f7a4c] px-4 py-2 text-xs font-semibold text-white hover:bg-[#19643e]"
          >
            <MessageCircle size={15} /> Contact Directly on WhatsApp (+91 87339 19893)
          </a>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Customer Name *
          </label>
          <input
            id="customerName"
            type="text"
            required
            placeholder="Your full name"
            value={form.customerName}
            onChange={(e) => updateField('customerName', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
          />
          {fieldErrors.customerName && (
            <p className="mt-1 text-xs text-red-300">{fieldErrors.customerName}</p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Phone / WhatsApp Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
          />
          {fieldErrors.phone && (
            <p className="mt-1 text-xs text-red-300">{fieldErrors.phone}</p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Email (Optional)
          </label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
          />
          {fieldErrors.email && (
            <p className="mt-1 text-xs text-red-300">{fieldErrors.email}</p>
          )}
        </div>

        <div>
          <label htmlFor="eventType" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Event Type *
          </label>
          <select
            id="eventType"
            value={form.eventType}
            onChange={(e) => updateField('eventType', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
          >
            {EVENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="eventDate" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Event Date *
          </label>
          <input
            id="eventDate"
            type="date"
            required
            value={form.eventDate}
            onChange={(e) => updateField('eventDate', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
          />
          {fieldErrors.eventDate && (
            <p className="mt-1 text-xs text-red-300">{fieldErrors.eventDate}</p>
          )}
        </div>

        <div>
          <label htmlFor="guestCount" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Number of Guests *
          </label>
          <input
            id="guestCount"
            type="number"
            min="1"
            max="50000"
            required
            value={form.guestCount}
            onChange={(e) => updateField('guestCount', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
          />
          {fieldErrors.guestCount && (
            <p className="mt-1 text-xs text-red-300">{fieldErrors.guestCount}</p>
          )}
        </div>

        <div>
          <label htmlFor="eventLocation" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Event Location / Venue *
          </label>
          <input
            id="eventLocation"
            type="text"
            required
            placeholder="City, venue or area"
            value={form.eventLocation}
            onChange={(e) => updateField('eventLocation', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
          />
          {fieldErrors.eventLocation && (
            <p className="mt-1 text-xs text-red-300">{fieldErrors.eventLocation}</p>
          )}
        </div>

        <div>
          <label htmlFor="dietPreference" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Veg / Non-Veg Preference *
          </label>
          <select
            id="dietPreference"
            value={form.dietPreference}
            onChange={(e) => updateField('dietPreference', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
          >
            {DIET_PREFERENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budgetRange" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Budget Range (Optional)
          </label>
          <select
            id="budgetRange"
            value={form.budgetRange}
            onChange={(e) => updateField('budgetRange', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-charcoal px-4 py-3 text-sm text-ivory focus:border-gold focus:outline-none"
          >
            {BUDGET_RANGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="packageInterest" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
            Package Format (Optional)
          </label>
          <input
            id="packageInterest"
            type="text"
            placeholder="e.g. Signature Royal"
            value={form.packageInterest}
            onChange={(e) => updateField('packageInterest', e.target.value)}
            className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="additionalRequirements" className="block text-xs font-medium uppercase tracking-[0.14em] text-gold-light">
          Additional Requirements
        </label>
        <textarea
          id="additionalRequirements"
          rows={4}
          placeholder="Tell us about live counters, Jain/regional menu preferences, meal timings, or VVIP arrangements..."
          value={form.additionalRequirements}
          onChange={(e) => updateField('additionalRequirements', e.target.value)}
          className="mt-2 w-full rounded-lg border border-gold/30 bg-black/30 px-4 py-3 text-sm text-ivory placeholder:text-ivory/40 focus:border-gold focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Saving Enquiry...
            </>
          ) : (
            <>
              <Send size={15} /> Submit Catering Enquiry
            </>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-gold/40 px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light transition hover:bg-white/5"
        >
          <MessageCircle size={15} /> Quick WhatsApp
        </a>
      </div>
    </form>
  );
}
