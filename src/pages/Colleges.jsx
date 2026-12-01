import { Link } from 'react-router-dom'
import { ArrowRight, Check, GraduationCap, Layers, Target, Users } from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { IconTile, Section, SectionHead } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { collegeProgrammes } from '../data/site'

const outcomes = [
  'A working prototype, not a slide deck',
  'Hands-on exposure to real hardware and AI tooling',
  'Team-based problem solving under time constraints',
  'Documentation and demonstration practice',
  'A project portfolio students can carry forward',
  'Faculty-facing resources and co-delivery support',
]

export default function Colleges() {
  useDocumentTitle(
    'For Colleges',
    'Specialised workshops, innovation challenges, AI application labs, embedded systems and industry-oriented automation programmes for colleges.',
  )

  return (
    <>
      <PageHero
        eyebrow="For colleges"
        title={
          <>
            Industry-oriented <span className="grad-text">innovation programmes.</span>
          </>
        }
        description="A different approach from schools — specialised workshops, innovation challenges and real-world project development for college students."
        actions={
          <>
            <Link to="/contact" className="btn btn-primary">
              Discuss a college programme
              <ArrowRight size={16} />
            </Link>
            <Link to="/projects" className="btn btn-outline">
              Explore the project catalogue
            </Link>
          </>
        }
        image="/images/students-expo.webp"
        imageAlt="College students presenting technology projects at an exhibition"
      />

      {/* PROGRAMMES */}
      <Section>
        <div className="wrap">
          <SectionHead
            eyebrow="What we offer"
            title={
              <>
                Six ways to build <span className="grad-text">real capability</span>
              </>
            }
            description="Every programme is built around doing — deploying models, wiring systems, integrating robots and shipping something that works."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {collegeProgrammes.map((p, i) => (
              <Reveal key={p.title} delay={i * 60}>
                <div className="card card-hover group h-full p-5">
                  <div className="flex items-center justify-between">
                    <IconTile icon={p.icon} />
                    <span className="font-mono text-[0.6rem] text-muted">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                  </div>
                  <h3 className="mt-4 font-display text-base font-semibold text-fg">
                    {p.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* APPROACH */}
      <Section tone="soft">
        <div className="wrap">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal>
              <div className="img-frame aspect-[4/3] shadow-[var(--mc-shadow)]">
                <img
                  src="/images/team-lab.webp"
                  alt="Students working together on hardware and software in a lab"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />
                <div className="absolute bottom-4 left-4 rounded-lg border border-white/15 bg-black/45 px-3 py-2 backdrop-blur">
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/60">
                    Applied technology lab
                  </p>
                  <p className="text-sm font-semibold text-white">
                    Concept → prototype → demonstration
                  </p>
                </div>
              </div>
            </Reveal>

            <div>
              <SectionHead
                eyebrow="How we work"
                title="From theory to a working system"
                description="Academic theory is the starting point, not the finish line. Students work through a guided cycle that mirrors how real technology teams operate."
              />

              <div className="mt-7 grid gap-3">
                {[
                  {
                    icon: Target,
                    title: 'Real problem statements',
                    detail: 'Teams pick a concrete problem and define what success looks like.',
                  },
                  {
                    icon: Layers,
                    title: 'Guided build sprints',
                    detail: 'Hardware, software and AI components integrated step by step.',
                  },
                  {
                    icon: Users,
                    title: 'Demo and review',
                    detail: 'Every team demonstrates a working system and defends its decisions.',
                  },
                ].map((s, i) => (
                  <Reveal key={s.title} delay={i * 70}>
                    <div className="flex gap-3 rounded-xl border border-line bg-surface p-4">
                      <IconTile icon={s.icon} size="sm" />
                      <div>
                        <p className="text-sm font-semibold text-fg">{s.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-muted">{s.detail}</p>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* OUTCOMES */}
      <Section>
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <SectionHead
              eyebrow="Outcomes"
              title={
                <>
                  What students walk away <span className="grad-text">with</span>
                </>
              }
              description="Not a certificate and a PDF. A project, a process and the confidence to build the next thing."
            />

            <Reveal delay={100}>
              <div className="card p-6">
                <ul className="grid gap-3 sm:grid-cols-2">
                  {outcomes.map((o) => (
                    <li key={o} className="flex gap-2.5 text-sm text-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-brand" />
                      {o}
                    </li>
                  ))}
                </ul>
                <div className="rule my-6" />
                <div className="flex items-center gap-3">
                  <IconTile icon={GraduationCap} size="sm" />
                  <p className="text-xs leading-relaxed text-muted">
                    Programmes are customised for engineering, science and applied-technology
                    institutions.
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="For colleges"
        title="Bring an innovation lab to your campus."
        description="Custom programmes for engineering, science and applied-technology institutions — workshops, challenges and capstone support."
        primary={{ to: '/contact', label: 'Discuss a college programme' }}
        secondary={{ to: '/hub', label: 'See the learning hub' }}
      />
    </>
  )
}
