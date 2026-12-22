import React, { useEffect, useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Crown, Shield, CheckCircle2, Lock, Flag } from 'lucide-react';
import { SLOTS, getRoleHint, getShortName, SPRING_CONFIG } from '../utils/constants';

export default function TacticalPhaseScreen({
  roomState,
  socketId,
  onSubmitTactical,
  onRequestResign,
  onLeaveRoom,
  showToast,
  sound
}) {
  const me = roomState.players.find((p) => p.id === socketId) || roomState.players[0];
  const isResigned = Boolean(me?.resigned);
  const waitingCount = roomState.players.filter((p) => !p.resigned && !p.tacticalDone).length;
  const activeCount = roomState.players.filter((p) => !p.resigned).length;

  const [mode, setMode] = useState('swap'); // 'swap' | 'captain' | 'vice'
  const [swapA, setSwapA] = useState(null);
  const [swapB, setSwapB] = useState(null);
  const [swapSelected, setSwapSelected] = useState(null);
  const [captainIdx, setCaptainIdx] = useState(null);
  const [viceIdx, setViceIdx] = useState(null);
  const [remainingMs, setRemainingMs] = useState(15000);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (me?.tacticalDone || me?.resigned) setSubmitted(true);
  }, [me?.tacticalDone, me?.resigned]);

  useEffect(() => {
    const update = () => {
      setRemainingMs(Math.max(0, (roomState.timerEndsAt || 0) - Date.now()));
    };
    update();
    const id = setInterval(update, 100);
    return () => clearInterval(id);
  }, [roomState.timerEndsAt]);

  // Local preview roster reflecting the 1 free swap
  const previewRoster = useMemo(() => {
    const base = [...(me?.roster || [])];
    if (swapA !== null && swapB !== null && swapA !== swapB) {
      const tmp = base[swapA];
      base[swapA] = base[swapB];
      base[swapB] = tmp;
    }
    return base;
  }, [me?.roster, swapA, swapB]);

  const timerPct = Math.max(0, Math.min(100, (remainingMs / 15000) * 100));
  const timerSec = Math.ceil(remainingMs / 1000);

  const handleSlotTap = (idx) => {
    if (submitted) return;
    sound.playTap();

    if (mode === 'swap') {
      if (swapA !== null && swapB !== null) {
        // Undo & restart swap selection
        setSwapA(null);
        setSwapB(null);
        setSwapSelected(idx);
        return;
      }
      if (swapSelected === null) {
        setSwapSelected(idx);
      } else if (swapSelected === idx) {
        setSwapSelected(null);
      } else {
        setSwapA(swapSelected);
        setSwapB(idx);
        setSwapSelected(null);
        sound.playLock();
        showToast(`Swapped ${SLOTS[swapSelected]} ↔ ${SLOTS[idx]}`, 'emerald');
      }
      return;
    }

    if (mode === 'captain') {
      if (viceIdx === idx) setViceIdx(null);
      setCaptainIdx(idx);
      sound.playLock();
      return;
    }

    if (mode === 'vice') {
      if (captainIdx === idx) {
        showToast('Captain & Vice-Captain must be different slots', 'rose');
        return;
      }
      setViceIdx(idx);
      sound.playLock();
    }
  };

  const handleUndoSwap = () => {
    sound.playPass();
    setSwapA(null);
    setSwapB(null);
    setSwapSelected(null);
  };

  const handleLockIn = async () => {
    if (submitted) return;
    sound.playLock();
    setSubmitted(true);
    const res = await onSubmitTactical({
      swapA,
      swapB,
      captainIndex: captainIdx,
      viceCaptainIndex: viceIdx
    });
    if (!res?.ok) {
      setSubmitted(false);
      showToast(res?.error || 'Could not lock tactics', 'rose');
    }
  };

  return (
    <div className="min-h-[100dvh] flex flex-col">
      {/* Top 15s Timer Bar */}
      <div className="w-full h-[5px] bg-white/10 overflow-hidden shrink-0">
        <div
          className={`h-full transition-[width] duration-100 ease-linear ${
            timerSec <= 5
              ? 'bg-gradient-to-r from-rose-500 to-rose-400'
              : 'bg-gradient-to-r from-amber-500 to-yellow-300'
          }`}
          style={{ width: `${timerPct}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col px-3.5 py-3 gap-2.5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_CONFIG}
          className="flex items-center justify-between"
        >
          <div>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.2em] text-amber-300">
              Tactical Intermission
            </div>
            <h2 className="font-display text-3xl font-extrabold text-white leading-none mt-0.5">
              Final Adjustments
            </h2>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="text-right">
              <div className={`font-display text-4xl font-extrabold leading-none tabular-nums ${timerSec <= 5 ? 'text-rose-400' : 'amber-text'}`}>
                {timerSec}s
              </div>
              <div className="text-[10px] text-slate-400 font-semibold">
                Ratings hidden
              </div>
            </div>
            <button
              type="button"
              onClick={isResigned ? onLeaveRoom : onRequestResign}
              aria-label={isResigned ? 'Leave Match' : 'Resign Match'}
              title={isResigned ? 'Leave Match' : 'Resign Match'}
              className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-rose-400/85 hover:text-rose-300 hover:ring-1 hover:ring-rose-500/45 active:scale-95 transition"
            >
              <Flag className="w-3.5 h-3.5" />
            </button>
          </div>
        </motion.div>

        {/* Secret C/VC Mode Selector */}
        <div className="grid grid-cols-3 gap-2">
          <button
            type="button"
            disabled={submitted}
            onClick={() => {
              sound.playTap();
              setMode('swap');
            }}
            className={`min-h-[48px] rounded-xl px-2 py-1.5 border flex flex-col items-center justify-center transition ${
              mode === 'swap'
                ? 'bg-white/12 border-white/50 text-white'
                : 'bg-white/[0.03] border-white/10 text-slate-400'
            }`}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-bold">
              <ArrowLeftRight className="w-3.5 h-3.5 text-emerald-400" />
              1 Free Swap
            </span>
            <span className="text-[9px] text-slate-400">
              {swapA !== null && swapB !== null ? 'Swap staged' : 'Tap 2 slots'}
            </span>
          </button>

          <button
            type="button"
            disabled={submitted}
            onClick={() => {
              sound.playTap();
              setMode('captain');
            }}
            className={`min-h-[48px] rounded-xl px-2 py-1.5 border flex flex-col items-center justify-center transition ${
              mode === 'captain'
                ? 'bg-amber-500/20 border-amber-400 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.22)]'
                : 'bg-white/[0.03] border-white/10 text-slate-400'
            }`}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-bold">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              Captain
            </span>
            <span className="text-[9px] text-amber-300/90 font-semibold">
              {captainIdx !== null ? SLOTS[captainIdx] : '1.15× Secret'}
            </span>
          </button>

          <button
            type="button"
            disabled={submitted}
            onClick={() => {
              sound.playTap();
              setMode('vice');
            }}
            className={`min-h-[48px] rounded-xl px-2 py-1.5 border flex flex-col items-center justify-center transition ${
              mode === 'vice'
                ? 'bg-emerald-500/20 border-emerald-400 text-emerald-200'
                : 'bg-white/[0.03] border-white/10 text-slate-400'
            }`}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-bold">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              Vice-Capt
            </span>
            <span className="text-[9px] text-emerald-300/90 font-semibold">
              {viceIdx !== null ? SLOTS[viceIdx] : '1.10× Secret'}
            </span>
          </button>
        </div>

        {/* Helper bar */}
        <div className="flex items-center justify-between text-[11px] px-1">
          <span className="text-slate-400 inline-flex items-center gap-1">
            <Lock className="w-3 h-3 text-amber-400" />
            C &amp; VC stay hidden until Showdown
          </span>
          {swapA !== null && swapB !== null && !submitted && (
            <button onClick={handleUndoSwap} className="text-rose-300 font-bold underline">
              Undo swap
            </button>
          )}
        </div>

        {/* 11-Slot Grid */}
        <div className="grid grid-cols-2 gap-1.5 flex-1 content-start">
          {SLOTS.map((slotName, idx) => {
            const card = previewRoster[idx];
            const isC = captainIdx === idx;
            const isVC = viceIdx === idx;
            const isSwapPick = swapSelected === idx || swapA === idx || swapB === idx;
            const roleHint = card ? getRoleHint(card.primaryRole) : null;

            return (
              <button
                key={slotName}
                type="button"
                disabled={submitted}
                onClick={() => handleSlotTap(idx)}
                className={`${idx === 10 ? 'col-span-2' : ''} min-h-[52px] px-2.5 py-1.5 rounded-xl border text-left transition flex items-center justify-between gap-1.5 ${
                  isC
                    ? 'bg-amber-500/20 border-amber-400 shadow-amberGlow'
                    : isVC
                    ? 'bg-emerald-500/18 border-emerald-400'
                    : isSwapPick
                    ? 'bg-sky-500/18 border-sky-400'
                    : 'bg-white/[0.04] border-white/10 hover:border-white/25'
                }`}
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-1">
                    <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400 truncate">
                      {slotName}
                    </span>
                    {isC && (
                      <span className="px-1 py-[1px] rounded bg-amber-400 text-obsidian text-[8px] font-extrabold">
                        C 1.15×
                      </span>
                    )}
                    {isVC && (
                      <span className="px-1 py-[1px] rounded bg-emerald-400 text-obsidian text-[8px] font-extrabold">
                        VC 1.10×
                      </span>
                    )}
                  </div>
                  <div className="font-display text-[15px] font-bold text-white truncate leading-tight">
                    {card ? getShortName(card.name) : '—'}
                  </div>
                  {roleHint && (
                    <div className="text-[9px] text-slate-400 truncate leading-tight">
                      {roleHint.label}
                    </div>
                  )}
                </div>

                {card && (
                  <div className="text-right shrink-0">
                    <div className="font-display text-xs font-bold text-amber-300">
                      {card.country}
                    </div>
                    <div className="text-[8px] uppercase text-slate-500 font-bold">
                      {card.handedness}
                    </div>
                  </div>
                )}
              </button>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="pt-1 pb-2 shrink-0">
          {isResigned ? (
            <div className="w-full min-h-[52px] rounded-2xl glass-panel border-rose-400/35 flex items-center justify-center gap-2 text-rose-300 font-bold text-sm">
              You resigned — waiting for {waitingCount} manager{waitingCount === 1 ? '' : 's'}...
            </div>
          ) : submitted ? (
            <div className="w-full min-h-[52px] rounded-2xl glass-panel border-emerald-400/40 flex items-center justify-center gap-2 text-emerald-300 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              {activeCount <= 2
                ? 'Locked in! Waiting for opponent...'
                : `Locked in! Waiting for ${waitingCount} manager${waitingCount === 1 ? '' : 's'}...`}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleLockIn}
              className="w-full min-h-[52px] rounded-2xl amber-btn font-display text-2xl font-extrabold tracking-wider uppercase"
            >
              Lock In XI &amp; Reveal
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
