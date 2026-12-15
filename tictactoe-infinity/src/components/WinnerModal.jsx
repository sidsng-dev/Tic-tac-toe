import { Trophy, RotateCcw, Eye, Home, Sparkles } from "lucide-react";
import { useGameContext } from "../context/GameContext";

export default function WinnerModal() {
  const {
    winResult,
    showCelebration,
    setCelebrationDismissed,
    labelX,
    labelO,
    scores,
    isDark,
    restartGame,
    goToStart,
  } = useGameContext();

  if (!showCelebration || !winResult) return null;

  const isDraw = winResult.winner === "DRAW";
  const isXWin = winResult.winner === "X";
  const winnerName = isXWin ? labelX : labelO;

  const modalCard = isDark
    ? "bg-[#11151f] border border-cyan-400/30 text-slate-100 shadow-[0_24px_60px_rgba(0,0,0,0.75)]"
    : "bg-white border border-slate-200 text-slate-900 shadow-2xl";

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/65 backdrop-blur-xs">
      <div className={`w-full max-w-[350px] p-6 rounded-3xl text-center space-y-4 ${modalCard}`}>
        <div
          className={`w-14 h-14 mx-auto rounded-2xl flex items-center justify-center ${
            isDraw
              ? isDark
                ? "bg-white/10 text-slate-200"
                : "bg-slate-100 text-slate-700"
              : isXWin
              ? isDark
                ? "bg-cyan-500/20 text-cyan-300 ring-1 ring-cyan-400/40"
                : "bg-cyan-50 text-cyan-700 ring-1 ring-cyan-500/40"
              : isDark
              ? "bg-rose-400/20 text-rose-300 ring-1 ring-rose-400/40"
              : "bg-rose-50 text-rose-600 ring-1 ring-rose-500/40"
          }`}
        >
          <Trophy className="w-7 h-7" />
        </div>

        <div className="space-y-1">
          <div className="inline-flex items-center gap-1 text-[11px] font-extrabold uppercase tracking-widest opacity-75">
            <Sparkles className="w-3.5 h-3.5" />
            <span>{isDraw ? "Round Tied" : "Champion"}</span>
          </div>
          <h2 className="text-2xl font-black tracking-tight">
            {isDraw ? "IT'S A DRAW!" : `${winnerName} WINS!`}
          </h2>
          <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            {isDraw
              ? "Well played by both sides."
              : `Mark ${winResult.winner} completed a winning line.`}
          </p>
        </div>

        <div
          className={`grid grid-cols-3 gap-2 p-3 rounded-2xl ${
            isDark ? "bg-[#171d2b] border border-white/10" : "bg-slate-50 border border-slate-200"
          }`}
        >
          <div>
            <div className={`text-[10px] font-extrabold truncate ${isDark ? "text-cyan-300" : "text-cyan-700"}`}>
              {labelX}
            </div>
            <div className="text-lg font-black tabular-nums">{scores.X}</div>
          </div>
          <div>
            <div className="text-[10px] font-bold uppercase opacity-65">Draws</div>
            <div className="text-lg font-black tabular-nums">{scores.DRAW}</div>
          </div>
          <div>
            <div className={`text-[10px] font-extrabold truncate ${isDark ? "text-rose-400" : "text-rose-600"}`}>
              {labelO}
            </div>
            <div className="text-lg font-black tabular-nums">{scores.O}</div>
          </div>
        </div>

        <div className="flex flex-col gap-2">
          <button
            type="button"
            onClick={restartGame}
            className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-sm cursor-pointer transition ${
              isDark
                ? "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-[0_8px_20px_rgba(34,211,238,0.25)]"
                : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm"
            }`}
          >
            <RotateCcw className="w-4 h-4" />
            PLAY AGAIN
          </button>

          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => setCelebrationDismissed(true)}
              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                isDark
                  ? "bg-[#171d2b] border border-white/10 text-slate-200 hover:border-cyan-400/45"
                  : "bg-white border border-slate-200 text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              View Board
            </button>

            <button
              type="button"
              onClick={goToStart}
              className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl text-xs font-bold cursor-pointer transition ${
                isDark
                  ? "bg-[#171d2b] border border-white/10 text-slate-200 hover:border-cyan-400/45"
                  : "bg-white border border-slate-200 text-slate-800 hover:bg-slate-50"
              }`}
            >
              <Home className="w-3.5 h-3.5" />
              Home
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}