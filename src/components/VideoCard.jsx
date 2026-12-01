import { Bot, Brain, Code2, Cpu, Lightbulb, Play, Plane, Youtube } from 'lucide-react'
import { site } from '../data/site'

const categoryIcon = {
  'AI Explorations': Brain,
  'Robotics Workshop': Bot,
  'IoT & Electronics': Cpu,
  'Drone Technology': Plane,
  'Student Innovation': Lightbulb,
  'Technology Tutorials': Code2,
}

export function VideoCard({ video, onPlay }) {
  const Icon = categoryIcon[video.category] ?? Play
  const thumb = video.youtubeId
    ? `https://i.ytimg.com/vi/${video.youtubeId}/hqdefault.jpg`
    : null

  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <button
        type="button"
        onClick={() => onPlay(video)}
        className="relative block aspect-video w-full overflow-hidden text-left"
        aria-label={`Play ${video.title}`}
      >
        {thumb ? (
          <img
            src={thumb}
            alt={video.title}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
          />
        ) : (
          <span
            className="flex h-full w-full items-center justify-center"
            style={{
              backgroundImage:
                'radial-gradient(circle at 20% 20%, rgba(16,185,129,0.28), transparent 55%), radial-gradient(circle at 80% 30%, rgba(139,92,246,0.3), transparent 55%), radial-gradient(circle at 50% 100%, rgba(6,182,212,0.3), transparent 60%)',
            }}
          >
            <Icon size={44} strokeWidth={1.2} className="text-white/70" />
          </span>
        )}

        <span className="absolute inset-0 flex items-center justify-center bg-black/25 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
          <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-white/90 text-black shadow-lg">
            <Play size={22} className="ml-0.5 fill-current" />
          </span>
        </span>

        <span className="absolute bottom-2 right-2 rounded bg-black/75 px-1.5 py-0.5 font-mono text-[0.62rem] text-white">
          {video.duration}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-4">
        <p className="font-mono text-[0.58rem] uppercase tracking-[0.16em] text-cyan-brand">
          {video.category}
        </p>
        <h3 className="mt-2 font-display text-[0.98rem] font-semibold leading-snug text-fg">
          {video.title}
        </h3>
        <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-muted">
          {video.description}
        </p>
        <div className="mt-auto flex items-center justify-between pt-3">
          <span className="text-[0.68rem] text-muted">{video.audience}</span>
          <button
            type="button"
            onClick={() => onPlay(video)}
            className="inline-flex items-center gap-1 text-[0.7rem] font-semibold text-fg transition-colors hover:text-cyan-brand"
          >
            Watch
            <Play size={11} className="fill-current" />
          </button>
        </div>
      </div>
    </article>
  )
}

export function VideoPlayer({ video }) {
  const searchUrl = `${site.channelUrl}/search?query=${encodeURIComponent(
    video.category + ' ' + video.title,
  )}`

  return (
    <div>
      {video.youtubeId ? (
        <div className="aspect-video w-full bg-black">
          <iframe
            className="h-full w-full"
            src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1&rel=0`}
            title={video.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      ) : (
        <div
          className="flex aspect-video w-full items-center justify-center p-8 text-center"
          style={{
            backgroundImage:
              'radial-gradient(circle at 25% 25%, rgba(16,185,129,0.22), transparent 55%), radial-gradient(circle at 75% 30%, rgba(139,92,246,0.24), transparent 55%), radial-gradient(circle at 50% 100%, rgba(6,182,212,0.24), transparent 60%)',
          }}
        >
          <div>
            <p className="font-mono text-[0.6rem] uppercase tracking-[0.2em] text-white/60">
              {video.category} · {video.duration}
            </p>
            <h3 className="display mt-3 text-2xl text-white">{video.title}</h3>
            <p className="mx-auto mt-3 max-w-sm text-sm text-white/70">
              This title lives on the Cygnimax NextGen channel. Open the channel to
              watch the latest upload.
            </p>
            <a
              href={searchUrl}
              target="_blank"
              rel="noreferrer noopener"
              className="btn btn-primary btn-sm mt-6"
            >
              <Youtube size={15} />
              Watch on YouTube
            </a>
          </div>
        </div>
      )}

      <div className="p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-2">
          <span className="badge-grad">{video.category}</span>
          <span className="chip">{video.audience}</span>
          <span className="chip">{video.duration}</span>
        </div>
        <h3 className="display mt-3 text-xl text-fg sm:text-2xl">{video.title}</h3>
        <p className="mt-2 text-sm leading-relaxed text-muted">{video.description}</p>
      </div>
    </div>
  )
}
