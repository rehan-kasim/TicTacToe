import { useEffect,useState } from "react";
import { playMarkSound, playWinSound } from "./lib/sound.js";
import Board from "./components/Board.jsx";
import ModeSwitch from "./components/ModeSwitch.jsx";
import Scoreboard from "./components/ScoreBoard.jsx";
import Status from "./components/Status.jsx";
import useTicTacToe from "./hooks/useTicTacToe.js";
import useOnlineGame from "./hooks/useOnlineGame.js";
import Lobby from './components/Lobby.jsx'

const modeOptions = [
  { value: "cpu", label: "Vs computer" },
  { value: "pvp", label: "Pass and play" },
  { value: "online", label: "Online"},
];

const difficultyOptions = [
  { value: "easy", label: "Easy" },
  { value: "hard", label: "Unbeatable" },
];

function App() {

  const local = useTicTacToe();
  const online = useOnlineGame();

  const mode = local.mode;
  const isOnline = mode === "online";
  const isComputer = mode === "cpu";

  const [theme, setTheme] = useState("light");

  let game = local;

  if (isOnline) {
    game = online;
  }

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
  }, [theme]);
  
  
  useEffect(() => {
    if (game.lastMove === -1) return;
    playMarkSound();
  }, [game.lastMove]);
  
  useEffect(() => {
    if (game.winLine === null) return;
    playWinSound();
  }, [game.winLine]);
  
  let labelX = "Player X";
  let labelO = "Player O";

  if (isComputer) {
    labelX = "You (X)";
    labelO = "Computer (O)"
  }

  if (isOnline) {
    if (online.myMark === "X") {
      labelX = "You (X)";
      labelO = "Opponent (O)"
    } else {
      labelX = "Opponent (X)"
      labelO = "You (O)"
    }
  }

  let boardDisabled = local.isOver || local.isCpuTurn;
  if (isOnline) {
    boardDisabled = online.locked;
  }

  let newGameDisabled = false;
  if (isOnline && online.status !== "connected") {
    newGameDisabled = true;
  }

  function handleModeChange(newMode) {
    if (isOnline) {
      online.leave();
    }
    local.changeMode(newMode);
  }

  function toggleTheme() {
    if (theme === "light") {
      setTheme("dark");
    } else {
      setTheme("light");
    }
  }

  let showStatus = true;
  if (isOnline && online.status !== "connected") {
    showStatus = false;
  }
  
  return (
    <main className="mx-auto flex min-h-screen w-full max-w-sm flex-col justify-center gap-5 px-5 py-6 md:max-w-xl md:gap-6 md:landscape:grid md:landscape:max-w-5xl md:landscape:grid-cols-2 md:landscape:items-center md:landscape:gap-12 lg:grid lg:max-w-5xl lg:grid-cols-2 lg:items-center lg:gap-12">
      <div className="contents md:landscape:flex md:landscape:flex-col md:landscape:gap-5 lg:flex lg:flex-col lg:gap-5">

        <div className="flex items-center justify-between gap-4">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-5xl">
            Tic Tac Toe
          </h1>
  
          <button onClick={toggleTheme}
            className="self-end rounded-lg border-2 border-(--ink) px-3 py-1 text-sm font-bold"
          >
            {theme === "light" ? "Dark" : "Light"}
          </button>
        </div>

        <ModeSwitch
          options={modeOptions}
          selected={mode}
          onChange={handleModeChange}
        />

        {isComputer && (
          <ModeSwitch
            options={difficultyOptions}
            selected={local.difficulty}
            onChange={local.changeDifficulty}
          />
        )}

        {isOnline && (
          <Lobby
            status={online.status}
            error={online.error}
            roomCode={online.roomCode}
            onCreate={online.createRoom}
            onJoin={online.joinRoom}
            onLeave={online.leave}
        />
        )}

        <Scoreboard score={game.score} labelX={labelX} labelO={labelO} />

        {showStatus && (<Status
          mode={mode}
          turn={game.turn}
          isOver={game.isOver}
          winner={game.winner}
          myMark={online.myMark}
        />)}

        <button
          onClick={game.newGame}
          disabled={newGameDisabled}
          className="order-last rounded-xl bg-(--o) px-4 py-3 text-base font-bold text-white md:text-lg md:landscape:order-0 lg:order-0"
        >
          New game
        </button>
      </div>

      <Board
        board={game.board}
        winLine={game.winLine}
        lastMove={game.lastMove}
        disabled={boardDisabled}
        onCellClick={game.play}
      />
    </main>
  );
}

export default App;