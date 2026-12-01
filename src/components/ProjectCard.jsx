import { ArrowUpRight, Check, Sparkles } from 'lucide-react'
import { Link } from 'react-router-dom'
import { IconTile } from './ui'

export function ProjectCard({ project, onOpen }) {
  return (
    <article className="card card-hover group flex h-full flex-col overflow-hidden">
      <button
        type="button"
        onClick={() => onOpen(project)}
        className="relative block aspect-[16/11] w-full overflow-hidden text-left"
        aria-label={`View ${project.title} details`}
      >
        <img
          src={project.image}
          alt={project.title}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.06]"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent" />
        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <span
              key={c}
              className="rounded-full bg-black/50 px-2.5 py-1 font-mono text-[0.6rem] uppercase tracking-[0.14em] text-white/90 backdrop-blur"
            >
              {c}
            </span>
          ))}
        </div>
        <span className="absolute right-3 top-3 rounded-full bg-white/10 px-2.5 py-1 text-[0.62rem] font-semibold text-white backdrop-blur">
          {project.level}
        </span>
        <span className="absolute bottom-3 left-3 inline-flex items-center gap-1.5 text-[0.68rem] font-medium text-white/80">
          <Sparkles size={12} className="text-emerald-300" />
          {project.audience}
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <div className="flex items-start gap-3">
          <IconTile icon={project.icon} size="sm" />
          <div>
            <h3 className="font-display text-lg font-semibold leading-snug text-fg">
              {project.title}
            </h3>
            <p className="mt-0.5 text-sm text-cyan-brand/90">{project.tagline}</p>
          </div>
        </div>

        <p className="mt-3 line-clamp-3 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <div className="mt-auto pt-4">
          <div className="flex flex-wrap gap-1.5">
            {project.tech.slice(0, 3).map((t) => (
              <span key={t} className="chip">
                {t}
              </span>
            ))}
          </div>
          <button
            type="button"
            onClick={() => onOpen(project)}
            className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-fg transition-colors hover:text-cyan-brand"
          >
            View details
            <ArrowUpRight size={14} />
          </button>
        </div>
      </div>
    </article>
  )
}

export function ProjectDetail({ project, onClose }) {
  return (
    <div>
      <div className="relative aspect-[16/8] w-full overflow-hidden">
        <img src={project.image} alt={project.title} className="h-full w-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-t from-surface via-surface/40 to-transparent" />
      </div>

      <div className="relative -mt-16 px-5 pb-6 sm:px-7 sm:pb-8">
        <div className="flex flex-wrap gap-1.5">
          {project.categories.map((c) => (
            <span key={c} className="badge-grad">
              {c}
            </span>
          ))}
          <span className="chip">{project.level}</span>
          <span className="chip">{project.audience}</span>
        </div>

        <h3 className="display mt-4 text-2xl text-fg sm:text-3xl">{project.title}</h3>
        <p className="mt-1 text-sm text-cyan-brand">{project.tagline}</p>
        <p className="mt-4 text-sm leading-relaxed text-muted">{project.description}</p>

        <div className="mt-6 grid gap-6 sm:grid-cols-2">
          <div>
            <h4 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
              Built with
            </h4>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.tech.map((t) => (
                <span key={t} className="chip">
                  {t}
                </span>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-mono text-[0.62rem] uppercase tracking-[0.18em] text-muted">
              Learning outcomes
            </h4>
            <ul className="mt-2 space-y-2">
              {project.outcomes.map((o) => (
                <li key={o} className="flex gap-2 text-sm text-muted">
                  <Check size={15} className="mt-0.5 shrink-0 text-emerald-brand" />
                  {o}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap gap-3">
          <Link to="/contact" onClick={onClose} className="btn btn-primary btn-sm">
            Request this demonstration
          </Link>
          <button type="button" onClick={onClose} className="btn btn-outline btn-sm">
            Close
          </button>
        </div>
      </div>
    </div>
  )
}
