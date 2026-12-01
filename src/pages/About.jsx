import { Link } from 'react-router-dom'
import { ArrowRight, Check, Quote, Sparkles } from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import CTASection from '../components/CTASection'
import { IconTile, Section, SectionHead } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { brandAssets, roadmap, site, team } from '../data/site'

export default function About() {
  useDocumentTitle(
    'About Us',
    'MiddleClick — Future Learning & Innovation Labs. Our mission, brand architecture, founding team and 90-day launch roadmap.',
  )

  return (
    <>
      <PageHero
        eyebrow="About MiddleClick"
        title={
          <>
            We don&apos;t just teach technology. We empower students to{' '}
            <span className="grad-text">create with it.</span>
          </>
        }
        description="Three perspectives combining technology, learning and real-world industry experience — built on a shared mission for future-ready learning in Odisha."
        actions={
          <>
            <Link to="/contact" className="btn btn-primary">
              Talk to the team
              <ArrowRight size={16} />
            </Link>
            <Link to="/projects" className="btn btn-outline">
              See what we build
            </Link>
          </>
        }
        image="/images/classroom-kids.webp"
        imageAlt="Students engaged with technology in a classroom"
      />

      {/* MISSION */}
      <Section>
        <div className="wrap">
          <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-start">
            <div>
              <SectionHead
                eyebrow="Our mission"
                title="Make emerging technology understandable, accessible and experiential"
              />
              <Reveal delay={100}>
                <p className="mt-5 text-sm leading-relaxed text-muted sm:text-base">
                  {site.mission}
                </p>
                <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                  We empower students to move beyond consuming technology to understanding
                  it, experimenting with it, building with it and using it to address
                  real-world challenges. Through hands-on learning hubs, school and college
                  partnerships, practical demonstrations and guided innovation programmes,
                  we aspire to nurture a generation of curious thinkers, confident creators
                  and responsible innovators.
                </p>
              </Reveal>

              <Reveal delay={160}>
                <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                  {[
                    'Not every student must become a programmer',
                    'Every student can be a confident creator',
                    'Learning through projects, not certificates',
                    'Technology in service of real problems',
                  ].map((t) => (
                    <li key={t} className="flex gap-2 text-sm text-muted">
                      <Check size={16} className="mt-0.5 shrink-0 text-emerald-brand" />
                      {t}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            <Reveal delay={120}>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-7">
                <div
                  className="absolute -right-12 -top-12 h-44 w-44 rounded-full opacity-30 blur-2xl"
                  style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }}
                  aria-hidden="true"
                />
                <Quote size={26} className="text-cyan-brand/60" />
                <p className="display mt-4 text-xl leading-snug text-fg sm:text-2xl">
                  {site.belief}
                </p>
                <div className="rule my-6" />
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.18em] text-muted">
                  Our belief
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* BRAND */}
      <Section tone="soft">
        <div className="wrap">
          <SectionHead
            eyebrow="Brand architecture"
            title="One institution, one learning channel"
            description="MiddleClick is the institutional identity. Cygnimax NextGen is the digital learning and media identity — they grow together without confusing schools or parents."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {brandAssets.map((b, i) => (
              <Reveal key={b.name} delay={i * 80}>
                <div className="card h-full p-6">
                  <div className="flex items-center gap-3">
                    <IconTile icon={b.icon} />
                    <div>
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-cyan-brand">
                        {b.role}
                      </p>
                      <h3 className="font-display text-lg font-semibold text-fg">{b.name}</h3>
                    </div>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{b.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* TEAM */}
      <Section>
        <div className="wrap">
          <SectionHead
            eyebrow="Founding team"
            title={
              <>
                Three perspectives, one <span className="grad-text">mission</span>
              </>
            }
            description="Technology, learning and industry experience — combined to build something schools cannot easily build alone."
          />

          <div className="mt-10 grid gap-4 lg:grid-cols-3">
            {team.map((m, i) => (
              <Reveal key={m.name} delay={i * 80}>
                <article className="card card-hover flex h-full flex-col p-6">
                  <div className="flex items-center gap-4">
                    <span
                      className="inline-flex h-14 w-14 items-center justify-center rounded-2xl font-display text-xl font-bold text-black"
                      style={{
                        backgroundImage:
                          'linear-gradient(135deg, #34d399, #22d3ee 55%, #a78bfa)',
                      }}
                    >
                      {m.initial}
                    </span>
                    <div>
                      <h3 className="font-display text-lg font-semibold text-fg">{m.name}</h3>
                      <p className="text-xs text-cyan-brand">{m.role}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-sm leading-relaxed text-muted">{m.bio}</p>

                  <div className="mt-4">
                    <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                      Areas of contribution
                    </p>
                    <ul className="mt-2 space-y-1.5">
                      {m.areas.map((a) => (
                        <li key={a} className="flex gap-2 text-xs text-muted">
                          <Sparkles size={12} className="mt-0.5 shrink-0 text-emerald-brand" />
                          {a}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {m.note && (
                    <p className="mt-auto pt-4 text-[0.62rem] leading-relaxed text-muted/80">
                      Note: {m.note}
                    </p>
                  )}
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ROADMAP */}
      <Section tone="soft">
        <div className="wrap">
          <SectionHead
            eyebrow="The first 90 days"
            title="A deliberate launch roadmap"
            description="We do not wait until the website, hub and every module are perfect. School engagement starts while the hub is being built."
          />

          <div className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {roadmap.map((phase, i) => (
              <Reveal key={phase.window} delay={i * 80}>
                <div className="card relative h-full p-5">
                  <span className="font-mono text-[0.6rem] uppercase tracking-[0.14em] text-cyan-brand">
                    {phase.window}
                  </span>
                  <h3 className="mt-2 font-display text-base font-semibold text-fg">
                    {phase.title}
                  </h3>
                  <ul className="mt-3 space-y-2">
                    {phase.items.map((item) => (
                      <li key={item} className="flex gap-1.5 text-[0.72rem] leading-relaxed text-muted">
                        <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-emerald-brand" />
                        {item}
                      </li>
                    ))}
                  </ul>
                  <span className="display absolute right-4 top-3 text-3xl text-line-strong/30">
                    {String(i + 1).padStart(2, '0')}
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      <CTASection
        eyebrow="Work with us"
        title="Let's build the next generation of creators."
        description="Whether you are a school leader, a college faculty member or a parent — the conversation starts the same way."
        primary={{ to: '/contact', label: 'Get in touch' }}
        secondary={{ to: '/schools', label: 'For schools' }}
      />
    </>
  )
}
