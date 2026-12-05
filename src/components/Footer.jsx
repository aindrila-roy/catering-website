import { Link } from 'react-router-dom';
import { Instagram, MapPin, MessageCircle, Phone, ShieldCheck, User } from 'lucide-react';
import { useContent } from '../context/ContentContext';
import { buildGeneralWhatsAppUrl } from '../lib/whatsapp';

export default function Footer() {
  const { businessInfo } = useContent();

  return (
    <footer className="border-t border-gold/20 bg-charcoal text-ivory">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-gold/60 bg-forest font-serif text-lg font-semibold text-gold">
                SR
              </span>
              <div>
                <div className="font-serif text-lg font-semibold text-ivory">
                  {businessInfo.business_name}
                </div>
                <div className="text-[11px] uppercase tracking-[0.18em] text-gold-light">
                  {businessInfo.tagline}
                </div>
              </div>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-ivory/75">
              Serving delicious memories since {businessInfo.established_year}. Royal Indian and
              Rajasthani catering crafted with authentic recipes and VVIP hospitality.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Explore
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-2 text-sm text-ivory/80">
              <li><Link to="/" className="hover:text-gold-light">Home</Link></li>
              <li><Link to="/about" className="hover:text-gold-light">About Us</Link></li>
              <li><Link to="/services" className="hover:text-gold-light">Services</Link></li>
              <li><Link to="/menu" className="hover:text-gold-light">Menu</Link></li>
              <li><Link to="/gallery" className="hover:text-gold-light">Gallery</Link></li>
              <li><Link to="/packages" className="hover:text-gold-light">Packages</Link></li>
              <li><Link to="/book" className="hover:text-gold-light">Book Now</Link></li>
              <li><Link to="/contact" className="hover:text-gold-light">Contact</Link></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Direct Contact
            </h3>
            <div className="mt-4 space-y-3 text-sm text-ivory/85">
              <div className="flex items-center gap-2.5">
                <User size={16} className="shrink-0 text-gold" />
                <span>Contact Person: {businessInfo.contact_person}</span>
              </div>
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
              {businessInfo.verified_address && (
                <div className="flex items-start gap-2.5">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-gold" />
                  <span>{businessInfo.verified_address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Instagram & Chef */}
          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.2em] text-gold">
              Chef Shravan Kumar
            </h3>
            <p className="mt-4 text-sm text-ivory/75">
              Follow Chef Shravan Kumar on Instagram for culinary glimpses and celebration spreads.
            </p>
            <a
              href={businessInfo.instagram_url}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex items-center gap-2 rounded-full border border-gold/50 px-4 py-2 text-xs font-semibold uppercase tracking-[0.14em] text-gold-light transition hover:bg-gold hover:text-charcoal"
            >
              <Instagram size={15} /> @chef_shravankumar
            </a>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-ivory/60 sm:flex-row">
          <p>
            © {new Date().getFullYear()} {businessInfo.business_name}. Serving delicious memories
            since {businessInfo.established_year}.
          </p>
          <Link
            to="/admin"
            className="inline-flex items-center gap-1.5 text-ivory/65 transition hover:text-gold-light"
          >
            <ShieldCheck size={14} /> Admin Portal
          </Link>
        </div>
      </div>
    </footer>
  );
}
