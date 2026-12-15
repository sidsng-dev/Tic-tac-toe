import { createContext, useContext, useState, useEffect, useCallback, useMemo } from "react";
import { checkWinner } from "../logic/gameRules";
import { applyInfinityMove, getExpiringTile } from "../logic/infinityMode";
import { getBestBotMove } from "../logic/aiBot";
import { useAudio } from "../hooks/useAudio";

export const TURN_DURATION = 15;

const GameContext = createContext(null);

export function GameProvider({ children }) {
  const [route, setRoute] = useState("start"); // "start" | "game"
  const [matchKey, setMatchKey] = useState(0);

  // Active match configuration
  const [matchVsBot, setMatchVsBot] = useState(true);
  const [matchLabelX, setMatchLabelX] = useState("You");
  const [matchLabelO, setMatchLabelO] = useState("Bot");
  const [matchupId, setMatchupId] = useState("BOT|INF:1");

  // Setup inputs
  const [board, setBoard] = useState(Array(9).fill(null));
  const [xQueue, setXQueue] = useState([]);
  const [oQueue, setOQueue] = useState([]);
  const [turn, setTurn] = useState("X");
  const [history, setHistory] = useState([]);

  const [isInfinity, setIsInfinity] = useState(true);
  const [vsBot, setVsBot] = useState(true);
  const [playerXName, setPlayerXName] = useState("Player 1");
  const [playerOName, setPlayerOName] = useState("Player 2");

  const [isDark, setIsDark] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [timerEnabled, setTimerEnabled] = useState(true);
  const [timeLeft, setTimeLeft] = useState(TURN_DURATION);

  // Scores keyed per unique matchup (players + bot/2p + mode)
  const [scoreboardByMatchup, setScoreboardByMatchup] = useState({});
  const [celebrationDismissed, setCelebrationDismissed] = useState(false);

  const { playPlace, playWin } = useAudio(soundEnabled);
  const isGameActive = route === "game";
  const winResult = checkWinner(board);

  const scores = useMemo(
    () => scoreboardByMatchup[matchupId] || { X: 0, O: 0, DRAW: 0 },
    [scoreboardByMatchup, matchupId]
  );

  const buildMatchupConfig = useCallback(() => {
    const cleanX = (playerXName.trim() || "Player 1").toUpperCase();
    const cleanO = (playerOName.trim() || "Player 2").toUpperCase();
    const nextLabelX = vsBot ? "YOU" : cleanX;
    const nextLabelO = vsBot ? "BOT" : cleanO;
    const id = vsBot
      ? `BOT|INF:${isInfinity ? 1 : 0}`
      : `2P:${cleanX}__VS__${cleanO}|INF:${isInfinity ? 1 : 0}`;

    return { nextLabelX, nextLabelO, id };
  }, [vsBot, playerXName, playerOName, isInfinity]);

  const makeMove = useCallback(
    (index, player) => {
      if (!isGameActive || board[index] || checkWinner(board)) return;

      setHistory((prev) => [...prev, { board, xQueue, oQueue, turn }]);

      let nextBoard;
      if (isInfinity) {
        const res = applyInfinityMove(board, xQueue, oQueue, index, player);
        nextBoard = res.nextBoard;
        setXQueue(res.nextX);
        setOQueue(res.nextO);
      } else {
        nextBoard = board.map((cell, i) => (i === index ? player : cell));
      }

      setBoard(nextBoard);
      setTimeLeft(TURN_DURATION);
      const result = checkWinner(nextBoard);

      if (result) {
        playWin();
        setCelebrationDismissed(false);
        setScoreboardByMatchup((prev) => {
          const current = prev[matchupId] || { X: 0, O: 0, DRAW: 0 };
          return {
            ...prev,
            [matchupId]: {
              ...current,
              [result.winner]: current[result.winner] + 1,
            },
          };
        });
      } else {
        playPlace(player);
        setTurn(player === "X" ? "O" : "X");
      }
    },
    [isGameActive, board, xQueue, oQueue, turn, isInfinity, matchupId, playPlace, playWin]
  );

  useEffect(() => {
    if (!isGameActive || !matchVsBot || turn !== "O" || winResult) return;
    const timer = setTimeout(() => {
      const botIdx = getBestBotMove(board, xQueue, oQueue, isInfinity);
      if (botIdx !== null) makeMove(botIdx, "O");
    }, 420);
    return () => clearTimeout(timer);
  }, [isGameActive, matchVsBot, turn, winResult, board, xQueue, oQueue, isInfinity, makeMove]);

  useEffect(() => {
    if (!isGameActive || !timerEnabled || winResult) return;
    if (matchVsBot && turn === "O") return;

    const interval = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isGameActive, timerEnabled, winResult, matchVsBot, turn]);

  useEffect(() => {
    if (!isGameActive || !timerEnabled || winResult || timeLeft > 0) return;
    const emptyIndices = board
      .map((val, idx) => (val === null ? idx : null))
      .filter((val) => val !== null);

    if (emptyIndices.length > 0) {
      const randomIdx = emptyIndices[Math.floor(Math.random() * emptyIndices.length)];
      makeMove(randomIdx, turn);
    }
  }, [isGameActive, timeLeft, timerEnabled, winResult, board, turn, makeMove]);

  const clearBoardState = useCallback(() => {
    setBoard(Array(9).fill(null));
    setXQueue([]);
    setOQueue([]);
    setTurn("X");
    setHistory([]);
    setTimeLeft(TURN_DURATION);
    setCelebrationDismissed(false);
  }, []);

  const startGame = useCallback(() => {
    const { nextLabelX, nextLabelO, id } = buildMatchupConfig();
    setMatchVsBot(vsBot);
    setMatchLabelX(nextLabelX);
    setMatchLabelO(nextLabelO);
    setMatchupId(id);
    clearBoardState();
    setMatchKey((k) => k + 1);
    setRoute("game");
  }, [vsBot, buildMatchupConfig, clearBoardState]);

  const restartGame = useCallback(() => {
    const { nextLabelX, nextLabelO, id } = buildMatchupConfig();
    setMatchVsBot(vsBot);
    setMatchLabelX(nextLabelX);
    setMatchLabelO(nextLabelO);
    setMatchupId(id);
    clearBoardState();
    setMatchKey((k) => k + 1);
  }, [vsBot, buildMatchupConfig, clearBoardState]);

  const goToStart = useCallback(() => {
    clearBoardState();
    setRoute("start");
  }, [clearBoardState]);

  const handleUndo = useCallback(() => {
    if (!isGameActive || history.length === 0 || winResult) return;
    const steps = matchVsBot && history.length >= 2 ? 2 : 1;
    const target = history[history.length - steps];
    setBoard(target.board);
    setXQueue(target.xQueue);
    setOQueue(target.oQueue);
    setTurn(target.turn);
    setHistory((prev) => prev.slice(0, -steps));
    setTimeLeft(TURN_DURATION);
  }, [isGameActive, history, winResult, matchVsBot]);

  const expiringTile =
    isGameActive && !winResult
      ? getExpiringTile(xQueue, oQueue, turn, isInfinity)
      : null;

  const showCelebration = Boolean(winResult) && !celebrationDismissed;

  return (
    <GameContext.Provider
      value={{
        route,
        matchKey,
        matchVsBot,
        labelX: matchLabelX,
        labelO: matchLabelO,
        playerXName,
        setPlayerXName,
        playerOName,
        setPlayerOName,
        board,
        turn,
        history,
        isInfinity,
        setIsInfinity,
        vsBot,
        setVsBot,
        isDark,
        setIsDark,
        soundEnabled,
        setSoundEnabled,
        timerEnabled,
        setTimerEnabled,
        timeLeft,
        setTimeLeft,
        scores,
        winResult,
        expiringTile,
        showCelebration,
        setCelebrationDismissed,
        makeMove,
        startGame,
        restartGame,
        goToStart,
        handleUndo,
      }}
    >
      {children}
    </GameContext.Provider>
  );
}

export function useGameContext() {
  return useContext(GameContext);
}