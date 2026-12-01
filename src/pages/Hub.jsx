import { Link } from 'react-router-dom'
import { ArrowRight, Clock, MapPin, Users } from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { IconTile, Section, SectionHead } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { expansion, hubFacility, hubZones, pathways } from '../data/site'

const programmeFormats = [
  { name: 'Tech Explorers', target: 'Classes III–V', format: 'Activity-based weekend sessions' },
  { name: 'AI & Robotics Innovators', target: 'Classes VI–VIII', format: 'Weekly hands-on sessions' },
  { name: 'Future Technology Builders', target: 'Classes IX–XII', format: 'Project-oriented learning batches' },
  { name: 'Applied Technology Lab', target: 'College students', format: 'Short-term workshops and capstone projects' },
]

export default function Hub() {
  useDocumentTitle(
    'Learning Hub · Bhubaneswar',
    'MiddleClick AI, Robotics & Innovation Hub — five specialised lab zones, 15–20 student workstations and age-based learning programmes in Bhubaneswar.',
  )

  return (
    <>
      <PageHero
        eyebrow="Bhubaneswar learning hub"
        title={
          <>
            A working laboratory, not just a classroom with{' '}
            <span className="grad-text">computers.</span>
          </>
        }
        description="MiddleClick AI, Robotics & Innovation Hub — where ideas become prototypes and students become creators. A compact, focused setup designed to start strong and scale thoughtfully."
        actions={
          <>
            <Link to="/contact" className="btn btn-primary">
              Enquire about admissions
              <ArrowRight size={16} />
            </Link>
            <Link to="/projects" className="btn btn-outline">
              See what students build
            </Link>
          </>
        }
        meta={
          <>
            <span className="chip">
              <MapPin size={13} /> Bhubaneswar, Odisha
            </span>
            <span className="chip">
              <Users size={13} /> 15–20 workstations
            </span>
            <span className="chip">
              <Clock size={13} /> Weekend &amp; regular batches
            </span>
          </>
        }
        image="/images/makerspace.webp"
        imageAlt="Students building robotics projects at a shared workbench"
      />

      {/* FACILITY */}
      <Section>
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.1fr] lg:items-center">
            <div>
              <SectionHead
                eyebrow="The facility"
                title="Small, purposeful, fully equipped"
                description="We do not need a large facility to start. A compact setup with shared demonstration equipment, project benches, storage and a projection facility is a sensible beginning."
              />
              <div className="mt-8 grid grid-cols-3 gap-3">
                {hubFacility.map((f) => (
                  <Reveal key={f.label}>
                    <div className="card p-4">
                      <p className="display text-xl text-fg sm:text-2xl">{f.value}</p>
                      <p className="mt-1 text-[0.62rem] uppercase tracking-[0.1em] text-muted">
                        {f.label}
                      </p>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>

            <Reveal delay={120}>
              <div className="grid grid-cols-3 gap-3">
                <div className="img-frame col-span-3 aspect-[16/9]">
                  <img
                    src="/images/robot-expo-hall.webp"
                    alt="A large exhibition hall of student robotics projects"
                    loading="lazy"
                  />
                </div>
                <div className="img-frame aspect-square">
                  <img
                    src="/images/soldering.webp"
                    alt="Student soldering an electronics project"
                    loading="lazy"
                  />
                </div>
                <div className="img-frame aspect-square">
                  <img
                    src="/images/robotic-arm-line.webp"
                    alt="Robotic arm on a workbench"
                    loading="lazy"
                  />
                </div>
                <div className="img-frame aspect-square">
                  <img
                    src="/images/ai-lab-desk.webp"
                    alt="AI workstation with camera and code"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ZONES */}
      <Section tone="soft">
        <div className="wrap">
          <SectionHead
            eyebrow="Lab zones"
            title={
              <>
                Five zones, one <span className="grad-text">innovation floor</span>
              </>
            }
            description="Each zone is set up for a different kind of making — and students rotate through all of them."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {hubZones.map((z, i) => (
              <Reveal key={z.title} delay={i * 70}>
                <article className="card card-hover group h-full overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={z.image}
                      alt={z.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
                    <span className="absolute right-3 top-3 font-mono text-[0.6rem] tracking-[0.16em] text-white/70">
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <h3 className="absolute bottom-3 left-4 right-4 font-display text-base font-semibold text-white">
                      {z.title}
                    </h3>
                  </div>
                  <ul className="grid gap-1.5 p-4 sm:grid-cols-2">
                    {z.items.map((item) => (
                      <li key={item} className="flex items-center gap-1.5 text-[0.72rem] text-muted">
                        <span className="h-1 w-1 shrink-0 rounded-full bg-cyan-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}

            <Reveal delay={350}>
              <div className="flex h-full flex-col justify-between rounded-2xl border border-dashed border-line-strong bg-surface/40 p-5">
                <IconTile icon={Users} />
                <div>
                  <h3 className="mt-4 font-display text-base font-semibold text-fg">
                    Learning programmes
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">
                    Four age-based pathways run from this hub — weekend batches for school
                    students and short-term workshops for college students.
                  </p>
                  <Link
                    to="/contact"
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-cyan-brand"
                  >
                    Ask about batches
                    <ArrowRight size={13} />
                  </Link>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* PROGRAMMES TABLE */}
      <Section>
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="Programmes at the hub"
              title="Four well-defined pathways"
              description="We start with four pathways rather than dozens of courses — each with a clear format and a real build at the end."
            />
            <Reveal delay={120} className="shrink-0">
              <Link to="/about" className="btn btn-outline btn-sm">
                Learning philosophy
                <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>

          <Reveal delay={100}>
            <div className="mt-10 overflow-hidden rounded-2xl border border-line">
              <div className="hidden grid-cols-[1.2fr_1fr_1.3fr] gap-px bg-line md:grid">
                {['Programme', 'Target', 'Suggested format'].map((h) => (
                  <div key={h} className="bg-surface-2 px-5 py-3">
                    <p className="font-mono text-[0.6rem] uppercase tracking-[0.16em] text-muted">
                      {h}
                    </p>
                  </div>
                ))}
              </div>
              <div className="grid gap-px bg-line">
                {programmeFormats.map((p, i) => (
                  <div
                    key={p.name}
                    className="grid gap-1 bg-surface px-5 py-4 md:grid-cols-[1.2fr_1fr_1.3fr] md:items-center md:gap-4"
                  >
                    <p className="text-sm font-semibold text-fg">{p.name}</p>
                    <p className="text-xs text-cyan-brand">{p.target}</p>
                    <p className="text-xs text-muted">{p.format}</p>
                    <span className="hidden">{i}</span>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-6 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {pathways.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <div className="card flex h-full items-start gap-2.5 p-4">
                  <IconTile icon={p.icon} size="sm" />
                  <div>
                    <p className="text-xs font-semibold text-fg">{p.title}</p>
                    <p className="text-[0.68rem] text-muted">{p.label}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* EXPANSION */}
      <Section tone="soft">
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[0.85fr_1.15fr]">
            <SectionHead
              eyebrow="Where we are going"
              title={
                <>
                  A hub first, then a <span className="grad-text">movement</span>
                </>
              }
              description="We establish Bhubaneswar first, then expand towards Cuttack, Puri and Khordha. Rourkela, Sambalpur and Berhampur follow once the operating model is proven."
            />

            <Reveal delay={100}>
              <div className="card overflow-hidden">
                <div className="grid gap-px bg-line">
                  {expansion.map((e) => (
                    <div
                      key={e.city}
                      className="flex items-center justify-between gap-3 bg-surface px-5 py-3.5"
                    >
                      <div className="flex items-center gap-3">
                        <span
                          className={`h-2 w-2 rounded-full ${
                            e.status === 'now'
                              ? 'bg-emerald-brand shadow-[0_0_12px_rgba(16,185,129,0.8)]'
                              : e.status === 'next'
                                ? 'bg-cyan-brand'
                                : 'bg-line-strong'
                          }`}
                        />
                        <span className="text-sm font-medium text-fg">{e.city}</span>
                      </div>
                      <span
                        className={`rounded-full px-2.5 py-1 font-mono text-[0.56rem] uppercase tracking-[0.14em] ${
                          e.status === 'now'
                            ? 'bg-emerald-brand/10 text-emerald-brand'
                            : 'bg-surface-2 text-muted'
                        }`}
                      >
                        {e.phase}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <p className="mt-4 text-xs leading-relaxed text-muted">
                A combination of central hub, portable demonstration kits and school-based
                workshops makes expansion easier than opening several physical centres at
                once.
              </p>
            </Reveal>
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Admissions"
        title="Join a batch at the Bhubaneswar hub."
        description="Weekend and regular batches for school students, plus workshops for college students. Tell us the student's class and area of interest, and we will suggest the right pathway."
        primary={{ to: '/contact', label: 'Enquire about admissions' }}
        secondary={{ to: '/schools', label: 'For schools' }}
      />
    </>
  )
}
