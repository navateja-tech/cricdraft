/**
 * Centralized Audio & Sound Effects Manager for XI Draft (CricDraft).
 *
 * Uses native Web Audio API for:
 *  - Zero-latency preloaded SFX (AudioBuffer caching)
 *  - Polyphonic overlapping SFX (rapid rerolls/picks never cut each other off)
 *  - Smooth BGM looping, crossfading & victory/defeat ducking
 *  - Safe browser autoplay unlock on first user interaction
 *  - Automatic Web Audio API synthesized fallback when .mp3 assets aren't present
 *    (logs at most one dev warning per missing asset and never throws)
 */

const STORAGE_KEY = 'xi_draft_audio_prefs';

export const BGM_PATHS = {
  draft: '/audio/bgm/draft-loop.mp3',
  battle: '/audio/bgm/battle-loop.mp3'
};

export const SFX_PATHS = {
  'choose-standard': '/audio/sfx/choose-standard.mp3',
  'choose-rare': '/audio/sfx/choose-rare.mp3',
  'dummy-reveal': '/audio/sfx/dummy-reveal.mp3',
  pass: '/audio/sfx/pass.mp3',
  reroll: '/audio/sfx/reroll.mp3',
  'battle-start': '/audio/sfx/battle-start.mp3',
  'battle-impact': '/audio/sfx/battle-impact.mp3',
  victory: '/audio/sfx/victory.mp3',
  defeat: '/audio/sfx/defeat.mp3'
};

const PRELOAD_SFX_KEYS = ['choose-standard', 'choose-rare', 'pass', 'reroll'];

const DEFAULT_PREFS = {
  isMuted: false,
  bgmEnabled: true,
  sfxEnabled: true,
  bgmVolume: 0.2,
  sfxVolume: 0.6
};

function clamp01(val, fallback) {
  const num = Number(val);
  if (!Number.isFinite(num)) return fallback;
  return Math.max(0, Math.min(1, num));
}

function loadPrefs() {
  if (typeof window === 'undefined') return { ...DEFAULT_PREFS };
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      // Respect legacy mute key if user had already muted
      const legacyMuted = window.localStorage.getItem('xi_draft_muted') === '1';
      return { ...DEFAULT_PREFS, isMuted: legacyMuted };
    }
    const parsed = JSON.parse(raw);
    return {
      isMuted: Boolean(parsed.isMuted),
      bgmEnabled: parsed.bgmEnabled !== false,
      sfxEnabled: parsed.sfxEnabled !== false,
      bgmVolume: clamp01(parsed.bgmVolume, DEFAULT_PREFS.bgmVolume),
      sfxVolume: clamp01(parsed.sfxVolume, DEFAULT_PREFS.sfxVolume)
    };
  } catch {
    return { ...DEFAULT_PREFS };
  }
}

function savePrefs(prefs) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
    window.localStorage.setItem('xi_draft_muted', prefs.isMuted ? '1' : '0');
  } catch {
    // Ignore quota / privacy errors
  }
}

class SoundManager {
  constructor() {
    this.prefs = loadPrefs();
    this.listeners = new Set();

    this.ctx = null;
    this.sfxMasterGain = null;
    this.bgmMasterGain = null;
    this.unlocked = false;

    this.sfxBuffers = new Map();
    this.sfxLoading = new Map();
    this.bgmBuffers = new Map();
    this.bgmLoading = new Map();
    this.missingAssets = new Set();
    this.warnedAssets = new Set();

    this.currentBgmKey = null;
    this.desiredBgmKey = null;
    this.activeBgmNodes = null; // { key, stop, gain }
    this.duckTimeout = null;
    this.duckFactor = 1;

    this.unlockBound = null;
    this.initialized = false;
  }

  init() {
    if (this.initialized || typeof window === 'undefined') return;
    this.initialized = true;

    // Attach one-time user gesture unlock listeners
    this.unlockBound = () => this.unlock();
    window.addEventListener('pointerdown', this.unlockBound, { passive: true, once: false });
    window.addEventListener('touchstart', this.unlockBound, { passive: true, once: false });
    window.addEventListener('keydown', this.unlockBound, { passive: true, once: false });

    // Preload key low-latency SFX safely in the background
    this.preloadKeySfx();
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  notify() {
    const snap = this.getSnapshot();
    for (const fn of this.listeners) fn(snap);
  }

  getSnapshot() {
    return {
      prefs: { ...this.prefs },
      unlocked: this.unlocked,
      currentBgm: this.currentBgmKey,
      usingFallback: this.missingAssets.size > 0
    };
  }

  ensureContext() {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        this.ctx = new AC();
        this.sfxMasterGain = this.ctx.createGain();
        this.bgmMasterGain = this.ctx.createGain();
        this.sfxMasterGain.gain.value = this.getEffectiveSfxGain();
        this.bgmMasterGain.gain.value = this.getEffectiveBgmGain();
        this.sfxMasterGain.connect(this.ctx.destination);
        this.bgmMasterGain.connect(this.ctx.destination);
      } catch {
        return null;
      }
    }
    return this.ctx;
  }

  getEffectiveSfxGain() {
    if (this.prefs.isMuted || !this.prefs.sfxEnabled) return 0;
    return this.prefs.sfxVolume;
  }

  getEffectiveBgmGain() {
    if (this.prefs.isMuted || !this.prefs.bgmEnabled) return 0;
    return this.prefs.bgmVolume * this.duckFactor;
  }

  syncMasterGains(rampSec = 0.08) {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    try {
      this.sfxMasterGain.gain.cancelScheduledValues(now);
      this.sfxMasterGain.gain.setTargetAtTime(this.getEffectiveSfxGain(), now, rampSec);

      this.bgmMasterGain.gain.cancelScheduledValues(now);
      this.bgmMasterGain.gain.setTargetAtTime(this.getEffectiveBgmGain(), now, rampSec);
    } catch {
      // ignore
    }
  }

  unlock() {
    const ctx = this.ensureContext();
    if (!ctx) return;

    const finalize = () => {
      if (!this.unlocked) {
        this.unlocked = true;
        // Remove gesture listeners once unlocked cleanly
        if (this.unlockBound) {
          window.removeEventListener('pointerdown', this.unlockBound);
          window.removeEventListener('touchstart', this.unlockBound);
          window.removeEventListener('keydown', this.unlockBound);
          this.unlockBound = null;
        }
        this.syncMasterGains(0.05);
        this.preloadKeySfx();
        // Start any pending BGM queued prior to user gesture
        if (this.desiredBgmKey && !this.activeBgmNodes) {
          this.playBgm(this.desiredBgmKey, { fadeMs: 900 });
        }
        this.notify();
      }
    };

    if (ctx.state === 'suspended') {
      ctx
        .resume()
        .then(finalize)
        .catch(() => {
          // Wait for next user gesture silently
        });
    } else {
      finalize();
    }
  }

  warnMissing(url) {
    this.missingAssets.add(url);
    if (import.meta.env?.DEV && !this.warnedAssets.has(url)) {
      this.warnedAssets.add(url);
      console.warn(`[Audio] Missing asset "${url}" — using Web Audio API fallback.`);
    }
  }

  async loadBuffer(url, bufferMap, loadingMap) {
    if (bufferMap.has(url)) return bufferMap.get(url);
    if (this.missingAssets.has(url)) return null;
    if (loadingMap.has(url)) return loadingMap.get(url);

    const promise = (async () => {
      try {
        const res = await fetch(url);
        if (!res.ok) {
          this.warnMissing(url);
          return null;
        }
        const contentType = res.headers.get('content-type') || '';
        // Vite SPA dev/preview returns text/html for missing public files
        if (contentType.includes('text/html')) {
          this.warnMissing(url);
          return null;
        }
        const arrayBuf = await res.arrayBuffer();
        const ctx = this.ensureContext();
        if (!ctx) return null;
        const decoded = await ctx.decodeAudioData(arrayBuf.slice(0));
        bufferMap.set(url, decoded);
        return decoded;
      } catch {
        this.warnMissing(url);
        return null;
      } finally {
        loadingMap.delete(url);
      }
    })();

    loadingMap.set(url, promise);
    return promise;
  }

  preloadKeySfx() {
    for (const key of PRELOAD_SFX_KEYS) {
      const url = SFX_PATHS[key];
      if (url) {
        this.loadBuffer(url, this.sfxBuffers, this.sfxLoading).catch(() => {});
      }
    }
  }

  // ── Preference Controls ────────────────────────────────────────────────────

  updatePrefs(patch) {
    this.prefs = {
      ...this.prefs,
      ...patch,
      bgmVolume: clamp01(patch.bgmVolume ?? this.prefs.bgmVolume, DEFAULT_PREFS.bgmVolume),
      sfxVolume: clamp01(patch.sfxVolume ?? this.prefs.sfxVolume, DEFAULT_PREFS.sfxVolume)
    };
    savePrefs(this.prefs);
    this.syncMasterGains(0.06);

    if (this.prefs.isMuted || !this.prefs.bgmEnabled) {
      // Keep desiredBgmKey remembered so unmuting resumes smoothly
      if (this.activeBgmNodes && this.ctx) {
        this.syncMasterGains(0.12);
      }
    } else if (this.desiredBgmKey && !this.activeBgmNodes && this.unlocked) {
      this.playBgm(this.desiredBgmKey, { fadeMs: 650 });
    }

    this.notify();
  }

  toggleMute() {
    this.unlock();
    this.updatePrefs({ isMuted: !this.prefs.isMuted });
  }

  toggleBgm() {
    this.unlock();
    this.updatePrefs({ bgmEnabled: !this.prefs.bgmEnabled });
  }

  toggleSfx() {
    this.unlock();
    this.updatePrefs({ sfxEnabled: !this.prefs.sfxEnabled });
  }

  setBgmVolume(val) {
    this.unlock();
    this.updatePrefs({ bgmVolume: val });
  }

  setSfxVolume(val) {
    this.unlock();
    this.updatePrefs({ sfxVolume: val });
  }

  // ── Haptics Helper ─────────────────────────────────────────────────────────

  vibrate(pattern = 12) {
    try {
      if (!this.prefs.isMuted && typeof navigator !== 'undefined' && navigator.vibrate) {
        navigator.vibrate(pattern);
      }
    } catch {
      // Unsupported device
    }
  }

  // ── BGM Crossfading & Ducking ──────────────────────────────────────────────

  async playBgm(trackKey, { fadeMs = 750 } = {}) {
    if (!BGM_PATHS[trackKey]) return;
    this.desiredBgmKey = trackKey;

    if (this.currentBgmKey === trackKey && this.activeBgmNodes) {
      return;
    }

    const ctx = this.ensureContext();
    if (!ctx || ctx.state !== 'running') {
      // Will auto-start on first user gesture inside unlock()
      return;
    }

    const fadeSec = Math.max(0.1, fadeMs / 1000);
    const prevNodes = this.activeBgmNodes;
    this.activeBgmNodes = null;
    this.currentBgmKey = trackKey;

    // Fade out previous track cleanly
    if (prevNodes) {
      const now = ctx.currentTime;
      try {
        prevNodes.gain.gain.cancelScheduledValues(now);
        prevNodes.gain.gain.setValueAtTime(prevNodes.gain.gain.value, now);
        prevNodes.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
        setTimeout(() => {
          try {
            prevNodes.stop();
          } catch {
            // ignore
          }
        }, fadeMs + 120);
      } catch {
        try {
          prevNodes.stop();
        } catch {
          // ignore
        }
      }
    }

    const url = BGM_PATHS[trackKey];
    const buffer = await this.loadBuffer(url, this.bgmBuffers, this.bgmLoading);

    // Abort if track switched while loading
    if (this.desiredBgmKey !== trackKey) return;

    const trackGain = ctx.createGain();
    trackGain.gain.setValueAtTime(0.0001, ctx.currentTime);
    trackGain.connect(this.bgmMasterGain);
    trackGain.gain.linearRampToValueAtTime(1, ctx.currentTime + fadeSec);

    if (buffer) {
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.loop = true;
      source.connect(trackGain);
      source.start(0);
      this.activeBgmNodes = {
        key: trackKey,
        gain: trackGain,
        stop: () => {
          try {
            source.stop();
            source.disconnect();
            trackGain.disconnect();
          } catch {
            // ignore
          }
        }
      };
    } else {
      // Gentle Web Audio API ambient loop fallback (low-pass filtered warm chord pulse)
      this.activeBgmNodes = this.startFallbackBgm(ctx, trackKey, trackGain);
    }

    this.notify();
  }

  startFallbackBgm(ctx, trackKey, outGain) {
    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = trackKey === 'battle' ? 680 : 420;
    filter.connect(outGain);

    // Subtle harmonic pads: warm Am7/Fmaj7 for Draft, driving Em/C/D pulse for Battle
    const chords =
      trackKey === 'battle'
        ? [
            [164.81, 246.94, 329.63], // Em
            [130.81, 196.0, 261.63],  // C
            [146.83, 220.0, 293.66]   // D
          ]
        : [
            [110.0, 164.81, 220.0],   // Am
            [87.31, 130.81, 174.61],  // F
            [98.0, 146.83, 196.0]     // G
          ];

    let step = 0;
    let alive = true;
    const intervalMs = trackKey === 'battle' ? 1600 : 2800;

    const triggerPad = () => {
      if (!alive || !this.ctx || this.ctx.state !== 'running') return;
      const chord = chords[step % chords.length];
      step += 1;
      const now = ctx.currentTime;
      const dur = intervalMs / 1000 + 0.6;

      for (const freq of chord) {
        const osc = ctx.createOscillator();
        const g = ctx.createGain();
        osc.type = trackKey === 'battle' ? 'sawtooth' : 'triangle';
        osc.frequency.setValueAtTime(freq, now);
        g.gain.setValueAtTime(0.0001, now);
        g.gain.linearRampToValueAtTime(0.09, now + 0.35);
        g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
        osc.connect(g);
        g.connect(filter);
        osc.start(now);
        osc.stop(now + dur + 0.05);
      }
    };

    triggerPad();
    const timer = setInterval(triggerPad, intervalMs);

    return {
      key: trackKey,
      gain: outGain,
      stop: () => {
        alive = false;
        clearInterval(timer);
        try {
          filter.disconnect();
          outGain.disconnect();
        } catch {
          // ignore
        }
      }
    };
  }

  stopBgm(fadeMs = 450) {
    this.desiredBgmKey = null;
    this.currentBgmKey = null;
    const prev = this.activeBgmNodes;
    this.activeBgmNodes = null;
    if (!prev || !this.ctx) {
      this.notify();
      return;
    }
    const now = this.ctx.currentTime;
    const fadeSec = Math.max(0.08, fadeMs / 1000);
    try {
      prev.gain.gain.cancelScheduledValues(now);
      prev.gain.gain.setValueAtTime(prev.gain.gain.value, now);
      prev.gain.gain.linearRampToValueAtTime(0.0001, now + fadeSec);
      setTimeout(() => prev.stop(), fadeMs + 100);
    } catch {
      prev.stop();
    }
    this.notify();
  }

  duckBgm(factor = 0.22, durationMs = 2600) {
    clearTimeout(this.duckTimeout);
    this.duckFactor = clamp01(factor, 0.22);
    this.syncMasterGains(0.12);
    this.duckTimeout = setTimeout(() => {
      this.duckFactor = 1;
      this.syncMasterGains(0.5);
    }, durationMs);
  }

  // ── SFX Playback (Polyphonic / Non-blocking) ───────────────────────────────

  playSfx(key, { volume = 1, rate = 1 } = {}) {
    if (this.prefs.isMuted || !this.prefs.sfxEnabled) return;
    const ctx = this.ensureContext();
    if (!ctx) return;
    if (ctx.state === 'suspended') {
      ctx.resume().catch(() => {});
    }

    const url = SFX_PATHS[key];
    if (!url) {
      this.playSynthSfx(key, ctx);
      return;
    }

    const cached = this.sfxBuffers.get(url);
    if (cached) {
      this.playBufferNode(ctx, cached, volume, rate);
      return;
    }

    // Play synth immediately so there's zero latency while real file loads (or if missing)
    this.playSynthSfx(key, ctx);
    if (!this.missingAssets.has(url)) {
      this.loadBuffer(url, this.sfxBuffers, this.sfxLoading).catch(() => {});
    }
  }

  playBufferNode(ctx, buffer, volume = 1, rate = 1) {
    try {
      const source = ctx.createBufferSource();
      const gain = ctx.createGain();
      source.buffer = buffer;
      source.playbackRate.value = rate;
      gain.gain.value = clamp01(volume, 1);
      source.connect(gain);
      gain.connect(this.sfxMasterGain);
      source.start(0);
    } catch {
      // ignore
    }
  }

  tone(ctx, freq, duration = 0.08, type = 'triangle', gainVal = 0.14, delay = 0, freqEnd = null) {
    try {
      const now = ctx.currentTime + delay;
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (freqEnd !== null) {
        osc.frequency.exponentialRampToValueAtTime(Math.max(20, freqEnd), now + duration);
      }
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(gainVal, now + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
      osc.connect(gain);
      gain.connect(this.sfxMasterGain);
      osc.start(now);
      osc.stop(now + duration + 0.03);
    } catch {
      // ignore
    }
  }

  noiseBurst(ctx, duration = 0.12, gainVal = 0.08, filterFreq = 1200, delay = 0) {
    try {
      const sampleRate = ctx.sampleRate;
      const frameCount = Math.max(1, Math.floor(sampleRate * duration));
      const buf = ctx.createBuffer(1, frameCount, sampleRate);
      const data = buf.getChannelData(0);
      for (let i = 0; i < frameCount; i++) {
        data[i] = (Math.random() * 2 - 1) * (1 - i / frameCount);
      }
      const src = ctx.createBufferSource();
      src.buffer = buf;

      const filter = ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.value = filterFreq;
      filter.Q.value = 1.2;

      const gain = ctx.createGain();
      const now = ctx.currentTime + delay;
      gain.gain.setValueAtTime(gainVal, now);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

      src.connect(filter);
      filter.connect(gain);
      gain.connect(this.sfxMasterGain);
      src.start(now);
    } catch {
      // ignore
    }
  }

  playSynthSfx(key, ctx) {
    switch (key) {
      case 'choose-standard':
        // Crisp snap + chime
        this.tone(ctx, 420, 0.08, 'triangle', 0.14, 0, 520);
        this.tone(ctx, 640, 0.13, 'sine', 0.16, 0.045);
        break;
      case 'choose-rare':
        // Richer metallic shimmer chime
        this.tone(ctx, 523.25, 0.18, 'triangle', 0.17, 0);
        this.tone(ctx, 783.99, 0.22, 'sine', 0.18, 0.05);
        this.tone(ctx, 1046.5, 0.34, 'sine', 0.16, 0.1);
        this.tone(ctx, 1567.98, 0.42, 'sine', 0.08, 0.14);
        break;
      case 'dummy-reveal':
        // Muted low thud / whoosh
        this.tone(ctx, 155, 0.26, 'sawtooth', 0.14, 0, 52);
        this.noiseBurst(ctx, 0.22, 0.11, 380, 0);
        break;
      case 'pass':
        // Soft downward whoosh/slide
        this.tone(ctx, 480, 0.12, 'sine', 0.12, 0, 260);
        this.noiseBurst(ctx, 0.09, 0.06, 950, 0);
        break;
      case 'reroll':
        // Fast card riffle/spin
        for (let i = 0; i < 4; i++) {
          this.noiseBurst(ctx, 0.045, 0.075, 1600 + i * 260, i * 0.045);
          this.tone(ctx, 360 + i * 95, 0.045, 'triangle', 0.09, i * 0.045);
        }
        break;
      case 'battle-start':
        // Stadium horn/impact swell
        this.tone(ctx, 130.81, 0.45, 'sawtooth', 0.12, 0, 146.83);
        this.tone(ctx, 196.0, 0.42, 'triangle', 0.16, 0.06);
        this.tone(ctx, 261.63, 0.55, 'triangle', 0.17, 0.14);
        break;
      case 'battle-impact':
        // Punchy clash thump + high ping
        this.tone(ctx, 180, 0.2, 'triangle', 0.22, 0, 58);
        this.noiseBurst(ctx, 0.14, 0.12, 820, 0);
        this.tone(ctx, 660, 0.14, 'sine', 0.12, 0.03);
        break;
      case 'victory':
        // Celebratory brassy triad fanfare
        this.tone(ctx, 523.25, 0.16, 'triangle', 0.18, 0);
        this.tone(ctx, 659.25, 0.16, 'triangle', 0.18, 0.11);
        this.tone(ctx, 783.99, 0.2, 'triangle', 0.2, 0.22);
        this.tone(ctx, 1046.5, 0.55, 'triangle', 0.22, 0.34);
        break;
      case 'defeat':
        // Somber descending cadence
        this.tone(ctx, 329.63, 0.22, 'triangle', 0.15, 0);
        this.tone(ctx, 293.66, 0.24, 'triangle', 0.14, 0.18);
        this.tone(ctx, 220.0, 0.48, 'triangle', 0.15, 0.36, 196.0);
        break;
      case 'tap':
        this.tone(ctx, 540, 0.05, 'sine', 0.08);
        break;
      case 'tick':
        this.tone(ctx, 880, 0.032, 'sine', 0.06);
        break;
      case 'veto':
        this.tone(ctx, 195, 0.15, 'sawtooth', 0.11, 0, 120);
        this.tone(ctx, 130, 0.2, 'sawtooth', 0.11, 0.08, 82);
        break;
      case 'boost':
        this.tone(ctx, 440, 0.09, 'sawtooth', 0.11, 0);
        this.tone(ctx, 660, 0.11, 'triangle', 0.15, 0.055);
        this.tone(ctx, 880, 0.22, 'triangle', 0.17, 0.11);
        break;
      default:
        this.tone(ctx, 480, 0.06, 'sine', 0.08);
    }
  }

  // ── Named High-Level Event Helpers ─────────────────────────────────────────

  playChooseStandard() {
    this.playSfx('choose-standard');
    this.vibrate(16);
  }

  playChooseRare() {
    this.playSfx('choose-rare');
    this.vibrate([18, 22, 32]);
  }

  playDummyReveal() {
    this.playSfx('dummy-reveal');
    this.vibrate([32, 40, 32]);
  }

  playPass() {
    this.playSfx('pass');
    this.vibrate(12);
  }

  playReroll() {
    this.playSfx('reroll');
    this.vibrate([10, 16, 10, 16]);
  }

  playBattleStart() {
    this.playSfx('battle-start');
    this.vibrate([22, 24, 38]);
  }

  playBattleImpact() {
    this.playSfx('battle-impact');
    this.vibrate([20, 20, 28]);
  }

  playVictory() {
    this.duckBgm(0.18, 3200);
    this.playSfx('victory');
    this.vibrate([24, 24, 40, 30, 60]);
  }

  playDefeat() {
    this.duckBgm(0.2, 2800);
    this.playSfx('defeat');
    this.vibrate([35, 35, 25]);
  }

  // Backwards-compatible aliases
  playTap() {
    this.playSfx('tap');
    this.vibrate(8);
  }

  playLock() {
    this.playChooseStandard();
  }

  playVeto() {
    this.playSfx('veto');
    this.vibrate([24, 30, 24]);
  }

  playFlip() {
    this.playChooseRare();
  }

  playWin() {
    this.playVictory();
  }

  playLose() {
    this.playDefeat();
  }

  playBoost() {
    this.playSfx('boost');
    this.vibrate([18, 18, 30]);
  }

  playTick() {
    this.playSfx('tick');
  }
}

export const soundManager = new SoundManager();
export default soundManager;
