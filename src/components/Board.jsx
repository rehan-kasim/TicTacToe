import Cell from './Cell.jsx';

function Board(props) {

  const board = props.board;
  const winLine = props.winLine;
  const lastMove = props.lastMove;
  const disabled = props.disabled;
  const onCellClick = props.onCellClick;

  return (
    <div className="relative mx-auto aspect-square w-[min(100%,78vh)]">
      <svg viewBox="0 0 300 300"
        className="pointer-events-none absolute inset-0 size-full">
        <path
          d="M100 8V292M200 8V292M8 100H292M8 200H292"
          className="fill-none stroke-(--x) stroke-5 [stroke-linecap:round]"></path>
      </svg>
      
      <div className="relative grid size-full grid-cols-3 grid-rows-3">
        {board.map(function (value, i) {
          
          let isWin = false;
          if (winLine !== null && winLine.includes(i)) {
            isWin = true;
          }

          let isDim = false;
          if (winLine !== null && isWin === false) {
            isDim = true;
          }

          const isFresh = i === lastMove;
          const isLocked = value !== null || disabled;

          return (
            <Cell
              key={i}
              value={value}
              isWin={isWin}
              isDim={isDim}
              isFresh={isFresh}
              disabled={isLocked}
              onClick={() => {
                onCellClick(i);
              }}
            ></Cell>
          )
        })}
      </div>
    </div>
  )
}

export default Board;