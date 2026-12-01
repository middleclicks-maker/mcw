import { Link } from 'react-router-dom'
import { ArrowLeft, Compass } from 'lucide-react'
import { Section } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'

export default function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <Section className="min-h-[70vh]">
      <div className="wrap flex flex-col items-center text-center">
        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-line bg-surface-2 text-cyan-brand">
          <Compass size={28} />
        </span>
        <p className="mt-6 font-mono text-[0.65rem] uppercase tracking-[0.24em] text-muted">
          Error 404
        </p>
        <h1 className="display mt-3 text-4xl text-fg sm:text-5xl">
          This page hasn&apos;t been <span className="grad-text">built</span> yet.
        </h1>
        <p className="mt-4 max-w-md text-sm leading-relaxed text-muted">
          The page you are looking for doesn&apos;t exist. Head back home, or explore the
          project catalogue instead.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/" className="btn btn-primary">
            <ArrowLeft size={15} />
            Back home
          </Link>
          <Link to="/projects" className="btn btn-outline">
            What we build
          </Link>
        </div>
      </div>
    </Section>
  )
}
