export const WINNING_LINES = [
  { combo: [0, 1, 2], coords: { x1: "10%", y1: "16.6%", x2: "90%", y2: "16.6%" } },
  { combo: [3, 4, 5], coords: { x1: "10%", y1: "50%",   x2: "90%", y2: "50%"   } },
  { combo: [6, 7, 8], coords: { x1: "10%", y1: "83.3%", x2: "90%", y2: "83.3%" } },
  { combo: [0, 3, 6], coords: { x1: "16.6%", y1: "10%", x2: "16.6%", y2: "90%" } },
  { combo: [1, 4, 7], coords: { x1: "50%",   y1: "10%", x2: "50%",   y2: "90%" } },
  { combo: [2, 5, 8], coords: { x1: "83.3%", y1: "10%", x2: "83.3%", y2: "90%" } },
  { combo: [0, 4, 8], coords: { x1: "12%", y1: "12%", x2: "88%", y2: "88%" } },
  { combo: [2, 4, 6], coords: { x1: "88%", y1: "12%", x2: "12%", y2: "88%" } },
];

export function checkWinner(board) {
  for (const line of WINNING_LINES) {
    const [a, b, c] = line.combo;
    if (board[a] && board[a] === board[b] && board[a] === board[c]) {
      return { winner: board[a], line };
    }
  }
  if (board.every((cell) => cell !== null)) {
    return { winner: "DRAW", line: null };
  }
  return null;
}