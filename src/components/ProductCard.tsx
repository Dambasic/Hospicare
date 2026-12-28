import { Link } from 'react-router-dom'
import { ArrowRight, Maximize2 } from 'lucide-react'
import type { Product } from '../data/products'

interface ProductCardProps {
  product: Product
  onZoom?: (product: Product) => void
}

export function ProductCard({ product, onZoom }: ProductCardProps) {
  const isPharma = product.productType === 'pharmaceutical'

  return (
    <article className="group flex flex-col bg-white rounded-2xl border border-[#DCE7F2] overflow-hidden shadow-[0_2px_12px_rgba(18,59,103,0.04)] hover:shadow-[0_18px_38px_rgba(18,59,103,0.11)] hover:border-[#087EBB]/35 transition-all duration-300 hover:-translate-y-1">
      {/* Image Container */}
      <div className="relative aspect-[4/3] bg-[#F3F8FC] overflow-hidden flex items-center justify-center p-5">
        <img
          src={product.image}
          alt={product.name}
          loading="lazy"
          className="h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />

        {/* Type Badge */}
        <span
          className={`absolute top-3 left-3 inline-flex items-center rounded-full px-2.5 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm ${
            isPharma
              ? 'bg-[#123B67]/90 text-white'
              : 'bg-[#16B6B0]/15 text-[#0f7d78] border border-[#16B6B0]/30'
          }`}
        >
          {isPharma ? 'Pharmaceutical' : 'Medical & Surgical'}
        </span>

        {/* Optional Lightbox Zoom Trigger */}
        {onZoom && (
          <button
            type="button"
            onClick={() => onZoom(product)}
            aria-label={`Zoom image of ${product.name}`}
            className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-[#123B67] border border-[#DCE7F2] shadow-sm opacity-0 group-hover:opacity-100 focus-visible:opacity-100 transition-opacity hover:bg-white cursor-pointer"
          >
            <Maximize2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      {/* Content */}
      <div className="flex flex-1 flex-col p-5">
        <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-[#087EBB] mb-1.5">
          {product.category}
        </p>

        <h3 className="font-[var(--font-display)] text-[17px] font-bold text-[#123B67] leading-snug mb-2 group-hover:text-[#087EBB] transition-colors">
          <Link to={`/products/${product.id}`} className="focus:outline-none">
            {product.name}
          </Link>
        </h3>

        <p className="text-sm text-[#52677D] leading-relaxed line-clamp-2 mb-3">
          {product.description}
        </p>

        {product.variant && (
          <p className="text-xs font-medium text-[#123B67] bg-[#F3F8FC] border border-[#EAF3FA] rounded-lg px-2.5 py-1 inline-block self-start mb-4">
            {product.variant}
          </p>
        )}

        <div className="mt-auto pt-3 border-t border-[#EAF3FA] flex items-center justify-between gap-2">
          <Link
            to={`/products/${product.id}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#123B67] group-hover:text-[#087EBB] transition-colors"
          >
            View Details
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </article>
  )
}
