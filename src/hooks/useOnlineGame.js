import { useState, useRef, useEffect } from "react";
import Peer from "peerjs";
import { peerConfig } from "../lib/peerConfig.js";
import { winnerOf, isFull } from "../lib/game.js";

const PREFIX = "ttt-";
const DIGITS = "0123456789";

function makeCode() {
  let code = "";

  for (let i = 0; i < 4; i++) {
    code = code + DIGITS[Math.floor(Math.random() * 10)];
  }

  return code;
}

function freshGame(starter, score) {
  return {
    board: [null, null, null, null, null, null, null, null, null],
    turn: starter,
    starter: starter,
    lastMove: -1,
    score: score,
  };
}

function applyMove(game, cell) {
  if (game.board[cell] !== null) return game;
  if (winnerOf(game.board) !== null || isFull(game.board)) return game;

  const newBoard = [...game.board];
  newBoard[cell] = game.turn;

  const newScore = { X: game.score.X, O: game.score.O, D: game.score.D };
  let nextTurn = game.turn;

  const result = winnerOf(newBoard);
  if (result !== null) {
    newScore[result.player] = newScore[result.player] + 1;
  } else if (isFull(newBoard)) {
    newScore.D = newScore.D + 1;
  } else {
    nextTurn = game.turn === "X" ? "O" : "X";
  }

  return {
    board: newBoard,
    turn: nextTurn,
    starter: game.starter,
    lastMove: cell,
    score: newScore,
  };
}

function useOnlineGame() {
  const [status, setStatus] = useState("idle");
  const [error, setError] = useState("");
  const [roomCode, setRoomCode] = useState("");
  const [myMark, setMyMark] = useState("X");
  const [game, setGame] = useState(freshGame("X", { X: 0, O: 0, D: 0 }));
  const peerRef = useRef(null);
  const connRef = useRef(null);
  const result = winnerOf(game.board);

  let winner = null;
  let winLine = null;

  if (result !== null) {
    winner = result.player;
    winLine = result.line;
  }

  const isOver = result !== null || isFull(game.board);
  const locked = status !== "connected" || isOver || game.turn !== myMark;

  function closeAll() {
    if (connRef.current !== null) {
      const conn = connRef.current;
      connRef.current = null;
      conn.close();
    }
    if (peerRef.current !== null) {
      const peer = peerRef.current;
      peerRef.current = null;
      peer.destroy();
    }
  }

  function fail(message) {
    closeAll();
    setError(message);
    setStatus("idle");
  }

  function setupConn(conn) {
    connRef.current = conn;

    conn.on("open", () => {
      setGame(freshGame("X", { X: 0, O: 0, D: 0 }));
      setStatus("connected");
    });

    conn.on("data", (msg) => {
      if (msg.type === "move") {
        setGame((prev) => {
          return applyMove(prev, msg.cell);
        });
      }
      if (msg.type === "newgame") {
        setGame((prev) => {
          return freshGame(msg.starter, prev.score);
        });
      }
    });

    conn.on("close", () => {
      if (connRef.current !== conn) return;
      setStatus("left");
    });
  }

  function createRoom() {
    closeAll();
    setError("");
    setStatus("connecting");
    setMyMark("X");

    const code = makeCode();
    const peer = new Peer(PREFIX + code, peerConfig);
    peerRef.current = peer;

    peer.on("open", () => {
      setRoomCode(code);
      setStatus("waiting");
    });

    peer.on("connection", (conn) => {
      if (connRef.current !== null) {
        conn.close();
        return;
      }
      setupConn(conn);
    });

    peer.on("error", (err) => {
      if (peerRef.current !== peer) return;
      if (err.type === "unavailable-id") {
        createRoom();
        return;
      }
      fail("Could not reach the server. Try again.");
    });
  }

  function joinRoom(code) {
    closeAll();
    setError("");
    setStatus("connecting");
    setMyMark("O");

    const peer = new Peer(peerConfig);
    peerRef.current = peer;

    peer.on("open", () => {
      const conn = peer.connect(PREFIX + code.trim());
      setupConn(conn);
    });

    peer.on("error", (err) => {
      if (peerRef.current !== peer) return;
      if (err.type === "peer-unavailable") {
        fail("Room not found. Check the code.");
      } else {
        fail("SomeThing Went Wrong :|");
      }
    });
  }

  function play(cell) {
    if (locked === true) return;
    if (game.board[cell] !== null) return;

    connRef.current.send({ type: "move", cell: cell });
    setGame((prev) => {
      return applyMove(prev, cell);
    });
  }

  function newGame() {
    if (status !== "connected") return;

    const starter = game.starter === "X" ? "O" : "X";
    connRef.current.send({ type: "newgame", starter: starter });
    setGame((prev) => {
      return freshGame(starter, prev.score);
    });
  }

  function leave() {
    closeAll();
    setStatus("idle");
    setError("");
    setRoomCode("");
    setGame(freshGame("X", { X: 0, O: 0, D: 0 }));
  }

  useEffect(() => {
    return () => {
      closeAll();
    };
  }, []);

  return {
    status,
    error,
    roomCode,
    myMark,
    board: game.board,
    turn: game.turn,
    lastMove: game.lastMove,
    score: game.score,
    winner,
    winLine,
    isOver,
    locked,
    createRoom,
    joinRoom,
    play,
    newGame,
    leave,
  };
}

export default useOnlineGame;