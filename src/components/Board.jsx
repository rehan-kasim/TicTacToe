import Cell from './Cell.jsx';

function centerOf(index) {
  const col = index % 3;
  const row = Math.floor(index / 3);

  return ({
    x: col * 100 + 50,
    y: row * 100 + 50,
  })
}

function Board(props) {

  const board = props.board;
  const winLine = props.winLine;
  const lastMove = props.lastMove;
  const disabled = props.disabled;
  const onCellClick = props.onCellClick;

  let start;
  let end;
  if (winLine !== null) {
    start = centerOf(winLine[0])
    end = centerOf(winLine[2])
  }
  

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
      {winLine !== null && (
        <svg
          viewBox="0 0 300 300"
          className="pointer-events-none absolute inset-0 size-full"
        >
          <line
            x1={start.x}
            y1={start.y}
            x2={end.x}
            y2={end.y}
            pathLength="1"
            className="animate-draw fill-none stroke-(--o) stroke-10 [stroke-linecap:round]"
            style={{ animationDelay: "0.3s" }}
          >
          </line>
        </svg>
      )}
    </div>
  )
}

export default Board;