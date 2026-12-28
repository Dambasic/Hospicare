import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight, Building2, HeartHandshake, PackageCheck, Pill, Stethoscope, ShieldCheck } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { COMPANY } from '../config/company'

const PILLARS = [
  {
    icon: Pill,
    title: 'Pharmaceutical Supply',
    description:
      'Focused range covering pain relief, muscle care, digestive care, analgesics, antibiotics, antiviral, allergy, respiratory, and vitamin formulations.',
  },
  {
    icon: Stethoscope,
    title: 'Medical & Surgical Consumables',
    description:
      'Practical clinical essentials spanning vascular access, infusion tubing, disposable syringes, PPE, wound care, fluid therapy, and patient care.',
  },
  {
    icon: Building2,
    title: 'Institutional Focus',
    description:
      'Organized to serve hospitals, clinics, doctors, pharmacies, healthcare distributors, and institutional procurement teams.',
  },
  {
    icon: HeartHandshake,
    title: 'Professional Service',
    description:
      'Dedicated enquiry handling via direct email and WhatsApp communication to simplify product requests and quotation discussions.',
  },
]

export function AboutPage() {
  return (
    <>
      <PageMeta
        title="About Us | Hospicare Health Solutions"
        description="Learn about Hospicare Health Solutions—our mission, healthcare focus, and product portfolio across pharmaceuticals, medical supplies, and surgical consumables."
      />

      {/* Page Header */}
      <section className="relative bg-[#0B2542] text-white py-20 lg:py-24 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#16B6B0]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#8cebe7] mb-5">
              About Hospicare
            </span>
            <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight leading-tight">
              Committed to Better Health. Focused on Reliable Healthcare.
            </h1>
            <p className="mt-5 text-base sm:text-lg text-white/80 leading-relaxed">
              {COMPANY.tagline} — Supporting modern healthcare environments with
              dependable pharmaceutical products and essential medical supplies.
            </p>
          </div>
        </div>
      </section>

      {/* Main Overview */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 space-y-5">
            <SectionHeading
              eyebrow="Our Identity"
              title="Hospicare Health Solutions"
              align="left"
            />
            <p className="text-[#52677D] leading-relaxed">
              Hospicare Health Solutions is focused on supplying pharmaceutical
              products, medical equipment, surgical consumables, and essential
              healthcare products. This website serves as our official digital
              presence to make our product portfolio clear, accessible, and easy
              to enquire about.
            </p>
            <p className="text-[#52677D] leading-relaxed">
              We aim to support hospitals, clinics, healthcare professionals,
              pharmacies, and institutional buyers through dependable product
              availability and responsive business communication.
            </p>
            <div className="pt-2 flex flex-wrap gap-4">
              <Link
                to="/products"
                className="inline-flex items-center gap-2 rounded-full bg-brand-gradient text-white px-6 py-3 text-sm font-semibold shadow-md hover:-translate-y-0.5 transition-all"
              >
                Explore Product Catalogue
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full border border-[#DCE7F2] text-[#123B67] hover:bg-[#F3F8FC] px-6 py-3 text-sm font-semibold transition-colors"
              >
                Contact Our Team
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="rounded-3xl bg-[#F3F8FC] border border-[#DCE7F2] p-8 sm:p-10 shadow-[0_18px_45px_rgba(18,59,103,0.08)] flex flex-col items-center text-center">
              <img
                src={COMPANY.logo}
                alt="Hospicare Health Solutions official logo"
                className="h-44 w-44 sm:h-52 sm:w-52 object-contain rounded-2xl bg-white p-4 shadow-sm border border-[#EAF3FA]"
              />
              <h3 className="mt-6 font-[var(--font-display)] text-2xl font-extrabold text-[#123B67]">
                {COMPANY.name}
              </h3>
              <p className="mt-1 text-sm font-semibold text-[#087EBB]">
                {COMPANY.tagline}
              </p>
              <p className="mt-3 text-xs text-[#52677D] max-w-sm leading-relaxed">
                Pharmaceutical Products • Medical Supplies • Surgical Consumables • Healthcare Distribution
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Pillars */}
      <section className="py-20 bg-[#F3F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="What We Supply"
            title="Core Healthcare Focus Areas"
            description="Structured product categories designed around everyday clinical and institutional requirements."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {PILLARS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.06 }}
                  className="bg-white rounded-2xl border border-[#DCE7F2] p-6 shadow-sm"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#087EBB] mb-4">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-[#123B67]">
                    {item.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-[#52677D] leading-relaxed">
                    {item.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Transparency Note */}
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-2xl bg-[#EAF3FA]/65 border border-[#DCE7F2] p-6 sm:p-8 flex items-start gap-4">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#123B67] text-white">
              <ShieldCheck className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#123B67]">
                Catalogue Integrity &amp; Professional Reference
              </h3>
              <p className="mt-2 text-sm text-[#52677D] leading-relaxed">
                This website presents verified product listings from the Hospicare
                Health Solutions pharmaceutical and medical &amp; surgical catalogues.
                Product pricing and MRP values are intentionally excluded from
                public display—please contact our team directly for current
                business enquiries and availability. All pharmaceutical products
                must be used only under qualified medical supervision.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#087EBB]">
                <PackageCheck className="h-4 w-4" />
                Separate third-party brand catalogues are not attributed to Hospicare.
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
