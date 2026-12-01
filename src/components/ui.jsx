import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import Reveal from './Reveal'

export function Eyebrow({ children, className = '' }) {
  return <span className={`eyebrow ${className}`}>{children}</span>
}

export function Section({
  children,
  className = '',
  id,
  tone = 'default',
}) {
  const toneClass =
    tone === 'soft'
      ? 'bg-bg-soft border-y border-line'
      : tone === 'plain'
        ? ''
        : ''
  return (
    <section id={id} className={`section ${toneClass} ${className}`}>
      {children}
    </section>
  )
}

export function SectionHead({
  eyebrow,
  title,
  description,
  align = 'left',
  className = '',
  action,
}) {
  const isCenter = align === 'center'
  return (
    <div
      className={`${isCenter ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <Eyebrow className={isCenter ? 'justify-center' : ''}>{eyebrow}</Eyebrow>
        </Reveal>
      )}
      <Reveal delay={60}>
        <h2 className="display mt-4 text-3xl text-fg sm:text-4xl lg:text-[2.85rem]">
          {title}
        </h2>
      </Reveal>
      {description && (
        <Reveal delay={120}>
          <p className="mt-5 text-[0.98rem] leading-relaxed text-muted sm:text-base">
            {description}
          </p>
        </Reveal>
      )}
      {action && <Reveal delay={180}>{action}</Reveal>}
    </div>
  )
}

export function ArrowLink({ to, children, className = '', external = false }) {
  const classes = `group inline-flex items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-cyan-brand ${className}`
  const inner = (
    <>
      {children}
      <ArrowRight
        size={16}
        className="transition-transform duration-300 group-hover:translate-x-1"
      />
    </>
  )
  if (external) {
    return (
      <a href={to} target="_blank" rel="noreferrer noopener" className={classes}>
        {inner}
      </a>
    )
  }
  return (
    <Link to={to} className={classes}>
      {inner}
    </Link>
  )
}

export function IconTile({ icon: Icon, size = 'md', className = '' }) {
  const dims =
    size === 'lg' ? 'h-14 w-14 rounded-2xl' : size === 'sm' ? 'h-9 w-9 rounded-xl' : 'h-11 w-11 rounded-xl'
  return (
    <span
      className={`inline-flex shrink-0 items-center justify-center border border-line bg-surface-2 text-cyan-brand ${dims} ${className}`}
    >
      <Icon size={size === 'lg' ? 24 : size === 'sm' ? 16 : 19} strokeWidth={1.75} />
    </span>
  )
}

export function StatGrid({ items, className = '' }) {
  return (
    <div
      className={`grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-4 ${className}`}
    >
      {items.map((s) => (
        <div key={s.label} className="bg-surface px-5 py-5">
          <div className="display text-2xl text-fg sm:text-3xl">{s.value}</div>
          <div className="mt-1 text-[0.7rem] uppercase tracking-[0.14em] text-muted">
            {s.label}
          </div>
        </div>
      ))}
    </div>
  )
}
