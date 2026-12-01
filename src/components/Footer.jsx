import { Link } from 'react-router-dom'
import { ArrowUpRight, Mail, MapPin, Youtube } from 'lucide-react'
import Logo from './Logo'
import { site } from '../data/site'

const programmeLinks = [
  { to: '/schools', label: 'For Schools' },
  { to: '/colleges', label: 'For Colleges' },
  { to: '/hub', label: 'Bhubaneswar Hub' },
  { to: '/projects', label: 'What We Build' },
]

const discoverLinks = [
  { to: '/videos', label: 'Video Library' },
  { to: '/about', label: 'Founding Team' },
  { to: '/about', label: 'Our Mission' },
  { to: '/contact', label: 'Contact' },
]

export default function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-line bg-bg-soft">
      <div
        className="glow -bottom-40 left-1/4 h-72 w-72 opacity-40"
        style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
        aria-hidden="true"
      />
      <div className="wrap relative z-10 py-14 md:py-16">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Logo size={40} />
            <p className="mt-5 max-w-xs text-sm leading-relaxed text-muted">
              A mission to bring hands-on AI, IoT, Robotics and Automation learning to
              every student — starting in Bhubaneswar, expanding across Odisha.
            </p>
            <p className="mt-4 font-mono text-[0.62rem] uppercase tracking-[0.22em] text-muted">
              Think. Build. Innovate. Transform.
            </p>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-fg">
              Programmes
            </h3>
            <ul className="mt-4 space-y-2.5">
              {programmeLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted transition-colors hover:text-cyan-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-fg">
              Discover
            </h3>
            <ul className="mt-4 space-y-2.5">
              {discoverLinks.map((l) => (
                <li key={l.label}>
                  <Link
                    to={l.to}
                    className="text-sm text-muted transition-colors hover:text-cyan-brand"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-fg">
              Get in touch
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan-brand"
                >
                  <Mail size={15} className="text-cyan-brand" />
                  {site.email}
                  <ArrowUpRight
                    size={13}
                    className="opacity-0 transition-opacity group-hover:opacity-100"
                  />
                </a>
              </li>
              <li className="inline-flex items-start gap-2 text-muted">
                <MapPin size={15} className="mt-0.5 shrink-0 text-cyan-brand" />
                {site.location}
              </li>
              <li>
                <a
                  href={site.channelUrl}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 text-muted transition-colors hover:text-cyan-brand"
                >
                  <Youtube size={15} className="text-cyan-brand" />
                  {site.channelName} · {site.channelHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 rounded-2xl border border-line bg-surface/60 p-5 md:p-6">
          <p className="text-sm italic leading-relaxed text-muted">
            “{site.belief}”
          </p>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-xs text-muted sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} {site.name} · Future Learning &amp; Innovation
            Labs
          </p>
          <p className="font-mono text-[0.62rem] uppercase tracking-[0.18em]">
            {site.domain} · Built with React + Vite + Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  )
}
