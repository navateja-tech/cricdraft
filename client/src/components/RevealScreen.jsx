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
  Flag,
  LogOut,
  Users,
  Sparkles,
  CheckCircle2
} from 'lucide-react';
import MomentumBoostBar from './MomentumBoostBar';
import ResultCardModal from './ResultCardModal';
import EmojiReactions from './EmojiReactions';
import AnimatedScore from './AnimatedScore';
import PlayerAvatar from './PlayerAvatar';
import AudioControls from './AudioControls';
import { COUNTRY_META, getRoleHint, getShortName, SPRING_CONFIG } from '../utils/constants';

const BAR_COLORS = [
  'from-amber-400 to-amber-500',
  'from-emerald-400 to-teal-500',
  'from-sky-400 to-cyan-400',
  'from-rose-400 to-orange-400',
  'from-lime-400 to-emerald-400',
  'from-yellow-300 to-amber-400'
];

function ModifierChips({ bd, boost, isWorstXI }) {
  if (!bd) return null;
  const chips = [];

  if (bd.isDummy) {
    chips.push({
      key: 'dummy',
      label: bd.isTrap ? 'TRAP • 9' : 'DUMMY • 0',
      cls: 'bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40'
    });
  } else if (Number.isFinite(bd.positionalRating)) {
    chips.push({
      key: 'pos',
      label: `POS ${bd.positionalRating}`,
      cls: 'bg-white/[0.06] text-slate-300'
    });
  }

  if (bd.isRare && bd.rarityMultiplier > 1) {
    chips.push({
      key: 'rare',
      label: `RARE ${bd.rarityMultiplier}×`,
      cls: 'bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/45'
    });
  }
  if (bd.countryChemBonus > 0) {
    chips.push({
      key: 'chem',
      label: 'CHEM +20',
      cls: 'bg-emerald-500/18 text-emerald-300'
    });
  }
  if (bd.openerHandBonus > 0) {
    chips.push({
      key: 'hand',
      label: 'L/R +20',
      cls: 'bg-sky-500/18 text-sky-300'
    });
  }
  if (boost > 0) {
    chips.push({
      key: 'boost',
      label: isWorstXI ? `-${boost} BOOST` : `+${boost} BOOST`,
      cls: 'bg-amber-500/25 text-amber-200 ring-1 ring-amber-400/50'
    });
  }

  if (chips.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-1">
      {chips.map((c) => (
        <span
          key={c.key}
          className={`px-1.5 py-[2px] rounded text-[8.5px] font-bold uppercase tracking-wider leading-none ${c.cls}`}
        >
          {c.label}
        </span>
      ))}
    </div>
  );
}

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

  // Sound cues on slot transitions & key battle moments
  useEffect(() => {
    if (!revealState) return;
    const key = `${phase}-${revealState.currentSlotIndex}-${active?.boosts?.join(',') || ''}`;
    if (key === lastSoundKeyRef.current) return;
    lastSoundKeyRef.current = key;

    if (phase === 'BASE_REVEAL') {
      if (active?.isMarqueeClash || active?.cards?.some((c) => c?.isDummy)) {
        sound.playBattleImpact();
      } else {
        sound.playTap();
      }
    } else if (phase === 'CLUTCH' || phase === 'COUNTER') {
      sound.playBoost();
    } else if (phase === 'SLOT_RESULT' && active) {
      const bigImpact =
        active.stolenByIndex !== null ||
        active.margin >= 150 ||
        active.cards?.some((c) => c?.isDummy);
      if (bigImpact) sound.playBattleImpact();
      else if (active.winnerIndex === myIndex) sound.playChooseStandard();
      else if (active.winnerIndex !== -1) sound.playDummyReveal();
    } else if (phase === 'FINISHED') {
      if (overallWinnerIdx === myIndex) sound.playVictory();
      else sound.playDefeat();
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

  // Sorted entries for clean 3–6P horizontal leaderboard rows
  const rankedMatchupRows = active
    ? players
        .map((p, idx) => ({
          p,
          idx,
          card: active.cards[idx],
          bd: active.breakdowns[idx],
          score: active.finalScore[idx] ?? 0,
          boost: active.boosts[idx] || 0,
          earned: active.momentumEarned?.[idx] || 0,
          isC: Boolean(active.isCaptain?.[idx]),
          isVC: Boolean(active.isViceCaptain?.[idx]),
          resigned: Boolean(active.resigned?.[idx] || p.resigned)
        }))
        .sort((a, b) => {
          if (a.resigned !== b.resigned) return a.resigned ? 1 : -1;
          return isWorstXI ? a.score - b.score : b.score - a.score;
        })
    : [];

  return (
    <div className="min-h-[100dvh] flex flex-col px-3.5 py-3 pb-4 gap-3 relative">
      {/* Subtle stadium spotlight wash */}
      <div className="absolute inset-x-0 top-0 h-44 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.11),transparent_65%)]" />

      {/* ── Top Broadcast Header ── */}
      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-display text-[26px] font-extrabold uppercase gold-metallic-text leading-none">
              {isFinished ? 'Final Verdict' : 'Showdown'}
            </span>
            {!isFinished && (
              <span className="px-2 py-0.5 rounded-full bg-emerald-500/15 ring-1 ring-emerald-400/35 text-[9px] font-extrabold uppercase tracking-wider text-emerald-300 inline-flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
          </div>
          <div className="text-[10px] font-semibold text-slate-400 uppercase tracking-[0.14em] mt-0.5 truncate">
            {roomState.settings.format} • {roomState.settings.gameMode}
            {isWorstXI ? ' • Low Wins' : ''}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTeams}
            aria-label="View Squads"
            className="h-9 px-2.5 rounded-full surface-card flex items-center gap-1 text-[11px] font-bold text-white ring-1 ring-white/[0.08] hover:ring-amber-400/55 active:scale-95 transition"
          >
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Squads</span>
          </button>
          <button
            type="button"
            onClick={isFinished || isResigned ? onLeaveRoom : onRequestResign}
            aria-label={isFinished || isResigned ? 'Leave Room' : 'Resign Match'}
            title={isFinished || isResigned ? 'Leave Room' : 'Resign Match'}
            className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-rose-400 hover:text-rose-300 hover:ring-1 hover:ring-rose-500/45 active:scale-95 transition"
          >
            {isFinished || isResigned ? <LogOut className="w-3.5 h-3.5" /> : <Flag className="w-3.5 h-3.5" />}
          </button>
          <AudioControls audio={sound} variant="surface" />
        </div>
      </div>

      {/* ── Sleek Scoreboard Strip ── */}
      <div className="hero-panel rounded-2xl p-3 space-y-2.5 relative z-10">
        {isMulti ? (
          <>
            <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden flex">
              {players.map((p, idx) => (
                <motion.div
                  key={p.id}
                  animate={{ width: `${winProbabilities[idx] || 0}%` }}
                  transition={SPRING_CONFIG}
                  className={`h-full bg-gradient-to-r ${BAR_COLORS[idx % BAR_COLORS.length]}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-0.5">
              {standings.map((s, rank) => {
                const isMe = s.playerIndex === myIndex;
                return (
                  <div
                    key={s.playerIndex}
                    className={`shrink-0 rounded-xl px-2.5 py-1.5 flex items-center gap-2 transition ${
                      isMe
                        ? 'bg-amber-500/18 ring-1 ring-amber-400/80 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                        : rank === 0 && !s.resigned
                        ? 'bg-white/[0.06] ring-1 ring-white/15'
                        : 'surface-inner'
                    } ${s.resigned ? 'opacity-45' : ''}`}
                  >
                    <span className="font-display text-xs font-extrabold text-slate-400 tabular-nums">
                      #{rank + 1}
                    </span>
                    <div className="flex items-center gap-1">
                      <span
                        className={`font-display text-sm font-extrabold uppercase leading-none ${
                          isMe ? 'text-amber-200' : 'text-white'
                        }`}
                      >
                        {s.name}
                      </span>
                      {isMe && (
                        <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7px] font-extrabold uppercase leading-none">
                          YOU
                        </span>
                      )}
                    </div>
                    <span className="font-display text-base font-extrabold text-amber-300 leading-none tabular-nums">
                      {s.wins}W
                    </span>
                    <span className="text-[9px] font-bold text-slate-300 inline-flex items-center gap-0.5 tabular-nums">
                      <Zap className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                      {s.momentumBank}
                    </span>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
              {/* Left Player */}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5 min-w-0">
                  <span
                    className={`font-display text-lg font-extrabold uppercase truncate leading-none ${
                      myIndex === 0 ? 'text-amber-200' : 'text-white'
                    }`}
                  >
                    {players[0]?.name}
                  </span>
                  {myIndex === 0 && (
                    <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase shrink-0 leading-none">
                      YOU
                    </span>
                  )}
                </div>
                <div className="mt-1 inline-flex items-center gap-1 text-[10px] font-bold text-amber-300/90 tabular-nums">
                  <Zap className="w-3 h-3 fill-amber-400 text-amber-400" />
                  {banks[0]} bank
                </div>
              </div>

              {/* Center Match Score */}
              <div className="px-3 py-1 rounded-xl bg-black/40 ring-1 ring-white/[0.08] flex items-center gap-2 tabular-nums">
                <span className="font-display text-3xl font-extrabold text-amber-300 leading-none">
                  {wins[0]}
                </span>
                <span className="text-[10px] font-bold text-slate-500">–</span>
                <span className="font-display text-3xl font-extrabold text-emerald-300 leading-none">
                  {wins[1]}
                </span>
              </div>

              {/* Right Player */}
              <div className="min-w-0 text-right">
                <div className="flex items-center justify-end gap-1.5 min-w-0">
                  {myIndex === 1 && (
                    <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase shrink-0 leading-none">
                      YOU
                    </span>
                  )}
                  <span
                    className={`font-display text-lg font-extrabold uppercase truncate leading-none ${
                      myIndex === 1 ? 'text-amber-200' : 'text-white'
                    }`}
                  >
                    {players[1]?.name}
                  </span>
                </div>
                <div className="mt-1 inline-flex items-center justify-end gap-1 text-[10px] font-bold text-emerald-300/90 tabular-nums">
                  <Zap className="w-3 h-3 fill-emerald-400 text-emerald-400" />
                  {banks[1]} bank
                </div>
              </div>
            </div>

            {/* Clean Win-Probability Bar */}
            <div className="space-y-1">
              <div className="w-full h-1.5 rounded-full bg-white/[0.07] overflow-hidden flex">
                <motion.div
                  animate={{ width: `${winProbP0}%` }}
                  transition={SPRING_CONFIG}
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-300"
                />
                <motion.div
                  animate={{ width: `${100 - winProbP0}%` }}
                  transition={SPRING_CONFIG}
                  className="h-full bg-gradient-to-r from-emerald-400 to-teal-500"
                />
              </div>
              <div className="flex items-center justify-between text-[9px] font-bold uppercase tracking-wider text-slate-500 tabular-nums">
                <span>{winProbP0}% win</span>
                <span>Win Probability</span>
                <span>{100 - winProbP0}% win</span>
              </div>
            </div>
          </>
        )}
      </div>

      {/* ── Main Stage: Final Verdict OR Active Slot Battle ── */}
      {isFinished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={SPRING_CONFIG}
          className="space-y-3 relative z-10"
        >
          {/* Champion Card */}
          <div className="hero-panel rounded-3xl p-5 text-center ring-1 ring-amber-400/55 shadow-[0_0_45px_rgba(245,158,11,0.22)] card-shimmer relative overflow-hidden">
            <motion.div
              initial={{ scale: 0.6, rotate: -10 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
            >
              <Trophy className="w-11 h-11 text-amber-300 mx-auto mb-1.5 drop-shadow-[0_0_22px_rgba(245,158,11,0.55)]" />
            </motion.div>
            <div className="text-[10px] font-extrabold uppercase tracking-[0.22em] text-amber-300">
              {overallWinnerIdx === -1 ? 'Match Drawn' : 'Match Champion'}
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

            {/* Clean Final Standings */}
            <div className="mt-4 space-y-1.5 text-left">
              {standings.map((s, rank) => {
                const isMe = s.playerIndex === myIndex;
                return (
                  <div
                    key={s.playerIndex}
                    className={`rounded-xl px-3 py-2 flex items-center justify-between ${
                      isMe
                        ? 'bg-amber-500/20 ring-1 ring-amber-400'
                        : rank === 0 && !s.resigned
                        ? 'bg-emerald-500/12 ring-1 ring-emerald-400/40'
                        : 'surface-inner'
                    } ${s.resigned ? 'opacity-50' : ''}`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span
                        className={`font-display text-xl font-extrabold w-6 shrink-0 tabular-nums ${
                          rank === 0 ? 'amber-text' : 'text-slate-400'
                        }`}
                      >
                        #{rank + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span
                            className={`font-display text-lg font-extrabold uppercase truncate leading-none ${
                              isMe ? 'text-amber-200' : 'text-white'
                            }`}
                          >
                            {s.name}
                          </span>
                          {isMe && (
                            <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase leading-none">
                              YOU
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5 tabular-nums">
                          {s.total.toLocaleString()} total pts{s.resigned ? ' • Resigned' : ''}
                        </div>
                      </div>
                    </div>
                    <div className="font-display text-2xl font-extrabold text-amber-300 leading-none shrink-0 tabular-nums">
                      {s.wins}/11
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Post-Match Honors */}
          {(awards.biggestSteal || awards.heartbreaker || awards.worstPanicPick) && (
            <div className="surface-card rounded-2xl p-3.5 space-y-2">
              <div className="text-[10px] font-extrabold uppercase tracking-[0.18em] text-slate-400">
                Match Honors
              </div>
              {awards.biggestSteal && (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-amber-500/10 ring-1 ring-amber-400/25">
                  <div className="min-w-0 pr-2">
                    <div className="text-xs font-bold text-amber-300">⚡ Biggest Steal</div>
                    <div className="text-[10px] text-slate-300 truncate">
                      {awards.biggestSteal.ownerName} • {awards.biggestSteal.slotName}
                    </div>
                  </div>
                  <div className="font-display text-xl font-extrabold text-amber-200 tabular-nums">
                    +{awards.biggestSteal.boostUsed}
                  </div>
                </div>
              )}
              {awards.heartbreaker && (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl bg-rose-500/10 ring-1 ring-rose-400/25">
                  <div className="min-w-0 pr-2">
                    <div className="text-xs font-bold text-rose-300">💔 Heartbreaker</div>
                    <div className="text-[10px] text-slate-300 truncate">
                      {awards.heartbreaker.cardName} • {awards.heartbreaker.slotName}
                    </div>
                  </div>
                  <div className="font-display text-xl font-extrabold text-rose-300 tabular-nums">
                    -{awards.heartbreaker.margin}
                  </div>
                </div>
              )}
              {awards.worstPanicPick && (
                <div className="flex items-center justify-between px-3 py-2 rounded-xl surface-inner">
                  <div className="min-w-0 pr-2">
                    <div className="text-xs font-bold text-slate-200">😬 Worst Mismatch</div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {awards.worstPanicPick.cardName} • {awards.worstPanicPick.slotName} ({awards.worstPanicPick.ownerName})
                    </div>
                  </div>
                  <div className="font-display text-xl font-extrabold text-rose-400 tabular-nums">
                    {awards.worstPanicPick.score}
                  </div>
                </div>
              )}
            </div>
          )}

          {/* Share & Rematch Actions */}
          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                sound.playTap();
                setShowShareModal(true);
              }}
              className="min-h-[50px] rounded-2xl surface-card ring-1 ring-white/15 font-display text-xl font-extrabold uppercase tracking-wider text-white flex items-center justify-center gap-2 hover:ring-amber-400/60 active:scale-[0.98] transition"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              Share Card
            </button>
            <button
              type="button"
              onClick={handleRematch}
              className="min-h-[50px] rounded-2xl gold-metallic-btn font-display text-xl font-extrabold uppercase tracking-wider flex items-center justify-center gap-2"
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
            initial={{ opacity: 0, y: 14, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.97 }}
            transition={SPRING_CONFIG}
            className={`hero-panel rounded-3xl p-4 space-y-3.5 relative z-10 overflow-hidden ${
              active.isMarqueeClash
                ? 'ring-1 ring-amber-400/80 shadow-[0_0_32px_rgba(245,158,11,0.22)] card-shimmer'
                : 'ring-1 ring-white/[0.08]'
            }`}
          >
            {/* Clean Slot Header */}
            <div className="flex flex-col items-center text-center gap-1">
              <div className="inline-flex items-center gap-2 text-[9.5px] font-bold uppercase tracking-[0.22em] text-slate-400">
                <span>Slot {String(active.slotIndex + 1).padStart(2, '0')} / 11</span>
                {active.isMarqueeClash && (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/20 ring-1 ring-amber-400/60 text-amber-300 tracking-[0.14em]">
                    <Flame className="w-2.5 h-2.5" />
                    Marquee Clash
                  </span>
                )}
              </div>
              <div className="font-display text-[32px] font-extrabold text-white leading-none uppercase tracking-wide">
                {active.slotName}
              </div>
            </div>

            {/* ── ACTIVE ARENA: Clean 1v1 Face-Off OR Clean 3–6P Leaderboard Rows ── */}
            {!isMulti ? (
              <div className="grid grid-cols-2 gap-3 relative">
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
                  const isRare = Boolean(!card?.isDummy && card?.cardType === 'rare');
                  const boost = active.boosts[idx] || 0;
                  const earned = active.momentumEarned?.[idx] || 0;
                  const isC = active.isCaptain?.[idx];
                  const isVC = active.isViceCaptain?.[idx];

                  return (
                    <div
                      key={p.id}
                      className={`rounded-2xl p-3 flex flex-col items-center text-center relative overflow-hidden transition ${
                        playerResigned
                          ? 'bg-white/[0.02] opacity-40 grayscale'
                          : isWinner
                          ? 'bg-emerald-500/[0.12] ring-2 ring-emerald-400/80 shadow-[0_0_26px_rgba(16,185,129,0.2)]'
                          : isLoser
                          ? 'bg-rose-500/[0.06] ring-1 ring-white/[0.08] opacity-85'
                          : isMe
                          ? 'bg-amber-500/[0.08] ring-1 ring-amber-400/70'
                          : 'field-recess'
                      }`}
                    >
                      {/* Top Accent Bar */}
                      <div
                        className={`absolute inset-x-0 top-0 h-[3px] ${
                          isWinner
                            ? 'bg-gradient-to-r from-emerald-400 to-teal-300'
                            : isMe
                            ? 'bg-gradient-to-r from-amber-500 via-yellow-300 to-amber-500'
                            : 'bg-transparent'
                        }`}
                      />

                      {/* Manager Name */}
                      <div className="flex items-center justify-center gap-1 w-full mb-1.5">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-wider truncate ${
                            isMe ? 'text-amber-200' : 'text-slate-400'
                          }`}
                        >
                          {p.name}
                        </span>
                        {isMe && (
                          <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7px] font-extrabold uppercase shrink-0 leading-none">
                            YOU
                          </span>
                        )}
                      </div>

                      {/* Fixed-height Leadership Badge Row (no layout jump) */}
                      <div className="h-[18px] mb-2 flex items-center justify-center gap-1">
                        {!playerResigned && isC && (
                          <span className="px-2 py-[2px] rounded-full bg-amber-400 text-[#0B0E14] text-[8.5px] font-extrabold uppercase inline-flex items-center gap-0.5 leading-none">
                            <Crown className="w-2.5 h-2.5" /> C 1.15×
                          </span>
                        )}
                        {!playerResigned && isVC && (
                          <span className="px-2 py-[2px] rounded-full bg-emerald-400 text-[#0B0E14] text-[8.5px] font-extrabold uppercase inline-flex items-center gap-0.5 leading-none">
                            <Shield className="w-2.5 h-2.5" /> VC 1.10×
                          </span>
                        )}
                        {!playerResigned && !isC && !isVC && isRare && (
                          <span className="px-2 py-[2px] rounded-full bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/45 text-[8px] font-extrabold uppercase inline-flex items-center gap-0.5 leading-none">
                            <Sparkles className="w-2 h-2" /> Rare
                          </span>
                        )}
                      </div>

                      {/* Portrait */}
                      <div className="mb-2">
                        {playerResigned ? (
                          <div className="w-16 h-16 rounded-2xl bg-white/[0.04] flex items-center justify-center">
                            <span className="font-display text-xs font-extrabold text-slate-500">OUT</span>
                          </div>
                        ) : (
                          <PlayerAvatar
                            player={card}
                            roleHint={getRoleHint(card?.primaryRole)}
                            country={country}
                            size="md"
                            className={`w-16 h-16 ${card?.isDummy ? 'grayscale opacity-65 border border-dashed border-rose-400/50' : ''}`}
                          />
                        )}
                      </div>

                      {/* Player Name */}
                      <div className="font-display text-[17px] font-extrabold uppercase text-white leading-[1.05] line-clamp-2 min-h-[36px] flex items-center justify-center">
                        {playerResigned ? 'Resigned' : card?.name || '—'}
                      </div>

                      {/* Hero Score */}
                      <div className="mt-1.5 mb-2">
                        <div
                          className={`font-display text-[44px] font-extrabold leading-none tabular-nums ${
                            playerResigned
                              ? 'text-slate-600'
                              : card?.isDummy
                              ? 'text-rose-400'
                              : isWinner
                              ? 'text-emerald-300'
                              : isLoser
                              ? 'text-slate-400'
                              : 'gold-metallic-text'
                          }`}
                        >
                          {playerResigned ? '—' : <AnimatedScore value={active.finalScore[idx]} duration={460} />}
                        </div>
                      </div>

                      {/* Clean Modifier Chips */}
                      {!playerResigned && (
                        <ModifierChips bd={bd} boost={boost} isWorstXI={isWorstXI} />
                      )}

                      {/* Winner Overkill Bank Badge */}
                      {phase === 'SLOT_RESULT' && isWinner && (
                        <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-200 text-[9px] font-extrabold uppercase tracking-wider">
                          <CheckCircle2 className="w-2.5 h-2.5" />
                          {earned > 0 ? `Won • +${earned}⚡` : 'Slot Won'}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Centered VS Badge anchored cleanly at portrait height */}
                <div className="pointer-events-none absolute left-1/2 top-[88px] -translate-x-1/2 w-8 h-8 rounded-full bg-[#0B0E14] ring-1 ring-white/20 shadow-lg flex items-center justify-center font-display text-[11px] font-extrabold text-amber-300">
                  VS
                </div>
              </div>
            ) : (
              /* Clean 3–6P Ranked Matchup List */
              <div className="space-y-1.5">
                {rankedMatchupRows.map((row, rankIdx) => {
                  const { p, idx, card, bd, score, boost, earned, isC, isVC, resigned } = row;
                  const country = COUNTRY_META[card?.country] || COUNTRY_META.NZ;
                  const isMe = idx === myIndex;
                  const isWinner =
                    phase === 'SLOT_RESULT' &&
                    (active.winnerIndex === idx || (active.tiedWinnerIndices || []).includes(idx));
                  const isRare = Boolean(!card?.isDummy && card?.cardType === 'rare');

                  return (
                    <div
                      key={p.id}
                      className={`rounded-2xl px-3 py-2 flex items-center justify-between gap-2.5 transition ${
                        resigned
                          ? 'bg-white/[0.02] opacity-40 grayscale'
                          : isWinner
                          ? 'bg-emerald-500/[0.14] ring-1 ring-emerald-400/70'
                          : isMe
                          ? 'bg-amber-500/[0.10] ring-1 ring-amber-400/70'
                          : 'surface-inner'
                      }`}
                    >
                      {/* Left: Rank + Portrait + Names */}
                      <div className="flex items-center gap-2.5 min-w-0 flex-1">
                        <span
                          className={`font-display text-lg font-extrabold w-5 text-center shrink-0 tabular-nums ${
                            rankIdx === 0 && !resigned ? 'text-amber-300' : 'text-slate-500'
                          }`}
                        >
                          {resigned ? '—' : rankIdx + 1}
                        </span>

                        {!resigned && (
                          <PlayerAvatar
                            player={card}
                            roleHint={getRoleHint(card?.primaryRole)}
                            country={country}
                            size="sm"
                            className={`shrink-0 ${card?.isDummy ? 'grayscale opacity-65 border border-dashed border-rose-400/50' : ''}`}
                          />
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className={`text-[9.5px] font-bold uppercase tracking-wider truncate ${
                                isMe ? 'text-amber-200' : 'text-slate-400'
                              }`}
                            >
                              {p.name}
                            </span>
                            {isMe && (
                              <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7px] font-extrabold uppercase shrink-0 leading-none">
                                YOU
                              </span>
                            )}
                            {isC && !resigned && (
                              <span className="px-1 py-[1px] rounded bg-amber-400/90 text-[#0B0E14] text-[7px] font-extrabold uppercase shrink-0 leading-none">
                                C
                              </span>
                            )}
                            {isVC && !resigned && (
                              <span className="px-1 py-[1px] rounded bg-emerald-400/90 text-[#0B0E14] text-[7px] font-extrabold uppercase shrink-0 leading-none">
                                VC
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
                            <span className="font-display text-[15px] font-extrabold uppercase text-white truncate leading-none">
                              {resigned ? 'Resigned' : card?.name || '—'}
                            </span>
                            {isRare && (
                              <span className="px-1 py-[1px] rounded bg-amber-400/20 text-amber-200 text-[7px] font-extrabold uppercase shrink-0 leading-none">
                                Rare
                              </span>
                            )}
                            {card?.isDummy && (
                              <span className="px-1 py-[1px] rounded bg-rose-500/20 text-rose-300 text-[7px] font-extrabold uppercase shrink-0 leading-none">
                                Dummy
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right: Score + Mini Boost/Bank Note */}
                      <div className="text-right shrink-0">
                        <div
                          className={`font-display text-2xl font-extrabold leading-none tabular-nums ${
                            resigned
                              ? 'text-slate-600'
                              : card?.isDummy
                              ? 'text-rose-400'
                              : isWinner
                              ? 'text-emerald-300'
                              : isMe
                              ? 'text-amber-200'
                              : 'text-white'
                          }`}
                        >
                          {resigned ? '—' : <AnimatedScore value={score} duration={420} />}
                        </div>
                        <div className="text-[8.5px] font-bold text-slate-400 mt-0.5 tabular-nums leading-none">
                          {boost > 0 ? (
                            <span className="text-amber-300">{isWorstXI ? `-${boost}` : `+${boost}`} boost</span>
                          ) : earned > 0 && phase === 'SLOT_RESULT' ? (
                            <span className="text-emerald-300">+{earned}⚡</span>
                          ) : !resigned && bd ? (
                            <span>pos {bd.positionalRating}</span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Slim Quip / Trap Alert */}
            {activeQuips.length > 0 && (
              <div className="rounded-xl bg-rose-500/[0.10] ring-1 ring-rose-400/30 px-3 py-2 text-[11px] text-rose-200 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span className="leading-snug">{activeQuips[0]}</span>
              </div>
            )}

            {/* Stolen Banner */}
            {phase === 'SLOT_RESULT' &&
              active.stolenByIndex !== null &&
              active.winnerIndex === active.stolenByIndex && (
                <div className="text-center font-display text-lg font-extrabold uppercase tracking-wider text-amber-300">
                  ⚡ {players[active.stolenByIndex]?.name} stole this slot!
                </div>
              )}

            {/* Clutch / Counter Boost Window */}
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
        <div className="hero-panel rounded-3xl p-8 text-center relative z-10">
          <div className="font-display text-3xl font-extrabold gold-metallic-text uppercase animate-pulse">
            Setting the Stage...
          </div>
          <p className="text-xs text-slate-400 mt-2">
            Scoring positional ratings, Rare multipliers &amp; secret captains
          </p>
        </div>
      )}

      {/* ── Compact Showdown Log ── */}
      {slotResults.length > 0 && (
        <div className="surface-card rounded-2xl p-3 space-y-1.5 max-h-[220px] overflow-y-auto relative z-10">
          <div className="flex items-center justify-between px-1 pb-0.5">
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Match Log
            </span>
            <span className="text-[10px] font-bold text-slate-500 tabular-nums">
              {slotResults.length}/11
            </span>
          </div>

          {slotResults.map((r) => {
            const winnerName = r.winnerIndex !== -1 ? players[r.winnerIndex]?.name : 'Tie';
            const winnerScore = r.winnerIndex !== -1 ? r.finalScore[r.winnerIndex] : null;
            const wonByMe = r.winnerIndex === myIndex;

            return isMulti ? (
              <div
                key={r.slotIndex}
                className={`flex items-center justify-between gap-2 px-2.5 py-1.5 rounded-xl text-[11px] ${
                  wonByMe ? 'bg-amber-500/[0.10] ring-1 ring-amber-400/35' : 'surface-inner'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-[9px] font-bold uppercase tracking-wider text-slate-500 w-[72px] truncate shrink-0">
                    {r.slotName}
                  </span>
                  <span className="font-display text-sm font-bold text-emerald-300 truncate">
                    {winnerName}
                  </span>
                  {r.isMarqueeClash && <Flame className="w-2.5 h-2.5 text-amber-400 shrink-0" />}
                </div>
                <span className="font-display text-base font-extrabold text-amber-300 shrink-0 tabular-nums">
                  {winnerScore ?? '—'}
                </span>
              </div>
            ) : (
              <div
                key={r.slotIndex}
                className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 px-2.5 py-1.5 rounded-xl surface-inner text-[11px]"
              >
                <div
                  className={`flex items-center gap-1.5 min-w-0 ${
                    r.winnerIndex === 0 ? 'text-emerald-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  <span className="font-display text-sm font-extrabold tabular-nums shrink-0">
                    {r.finalScore[0]}
                  </span>
                  <span className="truncate text-[10.5px]">{getShortName(r.cards[0]?.name)}</span>
                </div>
                <div className="text-[8.5px] font-bold uppercase tracking-wider text-slate-500 px-1 whitespace-nowrap">
                  {r.slotName}
                </div>
                <div
                  className={`flex items-center justify-end gap-1.5 min-w-0 ${
                    r.winnerIndex === 1 ? 'text-emerald-300 font-bold' : 'text-slate-400'
                  }`}
                >
                  <span className="truncate text-[10.5px]">{getShortName(r.cards[1]?.name)}</span>
                  <span className="font-display text-sm font-extrabold tabular-nums shrink-0">
                    {r.finalScore[1]}
                  </span>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Docked Emoji Bar */}
      <div className="mt-auto relative z-10">
        <EmojiReactions emojis={emojis} onSend={onSendEmoji} />
      </div>

      {/* Share Result Modal */}
      <ResultCardModal
        open={showShareModal}
        onClose={() => setShowShareModal(false)}
        roomState={roomState}
        revealState={revealState}
      />
    </div>
  );
}
