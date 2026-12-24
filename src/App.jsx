import { useState } from "react";
import Board from "./components/Board.jsx";
import ModeSwitch from "./components/ModeSwitch.jsx";
import ScoreBoard from "./components/ScoreBoard.jsx";
import Status from "./components/Status.jsx";

function App() {

  const [mode, setMode] = useState("cpu");
  const [difficulty, setDifficulty] = useState("hard");

  const board = ["X", "O", "X", null, "O", null, "X", null, null];
  const score = { X: 3, O: 1, D: 2 };

  const modeOptions = [
    { value: "cpu", label: "Vs computer" },
    { value: "pvp", label: "Pass and play" },
  ];
  
  const difficultyOptions = [
    { value: "easy", label: "Easy" },
    { value: "hard", label: "Unbeatable" },
  ];

  let labelX = "Player X";
  let labelO = "Player O";
  if (mode === "cpu") {
    labelX = "You (X)"
    labelO = "Computer (O)";
  }

  function handleClick() {
    return;
  }

  return (
    <div className="mx-auto flex min-h-screen w-full max-w-sm flex-col justify-center gap-5 px-5 py-6 md:max-w-xl md:gap-6 md:landscape:grid md:landscape:max-w-5xl md:landscape:grid-cols-2 md:landscape:items-center md:landscape:gap-12 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:items-center lg:gap-12">
      <div className="contents md:landscape:flex md:landscape:flex-col md:landscape:gap-5 lg:flex lg:flex-col lg:gap-5">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">Tic Tac Toe</h1>

        <ModeSwitch options={modeOptions} selected={mode} onChange={setMode}></ModeSwitch>

        {mode === "cpu" && (
          <ModeSwitch
            options={difficultyOptions}
            selected={difficulty}
            onChange={setDifficulty}
          ></ModeSwitch>
        )}

        <ScoreBoard score={score} labelX={labelX} labelO={labelO}></ScoreBoard>
        <Status mode={mode} turn="X" isOver={false} winner={null}></Status>

        <button className="order-last rounded-xl bg-(--o) px-4 py-3 text-base font-bold text-white md:text-lg md:landscape:order-0 lg:order-0">New Game</button>
      </div>

      <Board
        board={board}
        winLine={null}
        lastMove={-1}
        disabed={false}
        onCellClick={handleClick}
      ></Board>
    </div>
  )
}

export default App
