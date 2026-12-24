export const WINS = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
]

export function winnerOf(board) {
  for (let i = 0; i < WINS.length; i++){
    
    const line = WINS[i];
    const a = line[0];
    const b = line[1];
    const c = line[2];

    if (board[a] !== null && board[a] === board[b] && board[a] === board[c]) {
      return (
        { player: board[a], line: line }
      )
    }
  }
  return null;
}

export function isFull(board) {
  for (let i = 0; i < board.length; i++){
    if (board[i] === null) {
      return false;
    }
  }
  return true;
}