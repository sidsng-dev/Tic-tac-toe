import BoardTile from "./BoardTile";

export default function GameBoard({
  board,
  onTileClick,
  expiringTile,
  winResult,
  isDark,
  disabled,
}) {
  const winningCombo = winResult?.line?.combo || [];
  const lineCoords = winResult?.line?.coords;

  const laserColor = isDark
    ? winResult?.winner === "X"
      ? "#22D3EE"
      : "#FB7185"
    : winResult?.winner === "X"
    ? "#0891B2"
    : "#E11D48";

  return (
    <div
      className={`relative w-full p-3 sm:p-3.5 rounded-3xl transition-colors duration-300 ${
        isDark
          ? "bg-[#11151f]/90 border border-white/10 shadow-[0_18px_40px_rgba(0,0,0,0.55)]"
          : "bg-slate-100/80 border border-slate-200 shadow-md"
      }`}
    >
      <div className="grid grid-cols-3 gap-2.5 sm:gap-3">
        {board.map((cell, idx) => (
          <BoardTile
            key={idx}
            index={idx}
            value={cell}
            onClick={onTileClick}
            isExpiring={expiringTile === idx}
            isWinningTile={winningCombo.includes(idx)}
            isDark={isDark}
            disabled={disabled}
          />
        ))}
      </div>

      {lineCoords && (
        <svg className="absolute inset-0 w-full h-full pointer-events-none">
          <line
            x1={lineCoords.x1}
            y1={lineCoords.y1}
            x2={lineCoords.x2}
            y2={lineCoords.y2}
            stroke={laserColor}
            strokeWidth="6"
            strokeLinecap="round"
            style={
              isDark
                ? { filter: `drop-shadow(0 0 10px ${laserColor})` }
                : undefined
            }
          />
        </svg>
      )}
    </div>
  );
}