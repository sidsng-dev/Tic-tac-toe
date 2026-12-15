import {
  RotateCcw,
  Undo2,
  Volume2,
  VolumeX,
  Bot,
  Users,
  Infinity as InfinityIcon,
  Timer,
  TimerOff,
  Home,
} from "lucide-react";
import GameBoard from "./GameBoard";
import WinnerModal from "./WinnerModal";
import { TURN_DURATION, useGameContext } from "../context/GameContext";

export default function GameScreen() {
  const {
    matchKey,
    matchVsBot,
    labelX,
    labelO,
    board,
    turn,
    history,
    isInfinity,
    setIsInfinity,
    isDark,
    soundEnabled,
    setSoundEnabled,
    timerEnabled,
    setTimerEnabled,
    timeLeft,
    setTimeLeft,
    scores,
    winResult,
    expiringTile,
    makeMove,
    restartGame,
    goToStart,
    handleUndo,
  } = useGameContext();

  const isLowTime = timerEnabled && !winResult && timeLeft <= 5;
  const progressPercent = (timeLeft / TURN_DURATION) * 100;

  const activeTurnName = turn === "X" ? labelX : labelO;
  const winnerName = winResult?.winner === "X" ? labelX : labelO;

  const cardClass = isDark
    ? "bg-[#11151f]/95 border border-white/10 text-slate-100 shadow-[0_12px_30px_rgba(0,0,0,0.45)]"
    : "bg-white border border-slate-200 text-slate-900 shadow-xs";

  const pillBtnClass = isDark
    ? "bg-[#11151f] border border-white/15 text-slate-200 hover:border-cyan-400/45"
    : "bg-white border border-slate-200 text-slate-800 hover:bg-slate-100";

  return (
    <div key={matchKey} className="w-full max-w-[380px] flex-1 flex flex-col justify-between gap-3 py-2">
      <WinnerModal />

      <main className="w-full flex flex-col items-center gap-3 my-auto">
        <div className={`w-full grid grid-cols-3 gap-2 p-2.5 rounded-2xl text-center items-center ${cardClass}`}>
          <div
            className={`py-1.5 px-2 rounded-xl transition ${
              turn === "X" && !winResult
                ? isDark
                  ? "bg-cyan-400/15 ring-1 ring-cyan-400/40"
                  : "bg-cyan-50 ring-1 ring-cyan-500/50"
                : ""
            }`}
          >
            <div className="flex items-center justify-center gap-1">
              <span className={`text-[11px] font-extrabold truncate ${isDark ? "text-cyan-300" : "text-cyan-700"}`}>
                {labelX}
              </span>
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${isDark ? "bg-cyan-500/20 text-cyan-200" : "bg-cyan-100 text-cyan-800"}`}>
                X
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-black tabular-nums mt-0.5">{scores.X}</div>
          </div>

          <div className="py-1 px-2 flex flex-col items-center justify-center gap-1">
            {timerEnabled && !winResult ? (
              <div
                className={`flex items-center gap-1 px-2.5 py-1 rounded-xl font-black text-xs sm:text-sm tabular-nums transition-all ${
                  isLowTime
                    ? isDark
                      ? "bg-rose-500/25 text-rose-300 border border-rose-400/50"
                      : "bg-rose-100 text-rose-700 border border-rose-300"
                    : isDark
                    ? "bg-white/[0.06] border border-white/15 text-cyan-200"
                    : "bg-slate-100 text-slate-800 border border-slate-200"
                }`}
              >
                <Timer className="w-3.5 h-3.5" />
                <span>{timeLeft}s</span>
              </div>
            ) : (
              <>
                <div className={`text-[11px] font-bold uppercase ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                  Draws
                </div>
                <div className="text-xl font-black tabular-nums">{scores.DRAW}</div>
              </>
            )}
            {timerEnabled && !winResult && (
              <div className={`text-[10px] font-bold tabular-nums ${isDark ? "text-slate-400" : "text-slate-500"}`}>
                DRAWS: {scores.DRAW}
              </div>
            )}
          </div>

          <div
            className={`py-1.5 px-2 rounded-xl transition ${
              turn === "O" && !winResult
                ? isDark
                  ? "bg-rose-400/15 ring-1 ring-rose-400/40"
                  : "bg-rose-50 ring-1 ring-rose-500/50"
                : ""
            }`}
          >
            <div className="flex items-center justify-center gap-1">
              <span className={`text-[11px] font-extrabold truncate ${isDark ? "text-rose-400" : "text-rose-600"}`}>
                {labelO}
              </span>
              <span className={`text-[10px] font-black px-1.5 py-0.5 rounded ${isDark ? "bg-rose-400/20 text-rose-200" : "bg-rose-100 text-rose-800"}`}>
                O
              </span>
            </div>
            <div className="text-xl sm:text-2xl font-black tabular-nums mt-0.5">{scores.O}</div>
          </div>
        </div>

        <div className="w-full flex flex-col items-center gap-1.5">
          <div
            className={`px-4 py-1.5 rounded-full text-xs font-extrabold tracking-wide ${
              isDark
                ? "bg-[#11151f] border border-white/15 text-slate-100"
                : "bg-white border border-slate-200 text-slate-800 shadow-2xs"
            }`}
          >
            {winResult
              ? winResult.winner === "DRAW"
                ? "IT'S A DRAW"
                : `VICTORY — ${winnerName} WINS`
              : `TURN — ${activeTurnName}`}
          </div>

          {timerEnabled && !winResult && (
            <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? "bg-white/10" : "bg-slate-200"}`}>
              <div
                style={{ width: `${progressPercent}%` }}
                className={`h-full transition-all duration-1000 linear ${
                  isLowTime
                    ? "bg-rose-500"
                    : turn === "X"
                    ? isDark
                      ? "bg-cyan-400"
                      : "bg-cyan-600"
                    : "bg-rose-500"
                }`}
              />
            </div>
          )}
        </div>

        <GameBoard
          board={board}
          onTileClick={(idx) => makeMove(idx, turn)}
          expiringTile={expiringTile}
          winResult={winResult}
          isDark={isDark}
          disabled={Boolean(winResult) || (matchVsBot && turn === "O")}
        />

        {isInfinity && (
          <p
            className={`text-xs text-center font-medium px-3 py-1 rounded-lg ${
              isDark
                ? "text-slate-300 bg-white/[0.04]"
                : "text-slate-700 bg-white border border-slate-200"
            }`}
          >
            Max 3 marks per player — placing a 4th clears the mark tagged{" "}
            <span className={isDark ? "text-amber-300 font-bold" : "text-amber-700 font-bold"}>
              1st
            </span>
            .
          </p>
        )}
      </main>

      <footer className="w-full flex flex-col gap-2">
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            onClick={restartGame}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition ${
              isDark
                ? "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-[0_8px_20px_rgba(34,211,238,0.25)]"
                : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-xs"
            }`}
          >
            <RotateCcw className="w-4 h-4 shrink-0" />
            {winResult ? "REMATCH" : "RESTART"}
          </button>

          <button
            type="button"
            onClick={handleUndo}
            disabled={history.length === 0 || Boolean(winResult)}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm cursor-pointer disabled:opacity-40 disabled:cursor-not-allowed transition ${pillBtnClass}`}
          >
            <Undo2 className="w-4 h-4 shrink-0" />
            UNDO
          </button>

          <button
            type="button"
            onClick={goToStart}
            className={`flex items-center justify-center gap-1.5 py-2.5 rounded-xl font-bold text-xs sm:text-sm cursor-pointer transition ${pillBtnClass}`}
          >
            <Home className="w-4 h-4 shrink-0" />
            HOME
          </button>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <button
            type="button"
            onClick={() => {
              setIsInfinity(!isInfinity);
              restartGame();
            }}
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${pillBtnClass}`}
          >
            <InfinityIcon className="w-3.5 h-3.5" />
            {isInfinity ? "Infinity" : "Classic"}
          </button>

          <div
            title="Opponent mode is locked during a match; go to Home to change"
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold opacity-75 select-none ${pillBtnClass}`}
          >
            {matchVsBot ? <Bot className="w-3.5 h-3.5" /> : <Users className="w-3.5 h-3.5" />}
            {matchVsBot ? "Bot" : "2P"}
          </div>

          <button
            type="button"
            onClick={() => {
              setTimerEnabled(!timerEnabled);
              setTimeLeft(TURN_DURATION);
            }}
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${pillBtnClass}`}
          >
            {timerEnabled ? <Timer className="w-3.5 h-3.5" /> : <TimerOff className="w-3.5 h-3.5" />}
            {timerEnabled ? `${TURN_DURATION}s` : "Off"}
          </button>

          <button
            type="button"
            onClick={() => setSoundEnabled(!soundEnabled)}
            className={`flex items-center justify-center gap-1 py-2 rounded-xl text-xs font-bold cursor-pointer transition ${pillBtnClass}`}
          >
            {soundEnabled ? <Volume2 className="w-3.5 h-3.5" /> : <VolumeX className="w-3.5 h-3.5" />}
            {soundEnabled ? "Sound" : "Mute"}
          </button>
        </div>
      </footer>
    </div>
  );
}