import React, { useState, useRef, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Volume2, VolumeX, Music, Sparkles, X } from 'lucide-react';

export default function AudioControls({ audio, variant = 'surface' }) {
  const [open, setOpen] = useState(false);
  const [panelPos, setPanelPos] = useState({ top: 56, right: 16 });
  const btnRef = useRef(null);
  const lastPreviewRef = useRef(0);

  const prefs = audio?.prefs || {
    isMuted: false,
    bgmEnabled: true,
    sfxEnabled: true,
    bgmVolume: 0.2,
    sfxVolume: 0.6
  };

  const updatePosition = useCallback(() => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const panelWidth = 272;
    const margin = 12;
    // Always open on the upper side near the button, clamped cleanly inside viewport
    const top = Math.max(margin, Math.min(rect.bottom + 8, window.innerHeight - 280));
    const idealRight = window.innerWidth - rect.right;
    const maxRight = Math.max(margin, window.innerWidth - panelWidth - margin);
    const right = Math.max(margin, Math.min(idealRight, maxRight));
    setPanelPos({ top, right });
  }, []);

  useEffect(() => {
    if (!open) return;
    updatePosition();
    const onResize = () => updatePosition();
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('resize', onResize);
    window.addEventListener('scroll', onResize, true);
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('resize', onResize);
      window.removeEventListener('scroll', onResize, true);
      window.removeEventListener('keydown', onKey);
    };
  }, [open, updatePosition]);

  const handleToggleOpen = () => {
    if (!open) updatePosition();
    setOpen((v) => !v);
  };

  const handleBgmChange = (e) => {
    const val = Number(e.target.value) / 100;
    audio?.setBgmVolume(val);
  };

  const handleSfxChange = (e) => {
    const val = Number(e.target.value) / 100;
    audio?.setSfxVolume(val);
    const now = Date.now();
    if (now - lastPreviewRef.current > 120 && !prefs.isMuted && prefs.sfxEnabled && val > 0) {
      lastPreviewRef.current = now;
      audio?.playSfx?.('tap');
    }
  };

  const btnClass =
    variant === 'hero'
      ? 'w-9 h-9 rounded-full bg-black/55 backdrop-blur-md border border-white/20 flex items-center justify-center text-slate-100 hover:text-white active:scale-95 transition relative'
      : variant === 'recess'
      ? 'w-9 h-9 rounded-full field-recess flex items-center justify-center text-slate-200 hover:text-white active:scale-95 transition relative'
      : 'w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-200 hover:text-white active:scale-95 transition relative';

  const bgmActive = !prefs.isMuted && prefs.bgmEnabled;
  const sfxActive = !prefs.isMuted && prefs.sfxEnabled;
  const bgmPct = Math.round(prefs.bgmVolume * 100);
  const sfxPct = Math.round(prefs.sfxVolume * 100);

  const portalContent =
    typeof document !== 'undefined'
      ? createPortal(
          <AnimatePresence>
            {open && (
              <>
                {/* Full-screen click-outside catcher with subtle dim scrim */}
                <motion.div
                  key="audio-backdrop"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.14 }}
                  onClick={(e) => {
                    e.stopPropagation();
                    setOpen(false);
                  }}
                  style={{ position: 'fixed', inset: 0, zIndex: 9998 }}
                  className="bg-black/45"
                />

                {/* Solid, high-contrast Audio Mixer box anchored at the upper side */}
                <motion.div
                  key="audio-panel"
                  role="dialog"
                  aria-label="Audio Controls"
                  initial={{ opacity: 0, y: -10, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.96 }}
                  transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                  onClick={(e) => e.stopPropagation()}
                  onPointerDown={(e) => e.stopPropagation()}
                  onTouchStart={(e) => e.stopPropagation()}
                  style={{
                    position: 'fixed',
                    top: `${panelPos.top}px`,
                    right: `${panelPos.right}px`,
                    width: '272px',
                    zIndex: 9999,
                    backgroundColor: '#121826',
                    border: '1px solid rgba(255, 255, 255, 0.16)',
                    boxShadow: '0 22px 56px rgba(0, 0, 0, 0.85), 0 0 0 1px rgba(245, 158, 11, 0.14)'
                  }}
                  className="rounded-2xl p-4 space-y-3.5 text-left text-white select-none"
                >
                  {/* Header Row */}
                  <div className="flex items-center justify-between gap-2 pb-2.5 border-b border-white/10">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-lg bg-amber-500/20 flex items-center justify-center">
                        {prefs.isMuted ? (
                          <VolumeX className="w-4 h-4 text-rose-400" />
                        ) : (
                          <Volume2 className="w-4 h-4 text-amber-300" />
                        )}
                      </div>
                      <span className="font-display text-lg font-extrabold uppercase tracking-wider text-white leading-none">
                        Audio Mixer
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setOpen(false)}
                      aria-label="Close Audio Mixer"
                      className="w-7 h-7 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition"
                    >
                      <X className="w-3.5 h-3.5" />
                    </button>
                  </div>

                  {/* Quick Mute All Toggle */}
                  <button
                    type="button"
                    onClick={() => audio?.toggleMute()}
                    className={`w-full h-9 rounded-xl text-[11px] font-extrabold uppercase tracking-[0.14em] flex items-center justify-center gap-2 transition active:scale-[0.98] ${
                      prefs.isMuted
                        ? 'bg-rose-600 text-white shadow-[0_6px_18px_rgba(225,29,72,0.35)]'
                        : 'bg-white/[0.08] hover:bg-white/[0.14] text-amber-200 border border-amber-400/35'
                    }`}
                  >
                    {prefs.isMuted ? (
                      <>
                        <VolumeX className="w-3.5 h-3.5" />
                        All Muted — Tap to Unmute
                      </>
                    ) : (
                      <>
                        <Volume2 className="w-3.5 h-3.5" />
                        Mute All Sound
                      </>
                    )}
                  </button>

                  {/* BGM Toggle + Slider */}
                  <div className="rounded-xl p-3 space-y-2.5 bg-[#0B0F19] border border-white/[0.08]">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => audio?.toggleBgm()}
                        className="inline-flex items-center gap-2 text-xs font-bold text-white"
                      >
                        <Music className={`w-3.5 h-3.5 ${bgmActive ? 'text-amber-400' : 'text-slate-500'}`} />
                        <span>Music (BGM)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => audio?.toggleBgm()}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider transition ${
                          bgmActive
                            ? 'bg-amber-400/20 text-amber-300 border border-amber-400/40'
                            : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {bgmActive ? `${bgmPct}%` : 'OFF'}
                      </button>
                    </div>

                    <div className="relative flex items-center h-6">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={bgmPct}
                        disabled={!bgmActive}
                        onChange={handleBgmChange}
                        aria-label="Background Music Volume"
                        className="audio-slider audio-slider-amber w-full disabled:opacity-35"
                        style={{
                          background: bgmActive
                            ? `linear-gradient(to right, #F59E0B 0%, #F59E0B ${bgmPct}%, rgba(255,255,255,0.16) ${bgmPct}%, rgba(255,255,255,0.16) 100%)`
                            : 'rgba(255,255,255,0.12)'
                        }}
                      />
                    </div>
                  </div>

                  {/* SFX Toggle + Slider */}
                  <div className="rounded-xl p-3 space-y-2.5 bg-[#0B0F19] border border-white/[0.08]">
                    <div className="flex items-center justify-between gap-2">
                      <button
                        type="button"
                        onClick={() => audio?.toggleSfx()}
                        className="inline-flex items-center gap-2 text-xs font-bold text-white"
                      >
                        <Sparkles className={`w-3.5 h-3.5 ${sfxActive ? 'text-sky-400' : 'text-slate-500'}`} />
                        <span>Effects (SFX)</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => audio?.toggleSfx()}
                        className={`px-2 py-0.5 rounded-md text-[10px] font-extrabold uppercase tracking-wider transition ${
                          sfxActive
                            ? 'bg-sky-400/20 text-sky-300 border border-sky-400/40'
                            : 'bg-white/10 text-slate-400'
                        }`}
                      >
                        {sfxActive ? `${sfxPct}%` : 'OFF'}
                      </button>
                    </div>

                    <div className="relative flex items-center h-6">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        step="1"
                        value={sfxPct}
                        disabled={!sfxActive}
                        onChange={handleSfxChange}
                        aria-label="Sound Effects Volume"
                        className="audio-slider audio-slider-sky w-full disabled:opacity-35"
                        style={{
                          background: sfxActive
                            ? `linear-gradient(to right, #38BDF8 0%, #38BDF8 ${sfxPct}%, rgba(255,255,255,0.16) ${sfxPct}%, rgba(255,255,255,0.16) 100%)`
                            : 'rgba(255,255,255,0.12)'
                        }}
                      />
                    </div>
                  </div>
                </motion.div>
              </>
            )}
          </AnimatePresence>,
          document.body
        )
      : null;

  return (
    <>
      <button
        ref={btnRef}
        type="button"
        onClick={handleToggleOpen}
        aria-label="Audio Settings"
        aria-expanded={open}
        title="Audio Controls"
        className={`${btnClass} ${open ? 'ring-2 ring-amber-400 text-amber-300' : ''}`}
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
      {portalContent}
    </>
  );
}
