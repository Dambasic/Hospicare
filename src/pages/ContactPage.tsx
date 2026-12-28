import { useState, useEffect } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  MessageCircle,
  Send,
  AlertCircle,
} from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { PRODUCTS } from '../data/products'
import {
  COMPANY,
  buildMailtoUrl,
  buildWhatsAppUrl,
} from '../config/company'

export function ContactPage() {
  const [searchParams] = useSearchParams()
  const preselectedProduct = searchParams.get('product') || ''

  // Business Enquiry State
  const [bizName, setBizName] = useState('')
  const [bizOrg, setBizOrg] = useState('')
  const [bizPhone, setBizPhone] = useState('')
  const [bizEmail, setBizEmail] = useState('')
  const [bizMessage, setBizMessage] = useState('')

  // Product Enquiry State
  const [prodSelected, setProdSelected] = useState(preselectedProduct || PRODUCTS[0].name)
  const [prodName, setProdName] = useState('')
  const [prodOrg, setProdOrg] = useState('')
  const [prodQty, setProdQty] = useState('')
  const [prodNotes, setProdNotes] = useState('')

  useEffect(() => {
    if (preselectedProduct) {
      setProdSelected(preselectedProduct)
    }
  }, [preselectedProduct])

  const handleBusinessSubmit = (e: React.FormEvent, channel: 'whatsapp' | 'email') => {
    e.preventDefault()
    const summary = `Hello Hospicare Health Solutions, I would like to enquire about your products.\n\nName: ${bizName}\nOrganization: ${bizOrg || 'N/A'}\nPhone: ${bizPhone || 'N/A'}\nEmail: ${bizEmail || 'N/A'}\n\nMessage:\n${bizMessage}`

    if (channel === 'whatsapp') {
      window.open(buildWhatsAppUrl(summary), '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = buildMailtoUrl(
        `Business Enquiry from ${bizName || 'Website Visitor'}`,
        summary
      )
    }
  }

  const handleProductSubmit = (e: React.FormEvent, channel: 'whatsapp' | 'email') => {
    e.preventDefault()
    const summary = `Hello Hospicare Health Solutions, I would like to enquire about ${prodSelected}.\n\nName: ${prodName}\nOrganization: ${prodOrg || 'N/A'}\nQuantity / Requirement: ${prodQty || 'To be discussed'}\nNotes: ${prodNotes || 'Please share availability and details.'}`

    if (channel === 'whatsapp') {
      window.open(buildWhatsAppUrl(summary), '_blank', 'noopener,noreferrer')
    } else {
      window.location.href = buildMailtoUrl(
        `Product Enquiry: ${prodSelected}`,
        summary
      )
    }
  }

  return (
    <>
      <PageMeta
        title="Contact Us | Hospicare Health Solutions"
        description="Get in touch with Hospicare Health Solutions for pharmaceutical product enquiries, medical supplies, and institutional healthcare distribution."
      />

      {/* Page Header */}
      <section className="relative bg-[#0B2542] text-white py-18 lg:py-22 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#16B6B0]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#8cebe7] mb-4">
            Get in Touch
          </span>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight">
            Contact Hospicare Health Solutions
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
            Connect with our team for pharmaceutical products, medical &amp;
            surgical consumables, or institutional supply enquiries via WhatsApp
            or email.
          </p>
        </div>
      </section>

      <section className="py-16 bg-[#F3F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Placeholder Notice Banner (editable via src/config/company.ts) */}
          {COMPANY.usingPlaceholderContact && (
            <div className="rounded-2xl bg-amber-50 border border-amber-200 px-5 py-4 flex items-start gap-3 text-amber-900">
              <AlertCircle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
              <p className="text-xs sm:text-sm leading-relaxed">
                <strong>Editable Contact Configuration:</strong> Placeholder
                contact details are currently displayed below. Update{' '}
                <code className="font-semibold bg-amber-100 px-1.5 py-0.5 rounded">
                  src/config/company.ts
                </code>{' '}
                with your official phone number, WhatsApp number, email address,
                and business address.
              </p>
            </div>
          )}

          {/* Contact Details Cards */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-white rounded-2xl border border-[#DCE7F2] p-6 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#087EBB] mb-4">
                <Phone className="h-5 w-5" />
              </div>
              <h2 className="font-[var(--font-display)] text-base font-bold text-[#123B67]">
                Phone
              </h2>
              <a
                href={COMPANY.contact.phoneHref}
                className="mt-1.5 block text-sm text-[#52677D] hover:text-[#087EBB] transition-colors"
              >
                {COMPANY.contact.phoneDisplay}
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-[#DCE7F2] p-6 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#087EBB] mb-4">
                <Mail className="h-5 w-5" />
              </div>
              <h2 className="font-[var(--font-display)] text-base font-bold text-[#123B67]">
                Email
              </h2>
              <a
                href={`mailto:${COMPANY.contact.email}`}
                className="mt-1.5 block text-sm text-[#52677D] hover:text-[#087EBB] transition-colors break-all"
              >
                {COMPANY.contact.email}
              </a>
            </div>

            <div className="bg-white rounded-2xl border border-[#DCE7F2] p-6 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#087EBB] mb-4">
                <MapPin className="h-5 w-5" />
              </div>
              <h2 className="font-[var(--font-display)] text-base font-bold text-[#123B67]">
                Address
              </h2>
              <p className="mt-1.5 text-sm text-[#52677D] leading-relaxed">
                {COMPANY.contact.addressLine1}
                <br />
                {COMPANY.contact.addressLine2}, {COMPANY.contact.cityStatePin}
              </p>
            </div>

            <div className="bg-white rounded-2xl border border-[#DCE7F2] p-6 shadow-sm">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#62B96B]/15 text-[#3e8d47] mb-4">
                <Clock className="h-5 w-5" />
              </div>
              <h2 className="font-[var(--font-display)] text-base font-bold text-[#123B67]">
                Business Hours
              </h2>
              <p className="mt-1.5 text-sm text-[#52677D] leading-relaxed">
                {COMPANY.contact.businessHours}
              </p>
            </div>
          </div>

          {/* Direct Action Buttons */}
          <div className="flex flex-wrap gap-4">
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#62B96B] hover:bg-[#52a35b] text-white px-7 py-3.5 text-sm font-bold shadow-md transition-all hover:-translate-y-0.5"
            >
              <MessageCircle className="h-4 w-4" />
              Chat on WhatsApp
            </a>
            <a
              href={buildMailtoUrl(
                'General Enquiry — Hospicare Health Solutions',
                COMPANY.defaultWhatsAppMessage
              )}
              className="inline-flex items-center gap-2 rounded-full bg-[#123B67] hover:bg-[#0B2542] text-white px-7 py-3.5 text-sm font-bold shadow-md transition-all hover:-translate-y-0.5"
            >
              <Mail className="h-4 w-4" />
              Send Email Enquiry
            </a>
          </div>

          {/* Forms Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Business Enquiry Form */}
            <form
              id="enquiry"
              onSubmit={(e) => handleBusinessSubmit(e, 'whatsapp')}
              className="bg-white rounded-3xl border border-[#DCE7F2] p-7 sm:p-9 shadow-[0_8px_28px_rgba(18,59,103,0.06)] space-y-5"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#087EBB]">
                  Institutional &amp; Trade
                </span>
                <h2 className="mt-1 font-[var(--font-display)] text-2xl font-extrabold text-[#123B67]">
                  Business Enquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-[#52677D]">
                  No backend required — submitting opens a pre-filled WhatsApp
                  message or email draft ready to send.
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="biz-name" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="biz-name"
                    type="text"
                    required
                    value={bizName}
                    onChange={(e) => setBizName(e.target.value)}
                    placeholder="Dr. / Mr. / Ms."
                    className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                  />
                </div>
                <div>
                  <label htmlFor="biz-org" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    Hospital / Clinic / Pharmacy
                  </label>
                  <input
                    id="biz-org"
                    type="text"
                    value={bizOrg}
                    onChange={(e) => setBizOrg(e.target.value)}
                    placeholder="Organization name"
                    className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="biz-phone" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    Phone / WhatsApp
                  </label>
                  <input
                    id="biz-phone"
                    type="tel"
                    value={bizPhone}
                    onChange={(e) => setBizPhone(e.target.value)}
                    placeholder="+91 ..."
                    className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                  />
                </div>
                <div>
                  <label htmlFor="biz-email" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    Email Address
                  </label>
                  <input
                    id="biz-email"
                    type="email"
                    value={bizEmail}
                    onChange={(e) => setBizEmail(e.target.value)}
                    placeholder="name@organization.com"
                    className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="biz-message" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  Enquiry Details *
                </label>
                <textarea
                  id="biz-message"
                  required
                  rows={4}
                  value={bizMessage}
                  onChange={(e) => setBizMessage(e.target.value)}
                  placeholder="Tell us about your supply requirements, categories of interest, or partnership enquiry..."
                  className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#62B96B] hover:bg-[#52a35b] text-white px-5 py-3 text-sm font-bold shadow-sm transition-colors cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Send via WhatsApp
                </button>
                <button
                  type="button"
                  onClick={(e) => handleBusinessSubmit(e, 'email')}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B67] hover:bg-[#0B2542] text-white px-5 py-3 text-sm font-semibold shadow-sm transition-colors cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send via Email
                </button>
              </div>
            </form>

            {/* Product Enquiry Form */}
            <form
              id="product-enquiry"
              onSubmit={(e) => handleProductSubmit(e, 'whatsapp')}
              className="bg-white rounded-3xl border border-[#DCE7F2] p-7 sm:p-9 shadow-[0_8px_28px_rgba(18,59,103,0.06)] space-y-5"
            >
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#16B6B0]">
                  Item-Specific Request
                </span>
                <h2 className="mt-1 font-[var(--font-display)] text-2xl font-extrabold text-[#123B67]">
                  Product Enquiry Form
                </h2>
                <p className="mt-1.5 text-sm text-[#52677D]">
                  Select any item from the Hospicare catalogue to generate a
                  pre-filled enquiry message automatically.
                </p>
              </div>

              <div>
                <label htmlFor="prod-select" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  Select Product *
                </label>
                <select
                  id="prod-select"
                  value={prodSelected}
                  onChange={(e) => setProdSelected(e.target.value)}
                  className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                >
                  {PRODUCTS.map((p) => (
                    <option key={p.id} value={p.name}>
                      {p.name} — ({p.category})
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="prod-name" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    Your Name *
                  </label>
                  <input
                    id="prod-name"
                    type="text"
                    required
                    value={prodName}
                    onChange={(e) => setProdName(e.target.value)}
                    placeholder="Full name"
                    className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                  />
                </div>
                <div>
                  <label htmlFor="prod-org" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                    Organization
                  </label>
                  <input
                    id="prod-org"
                    type="text"
                    value={prodOrg}
                    onChange={(e) => setProdOrg(e.target.value)}
                    placeholder="Clinic / Hospital / Store"
                    className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="prod-qty" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  Estimated Quantity / Pack Requirement
                </label>
                <input
                  id="prod-qty"
                  type="text"
                  value={prodQty}
                  onChange={(e) => setProdQty(e.target.value)}
                  placeholder="e.g. 50 boxes / institutional monthly supply"
                  className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15"
                />
              </div>

              <div>
                <label htmlFor="prod-notes" className="block text-xs font-semibold text-[#123B67] mb-1.5">
                  Additional Notes
                </label>
                <textarea
                  id="prod-notes"
                  rows={3}
                  value={prodNotes}
                  onChange={(e) => setProdNotes(e.target.value)}
                  placeholder="Size preference, delivery city, or additional items to include..."
                  className="w-full rounded-xl border border-[#DCE7F2] bg-[#F3F8FC] px-4 py-2.5 text-sm text-[#172C42] focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15 resize-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row gap-3 pt-1">
                <button
                  type="submit"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-brand-gradient text-white px-5 py-3 text-sm font-bold shadow-sm transition-all hover:-translate-y-0.5 cursor-pointer"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire on WhatsApp
                </button>
                <button
                  type="button"
                  onClick={(e) => handleProductSubmit(e, 'email')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#123B67] text-[#123B67] hover:bg-[#F3F8FC] px-5 py-3 text-sm font-semibold transition-colors cursor-pointer"
                >
                  <Mail className="h-4 w-4" />
                  Email Draft
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </>
  )
}
