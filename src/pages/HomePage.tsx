import { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  ArrowUpRight,
  Pill,
  Stethoscope,
  Hospital,
  Truck,
  Layers,
  ShieldPlus,
  HeadphonesIcon,
  CheckCircle2,
  PackageCheck,
  Pause,
  Play,
  Activity,
} from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { ProductCard } from '../components/ProductCard'
import { InteractiveBottleShowcase } from '../components/InteractiveBottleShowcase'
import { AnimatedPulseDivider } from '../components/AnimatedPulseDivider'
import { PRODUCTS, SHOWCASE_CATEGORIES } from '../data/products'
import { PARTNER_BRANDS } from '../data/brands'
import { COMPANY } from '../config/company'

const BUSINESS_HIGHLIGHTS = [
  {
    icon: Pill,
    title: 'Pharmaceutical Products',
    subtitle: 'Pain relief, digestive care, antibiotics, antiviral, allergy, and vitamin essentials.',
    accent: 'text-[#087EBB] bg-[#EAF3FA]',
  },
  {
    icon: Stethoscope,
    title: 'Medical & Surgical Supplies',
    subtitle: 'Vascular access, syringes, PPE, wound care, and clinical consumables.',
    accent: 'text-[#0f7d78] bg-[#16B6B0]/12',
  },
  {
    icon: Hospital,
    title: 'Hospital Essentials',
    subtitle: 'Patient care items, IV fluids, respiratory masks, and dialysis supplies.',
    accent: 'text-[#123B67] bg-[#123B67]/8',
  },
  {
    icon: Truck,
    title: 'Healthcare Distribution',
    subtitle: 'Structured supply support for clinics, pharmacies, hospitals, and buyers.',
    accent: 'text-[#3e8d47] bg-[#62B96B]/14',
  },
]

const WHY_CHOOSE = [
  {
    icon: Layers,
    title: 'Diverse Healthcare Portfolio',
    description:
      'Access both pharmaceutical formulations and daily medical & surgical consumables from one coordinated catalogue.',
  },
  {
    icon: ShieldPlus,
    title: 'Medical & Pharmaceutical Solutions',
    description:
      'Product categories organized around clinical workflows—from vascular access and PPE to digestive and respiratory care.',
  },
  {
    icon: HeadphonesIcon,
    title: 'Professional Business Support',
    description:
      'Responsive enquiry handling via email and WhatsApp for hospitals, clinics, pharmacies, and institutional buyers.',
  },
  {
    icon: PackageCheck,
    title: 'Commitment to Reliable Supply',
    description:
      'Focused on dependable product availability, clear product communication, and long-term healthcare partnerships.',
  },
]

export function HomePage() {
  const [marqueePaused, setMarqueePaused] = useState(false)
  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 8)
  const verifiedLogos = PARTNER_BRANDS.filter((b) => b.verifiedArtwork && b.logo)

  return (
    <>
      <PageMeta
        title="Hospicare Health Solutions | Pharmaceutical & Medical Supplies"
        description="Delivering dependable pharmaceutical products, medical supplies, surgical consumables and healthcare essentials with a commitment to quality, reliability and better healthcare."
      />

      {/* ================================================================
          SECTION 1 — HERO
      ================================================================= */}
      <section className="relative overflow-hidden bg-[#0B2542] text-white min-h-[620px] lg:min-h-[690px] flex items-center">
        {/* LCP Hero Photograph */}
        <img
          src="/images/hero/hero-healthcare.jpg"
          alt="Modern pharmaceutical laboratory and healthcare professionals representing Hospicare Health Solutions"
          fetchPriority="high"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />

        {/* Sophisticated dark-navy to translucent gradient overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#0B2542]/95 via-[#123B67]/82 to-[#0B2542]/32"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#0B2542]/70 via-transparent to-transparent"
        />

        {/* Subtle decorative floating teal aura */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 right-1/4 h-72 w-72 rounded-full bg-[#16B6B0]/20 blur-3xl animate-float-slow"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20 lg:py-28 w-full">
          <div className="max-w-2xl">
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="inline-flex items-center gap-2 rounded-full bg-white/12 backdrop-blur-md border border-white/20 px-4 py-1.5 text-xs font-semibold tracking-wider uppercase text-[#8cebe7] mb-6"
            >
              <span className="h-2 w-2 rounded-full bg-[#62B96B]" />
              {COMPANY.tagline}
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.08, ease: 'easeOut' }}
              className="font-[var(--font-display)] text-4xl sm:text-5xl lg:text-[56px] font-extrabold tracking-tight leading-[1.08] text-white"
            >
              Your Trusted Partner in{' '}
              <span className="text-[#5eead4]">Healthcare</span> &amp;{' '}
              Pharmaceutical Solutions.
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.16, ease: 'easeOut' }}
              className="mt-6 text-base sm:text-lg text-white/84 leading-relaxed max-w-xl"
            >
              Delivering dependable pharmaceutical products, medical supplies and
              healthcare essentials with a commitment to quality, reliability and
              better healthcare.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, delay: 0.24, ease: 'easeOut' }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <Link
                to="/products"
                className="btn-shine inline-flex items-center gap-2 rounded-full bg-[#16B6B0] hover:bg-[#129d98] px-7 py-3.5 text-sm sm:text-base font-bold text-[#0B2542] shadow-[0_12px_28px_rgba(22,182,176,0.35)] transition-all hover:-translate-y-0.5"
              >
                Explore Our Products
                <ArrowRight className="h-4 w-4" />
              </Link>

              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded-full bg-white/10 hover:bg-white/18 backdrop-blur-md border border-white/25 px-7 py-3.5 text-sm sm:text-base font-semibold text-white transition-all hover:-translate-y-0.5"
              >
                Contact Our Team
                <ArrowUpRight className="h-4 w-4" />
              </Link>
            </motion.div>
          </div>

          {/* Floating Hero Glass Accent Badges (desktop) */}
          <div className="hidden xl:flex flex-col gap-4 absolute right-8 top-1/2 -translate-y-1/2 z-10">
            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.35 }}
              className="animate-float-slow rounded-2xl bg-white/12 backdrop-blur-md border border-white/25 p-4 w-60 shadow-2xl"
            >
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#16B6B0]/25 text-[#5eead4]">
                  <Activity className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">65 Catalogue Items</p>
                  <p className="text-[11px] text-white/75">Pharma &amp; Surgical Range</p>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.5 }}
              className="animate-float-gentle rounded-2xl bg-white/12 backdrop-blur-md border border-white/25 p-4 w-60 shadow-2xl ml-6"
            >
              <div className="flex items-center gap-3">
                <span className="h-2.5 w-2.5 rounded-full bg-[#62B96B] relative ml-1.5">
                  <span className="absolute inset-0 rounded-full bg-[#62B96B] animate-pulse-ring" />
                </span>
                <div>
                  <p className="text-sm font-bold text-white">Hospital &amp; Clinic Ready</p>
                  <p className="text-[11px] text-white/75">Direct Business Enquiries</p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 2 — TRUST & BUSINESS OVERVIEW
      ================================================================= */}
      <section className="relative -mt-12 z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {BUSINESS_HIGHLIGHTS.map((item, idx) => {
            const Icon = item.icon
            return (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.45, delay: idx * 0.06, ease: 'easeOut' }}
                className="bg-white rounded-2xl border border-[#DCE7F2] p-6 shadow-[0_14px_34px_rgba(18,59,103,0.08)] hover:shadow-[0_18px_40px_rgba(18,59,103,0.12)] transition-all hover:-translate-y-1"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${item.accent} mb-4`}
                >
                  <Icon className="h-6 w-6" />
                </div>
                <h2 className="font-[var(--font-display)] text-[17px] font-bold text-[#123B67]">
                  {item.title}
                </h2>
                <p className="mt-2 text-sm text-[#52677D] leading-relaxed">
                  {item.subtitle}
                </p>
              </motion.div>
            )
          })}
        </div>
      </section>

      {/* ================================================================
          SECTION 3 — ABOUT HOSPICARE
      ================================================================= */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-6 space-y-6">
              <SectionHeading
                eyebrow="About Hospicare"
                title="Committed to Better Health. Focused on Reliable Healthcare."
                description="Hospicare Health Solutions is focused on supplying pharmaceutical products, medical equipment, surgical consumables and essential healthcare products. We aim to support hospitals, clinics, healthcare professionals and institutional buyers through dependable product availability and professional service."
                align="left"
              />

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                {[
                  'Hospital & clinic supplies',
                  'Pharmaceutical product portfolio',
                  'Surgical & wound care consumables',
                  'Direct institutional enquiry support',
                ].map((point) => (
                  <li key={point} className="flex items-center gap-2.5 text-sm font-medium text-[#172C42]">
                    <CheckCircle2 className="h-5 w-5 text-[#62B96B] shrink-0" />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="pt-3 flex flex-wrap gap-4">
                <Link
                  to="/about"
                  className="inline-flex items-center gap-2 rounded-full bg-[#123B67] hover:bg-[#0B2542] text-white px-6 py-3 text-sm font-semibold transition-all hover:-translate-y-0.5 shadow-sm"
                >
                  Learn More About Us
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-full border border-[#DCE7F2] hover:border-[#087EBB] hover:bg-[#F3F8FC] text-[#123B67] px-6 py-3 text-sm font-semibold transition-colors"
                >
                  Browse Catalogue
                </Link>
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: 'easeOut' }}
              className="lg:col-span-6 relative"
            >
              <div className="relative rounded-3xl overflow-hidden bg-[#F3F8FC] border border-[#DCE7F2] p-6 sm:p-8 shadow-[0_24px_60px_rgba(18,59,103,0.10)]">
                <div className="bg-clinical-grid absolute inset-0 opacity-70 pointer-events-none" />
                <div className="relative grid grid-cols-2 gap-4">
                  <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#EAF3FA]">
                    <img
                      src="/images/categories/pharmaceutical-products.png"
                      alt="Hospicare pharmaceutical product range"
                      loading="lazy"
                      className="w-full h-36 sm:h-44 object-contain"
                    />
                    <p className="mt-2 text-xs font-bold text-[#123B67] text-center">
                      Pharmaceutical Range
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#EAF3FA] translate-y-6">
                    <img
                      src="/images/categories/injection-infusion.jpg"
                      alt="Injection and infusion supplies"
                      loading="lazy"
                      className="w-full h-36 sm:h-44 object-cover rounded-xl"
                    />
                    <p className="mt-2 text-xs font-bold text-[#123B67] text-center">
                      Infusion &amp; Vascular
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#EAF3FA]">
                    <img
                      src="/images/categories/infection-control-ppe.png"
                      alt="Infection control and PPE supplies"
                      loading="lazy"
                      className="w-full h-36 sm:h-44 object-contain"
                    />
                    <p className="mt-2 text-xs font-bold text-[#123B67] text-center">
                      Infection Control &amp; PPE
                    </p>
                  </div>
                  <div className="rounded-2xl bg-white p-4 shadow-sm border border-[#EAF3FA] translate-y-6">
                    <img
                      src="/images/categories/respiratory-essentials.png"
                      alt="Respiratory and hospital essentials"
                      loading="lazy"
                      className="w-full h-36 sm:h-44 object-contain"
                    />
                    <p className="mt-2 text-xs font-bold text-[#123B67] text-center">
                      Respiratory Essentials
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* ================================================================
          INTERACTIVE GLASS VIAL / BOTTLE SHOWCASE
      ================================================================= */}
      <AnimatedPulseDivider className="bg-white pt-4" />
      <InteractiveBottleShowcase />

      {/* ================================================================
          SECTION 4 — OUR PRODUCT CATEGORIES
      ================================================================= */}
      <section className="py-20 lg:py-28 bg-[#F3F8FC] relative overflow-hidden">
        <div className="bg-clinical-grid absolute inset-0 opacity-60 pointer-events-none" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Our Product Categories"
            title="Comprehensive Healthcare Supply Categories"
            description="Explore our structured portfolio spanning pharmaceutical formulations, surgical consumables, infusion devices, PPE, patient care, and respiratory supplies."
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SHOWCASE_CATEGORIES.map((cat, idx) => (
              <motion.div
                key={cat.slug}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: idx * 0.05, ease: 'easeOut' }}
              >
                <Link
                  to={`/products?category=${cat.slug}`}
                  className="group flex h-full flex-col bg-white rounded-2xl overflow-hidden border border-[#DCE7F2] shadow-[0_4px_18px_rgba(18,59,103,0.05)] hover:shadow-[0_20px_42px_rgba(18,59,103,0.12)] hover:border-[#087EBB]/40 transition-all duration-300 hover:-translate-y-1.5"
                >
                  <div className="aspect-[4/3] overflow-hidden bg-[#EAF3FA]">
                    <img
                      src={cat.image}
                      alt={cat.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                  </div>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-[var(--font-display)] text-xl font-bold text-[#123B67] group-hover:text-[#087EBB] transition-colors">
                      {cat.title}
                    </h3>
                    <p className="mt-2.5 text-sm text-[#52677D] leading-relaxed flex-1">
                      {cat.shortDescription}
                    </p>
                    <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#087EBB] group-hover:text-[#123B67] transition-colors">
                      Explore Category
                      <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 5 — FEATURED PRODUCTS
      ================================================================= */}
      <section className="py-20 lg:py-28 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Featured Portfolio"
              title="Selected Catalogue Highlights"
              description="Representative pharmaceutical products and medical supplies from the official Hospicare Health Solutions catalogue."
              align="left"
            />
            <Link
              to="/products"
              className="inline-flex items-center gap-2 rounded-full border border-[#123B67] text-[#123B67] hover:bg-[#123B67] hover:text-white px-6 py-2.5 text-sm font-semibold transition-colors shrink-0 self-start md:self-auto"
            >
              View All 65 Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 6 — WHY CHOOSE HOSPICARE
      ================================================================= */}
      <section className="py-20 lg:py-28 bg-[#0B2542] text-white relative overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-0 right-0 h-[420px] w-[420px] rounded-full bg-[#087EBB]/18 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 h-[360px] w-[360px] rounded-full bg-[#16B6B0]/14 blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Why Choose Hospicare"
            title="Built for Healthcare Professionals & Institutional Buyers"
            description="Practical product organization, transparent enquiry support, and a commitment to dependable healthcare supply."
            light
          />

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {WHY_CHOOSE.map((block, idx) => {
              const Icon = block.icon
              return (
                <motion.div
                  key={block.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.07, ease: 'easeOut' }}
                  className="rounded-2xl bg-white/[0.06] backdrop-blur-sm border border-white/12 p-7 hover:bg-white/[0.10] hover:border-[#16B6B0]/50 transition-all duration-300"
                >
                  <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-[#087EBB] to-[#16B6B0] text-white shadow-lg mb-5">
                    <Icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-[var(--font-display)] text-lg font-bold text-white leading-snug">
                    {block.title}
                  </h3>
                  <p className="mt-3 text-sm text-white/75 leading-relaxed">
                    {block.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          SECTION 7 — PARTNER BRANDS (INFINITE MARQUEE + PAUSE CONTROL)
      ================================================================= */}
      <section className="py-20 lg:py-24 bg-[#F3F8FC] overflow-hidden">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Partner & Associated Brands"
            title="Recognized Healthcare & Medical Brands"
            description="Official logos of recognized medical and surgical brands featured in our supplies catalogue."
          />

          <div className="mt-6 flex justify-center">
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE7F2] px-4 py-1.5 text-xs font-semibold text-[#123B67] hover:border-[#087EBB] hover:text-[#087EBB] transition-colors shadow-xs cursor-pointer"
            >
              {marqueePaused ? (
                <>
                  <Play className="h-3.5 w-3.5" />
                  Play Brand Scroll
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5" />
                  Pause Brand Scroll
                </>
              )}
            </button>
          </div>
        </div>

        {/* Seamless Marquee Strip */}
        <div className="marquee-wrap relative mt-10 w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-20 bg-gradient-to-r from-[#F3F8FC] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-20 bg-gradient-to-l from-[#F3F8FC] to-transparent"
          />

          <div
            className={`flex w-max gap-5 animate-marquee ${
              marqueePaused ? 'animate-marquee-paused' : ''
            }`}
          >
            {[...verifiedLogos, ...verifiedLogos].map((brand, i) => (
              <div
                key={`${brand.id}-${i}`}
                className="flex shrink-0 items-center justify-center rounded-2xl bg-white border border-[#DCE7F2] w-44 h-24 p-4 shadow-[0_4px_14px_rgba(18,59,103,0.05)] hover:border-[#087EBB]/45 hover:shadow-md transition-all"
                title={brand.name}
              >
                <img
                  src={brand.logo}
                  alt={`${brand.name} logo`}
                  loading="lazy"
                  className="max-h-12 max-w-full object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="mt-10 text-center">
          <Link
            to="/partner-brands"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#087EBB] hover:text-[#123B67] transition-colors"
          >
            View All Partner &amp; Associated Brands
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* ================================================================
          SECTION 8 — CALL TO ACTION
      ================================================================= */}
      <section className="py-20 lg:py-24 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="relative overflow-hidden rounded-3xl bg-brand-gradient animate-gradient-shift px-6 py-14 sm:px-12 sm:py-16 lg:px-16 text-center text-white shadow-[0_24px_60px_rgba(8,126,187,0.28)]">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -left-24 h-72 w-72 rounded-full bg-white/10 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-[#62B96B]/25 blur-3xl"
            />

            <div className="relative mx-auto max-w-2xl">
              <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl lg:text-[42px] font-extrabold tracking-tight leading-tight">
                Let's Build a Healthier Tomorrow Together.
              </h2>
              <p className="mt-4 text-base sm:text-lg text-white/88 leading-relaxed">
                Looking for pharmaceutical products or reliable medical supply
                solutions? Connect with our team for product enquiries and
                business opportunities.
              </p>

              <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
                <Link
                  to="/contact#enquiry"
                  className="inline-flex items-center gap-2 rounded-full bg-white text-[#123B67] hover:bg-[#F3F8FC] px-8 py-3.5 text-sm sm:text-base font-bold shadow-lg transition-all hover:-translate-y-0.5"
                >
                  Enquire Now
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-full bg-[#0B2542]/45 hover:bg-[#0B2542]/65 border border-white/30 text-white px-8 py-3.5 text-sm sm:text-base font-semibold transition-all hover:-translate-y-0.5"
                >
                  Contact Us
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
