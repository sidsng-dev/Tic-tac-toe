import { Bot, Users, Infinity as InfinityIcon, Timer, TimerOff, Play } from "lucide-react";
import { TURN_DURATION, useGameContext } from "../context/GameContext";

export default function StartScreen() {
  const {
    isInfinity,
    setIsInfinity,
    vsBot,
    setVsBot,
    playerXName,
    setPlayerXName,
    playerOName,
    setPlayerOName,
    isDark,
    timerEnabled,
    setTimerEnabled,
    startGame,
  } = useGameContext();

  const cardClass = isDark
    ? "bg-[#11151f] border border-white/10 text-slate-100 shadow-[0_14px_32px_rgba(0,0,0,0.5)]"
    : "bg-white border border-slate-200 text-slate-900 shadow-sm";

  const optionClass = isDark
    ? "bg-[#171d2b] border border-white/10 text-slate-200 hover:border-cyan-400/45"
    : "bg-slate-50 border border-slate-200 text-slate-800 hover:bg-slate-100";

  const activeClass = isDark
    ? "bg-cyan-500/20 border-cyan-400 text-cyan-100"
    : "bg-cyan-50 border-cyan-600 text-cyan-950";

  const inputClass = isDark
    ? "bg-[#0b0f17] border border-white/15 text-slate-100 placeholder-slate-500 focus:border-cyan-400"
    : "bg-slate-50 border border-slate-200 text-slate-900 placeholder-slate-400 focus:border-cyan-600";

  return (
    <main className="w-full max-w-[380px] my-auto py-3">
      <div className={`w-full p-5 rounded-3xl flex flex-col gap-4 ${cardClass}`}>
        <div className="text-center space-y-1">
          <h2 className="text-2xl font-black tracking-tight">Start Game</h2>
          <p className={`text-xs ${isDark ? "text-slate-400" : "text-slate-600"}`}>
            {isInfinity
              ? "Infinity Mode: Max 3 marks per player; 4th clears 1st."
              : "Classic Mode: Get 3 in a row to win."}
          </p>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setIsInfinity(true)}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold cursor-pointer transition border ${
              isInfinity ? activeClass : optionClass
            }`}
          >
            <InfinityIcon className="w-4 h-4 shrink-0" />
            <span>Infinity</span>
          </button>

          <button
            type="button"
            onClick={() => setIsInfinity(false)}
            className={`flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl text-xs font-extrabold cursor-pointer transition border ${
              !isInfinity ? activeClass : optionClass
            }`}
          >
            <span>Classic 3×3</span>
          </button>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          <button
            type="button"
            onClick={() => setVsBot(!vsBot)}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold cursor-pointer transition ${optionClass}`}
          >
            {vsBot ? <Bot className="w-4 h-4 shrink-0" /> : <Users className="w-4 h-4 shrink-0" />}
            <span>{vsBot ? "Vs Bot" : "2 Players"}</span>
          </button>

          <button
            type="button"
            onClick={() => setTimerEnabled(!timerEnabled)}
            className={`flex items-center justify-center gap-2 py-2.5 px-3 rounded-xl text-xs font-bold cursor-pointer transition ${optionClass}`}
          >
            {timerEnabled ? <Timer className="w-4 h-4 shrink-0" /> : <TimerOff className="w-4 h-4 shrink-0" />}
            <span>{timerEnabled ? `${TURN_DURATION}s Timer` : "No Timer"}</span>
          </button>
        </div>

        {!vsBot && (
          <div className="grid grid-cols-2 gap-2.5">
            <div className="flex flex-col gap-1">
              <label className={`text-[11px] font-bold ${isDark ? "text-cyan-300" : "text-cyan-700"}`}>
                Player 1 (X)
              </label>
              <input
                type="text"
                maxLength={14}
                value={playerXName}
                onChange={(e) => setPlayerXName(e.target.value)}
                placeholder="Player 1"
                className={`px-3 py-2 rounded-xl text-xs font-semibold outline-none transition ${inputClass}`}
              />
            </div>

            <div className="flex flex-col gap-1">
              <label className={`text-[11px] font-bold ${isDark ? "text-rose-400" : "text-rose-600"}`}>
                Player 2 (O)
              </label>
              <input
                type="text"
                maxLength={14}
                value={playerOName}
                onChange={(e) => setPlayerOName(e.target.value)}
                placeholder="Player 2"
                className={`px-3 py-2 rounded-xl text-xs font-semibold outline-none transition ${inputClass}`}
              />
            </div>
          </div>
        )}

        <button
          type="button"
          onClick={startGame}
          className={`w-full flex items-center justify-center gap-2 py-3 rounded-2xl font-black text-sm tracking-wide cursor-pointer transition ${
            isDark
              ? "bg-cyan-400 hover:bg-cyan-300 text-slate-950 shadow-[0_8px_20px_rgba(34,211,238,0.28)]"
              : "bg-cyan-600 hover:bg-cyan-500 text-white shadow-sm"
          }`}
        >
          <Play className="w-4 h-4 fill-current" />
          START GAME
        </button>
      </div>
    </main>
  );
}