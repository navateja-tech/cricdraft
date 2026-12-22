import React, { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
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
  Check
} from 'lucide-react';
import MomentumBoostBar from './MomentumBoostBar';
import ResultCardModal from './ResultCardModal';
import EmojiReactions from './EmojiReactions';
import AnimatedScore from './AnimatedScore';
import PlayerAvatar from './PlayerAvatar';
import AudioControls from './AudioControls';
import ShowdownScorebug from './ShowdownScorebug';
import ScorecardTable from './ScorecardTable';
import { COUNTRY_META, getRoleHint, SPRING_CONFIG } from '../utils/constants';

function BreakdownLine({ bd, boost, isWorstXI }) {
  if (!bd) return null;

  if (bd.isDummy) {
    return (
      <div className="text-[10px] font-semibold text-rose-300/90 tracking-wide">
        {bd.isTrap ? 'Decoy trap • 9 base' : 'Empty slot • 0 pts'}
      </div>
    );
  }

  const parts = [];
  if (Number.isFinite(bd.positionalRating)) {
    parts.push({ key: 'pos', text: `${bd.positionalRating} base`, cls: 'text-slate-400' });
  }
  if (bd.isRare && bd.rarityMultiplier > 1) {
    parts.push({ key: 'rare', text: `×${bd.rarityMultiplier} rare`, cls: 'text-amber-300' });
  }
  if (bd.countryChemBonus > 0) {
    parts.push({ key: 'chem', text: '+20 chem', cls: 'text-emerald-300' });
  }
  if (bd.openerHandBonus > 0) {
    parts.push({ key: 'hand', text: '+20 L/R', cls: 'text-sky-300' });
  }
  if (boost > 0) {
    parts.push({
      key: 'boost',
      text: isWorstXI ? `-${boost} boost` : `+${boost} boost`,
      cls: 'text-amber-300'
    });
  }

  if (parts.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-center gap-x-1.5 gap-y-0.5 text-[10px] font-medium tabular-nums leading-tight">
      {parts.map((p, i) => (
        <React.Fragment key={p.key}>
          {i > 0 && <span className="text-slate-600">•</span>}
          <span className={p.cls}>{p.text}</span>
        </React.Fragment>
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
    <div className="min-h-[100dvh] flex flex-col px-3.5 py-3 pb-6 gap-3 relative">
      {/* Subtle stadium spotlight wash */}
      <div className="absolute inset-x-0 top-0 h-40 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.09),transparent_68%)]" />

      {/* ── Top Header ── */}
      <div className="flex items-center justify-between gap-2 relative z-10">
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <span className="font-display text-[25px] font-extrabold uppercase tracking-wide text-white leading-none">
              {isFinished ? 'Final Verdict' : 'Showdown'}
            </span>
            {!isFinished && (
              <span className="px-1.5 py-[3px] rounded-md bg-emerald-500/14 text-[9px] font-bold uppercase tracking-wider text-emerald-300 inline-flex items-center gap-1 leading-none">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
                Live
              </span>
            )}
          </div>
          <div className="text-[10px] font-medium text-slate-400 uppercase tracking-[0.12em] mt-0.5 truncate">
            {roomState.settings.format} • {roomState.settings.gameMode}
            {isWorstXI ? ' • Lowest Wins' : ''}
          </div>
        </div>

        <div className="flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={onOpenTeams}
            aria-label="View Squads"
            className="h-9 px-2.5 rounded-full bg-[#131924] border border-white/[0.09] flex items-center gap-1.5 text-[11px] font-semibold text-slate-100 hover:border-amber-400/50 active:scale-95 transition"
          >
            <Users className="w-3.5 h-3.5 text-amber-400" />
            <span>Squads</span>
          </button>
          <button
            type="button"
            onClick={isFinished || isResigned ? onLeaveRoom : onRequestResign}
            aria-label={isFinished || isResigned ? 'Leave Room' : 'Resign Match'}
            title={isFinished || isResigned ? 'Leave Room' : 'Resign Match'}
            className="w-9 h-9 rounded-full bg-[#131924] border border-white/[0.09] flex items-center justify-center text-rose-400 hover:text-rose-300 hover:border-rose-500/40 active:scale-95 transition"
          >
            {isFinished || isResigned ? <LogOut className="w-3.5 h-3.5" /> : <Flag className="w-3.5 h-3.5" />}
          </button>
          <AudioControls audio={sound} variant="surface" />
        </div>
      </div>

      {/* ── Upper Scorecard Header (Bank Points + Total Team Pts beneath; hidden on Final Verdict) ── */}
      {!isFinished && (
        <ShowdownScorebug
          players={players}
          wins={wins}
          totals={totals}
          banks={banks}
          standings={standings}
          myIndex={myIndex}
          isMulti={isMulti}
        />
      )}

      {/* ── Main Stage: Final Verdict OR Active Duel ── */}
      {isFinished ? (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={SPRING_CONFIG}
          className="space-y-3 relative z-10"
        >
          <div className="rounded-2xl bg-[#111722] border border-amber-400/35 p-5 text-center shadow-[0_18px_48px_rgba(0,0,0,0.55)] relative overflow-hidden">
            <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            <Trophy className="w-10 h-10 text-amber-300 mx-auto mb-1.5 drop-shadow-[0_0_20px_rgba(245,158,11,0.45)]" />
            <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">
              {overallWinnerIdx === -1 ? 'Match Drawn' : 'Match Champion'}
            </div>
            <div className="font-display text-5xl font-extrabold uppercase gold-metallic-text leading-none mt-1">
              {overallWinnerIdx === -1 ? 'DRAW!' : players[overallWinnerIdx]?.name}
            </div>
            {revealState?.resignedByName && (
              <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/15 text-rose-300 text-[10px] font-bold uppercase tracking-wider">
                <Flag className="w-3 h-3" />
                {revealState.resignedByName} Resigned
              </div>
            )}

            <div className="mt-4 rounded-xl bg-[#0B1019] border border-white/[0.06] divide-y divide-white/[0.05] text-left overflow-hidden">
              {standings.map((s, rank) => {
                const isMe = s.playerIndex === myIndex;
                return (
                  <div
                    key={s.playerIndex}
                    className={`px-3.5 py-2.5 flex items-center justify-between ${
                      isMe ? 'bg-amber-500/[0.09]' : ''
                    } ${s.resigned ? 'opacity-45' : ''}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <span
                        className={`font-display text-xl font-extrabold w-6 shrink-0 tabular-nums ${
                          rank === 0 ? 'text-amber-300' : 'text-slate-500'
                        }`}
                      >
                        #{rank + 1}
                      </span>
                      <div className="min-w-0">
                        <div className="flex items-center gap-1.5">
                          <span className={`font-display text-lg font-extrabold uppercase truncate leading-none ${isMe ? 'text-amber-200' : 'text-white'}`}>
                            {s.name}
                          </span>
                          {isMe && (
                            <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7px] font-extrabold uppercase leading-none">
                              YOU
                            </span>
                          )}
                        </div>
                        <div className="text-[10px] text-slate-400 mt-0.5 tabular-nums">
                          {s.total.toLocaleString()} total pts{s.resigned ? ' • Resigned' : ''}
                        </div>
                      </div>
                    </div>
                    <div className="font-display text-2xl font-extrabold text-white leading-none shrink-0 tabular-nums">
                      {s.wins}<span className="text-sm text-slate-500 font-bold">/11</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {(awards.biggestSteal || awards.heartbreaker || awards.worstPanicPick) && (
            <div className="rounded-2xl bg-[#111722] border border-white/[0.08] overflow-hidden divide-y divide-white/[0.05]">
              <div className="px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 bg-[#0D131D]">
                Match Honors
              </div>
              {awards.biggestSteal && (
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <div className="min-w-0 pr-2">
                    <div className="text-xs font-semibold text-amber-300">Biggest Steal</div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {awards.biggestSteal.ownerName} • {awards.biggestSteal.slotName}
                    </div>
                  </div>
                  <div className="font-display text-xl font-extrabold text-amber-200 tabular-nums">
                    +{awards.biggestSteal.boostUsed}
                  </div>
                </div>
              )}
              {awards.heartbreaker && (
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <div className="min-w-0 pr-2">
                    <div className="text-xs font-semibold text-rose-300">Closest Defeat</div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {awards.heartbreaker.cardName} • {awards.heartbreaker.slotName}
                    </div>
                  </div>
                  <div className="font-display text-xl font-extrabold text-rose-300 tabular-nums">
                    -{awards.heartbreaker.margin}
                  </div>
                </div>
              )}
              {awards.worstPanicPick && (
                <div className="flex items-center justify-between px-3.5 py-2.5">
                  <div className="min-w-0 pr-2">
                    <div className="text-xs font-semibold text-slate-200">Worst Mismatch</div>
                    <div className="text-[10px] text-slate-400 truncate">
                      {awards.worstPanicPick.cardName} • {awards.worstPanicPick.slotName}
                    </div>
                  </div>
                  <div className="font-display text-xl font-extrabold text-rose-400 tabular-nums">
                    {awards.worstPanicPick.score}
                  </div>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-2 gap-2.5">
            <button
              type="button"
              onClick={() => {
                sound.playTap();
                setShowShareModal(true);
              }}
              className="min-h-[48px] rounded-xl bg-[#131924] border border-white/[0.12] font-display text-lg font-extrabold uppercase tracking-wider text-white flex items-center justify-center gap-2 hover:border-amber-400/50 active:scale-[0.98] transition"
            >
              <Share2 className="w-4 h-4 text-amber-400" />
              Share Card
            </button>
            <button
              type="button"
              onClick={handleRematch}
              className="min-h-[48px] rounded-xl gold-metallic-btn font-display text-lg font-extrabold uppercase tracking-wider flex items-center justify-center gap-2"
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
            initial={{ opacity: 0, y: 12, scale: 0.985 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.985 }}
            transition={SPRING_CONFIG}
            className="rounded-2xl bg-[#111722] border border-white/[0.08] overflow-hidden shadow-[0_16px_42px_rgba(0,0,0,0.52)] relative z-10"
          >
            {/* Subtle top hairline accent for Marquee Clash */}
            {active.isMarqueeClash && (
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-transparent via-amber-400 to-transparent" />
            )}

            {/* Clean Slot Title Band */}
            <div className="px-4 py-2.5 bg-[#0C121C] border-b border-white/[0.06] flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 tabular-nums shrink-0">
                  {String(active.slotIndex + 1).padStart(2, '0')}/11
                </span>
                <span className="font-display text-[22px] font-extrabold uppercase tracking-wide text-white leading-none truncate">
                  {active.slotName}
                </span>
              </div>

              {active.isMarqueeClash && (
                <span className="shrink-0 inline-flex items-center gap-1 px-2 py-0.5 rounded-md bg-amber-400/15 text-amber-300 text-[9px] font-extrabold uppercase tracking-wider">
                  <Flame className="w-2.5 h-2.5" />
                  Marquee
                </span>
              )}
            </div>

            {/* ── UNIFIED 1v1 FACE-OFF (Zero Box-Soup!) ── */}
            {!isMulti ? (
              <div className="grid grid-cols-2 divide-x divide-white/[0.06] relative">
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
                      className={`px-3 pt-3.5 pb-4 flex flex-col items-center text-center relative transition-colors ${
                        playerResigned
                          ? 'opacity-40 grayscale'
                          : isWinner
                          ? 'bg-emerald-500/[0.09]'
                          : isLoser
                          ? 'bg-black/[0.15] opacity-80'
                          : isMe
                          ? 'bg-amber-500/[0.03]'
                          : ''
                      }`}
                    >
                      {/* Subtle bottom result indicator bar */}
                      {isWinner && (
                        <div className="absolute inset-x-0 bottom-0 h-[3px] bg-emerald-400" />
                      )}

                      {/* Manager Eyebrow */}
                      <div className="flex items-center justify-center gap-1 mb-2.5 min-h-[14px]">
                        <span
                          className={`text-[10px] font-bold uppercase tracking-[0.12em] truncate ${
                            isMe ? 'text-amber-300' : 'text-slate-400'
                          }`}
                        >
                          {p.name}
                        </span>
                        {isMe && (
                          <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0" title="You" />
                        )}
                      </div>

                      {/* Portrait with corner badge (no wasted blank vertical row) */}
                      <div className="relative mb-2.5">
                        {playerResigned ? (
                          <div className="w-[74px] h-[74px] rounded-2xl bg-white/[0.04] flex items-center justify-center">
                            <span className="font-display text-xs font-extrabold text-slate-500">OUT</span>
                          </div>
                        ) : (
                          <PlayerAvatar
                            player={card}
                            roleHint={getRoleHint(card?.primaryRole)}
                            country={country}
                            size="md"
                            className={`w-[74px] h-[74px] rounded-2xl ${
                              card?.isDummy ? 'grayscale opacity-60 border border-dashed border-rose-400/50' : ''
                            }`}
                          />
                        )}

                        {!playerResigned && (isC || isVC || isRare) && (
                          <div className="absolute -top-1.5 -right-2 z-20">
                            {isC ? (
                              <span className="px-1.5 py-[2px] rounded-md bg-amber-400 text-[#0B0E14] text-[8px] font-extrabold uppercase inline-flex items-center gap-0.5 shadow-md leading-none">
                                <Crown className="w-2.5 h-2.5" /> C
                              </span>
                            ) : isVC ? (
                              <span className="px-1.5 py-[2px] rounded-md bg-emerald-400 text-[#0B0E14] text-[8px] font-extrabold uppercase inline-flex items-center gap-0.5 shadow-md leading-none">
                                <Shield className="w-2.5 h-2.5" /> VC
                              </span>
                            ) : (
                              <span className="px-1.5 py-[2px] rounded-md bg-gradient-to-r from-amber-300 to-amber-500 text-[#1A1407] text-[7.5px] font-extrabold uppercase inline-flex items-center gap-0.5 shadow-md leading-none">
                                <Sparkles className="w-2 h-2" /> Rare
                              </span>
                            )}
                          </div>
                        )}
                      </div>

                      {/* Cricketer Name */}
                      <div className="font-display text-[17px] font-extrabold uppercase tracking-wide text-white leading-[1.05] line-clamp-2 min-h-[36px] flex items-center justify-center px-1">
                        {playerResigned ? 'Resigned' : card?.name || '—'}
                      </div>

                      {/* Score */}
                      <div
                        className={`font-display text-[48px] font-extrabold leading-none tabular-nums mt-1.5 mb-2 ${
                          playerResigned
                            ? 'text-slate-600'
                            : card?.isDummy
                            ? 'text-rose-400'
                            : isWinner
                            ? 'text-emerald-300'
                            : isLoser
                            ? 'text-slate-400'
                            : 'text-white'
                        }`}
                      >
                        {playerResigned ? '—' : <AnimatedScore value={active.finalScore[idx]} duration={460} />}
                      </div>

                      {/* Clean single-line breakdown */}
                      {!playerResigned && (
                        <BreakdownLine bd={bd} boost={boost} isWorstXI={isWorstXI} />
                      )}

                      {/* Slot Result Tag */}
                      {phase === 'SLOT_RESULT' && isWinner && (
                        <div className="mt-2 inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-wider text-emerald-300">
                          <Check className="w-3 h-3" />
                          {earned > 0 ? `Won • +${earned}⚡` : 'Won'}
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Crisp Center VS Divider Chip */}
                <div className="pointer-events-none absolute left-1/2 top-[68px] -translate-x-1/2 w-7 h-7 rounded-full bg-[#0D131D] border border-white/15 shadow-md flex items-center justify-center font-display text-[10px] font-extrabold text-slate-300 tracking-wider">
                  VS
                </div>
              </div>
            ) : (
              /* Clean 3–6P Ranked List inside unified card */
              <div className="divide-y divide-white/[0.05]">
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
                      className={`px-3.5 py-2.5 flex items-center justify-between gap-2.5 transition-colors ${
                        resigned
                          ? 'opacity-40 grayscale'
                          : isWinner
                          ? 'bg-emerald-500/[0.11]'
                          : isMe
                          ? 'bg-amber-500/[0.07]'
                          : ''
                      }`}
                    >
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
                            className={`shrink-0 rounded-xl ${
                              card?.isDummy ? 'grayscale opacity-60 border border-dashed border-rose-400/50' : ''
                            }`}
                          />
                        )}

                        <div className="min-w-0 flex-1">
                          <div className="flex items-center gap-1 min-w-0">
                            <span
                              className={`text-[9.5px] font-bold uppercase tracking-wider truncate ${
                                isMe ? 'text-amber-300' : 'text-slate-400'
                              }`}
                            >
                              {p.name}
                            </span>
                            {isC && !resigned && (
                              <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7px] font-extrabold uppercase leading-none">
                                C
                              </span>
                            )}
                            {isVC && !resigned && (
                              <span className="px-1 py-[1px] rounded bg-emerald-400 text-[#0B0E14] text-[7px] font-extrabold uppercase leading-none">
                                VC
                              </span>
                            )}
                          </div>
                          <div className="flex items-center gap-1.5 mt-0.5 min-w-0">
                            <span className="font-display text-[15px] font-extrabold uppercase text-white truncate leading-none">
                              {resigned ? 'Resigned' : card?.name || '—'}
                            </span>
                            {isRare && (
                              <span className="text-[8px] font-bold text-amber-300 uppercase shrink-0">
                                ★
                              </span>
                            )}
                          </div>
                        </div>
                      </div>

                      <div className="text-right shrink-0">
                        <div
                          className={`font-display text-2xl font-extrabold leading-none tabular-nums ${
                            resigned
                              ? 'text-slate-600'
                              : card?.isDummy
                              ? 'text-rose-400'
                              : isWinner
                              ? 'text-emerald-300'
                              : 'text-white'
                          }`}
                        >
                          {resigned ? '—' : <AnimatedScore value={score} duration={420} />}
                        </div>
                        <div className="text-[9px] font-medium text-slate-400 mt-0.5 tabular-nums leading-none">
                          {boost > 0 ? (
                            <span className="text-amber-300">{isWorstXI ? `-${boost}` : `+${boost}`} boost</span>
                          ) : earned > 0 && phase === 'SLOT_RESULT' ? (
                            <span className="text-emerald-300">+{earned}⚡</span>
                          ) : !resigned && bd ? (
                            <span>{bd.positionalRating} base</span>
                          ) : null}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}

            {/* Quip / Trap Alert Footer Band */}
            {activeQuips.length > 0 && (
              <div className="px-3.5 py-2 bg-rose-500/[0.08] border-t border-rose-500/20 text-[11px] text-rose-200 flex items-center gap-2">
                <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                <span className="leading-snug">{activeQuips[0]}</span>
              </div>
            )}

            {/* Stolen Banner */}
            {phase === 'SLOT_RESULT' &&
              active.stolenByIndex !== null &&
              active.winnerIndex === active.stolenByIndex && (
                <div className="px-3.5 py-2 bg-amber-500/[0.10] border-t border-amber-400/25 text-center font-display text-base font-extrabold uppercase tracking-wider text-amber-300">
                  ⚡ {players[active.stolenByIndex]?.name} stole this slot
                </div>
              )}

            {/* Clutch / Counter Boost Window */}
            {(phase === 'CLUTCH' || phase === 'COUNTER') && active.eligibleBoosterIndex !== null && (
              <div className={`p-3 border-t border-white/[0.06] bg-[#0C121C] ${isMulti ? 'sticky bottom-2 z-30' : ''}`}>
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
        <div className="rounded-2xl bg-[#111722] border border-white/[0.08] p-8 text-center relative z-10">
          <div className="font-display text-2xl font-extrabold text-amber-300 uppercase tracking-wider animate-pulse">
            Setting the Stage...
          </div>
          <p className="text-xs text-slate-400 mt-1.5">
            Scoring positional ratings &amp; secret captains
          </p>
        </div>
      )}

      {/* ── Shared Broadcast Scorecard Table ── */}
      <ScorecardTable
        players={players}
        slotResults={slotResults}
        totals={totals}
        myIndex={myIndex}
        isMulti={isMulti}
        expanded={isFinished}
      />

      {/* Docked Emoji Bar */}
      <div className="mt-auto relative z-10">
        <EmojiReactions emojis={emojis} onSend={onSendEmoji} compact />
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
