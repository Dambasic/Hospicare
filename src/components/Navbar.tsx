import { useEffect, useState, useRef } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Menu, X, ArrowUpRight, Pill, Stethoscope, Syringe, ShieldCheck, HeartPulse, Wind } from 'lucide-react'
import { AnimatePresence, motion } from 'framer-motion'
import { COMPANY } from '../config/company'

const PRODUCT_MENU_ITEMS = [
  { label: 'All Products', to: '/products', desc: 'Browse complete 65-item catalogue', icon: ArrowUpRight },
  { label: 'Pharmaceutical Products', to: '/products?category=pharmaceutical-products', desc: 'Pain relief, digestive, antibiotic & more', icon: Pill },
  { label: 'Medical & Surgical Supplies', to: '/products?category=fluid-therapy-wound-care', desc: 'IV fluids, cotton, gauze & dressings', icon: Stethoscope },
  { label: 'Injection & Infusion', to: '/products?category=vascular-access-infusion', desc: 'IV sets, cannulas & syringes', icon: Syringe },
  { label: 'Infection Control & PPE', to: '/products?category=infection-control-ppe', desc: 'Gloves, masks, caps & sanitizers', icon: ShieldCheck },
  { label: 'Patient Care Products', to: '/products?category=patient-care-support', desc: 'Diapers, belts, pads & drainage bags', icon: HeartPulse },
  { label: 'Respiratory & Essentials', to: '/products?category=respiratory-dialysis-supplies', desc: 'Oxygen masks, Venturi & dialysis tubes', icon: Wind },
]

export function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef<HTMLDivElement>(null)
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    window.addEventListener('scroll', onScroll, { passive: true })
    onScroll()
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobileOpen(false)
    setDropdownOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setDropdownOpen(false)
      }
    }
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setDropdownOpen(false)
        setMobileOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKey)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKey)
    }
  }, [])

  const navLinkClass = ({ isActive }: { isActive: boolean }) =>
    `relative text-sm font-medium transition-colors py-2 ${
      isActive ? 'text-[#087EBB]' : 'text-[#172C42] hover:text-[#087EBB]'
    }`

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/95 backdrop-blur-md shadow-[0_6px_28px_rgba(18,59,103,0.08)] border-b border-[#DCE7F2]'
          : 'bg-white border-b border-[#EAF3FA]'
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-[76px] items-center justify-between gap-4">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-3 shrink-0 group">
            <img
              src={COMPANY.logo}
              alt="Hospicare Health Solutions logo"
              width={48}
              height={48}
              className="h-11 w-11 sm:h-12 sm:w-12 object-contain rounded-lg transition-transform duration-300 group-hover:scale-105"
            />
            <div className="leading-tight">
              <span className="block font-[var(--font-display)] text-[17px] sm:text-lg font-extrabold text-[#123B67] tracking-tight">
                Hospicare
              </span>
              <span className="block text-[11px] font-semibold uppercase tracking-[0.12em] text-[#087EBB]">
                Health Solutions
              </span>
            </div>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Main navigation">
            <NavLink to="/" end className={navLinkClass}>
              Home
            </NavLink>
            <NavLink to="/about" className={navLinkClass}>
              About Us
            </NavLink>

            {/* Products Dropdown */}
            <div
              ref={dropdownRef}
              className="relative"
              onMouseEnter={() => setDropdownOpen(true)}
              onMouseLeave={() => setDropdownOpen(false)}
            >
              <button
                type="button"
                aria-expanded={dropdownOpen}
                onClick={() => setDropdownOpen((v) => !v)}
                className={`inline-flex items-center gap-1 text-sm font-medium py-2 transition-colors cursor-pointer ${
                  location.pathname.startsWith('/products') || location.pathname === '/categories'
                    ? 'text-[#087EBB]'
                    : 'text-[#172C42] hover:text-[#087EBB]'
                }`}
              >
                Products
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${
                    dropdownOpen ? 'rotate-180 text-[#087EBB]' : ''
                  }`}
                />
              </button>

              <AnimatePresence>
                {dropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.18, ease: 'easeOut' }}
                    className="absolute left-1/2 -translate-x-1/2 top-full pt-3 w-[540px]"
                  >
                    <div className="bg-white rounded-2xl shadow-[0_20px_50px_rgba(18,59,103,0.14)] border border-[#DCE7F2] p-4 grid grid-cols-2 gap-1.5">
                      {PRODUCT_MENU_ITEMS.map((item) => {
                        const Icon = item.icon
                        return (
                          <Link
                            key={item.to}
                            to={item.to}
                            className={`flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-[#F3F8FC] group ${
                              item.label === 'All Products' ? 'col-span-2 bg-[#F3F8FC]/70 border border-[#EAF3FA]' : ''
                            }`}
                          >
                            <span className="mt-0.5 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#EAF3FA] text-[#087EBB] group-hover:bg-[#087EBB] group-hover:text-white transition-colors">
                              <Icon className="h-4 w-4" />
                            </span>
                            <span className="min-w-0">
                              <span className="block text-sm font-semibold text-[#123B67]">
                                {item.label}
                              </span>
                              <span className="block text-xs text-[#52677D] mt-0.5">
                                {item.desc}
                              </span>
                            </span>
                          </Link>
                        )
                      })}
                      <div className="col-span-2 mt-1 pt-2.5 border-t border-[#EAF3FA] flex items-center justify-between px-2">
                        <Link
                          to="/categories"
                          className="text-xs font-semibold text-[#087EBB] hover:text-[#123B67] transition-colors"
                        >
                          View All Categories Overview →
                        </Link>
                        <span className="text-[11px] font-medium text-[#52677D]">
                          65 Verified Catalogue Items
                        </span>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <NavLink to="/partner-brands" className={navLinkClass}>
              Partner Brands
            </NavLink>
            <NavLink to="/contact" className={navLinkClass}>
              Contact Us
            </NavLink>
          </nav>

          {/* Desktop CTA */}
          <div className="hidden lg:flex items-center gap-3 shrink-0">
            <Link
              to="/contact#enquiry"
              className="btn-shine inline-flex items-center gap-2 rounded-full bg-brand-gradient px-5 py-2.5 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(8,126,187,0.28)] hover:shadow-[0_10px_24px_rgba(8,126,187,0.38)] transition-all hover:-translate-y-0.5"
            >
              Get a Quote
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((v) => !v)}
            className="lg:hidden inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#DCE7F2] text-[#123B67] hover:bg-[#F3F8FC] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.24, ease: 'easeOut' }}
            className="lg:hidden overflow-hidden bg-white border-t border-[#EAF3FA]"
          >
            <nav className="px-4 py-5 space-y-1" aria-label="Mobile navigation">
              {[
                { label: 'Home', to: '/' },
                { label: 'About Us', to: '/about' },
                { label: 'All Products', to: '/products' },
                { label: 'Product Categories', to: '/categories' },
                { label: 'Partner Brands', to: '/partner-brands' },
                { label: 'Contact Us', to: '/contact' },
              ].map((link) => (
                <NavLink
                  key={link.to}
                  to={link.to}
                  end={link.to === '/'}
                  className={({ isActive }) =>
                    `block rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                      isActive
                        ? 'bg-[#EAF3FA] text-[#087EBB] font-semibold'
                        : 'text-[#172C42] hover:bg-[#F3F8FC]'
                    }`
                  }
                >
                  {link.label}
                </NavLink>
              ))}

              <div className="pt-3 mt-3 border-t border-[#EAF3FA]">
                <Link
                  to="/contact#enquiry"
                  className="flex w-full items-center justify-center gap-2 rounded-full bg-brand-gradient px-5 py-3 text-sm font-semibold text-white shadow-md"
                >
                  Get a Quote
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
