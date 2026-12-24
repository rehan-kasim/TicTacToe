function ScoreBoard(props) {

  const score = props.score;
  const labelX = props.labelX;
  const labelO = props.labelO;

  return (
    <div className="grid grid-cols-3 gap-2 text-center">
      <div className="rounded-xl bg-(--card) py-2">
        <div className="text-2xl font-extrabold">{score.X}</div>
        <div className="text-xs font-medium text-(--muted)">{labelX}</div>
      </div>

      <div className="rounded-xl bg-(--card) py-2">
        <div className="text-2xl font-extrabold">{score.D}</div>
        <div className="text-xs font-medium text-(--muted)">Draws</div>
      </div>

      <div className="rounded-xl bg-(--card) py-2">
        <div className="text-2xl font-extrabold">{score.O}</div>
        <div className="text-xs font-medium text-(--muted)">{labelO}</div>
      </div>
    </div>
  )
}
export default ScoreBoard;