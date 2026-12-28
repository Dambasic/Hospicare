import { Link } from 'react-router-dom'
import { MessageCircle, Mail, Phone, MapPin, ArrowUpRight } from 'lucide-react'
import { COMPANY, buildWhatsAppUrl } from '../config/company'

const QUICK_LINKS = [
  { label: 'Home', to: '/' },
  { label: 'About Us', to: '/about' },
  { label: 'Products Catalogue', to: '/products' },
  { label: 'Product Categories', to: '/categories' },
  { label: 'Partner Brands', to: '/partner-brands' },
  { label: 'Contact Us', to: '/contact' },
]

const CATEGORY_LINKS = [
  { label: 'Pharmaceutical Products', to: '/products?category=pharmaceutical-products' },
  { label: 'Medical & Surgical Supplies', to: '/products?category=fluid-therapy-wound-care' },
  { label: 'Injection & Infusion Supplies', to: '/products?category=vascular-access-infusion' },
  { label: 'Infection Control & PPE', to: '/products?category=infection-control-ppe' },
  { label: 'Patient Care Products', to: '/products?category=patient-care-support' },
  { label: 'Respiratory & Hospital Essentials', to: '/products?category=respiratory-dialysis-supplies' },
]

export function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-[#0B2542] text-white relative overflow-hidden">
      {/* Subtle decorative top border gradient */}
      <div className="h-1 w-full bg-gradient-to-r from-[#123B67] via-[#087EBB] to-[#16B6B0]" />

      {/* Ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-32 h-96 w-96 rounded-full bg-[#16B6B0]/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -left-24 h-80 w-80 rounded-full bg-[#087EBB]/12 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 pt-16 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-4 space-y-5">
            <Link to="/" className="inline-flex items-center gap-3">
              <div className="bg-white rounded-xl p-1.5 shadow-sm">
                <img
                  src={COMPANY.logo}
                  alt="Hospicare Health Solutions logo"
                  loading="lazy"
                  width={44}
                  height={44}
                  className="h-10 w-10 object-contain"
                />
              </div>
              <div className="leading-tight">
                <span className="block font-[var(--font-display)] text-lg font-extrabold tracking-tight text-white">
                  Hospicare
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#16B6B0]">
                  Health Solutions
                </span>
              </div>
            </Link>

            <p className="text-sm font-semibold text-[#62B96B] tracking-wide">
              {COMPANY.tagline}
            </p>

            <p className="text-sm text-white/75 leading-relaxed max-w-sm">
              {COMPANY.description}
            </p>

            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#62B96B] hover:bg-[#53a75c] text-white px-5 py-2.5 text-sm font-semibold shadow-md transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              Enquire on WhatsApp
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-2">
            <h3 className="font-[var(--font-display)] text-sm font-bold uppercase tracking-wider text-white mb-5">
              Quick Links
            </h3>
            <ul className="space-y-3">
              {QUICK_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/72 hover:text-[#16B6B0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Product Categories */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-display)] text-sm font-bold uppercase tracking-wider text-white mb-5">
              Product Categories
            </h3>
            <ul className="space-y-3">
              {CATEGORY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-sm text-white/72 hover:text-[#16B6B0] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Placeholders */}
          <div className="lg:col-span-3">
            <h3 className="font-[var(--font-display)] text-sm font-bold uppercase tracking-wider text-white mb-5">
              Contact Information
            </h3>
            <ul className="space-y-4 text-sm text-white/75">
              <li className="flex items-start gap-3">
                <MapPin className="h-4 w-4 text-[#16B6B0] mt-0.5 shrink-0" />
                <span>
                  {COMPANY.contact.addressLine1}
                  <br />
                  {COMPANY.contact.addressLine2}
                  <br />
                  {COMPANY.contact.cityStatePin}
                </span>
              </li>
              <li className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#16B6B0] shrink-0" />
                <a href={COMPANY.contact.phoneHref} className="hover:text-white transition-colors">
                  {COMPANY.contact.phoneDisplay}
                </a>
              </li>
              <li className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#16B6B0] shrink-0" />
                <a
                  href={`mailto:${COMPANY.contact.email}`}
                  className="hover:text-white transition-colors break-all"
                >
                  {COMPANY.contact.email}
                </a>
              </li>
            </ul>
            {COMPANY.usingPlaceholderContact && (
              <p className="mt-4 text-[11px] text-white/45 leading-relaxed">
                Contact placeholders configured in <code className="text-white/65">src/config/company.ts</code>.
              </p>
            )}
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-white/12 flex flex-col md:flex-row items-center justify-between gap-5 text-xs text-white/55">
          <div className="text-center md:text-left space-y-1">
            <p>© {year} {COMPANY.name}. All rights reserved.</p>
            <p>
              Product information is for professional reference only. Medicines should be used only under qualified medical supervision.
            </p>
          </div>

          <a
            href="https://pehchaandigital.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-3 rounded-full bg-white/[0.06] hover:bg-white/[0.12] border border-white/15 hover:border-white/30 px-4 py-2 transition-all shrink-0"
            aria-label="Website designed and developed by Pehchaan Digital"
          >
            <span className="text-[11px] font-medium text-white/65 group-hover:text-white/90 transition-colors">
              Designed &amp; Built by
            </span>
            <img
              src="/images/brand/pehchaan-digital-logo.png"
              alt="Pehchaan Digital"
              loading="lazy"
              className="h-6 w-auto object-contain opacity-95 group-hover:opacity-100 transition-opacity"
            />
          </a>
        </div>
      </div>
    </footer>
  )
}
