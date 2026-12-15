import { Home, Sun, Moon } from "lucide-react";
import { GameProvider, useGameContext } from "./context/GameContext";
import StartScreen from "./components/StartScreen";
import GameScreen from "./components/GameScreen";

function RouteView() {
  const { route, isInfinity, isDark, setIsDark, goToStart } = useGameContext();

  const pillBtnClass = isDark
    ? "bg-[#11151f]/90 border border-white/15 text-slate-200 hover:border-cyan-400/50 backdrop-blur-xs"
    : "bg-white/90 border border-slate-200 text-slate-800 hover:bg-slate-100 backdrop-blur-xs";

  return (
    <div
      className={`min-h-dvh w-full flex flex-col items-center justify-between px-4 py-3 sm:py-6 transition-colors duration-300 ${
        isDark ? "bg-pattern-dark text-slate-100" : "bg-pattern-light text-slate-900"
      }`}
    >
      <header className="w-full max-w-[380px] flex items-center justify-between">
        <div className="flex items-center gap-2">
          {route === "game" && (
            <button
              type="button"
              onClick={goToStart}
              aria-label="Back to Home Screen"
              className={`p-2 rounded-xl cursor-pointer transition ${pillBtnClass}`}
            >
              <Home className="w-4 h-4" />
            </button>
          )}
          <h1 className="text-lg sm:text-xl font-black tracking-tight">
            TIC•TAC•TOE
          </h1>
          <span
            className={`text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
              isDark
                ? "bg-cyan-500/15 text-cyan-300 border border-cyan-400/30"
                : "bg-cyan-100 text-cyan-800 border border-cyan-300"
            }`}
          >
            {isInfinity ? "Infinity" : "Classic"}
          </span>
        </div>

        <button
          type="button"
          onClick={() => setIsDark(!isDark)}
          className={`flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold rounded-xl cursor-pointer transition ${pillBtnClass}`}
        >
          {isDark ? (
            <>
              <Sun className="w-3.5 h-3.5 text-amber-300" />
              Light Mode
            </>
          ) : (
            <>
              <Moon className="w-3.5 h-3.5 text-cyan-700" />
              Dark Mode
            </>
          )}
        </button>
      </header>

      {route === "start" ? <StartScreen /> : <GameScreen />}
    </div>
  );
}

export default function App() {
  return (
    <GameProvider>
      <RouteView />
    </GameProvider>
  );
}