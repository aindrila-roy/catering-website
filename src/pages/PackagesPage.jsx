import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, MessageCircle } from 'lucide-react';
import PageHead from '../components/PageHead';
import { useContent } from '../context/ContentContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export default function PackagesPage() {
  const { packages } = useContent();

  return (
    <>
      <PageHead
        title="Catering Packages & Customised Quotations"
        description="Explore customisable catering package tiers from Shree Rajasthan Caterers and request a personalised quotation for your event."
      />

      <section className="royal-jaali-bg bg-forest-deep pt-32 pb-16 text-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="text-xs font-semibold uppercase tracking-[0.22em] text-gold-light">
            Tailored Formats
          </span>
          <h1 className="mt-3 font-serif text-4xl font-semibold sm:text-5xl">
            Catering Packages
          </h1>
          <p className="mt-4 max-w-2xl text-base text-ivory/80 sm:text-lg">
            Because every event differs in guest count, cuisine mix, and live stations, we prepare
            customised quotations tailored directly to your celebration.
          </p>
        </div>
      </section>

      <section className="bg-ivory py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-3">
            {packages.map((pkg, idx) => (
              <div
                key={pkg.id}
                className={`flex flex-col rounded-2xl border p-8 shadow-sm ${
                  idx === 1
                    ? 'border-gold bg-forest-deep text-ivory shadow-xl'
                    : 'border-beige-deep bg-white text-charcoal'
                }`}
              >
                <span
                  className={`text-xs font-semibold uppercase tracking-[0.18em] ${
                    idx === 1 ? 'text-gold-light' : 'text-forest'
                  }`}
                >
                  {pkg.tagline}
                </span>
                <h2 className="mt-2 font-serif text-3xl font-semibold">{pkg.name}</h2>
                <p
                  className={`mt-3 text-sm leading-relaxed ${
                    idx === 1 ? 'text-ivory/80' : 'text-muted'
                  }`}
                >
                  {pkg.description}
                </p>

                {pkg.ideal_for && (
                  <div
                    className={`mt-4 rounded-xl px-4 py-2.5 text-xs font-medium ${
                      idx === 1
                        ? 'border border-gold/25 bg-black/20 text-gold-light'
                        : 'bg-beige/70 text-charcoal'
                    }`}
                  >
                    Ideal for: {pkg.ideal_for}
                  </div>
                )}

                <ul
                  className={`mt-6 flex-1 space-y-3 border-t pt-6 text-sm ${
                    idx === 1 ? 'border-white/15 text-ivory/90' : 'border-beige-deep text-charcoal'
                  }`}
                >
                  {(pkg.inclusions || []).map((inc) => (
                    <li key={inc} className="flex items-start gap-2.5">
                      <Check
                        size={16}
                        className={`mt-0.5 shrink-0 ${idx === 1 ? 'text-gold' : 'text-forest'}`}
                      />
                      <span>{inc}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 grid gap-2.5">
                  <Link
                    to={`/book?package=${encodeURIComponent(pkg.name)}`}
                    className={`inline-flex items-center justify-center gap-2 rounded-full px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.15em] transition ${
                      idx === 1
                        ? 'bg-gold text-charcoal hover:bg-gold-light'
                        : 'bg-forest text-ivory hover:bg-forest-deep'
                    }`}
                  >
                    Request Customised Quotation <ArrowUpRight size={15} />
                  </Link>
                  <a
                    href={buildGeneralWhatsAppUrl(
                      `Namaste Shree Rajasthan Caterers! Please share a customised quotation for the "${pkg.name}" package.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] transition ${
                      idx === 1
                        ? 'border-gold/40 text-gold-light hover:bg-white/5'
                        : 'border-beige-deep text-charcoal hover:border-gold'
                    }`}
                  >
                    <MessageCircle size={14} /> Discuss on WhatsApp
                  </a>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
