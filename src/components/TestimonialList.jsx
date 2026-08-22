import TestimonialCard from './TestimonialCard'

function TestimonialList({ items, direction = 'left', duration = 40 }) {
  const track = [...items, ...items, ...items, ...items]

  return (
    <div className="overflow-hidden">
      <div
        className={`flex w-max items-stretch hover:[animation-play-state:paused] ${
          direction === 'right' ? 'testimonial-marquee-right' : 'testimonial-marquee-left'
        }`}
        style={{ '--marquee-duration': `${duration}s` }}
      >
        {[...track, ...track].map((item, index) => (
          <TestimonialCard
            key={`${item.id}-${index}`}
            quote={item.quote}
            name={item.name}
            company={item.company}
            avatar={item.avatar}
            href={item.href}
          />
        ))}
      </div>
    </div>
  )
}

export default TestimonialList
