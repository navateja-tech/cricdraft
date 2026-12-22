import React, { useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowLeftRight,
  CheckCircle2,
  EyeOff,
  Flag,
  Timer
} from 'lucide-react';
import { SLOTS, getInitials, getShortName, SPRING_CONFIG } from '../utils/constants';
import AudioControls from './AudioControls';

const SLOT_CODES = ['OP1', 'OP2', 'TOP', 'MID', 'FIN', 'WK', 'AR1', 'AR2', 'FB1', 'FB2', 'SPN'];

const GRID_SECTIONS = [
  { title: 'TOP ORDER', indices: [0, 1, 2], cols: 3 },
  { title: 'MIDDLE & KEEPER', indices: [3, 5, 4], cols: 3 },
  { title: 'ALL-ROUNDERS', indices: [6, 7], cols: 2 },
  { title: 'BOWLING ATTACK', indices: [8, 9, 10], cols: 3 }
];

function CircularPlayerAvatar({ player, isC, isVC }) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [player?.imageUrl]);

  const showImg = Boolean(player?.imageUrl && !failed);
  const ringClass = isC
    ? 'ring-2 ring-[#F5B942] shadow-[0_0_12px_rgba(245,185,66,0.3)]'
    : isVC
    ? 'ring-2 ring-[#10B981] shadow-[0_0_12px_rgba(16,185,129,0.28)]'
    : 'ring-1 ring-white/[0.12]';

  return (
    <div className="relative mx-auto w-[54px] h-[54px]">
      <div
        className={`w-full h-full rounded-full overflow-hidden bg-[#1F2733] flex items-center justify-center ${ringClass}`}
      >
        {showImg ? (
          <img
            src={player.imageUrl}
            alt={player.name}
            loading="lazy"
            decoding="async"
            referrerPolicy="no-referrer"
            onError={() => setFailed(true)}
            className="w-full h-full object-cover object-top"
          />
        ) : (
          <span className="font-display text-lg font-extrabold tracking-wide text-slate-300 leading-none">
            {getInitials(player?.name || '?')}
          </span>
        )}
      </div>

      {isC && (
        <span className="absolute -bottom-0.5 -right-0.5 px-1.5 py-[2px] rounded-full bg-[#F5B942] text-[#141006] text-[8px] font-extrabold uppercase leading-none shadow-md ring-2 ring-[#141A22]">
          C
        </span>
      )}
      {isVC && (
        <span className="absolute -bottom-0.5 -right-0.5 px-1.5 py-[2px] rounded-full bg-[#10B981] text-[#051B14] text-[8px] font-extrabold uppercase leading-none shadow-md ring-2 ring-[#141A22]">
          VC
        </span>
      )}
    </div>
  );
}

export default function TacticalPhaseScreen({
  roomState,
  socketId,
  onStageTactical,
  onSubmitTactical,
  onRequestResign,
  onLeaveRoom,
  showToast,
  sound
}) {
  const me = roomState.players.find((p) => p.id === socketId) || roomState.players[0];
  const isResigned = Boolean(me?.resigned);
  const enableSwap = roomState.settings.enableSwap !== false;
  const waitingCount = roomState.players.filter((p) => !p.resigned && !p.tacticalDone).length;
  const activeCount = roomState.players.filter((p) => !p.resigned).length;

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
  const actionsLeft =
    (enableSwap && !hasSwap ? 1 : 0) +
    (captainIdx === null ? 1 : 0) +
    (viceIdx === null ? 1 : 0);

  const renderCard = (idx) => {
    const card = previewRoster[idx];
    const isC = captainIdx === idx;
    const isVC = viceIdx === idx;
    const isSwapPending = swapSelected === idx;
    const isSwappedSlot = hasSwap && (swapA === idx || swapB === idx);
    const slotCode = SLOT_CODES[idx] || `S${idx + 1}`;
    const numLabel = String(idx + 1).padStart(2, '0');

    return (
      <motion.button
        key={SLOTS[idx]}
        type="button"
        disabled={submitted}
        whileTap={submitted ? undefined : { scale: 0.96 }}
        onClick={() => handleSlotTap(idx)}
        className={`relative rounded-[12px] bg-[#141A22] px-2 pt-2 pb-2.5 flex flex-col items-center justify-between min-h-[124px] text-center transition ${
          isC
            ? 'border border-[#F5B942]/65 bg-[#191A1D] shadow-[0_0_16px_rgba(245,185,66,0.14)]'
            : isVC
            ? 'border border-[#10B981]/60 bg-[#121D1D] shadow-[0_0_16px_rgba(16,185,129,0.12)]'
            : isSwapPending
            ? 'border border-sky-400/80 bg-[#131D2A] shadow-[0_0_14px_rgba(56,189,248,0.2)]'
            : isSwappedSlot
            ? 'border border-white/[0.16] bg-[#161D28]'
            : 'border border-white/[0.06] hover:border-white/[0.14]'
        }`}
      >
        {/* Top Metadata Row: Slot Number + Multiplier / Swap Icon */}
        <div className="w-full flex items-center justify-between min-h-[14px] mb-1">
          <span className="text-[10px] font-bold text-slate-400 tabular-nums leading-none">
            {numLabel}
          </span>
          {isC ? (
            <span className="text-[10px] font-extrabold text-[#F5B942] tabular-nums leading-none">
              1.15×
            </span>
          ) : isVC ? (
            <span className="text-[10px] font-extrabold text-[#10B981] tabular-nums leading-none">
              1.10×
            </span>
          ) : isSwappedSlot || isSwapPending ? (
            <ArrowLeftRight
              className={`w-3 h-3 leading-none ${isSwapPending ? 'text-sky-300' : 'text-slate-300'}`}
            />
          ) : null}
        </div>

        {/* Center Circular Player Photo Avatar */}
        <div className="my-0.5">
          <CircularPlayerAvatar player={card} isC={isC} isVC={isVC} />
        </div>

        {/* Bottom Player Name + Sub-Role */}
        <div className="w-full mt-1.5 min-w-0">
          <div className="font-display text-[13.5px] font-extrabold uppercase tracking-[0.02em] text-white leading-[1.05] truncate">
            {card ? getShortName(card.name) : '—'}
          </div>
          <div className="text-[9px] font-semibold uppercase tracking-[0.06em] text-slate-400 mt-0.5 leading-none truncate">
            {slotCode} • {card?.country || '—'}
          </div>
        </div>
      </motion.button>
    );
  };

  return (
    <div className="min-h-[100dvh] flex flex-col bg-[#0B0E14] px-3.5 py-3 pb-5 gap-3">
      {/* 1. Header & Status Bar */}
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_CONFIG}
        className="space-y-1.5"
      >
        <div className="flex items-start justify-between gap-2">
          <div className="min-w-0">
            <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 leading-none">
              Tactical Intermission
            </div>
            <h2 className="font-display text-[30px] font-extrabold uppercase tracking-wide text-white leading-none mt-1">
              Final Adjustments
            </h2>
          </div>

          <div className="flex items-center gap-1.5 shrink-0 pt-0.5">
            {/* Compact Amber Timer Pill */}
            <div
              className={`h-9 px-3 rounded-full bg-[#11161F] border inline-flex items-center gap-1.5 tabular-nums ${
                timerDanger
                  ? 'border-rose-400/70 text-rose-300'
                  : 'border-[#F5B942]/45 text-[#F5B942]'
              }`}
            >
              <Timer className="w-3.5 h-3.5 shrink-0" />
              <span className="font-display text-[17px] font-extrabold leading-none">
                {timerSec}s
              </span>
            </div>

            <AudioControls audio={sound} variant="surface" />

            <button
              type="button"
              onClick={isResigned ? onLeaveRoom : onRequestResign}
              aria-label={isResigned ? 'Leave Match' : 'Resign Match'}
              title={isResigned ? 'Leave Match' : 'Resign Match'}
              className="w-9 h-9 rounded-full bg-[#141A22] border border-white/[0.08] flex items-center justify-center text-slate-300 hover:text-rose-300 hover:border-rose-400/45 active:scale-95 transition"
            >
              <Flag className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        {/* Sub-Header Status Row */}
        <div className="flex items-center justify-between text-[11px] text-slate-400 pt-0.5">
          <span className="inline-flex items-center gap-1.5 min-w-0 truncate">
            <EyeOff className="w-3.5 h-3.5 shrink-0 text-slate-400" />
            <span className="truncate">Ratings hidden until lock-in</span>
          </span>
          <span className="font-semibold text-slate-300 tabular-nums shrink-0 pl-2">
            {actionsLeft === 0 ? 'All set' : `${actionsLeft} left`}
          </span>
        </div>
      </motion.div>

      {/* 2. Upper Unified 3-Column Swap & Roles Summary Card */}
      <div className="space-y-2">
        <div className={`rounded-xl bg-[#0F141D] border border-white/[0.08] p-1 grid ${enableSwap ? 'grid-cols-3' : 'grid-cols-2'} gap-0.5 overflow-hidden`}>
          {enableSwap && (
            <button
              type="button"
              disabled={submitted}
              onClick={() => {
                sound.playTap();
                setMode('swap');
              }}
              className={`min-h-[52px] rounded-[9px] px-2 py-1.5 flex flex-col items-center justify-center transition ${
                mode === 'swap'
                  ? 'bg-[#1B222E] ring-1 ring-inset ring-white/[0.14]'
                  : 'hover:bg-white/[0.03]'
              }`}
            >
              <span className="text-[12px] font-bold text-white leading-tight">1 Swap</span>
              <span className="text-[10.5px] font-medium text-slate-400 leading-tight mt-0.5 truncate max-w-full">
                {hasSwap ? 'Swapped' : swapSelected !== null ? 'Pick 2nd' : 'Tap 2'}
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
            className={`min-h-[52px] rounded-[9px] px-2 py-1.5 flex flex-col items-center justify-center transition ${
              mode === 'captain'
                ? 'bg-[#1B222E] ring-1 ring-inset ring-white/[0.14]'
                : 'hover:bg-white/[0.03]'
            }`}
          >
            <span className="text-[12px] font-bold text-white leading-tight">Captain</span>
            <span className="text-[10.5px] font-semibold text-[#F5B942] leading-tight mt-0.5 truncate max-w-full">
              {captainIdx !== null ? SLOTS[captainIdx] : 'Pick C'}
            </span>
          </button>

          <button
            type="button"
            disabled={submitted}
            onClick={() => {
              sound.playTap();
              setMode('vice');
            }}
            className={`min-h-[52px] rounded-[9px] px-2 py-1.5 flex flex-col items-center justify-center transition ${
              mode === 'vice'
                ? 'bg-[#1B222E] ring-1 ring-inset ring-white/[0.14]'
                : 'hover:bg-white/[0.03]'
            }`}
          >
            <span className="text-[12px] font-bold text-white leading-tight">Vice-Capt</span>
            <span className="text-[10.5px] font-semibold text-[#10B981] leading-tight mt-0.5 truncate max-w-full">
              {viceIdx !== null ? SLOTS[viceIdx] : 'Pick VC'}
            </span>
          </button>
        </div>

        {/* Swap Log Bar */}
        {hasSwap ? (
          <div className="rounded-xl bg-[#111722] border border-white/[0.06] px-3 py-2 flex items-center justify-between gap-2 text-[11.5px]">
            <span className="inline-flex items-center gap-2 text-slate-200 font-semibold min-w-0 truncate">
              <ArrowLeftRight className="w-3.5 h-3.5 text-slate-400 shrink-0" />
              <span className="truncate">
                {getShortName(previewRoster[swapA]?.name || '')} ↔{' '}
                {getShortName(previewRoster[swapB]?.name || '')}
              </span>
            </span>
            {!submitted && (
              <button
                type="button"
                onClick={handleUndoSwap}
                className="text-slate-400 hover:text-rose-300 font-semibold shrink-0 transition"
              >
                Undo swap
              </button>
            )}
          </div>
        ) : (
          <div className="rounded-xl bg-[#111722] border border-white/[0.05] px-3 py-2 flex items-center justify-between gap-2 text-[11px] text-slate-400">
            <span className="inline-flex items-center gap-1.5 truncate">
              <ArrowLeftRight className="w-3 h-3 text-slate-500 shrink-0" />
              {enableSwap
                ? mode === 'swap'
                  ? 'Tap any 2 player cards to swap their slots'
                  : mode === 'captain'
                  ? 'Tap a card to assign Captain (1.15×)'
                  : 'Tap a card to assign Vice-Captain (1.10×)'
                : mode === 'captain'
                ? 'Swap disabled • Tap a card for Captain (1.15×)'
                : 'Swap disabled • Tap a card for Vice-Captain (1.10×)'}
            </span>
          </div>
        )}
      </div>

      {/* 3. Categorized Card-Grid Squad Layout */}
      <div className="space-y-3.5 flex-1">
        {GRID_SECTIONS.map((section) => (
          <div key={section.title} className="space-y-2">
            {/* Section Header + Thin Dividing Rule */}
            <div className="flex items-center gap-2.5">
              <span className="text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-400 whitespace-nowrap">
                {section.title}
              </span>
              <div className="h-[1px] flex-1 bg-white/[0.08]" />
            </div>

            {section.cols === 2 ? (
              <div className="grid grid-cols-2 gap-2.5 max-w-[68%] mx-auto">
                {section.indices.map(renderCard)}
              </div>
            ) : (
              <div className="grid grid-cols-3 gap-2.5">
                {section.indices.map(renderCard)}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* 4. Bottom Primary CTA */}
      <div className="pt-1.5 mt-auto shrink-0">
        {isResigned ? (
          <div className="w-full min-h-[54px] rounded-2xl bg-[#141A22] border border-rose-400/35 flex items-center justify-center gap-2 text-rose-300 font-bold text-sm">
            You resigned — waiting for {waitingCount} manager{waitingCount === 1 ? '' : 's'}...
          </div>
        ) : submitted ? (
          <div className="w-full min-h-[54px] rounded-2xl bg-[#141A22] border border-emerald-400/40 flex items-center justify-center gap-2 text-emerald-300 font-bold text-sm">
            <CheckCircle2 className="w-4 h-4" />
            {activeCount <= 2
              ? 'Locked in! Waiting for opponent...'
              : `Locked in! Waiting for ${waitingCount} manager${waitingCount === 1 ? '' : 's'}...`}
          </div>
        ) : (
          <button
            type="button"
            onClick={handleLockIn}
            className="w-full min-h-[56px] rounded-2xl bg-gradient-to-b from-[#F5B942] to-[#F0B53B] hover:brightness-105 active:scale-[0.985] text-[#141006] font-display text-[22px] font-extrabold tracking-[0.06em] uppercase shadow-[0_10px_28px_rgba(245,185,66,0.28)] transition"
          >
            Lock In XI &amp; Reveal
          </button>
        )}
      </div>
    </div>
  );
}
