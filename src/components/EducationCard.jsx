function EducationCard({ entry }) {
  const {
    school,
    logo,
    logoClassName,
    logoImageClassName,
    location,
    degree,
    level,
    start,
    end,
    current,
  } = entry

  return (
    <article className="px-4 py-4">
      <div className="flex items-start gap-3">
        <div className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center ${logoClassName}`}>
          <img src={logo} alt="" className={logoImageClassName} />
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-4">
            <p className="truncate text-sm font-semibold text-p-text">{school}</p>
            {location && (
              <p className="flex shrink-0 items-center gap-1.5 text-xs text-p-muted">
                <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-sky-500" aria-hidden="true" />
                <span className="whitespace-nowrap">{location}</span>
              </p>
            )}
          </div>

          <p className="mt-1.5 text-sm text-p-text">{degree}</p>
          <p className="mt-1 text-xs text-p-muted">
            {level}
            <span className="px-1.5" aria-hidden="true">
              |
            </span>
            {start} – {end}
            {current && (
              <>
                <span className="px-1.5" aria-hidden="true">
                  |
                </span>
                <span className="text-sky-500">Current</span>
              </>
            )}
          </p>
        </div>
      </div>
    </article>
  )
}

export default EducationCard
