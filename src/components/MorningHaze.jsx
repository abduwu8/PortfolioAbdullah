const HEIGHTS = [
  7, 12, 18, 15, 24, 31, 26, 38, 46, 40, 52, 60, 54, 67, 74, 66, 80, 86, 76, 90,
  95, 86, 98, 91, 99, 93, 97, 88,
]

const COUNT = HEIGHTS.length

function MorningHaze() {
  return (
    <div className="morning-haze" data-footer-start aria-hidden="true">
      <div className="morning-haze-field">
        {HEIGHTS.map((height, index) => (
          <span
            key={index}
            className="morning-haze-bar"
            style={{
              left: `${1.5 + (index * 97) / COUNT}%`,
              width: `${(97 / COUNT) * 0.78}%`,
              height: `${height}%`,
              opacity: 0.42 + (index / (COUNT - 1)) * 0.58,
            }}
          />
        ))}
      </div>
    </div>
  )
}

export default MorningHaze
