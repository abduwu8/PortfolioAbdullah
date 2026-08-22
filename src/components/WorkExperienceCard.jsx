import { useState } from 'react'
import { FiCode, FiX } from 'react-icons/fi'

function WorkExperienceCard({ experience }) {
  const [expanded, setExpanded] = useState(true)

  const {
    company,
    logo,
    logoClassName,
    logoImageClassName,
    location,
    role,
    type,
    start,
    end,
    bullets,
    stack,
  } = experience

  return (
    <article className="overflow-hidden rounded-xl">
      <div className="flex items-center justify-between gap-4 px-4 py-3">
        <div className="flex min-w-0 items-center gap-3">
          <div className={`flex h-8 w-8 shrink-0 items-center justify-center ${logoClassName}`}>
            <img src={logo} alt="" className={logoImageClassName} />
          </div>
          <span className="truncate text-sm font-semibold text-p-text">{company}</span>
        </div>
        <div className="flex shrink-0 items-center gap-1.5 text-xs text-p-muted">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" aria-hidden="true" />
          <span className="whitespace-nowrap">{location}</span>
        </div>
      </div>

      <div className="px-4 py-4">
        <div className="flex items-start justify-between gap-3">
          <div className="flex min-w-0 items-start gap-3">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-p-surface">
              <FiCode className="h-3.5 w-3.5 text-p-muted" aria-hidden="true" />
            </div>
            <div className="min-w-0 pt-0.5">
              <p className="text-sm font-semibold text-p-text">{role}</p>
              <p className="mt-1 text-xs text-p-muted">
                {type} &nbsp;|&nbsp; {start} – {end}
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-label={expanded ? 'Collapse experience' : 'Expand experience'}
            aria-expanded={expanded}
            className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md text-p-muted transition-colors hover:bg-p-surface hover:text-p-text"
          >
            <FiX className={`h-3.5 w-3.5 transition-transform ${expanded ? '' : 'rotate-45'}`} />
          </button>
        </div>

        {expanded && (
          <div className="relative mt-5 pl-11">
            <div
              className="absolute bottom-3 left-[15px] top-0 w-px bg-p-border"
              aria-hidden="true"
            />
            <div
              className="absolute bottom-3 left-[15px] h-px w-4 bg-p-border"
              aria-hidden="true"
            />

            <ul className="space-y-2.5 text-sm leading-6 text-p-text">
              {bullets.map((bullet) => (
                <li key={bullet} className="relative flex gap-2.5 pl-0">
                  <span className="mt-2.5 h-1 w-1 shrink-0 rounded-full bg-p-dot" aria-hidden="true" />
                  <span>{bullet}</span>
                </li>
              ))}
            </ul>

            <div className="relative mt-5 flex flex-wrap gap-1.5 pl-1">
              {stack.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md bg-p-surface px-2 py-1 text-xs text-p-muted"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </article>
  )
}

export default WorkExperienceCard
