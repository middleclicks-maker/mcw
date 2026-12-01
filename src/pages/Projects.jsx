import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Filter } from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Modal from '../components/Modal'
import CTASection from '../components/CTASection'
import { ProjectCard, ProjectDetail } from '../components/ProjectCard'
import { Section } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { projectFilters, projects } from '../data/site'

export default function Projects() {
  useDocumentTitle(
    'What We Build',
    'A catalogue of working student prototypes — AI vision, IoT monitoring, autonomous robots, robotic arms, smart irrigation, drones, voice automation and intelligent waste segregation.',
  )

  const [filter, setFilter] = useState('All')
  const [active, setActive] = useState(null)

  const visible = useMemo(
    () =>
      filter === 'All'
        ? projects
        : projects.filter((p) => p.categories.includes(filter)),
    [filter],
  )

  return (
    <>
      <PageHero
        eyebrow="What we build"
        title={
          <>
            From ideas to working <span className="grad-text">prototypes.</span>
          </>
        }
        description="Students don't finish with a certificate. They finish with something they have actually built — and can demonstrate."
        actions={
          <>
            <Link to="/contact" className="btn btn-primary">
              Request a demonstration
              <ArrowRight size={16} />
            </Link>
            <Link to="/schools" className="btn btn-outline">
              Bring this to your school
            </Link>
          </>
        }
        meta={
          <>
            <span className="chip">8 demonstration builds</span>
            <span className="chip">AI · IoT · Robotics · Automation</span>
            <span className="chip">Classes VI–XII · College</span>
          </>
        }
      />

      <Section>
        <div className="wrap">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-2 text-xs text-muted">
              <Filter size={14} className="text-cyan-brand" />
              Showing{' '}
              <span className="font-semibold text-fg">{visible.length}</span>{' '}
              {visible.length === 1 ? 'project' : 'projects'}
              {filter !== 'All' && (
                <span className="chip ml-1 border-cyan-brand/40 text-cyan-brand">{filter}</span>
              )}
            </div>

            <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter projects">
              {projectFilters.map((f) => (
                <button
                  key={f}
                  type="button"
                  role="tab"
                  aria-selected={filter === f}
                  onClick={() => setFilter(f)}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                    filter === f
                      ? 'border-transparent bg-gradient-to-r from-emerald-brand to-cyan-brand text-black'
                      : 'border-line text-muted hover:border-line-strong hover:text-fg'
                  }`}
                >
                  {f}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((p, i) => (
              <Reveal key={p.id} delay={Math.min(i, 6) * 60}>
                <ProjectCard project={p} onOpen={setActive} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 rounded-2xl border border-line bg-surface-2 p-6">
              <p className="text-sm leading-relaxed text-muted">
                <span className="font-semibold text-fg">How these are used:</span> every
                project doubles as a demonstration piece and a learning module. Schools see
                them live during a Future Tech Experience Day; students then rebuild and
                modify them in the hub or an innovation club.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        eyebrow="Demonstrations"
        title="See these projects in person."
        description="We bring a reusable demonstration kit to your campus — no slide deck required. The builds do the talking."
        primary={{ to: '/contact', label: 'Book a demonstration' }}
        secondary={{ to: '/schools', label: 'For schools' }}
      />

      <Modal open={!!active} onClose={() => setActive(null)} label="Project details">
        {active && <ProjectDetail project={active} onClose={() => setActive(null)} />}
      </Modal>
    </>
  )
}
