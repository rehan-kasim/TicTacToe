function Mark(props) {
  const player = props.player;
  const animate = props.animate;

  let lineClass = "mark-line";

  if (animate === true) {
    lineClass = lineClass + " draw";
  }

  if (player === 'X') {
    return (
      <svg viewBox="0 0 100 100" className="mark">
        <path d="M18 18 L82 82"
          pathLength="1"
          className={lineClass + " color-x"}>
        </path>
        <path d="M82 18 L18 82"
          pathLength="1"
          className={lineClass + " color-x"}
          style={{ animationDelay: "0.16s" }}>
        </path>
      </svg>
    )
  }
  return (
    <svg>
      <circle
        cx="50"
        cy="50"
        r="35"
        pathLength="1"
        transform="rotate(-90 50 50)"
        classname={lineClass + " color-o"}
      >
      </circle>
    </svg>
  )
}

export default Mark;