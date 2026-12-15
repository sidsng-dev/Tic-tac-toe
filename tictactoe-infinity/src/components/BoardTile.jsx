export default function BoardTile({
  value,
  index,
  onClick,
  isExpiring,
  isWinningTile,
  isDark,
  disabled,
}) {
  const baseStyles = isDark
    ? "bg-[#11151f] border border-white/10 rounded-2xl shadow-[0_8px_20px_rgba(0,0,0,0.4)] hover:border-cyan-400/45 hover:bg-[#161c2b]"
    : "bg-white border border-slate-200 rounded-2xl shadow-xs hover:border-cyan-500/50 hover:bg-slate-50";

  const winHighlight = isWinningTile
    ? isDark
      ? "ring-2 ring-cyan-400 bg-cyan-500/20 border-cyan-300/70"
      : "ring-2 ring-cyan-600 bg-cyan-50 border-cyan-500"
    : "";

  return (
    <button
      type="button"
      onClick={() => onClick(index)}
      disabled={disabled || value !== null}
      aria-label={`Tile ${index + 1}`}
      className={`relative aspect-square w-full flex items-center justify-center transition-all duration-200 cursor-pointer select-none disabled:cursor-default ${baseStyles} ${winHighlight}`}
    >
      {value === "X" && (
        <span
          className={`text-4xl sm:text-5xl font-black transition-all duration-300 ${
            isDark
              ? "text-cyan-300 drop-shadow-[0_0_12px_rgba(34,211,238,0.45)]"
              : "text-cyan-700"
          } ${isExpiring ? "opacity-35 scale-90" : "opacity-100 scale-100"}`}
        >
          X
        </span>
      )}

      {value === "O" && (
        <span
          className={`text-4xl sm:text-5xl font-black transition-all duration-300 ${
            isDark
              ? "text-rose-400 drop-shadow-[0_0_12px_rgba(251,113,133,0.45)]"
              : "text-rose-600"
          } ${isExpiring ? "opacity-35 scale-90" : "opacity-100 scale-100"}`}
        >
          O
        </span>
      )}

      {isExpiring && (
        <span
          className={`absolute bottom-1.5 right-1.5 text-[10px] font-extrabold uppercase tracking-wider px-1.5 py-0.5 rounded ${
            isDark
              ? "bg-amber-400/15 text-amber-200 border border-amber-400/30"
              : "bg-amber-100 text-amber-900 border border-amber-300"
          }`}
        >
          1st
        </span>
      )}
    </button>
  );
}