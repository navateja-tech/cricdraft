import { useEffect, useState, useCallback } from 'react';
import { soundManager } from '../audio/SoundManager';

export function useAudio() {
  const [state, setState] = useState(() => soundManager.getSnapshot());

  useEffect(() => {
    soundManager.init();
    const unsub = soundManager.subscribe(setState);
    return unsub;
  }, []);

  const toggleMute = useCallback(() => soundManager.toggleMute(), []);
  const toggleBgm = useCallback(() => soundManager.toggleBgm(), []);
  const toggleSfx = useCallback(() => soundManager.toggleSfx(), []);
  const setBgmVolume = useCallback((v) => soundManager.setBgmVolume(v), []);
  const setSfxVolume = useCallback((v) => soundManager.setSfxVolume(v), []);
  const playBgm = useCallback((key, opts) => soundManager.playBgm(key, opts), []);
  const stopBgm = useCallback((fadeMs) => soundManager.stopBgm(fadeMs), []);
  const duckBgm = useCallback((factor, ms) => soundManager.duckBgm(factor, ms), []);
  const playSfx = useCallback((key, opts) => soundManager.playSfx(key, opts), []);

  // Named event methods
  const playChooseStandard = useCallback(() => soundManager.playChooseStandard(), []);
  const playChooseRare = useCallback(() => soundManager.playChooseRare(), []);
  const playDummyReveal = useCallback(() => soundManager.playDummyReveal(), []);
  const playPass = useCallback(() => soundManager.playPass(), []);
  const playReroll = useCallback(() => soundManager.playReroll(), []);
  const playBattleStart = useCallback(() => soundManager.playBattleStart(), []);
  const playBattleImpact = useCallback(() => soundManager.playBattleImpact(), []);
  const playVictory = useCallback(() => soundManager.playVictory(), []);
  const playDefeat = useCallback(() => soundManager.playDefeat(), []);

  // Backwards-compatible aliases
  const playTap = useCallback(() => soundManager.playTap(), []);
  const playLock = useCallback(() => soundManager.playLock(), []);
  const playVeto = useCallback(() => soundManager.playVeto(), []);
  const playFlip = useCallback(() => soundManager.playFlip(), []);
  const playWin = useCallback(() => soundManager.playWin(), []);
  const playLose = useCallback(() => soundManager.playLose(), []);
  const playBoost = useCallback(() => soundManager.playBoost(), []);
  const playTick = useCallback(() => soundManager.playTick(), []);

  return {
    ...state,
    muted: state.prefs.isMuted,
    toggleMute,
    toggleBgm,
    toggleSfx,
    setBgmVolume,
    setSfxVolume,
    playBgm,
    stopBgm,
    duckBgm,
    playSfx,
    playChooseStandard,
    playChooseRare,
    playDummyReveal,
    playPass,
    playReroll,
    playBattleStart,
    playBattleImpact,
    playVictory,
    playDefeat,
    playTap,
    playLock,
    playVeto,
    playFlip,
    playWin,
    playLose,
    playBoost,
    playTick
  };
}
