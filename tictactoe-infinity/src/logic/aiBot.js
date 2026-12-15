import { checkWinner } from "./gameRules";
import { applyInfinityMove } from "./infinityMode";

export function getBestBotMove(board, xQueue, oQueue, isInfinityMode) {
  const emptyIndices = board
    .map((val, idx) => (val === null ? idx : null))
    .filter((val) => val !== null);

  if (emptyIndices.length === 0) return null;

  // 1. Check if Bot ('O') can win immediately
  for (const idx of emptyIndices) {
    const simBoard = isInfinityMode
      ? applyInfinityMove(board, xQueue, oQueue, idx, "O").nextBoard
      : board.map((v, i) => (i === idx ? "O" : v));

    if (checkWinner(simBoard)?.winner === "O") return idx;
  }

  // 2. Check if Player ('X') is about to win and block them
  for (const idx of emptyIndices) {
    const simBoard = isInfinityMode
      ? applyInfinityMove(board, xQueue, oQueue, idx, "X").nextBoard
      : board.map((v, i) => (i === idx ? "X" : v));

    if (checkWinner(simBoard)?.winner === "X") return idx;
  }

  // 3. Take center if free
  if (emptyIndices.includes(4)) return 4;

  // 4. Otherwise pick a random available corner or edge
  return emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
}