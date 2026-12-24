function Status(props) {

  const mode = props.mode;
  const turn = props.turn;
  const isOver = props.isOver;
  const winner = props.winner;

  let message;
  let textClass = "min-h-7 text-center text-xl font-bold md:text-2xl ";

  if (isOver === true) {
    if (winner === null) {
      message = "It Is A Draw";
    }
    else if (mode === "cpu") {
      if (winner === "X") {
        message = "You Win";
      } else {
        message = "Computer Wins"
      }
    } else {
      message = "Player" + winner + "Wins !";
    }
  } else {
    if (mode === "cpu") {
      if (turn === "X") {
        message = "Your Turn";
      } else {
        message = "Computer Is Thinking...";
      }
    } else {
      message = "Player " + turn + "'s Turn";
    }
  }

  if (isOver === true && winner !== null) {
    textClass = textClass + "text-(--o)";
  } else {
    textClass = textClass + "text-(--x)";
  }

  return (
    <p className={textClass}>{message}</p>
  )
}

export default Status;