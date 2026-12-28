interface AnimatedPulseDividerProps {
  className?: string
  light?: boolean
}

export function AnimatedPulseDivider({
  className = '',
  light = false,
}: AnimatedPulseDividerProps) {
  return (
    <div
      aria-hidden="true"
      className={`w-full overflow-hidden flex items-center justify-center ${className}`}
    >
      <svg
        viewBox="0 0 800 56"
        className="w-full max-w-3xl h-10 sm:h-12"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Subtle static baseline */}
        <path
          d="M0 28 H300 L318 28 L334 10 L352 46 L372 4 L390 42 L404 22 L416 28 H800"
          stroke={light ? 'rgba(255,255,255,0.14)' : 'rgba(18,59,103,0.10)'}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Animated glowing ECG stroke */}
        <path
          d="M0 28 H300 L318 28 L334 10 L352 46 L372 4 L390 42 L404 22 L416 28 H800"
          stroke="url(#ecgGrad)"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="animate-ecg-draw"
        />
        <defs>
          <linearGradient id="ecgGrad" x1="0" y1="0" x2="800" y2="0" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor={light ? '#16B6B0' : '#087EBB'} stopOpacity="0" />
            <stop offset="45%" stopColor="#16B6B0" stopOpacity="1" />
            <stop offset="55%" stopColor="#62B96B" stopOpacity="1" />
            <stop offset="100%" stopColor={light ? '#ffffff' : '#123B67'} stopOpacity="0" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}
