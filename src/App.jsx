import Board from "./components/Board";
import ModeSwitch from "./components/ModeSwitch";
import Scoreboard from "./components/Scoreboard";
import Status from "./components/Status";
import useTicTacToe from "./hooks/useTicTacToe";

const modeOptions = [
  { value: "cpu", label: "Vs computer" },
  { value: "pvp", label: "Pass and play" },
];

const difficultyOptions = [
  { value: "easy", label: "Easy" },
  { value: "hard", label: "Unbeatable" },
];

function App() {
  const game = useTicTacToe();
  const vsComputer = game.mode === "cpu";

  const labelX = vsComputer ? "You (X)" : "Player X";
  const labelO = vsComputer ? "Computer (O)" : "Player O";

  return (
    <main className="mx-auto flex min-h-screen w-full max-w-sm flex-col justify-center gap-5 px-5 py-6 md:max-w-xl md:gap-6 md:landscape:grid md:landscape:max-w-5xl md:landscape:grid-cols-2 md:landscape:items-center md:landscape:gap-12 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:items-center lg:gap-12">
      <div className="contents md:landscape:flex md:landscape:flex-col md:landscape:gap-5 lg:flex lg:flex-col lg:gap-5">
        <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
          Tic Tac Toe
        </h1>

        <ModeSwitch
          options={modeOptions}
          selected={game.mode}
          onChange={game.changeMode}
        />

        {vsComputer && (
          <ModeSwitch
            options={difficultyOptions}
            selected={game.difficulty}
            onChange={game.changeDifficulty}
          />
        )}

        <Scoreboard score={game.score} labelX={labelX} labelO={labelO} />

        <Status
          mode={game.mode}
          turn={game.turn}
          isOver={game.isOver}
          winner={game.winner}
        />

        <button
          onClick={game.newGame}
          className="order-last rounded-xl bg-(--o) px-4 py-3 text-base font-bold text-white md:text-lg md:landscape:order-none lg:order-none"
        >
          New game
        </button>
      </div>

      <Board
        board={game.board}
        winLine={game.winLine}
        lastMove={game.lastMove}
        disabled={game.isOver || game.isCpuTurn}
        onCellClick={game.play}
      />
    </main>
  );
}

export default App;