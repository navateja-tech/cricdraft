import { useCallback, useRef, useState } from 'react';

const MUTE_KEY = 'xi_draft_muted';

export function useSound() {
  const audioCtxRef = useRef(null);
  const [muted, setMuted] = useState(() => {
    try {
      return localStorage.getItem(MUTE_KEY) === '1';
    } catch {
      return false;
    }
  });

  const ensureCtx = useCallback(() => {
    if (typeof window === 'undefined') return null;
    if (!audioCtxRef.current) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      audioCtxRef.current = new AC();
    }
    if (audioCtxRef.current.state === 'suspended') {
      audioCtxRef.current.resume().catch(() => {});
    }
    return audioCtxRef.current;
  }, []);

  const tone = useCallback(
    (freq, duration = 0.08, type = 'triangle', gainVal = 0.06, delay = 0) => {
      if (muted) return;
      const ctx = ensureCtx();
      if (!ctx) return;
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.01);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + duration + 0.02);
    },
    [muted, ensureCtx]
  );

  const vibrate = useCallback((pattern = 12) => {
    try {
      if (typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(pattern);
      }
    } catch {
      // Ignore unsupported devices
    }
  }, []);

  const playTap = useCallback(() => {
    tone(520, 0.055, 'sine', 0.04);
    vibrate(8);
  }, [tone, vibrate]);

  const playLock = useCallback(() => {
    tone(360, 0.09, 'triangle', 0.06, 0);
    tone(540, 0.13, 'triangle', 0.07, 0.055);
    vibrate(18);
  }, [tone, vibrate]);

  const playPass = useCallback(() => {
    tone(440, 0.07, 'sine', 0.045, 0);
    tone(320, 0.09, 'sine', 0.045, 0.05);
    vibrate(12);
  }, [tone, vibrate]);

  const playVeto = useCallback(() => {
    tone(190, 0.16, 'sawtooth', 0.05, 0);
    tone(135, 0.22, 'sawtooth', 0.055, 0.08);
    vibrate([24, 30, 24]);
  }, [tone, vibrate]);

  const playFlip = useCallback(() => {
    tone(330, 0.1, 'triangle', 0.06, 0);
    tone(495, 0.12, 'triangle', 0.065, 0.08);
    tone(660, 0.18, 'triangle', 0.075, 0.16);
    vibrate([15, 25, 35]);
  }, [tone, vibrate]);

  const playWin = useCallback(() => {
    tone(523.25, 0.12, 'triangle', 0.07, 0);
    tone(659.25, 0.12, 'triangle', 0.07, 0.09);
    tone(783.99, 0.22, 'triangle', 0.08, 0.18);
    vibrate([20, 20, 40]);
  }, [tone, vibrate]);

  const playLose = useCallback(() => {
    tone(290, 0.14, 'triangle', 0.055, 0);
    tone(220, 0.2, 'triangle', 0.055, 0.1);
    vibrate(22);
  }, [tone, vibrate]);

  const playBoost = useCallback(() => {
    tone(440, 0.08, 'sawtooth', 0.05, 0);
    tone(660, 0.1, 'triangle', 0.07, 0.06);
    tone(880, 0.2, 'triangle', 0.08, 0.12);
    vibrate([18, 18, 30]);
  }, [tone, vibrate]);

  const playTick = useCallback(() => {
    tone(880, 0.035, 'sine', 0.025);
  }, [tone]);

  const toggleMute = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      try {
        localStorage.setItem(MUTE_KEY, next ? '1' : '0');
      } catch {
        // ignore
      }
      return next;
    });
  }, []);

  return {
    muted,
    toggleMute,
    playTap,
    playLock,
    playPass,
    playVeto,
    playFlip,
    playWin,
    playLose,
    playBoost,
    playTick
  };
}
