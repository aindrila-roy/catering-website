import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, Phone, ShieldCheck } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export default function Footer() {
  const { businessInfo } = useContent();

  return (
    <footer className="border-t border-gold/30 bg-forest text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div>
            <div className="font-serif text-xl font-semibold uppercase tracking-[0.06em] text-ivory">
              {businessInfo.business_name}
            </div>
            <div className="mt-1.5 text-[11px] font-medium uppercase tracking-[0.2em] text-gold-light">
              {businessInfo.tagline}
            </div>
            <div className="my-4 h-px w-14 bg-gold/60" />
            <p className="text-sm leading-relaxed text-ivory/80">
              Serving with pride since {businessInfo.established_year}. Creating memorable
              celebrations through exceptional food, thoughtful presentation and warm hospitality.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Navigation
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2.5 text-sm text-ivory/85">
              <li><Link to="/" className="hover:text-gold-light">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold-light">Our Story</Link></li>
              <li><Link to="/services" className="hover:text-gold-light">Services</Link></li>
              <li><Link to="/menu" className="hover:text-gold-light">Menu</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-light">Gallery</Link></li>
              <li><Link to="/contact" className="hover:text-gold-light">Contact</Link></li>
            </ul>
          </div>

          {/* Verified Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Enquiries &amp; Connect
            </h3>
            <div className="mt-4 space-y-3 text-sm text-ivory/90">
              <a
                href={`tel:${businessInfo.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2.5 hover:text-gold-light"
              >
                <Phone size={16} className="shrink-0 text-gold" />
                <span>{businessInfo.phone}</span>
              </a>
              <a
                href={buildGeneralWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-gold-light"
              >
                <MessageCircle size={16} className="shrink-0 text-gold" />
                <span>WhatsApp Enquiry</span>
              </a>
              <a
                href={businessInfo.instagram_url}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 hover:text-gold-light"
              >
                <Instagram size={16} className="shrink-0 text-gold" />
                <span>@chef_shravankumar</span>
              </a>
              {businessInfo.verified_address && (
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>{businessInfo.verified_address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Policies & Portal */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold-light">
              Information
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-ivory/85">
              <li>
                <Link to="/packages" className="hover:text-gold-light">
                  Customised Quotations
                </Link>
              </li>
              <li>
                <Link to="/privacy" className="hover:text-gold-light">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link to="/terms" className="hover:text-gold-light">
                  Terms &amp; Conditions
                </Link>
              </li>
              <li>
                <Link
                  to="/admin"
                  className="inline-flex items-center gap-1.5 text-ivory/75 hover:text-gold-light"
                >
                  <ShieldCheck size={14} className="text-gold" /> Admin Portal
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-6 text-xs text-ivory/70 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {businessInfo.business_name}. All rights reserved.
          </p>
          <p>{businessInfo.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
