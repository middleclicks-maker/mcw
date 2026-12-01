import { Link } from 'react-router-dom'
import { ArrowRight, Mail } from 'lucide-react'
import Reveal from './Reveal'
import { site } from '../data/site'

export default function CTASection({
  eyebrow = 'Get in touch',
  title = "Let's bring future technology into every classroom.",
  description = 'Invite MiddleClick to your school, explore our learning hub, or start a conversation about a college programme. We respond within 24 hours.',
  primary = { to: '/contact', label: 'Start the conversation' },
  secondary,
}) {
  return (
    <section className="section">
      <div className="wrap">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-12 md:px-14 md:py-16">
            <div
              className="absolute inset-0 opacity-[0.16]"
              style={{
                backgroundImage:
                  'radial-gradient(circle at 15% 20%, #10b981, transparent 45%), radial-gradient(circle at 85% 30%, #8b5cf6, transparent 45%), radial-gradient(circle at 50% 100%, #06b6d4, transparent 55%)',
              }}
              aria-hidden="true"
            />
            <div className="grid-bg pointer-events-none absolute inset-0 opacity-40" aria-hidden="true" />

            <div className="relative z-10 grid gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-center">
              <div>
                <p className="eyebrow">{eyebrow}</p>
                <h2 className="display mt-4 text-3xl text-fg sm:text-4xl lg:text-[2.9rem]">
                  {title}
                </h2>
                <p className="mt-5 max-w-xl text-sm leading-relaxed text-muted sm:text-base">
                  {description}
                </p>
                <div className="mt-8 flex flex-wrap gap-3">
                  <Link to={primary.to} className="btn btn-primary">
                    {primary.label}
                    <ArrowRight size={16} />
                  </Link>
                  {secondary && (
                    <Link to={secondary.to} className="btn btn-outline">
                      {secondary.label}
                    </Link>
                  )}
                </div>
              </div>

              <div className="rounded-2xl border border-line bg-bg/50 p-6 backdrop-blur">
                <p className="font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                  Direct line
                </p>
                <a
                  href={`mailto:${site.email}`}
                  className="mt-2 flex items-center gap-2 text-sm font-semibold text-fg transition-colors hover:text-cyan-brand"
                >
                  <Mail size={16} className="text-cyan-brand" />
                  {site.email}
                </a>
                <div className="rule my-5" />
                <p className="text-xs leading-relaxed text-muted">
                  For partnerships, admissions and general enquiries. Mention urgent
                  school seminar requests in your message.
                </p>
                <p className="mt-4 inline-flex items-center gap-2 text-xs font-medium text-emerald-brand">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-brand" />
                  {site.responseTime}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
