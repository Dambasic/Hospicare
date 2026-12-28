import { ShieldCheck, Info } from 'lucide-react'
import { PageMeta } from '../components/PageMeta'
import { SectionHeading } from '../components/SectionHeading'
import { BRAND_GROUP_META, PARTNER_BRANDS } from '../data/brands'

const GROUP_ORDER: Array<keyof typeof BRAND_GROUP_META> = [
  'medical-surgical',
  'branded-innovator',
  'generic',
  'branded-generic',
]

export function PartnerBrandsPage() {
  return (
    <>
      <PageMeta
        title="Partner Brands | Hospicare Health Solutions"
        description="Explore recognized medical, surgical, and pharmaceutical brands referenced in the Hospicare Health Solutions catalogues."
      />

      <section className="relative bg-[#0B2542] text-white py-18 lg:py-22 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 right-0 h-80 w-80 rounded-full bg-[#16B6B0]/20 blur-3xl"
        />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 max-w-3xl">
          <span className="inline-flex items-center gap-2 rounded-full bg-white/12 border border-white/20 px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] text-[#8cebe7] mb-4">
            Brand Portfolio
          </span>
          <h1 className="font-[var(--font-display)] text-4xl sm:text-5xl font-extrabold tracking-tight">
            Partner &amp; Associated Brands
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/80 leading-relaxed">
            Recognized medical, surgical, and pharmaceutical brands referenced
            across the official Hospicare Health Solutions catalogues.
          </p>
        </div>
      </section>

      <div className="bg-[#F3F8FC] py-16 space-y-16">
        {GROUP_ORDER.map((groupKey) => {
          const meta = BRAND_GROUP_META[groupKey]
          const brands = PARTNER_BRANDS.filter((b) => b.group === groupKey)
          return (
            <section key={groupKey} className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <SectionHeading
                eyebrow={groupKey === 'medical-surgical' ? 'Medical & Surgical' : 'Pharmaceutical'}
                title={meta.title}
                description={meta.subtitle}
                align="left"
              />

              <div className="mt-8 grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {brands.map((brand) => (
                  <div
                    key={brand.id}
                    className="flex flex-col items-center justify-center rounded-2xl bg-white border border-[#DCE7F2] h-28 p-5 shadow-[0_2px_10px_rgba(18,59,103,0.04)] hover:border-[#087EBB]/40 hover:shadow-md transition-all text-center"
                  >
                    {brand.logo ? (
                      <img
                        src={brand.logo}
                        alt={`${brand.name} official logo`}
                        loading="lazy"
                        className="max-h-14 max-w-full object-contain"
                      />
                    ) : (
                      <span className="font-[var(--font-display)] text-base sm:text-lg font-bold text-[#123B67] tracking-tight">
                        {brand.name}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </section>
          )
        })}

        {/* Transparency Reference Banner */}
        <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6">
          <div className="rounded-2xl bg-white border border-[#DCE7F2] p-6 sm:p-8 flex items-start gap-4 shadow-sm">
            <div className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#EAF3FA] text-[#087EBB]">
              <Info className="h-5 w-5" />
            </div>
            <div>
              <h3 className="font-[var(--font-display)] text-lg font-bold text-[#123B67]">
                Third-Party Brand Representation Note
              </h3>
              <p className="mt-2 text-sm text-[#52677D] leading-relaxed">
                All company names and logos remain the trademarks of their
                respective owners. Official artwork extracted from the supplied
                Hospicare catalogues is displayed above; brands without a
                separately supplied logo file are shown in clean text rather than
                using fabricated logos. External company catalogues (including
                American Remedies, Hetero Healthcare, and Senores Pharmaceuticals)
                are kept separate and are not attributed to Hospicare Health
                Solutions as manufacturer.
              </p>
              <div className="mt-4 inline-flex items-center gap-2 text-xs font-semibold text-[#123B67]">
                <ShieldCheck className="h-4 w-4 text-[#62B96B]" />
                No fabricated logos or unverified manufacturer claims.
              </div>
            </div>
          </div>

          {/* Supplied Trusted Pharma Brands Sheet */}
          <div className="rounded-3xl bg-white border border-[#DCE7F2] p-4 sm:p-6 shadow-sm">
            <p className="text-xs font-bold uppercase tracking-wider text-[#087EBB] mb-4 px-2">
              Official Pharmaceutical Catalogue Reference — Page 7 of 7
            </p>
            <img
              src="/images/brand/trusted-pharma-brands.png"
              alt="Hospicare Health Solutions Our Trusted Brands reference sheet"
              loading="lazy"
              className="w-full rounded-2xl border border-[#EAF3FA]"
            />
          </div>
        </section>
      </div>
    </>
  )
}
