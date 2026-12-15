export function applyInfinityMove(board, xQueue, oQueue, index, player) {
  const nextBoard = [...board];
  const nextX = [...xQueue];
  const nextO = [...oQueue];

  const activeQueue = player === "X" ? nextX : nextO;

  // If the player already has 3 marks, remove the oldest mark
  if (activeQueue.length >= 3) {
    const oldestIndex = activeQueue.shift();
    nextBoard[oldestIndex] = null;
  }

  // Place new mark
  nextBoard[index] = player;
  activeQueue.push(index);

  return { nextBoard, nextX, nextO };
}

export function getExpiringTile(xQueue, oQueue, currentTurn, isInfinityMode) {
  if (!isInfinityMode) return null;
  const activeQueue = currentTurn === "X" ? xQueue : oQueue;
  return activeQueue.length === 3 ? activeQueue[0] : null;
}