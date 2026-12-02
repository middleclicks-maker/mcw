import { useState } from 'react'
import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronRight,
  CircleDot,
  MapPin,
  Play,
  Quote,
  Sparkles,
  Youtube,
} from 'lucide-react'

import Reveal from '../components/Reveal'
import Modal from '../components/Modal'
import CTASection from '../components/CTASection'
import { Eyebrow, SectionHead, Section, StatGrid, IconTile, ArrowLink } from '../components/ui'
import { ProjectCard, ProjectDetail } from '../components/ProjectCard'
import { VideoCard, VideoPlayer } from '../components/VideoCard'
import useDocumentTitle from '../hooks/useDocumentTitle'
import {
  domains,
  gaps,
  hubFacility,
  hubZones,
  pathways,
  projects,
  schoolsEngaged,
  site,
  stats,
  valuePillars,
  videos,
} from '../data/site'

export default function Home() {
  useDocumentTitle(
    'Future Learning & Innovation Labs',
    'Hands-on AI, IoT, Robotics and Automation learning for students from Class III to college — starting in Bhubaneswar, expanding across Odisha.',
  )

  const [activePathway, setActivePathway] = useState(pathways[1].id)
  const [activeProject, setActiveProject] = useState(null)
  const [activeVideo, setActiveVideo] = useState(null)

  const pathway = pathways.find((p) => p.id === activePathway) ?? pathways[0]
  const featured = projects.slice(0, 3)
  const featuredVideos = videos.slice(0, 3)

  return (
    <>
      {/* ---------------------------------------------------------------- HERO */}
      <section className="relative overflow-hidden pt-14 pb-16 md:pt-20 md:pb-24">
        <div className="grid-bg pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
        <div
          className="glow -top-32 left-[8%] h-80 w-80 opacity-70"
          style={{ background: 'radial-gradient(circle, #10b981, transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="glow right-0 top-10 h-96 w-96 opacity-60"
          style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
          aria-hidden="true"
        />
        <div
          className="glow bottom-0 left-1/3 h-72 w-72 opacity-50"
          style={{ background: 'radial-gradient(circle, #8b5cf6, transparent 70%)' }}
          aria-hidden="true"
        />

        <div className="wrap relative z-10">
          <div className="grid items-center gap-14 lg:grid-cols-[1.06fr_0.94fr]">
            <div>
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-surface/60 py-1.5 pl-2 pr-3.5 text-[0.72rem] text-muted backdrop-blur">
                  <span className="rounded-full bg-emerald-brand/15 px-2 py-0.5 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-emerald-brand">
                    New
                  </span>
                  A mission for future-ready learning in Odisha
                </span>
              </Reveal>

              <Reveal delay={80}>
                <h1 className="display mt-6 text-[2.4rem] leading-[1.02] text-fg sm:text-[3.4rem] lg:text-[3.9rem]">
                  Technology is not just something to learn.
                  <br className="hidden sm:block" /> It&apos;s something to{' '}
                  <span className="grad-text">create.</span>
                </h1>
              </Reveal>

              <Reveal delay={150}>
                <p className="mt-6 max-w-xl text-[0.98rem] leading-relaxed text-muted sm:text-lg">
                  Explore Artificial Intelligence, Robotics, IoT and Automation through
                  practical, guided and experiential learning — designed for every
                  student, from Class III to college.
                </p>
              </Reveal>

              <Reveal delay={210}>
                <div className="mt-8 flex flex-wrap items-center gap-3">
                  <Link to="/hub" className="btn btn-primary">
                    Explore Learning
                    <ArrowRight size={16} />
                  </Link>
                  <Link to="/schools" className="btn btn-outline">
                    Partner with Schools
                  </Link>
                </div>
              </Reveal>

              <Reveal delay={280}>
                <p className="mt-8 font-mono text-[0.66rem] uppercase tracking-[0.26em] text-muted">
                  Think · Build · Innovate · Transform
                </p>
              </Reveal>
            </div>

            {/* Hero visual */}
            <Reveal delay={180} className="relative mx-auto w-full max-w-lg lg:max-w-none">
              <div className="relative">
                <div className="img-frame aspect-[4/4.4] shadow-[var(--mc-shadow)] sm:aspect-[4/4.1]">
                  <img
                    src="/images/hero-kids-robots.webp"
                    alt="Students building and testing robots together in a technology lab"
                    fetchPriority="high"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 rounded-xl border border-white/15 bg-black/45 px-3.5 py-2.5 backdrop-blur-md">
                    <div className="flex items-center gap-2 text-white">
                      <Sparkles size={15} className="text-emerald-300" />
                      <span className="text-xs font-medium">Build. Test. Improve.</span>
                    </div>
                    <span className="font-mono text-[0.55rem] uppercase tracking-[0.16em] text-white/60">
                      Live lab
                    </span>
                  </div>
                </div>

                <div className="floaty absolute -left-4 top-8 hidden w-44 overflow-hidden rounded-xl border border-line bg-surface/95 shadow-xl backdrop-blur sm:block">
                  <img
                    src="/images/face-detection.webp"
                    alt="AI face detection demo"
                    className="h-24 w-full object-cover"
                    loading="lazy"
                  />
                  <div className="px-3 py-2">
                    <p className="text-[0.66rem] font-semibold text-fg">AI Vision System</p>
                    <p className="font-mono text-[0.55rem] uppercase tracking-[0.12em] text-muted">
                      Live demo · IX–XII
                    </p>
                  </div>
                </div>

                <div className="absolute -right-3 bottom-16 hidden rounded-xl border border-line bg-surface/95 px-4 py-3 shadow-xl backdrop-blur sm:block">
                  <p className="display text-lg text-fg">2026–27</p>
                  <p className="font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted">
                    CBSE CT &amp; AI
                  </p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal delay={320} className="mt-14">
            <StatGrid items={stats} />
          </Reveal>
        </div>
      </section>

      {/* ------------------------------------------------------- SCHOOL STRIP */}
      {/* <div className="border-y border-line bg-bg-soft py-6">
        <div className="wrap">
          <p className="mb-4 text-center font-mono text-[0.6rem] uppercase tracking-[0.22em] text-muted">
            Already engaged with top Bhubaneswar schools
          </p>
        </div>
        <div className="marquee">
          <div className="marquee-track">
            {[...schoolsEngaged, ...schoolsEngaged].map((name, i) => (
              <span
                key={`${name}-${i}`}
                className="flex items-center gap-3 whitespace-nowrap text-sm font-medium text-muted"
              >
                <CircleDot size={12} className="text-cyan-brand/70" />
                {name}
              </span>
            ))}
          </div>
        </div>
      </div> */}

      {/* ------------------------------------------------------------ THE GAP */}
      <Section id="why">
        <div className="wrap">
          <SectionHead
            eyebrow="Why MiddleClick"
            title={
              <>
                The opportunity we have <span className="grad-text">identified</span>
              </>
            }
            description="Schools teach the concepts. MiddleClick helps students experience, experiment and create with technology."
          />

          <div className="mt-12 overflow-hidden rounded-2xl border border-line">
            <div className="hidden grid-cols-[1fr_1fr_1.1fr] gap-px bg-line md:grid">
              {['What is happening today', 'What is missing', 'What MiddleClick provides'].map(
                (h, i) => (
                  <div key={h} className="bg-surface-2 px-6 py-4">
                    <p
                      className={`font-mono text-[0.6rem] uppercase tracking-[0.16em] ${
                        i === 2 ? 'text-cyan-brand' : 'text-muted'
                      }`}
                    >
                      {h}
                    </p>
                  </div>
                ),
              )}
            </div>

            <div className="grid gap-px bg-line">
              {gaps.map((row, i) => (
                <Reveal key={row.today} delay={i * 50}>
                  <div className="grid gap-px bg-line md:grid-cols-[1fr_1fr_1.1fr]">
                    <div className="bg-surface px-6 py-5">
                      <p className="mb-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted md:hidden">
                        Today
                      </p>
                      <p className="text-sm leading-relaxed text-muted">{row.today}</p>
                    </div>
                    <div className="bg-surface px-6 py-5">
                      <p className="mb-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-muted md:hidden">
                        Missing
                      </p>
                      <p className="text-sm leading-relaxed text-fg/80">{row.missing}</p>
                    </div>
                    <div className="bg-surface-2 px-6 py-5">
                      <p className="mb-1 font-mono text-[0.55rem] uppercase tracking-[0.14em] text-cyan-brand md:hidden">
                        We provide
                      </p>
                      <p className="flex items-start gap-2 text-sm font-medium leading-relaxed text-fg">
                        <Check size={16} className="mt-0.5 shrink-0 text-emerald-brand" />
                        {row.provide}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          <div className="mt-6 grid gap-4 sm:grid-cols-3">
            {valuePillars.map((p, i) => (
              <Reveal key={p.title} delay={i * 80}>
                <div className="card h-full p-5">
                  <IconTile icon={p.icon} size="sm" />
                  <h3 className="mt-3 text-sm font-semibold text-fg">{p.title}</h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-muted">{p.detail}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* -------------------------------------------------------------- CBSE */}
      <Section tone="soft" className="overflow-hidden">
        <div className="wrap relative">
          <div className="grid items-center gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <div>
              <Reveal>
                <Eyebrow>Timely academic alignment</Eyebrow>
              </Reveal>
              <Reveal delay={60}>
                <h2 className="display mt-4 text-3xl text-fg sm:text-4xl">
                  CBSE Computational Thinking &amp; AI curriculum — Classes III–VIII
                </h2>
              </Reveal>
              <Reveal delay={120}>
                <p className="mt-5 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
                  CBSE has introduced CT &amp; AI from the 2026–27 academic session,
                  covering logical reasoning, problem-solving, pattern recognition, AI
                  understanding, ethics and experiential learning. MiddleClick aligns
                  directly with this curriculum — while extending into IoT, Robotics,
                  drones and automation as complementary applied learning.
                </p>
              </Reveal>
              <Reveal delay={180}>
                <div className="mt-6 flex flex-wrap gap-2">
                  {['Logical reasoning', 'Problem solving', 'Pattern recognition', 'AI ethics', 'Experiential learning'].map(
                    (t) => (
                      <span key={t} className="chip">
                        {t}
                      </span>
                    ),
                  )}
                </div>
              </Reveal>
            </div>

            <Reveal delay={140}>
              <div className="relative overflow-hidden rounded-2xl border border-line bg-surface p-8">
                <div
                  className="absolute -right-10 -top-10 h-40 w-40 rounded-full opacity-30 blur-2xl"
                  style={{ background: 'radial-gradient(circle, #06b6d4, transparent 70%)' }}
                  aria-hidden="true"
                />
                <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-muted">
                  Academic session
                </p>
                <p className="display mt-2 text-5xl text-fg">2026–27</p>
                <p className="mt-1 text-sm text-cyan-brand">CBSE CT &amp; AI launch</p>
                <div className="rule my-6" />
                <p className="text-xs leading-relaxed text-muted">
                  IoT, Robotics, drones and automation are presented as{' '}
                  <span className="text-fg">complementary applied-learning experiences</span> —
                  not as mandatory components of the CBSE curriculum.
                </p>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------------- DOMAINS */}
      <Section id="domains">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="Our technology domains"
              title={
                <>
                  Four pillars of <span className="grad-text">future technology</span>
                </>
              }
              description="Students don't just hear about these technologies — they build with them. Each domain is a gateway from curiosity to creation."
            />
            <Reveal delay={150} className="shrink-0">
              <ArrowLink to="/projects">See what students build</ArrowLink>
            </Reveal>
          </div>

          <div className="mt-12 grid gap-5 md:grid-cols-2">
            {domains.map((d, i) => (
              <Reveal key={d.id} delay={i * 70}>
                <article className="card card-hover group h-full overflow-hidden">
                  <div className="grid h-full sm:grid-cols-[0.85fr_1.15fr]">
                    <div className="relative min-h-[11rem] overflow-hidden">
                      <img
                        src={d.image}
                        alt={d.title}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-black/20" />
                      <span className="absolute left-3 top-3 font-mono text-[0.62rem] tracking-[0.18em] text-white/80">
                        {d.number}
                      </span>
                    </div>
                    <div className="p-5">
                      <div className="flex items-center gap-2">
                        <IconTile icon={d.icon} size="sm" />
                        <h3 className="font-display text-lg font-semibold text-fg">
                          {d.title}
                        </h3>
                      </div>
                      <p className="mt-2 font-mono text-[0.6rem] uppercase tracking-[0.16em] text-cyan-brand">
                        {d.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-muted">
                        {d.description}
                      </p>
                      <div className="mt-4 flex flex-wrap gap-1.5">
                        {d.bullets.map((b) => (
                          <span key={b} className="chip">
                            {b}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* --------------------------------------------------------- PATHWAYS */}
      <Section tone="soft" id="pathways">
        <div className="wrap">
          <SectionHead
            eyebrow="Learning pathways"
            title={
              <>
                Learning at <span className="grad-text">every stage</span>
              </>
            }
            description="From Class III to college — every learner has a pathway designed for their age, skill and ambition."
          />

          <div className="mt-10 grid gap-8 lg:grid-cols-[0.85fr_1.15fr]">
            <Reveal>
              <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
                {pathways.map((p) => {
                  const active = p.id === pathway.id
                  return (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setActivePathway(p.id)}
                      className={`group flex min-w-[13rem] items-center gap-3 rounded-xl border px-4 py-3.5 text-left transition-all lg:min-w-0 ${
                        active
                          ? 'border-cyan-brand/50 bg-surface shadow-lg'
                          : 'border-line bg-transparent hover:border-line-strong hover:bg-surface/60'
                      }`}
                      aria-pressed={active}
                    >
                      <span
                        className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                          active
                            ? 'border-transparent bg-gradient-to-br from-emerald-brand to-cyan-brand text-black'
                            : 'border-line bg-surface-2 text-muted'
                        }`}
                      >
                        <p.icon size={16} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[0.68rem] text-muted">{p.label}</span>
                        <span
                          className={`block text-sm font-semibold ${active ? 'text-fg' : 'text-muted'}`}
                        >
                          {p.title}
                        </span>
                      </span>
                      <ChevronRight
                        size={16}
                        className={`ml-auto hidden shrink-0 transition-transform lg:block ${
                          active ? 'translate-x-0 text-cyan-brand' : '-translate-x-1 text-muted/50'
                        }`}
                      />
                    </button>
                  )
                })}
              </div>
            </Reveal>

            <Reveal delay={100}>
              <div key={pathway.id} className="fade-up overflow-hidden rounded-2xl border border-line bg-surface">
                <div className="grid md:grid-cols-[0.9fr_1.1fr]">
                  <div className="relative min-h-[14rem] overflow-hidden">
                    <img
                      src={pathway.image}
                      alt={pathway.title}
                      className="h-full w-full object-cover"
                      loading="lazy"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <div className="absolute bottom-4 left-4">
                      <p className="font-mono text-[0.58rem] uppercase tracking-[0.18em] text-white/70">
                        {pathway.label}
                      </p>
                      <p className="display text-2xl text-white">{pathway.title}</p>
                    </div>
                  </div>

                  <div className="p-6">
                    <span className="badge-grad">{pathway.subtitle}</span>
                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {pathway.description}
                    </p>

                    <p className="mt-5 font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                      Format
                    </p>
                    <p className="mt-1 text-sm font-medium text-fg">{pathway.format}</p>

                    <div className="mt-5 grid gap-4 sm:grid-cols-2">
                      <div>
                        <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                          What they learn
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {pathway.learn.map((l) => (
                            <li key={l} className="flex gap-1.5 text-xs text-muted">
                              <Check size={13} className="mt-0.5 shrink-0 text-emerald-brand" />
                              {l}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-muted">
                          Sample builds
                        </p>
                        <ul className="mt-2 space-y-1.5">
                          {pathway.builds.map((b) => (
                            <li key={b} className="flex gap-1.5 text-xs text-muted">
                              <CircleDot size={11} className="mt-1 shrink-0 text-cyan-brand" />
                              {b}
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* ----------------------------------------------------------- PROJECTS */}
      <Section id="projects">
        <div className="wrap">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow="What we build"
              title={
                <>
                  From ideas to <span className="grad-text">working prototypes</span>
                </>
              }
              description="Students don't finish with a certificate. They finish with something they have actually built."
            />
            <Reveal delay={150} className="shrink-0">
              <ArrowLink to="/projects">Explore the full catalogue</ArrowLink>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p, i) => (
              <Reveal key={p.id} delay={i * 80}>
                <ProjectCard project={p} onOpen={setActiveProject} />
              </Reveal>
            ))}
          </div>
        </div>
      </Section>

      {/* ---------------------------------------------------------- CYGNIMAX */}
      <section className="section relative overflow-hidden border-y border-line bg-bg-soft">
        <div
          className="glow left-1/2 top-0 h-64 w-[30rem] -translate-x-1/2 opacity-50"
          style={{ background: 'radial-gradient(circle, #ef4444, transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="wrap relative z-10">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHead
              eyebrow={`${site.channelName}`}
              title={
                <>
                  Watch. Learn. <span className="grad-text">Build.</span>
                </>
              }
              description="Explore practical tutorials, robotics builds, experiments and demonstrations from our YouTube channel — your video library for hands-on technology learning."
            />
            <Reveal delay={150} className="shrink-0">
              <a
                href={site.channelUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline"
              >
                <Youtube size={17} className="text-red-500" />
                Visit Channel
              </a>
            </Reveal>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {featuredVideos.map((v, i) => (
              <Reveal key={v.id} delay={i * 80}>
                <VideoCard video={v} onPlay={setActiveVideo} />
              </Reveal>
            ))}
          </div>

          <Reveal delay={120}>
            <div className="mt-8 flex flex-col items-center justify-between gap-4 rounded-2xl border border-line bg-surface p-5 sm:flex-row">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-red-500/10 text-red-500">
                  <Play size={17} className="fill-current" />
                </span>
                <div>
                  <p className="text-sm font-semibold text-fg">
                    Explore the full {site.channelName} library
                  </p>
                  <p className="text-xs text-muted">
                    New videos added regularly — tutorials, demos and student showcases.
                  </p>
                </div>
              </div>
              <ArrowLink to="/videos">Open video library</ArrowLink>
            </div>
          </Reveal>
        </div>
      </section>

      {/* --------------------------------------------------------------- HUB */}
      <Section id="hub">
        <div className="wrap">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <Reveal className="order-2 lg:order-1">
              <Eyebrow>Bhubaneswar learning hub</Eyebrow>
              <h2 className="display mt-4 text-3xl text-fg sm:text-4xl">
                MiddleClick AI, Robotics &amp; Innovation Hub
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
                A working laboratory — not just a classroom with computers. Where ideas
                become prototypes and students become creators.
              </p>

              <ul className="mt-6 grid gap-2 sm:grid-cols-2">
                {hubZones.map((z) => (
                  <li
                    key={z.title}
                    className="flex items-center gap-2.5 rounded-lg border border-line bg-surface px-3 py-2.5 text-xs text-muted"
                  >
                    <z.icon size={14} className="shrink-0 text-cyan-brand" />
                    {z.title}
                  </li>
                ))}
              </ul>

              <div className="mt-7 grid grid-cols-3 gap-3">
                {hubFacility.map((f) => (
                  <div key={f.label} className="rounded-xl border border-line bg-surface-2 px-3 py-3">
                    <p className="display text-lg text-fg">{f.value}</p>
                    <p className="mt-0.5 text-[0.6rem] uppercase tracking-[0.1em] text-muted">
                      {f.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link to="/hub" className="btn btn-primary btn-sm">
                  Explore the hub
                  <ArrowRight size={15} />
                </Link>
                <span className="inline-flex items-center gap-1.5 text-xs text-muted">
                  <MapPin size={14} className="text-cyan-brand" />
                  {site.location}
                </span>
              </div>
            </Reveal>

            <Reveal delay={120} className="order-1 lg:order-2">
              <div className="grid grid-cols-2 gap-3">
                <div className="img-frame col-span-2 aspect-[16/9]">
                  <img
                    src="/images/makerspace.webp"
                    alt="Students working on robotics projects in a makerspace"
                    loading="lazy"
                  />
                </div>
                <div className="img-frame aspect-square">
                  <img
                    src="/images/electronics-bench.webp"
                    alt="Electronics bench with sensors and tools"
                    loading="lazy"
                  />
                </div>
                <div className="img-frame aspect-square">
                  <img
                    src="/images/team-lab.webp"
                    alt="Students collaborating in a technology lab"
                    loading="lazy"
                  />
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </Section>

      {/* --------------------------------------------------------- TESTIMONIAL */}
      <div className="border-y border-line bg-bg-soft py-14">
        <div className="wrap">
          <Reveal>
            <figure className="mx-auto max-w-4xl text-center">
              <Quote size={28} className="mx-auto text-cyan-brand/60" />
              <blockquote className="display mt-5 text-2xl leading-snug text-fg sm:text-3xl">
                We don&apos;t just teach technology. We empower students to{' '}
                <span className="grad-text">create with it.</span>
              </blockquote>
              <figcaption className="mt-5 font-mono text-[0.62rem] uppercase tracking-[0.2em] text-muted">
                The MiddleClick promise
              </figcaption>
            </figure>
          </Reveal>
        </div>
      </div>

      <CTASection
        secondary={{ to: '/videos', label: 'Watch the demos' }}
        primary={{ to: '/contact', label: 'Start the conversation' }}
      />

      <Modal open={!!activeProject} onClose={() => setActiveProject(null)} label="Project details">
        {activeProject && (
          <ProjectDetail project={activeProject} onClose={() => setActiveProject(null)} />
        )}
      </Modal>

      <Modal open={!!activeVideo} onClose={() => setActiveVideo(null)} label="Video">
        {activeVideo && <VideoPlayer video={activeVideo} />}
      </Modal>
    </>
  )
}
