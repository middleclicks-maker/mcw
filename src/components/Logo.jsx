import { useId } from 'react'

export default function Logo({ size = 36, className = '', withText = true }) {
  const id = useId().replace(/:/g, '')
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <svg
        width={size}
        height={size}
        viewBox="0 0 64 64"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 drop-shadow-[0_6px_18px_rgba(6,182,212,0.35)]"
      >
        <defs>
          <linearGradient
            id={`mc-grad-${id}`}
            x1="0"
            y1="0"
            x2="64"
            y2="64"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0" stopColor="#10b981" />
            <stop offset="0.5" stopColor="#06b6d4" />
            <stop offset="1" stopColor="#8b5cf6" />
          </linearGradient>
        </defs>
        <rect x="2" y="2" width="60" height="60" rx="14" fill={`url(#mc-grad-${id})`} />
        <path
          d="M34 14 L20 36 H30 L28 50 L44 28 H34 L36 14 Z"
          fill="white"
          stroke="white"
          strokeWidth="0.5"
          strokeLinejoin="round"
        />
      </svg>
      {withText && (
        <span className="flex flex-col leading-none">
          <span className="font-display text-[1.05rem] font-bold tracking-tight text-fg">
            Middle<span className="grad-text">Click</span>
          </span>
          <span className="mt-1 font-mono text-[0.5rem] uppercase tracking-[0.2em] text-muted">
            Future Learning Labs
          </span>
        </span>
      )}
    </span>
  )
}
