import { useEffect, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Loader2, MessageCircle, Send } from 'lucide-react';
import {
  BUDGET_RANGE_OPTIONS,
  DIET_PREFERENCE_OPTIONS,
  EVENT_TYPE_OPTIONS,
} from '../data/cateringData';
import { submitEnquiry } from '../lib/api';
import { buildEnquiryWhatsAppUrl } from '../lib/whatsapp';

function isValidIndianMobileClient(phone) {
  const digits = phone.replace(/\D/g, '');
  return (
    /^[6-9]\d{9}$/.test(digits) ||
    /^0[6-9]\d{9}$/.test(digits) ||
    /^91[6-9]\d{9}$/.test(digits)
  );
}

export default function BookingForm({ initialEventType = '', initialPackage = '' }) {
  const [form, setForm] = useState({
    customerName: '',
    phone: '',
    email: '',
    eventType: initialEventType || EVENT_TYPE_OPTIONS[0],
    eventDate: '',
    guestCount: '250',
    eventLocation: '',
    dietPreference: '',
    budgetRange: '',
    packageInterest: initialPackage || '',
    additionalRequirements: '',
    website: '',
  });

  const [fieldErrors, setFieldErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');
  const [dbUnavailableMode, setDbUnavailableMode] = useState(false);
  const [whatsappConfirmed, setWhatsappConfirmed] = useState(false);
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
    if (dbUnavailableMode) setDbUnavailableMode(false);
    if (whatsappConfirmed) setWhatsappConfirmed(false);
  };

  const validateClient = () => {
    const errs = {};
    if (form.customerName.trim().length < 2) {
      errs.customerName = 'Please enter your full name.';
    }
    if (!isValidIndianMobileClient(form.phone)) {
      errs.phone = 'Enter a valid 10-digit Indian mobile number (e.g. +91 98XXX XXXXX).';
    }
    if (form.email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      errs.email = 'Please enter a valid email address.';
    }
    if (!form.eventDate) {
      errs.eventDate = 'Please choose your event date.';
    }
    const guests = Number(form.guestCount);
    if (!Number.isInteger(guests) || guests < 1 || guests > 50000) {
      errs.guestCount = 'Enter an approximate guest count (1 - 50,000).';
    }
    if (form.eventLocation.trim().length < 2) {
      errs.eventLocation = 'Please enter your event location or city.';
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
    setDbUnavailableMode(false);

    try {
      const payload = {
        ...form,
        guestCount: Number(form.guestCount),
      };
      const result = await submitEnquiry(payload);
      if (!result?.ok || !result?.enquiryCode) {
        throw new Error('Database did not confirm enquiry persistence.');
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
      if (err.code === 'DATABASE_NOT_CONFIGURED' || err.status === 503) {
        setDbUnavailableMode(true);
      }
      setSubmitError(
        err.message ||
          'Database submission could not be completed. Please submit via WhatsApp below.'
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
      <div className="rounded-sm border border-gold/40 bg-forest p-6 text-ivory shadow-lg sm:p-10">
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gold/20 text-gold-light">
            <CheckCircle2 size={26} />
          </div>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Enquiry Saved Successfully
            </p>
            <h3 className="mt-1 font-serif text-2xl font-medium text-ivory sm:text-3xl">
              Thank You, {savedResult.submittedData.customerName}
            </h3>
            <p className="mt-2 text-sm text-ivory/85">
              Your enquiry has been recorded in our database. Keep your reference ID below or share
              the formatted summary directly on WhatsApp.
            </p>
          </div>
        </div>

        <div className="mt-6 grid gap-3 border border-gold/25 bg-forest-deep p-5 sm:grid-cols-2">
          <div>
            <div className="text-[11px] uppercase tracking-[0.18em] text-gold-light">
              Enquiry Reference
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
              {savedResult.submittedData.eventType} · {savedResult.submittedData.guestCount} Guests ·{' '}
              {savedResult.submittedData.eventDate}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light"
          >
            <MessageCircle size={16} /> Send via WhatsApp (+91 87339 19893)
          </a>
          <button
            type="button"
            onClick={() => {
              setSavedResult(null);
              lastFingerprintRef.current = '';
            }}
            className="inline-flex items-center justify-center rounded-sm border border-gold/40 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-gold-light transition hover:bg-white/5"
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
      className="rounded-sm border border-beige-deep bg-white p-6 text-charcoal shadow-sm sm:p-10"
    >
      {/* Honeypot */}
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
          className="mb-6 rounded-sm border border-gold/50 bg-beige/75 p-4 text-sm text-charcoal"
        >
          <div className="flex items-start gap-2.5">
            <AlertCircle size={18} className="mt-0.5 shrink-0 text-gold-dark" />
            <div>
              <p className="font-medium">{submitError}</p>
              {dbUnavailableMode && (
                <p className="mt-1 text-xs text-muted">
                  Database persistence is not connected yet, so this form was not saved in a
                  database. You can send your formatted enquiry directly via WhatsApp below.
                </p>
              )}
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setWhatsappConfirmed(true)}
              className="inline-flex items-center gap-2 rounded-sm bg-forest px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition hover:bg-forest-deep"
            >
              <MessageCircle size={15} className="text-gold-light" /> Send Enquiry on WhatsApp →
            </a>
            {whatsappConfirmed && (
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-forest">
                <CheckCircle2 size={15} className="text-gold-dark" /> WhatsApp message prepared for{' '}
                +91 87339 19893.
              </span>
            )}
          </div>
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label htmlFor="customerName" className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Full Name *
          </label>
          <input
            id="customerName"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.customerName)}
            aria-describedby={fieldErrors.customerName ? 'customerName-error' : undefined}
            placeholder="Your full name"
            value={form.customerName}
            onChange={(e) => updateField('customerName', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
          {fieldErrors.customerName && (
            <p id="customerName-error" className="mt-1 text-xs text-amber-800">
              {fieldErrors.customerName}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="phone" className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Mobile Number *
          </label>
          <input
            id="phone"
            type="tel"
            required
            aria-invalid={Boolean(fieldErrors.phone)}
            aria-describedby={fieldErrors.phone ? 'phone-error' : undefined}
            placeholder="+91 98XXX XXXXX"
            value={form.phone}
            onChange={(e) => updateField('phone', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
          {fieldErrors.phone && (
            <p id="phone-error" className="mt-1 text-xs text-amber-800">
              {fieldErrors.phone}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="eventType" className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Event Type *
          </label>
          <select
            id="eventType"
            value={form.eventType}
            onChange={(e) => updateField('eventType', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none"
          >
            {EVENT_TYPE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="eventDate" className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Event Date *
          </label>
          <input
            id="eventDate"
            type="date"
            required
            aria-invalid={Boolean(fieldErrors.eventDate)}
            aria-describedby={fieldErrors.eventDate ? 'eventDate-error' : undefined}
            value={form.eventDate}
            onChange={(e) => updateField('eventDate', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none"
          />
          {fieldErrors.eventDate && (
            <p id="eventDate-error" className="mt-1 text-xs text-amber-800">
              {fieldErrors.eventDate}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="guestCount" className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Approximate Number of Guests *
          </label>
          <input
            id="guestCount"
            type="number"
            min="1"
            max="50000"
            required
            aria-invalid={Boolean(fieldErrors.guestCount)}
            aria-describedby={fieldErrors.guestCount ? 'guestCount-error' : undefined}
            value={form.guestCount}
            onChange={(e) => updateField('guestCount', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none"
          />
          {fieldErrors.guestCount && (
            <p id="guestCount-error" className="mt-1 text-xs text-amber-800">
              {fieldErrors.guestCount}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="eventLocation" className="block text-xs font-semibold uppercase tracking-[0.14em] text-forest">
            Event Location *
          </label>
          <input
            id="eventLocation"
            type="text"
            required
            aria-invalid={Boolean(fieldErrors.eventLocation)}
            aria-describedby={fieldErrors.eventLocation ? 'eventLocation-error' : undefined}
            placeholder="City or venue"
            value={form.eventLocation}
            onChange={(e) => updateField('eventLocation', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
          {fieldErrors.eventLocation && (
            <p id="eventLocation-error" className="mt-1 text-xs text-amber-800">
              {fieldErrors.eventLocation}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="email" className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Email Address (Optional)
          </label>
          <input
            id="email"
            type="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? 'email-error' : undefined}
            placeholder="you@example.com"
            value={form.email}
            onChange={(e) => updateField('email', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
          {fieldErrors.email && (
            <p id="email-error" className="mt-1 text-xs text-amber-800">
              {fieldErrors.email}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="dietPreference" className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Food Preference (Optional)
          </label>
          <select
            id="dietPreference"
            value={form.dietPreference}
            onChange={(e) => updateField('dietPreference', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none"
          >
            <option value="">Select preference (optional)</option>
            {DIET_PREFERENCE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="budgetRange" className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Approximate Budget (Optional)
          </label>
          <select
            id="budgetRange"
            value={form.budgetRange}
            onChange={(e) => updateField('budgetRange', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal focus:border-gold focus:outline-none"
          >
            <option value="">Select option (optional)</option>
            {BUDGET_RANGE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label htmlFor="packageInterest" className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
            Package Format (Optional)
          </label>
          <input
            id="packageInterest"
            type="text"
            placeholder="e.g. Signature Royal"
            value={form.packageInterest}
            onChange={(e) => updateField('packageInterest', e.target.value)}
            className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none"
          />
        </div>
      </div>

      <div className="mt-5">
        <label htmlFor="additionalRequirements" className="block text-xs font-semibold uppercase tracking-[0.14em] text-muted">
          Additional Requirements (Optional)
        </label>
        <textarea
          id="additionalRequirements"
          rows={4}
          placeholder="Tell us about meal timings, live counters, regional dishes, or VVIP arrangements..."
          value={form.additionalRequirements}
          onChange={(e) => updateField('additionalRequirements', e.target.value)}
          className="mt-2 w-full rounded-sm border border-beige-deep bg-ivory px-4 py-3 text-sm text-charcoal placeholder:text-muted/60 focus:border-gold focus:outline-none"
        />
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex flex-1 items-center justify-center gap-2 rounded-sm bg-gold px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-charcoal transition hover:bg-gold-light disabled:cursor-not-allowed disabled:opacity-60"
        >
          {submitting ? (
            <>
              <Loader2 size={16} className="animate-spin" /> Submitting...
            </>
          ) : (
            <>
              <Send size={15} /> Submit Enquiry
            </>
          )}
        </button>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-sm border border-forest bg-forest px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] text-ivory transition hover:bg-forest-deep"
        >
          <MessageCircle size={15} className="text-gold-light" /> WhatsApp Alternative
        </a>
      </div>
    </form>
  );
}
