function TestimonialCard({ quote, name, company, avatar, href }) {
  return (
    <figure className="flex h-full w-[min(22rem,calc(100vw-3rem))] shrink-0 flex-col justify-between border-r border-p-line px-6 py-6">
      <blockquote className="text-sm leading-6 text-p-text">{quote}</blockquote>

      <figcaption className="mt-6">
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="group inline-flex items-center gap-3 transition-opacity hover:opacity-80"
          aria-label={`${name} on LinkedIn`}
        >
          <img
            src={avatar}
            alt=""
            className="h-9 w-9 shrink-0 rounded-full border border-p-border object-cover"
            loading="lazy"
            referrerPolicy="no-referrer"
          />
          <span>
            <span className="block text-sm font-medium text-p-text group-hover:underline">
              {name}
            </span>
            {company && <span className="mt-0.5 block text-xs text-p-muted">{company}</span>}
          </span>
        </a>
      </figcaption>
    </figure>
  )
}

export default TestimonialCard
