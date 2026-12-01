import Reveal from './Reveal'
import { Eyebrow } from './ui'

export default function PageHero({
  eyebrow,
  title,
  description,
  actions,
  image,
  imageAlt = '',
  meta,
}) {
  return (
    <section className="relative overflow-hidden border-b border-line pt-16 pb-14 md:pt-20 md:pb-16">
      <div className="grid-bg pointer-events-none absolute inset-0 opacity-60" aria-hidden="true" />
      <div
        className="glow -top-24 left-1/3 h-72 w-72 opacity-60"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
        aria-hidden="true"
      />
      <div
        className="glow -right-10 top-10 h-64 w-64 opacity-40"
        style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="wrap relative z-10">
        <div className={`grid items-center gap-10 ${image ? 'lg:grid-cols-[1.1fr_0.9fr]' : ''}`}>
          <div className="max-w-3xl">
            {eyebrow && (
              <Reveal>
                <Eyebrow>{eyebrow}</Eyebrow>
              </Reveal>
            )}
            <Reveal delay={60}>
              <h1 className="display mt-5 text-[2.15rem] leading-[1.05] text-fg sm:text-5xl lg:text-[3.4rem]">
                {title}
              </h1>
            </Reveal>
            {description && (
              <Reveal delay={120}>
                <p className="mt-5 max-w-2xl text-[0.98rem] leading-relaxed text-muted sm:text-lg">
                  {description}
                </p>
              </Reveal>
            )}
            {actions && (
              <Reveal delay={180}>
                <div className="mt-8 flex flex-wrap items-center gap-3">{actions}</div>
              </Reveal>
            )}
            {meta && (
              <Reveal delay={240}>
                <div className="mt-8 flex flex-wrap gap-2">{meta}</div>
              </Reveal>
            )}
          </div>

          {image && (
            <Reveal delay={160} className="relative">
              <div className="img-frame aspect-[4/3] shadow-[var(--mc-shadow)]">
                <img src={image} alt={imageAlt} loading="eager" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
              </div>
              <div
                className="absolute -inset-4 -z-10 rounded-[2rem] opacity-40 blur-2xl"
                style={{
                  background:
                    'linear-gradient(120deg, rgba(16,185,129,0.4), rgba(6,182,212,0.35), rgba(139,92,246,0.4))',
                }}
                aria-hidden="true"
              />
            </Reveal>
          )}
        </div>
      </div>
    </section>
  )
}
