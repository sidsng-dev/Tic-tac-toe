import { useCallback, useRef } from "react";

export function useAudio(soundEnabled) {
  const ctxRef = useRef(null);

  const getContext = () => {
    if (!ctxRef.current) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      ctxRef.current = new AudioCtx();
    }
    return ctxRef.current;
  };

  const playTone = useCallback(
    (freq, type = "sine", duration = 0.12, delay = 0) => {
      if (!soundEnabled) return;
      try {
        const ctx = getContext();
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = type;
        osc.frequency.setValueAtTime(freq, ctx.currentTime + delay);

        gain.gain.setValueAtTime(0.15, ctx.currentTime + delay);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + delay + duration);

        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(ctx.currentTime + delay);
        osc.stop(ctx.currentTime + delay + duration);
      } catch {
        // Ignore autoplay restrictions before first interaction
      }
    },
    [soundEnabled]
  );

  const playPlace = useCallback(
    (player) => {
      if (navigator.vibrate) navigator.vibrate(15);
      playTone(player === "X" ? 520 : 390, "triangle", 0.1);
    },
    [playTone]
  );

  const playWin = useCallback(() => {
    if (navigator.vibrate) navigator.vibrate([30, 50, 60]);
    playTone(523.25, "sine", 0.18, 0);
    playTone(659.25, "sine", 0.18, 0.1);
    playTone(783.99, "sine", 0.3, 0.2);
  }, [playTone]);

  return { playPlace, playWin };
}