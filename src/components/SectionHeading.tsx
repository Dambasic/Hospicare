import { motion } from 'framer-motion'

interface SectionHeadingProps {
  eyebrow: string
  title: string
  description?: string
  align?: 'left' | 'center'
  light?: boolean
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  align = 'center',
  light = false,
}: SectionHeadingProps) {
  const isCenter = align === 'center'

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={isCenter ? 'mx-auto max-w-2xl text-center' : 'max-w-2xl text-left'}
    >
      <span
        className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-bold uppercase tracking-[0.12em] mb-4 ${
          light
            ? 'bg-white/15 text-[#16B6B0] border border-white/20'
            : 'bg-[#EAF3FA] text-[#087EBB] border border-[#DCE7F2]'
        }`}
      >
        <span
          className={`h-1.5 w-1.5 rounded-full ${light ? 'bg-[#62B96B]' : 'bg-[#16B6B0]'}`}
        />
        {eyebrow}
      </span>

      <h2
        className={`font-[var(--font-display)] text-3xl sm:text-4xl font-extrabold tracking-tight leading-[1.15] ${
          light ? 'text-white' : 'text-[#123B67]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-base sm:text-[17px] leading-relaxed ${
            light ? 'text-white/78' : 'text-[#52677D]'
          }`}
        >
          {description}
        </p>
      )}
    </motion.div>
  )
}
