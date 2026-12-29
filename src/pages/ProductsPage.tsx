import { useMemo, useState, useEffect } from 'react'
import { useSearchParams, Link } from 'react-router-dom'
import { Search, SlidersHorizontal, X, MessageCircle, PackageSearch, ChevronDown } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { Lightbox } from '../components/Lightbox'
import {
  ALL_PRODUCTS,
  AR_FILTER_CATEGORIES,
  FILTER_CATEGORIES,
  type CategorySlug,
  type Product,
  type ProductType,
} from '../data/products'
import { buildWhatsAppUrl } from '../config/company'

const PAGE_SIZE = 24

const ALL_CATEGORY_CHIPS = [
  ...FILTER_CATEGORIES,
  ...AR_FILTER_CATEGORIES,
]

export function ProductsPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const initialCategory = (searchParams.get('category') as CategorySlug | 'all') || 'all'
  const initialType = (searchParams.get('type') as ProductType | 'all') || 'all'

  const [query, setQuery] = useState('')
  const [selectedType, setSelectedType] = useState<'all' | ProductType>(initialType)
  const [selectedCategory, setSelectedCategory] = useState<'all' | CategorySlug>(initialCategory)
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE)
  const [zoomProduct, setZoomProduct] = useState<Product | null>(null)

  useEffect(() => {
    const paramCat = (searchParams.get('category') as CategorySlug | 'all') || 'all'
    const paramType = (searchParams.get('type') as ProductType | 'all') || 'all'
    setSelectedCategory(paramCat)
    setSelectedType(paramType)
    setVisibleCount(PAGE_SIZE)
  }, [searchParams])

  const updateUrl = (nextCat: 'all' | CategorySlug, nextType: 'all' | ProductType) => {
    const params = new URLSearchParams()
    if (nextCat !== 'all') params.set('category', nextCat)
    if (nextType !== 'all') params.set('type', nextType)
    setSearchParams(params, { replace: true })
  }

  const handleCategoryChange = (nextCat: 'all' | CategorySlug) => {
    setSelectedCategory(nextCat)
    setVisibleCount(PAGE_SIZE)
    updateUrl(nextCat, selectedType)
  }

  const handleTypeChange = (nextType: 'all' | ProductType) => {
    setSelectedType(nextType)
    setSelectedCategory('all')
    setVisibleCount(PAGE_SIZE)
    updateUrl('all', nextType)
  }

  const clearAllFilters = () => {
    setQuery('')
    setSelectedType('all')
    setSelectedCategory('all')
    setVisibleCount(PAGE_SIZE)
    setSearchParams({}, { replace: true })
  }

  const pharmaCount = useMemo(
    () => ALL_PRODUCTS.filter((p) => p.productType === 'pharmaceutical').length,
    []
  )
  const medCount = useMemo(
    () => ALL_PRODUCTS.filter((p) => p.productType === 'medical-surgical').length,
    []
  )

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase()
    return ALL_PRODUCTS.filter((product) => {
      if (selectedType !== 'all' && product.productType !== selectedType) {
        return false
      }
      if (selectedCategory !== 'all' && !product.categories.includes(selectedCategory)) {
        return false
      }
      if (q) {
        const haystack = [
          product.name,
          product.category,
          product.description,
          product.composition ?? '',
        ]
          .join(' ')
          .toLowerCase()
        return haystack.includes(q)
      }
      return true
    })
  }, [query, selectedType, selectedCategory])

  const displayedProducts = useMemo(
    () => filteredProducts.slice(0, visibleCount),
    [filteredProducts, visibleCount]
  )

  const visibleChips = useMemo(() => {
    return ALL_CATEGORY_CHIPS.map((chip) => {
      const count =
        chip.slug === 'all'
          ? ALL_PRODUCTS.filter((p) => selectedType === 'all' || p.productType === selectedType).length
          : ALL_PRODUCTS.filter(
              (p) =>
                (selectedType === 'all' || p.productType === selectedType) &&
                p.categories.includes(chip.slug as CategorySlug)
            ).length
      return { ...chip, count }
    }).filter((chip) => chip.slug === 'all' || chip.count > 0)
  }, [selectedType])

  return (
    <>
      <PageMeta
        title="Products Catalogue | Hospicare Health Solutions"
        description={`Explore all ${ALL_PRODUCTS.length} pharmaceutical products, medical supplies, and surgical consumables classified by category.`}
      />

      {/* Page Heading */}
      <section className="relative bg-[#0B2542] text-white py-16 lg:py-20 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 right-0 h-80 w-80 rounded-full bg-[#16B6B0]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#8cebe7] mb-4">
              Complete Product Portfolio
            </span>
            <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight">
              Our Products Catalogue
            </h1>
            <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
              Browse <strong className="text-white">{ALL_PRODUCTS.length} products</strong> —{' '}
              {pharmaCount} pharmaceutical formulations and {medCount} medical &amp; surgical
              supplies organized cleanly by category. Zero MRP or prices displayed.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-[#62B96B] hover:bg-[#52a35b] text-white px-6 py-3 text-sm font-semibold shadow-lg transition-all hover:-translate-y-0.5 self-start lg:self-auto shrink-0"
          >
            <MessageCircle className="h-4 w-4" />
            Quick Catalogue Enquiry
          </a>
        </div>
      </section>

      {/* Search & Filter Toolbar */}
      <section className="sticky top-[76px] z-30 bg-white/95 backdrop-blur-md border-b border-[#DCE7F2] shadow-sm">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 space-y-3.5">
          <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
            {/* Search Input */}
            <div className="relative flex-1 max-w-lg">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#52677D]" />
              <input
                type="search"
                value={query}
                onChange={(e) => {
                  setQuery(e.target.value)
                  setVisibleCount(PAGE_SIZE)
                }}
                placeholder={`Search any of ${ALL_PRODUCTS.length} products by name, category, or composition...`}
                aria-label="Search products"
                className="w-full rounded-full border border-[#DCE7F2] bg-[#F3F8FC] pl-10 pr-9 py-2.5 text-sm text-[#172C42] placeholder:text-[#52677D]/75 focus:bg-white focus:border-[#087EBB] focus:outline-none focus:ring-2 focus:ring-[#087EBB]/15 transition-all"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-[#52677D] hover:text-[#123B67] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* Product Type Tabs */}
            <div className="flex items-center gap-1.5 rounded-full bg-[#F3F8FC] p-1 border border-[#DCE7F2] self-start md:self-auto">
              {[
                { key: 'all' as const, label: `All (${ALL_PRODUCTS.length})` },
                { key: 'pharmaceutical' as const, label: `Pharmaceutical (${pharmaCount})` },
                { key: 'medical-surgical' as const, label: `Medical & Surgical (${medCount})` },
              ].map((tab) => (
                <button
                  key={tab.key}
                  type="button"
                  onClick={() => handleTypeChange(tab.key)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    selectedType === tab.key
                      ? 'bg-[#123B67] text-white shadow-sm'
                      : 'text-[#52677D] hover:text-[#123B67]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {/* Scrollable Category Chips */}
          <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
            <SlidersHorizontal className="h-4 w-4 text-[#087EBB] shrink-0 mr-1" />
            {visibleChips.map((chip) => {
              const active = selectedCategory === chip.slug
              return (
                <button
                  key={chip.slug}
                  type="button"
                  onClick={() => handleCategoryChange(chip.slug)}
                  className={`whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold border transition-all cursor-pointer ${
                    active
                      ? 'bg-[#087EBB] text-white border-[#087EBB] shadow-sm'
                      : 'bg-white text-[#52677D] border-[#DCE7F2] hover:border-[#087EBB]/50 hover:text-[#123B67]'
                  }`}
                >
                  {chip.label} ({chip.count})
                </button>
              )
            })}
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="py-12 lg:py-16 bg-[#F3F8FC] min-h-[52vh]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-[#52677D]">
              Showing{' '}
              <span className="font-bold text-[#123B67]">
                {displayedProducts.length}
              </span>{' '}
              of{' '}
              <span className="font-bold text-[#123B67]">
                {filteredProducts.length}
              </span>{' '}
              matching {filteredProducts.length === 1 ? 'product' : 'products'}
              {(selectedCategory !== 'all' || selectedType !== 'all' || query) && (
                <button
                  type="button"
                  onClick={clearAllFilters}
                  className="ml-3 text-xs font-semibold text-[#087EBB] hover:underline cursor-pointer"
                >
                  Reset all filters
                </button>
              )}
            </p>

            <Link
              to="/contact#product-enquiry"
              className="text-xs font-semibold text-[#087EBB] hover:text-[#123B67] transition-colors"
            >
              Need bulk or institutional supply? Request a Quote →
            </Link>
          </div>

          {displayedProducts.length > 0 ? (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {displayedProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onZoom={(p) => setZoomProduct(p)}
                  />
                ))}
              </div>

              {visibleCount < filteredProducts.length && (
                <div className="mt-12 text-center">
                  <button
                    type="button"
                    onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
                    className="inline-flex items-center gap-2 rounded-full bg-[#123B67] hover:bg-[#0B2542] text-white px-8 py-3.5 text-sm font-bold shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
                  >
                    Load More Products ({filteredProducts.length - visibleCount} remaining)
                    <ChevronDown className="h-4 w-4" />
                  </button>
                </div>
              )}
            </>
          ) : (
            <div className="rounded-3xl bg-white border border-[#DCE7F2] px-6 py-20 text-center max-w-xl mx-auto shadow-sm">
              <div className="mx-auto mb-4 inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF3FA] text-[#087EBB]">
                <PackageSearch className="h-8 w-8" />
              </div>
              <h2 className="font-[var(--font-display)] text-2xl font-bold text-[#123B67]">
                No matching products found
              </h2>
              <p className="mt-2 text-sm text-[#52677D] leading-relaxed">
                We couldn't find any catalogue items matching{' '}
                {query ? (
                  <span className="font-semibold text-[#123B67]">"{query}"</span>
                ) : (
                  'the selected filters'
                )}
                . Reset your filters to browse all {ALL_PRODUCTS.length} listings.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#123B67] hover:bg-[#0B2542] text-white px-6 py-2.5 text-sm font-semibold transition-colors cursor-pointer"
              >
                Show All {ALL_PRODUCTS.length} Products
              </button>
            </div>
          )}

          {/* Reference Notice */}
          <p className="mt-12 text-center text-xs text-[#52677D] max-w-2xl mx-auto leading-relaxed">
            No pricing or MRP information is displayed publicly. Product details are
            provided for professional healthcare reference only. Medicines should be
            used only under qualified medical supervision.
          </p>
        </div>
      </section>

      {/* Lightbox Zoom Modal */}
      <Lightbox
        open={Boolean(zoomProduct)}
        src={zoomProduct?.image ?? ''}
        alt={zoomProduct?.name ?? 'Product image preview'}
        caption={
          zoomProduct
            ? `${zoomProduct.name} — ${zoomProduct.category}`
            : undefined
        }
        onClose={() => setZoomProduct(null)}
      />
    </>
  )
}
