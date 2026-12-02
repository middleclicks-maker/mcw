import { Link } from 'react-router-dom'
import {
  ArrowRight,
  CalendarDays,
  Check,
  Clock,
  Handshake,
  MapPin,
  Presentation,
  ShieldCheck,
  Users,
} from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { Eyebrow, IconTile, Section, SectionHead } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'
import {
  engagementSteps,
  experienceDay,
  partnershipModel,
  projects,
  schoolsEngaged,
  site,
} from '../data/site'

const kitProjects = projects.filter((p) =>
  ['ai-vision', 'environment-monitor', 'autonomous-robot', 'robotic-arm', 'smart-irrigation', 'mini-drone'].includes(
    p.id,
  ),
)

export default function Schools() {
  useDocumentTitle(
    'For Schools',
    'In-school Future Tech Experience Days, technology workshops, innovation clubs and curriculum-aligned support for CBSE Computational Thinking & AI.',
  )

  return (
    <>
      <PageHero
        eyebrow="For schools"
        title={
          <>
            Bring future technology into your <span className="grad-text">classroom.</span>
          </>
        }
        description="A flagship in-school event that makes students see, interact with and experience technology they have only heard about — supported by a long-term partnership model for schools."
        actions={
          <>
            <Link to="/contact" className="btn btn-primary">
              Invite MiddleClick
              <ArrowRight size={16} />
            </Link>
            <a href="#programme" className="btn btn-outline">
              See the programme
            </a>
          </>
        }
        meta={
          <>
            <span className="chip">
              <Clock size={13} /> 2–2.5 hours
            </span>
            <span className="chip">
              <Users size={13} /> Classes VI–XII
            </span>
            <span className="chip">
              <MapPin size={13} /> In-person at your school
            </span>
          </>
        }
        image="/images/students-laptop.webp"
        imageAlt="Students learning with laptops and technology kits in a classroom"
      />

      {/* EXPERIENCE DAY */}
      <Section id="programme">
        <div className="wrap">
          <div className="grid gap-12 lg:grid-cols-[0.95fr_1.05fr]">
            <div>
              <SectionHead
                eyebrow="Flagship programme"
                title={
                  <>
                    Future Tech <span className="grad-text">Experience Day</span>
                  </>
                }
                description="Think. Experiment. Build. Innovate. Six structured segments — each combining live demonstrations with student interaction."
              />

              <div className="mt-8 grid grid-cols-2 gap-3">
                {experienceDay.specs.map((s, i) => (
                  <Reveal key={s.label} delay={i * 60}>
                    <div className="card p-4">
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                        {s.label}
                      </p>
                      <p className="mt-1.5 text-sm font-semibold text-fg">{s.value}</p>
                    </div>
                  </Reveal>
                ))}
              </div>

              <Reveal delay={200}>
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-line bg-surface-2 p-4">
                  <ShieldCheck size={18} className="mt-0.5 shrink-0 text-emerald-brand" />
                  <p className="text-xs leading-relaxed text-muted">
                    <span className="font-semibold text-fg">Younger audiences:</span> for
                    Classes III–V we run a separate, shorter programme with puzzles, visual
                    AI experiments and simple robots — never the same technical
                    presentation as senior classes.
                  </p>
                </div>
              </Reveal>
            </div>

            <div>
              <div className="relative">
                <div className="absolute left-[1.15rem] top-2 bottom-2 w-px bg-line" aria-hidden="true" />
                <ol className="space-y-3">
                  {experienceDay.programme.map((seg, i) => (
                    <Reveal key={seg.title} delay={i * 60}>
                      <li className="relative flex gap-4 pl-0">
                        <span className="relative z-10 mt-1 inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-line bg-surface font-mono text-[0.65rem] text-cyan-brand">
                          {String(i + 1).padStart(2, '0')}
                        </span>
                        <div className="card flex-1 p-4">
                          <div className="flex flex-wrap items-center justify-between gap-2">
                            <h3 className="text-sm font-semibold text-fg">{seg.title}</h3>
                            <span className="font-mono text-[0.58rem] uppercase tracking-[0.12em] text-muted">
                              {seg.time}
                            </span>
                          </div>
                          <p className="mt-1.5 text-xs leading-relaxed text-muted">
                            {seg.detail}
                          </p>
                        </div>
                      </li>
                    </Reveal>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </Section>

      {/* WHAT WE CARRY */}
      <Section tone="soft">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="The demonstration kit"
              title={
                <>
                  Projects that do the <span className="grad-text">talking</span>
                </>
              }
              description="A reusable kit of working projects that travels to any school. No slide deck required — the actual builds create the excitement."
            />
            <Reveal delay={120} className="shrink-0">
              <Link to="/projects" className="btn btn-outline btn-sm">
                Full project catalogue
                <ArrowRight size={14} />
              </Link>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {kitProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 60}>
                <div className="card card-hover group h-full overflow-hidden">
                  <div className="relative aspect-[16/9] overflow-hidden">
                    <img
                      src={p.image}
                      alt={p.title}
                      loading="lazy"
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />
                    <div className="absolute bottom-2.5 left-3 right-3 flex items-end justify-between gap-2">
                      <p className="font-display text-sm font-semibold text-white">{p.title}</p>
                      <span className="rounded bg-white/15 px-1.5 py-0.5 font-mono text-[0.55rem] uppercase tracking-[0.12em] text-white/85 backdrop-blur">
                        {p.level}
                      </span>
                    </div>
                  </div>
                  <p className="px-3.5 py-3 text-xs leading-relaxed text-muted">{p.tagline}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={100}>
            <div className="mt-6 flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4">
              <ShieldCheck size={18} className="mt-0.5 shrink-0 text-amber-500" />
              <p className="text-xs leading-relaxed text-muted">
                <span className="font-semibold text-fg">Drone safety:</span> demonstrations
                use a controlled area, propeller guards and supervised operation. Where a
                venue does not permit safe flight, we start with simulation or a contained
                demonstration.
              </p>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* PARTNERSHIP MODEL */}
      <Section>
        <div className="wrap">
          <SectionHead
            eyebrow="Long-term partnership"
            title={
              <>
                We don&apos;t replace teachers. We <span className="grad-text">complement</span>{' '}
                them.
              </>
            }
            description="Specialised practical facilitation, project equipment and learning support — layered on top of your school's existing teaching."
          />

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {partnershipModel.map((m, i) => (
              <Reveal key={m.title} delay={i * 60}>
                <div className="card card-hover h-full p-5">
                  <IconTile icon={m.icon} />
                  <h3 className="mt-4 font-display text-base font-semibold text-fg">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-muted">{m.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-8 grid gap-4 rounded-2xl border border-line bg-surface-2 p-6 md:grid-cols-[auto_1fr] md:items-center md:gap-8">
              <IconTile icon={Handshake} size="lg" />
              <div>
                <h3 className="font-display text-lg font-semibold text-fg">
                  A partnership built on respect for your faculty
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">
                  We never tell schools their teachers are not capable or interested. Our
                  role is to provide specialised practical facilitation, project equipment
                  and additional learning support — so your teachers can focus on teaching
                  while students get real, hands-on exposure.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* ENGAGEMENT PATH */}
      <Section tone="soft">
        <div className="wrap">
          <SectionHead
            eyebrow="How engagement works"
            title="From first meeting to a trusted learning partner"
            description="A deliberate, low-risk sequence — each step earns the next."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {engagementSteps.map((s, i) => (
              <Reveal key={s.step} delay={i * 80}>
                <div className="card relative h-full p-5">
                  <span className="display absolute right-4 top-3 text-4xl text-line-strong/40">
                    {s.step}
                  </span>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg border border-line bg-surface-2 text-cyan-brand">
                    <CalendarDays size={15} />
                  </div>
                  <h3 className="mt-4 text-sm font-semibold text-fg">{s.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{s.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-10 rounded-2xl border border-line bg-surface p-6">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div>
                  <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                    Already engaged with
                  </p>
                  <p className="mt-1.5 text-sm font-medium text-fg">
                    Several Schools and Institutions of repute across Bhubaneswar and Cuttack, Odisha, India.
                  </p>
                </div>
                <a href={`mailto:${site.email}`} className="btn btn-primary btn-sm">
                  Discuss a school programme
                  <ArrowRight size={14} />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        eyebrow="For schools"
        title="Give your students a day they will remember."
        description="Book a Future Tech Experience Day, or start with an introduction meeting and a short project demonstration for your leadership team."
        primary={{ to: '/contact', label: 'Request a seminar' }}
        secondary={{ to: '/projects', label: 'See the projects' }}
      />
    </>
  )
}
