function Mark(props) {
  const player = props.player;
  const animate = props.animate;

  let lineClass = "fill-none stroke-[9] [stroke-linecap:round] ";
  
  if (animate === true) {
    lineClass = lineClass + "animate-draw ";
  }

  if (player === 'X') {
    return (
      <svg viewBox="0 0 100 100" className="size-[62%]">
        <path d="M18 18 L82 82"
          pathLength="1"
          className={lineClass + " stroke-(--x)"}>
        </path>
        <path d="M82 18 L18 82"
          pathLength="1"
          className={lineClass + " stroke-(--x)"}
          style={{ animationDelay: "0.16s" }}>
        </path>
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 100 100" className="size-[62%]">
      <circle
        cx="50"
        cy="50"
        r="33"
        pathLength="1"
        transform="rotate(-90 50 50)"
        className={lineClass + "stroke-(--o)"}
      ></circle>
    </svg>
  )
}

export default Mark;