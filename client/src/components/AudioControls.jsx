import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music, Sparkles } from 'lucide-react';

export default function AudioControls({ audio, variant = 'surface' }) {
  const [open, setOpen] = useState(false);
  const containerRef = useRef(null);

  const prefs = audio?.prefs || {
    isMuted: false,
    bgmEnabled: true,
    sfxEnabled: true,
    bgmVolume: 0.2,
    sfxVolume: 0.6
  };

  useEffect(() => {
    if (!open) return;
    const handleOutside = (e) => {
      if (containerRef.current && !containerRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const handleEsc = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', handleOutside);
    document.addEventListener('keydown', handleEsc);
    return () => {
      document.removeEventListener('pointerdown', handleOutside);
      document.removeEventListener('keydown', handleEsc);
    };
  }, [open]);

  const btnClass =
    variant === 'hero'
      ? 'w-9 h-9 rounded-full bg-black/45 backdrop-blur-md border border-white/15 flex items-center justify-center text-slate-200 hover:text-white active:scale-95 transition relative'
      : variant === 'recess'
      ? 'w-9 h-9 rounded-full field-recess flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition relative'
      : 'w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition relative';

  return (
    <div ref={containerRef} className="relative z-40">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Audio Settings"
        aria-expanded={open}
        title="Audio Controls"
        className={`${btnClass} ${open ? 'ring-1 ring-amber-400/70 text-amber-300' : ''}`}
      >
        {prefs.isMuted ? (
          <VolumeX className="w-4 h-4 text-rose-400" />
        ) : (
          <Volume2 className="w-4 h-4" />
        )}
        {!prefs.isMuted && (prefs.bgmEnabled || prefs.sfxEnabled) && (
          <span className="absolute top-1.5 right-1.5 w-1.5 h-1.5 rounded-full bg-amber-400" />
        )}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: -6, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.96 }}
            transition={{ duration: 0.14 }}
            className="absolute right-0 top-11 w-[248px] rounded-2xl bg-[#10151F]/95 backdrop-blur-xl ring-1 ring-white/[0.12] shadow-[0_18px_48px_rgba(0,0,0,0.68)] p-3.5 space-y-3 text-left"
          >
            {/* Header + Quick Mute All */}
            <div className="flex items-center justify-between gap-2 pb-2 border-b border-white/[0.06]">
              <span className="font-display text-sm font-extrabold uppercase tracking-wider text-white">
                Audio Mixer
              </span>
              <button
                type="button"
                onClick={() => audio?.toggleMute()}
                className={`px-2 py-1 rounded-lg text-[10px] font-extrabold uppercase tracking-wider transition active:scale-95 ${
                  prefs.isMuted
                    ? 'bg-rose-500/25 text-rose-200 ring-1 ring-rose-400/50'
                    : 'bg-amber-500/18 text-amber-200 ring-1 ring-amber-400/45'
                }`}
              >
                {prefs.isMuted ? 'Unmute All' : 'Mute All'}
              </button>
            </div>

            {/* BGM Toggle + Volume Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => audio?.toggleBgm()}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-200 hover:text-white transition"
                >
                  <Music
                    className={`w-3.5 h-3.5 ${
                      prefs.bgmEnabled && !prefs.isMuted ? 'text-amber-300' : 'text-slate-500'
                    }`}
                  />
                  Music (BGM)
                </button>
                <span className="text-[10px] font-bold tabular-nums text-amber-300">
                  {prefs.bgmEnabled && !prefs.isMuted ? `${Math.round(prefs.bgmVolume * 100)}%` : 'OFF'}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={Math.round(prefs.bgmVolume * 100)}
                disabled={prefs.isMuted || !prefs.bgmEnabled}
                onChange={(e) => audio?.setBgmVolume(Number(e.target.value) / 100)}
                aria-label="Background Music Volume"
                className="w-full h-1.5 rounded-full appearance-none bg-white/15 accent-amber-400 cursor-pointer disabled:opacity-40"
              />
            </div>

            {/* SFX Toggle + Volume Slider */}
            <div className="space-y-1.5">
              <div className="flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => audio?.toggleSfx()}
                  className="inline-flex items-center gap-1.5 text-[11px] font-bold text-slate-200 hover:text-white transition"
                >
                  <Sparkles
                    className={`w-3.5 h-3.5 ${
                      prefs.sfxEnabled && !prefs.isMuted ? 'text-sky-300' : 'text-slate-500'
                    }`}
                  />
                  Effects (SFX)
                </button>
                <span className="text-[10px] font-bold tabular-nums text-sky-300">
                  {prefs.sfxEnabled && !prefs.isMuted ? `${Math.round(prefs.sfxVolume * 100)}%` : 'OFF'}
                </span>
              </div>
              <input
                type="range"
                min="0"
                max="100"
                step="1"
                value={Math.round(prefs.sfxVolume * 100)}
                disabled={prefs.isMuted || !prefs.sfxEnabled}
                onChange={(e) => audio?.setSfxVolume(Number(e.target.value) / 100)}
                aria-label="Sound Effects Volume"
                className="w-full h-1.5 rounded-full appearance-none bg-white/15 accent-sky-400 cursor-pointer disabled:opacity-40"
              />
            </div>

            {audio?.usingFallback && (
              <div className="pt-1 border-t border-white/[0.06] text-[9.5px] text-slate-400 leading-snug">
                Synth fallback active. Drop custom MP3 files into{' '}
                <code className="text-amber-300/90">public/audio/</code> anytime.
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
