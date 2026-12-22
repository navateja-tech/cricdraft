import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeftRight, Crown, Shield, CheckCircle2, Lock, Flag, Users } from 'lucide-react';
import { SLOTS, SLOT_ACCENT, getRoleHint, getShortName, SPRING_CONFIG } from '../utils/constants';
import AudioControls from './AudioControls';

export default function TacticalPhaseScreen({
  roomState,
  socketId,
  onStageTactical,
  onSubmitTactical,
  onRequestResign,
  onOpenTeams,
  onLeaveRoom,
  showToast,
  sound
}) {
  const me = roomState.players.find((p) => p.id === socketId) || roomState.players[0];
  const isResigned = Boolean(me?.resigned);
  const enableSwap = roomState.settings.enableSwap !== false;
  const waitingCount = roomState.players.filter((p) => !p.resigned && !p.tacticalDone).length;
  const activeCount = roomState.players.filter((p) => !p.resigned).length;

  // Keep an immutable snapshot of the drafted roster from when Tactical Phase started
  // so client preview and Undo never drift when the server emits live updates.
  const baseRosterRef = useRef(me?.roster ? [...me.roster] : []);

  const [mode, setMode] = useState(enableSwap ? 'swap' : 'captain'); // 'swap' | 'captain' | 'vice'
  const [swapA, setSwapA] = useState(null);
  const [swapB, setSwapB] = useState(null);
  const [swapSelected, setSwapSelected] = useState(null);
  const [captainIdx, setCaptainIdx] = useState(null);
  const [viceIdx, setViceIdx] = useState(null);
  const [remainingMs, setRemainingMs] = useState(25000);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!enableSwap && mode === 'swap') {
      setMode('captain');
    }
  }, [enableSwap, mode]);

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

  const previewRoster = useMemo(() => {
    const base = [...baseRosterRef.current];
    if (enableSwap && swapA !== null && swapB !== null && swapA !== swapB) {
      const tmp = base[swapA];
      base[swapA] = base[swapB];
      base[swapB] = tmp;
    }
    return base;
  }, [enableSwap, swapA, swapB]);

  const syncToServer = (next) => {
    if (typeof onStageTactical !== 'function') return;
    onStageTactical({
      swapA: enableSwap ? next.swapA : null,
      swapB: enableSwap ? next.swapB : null,
      captainIndex: next.captainIndex,
      viceCaptainIndex: next.viceCaptainIndex
    });
  };

  const timerPct = Math.max(0, Math.min(100, (remainingMs / 25000) * 100));
  const timerSec = Math.ceil(remainingMs / 1000);
  const timerDanger = timerSec <= 6;

  const swapFollowIdx = (idx, a, b) => {
    if (idx === a) return b;
    if (idx === b) return a;
    return idx;
  };

  const handleSlotTap = (idx) => {
    if (submitted) return;
    sound.playTap();

    if (mode === 'swap' && enableSwap) {
      // If a swap is already staged, start a fresh swap selection cleanly
      if (swapA !== null && swapB !== null) {
        const nextC = swapFollowIdx(captainIdx, swapA, swapB);
        const nextVC = swapFollowIdx(viceIdx, swapA, swapB);
        setSwapA(null);
        setSwapB(null);
        setCaptainIdx(nextC);
        setViceIdx(nextVC);
        setSwapSelected(idx);
        syncToServer({ swapA: null, swapB: null, captainIndex: nextC, viceCaptainIndex: nextVC });
        return;
      }

      if (swapSelected === null) {
        setSwapSelected(idx);
      } else if (swapSelected === idx) {
        setSwapSelected(null);
      } else {
        const a = swapSelected;
        const b = idx;
        const nextC = swapFollowIdx(captainIdx, a, b);
        const nextVC = swapFollowIdx(viceIdx, a, b);
        setSwapA(a);
        setSwapB(b);
        setCaptainIdx(nextC);
        setViceIdx(nextVC);
        setSwapSelected(null);
        sound.playLock();
        syncToServer({ swapA: a, swapB: b, captainIndex: nextC, viceCaptainIndex: nextVC });
        showToast(
          `Swapped ${getShortName(baseRosterRef.current[a]?.name || '')} ↔ ${getShortName(baseRosterRef.current[b]?.name || '')}`,
          'emerald'
        );
        // Auto-advance to Captain so the player's next tap doesn't accidentally undo their swap
        if (nextC === null) setMode('captain');
        else if (nextVC === null) setMode('vice');
      }
      return;
    }

    if (mode === 'captain') {
      const nextVC = viceIdx === idx ? null : viceIdx;
      setCaptainIdx(idx);
      setViceIdx(nextVC);
      sound.playLock();
      syncToServer({ swapA, swapB, captainIndex: idx, viceCaptainIndex: nextVC });
      if (nextVC === null) setMode('vice');
      return;
    }

    if (mode === 'vice') {
      if (captainIdx === idx) {
        showToast('Captain & Vice-Captain must be different slots', 'rose');
        return;
      }
      setViceIdx(idx);
      sound.playLock();
      syncToServer({ swapA, swapB, captainIndex: captainIdx, viceCaptainIndex: idx });
    }
  };

  const handleUndoSwap = () => {
    if (submitted) return;
    sound.playPass();
    const nextC = swapA !== null && swapB !== null ? swapFollowIdx(captainIdx, swapA, swapB) : captainIdx;
    const nextVC = swapA !== null && swapB !== null ? swapFollowIdx(viceIdx, swapA, swapB) : viceIdx;
    setSwapA(null);
    setSwapB(null);
    setSwapSelected(null);
    setCaptainIdx(nextC);
    setViceIdx(nextVC);
    syncToServer({ swapA: null, swapB: null, captainIndex: nextC, viceCaptainIndex: nextVC });
    setMode('swap');
  };

  const handleLockIn = async () => {
    if (submitted) return;
    sound.playLock();
    setSubmitted(true);
    const res = await onSubmitTactical({
      swapA: enableSwap ? swapA : null,
      swapB: enableSwap ? swapB : null,
      captainIndex: captainIdx,
      viceCaptainIndex: viceIdx
    });
    if (!res?.ok) {
      setSubmitted(false);
      showToast(res?.error || 'Could not lock tactics', 'rose');
    }
  };

  const hasSwap = enableSwap && swapA !== null && swapB !== null;

  return (
    <div className="min-h-[100dvh] flex flex-col relative">
      {/* Subtle top stadium glow */}
      <div className="absolute inset-x-0 top-0 h-44 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.12),transparent_65%)]" />

      {/* Top 25s Timer Bar */}
      <div className="w-full h-[4px] bg-white/[0.06] overflow-hidden shrink-0 relative z-10">
        <div
          className={`h-full transition-[width] duration-100 ease-linear ${
            timerDanger
              ? 'bg-gradient-to-r from-rose-500 to-rose-400 shadow-[0_0_10px_#F43F5E]'
              : 'bg-gradient-to-r from-amber-500 to-amber-300 shadow-[0_0_10px_#F59E0B]'
          }`}
          style={{ width: `${timerPct}%` }}
        />
      </div>

      <div className="flex-1 flex flex-col px-3.5 py-3 pb-4 gap-3 relative z-10">
        {/* Header — 2 balanced rows so timer & title NEVER overlap on 375–430px screens */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_CONFIG}
          className="space-y-1.5"
        >
          <div className="flex items-center justify-between gap-2">
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-amber-300 truncate">
              Tactical Intermission
            </span>

            <div className="flex items-center gap-1.5 shrink-0">
              <span
                className={`h-8 px-2.5 rounded-full bg-[#111722] border border-white/[0.09] inline-flex items-center font-display text-base font-extrabold tabular-nums leading-none ${
                  timerDanger ? 'text-rose-400 border-rose-400/40' : 'text-amber-300'
                }`}
              >
                {timerSec}s
              </span>
              <button
                type="button"
                onClick={onOpenTeams}
                aria-label="View Squads"
                title="View Squads"
                className="h-8 px-2.5 rounded-full bg-[#111722] border border-white/[0.09] flex items-center gap-1 text-[11px] font-bold text-white hover:border-amber-400/50 active:scale-95 transition"
              >
                <Users className="w-3.5 h-3.5 text-amber-400" />
                <span className="tabular-nums">{roomState.players.length}</span>
              </button>
              <AudioControls audio={sound} variant="surface" />
              <button
                type="button"
                onClick={isResigned ? onLeaveRoom : onRequestResign}
                aria-label={isResigned ? 'Leave Match' : 'Resign Match'}
                title={isResigned ? 'Leave Match' : 'Resign Match'}
                className="w-8 h-8 rounded-full bg-[#111722] border border-white/[0.09] flex items-center justify-center text-rose-400/90 hover:text-rose-300 hover:border-rose-500/45 active:scale-95 transition"
              >
                <Flag className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>

          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-display text-[28px] font-extrabold uppercase gold-metallic-text leading-none">
              Final Adjustments
            </h2>
            <span className="text-[10px] text-slate-400 font-medium whitespace-nowrap">
              Ratings hidden
            </span>
          </div>
        </motion.div>

        {/* Action Mode Segmented Bar (3 tabs if swap enabled, 2 tabs if disabled) */}
        <div className={`grid ${enableSwap ? 'grid-cols-3' : 'grid-cols-2'} gap-1.5 p-1 rounded-2xl hero-panel`}>
          {enableSwap && (
            <button
              type="button"
              disabled={submitted}
              onClick={() => {
                sound.playTap();
                setMode('swap');
              }}
              className={`min-h-[48px] rounded-xl px-2 py-1.5 flex flex-col items-center justify-center transition active:scale-[0.97] ${
                mode === 'swap'
                  ? 'bg-sky-500/18 ring-1 ring-sky-400/70 text-white shadow-[0_0_16px_rgba(56,189,248,0.16)]'
                  : 'text-slate-400 hover:text-white'
              }`}
            >
              <span className="inline-flex items-center gap-1 text-[11px] font-bold">
                <ArrowLeftRight className="w-3.5 h-3.5 text-sky-400" />
                1 Swap
              </span>
              <span className={`text-[9px] font-semibold ${hasSwap ? 'text-sky-300' : 'text-slate-300/80'}`}>
                {hasSwap ? 'Swapped ✓' : swapSelected !== null ? 'Pick 2nd slot' : 'Tap 2 slots'}
              </span>
            </button>
          )}

          <button
            type="button"
            disabled={submitted}
            onClick={() => {
              sound.playTap();
              setMode('captain');
            }}
            className={`min-h-[48px] rounded-xl px-2 py-1.5 flex flex-col items-center justify-center transition active:scale-[0.97] ${
              mode === 'captain'
                ? 'bg-amber-500/20 ring-1 ring-amber-400/80 text-amber-200 shadow-[0_0_16px_rgba(245,158,11,0.2)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-bold">
              <Crown className="w-3.5 h-3.5 text-amber-400" />
              Captain
            </span>
            <span className="text-[9px] text-amber-300/90 font-semibold truncate max-w-full">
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
            className={`min-h-[48px] rounded-xl px-2 py-1.5 flex flex-col items-center justify-center transition active:scale-[0.97] ${
              mode === 'vice'
                ? 'bg-emerald-500/18 ring-1 ring-emerald-400/75 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.18)]'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            <span className="inline-flex items-center gap-1 text-[11px] font-bold">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              Vice-Capt
            </span>
            <span className="text-[9px] text-emerald-300/90 font-semibold truncate max-w-full">
              {viceIdx !== null ? SLOTS[viceIdx] : '1.10× Secret'}
            </span>
          </button>
        </div>

        {/* Helper / Swap Summary Strip */}
        <div className="flex items-center justify-between text-[10.5px] px-1 gap-2">
          {hasSwap ? (
            <span className="text-sky-300 font-semibold inline-flex items-center gap-1.5 truncate">
              <ArrowLeftRight className="w-3 h-3 shrink-0" />
              <span className="truncate">
                {getShortName(previewRoster[swapA]?.name || '')} ↔ {getShortName(previewRoster[swapB]?.name || '')}
              </span>
            </span>
          ) : (
            <span className="text-slate-400 inline-flex items-center gap-1.5 truncate">
              <Lock className="w-3 h-3 text-amber-400 shrink-0" />
              {enableSwap
                ? 'C & VC stay hidden until Showdown'
                : 'Swap disabled by host • Pick C & VC'}
            </span>
          )}
          {hasSwap && !submitted && (
            <button
              type="button"
              onClick={handleUndoSwap}
              className="text-rose-300 font-bold hover:text-rose-200 underline shrink-0"
            >
              Undo swap
            </button>
          )}
        </div>

        {/* Official Lineup Sheet (matches Draft screen!) */}
        <div className="hero-panel rounded-2xl overflow-hidden divide-y divide-white/[0.055] flex-1">
          {SLOTS.map((slotName, idx) => {
            const card = previewRoster[idx];
            const isC = captainIdx === idx;
            const isVC = viceIdx === idx;
            const isSwapPending = swapSelected === idx;
            const isSwappedSlot = hasSwap && (swapA === idx || swapB === idx);
            const roleHint = card ? getRoleHint(card.primaryRole) : null;

            return (
              <motion.button
                key={slotName}
                type="button"
                disabled={submitted}
                whileTap={submitted ? undefined : { scale: 0.99 }}
                onClick={() => handleSlotTap(idx)}
                className={`w-full min-h-[44px] px-3 py-1.5 text-left transition flex items-center justify-between gap-2 ${
                  isC
                    ? 'bg-amber-500/18 ring-1 ring-inset ring-amber-400/80'
                    : isVC
                    ? 'bg-emerald-500/16 ring-1 ring-inset ring-emerald-400/75'
                    : isSwapPending || isSwappedSlot
                    ? 'bg-sky-500/16 ring-1 ring-inset ring-sky-400/75'
                    : 'bg-transparent hover:bg-white/[0.04]'
                }`}
              >
                {/* Left: Position Number + Role Accent Dot + Unclipped Slot Name */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <span className="font-display text-[12px] font-bold text-slate-500 tabular-nums w-4 text-right shrink-0">
                    {String(idx + 1).padStart(2, '0')}
                  </span>
                  <span className={`w-1.5 h-1.5 rounded-full shrink-0 ${card ? SLOT_ACCENT[idx] : 'bg-white/15'}`} />
                  <span className="text-[9.5px] font-semibold uppercase tracking-[0.05em] text-slate-300 whitespace-nowrap">
                    {slotName}
                  </span>
                </div>

                {/* Right: Non-overlapping Badges + Assigned Player + Role hint */}
                <div className="flex items-center gap-1.5 min-w-0 flex-1 justify-end">
                  <div className="min-w-0 text-right">
                    <div className="flex items-center justify-end gap-1 min-w-0">
                      {isSwappedSlot && (
                        <span className="px-1 py-[2px] rounded bg-sky-400/20 text-sky-200 inline-flex items-center shrink-0">
                          <ArrowLeftRight className="w-2.5 h-2.5" />
                        </span>
                      )}
                      {isC && (
                        <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase shrink-0 leading-none tabular-nums">
                          C 1.15×
                        </span>
                      )}
                      {isVC && (
                        <span className="px-1.5 py-[1px] rounded bg-emerald-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase shrink-0 leading-none tabular-nums">
                          VC 1.10×
                        </span>
                      )}
                      <span className="font-display text-[15px] font-extrabold uppercase tracking-wide text-white truncate leading-none">
                        {card ? getShortName(card.name) : '—'}
                      </span>
                    </div>
                    {roleHint && (
                      <div className="text-[8.5px] text-slate-400 truncate leading-none mt-0.5">
                        {roleHint.label}
                      </div>
                    )}
                  </div>
                  {card?.countryImageUrl ? (
                    <img
                      src={card.countryImageUrl}
                      alt={card.country}
                      referrerPolicy="no-referrer"
                      className="w-3.5 h-2.5 rounded-[1px] object-cover shrink-0 opacity-90"
                    />
                  ) : card ? (
                    <span className="font-display text-[10px] font-bold text-amber-300/85 shrink-0 w-5 text-center">
                      {card.country}
                    </span>
                  ) : null}
                </div>
              </motion.button>
            );
          })}
        </div>

        {/* Bottom CTA */}
        <div className="pt-1 mt-auto shrink-0">
          {isResigned ? (
            <div className="w-full min-h-[54px] rounded-2xl hero-panel ring-1 ring-rose-400/35 flex items-center justify-center gap-2 text-rose-300 font-bold text-sm">
              You resigned — waiting for {waitingCount} manager{waitingCount === 1 ? '' : 's'}...
            </div>
          ) : submitted ? (
            <div className="w-full min-h-[54px] rounded-2xl hero-panel ring-1 ring-emerald-400/40 flex items-center justify-center gap-2 text-emerald-300 font-bold text-sm">
              <CheckCircle2 className="w-4 h-4" />
              {activeCount <= 2
                ? 'Locked in! Waiting for opponent...'
                : `Locked in! Waiting for ${waitingCount} manager${waitingCount === 1 ? '' : 's'}...`}
            </div>
          ) : (
            <button
              type="button"
              onClick={handleLockIn}
              className="w-full min-h-[56px] rounded-2xl gold-metallic-btn font-display text-2xl font-extrabold tracking-wider uppercase"
            >
              Lock In XI &amp; Reveal
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
