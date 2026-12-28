import { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import {
  ArrowLeft,
  MessageCircle,
  Mail,
  Maximize2,
  ShieldAlert,
  FlaskConical,
  Package,
  Tag,
} from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { ProductCard } from '../components/ProductCard'
import { Lightbox } from '../components/Lightbox'
import { getProductById, getRelatedProducts } from '../data/products'
import { buildMailtoUrl, buildProductWhatsAppUrl } from '../config/company'

export function ProductDetailPage() {
  const { id } = useParams<{ id: string }>()
  const product = id ? getProductById(id) : undefined
  const [lightboxOpen, setLightboxOpen] = useState(false)

  if (!product) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-24 text-center">
        <PageMeta
          title="Product Not Found | Hospicare Health Solutions"
          description="The requested product could not be found in our catalogue."
        />
        <h1 className="font-[var(--font-display)] text-3xl font-extrabold text-[#123B67]">
          Product Not Found
        </h1>
        <p className="mt-3 text-[#52677D]">
          The item you are looking for may have moved or does not exist in our catalogue.
        </p>
        <Link
          to="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#123B67] text-white px-6 py-3 text-sm font-semibold hover:bg-[#0B2542] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
    )
  }

  const isPharma = product.productType === 'pharmaceutical'
  const related = getRelatedProducts(product, 4)

  const emailHref = buildMailtoUrl(
    `Product Enquiry: ${product.name}`,
    `Hello Hospicare Health Solutions,\n\nI would like to enquire about:\nProduct: ${product.name}\nCategory: ${product.category}\n${product.composition ? `Composition: ${product.composition}\n` : ''}${product.variant ? `Variant / Size: ${product.variant}\n` : ''}\nPlease share availability and further details.\n\nThank you.`
  )

  return (
    <>
      <PageMeta
        title={`${product.name} | Hospicare Health Solutions`}
        description={`${product.name} — ${product.description}`}
      />

      {/* Breadcrumb */}
      <div className="bg-[#F3F8FC] border-b border-[#DCE7F2]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-4 flex flex-wrap items-center gap-2 text-xs sm:text-sm text-[#52677D]">
          <Link to="/" className="hover:text-[#087EBB] transition-colors">
            Home
          </Link>
          <span>/</span>
          <Link to="/products" className="hover:text-[#087EBB] transition-colors">
            Products
          </Link>
          <span>/</span>
          <span className="font-semibold text-[#123B67]">{product.name}</span>
        </div>
      </div>

      {/* Main Product Section */}
      <section className="py-12 lg:py-16 bg-white">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Link
            to="/products"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#087EBB] hover:text-[#123B67] mb-8 transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Catalogue
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-start">
            {/* Large Product Image */}
            <div className="lg:col-span-6">
              <div className="relative rounded-3xl bg-[#F3F8FC] border border-[#DCE7F2] p-8 sm:p-12 flex items-center justify-center min-h-[360px] sm:min-h-[460px] shadow-[0_12px_36px_rgba(18,59,103,0.06)] group">
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-h-[380px] w-auto max-w-full object-contain transition-transform duration-500 group-hover:scale-105"
                />
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Open full-size image preview"
                  className="absolute bottom-4 right-4 inline-flex items-center gap-1.5 rounded-full bg-white border border-[#DCE7F2] px-3.5 py-2 text-xs font-semibold text-[#123B67] shadow-sm hover:bg-[#EAF3FA] transition-colors cursor-pointer"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                  Zoom
                </button>
              </div>
              {product.imageKind === 'catalogue-artwork' && (
                <p className="mt-3 text-center text-[11px] text-[#52677D]">
                  Packaging visual sourced from the supplied Hospicare catalogue for reference. Verify official packaging upon order confirmation.
                </p>
              )}
            </div>

            {/* Product Details */}
            <div className="lg:col-span-6 space-y-6">
              <div>
                <span
                  className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold tracking-wide mb-4 ${
                    isPharma
                      ? 'bg-[#123B67] text-white'
                      : 'bg-[#16B6B0]/15 text-[#0f7d78] border border-[#16B6B0]/30'
                  }`}
                >
                  {isPharma ? 'Pharmaceutical Product' : 'Medical & Surgical Supply'}
                </span>

                <h1 className="font-[var(--font-display)] text-3xl sm:text-4xl font-extrabold text-[#123B67] tracking-tight">
                  {product.name}
                </h1>

                <p className="mt-2 text-sm font-semibold text-[#087EBB]">
                  {product.category}
                </p>
              </div>

              <p className="text-base text-[#172C42] leading-relaxed">
                {product.description}
              </p>

              {/* Verified Specifications Card */}
              <div className="rounded-2xl bg-[#F3F8FC] border border-[#DCE7F2] divide-y divide-[#DCE7F2]">
                <div className="p-4 flex items-start gap-3">
                  <Tag className="h-5 w-5 text-[#087EBB] mt-0.5 shrink-0" />
                  <div>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#52677D]">
                      Category
                    </span>
                    <span className="text-sm font-semibold text-[#123B67]">
                      {product.category}
                    </span>
                  </div>
                </div>

                {product.composition && (
                  <div className="p-4 flex items-start gap-3">
                    <FlaskConical className="h-5 w-5 text-[#087EBB] mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#52677D]">
                        Verified Composition
                      </span>
                      <span className="text-sm font-semibold text-[#123B67]">
                        {product.composition}
                      </span>
                    </div>
                  </div>
                )}

                {product.variant && (
                  <div className="p-4 flex items-start gap-3">
                    <Package className="h-5 w-5 text-[#087EBB] mt-0.5 shrink-0" />
                    <div>
                      <span className="block text-[11px] font-bold uppercase tracking-wider text-[#52677D]">
                        Available Size / Variant
                      </span>
                      <span className="text-sm font-semibold text-[#123B67]">
                        {product.variant}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              {/* Enquiry CTAs */}
              <div className="flex flex-col sm:flex-row gap-3 pt-2">
                <a
                  href={buildProductWhatsAppUrl(product.name, product.category)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 inline-flex items-center justify-center gap-2 rounded-full bg-[#62B96B] hover:bg-[#52a35b] text-white px-6 py-3.5 text-sm font-bold shadow-md transition-all hover:-translate-y-0.5"
                >
                  <MessageCircle className="h-4 w-4" />
                  Enquire About This Product
                </a>

                <a
                  href={emailHref}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#123B67] hover:bg-[#0B2542] text-white px-6 py-3.5 text-sm font-semibold shadow-sm transition-all hover:-translate-y-0.5"
                >
                  <Mail className="h-4 w-4" />
                  Email Enquiry
                </a>
              </div>

              <div className="text-center sm:text-left">
                <Link
                  to={`/contact?product=${encodeURIComponent(product.name)}#product-enquiry`}
                  className="text-xs font-semibold text-[#087EBB] hover:underline"
                >
                  Or fill out our product enquiry form →
                </Link>
              </div>

              {/* Medical Reference Disclaimer (Mandatory for Pharmaceutical Products) */}
              {isPharma && (
                <div className="rounded-2xl bg-[#EAF3FA]/75 border border-[#087EBB]/25 p-4 flex items-start gap-3">
                  <ShieldAlert className="h-5 w-5 text-[#123B67] shrink-0 mt-0.5" />
                  <p className="text-xs text-[#172C42] leading-relaxed">
                    <strong>Professional Reference Notice:</strong> Product
                    information displayed here is strictly for professional and
                    business reference. Medicines should be used only under the
                    guidance and supervision of a qualified medical practitioner.
                    We do not offer treatment recommendations or self-medication
                    advice.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      {related.length > 0 && (
        <section className="py-16 bg-[#F3F8FC] border-t border-[#DCE7F2]">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-[var(--font-display)] text-2xl sm:text-3xl font-extrabold text-[#123B67] mb-8">
              Related Products
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {related.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </div>
        </section>
      )}

      <Lightbox
        open={lightboxOpen}
        src={product.image}
        alt={product.name}
        caption={`${product.name} — ${product.category}`}
        onClose={() => setLightboxOpen(false)}
      />
    </>
  )
}
