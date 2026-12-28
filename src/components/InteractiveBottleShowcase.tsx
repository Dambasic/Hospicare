import { useState } from 'react'
import { Link } from 'react-router-dom'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowRight, Sparkles, ShieldCheck } from 'lucide-react'
import { PRODUCTS, type CategorySlug } from '../data/products'
import { COMPANY } from '../config/company'

interface BottleTab {
  id: string
  label: string
  shortLabel: string
  accent: string
  liquidTint: string
  categorySlug: CategorySlug
  description: string
}

const BOTTLE_TABS: BottleTab[] = [
  {
    id: 'pain-relief',
    label: 'Pain Relief & Muscle Care',
    shortLabel: 'Pain Relief',
    accent: '#087EBB',
    liquidTint: 'from-[#087EBB]/12 via-[#16B6B0]/8 to-[#123B67]/12',
    categorySlug: 'pain-relief-muscle-care',
    description: 'Verified Hospicare formulations listed under Pain Relief & Muscle Care.',
  },
  {
    id: 'digestive',
    label: 'Digestive Care',
    shortLabel: 'Digestive Care',
    accent: '#16B6B0',
    liquidTint: 'from-[#16B6B0]/14 via-[#62B96B]/8 to-[#087EBB]/10',
    categorySlug: 'digestive-care',
    description: 'Pantoprazole + Domperidone and Rabeprazole + Domperidone combinations.',
  },
  {
    id: 'antibiotic-antiviral',
    label: 'Antibiotic, Antiviral & Allergy',
    shortLabel: 'Anti-Infective',
    accent: '#123B67',
    liquidTint: 'from-[#123B67]/14 via-[#087EBB]/10 to-[#16B6B0]/10',
    categorySlug: 'analgesic-antibiotic-care',
    description: 'Antibiotic, antiviral, allergy, and corticosteroid care listings.',
  },
  {
    id: 'respiratory-vitamin',
    label: 'Respiratory & Vitamin Care',
    shortLabel: 'Vitamin & Resp.',
    accent: '#62B96B',
    liquidTint: 'from-[#62B96B]/14 via-[#16B6B0]/10 to-[#087EBB]/10',
    categorySlug: 'respiratory-vitamin-care',
    description: 'Vitamin D3 formulations, oral solutions, and respiratory support items.',
  },
  {
    id: 'vascular-iv',
    label: 'IV, Infusion & Surgical',
    shortLabel: 'IV & Infusion',
    accent: '#087EBB',
    liquidTint: 'from-[#087EBB]/14 via-[#16B6B0]/14 to-[#123B67]/10',
    categorySlug: 'vascular-access-infusion',
    description: 'Gravity infusion sets, IV cannulas, stopcocks, and vascular access essentials.',
  },
]

export function InteractiveBottleShowcase() {
  const [activeTab, setActiveTab] = useState<BottleTab>(BOTTLE_TABS[0])

  const displayedProducts = PRODUCTS.filter((p) => {
    if (activeTab.id === 'antibiotic-antiviral') {
      return (
        p.categories.includes('analgesic-antibiotic-care') ||
        p.categories.includes('antiviral-allergy-care')
      )
    }
    return p.categories.includes(activeTab.categorySlug)
  }).slice(0, 9)

  return (
    <section className="py-20 lg:py-28 bg-gradient-to-b from-white via-[#F3F8FC] to-white relative overflow-hidden">
      {/* Decorative soft ambient orbs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 -left-24 h-80 w-80 rounded-full bg-[#087EBB]/10 blur-3xl animate-float-slow"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-16 -right-24 h-96 w-96 rounded-full bg-[#16B6B0]/12 blur-3xl animate-float-gentle"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
          {/* LEFT: Editorial Copy & Category Switcher */}
          <div className="lg:col-span-5 space-y-6 order-2 lg:order-1">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EAF3FA] border border-[#DCE7F2] px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#087EBB]">
              <Sparkles className="h-3.5 w-3.5 text-[#16B6B0]" />
              Interactive Portfolio Vial
            </span>

            <h2 className="font-[var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#123B67] tracking-tight leading-[1.12]">
              Explore Our Care Range in One{' '}
              <span className="text-brand-gradient">Signature Showcase</span>
            </h2>

            <p className="text-base text-[#52677D] leading-relaxed">
              Select a therapeutic or supply group to preview verified Hospicare
              Health Solutions listings inside our clinical glass vial display.
              Click any item on the label to view full details and send an
              enquiry.
            </p>

            {/* Interactive Pill Tabs */}
            <div className="flex flex-wrap gap-2.5 pt-2" role="tablist" aria-label="Portfolio vial categories">
              {BOTTLE_TABS.map((tab) => {
                const isActive = tab.id === activeTab.id
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab)}
                    className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all cursor-pointer border ${
                      isActive
                        ? 'bg-[#123B67] text-white border-[#123B67] shadow-[0_8px_20px_rgba(18,59,103,0.22)]'
                        : 'bg-white text-[#172C42] border-[#DCE7F2] hover:border-[#087EBB] hover:text-[#087EBB]'
                    }`}
                  >
                    {tab.shortLabel}
                  </button>
                )
              })}
            </div>

            <div className="pt-2 space-y-3">
              <p className="text-sm font-medium text-[#123B67]">
                {activeTab.description}
              </p>
              <Link
                to={`/products?category=${activeTab.categorySlug}`}
                className="inline-flex items-center gap-2 text-sm font-bold text-[#087EBB] hover:text-[#123B67] transition-colors group"
              >
                Explore full {activeTab.shortLabel} catalogue
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            <div className="rounded-2xl bg-white/90 border border-[#DCE7F2] p-4 flex items-start gap-3 shadow-sm">
              <ShieldCheck className="h-5 w-5 text-[#62B96B] shrink-0 mt-0.5" />
              <p className="text-xs text-[#52677D] leading-relaxed">
                Displays verified Hospicare catalogue items only. No pricing or
                MRP shown. Third-party company portfolios remain separated.
              </p>
            </div>
          </div>

          {/* RIGHT: Custom Animated Crystal-Clear Glass Vial / Bottle */}
          <div className="lg:col-span-7 flex justify-center items-center order-1 lg:order-2 relative py-4">
            {/* Soft shadow under the vial */}
            <div
              aria-hidden="true"
              className="absolute bottom-2 left-1/2 -translate-x-1/2 w-[72%] max-w-[360px] h-8 rounded-full bg-[#123B67]/16 blur-xl"
            />

            {/* Floating mini accent badge top-right */}
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex items-center gap-2.5 absolute top-14 right-2 lg:right-0 z-20 rounded-2xl bg-white/95 backdrop-blur-md border border-[#DCE7F2] px-4 py-2.5 shadow-[0_14px_30px_rgba(18,59,103,0.12)]"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#62B96B] relative">
                <span className="absolute inset-0 rounded-full bg-[#62B96B] animate-pulse-ring" />
              </span>
              <div className="text-left leading-tight">
                <span className="block text-xs font-bold text-[#123B67]">65 Verified Items</span>
                <span className="block text-[10px] text-[#52677D]">Pharma &amp; Surgical</span>
              </div>
            </motion.div>

            {/* Floating mini accent badge bottom-left */}
            <motion.div
              animate={{ y: [0, 8, 0] }}
              transition={{ duration: 5.6, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="hidden sm:flex items-center gap-2.5 absolute bottom-16 left-2 lg:left-0 z-20 rounded-2xl bg-[#123B67] text-white px-4 py-2.5 shadow-[0_14px_30px_rgba(18,59,103,0.22)]"
            >
              <Sparkles className="h-4 w-4 text-[#16B6B0]" />
              <span className="text-xs font-semibold">Click any label item</span>
            </motion.div>

            {/* THE GLASS VIAL / BOTTLE */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="relative w-full max-w-[440px] flex flex-col items-center select-none"
            >
              {/* 1. Brushed Metallic Silver Crimp Cap */}
              <div className="relative z-10 w-[56%] flex flex-col items-center">
                {/* Cap top rim */}
                <div className="w-[96%] h-3 rounded-t-xl bg-gradient-to-r from-[#cfd8e3] via-[#f8fafc] to-[#b5c2d1] border border-white/80 shadow-inner" />
                {/* Cap body */}
                <div className="relative w-full h-14 sm:h-16 rounded-b-lg bg-gradient-to-r from-[#9aa9bc] via-[#eef3f8] via-50% to-[#8f9fb3] border-x border-b border-white/60 shadow-[0_10px_22px_rgba(18,59,103,0.18)] flex items-center justify-center overflow-hidden">
                  {/* Specular vertical stripe */}
                  <div className="absolute inset-y-0 left-[22%] w-5 bg-gradient-to-r from-transparent via-white/75 to-transparent" />
                  <div className="relative flex items-center gap-2 bg-white/65 backdrop-blur-xs rounded-full px-3 py-1 border border-white/70 shadow-sm">
                    <img
                      src={COMPANY.logo}
                      alt=""
                      className="h-5 w-5 object-contain"
                    />
                    <span className="font-[var(--font-display)] text-[11px] font-extrabold tracking-[0.12em] text-[#123B67] uppercase">
                      Hospicare
                    </span>
                  </div>
                </div>
                {/* Dark Rubber Stopper Ring */}
                <div className="w-[82%] h-4 bg-gradient-to-r from-[#172C42] via-[#2c4764] to-[#122234] shadow-inner" />
              </div>

              {/* 2. Bottle Neck */}
              <div className="relative w-[62%] h-6 bg-gradient-to-r from-[#dceaf6]/90 via-white/95 to-[#c9dfee]/90 border-x border-white/80 shadow-inner" />

              {/* 3. Bottle Curved Shoulders + Cylindrical Glass Body */}
              <div className="relative w-full rounded-t-[68px] rounded-b-[42px] p-[3px] bg-gradient-to-b from-white via-[#cfe5f5] to-[#a9cee8] shadow-[0_30px_70px_rgba(18,59,103,0.16)]">
                <div
                  className={`relative w-full rounded-t-[65px] rounded-b-[39px] bg-gradient-to-br ${activeTab.liquidTint} backdrop-blur-sm overflow-hidden px-4 sm:px-6 pt-8 pb-7 border border-white/90`}
                >
                  {/* Realistic vertical glass reflections */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-3 w-7 bg-gradient-to-r from-white/75 via-white/35 to-transparent rounded-full"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 right-4 w-4 bg-gradient-to-l from-white/60 to-transparent rounded-full"
                  />

                  {/* Liquid surface meniscus line near shoulder */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-11 left-3 right-3 h-[2px] rounded-full bg-gradient-to-r from-transparent via-[#16B6B0]/45 to-transparent"
                  />

                  {/* Animated micro-bubbles */}
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-12 left-10 h-2.5 w-2.5 rounded-full bg-white/70 border border-[#087EBB]/20 animate-bubble-1" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-6 right-14 h-3 w-3 rounded-full bg-white/65 border border-[#16B6B0]/25 animate-bubble-2" />
                  <span aria-hidden="true" className="pointer-events-none absolute bottom-20 left-1/2 h-2 w-2 rounded-full bg-white/75 animate-bubble-3" />

                  {/* Animated sweeping glass light sheen */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 w-24 bg-gradient-to-r from-transparent via-white/40 to-transparent animate-bottle-sheen"
                  />

                  {/* 4. Glossy Front Pharmaceutical Label */}
                  <div className="relative z-10 rounded-3xl bg-white/95 backdrop-blur-md border border-[#DCE7F2] shadow-[0_14px_32px_rgba(18,59,103,0.09)] overflow-hidden">
                    {/* Label Header Strip */}
                    <div
                      className="px-5 py-3.5 text-white flex items-center justify-between gap-2 transition-colors duration-300"
                      style={{
                        background: `linear-gradient(120deg, #123B67 0%, ${activeTab.accent} 100%)`,
                      }}
                    >
                      <div className="min-w-0">
                        <span className="block text-[10px] font-bold uppercase tracking-[0.14em] text-white/80">
                          Hospicare Portfolio
                        </span>
                        <span className="block font-[var(--font-display)] text-sm sm:text-base font-extrabold truncate">
                          {activeTab.label}
                        </span>
                      </div>
                      <span className="shrink-0 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/20 text-[11px] font-bold">
                        {displayedProducts.length}
                      </span>
                    </div>

                    {/* Label Product Grid with smooth AnimatePresence transition */}
                    <div className="p-4 sm:p-5 min-h-[280px] bg-gradient-to-b from-white to-[#F3F8FC]/60">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={activeTab.id}
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: 'easeOut' }}
                          className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                        >
                          {displayedProducts.map((product) => (
                            <Link
                              key={product.id}
                              to={`/products/${product.id}`}
                              className="group/item rounded-xl border border-[#E2ECF5] bg-white px-3 py-2.5 hover:border-[#087EBB] hover:bg-[#F3F8FC] hover:shadow-sm transition-all flex flex-col justify-between"
                            >
                              <span className="text-[12.5px] font-bold text-[#123B67] group-hover/item:text-[#087EBB] transition-colors leading-tight">
                                {product.name}
                              </span>
                              <span className="mt-1 text-[10px] text-[#52677D] line-clamp-1">
                                {product.composition || product.variant || product.category}
                              </span>
                            </Link>
                          ))}
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Label Footer */}
                    <div className="px-5 py-2.5 border-t border-[#EAF3FA] bg-white flex items-center justify-between text-[10px] font-semibold text-[#52677D]">
                      <span className="text-[#123B67]">{COMPANY.tagline}</span>
                      <span className="text-[#087EBB]">No MRP Displayed</span>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  )
}
