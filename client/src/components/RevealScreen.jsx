import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Zap,
  Trophy,
  RotateCcw,
  Share2,
  Crown,
  Shield,
  Flame,
  AlertTriangle,
  Volume2,
  VolumeX,
  Flag,
  LogOut,
  Users
} from 'lucide-react';
import MomentumBoostBar from './MomentumBoostBar';
import ResultCardModal from './ResultCardModal';
import EmojiReactions from './EmojiReactions';
import AnimatedScore from './AnimatedScore';
import PlayerAvatar from './PlayerAvatar';
import { COUNTRY_META, getRoleHint, getShortName, SPRING_CONFIG } from '../utils/constants';

const BAR_COLORS = [
  'from-amber-500 to-yellow-300',
  'from-emerald-400 to-emerald-500',
  'from-sky-400 to-cyan-400',
  'from-rose-400 to-orange-400',
  'from-lime-400 to-emerald-400',
  'from-yellow-300 to-amber-400'
];

export default function RevealScreen({
  roomState,
  revealState,
  socketId,
  emojis,
  onSpendMomentum,
  onSendEmoji,
  onRematch,
  onRequestResign,
  onOpenTeams,
  onLeaveRoom,
  showToast,
  muted,
  onToggleMute,
  sound
}) {
  const [showShareModal, setShowShareModal] = useState(false);
  const lastSoundKeyRef = useRef('');

  const players = roomState.players || [];
  const isMulti = players.length > 2;
  const myIndex = players.findIndex((p) => p.id === socketId);
  const isResigned = Boolean(players[myIndex]?.resigned);
  const isFinished = roomState.status === 'RESULTS' || revealState?.phase === 'FINISHED';

  const wins = revealState?.wins || players.map(() => 0);
  const totals = revealState?.totals || players.map(() => 0);
  const banks = revealState?.momentumBanks || players.map(() => 0);
  const winProbP0 = revealState?.winProbabilityP0 ?? 50;
  const winProbabilities = revealState?.winProbabilities || [];
  const standings =
    revealState?.standings ||
    players.map((p, idx) => ({
      playerIndex: idx,
      name: p.name,
      wins: wins[idx] || 0,
      total: totals[idx] || 0,
      momentumBank: banks[idx] || 0,
      resigned: Boolean(p.resigned)
    }));

  const active = revealState?.activeMatchup || null;
  const slotResults = revealState?.slotResults || [];
  const phase = revealState?.phase || 'INTRO';
  const isWorstXI = revealState?.isWorstXI || roomState.settings.gameMode === 'Worst XI';
  const awards = revealState?.awards || {};
  const overallWinnerIdx = revealState?.overallWinnerIndex ?? -1;

  // Sound cues on slot transitions
  useEffect(() => {
    if (!revealState) return;
    const key = `${phase}-${revealState.currentSlotIndex}-${active?.boosts?.join(',') || ''}`;
    if (key === lastSoundKeyRef.current) return;
    lastSoundKeyRef.current = key;

    if (phase === 'BASE_REVEAL') sound.playTap();
    else if (phase === 'CLUTCH' || phase === 'COUNTER') sound.playBoost();
    else if (phase === 'SLOT_RESULT' && active) {
      if (active.winnerIndex === myIndex) sound.playWin();
      else if (active.winnerIndex !== -1) sound.playLose();
    } else if (phase === 'FINISHED') {
      if (overallWinnerIdx === myIndex) sound.playWin();
      else sound.playLose();
    }
  }, [revealState, phase, active, myIndex, overallWinnerIdx, sound]);

  const handleSpend = async (amount) => {
    if (!active) return;
    sound.playBoost();
    const res = await onSpendMomentum(active.slotIndex, amount);
    if (!res?.ok) showToast(res?.error || 'Could not apply boost', 'rose');
  };

  const handleSkip = async () => {
    if (!active) return;
    sound.playTap();
    await onSpendMomentum(active.slotIndex, 0);
  };

  const handleRematch = async () => {
    sound.playLock();
    await onRematch();
  };

  // Compute deficit against current leader for Clutch Window helper
  let deficit = 0;
  if (active && (phase === 'CLUTCH' || phase === 'COUNTER')) {
    const elig = active.eligibleBoosterIndex;
    if (elig !== null) {
      const activeScores = players
        .map((p, idx) => ({ idx, score: active.finalScore[idx] ?? 0, resigned: Boolean(p.resigned) }))
        .filter((e) => !e.resigned && e.idx !== elig)
        .map((e) => e.score);
      if (activeScores.length > 0) {
        const target = isWorstXI ? Math.min(...activeScores) : Math.max(...activeScores);
        deficit = isWorstXI
          ? Math.max(0, (active.finalScore[elig] ?? 0) - target)
          : Math.max(0, target - (active.finalScore[elig] ?? 0));
      }
    }
  }

  const activeQuips = active?.quips?.filter(Boolean) || [];

  return (
    <div className="min-h-[100dvh] flex flex-col px-3.5 py-3 pb-4 gap-3">
      {/* Header + Resign/Leave + Mute */}
      <div className="flex items-center justify-between">
        <div>
          <span className="font-display text-2xl font-extrabold amber-text leading-none uppercase">
            {isFinished ? 'Final Verdict' : isMulti ? `${players.length}P Showdown` : 'Live Showdown'}
          </span>
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-wider">
            {roomState.settings.format} • {roomState.settings.pitchCondition}
            {isWorstXI ? ' • Worst XI' : ''}
          </div>
        </div>
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={onOpenTeams}
            aria-label="View Squads"
            title="View Squads"
            className="h-9 px-2.5 rounded-full surface-card flex items-center gap-1 text-[11px] font-bold text-white ring-1 ring-white/[0.08] hover:ring-amber-400/60 active:scale-95 transition"
          >
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Squads</span>
          </button>
          {isFinished || isResigned ? (
            <button
              onClick={onLeaveRoom}
              aria-label="Leave Room"
              title="Leave Room"
              className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-300 hover:text-rose-300 active:scale-95 transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={onRequestResign}
              aria-label="Resign Match"
              title="Resign Match"
              className="h-9 px-2.5 rounded-full surface-card flex items-center gap-1 text-[11px] font-bold text-rose-400 hover:text-rose-300 hover:ring-1 hover:ring-rose-500/45 active:scale-95 transition"
            >
              <Flag className="w-3.5 h-3.5" />
              Resign
            </button>
          )}
          <button
            onClick={onToggleMute}
            aria-label="Toggle Sound"
            className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-300 hover:text-white"
          >
            {muted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Live Win-Probability Meter (2P tug-of-war OR 3–6P ranked leaderboard) */}
      {isMulti ? (
        <div className="surface-card rounded-2xl p-3 space-y-2">
          {/* Proportional multi-player bar */}
          <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden flex">
            {players.map((p, idx) => (
              <motion.div
                key={p.id}
                animate={{ width: `${winProbabilities[idx] || 0}%` }}
                transition={SPRING_CONFIG}
                className={`h-full bg-gradient-to-r ${BAR_COLORS[idx % BAR_COLORS.length]}`}
              />
            ))}
          </div>

          <div className="grid grid-cols-2 gap-1.5">
            {standings.map((s, rank) => {
              const isMe = s.playerIndex === myIndex;
              return (
                <div
                  key={s.playerIndex}
                  className={`rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-1.5 transition ${
                    isMe
                      ? 'bg-amber-500/20 ring-1 ring-amber-400 shadow-[0_0_18px_rgba(245,158,11,0.22)]'
                      : rank === 0 && !s.resigned
                      ? 'bg-amber-500/10 ring-1 ring-amber-400/35'
                      : 'surface-inner'
                  } ${s.resigned ? 'opacity-50' : ''}`}
                >
                  <div className="min-w-0 flex items-center gap-1.5">
                    <span className="font-display text-sm font-extrabold text-slate-400 w-4 shrink-0">
                      #{rank + 1}
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1 min-w-0">
                        <span
                          className={`font-display text-sm font-bold truncate uppercase leading-tight ${
                            isMe ? 'text-amber-200' : 'text-white'
                          }`}
                        >
                          {s.name}
                        </span>
                        {isMe && (
                          <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase tracking-wider shrink-0 leading-none">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="text-[9px] text-amber-300/90 inline-flex items-center gap-0.5 leading-none">
                        <Zap className="w-2.5 h-2.5 fill-amber-300" />
                        {s.momentumBank}
                        {s.resigned && <span className="text-rose-400 ml-1">OUT</span>}
                      </div>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <div className="font-display text-lg font-extrabold text-amber-300 leading-none">
                      {s.wins}
                    </div>
                    <div className="text-[8px] text-slate-500 font-bold">WINS</div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        <div className="surface-card rounded-2xl p-3 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold">
            <div className="min-w-0">
              <div className="flex items-center gap-1.5">
                <span
                  className={`font-display text-lg font-extrabold truncate ${
                    myIndex === 0 ? 'text-amber-200' : 'text-white'
                  }`}
                >
                  {players[0]?.name}
                </span>
                {myIndex === 0 && (
                  <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[8px] font-extrabold uppercase tracking-wider shrink-0 leading-none">
                    YOU
                  </span>
                )}
                <span className="text-amber-300 font-display text-xl font-extrabold">{wins[0]}</span>
              </div>
              <div className="text-[10px] text-amber-300/90 inline-flex items-center gap-1">
                <Zap className="w-3 h-3 fill-amber-300" />
                Bank: {banks[0]}
              </div>
            </div>

            <div className="text-[10px] uppercase tracking-widest text-slate-400 font-bold text-center">
              <div>{winProbP0}% — {100 - winProbP0}%</div>
              <div className="text-[9px] text-slate-500">Win Prob</div>
            </div>

            <div className="min-w-0 text-right">
              <div className="flex items-center justify-end gap-1.5">
                <span className="text-emerald-300 font-display text-xl font-extrabold">{wins[1]}</span>
                {myIndex === 1 && (
                  <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[8px] font-extrabold uppercase tracking-wider shrink-0 leading-none">
                    YOU
                  </span>
                )}
                <span
                  className={`font-display text-lg font-extrabold truncate ${
                    myIndex === 1 ? 'text-amber-200' : 'text-white'
                  }`}
                >
                  {players[1]?.name}
                </span>
              </div>
              <div className="text-[10px] text-emerald-300/90 inline-flex items-center justify-end gap-1">
                <Zap className="w-3 h-3 fill-emerald-300" />
                Bank: {banks[1]}
              </div>
            </div>
          </div>

          <div className="w-full h-2.5 rounded-full bg-white/10 overflow-hidden flex">
            <motion.div
              animate={{ width: `${winProbP0}%` }}
              transition={SPRING_CONFIG}
              className="h-full bg-gradient-to-r from-amber-500 to-yellow-300"
            />
            <motion.div
              animate={{ width: `${100 - winProbP0}%` }}
              transition={SPRING_CONFIG}
              className="h-full bg-gradient-to-r from-emerald-400 to-emerald-500"
            />
          </div>
        </div>
      )}

      {/* Main Stage: Active Slot Battle OR Final Results */}
      {isFinished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={SPRING_CONFIG}
          className="space-y-3"
        >
          {/* Champion Card */}
          <div className="hero-panel rounded-3xl p-5 text-center ring-1 ring-amber-400/55 shadow-[0_0_45px_rgba(245,158,11,0.22)] card-shimmer relative overflow-hidden">
            <motion.div
              initial={{ scale: 0.6, rotate: -12 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <Trophy className="w-12 h-12 text-amber-300 mx-auto mb-2 drop-shadow-[0_0_22px_rgba(245,158,11,0.6)]" />
            </motion.div>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.24em] text-amber-300">
              {overallWinnerIdx === -1 ? 'Epic Deadlock' : 'Match Champion'}
            </div>
            <div className="font-display text-5xl font-extrabold uppercase gold-metallic-text leading-none mt-1">
              {overallWinnerIdx === -1 ? 'DRAW!' : players[overallWinnerIdx]?.name}
            </div>
            {revealState?.resignedByName && (
              <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/18 text-rose-300 text-[10px] font-bold uppercase tracking-wider">
                <Flag className="w-3 h-3" />
                {revealState.resignedByName} Resigned
              </div>
            )}

            {/* Standings Table for 3–6P OR 2-col for 2P */}
            {isMulti ? (
              <div className="mt-4 space-y-1.5 text-left">
                {standings.map((s, rank) => {
                  const isMe = s.playerIndex === myIndex;
                  return (
                    <div
                      key={s.playerIndex}
                      className={`rounded-xl px-3 py-2 flex items-center justify-between ${
                        isMe
                          ? 'bg-amber-500/22 ring-1 ring-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.2)]'
                          : rank === 0 && !s.resigned
                          ? 'bg-amber-500/12 ring-1 ring-amber-400/45'
                          : 'surface-inner'
                      } ${s.resigned ? 'opacity-55' : ''}`}
                    >
                      <div className="flex items-center gap-2.5 min-w-0">
                        <span
                          className={`font-display text-xl font-extrabold w-6 shrink-0 ${
                            rank === 0 ? 'amber-text' : 'text-slate-400'
                          }`}
                        >
                          #{rank + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span
                              className={`font-display text-lg font-bold uppercase truncate leading-none ${
                                isMe ? 'text-amber-200' : 'text-white'
                              }`}
                            >
                              {s.name}
                            </span>
                            {isMe && (
                              <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[8px] font-extrabold uppercase tracking-wider shrink-0 leading-none">
                                YOU
                              </span>
                            )}
                          </div>
                          <div className="text-[10px] text-slate-400 mt-0.5">
                            {s.total.toLocaleString()} pts {s.resigned ? '• Resigned' : ''}
                          </div>
                        </div>
                      </div>
                      <div className="font-display text-2xl font-extrabold text-amber-300 leading-none shrink-0">
                        {s.wins}/11
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-3 grid grid-cols-2 gap-2.5 text-center">
                {players.map((p, idx) => {
                  const isMe = idx === myIndex;
                  return (
                    <div
                      key={p.id}
                      className={`rounded-xl p-2.5 border ${
                        isMe
                          ? 'bg-amber-500/18 border-amber-400 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                          : overallWinnerIdx === idx
                          ? 'bg-amber-500/10 border-amber-400/45'
                          : 'bg-white/[0.04] border-white/10'
                      }`}
                    >
                      <div className="flex items-center justify-center gap-1 text-xs font-bold text-slate-200 truncate">
                        <span className={`truncate ${isMe ? 'text-amber-200' : ''}`}>{p.name}</span>
                        {isMe && (
                          <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase shrink-0 leading-none">
                            YOU
                          </span>
                        )}
                      </div>
                      <div className="font-display text-3xl font-extrabold text-white leading-none my-0.5">
                        {wins[idx]}/11
                      </div>
                      <div className="text-[10px] text-slate-400">{totals[idx].toLocaleString()} pts</div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>

          {/* Post-Match Awards */}
          <div className="surface-card rounded-2xl p-3.5 space-y-2">
            <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
              Post-Match Honors
            </div>
            {awards.biggestSteal && (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-400/30">
                <div className="text-xs">
                  <div className="font-bold text-amber-300">⚡ Biggest Steal</div>
                  <div className="text-[10px] text-slate-300">
                    {awards.biggestSteal.ownerName} • {awards.biggestSteal.slotName}
                  </div>
                </div>
                <div className="font-display text-lg font-extrabold text-white">
                  +{awards.biggestSteal.boostUsed}
                </div>
              </div>
            )}
            {awards.heartbreaker && (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-rose-500/10 border border-rose-400/30">
                <div className="text-xs">
                  <div className="font-bold text-rose-300">💔 Heartbreaker</div>
                  <div className="text-[10px] text-slate-300">
                    {awards.heartbreaker.cardName} ({awards.heartbreaker.slotName})
                  </div>
                </div>
                <div className="font-display text-lg font-extrabold text-rose-300">
                  -{awards.heartbreaker.margin} pts
                </div>
              </div>
            )}
            {awards.worstPanicPick && (
              <div className="flex items-center justify-between px-3 py-2 rounded-xl surface-inner">
                <div className="text-xs">
                  <div className="font-bold text-slate-200">😬 Worst Panic Pick</div>
                  <div className="text-[10px] text-slate-400">
                    {awards.worstPanicPick.cardName} at {awards.worstPanicPick.slotName} ({awards.worstPanicPick.ownerName})
                  </div>
                </div>
                <div className="font-display text-lg font-extrabold text-rose-400">
                  {awards.worstPanicPick.score}
                </div>
              </div>
            )}
          </div>

          {/* Share & One-Tap Rematch */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                sound.playTap();
                setShowShareModal(true);
              }}
              className="min-h-[52px] rounded-2xl surface-card ring-1 ring-white/15 font-display text-xl font-extrabold uppercase tracking-wider text-white flex items-center justify-center gap-2 hover:ring-amber-400/60"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              Share Card
            </button>
            <button
              type="button"
              onClick={handleRematch}
              className="min-h-[52px] rounded-2xl gold-metallic-btn font-display text-xl font-extrabold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              <RotateCcw className="w-4 h-4" />
              Rematch
            </button>
          </div>
        </motion.div>
      ) : active ? (
        <AnimatePresence mode="wait">
          <motion.div
            key={active.slotIndex}
            initial={{ opacity: 0, y: 18, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -12, scale: 0.96 }}
            transition={SPRING_CONFIG}
            className={`hero-panel rounded-3xl p-4 space-y-3 relative overflow-hidden ${
              active.isMarqueeClash ? 'ring-1 ring-amber-400/85 shadow-[0_0_32px_rgba(245,158,11,0.22)] card-shimmer' : 'ring-1 ring-white/[0.08]'
            }`}
          >
            {/* Slot Header + Marquee Clash Badge */}
            <div className="text-center">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-slate-400">
                Round {active.slotIndex + 1} / 11
              </div>
              <div className="font-display text-3xl font-extrabold text-white leading-tight uppercase">
                {active.slotName}
              </div>
              {active.isMarqueeClash && (
                <div className="mt-1 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/25 border border-amber-400 text-amber-300 text-[10px] font-extrabold uppercase tracking-[0.18em]">
                  <Flame className="w-3 h-3" />
                  Marquee Clash
                </div>
              )}
            </div>

            {/* Opposing Cards (clean 2-col grid handles 2, 3, 4, 5, 6 players neatly on mobile) */}
            <div className="grid grid-cols-2 gap-2.5 relative">
              {players.map((p, idx) => {
                const card = active.cards[idx];
                const bd = active.breakdowns[idx];
                const country = COUNTRY_META[card?.country] || COUNTRY_META.NZ;
                const playerResigned = Boolean(active.resigned?.[idx] || p.resigned);
                const isWinner =
                  phase === 'SLOT_RESULT' &&
                  (active.winnerIndex === idx || (active.tiedWinnerIndices || []).includes(idx));
                const isLoser =
                  phase === 'SLOT_RESULT' &&
                  !isWinner &&
                  active.winnerIndex !== -1 &&
                  !playerResigned;
                const isMe = idx === myIndex;
                const boost = active.boosts[idx] || 0;
                const earned = active.momentumEarned?.[idx] || 0;
                const isC = active.isCaptain?.[idx];
                const isVC = active.isViceCaptain?.[idx];

                return (
                  <div
                    key={p.id}
                    className={`rounded-2xl p-2.5 text-center transition relative overflow-hidden ${
                      playerResigned
                        ? 'bg-white/[0.02] opacity-40 grayscale'
                        : isWinner
                        ? isMe
                          ? 'bg-emerald-500/18 ring-2 ring-amber-400 shadow-[0_0_26px_rgba(16,185,129,0.28)]'
                          : 'bg-emerald-500/15 ring-1 ring-emerald-400/80 shadow-[0_0_24px_rgba(16,185,129,0.22)]'
                        : isLoser
                        ? isMe
                          ? 'bg-rose-500/10 ring-1 ring-amber-400/65 opacity-95'
                          : 'bg-rose-500/8 ring-1 ring-rose-500/35 opacity-85'
                        : isMe
                        ? 'bg-amber-500/[0.10] ring-2 ring-amber-400/85 shadow-[0_0_22px_rgba(245,158,11,0.2)]'
                        : 'field-recess'
                    }`}
                  >
                    {/* Amber top highlight bar to spot yourself instantly */}
                    {isMe && !playerResigned && (
                      <div className="absolute inset-x-0 top-0 h-[3px] bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500" />
                    )}

                    <div className="flex items-center justify-center gap-1 mb-1">
                      <span
                        className={`text-[10px] font-bold truncate ${
                          isMe ? 'text-amber-200' : 'text-slate-400'
                        }`}
                      >
                        {p.name}
                      </span>
                      {isMe && (
                        <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase tracking-wider shrink-0 leading-none">
                          YOU
                        </span>
                      )}
                    </div>

                    {/* Inline C / VC Pill (never collides with card border or name) */}
                    {(isC || isVC) && !playerResigned ? (
                      <div className="mb-1 flex justify-center">
                        {isC ? (
                          <span className="px-2 py-[2px] rounded-full bg-amber-400 text-[#0B0E14] text-[8.5px] font-extrabold uppercase inline-flex items-center gap-0.5 shadow whitespace-nowrap">
                            <Crown className="w-2.5 h-2.5" /> C 1.15×
                          </span>
                        ) : (
                          <span className="px-2 py-[2px] rounded-full bg-emerald-400 text-[#0B0E14] text-[8.5px] font-extrabold uppercase inline-flex items-center gap-0.5 shadow whitespace-nowrap">
                            <Shield className="w-2.5 h-2.5" /> VC 1.10×
                          </span>
                        )}
                      </div>
                    ) : (
                      <div className="h-[16px] mb-1" />
                    )}

                    <div className="mb-1.5 flex justify-center">
                      {playerResigned ? (
                        <div className={`${isMulti ? 'w-10 h-10' : 'w-12 h-12'} rounded-2xl bg-white/[0.04] flex items-center justify-center`}>
                          <span className="font-display text-xs font-extrabold text-slate-500">OUT</span>
                        </div>
                      ) : (
                        <PlayerAvatar
                          player={card}
                          roleHint={getRoleHint(card?.primaryRole)}
                          country={country}
                          size={isMulti ? 'sm' : 'md'}
                        />
                      )}
                    </div>

                    <div className={`font-display ${isMulti ? 'text-base min-h-[30px]' : 'text-lg min-h-[38px]'} font-extrabold uppercase text-white leading-tight line-clamp-2 flex items-center justify-center`}>
                      {playerResigned ? 'Resigned' : card?.name || '—'}
                    </div>

                    <div className="mt-1">
                      <div
                        className={`font-display ${isMulti ? 'text-3xl' : 'text-4xl'} font-extrabold leading-none ${
                          playerResigned
                            ? 'text-slate-600'
                            : isWinner
                            ? 'text-emerald-300'
                            : isLoser
                            ? 'text-rose-300'
                            : 'gold-metallic-text'
                        }`}
                      >
                        {playerResigned ? '—' : <AnimatedScore value={active.finalScore[idx]} duration={480} />}
                      </div>
                      {boost > 0 && !playerResigned && (
                        <div className="text-[10px] font-extrabold text-amber-300 mt-0.5">
                          {isWorstXI ? `-${boost} boost` : `+${boost} boost`}
                        </div>
                      )}
                    </div>

                    {!playerResigned && (
                      <div className="flex flex-wrap justify-center gap-1 mt-1.5 text-[8px] font-bold">
                        {(() => {
                          const fmt = roomState.settings.format;
                          const icc = card?.iccRatings;
                          const bestIcc =
                            icc?.batting?.[fmt]?.points ||
                            icc?.bowling?.[fmt]?.points ||
                            icc?.allrounder?.[fmt]?.points ||
                            null;
                          return bestIcc ? (
                            <span className="px-1.5 py-0.5 rounded bg-white/10 text-slate-200">
                              ICC {bestIcc}
                            </span>
                          ) : null;
                        })()}
                        {bd?.pitchBonus > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-sky-500/20 text-sky-300">
                            Pitch +{bd.pitchBonus}
                          </span>
                        )}
                        {bd?.countryChemBonus > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300">
                            Chem +20
                          </span>
                        )}
                        {bd?.openerHandBonus > 0 && (
                          <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300">
                            L/R +20
                          </span>
                        )}
                        {bd?.fitType === 'panic' && (
                          <span className="px-1.5 py-0.5 rounded bg-rose-500/20 text-rose-300">
                            35% Fit
                          </span>
                        )}
                      </div>
                    )}

                    {earned > 0 && phase === 'SLOT_RESULT' && (
                      <div className="mt-1.5 px-2 py-0.5 rounded-full bg-amber-500/20 border border-amber-400/50 text-amber-200 text-[9px] font-extrabold inline-block">
                        +{earned} Banked ⚡
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Center VS strictly for 1v1 */}
              {!isMulti && (
                <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-[#0B0E14] border border-white/20 flex items-center justify-center font-display text-xs font-extrabold text-amber-300">
                  VS
                </div>
              )}
            </div>

            {/* Out-of-Position Quip */}
            {activeQuips.length > 0 && (
              <div className="rounded-xl bg-rose-500/10 border border-rose-400/30 px-3 py-2 text-[11px] text-rose-200 flex items-start gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0 mt-0.5" />
                <span>{activeQuips[0]}</span>
              </div>
            )}

            {/* Stolen Banner */}
            {phase === 'SLOT_RESULT' &&
              active.stolenByIndex !== null &&
              active.winnerIndex === active.stolenByIndex && (
                <div className="text-center font-display text-xl font-extrabold uppercase tracking-wider text-amber-300">
                  ⚡ {players[active.stolenByIndex]?.name} Stole This Slot!
                </div>
              )}

            {/* Clutch / Counter Boost Window — sticky bottom inside 3-6P matches so it's always reachable */}
            {(phase === 'CLUTCH' || phase === 'COUNTER') && active.eligibleBoosterIndex !== null && (
              <div className={isMulti ? 'sticky bottom-2 z-30 pt-1' : ''}>
                <MomentumBoostBar
                  phase={phase}
                  isEligible={active.eligibleBoosterIndex === myIndex && !isResigned}
                  eligibleName={players[active.eligibleBoosterIndex]?.name}
                  bankAvailable={banks[active.eligibleBoosterIndex] || 0}
                  alreadySpent={active.boosts[active.eligibleBoosterIndex] || 0}
                  deficit={deficit}
                  timerEndsAt={revealState?.timerEndsAt || 0}
                  isWorstXI={isWorstXI}
                  onSpend={handleSpend}
                  onSkip={handleSkip}
                />
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      ) : (
        <div className="surface-card rounded-3xl p-8 text-center">
          <div className="font-display text-3xl font-extrabold amber-text uppercase animate-pulse">
            Preparing Pitch...
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Calculating ratings, chemistry &amp; secret captains
          </p>
        </div>
      )}

      {/* Completed Slot Ledger */}
      {slotResults.length > 0 && (
        <div className="surface-card rounded-2xl p-3 space-y-1.5 max-h-[240px] overflow-y-auto">
          <div className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 px-1">
            Showdown Log ({slotResults.length}/11)
          </div>
          {isMulti
            ? slotResults.map((r) => {
                const winnerName =
                  r.winnerIndex !== -1 ? players[r.winnerIndex]?.name : 'Tie';
                const winnerScore =
                  r.winnerIndex !== -1 ? r.finalScore[r.winnerIndex] : null;
                const winnerCard =
                  r.winnerIndex !== -1 ? getShortName(r.cards[r.winnerIndex]?.name || '') : '';
                const wonByMe = r.winnerIndex === myIndex;
                return (
                  <div
                    key={r.slotIndex}
                    className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-[11px] ${
                      wonByMe
                        ? 'bg-amber-500/12 ring-1 ring-amber-400/45'
                        : 'surface-inner'
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                        {r.slotName}
                      </span>
                      {r.isMarqueeClash && (
                        <span className="text-[9px] text-amber-300 font-extrabold ml-1">★</span>
                      )}
                      <div className="font-display text-sm font-bold text-emerald-300 truncate leading-tight flex items-center gap-1">
                        <span className="truncate">
                          {winnerName}
                          {winnerCard ? ` • ${winnerCard}` : ''}
                        </span>
                        {wonByMe && (
                          <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7px] font-extrabold uppercase shrink-0 leading-none">
                            YOU
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="font-display text-base font-extrabold text-amber-300 shrink-0">
                      {winnerScore !== null ? winnerScore : '—'}
                    </div>
                  </div>
                );
              })
            : slotResults.map((r) => (
                <div
                  key={r.slotIndex}
                  className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-2 py-1.5 rounded-xl surface-inner text-[11px]"
                >
                  <div className={`min-w-0 ${r.winnerIndex === 0 ? 'text-emerald-300 font-bold' : 'text-slate-400'}`}>
                    <span className="truncate block">{getShortName(r.cards[0]?.name)}</span>
                    <span className="font-display text-sm">{r.finalScore[0]}</span>
                  </div>
                  <div className="text-center px-1">
                    <div className="text-[8px] font-bold uppercase tracking-wider text-slate-500">
                      {r.slotName}
                    </div>
                    {r.isMarqueeClash && (
                      <span className="text-[8px] text-amber-300 font-extrabold">★</span>
                    )}
                  </div>
                  <div className={`min-w-0 text-right ${r.winnerIndex === 1 ? 'text-emerald-300 font-bold' : 'text-slate-400'}`}>
                    <span className="truncate block">{getShortName(r.cards[1]?.name)}</span>
                    <span className="font-display text-sm">{r.finalScore[1]}</span>
                  </div>
                </div>
              ))}
        </div>
      )}

      {/* Emoji Reactions */}
      <div className="mt-auto">
        <EmojiReactions emojis={emojis} onSend={onSendEmoji} />
      </div>

      {/* Shareable Result Card Modal */}
      <ResultCardModal
        open={showShareModal}
        onClose={() => setShowShareModal(false)}
        roomState={roomState}
        revealState={revealState}
      />
    </div>
  );
}
