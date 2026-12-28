import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { FILTER_CATEGORIES, PRODUCTS, SHOWCASE_CATEGORIES } from '../data/products'

export function CategoriesPage() {
  return (
    <>
      <PageMeta
        title="Product Categories | Hospicare Health Solutions"
        description="Browse pharmaceutical and medical & surgical product categories supplied by Hospicare Health Solutions."
      />

      <section className="relative bg-[#0B2542] text-white py-18 lg:py-22 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#087EBB]/25 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#8cebe7] mb-4">
            Structured Portfolio
          </span>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight">
            Product Categories
          </h1>
          <p className="mt-4 max-w-2xl text-base sm:text-lg text-white/80 leading-relaxed">
            Browse our six core supply groups or jump straight into any
            specialized pharmaceutical or medical &amp; surgical subcategory.
          </p>
        </div>
      </section>

      {/* Primary 6 Showcase Categories */}
      <section className="py-16 lg:py-20 bg-[#F3F8FC]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {SHOWCASE_CATEGORIES.map((cat, idx) => {
              const count = PRODUCTS.filter((p) =>
                p.categories.some((c) => cat.filterCategories.includes(c))
              ).length
              return (
                <motion.div
                  key={cat.slug}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.15 }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                >
                  <Link
                    to={`/products?category=${cat.slug}`}
                    className="group flex h-full flex-col bg-white rounded-2xl overflow-hidden border border-[#DCE7F2] shadow-sm hover:shadow-[0_18px_40px_rgba(18,59,103,0.12)] hover:border-[#087EBB]/40 transition-all hover:-translate-y-1"
                  >
                    <div className="aspect-[4/3] overflow-hidden bg-[#EAF3FA] relative">
                      <img
                        src={cat.image}
                        alt={cat.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <span className="absolute bottom-3 left-3 rounded-full bg-[#123B67]/90 text-white text-xs font-semibold px-3 py-1 backdrop-blur-sm">
                        {count} items
                      </span>
                    </div>
                    <div className="flex flex-1 flex-col p-6">
                      <h2 className="font-[var(--font-display)] text-xl font-bold text-[#123B67] group-hover:text-[#087EBB] transition-colors">
                        {cat.title}
                      </h2>
                      <p className="mt-2 text-sm text-[#52677D] leading-relaxed flex-1">
                        {cat.shortDescription}
                      </p>
                      <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-[#087EBB]">
                        Explore Category
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Detailed Subcategories */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12">
          <div>
            <h2 className="font-[var(--font-display)] text-2xl font-extrabold text-[#123B67] mb-6">
              Pharmaceutical Subcategories
            </h2>
            <div className="space-y-3">
              {FILTER_CATEGORIES.filter((c) => c.type === 'pharmaceutical').map((sub) => {
                const count = PRODUCTS.filter((p) =>
                  sub.slug !== 'all' && p.categories.includes(sub.slug)
                ).length
                return (
                  <Link
                    key={sub.slug}
                    to={`/products?category=${sub.slug}`}
                    className="flex items-center justify-between rounded-xl border border-[#DCE7F2] px-5 py-4 hover:border-[#087EBB] hover:bg-[#F3F8FC] transition-colors group"
                  >
                    <div>
                      <span className="block font-semibold text-[#123B67] group-hover:text-[#087EBB]">
                        {sub.label}
                      </span>
                      <span className="text-xs text-[#52677D]">{count} listed formulations</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#087EBB] transition-transform group-hover:translate-x-1" />
                  </Link>
                )
              })}
            </div>
          </div>

          <div>
            <h2 className="font-[var(--font-display)] text-2xl font-extrabold text-[#123B67] mb-6">
              Medical &amp; Surgical Subcategories
            </h2>
            <div className="space-y-3">
              {FILTER_CATEGORIES.filter((c) => c.type === 'medical-surgical').map((sub) => {
                const count = PRODUCTS.filter((p) =>
                  sub.slug !== 'all' && p.categories.includes(sub.slug)
                ).length
                return (
                  <Link
                    key={sub.slug}
                    to={`/products?category=${sub.slug}`}
                    className="flex items-center justify-between rounded-xl border border-[#DCE7F2] px-5 py-4 hover:border-[#087EBB] hover:bg-[#F3F8FC] transition-colors group"
                  >
                    <div>
                      <span className="block font-semibold text-[#123B67] group-hover:text-[#087EBB]">
                        {sub.label}
                      </span>
                      <span className="text-xs text-[#52677D]">{count} listed supplies</span>
                    </div>
                    <ArrowRight className="h-4 w-4 text-[#087EBB] transition-transform group-hover:translate-x-1" />
                  </Link>
                )
              })}
            </div>
          </div>
        </div>
      </section>
    </>
  )
}
