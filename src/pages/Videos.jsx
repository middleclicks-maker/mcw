import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Play, Youtube } from 'lucide-react'

import PageHero from '../components/PageHero'
import Reveal from '../components/Reveal'
import Modal from '../components/Modal'
import CTASection from '../components/CTASection'
import { VideoCard, VideoPlayer } from '../components/VideoCard'
import { Section, SectionHead } from '../components/ui'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { site, videoCategories, videos } from '../data/site'

export default function Videos() {
  useDocumentTitle(
    'Video Library',
    'Practical tutorials, robotics builds, AI experiments, IoT setups and student project demonstrations from the Cygnimax NextGen YouTube channel.',
  )

  const [category, setCategory] = useState('All Videos')
  const [active, setActive] = useState(null)

  const visible = useMemo(
    () =>
      category === 'All Videos'
        ? videos
        : videos.filter((v) => v.category === category),
    [category],
  )

  return (
    <>
      <PageHero
        eyebrow={site.channelName}
        title={
          <>
            Watch. Learn. <span className="grad-text">Build.</span>
          </>
        }
        description="Explore practical tutorials, robotics builds, experiments and demonstrations from our YouTube channel — your video library for hands-on technology learning."
        actions={
          <>
            <a
              href={site.channelUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary"
            >
              <Youtube size={17} />
              Visit the channel
            </a>
            <Link to="/projects" className="btn btn-outline">
              See the projects
            </Link>
          </>
        }
        meta={
          <>
            <span className="chip">
              <Play size={12} className="fill-current" /> {videos.length} videos
            </span>
            <span className="chip">6 learning categories</span>
            <span className="chip">{site.channelHandle}</span>
          </>
        }
      />

      <Section>
        <div className="wrap">
          <div className="flex flex-wrap gap-2" role="tablist" aria-label="Filter videos">
            {videoCategories.map((c) => (
              <button
                key={c}
                type="button"
                role="tab"
                aria-selected={category === c}
                onClick={() => setCategory(c)}
                className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-all ${
                  category === c
                    ? 'border-transparent bg-gradient-to-r from-emerald-brand to-cyan-brand text-black'
                    : 'border-line text-muted hover:border-line-strong hover:text-fg'
                }`}
              >
                {c}
              </button>
            ))}
          </div>

          <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {visible.map((v, i) => (
              <Reveal key={v.id} delay={Math.min(i, 6) * 60}>
                <VideoCard video={v} onPlay={setActive} />
              </Reveal>
            ))}
          </div>

          <Reveal>
            <div className="mt-10 grid gap-4 rounded-2xl border border-line bg-surface p-6 md:grid-cols-[1fr_auto] md:items-center">
              <div>
                <h3 className="font-display text-lg font-semibold text-fg">
                  New uploads appear automatically
                </h3>
                <p className="mt-1.5 max-w-2xl text-sm leading-relaxed text-muted">
                  The library is designed around YouTube playlists per category, so newly
                  published videos show up in the relevant section without a website
                  redesign.
                </p>
                <p className="mt-3 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-muted">
                  To go live: add the channel ID and playlist IDs in{' '}
                  <span className="text-cyan-brand">src/data/site.js</span>
                </p>
              </div>
              <a
                href={site.channelUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="btn btn-outline btn-sm"
              >
                Open YouTube
                <ArrowRight size={14} />
              </a>
            </div>
          </Reveal>
        </div>
      </Section>

      <CTASection
        eyebrow="From watching to building"
        title="A video can spark curiosity. Building sustains it."
        description="Turn a demonstration into a hands-on session — at your school, college or at the Bhubaneswar hub."
        primary={{ to: '/contact', label: 'Start a conversation' }}
        secondary={{ to: '/hub', label: 'Explore the hub' }}
      />

      <Modal open={!!active} onClose={() => setActive(null)} label="Video">
        {active && <VideoPlayer video={active} />}
      </Modal>
    </>
  )
}
