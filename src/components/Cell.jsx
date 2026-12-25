import Mark from './Mark.jsx';

function Cell(props) {
  
  const value = props.value;
  const isWin = props.isWin;
  const isDim = props.isDim;
  const isFresh = props.isFresh;
  const disabled = props.disabled;
  const onClick = props.onClick;

  let celClass = "m-[7px] flex items-center justify-center rounded-2xl bg-transparent cursor-pointer disabled:cursor-default hover:enabled:bg-(--x)/7 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-(--o)";

  if (isWin) {
    celClass = celClass + " bg-(--o)/14"
  }
  if (isDim) {
    celClass = celClass + " [&_svg]:opacity-30";
  }

  return (
    <button className={celClass} disabled={disabled} onClick={onClick}>
      {value !== null && <Mark player={value} animate={isFresh}></Mark>}
    </button>
  )
}

export default Cell;