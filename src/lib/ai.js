import { winnerOf, isFull } from './game.js';

function minimax(board, player, depth) {

  const result = winnerOf(board);

  if (result !== null) {
    if (result.player === "O") {
      return 10 - depth;
    } else {
      return depth - 10;
    }
  }

  if (isFull(board)) {
    return 0;
  }

  let best;
  if (player === 'O') {
    best = -Infinity;
  } else {
    best = Infinity;
  }

  for (let i = 0; i < 9; i++){
    if (board[i] === null) {
      board[i] = player;

      let nextPlayer = 'O';
      if (player === 'O') {
        nextPlayer = 'X';
      }

      const score = minimax(board, nextPlayer, depth + 1);

      board[i] = null;

      if (player === 'O') {
        best = Math.max(best, score);
      } else {
        best = Math.min(best, score);
      }
    }
  }
  return best;
}

function bestMove(board) {
  let topScore = -Infinity;
  let moves = [];

  for (let i = 0; i < 9; i++){
    if (board[i] === null) {
      board[i] = 'O';
      const score = minimax(board, 'X', 1);
      board[i] = null;

      if (score > topScore) {
        topScore = score;
        moves = [i];
      } else if (score === topScore) {
        moves.push(i);
      }
    }
  }
  return moves[Math.floor(Math.random() * moves.length)];
}

function randomMove(board) {
  const free = [];

  for (let i = 0; i < 9; i++){
    if (board[i] === null) {
      free.push(i);
    }
  }
  return free[Math.floor(Math.random() * free.length)];
}

export function cpuMove(board, difficulty) {
  if (difficulty === "easy" && Math.random() < 0.7) {
    return randomMove(board);
  }

  return bestMove([...board]);
}