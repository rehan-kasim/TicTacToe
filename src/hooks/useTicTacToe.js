import { useState, useEffect } from "react";
import { winnerOf, isFull } from "../lib/game.js";
import { cpuMove } from "../lib/ai.js";

function makeEmptyBoard() {
  return [null, null, null, null, null, null, null, null, null];
}

function useTicTacToe() {
  
  const [mode, setMode] = useState("cpu");
  const [difficulty, setDifficulty] = useState("hard");
  const [board, setBoard] = useState(makeEmptyBoard());
  const [turn, setTurn] = useState("X");
  const [starter, setStarter] = useState("X");
  const [lastMove, setLastMove] = useState(-1);
  const [score, setScore] = useState({ X: 0, O: 0, D: 0 });

  const result = winnerOf(board);

  let winner = null;
  let winLine = null;
  if (result !== null) {
    winner = result.player;
    winLine = result.line;
  }

  const isOver = result !== null || isFull(board);
  const isCpuTurn = mode === "cpu" && turn === "O" && isOver === false;
  
  function makeMove(i) {
    const newBoard = [...board];
    newBoard[i] = turn;
    setBoard(newBoard);
    setLastMove(i);

    const newResult = winnerOf(newBoard);

    if (newResult !== null) {
      const newScore = { X: score.X, O: score.O, D: score.D };
      newScore[newResult.player] = newScore[newResult.player] + 1;
      setScore(newScore);
    } else if (isFull(newBoard)) {
      setScore({ X: score.X, O: score.O, D: score.D + 1 });
    } else {
      if (turn === "X") {
        setTurn("O");
      } else {
        setTurn("X");
      }
    }
  }

  function play(i) {
    if (isOver === true) return;
    if (board[i] !== null) return;
    if (isCpuTurn === true) return;
    makeMove(i);
  }

  function startGame(firstPlayer) {
    setStarter(firstPlayer);
    setBoard(makeEmptyBoard());
    setTurn(firstPlayer);
    setLastMove(-1);
  }

  function newGame() {
    if (starter === "X") {
      startGame("O");
    } else {
      startGame("X");
    }
  }

  function resetAll() {
    setScore({ X: 0, O: 0, D: 0 });
    startGame("X");
  }

  function changeMode(newMode) {
    setMode(newMode);
    resetAll();
  }

  function changeDifficulty(newDifficulty) {
    setDifficulty(newDifficulty);
    resetAll();
  }

  useEffect(
    function () {
      if (isCpuTurn === false) return;

      const timer = setTimeout(function () {
        makeMove(cpuMove(board, difficulty));
      }, 450);
      
      return function () {
        clearTimeout(timer);
      };
    },
    [isCpuTurn, board]
  );

  return {
    mode,
    difficulty,
    board,
    turn,
    lastMove,
    score,
    winner,
    winLine,
    isOver,
    isCpuTurn,
    play,
    newGame,
    changeMode,
    changeDifficulty,
  };
}

export default useTicTacToe;