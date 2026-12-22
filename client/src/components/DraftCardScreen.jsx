import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  RefreshCw,
  RotateCcw,
  Volume2,
  VolumeX,
  ShieldAlert,
  Sparkles,
  AlertTriangle,
  Flag
} from 'lucide-react';
import PlayerMiniCard from './PlayerMiniCard';
import SlotGrid from './SlotGrid';
import EmojiReactions from './EmojiReactions';
import PlayerAvatar from './PlayerAvatar';
import { COUNTRY_META, getRoleHint, SPRING_CONFIG } from '../utils/constants';

export default function DraftCardScreen({
  roomState,
  socketId,
  emojis,
  onPickCardSlot,
  onSinglePass,
  onTriplePass,
  onVetoCard,
  onSendEmoji,
  onRequestResign,
  onOpenTeams,
  onLeaveRoom,
  showToast,
  muted,
  onToggleMute,
  sound
}) {
  const turnDurationSec = roomState.settings?.turnDurationSec || 25;
  const turnDurationMs = turnDurationSec * 1000;
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [remainingMs, setRemainingMs] = useState(turnDurationMs);
  const [mysteryModal, setMysteryModal] = useState(null);
  const [dummyModal, setDummyModal] = useState(null);
  const [recentPickSlot, setRecentPickSlot] = useState(null);

  // Card flip (Single Pass) & deck gather/spread shuffle (Reroll Pass) animation state
  const [flipKeys, setFlipKeys] = useState([0, 0, 0]);
  const [flippingSlots, setFlippingSlots] = useState([false, false, false]);
  const [shuffleKey, setShuffleKey] = useState(0);
  const [isShuffling, setIsShuffling] = useState(false);

  const prevMetaRef = useRef({ turnKey: '', ids: [] });
  const lastMysterySeqRef = useRef(0);
  const lastDummySeqRef = useRef(0);
  const lastTickSecRef = useRef(-1);

  const players = roomState.players || [];
  const activePlayer = players[roomState.activePlayerIndex];
  const me = players.find((p) => p.id === socketId) || players[0];
  const isResigned = Boolean(me?.resigned);
  const isMyTurn = !isResigned && activePlayer?.id === socketId;
  const offeredCards = roomState.currentOfferedCards || [];
  const vetoedIds = roomState.vetoedCardIds || [];
  const gameMode = roomState.settings.gameMode;
  const isMysteryRound = roomState.settings.enableMysteryRound && roomState.round === 6;

  const selectedCard = offeredCards.find((c) => c.id === selectedCardId && !vetoedIds.includes(c.id)) || null;

  // Detect Single Pass (1 card changed on same turn -> 3D flip) & Reroll Pass (3 cards changed -> deck shuffle spread)
  useEffect(() => {
    const turnKey = `${roomState.round}-${roomState.activePlayerIndex}`;
    const nextIds = offeredCards.map((c) => c.id);
    const prev = prevMetaRef.current;

    if (prev.turnKey === turnKey && prev.ids.length === nextIds.length && nextIds.length > 0) {
      const changedIndices = [];
      for (let i = 0; i < nextIds.length; i++) {
        if (prev.ids[i] !== nextIds[i]) changedIndices.push(i);
      }

      if (changedIndices.length === 1) {
        const idx = changedIndices[0];
        setFlippingSlots((arr) => {
          const copy = [...arr];
          copy[idx] = false;
          return copy;
        });
        setFlipKeys((arr) => {
          const copy = [...arr];
          copy[idx] += 1;
          return copy;
        });
      } else if (changedIndices.length >= 2) {
        setIsShuffling(false);
        setShuffleKey((k) => k + 1);
      }
    } else if (prev.turnKey !== turnKey && nextIds.length > 0) {
      // Fresh deal on turn transition: quick fan-out deal
      setIsShuffling(false);
      setFlippingSlots([false, false, false]);
      setShuffleKey((k) => k + 1);
    }

    prevMetaRef.current = { turnKey, ids: nextIds };
  }, [offeredCards, roomState.round, roomState.activePlayerIndex]);

  // Sync timer smoothly
  useEffect(() => {
    const update = () => {
      const diff = Math.max(0, (roomState.timerEndsAt || 0) - Date.now());
      setRemainingMs(diff);
      const sec = Math.ceil(diff / 1000);
      if (isMyTurn && sec <= 5 && sec > 0 && sec !== lastTickSecRef.current) {
        lastTickSecRef.current = sec;
        sound.playTick();
      }
    };
    update();
    const id = setInterval(update, 100);
    return () => clearInterval(id);
  }, [roomState.timerEndsAt, isMyTurn, sound]);

  // Clear selection when turn changes or card gets held
  useEffect(() => {
    if (!isMyTurn) {
      setSelectedCardId(null);
    } else if (selectedCardId && vetoedIds.includes(selectedCardId)) {
      setSelectedCardId(null);
    } else if (selectedCardId && !offeredCards.some((c) => c.id === selectedCardId)) {
      setSelectedCardId(null);
    }
  }, [isMyTurn, vetoedIds, offeredCards, selectedCardId]);

  // Trigger dramatic Round 6 Mystery Flip reveal
  useEffect(() => {
    const reveal = roomState.lastMysteryReveal;
    if (reveal && reveal.seq !== lastMysterySeqRef.current) {
      lastMysterySeqRef.current = reveal.seq;
      setMysteryModal(reveal);
      sound.playFlip();
      const t = setTimeout(() => setMysteryModal(null), 2600);
      return () => clearTimeout(t);
    }
  }, [roomState.lastMysteryReveal, sound]);

  // Trigger dramatic Trap Dummy reveal when a player falls for a bluff card
  useEffect(() => {
    const reveal = roomState.lastDummyReveal;
    if (reveal && reveal.seq !== lastDummySeqRef.current) {
      lastDummySeqRef.current = reveal.seq;
      setDummyModal(reveal);
      sound.playVeto();
      const t = setTimeout(() => setDummyModal(null), 2800);
      return () => clearTimeout(t);
    }
  }, [roomState.lastDummyReveal, sound]);

  const timerPct = Math.max(0, Math.min(100, (remainingMs / turnDurationMs) * 100));
  const timerSec = Math.ceil(remainingMs / 1000);
  const timerDanger = timerSec <= Math.min(6, Math.max(3, Math.floor(turnDurationSec * 0.25)));

  const handleSelectCard = (cardId) => {
    if (!isMyTurn) return;
    sound.playTap();
    setSelectedCardId((prev) => (prev === cardId ? null : cardId));
  };

  const handleSlotPick = async (slotIndex) => {
    if (!selectedCard) return;
    sound.playLock();
    setRecentPickSlot(slotIndex);
    setTimeout(() => setRecentPickSlot(null), 700);
    const res = await onPickCardSlot(selectedCard.id, slotIndex);
    if (!res?.ok) showToast(res?.error || 'Could not assign slot', 'rose');
    else setSelectedCardId(null);
  };

  const handleSinglePass = async (cardId, slotIndex = 0) => {
    sound.playPass();
    // Play first half of 3D flip immediately for tactile instant feedback
    setFlippingSlots((arr) => {
      const copy = [...arr];
      copy[slotIndex] = true;
      return copy;
    });
    const waitFlip = new Promise((r) => setTimeout(r, 170));
    const [res] = await Promise.all([onSinglePass(cardId), waitFlip]);
    if (!res?.ok) {
      setFlippingSlots((arr) => {
        const copy = [...arr];
        copy[slotIndex] = false;
        return copy;
      });
      showToast(res?.error || 'Cannot swap card', 'rose');
    } else if (selectedCardId === cardId) {
      setSelectedCardId(null);
    }
  };

  const handleTriplePass = async () => {
    sound.playPass();
    setSelectedCardId(null);
    // Gather cards into center tilted deck before spreading out the new deal
    setIsShuffling(true);
    const waitGather = new Promise((r) => setTimeout(r, 260));
    const [res] = await Promise.all([onTriplePass(), waitGather]);
    if (!res?.ok) {
      setIsShuffling(false);
      showToast(res?.error || 'Cannot reroll all', 'rose');
    }
  };

  const handleVeto = async (cardId) => {
    sound.playVeto();
    const res = await onVetoCard(cardId);
    if (!res?.ok) showToast(res?.error || 'Cannot hold card', 'rose');
  };

  const canVetoNow =
    !isMyTurn &&
    !isResigned &&
    roomState.settings.enableVeto &&
    Boolean(me?.vetoAvailable) &&
    vetoedIds.length === 0;

  return (
    <div className="min-h-[100dvh] flex flex-col relative">
      {/* Subtle stadium spotlight glow */}
      <div className="absolute inset-x-0 top-0 h-44 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.10),transparent_65%)]" />

      {/* Top Edge Turn Clock Linear Timer Bar */}
      <div className="w-full h-[4px] bg-white/[0.06] shrink-0 overflow-hidden relative z-10">
        <div
          className={`h-full transition-[width] duration-100 ease-linear ${
            timerDanger
              ? 'bg-gradient-to-r from-rose-500 to-rose-400 shadow-[0_0_10px_#F43F5E]'
              : 'bg-gradient-to-r from-amber-500 to-amber-300 shadow-[0_0_10px_#F59E0B]'
          }`}
          style={{ width: `${timerPct}%` }}
        />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col px-3 pt-2.5 pb-3 relative z-10 gap-2">
        {/* Top Header */}
        <div className="flex items-center justify-between gap-2 shrink-0">
          <div
            className={`px-3 py-1.5 rounded-full flex items-center gap-2 min-w-0 transition ${
              isMyTurn
                ? 'bg-amber-500/15 ring-1 ring-amber-500/70 shadow-[0_0_18px_rgba(245,158,11,0.18)]'
                : 'surface-card'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full shrink-0 ${
                isMyTurn ? 'bg-amber-400 animate-pulse' : 'bg-slate-500'
              }`}
            />
            <span className="font-display text-[17px] font-extrabold uppercase tracking-wide text-white truncate leading-none">
              {isMyTurn ? 'Your Turn' : `${activePlayer?.name}'s Turn`}
            </span>
            <span
              className={`font-display text-lg font-extrabold tabular-nums leading-none ${
                timerDanger ? 'text-rose-400' : 'text-amber-300'
              }`}
            >
              {timerSec}s
            </span>
          </div>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              onClick={isResigned ? onLeaveRoom : onRequestResign}
              aria-label={isResigned ? 'Leave Match' : 'Resign Match'}
              title={isResigned ? 'Leave Match' : 'Resign Match'}
              className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-rose-400/85 hover:text-rose-300 hover:ring-1 hover:ring-rose-500/45 active:scale-95 transition"
            >
              <Flag className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={onToggleMute}
              aria-label="Toggle Sound"
              className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition"
            >
              {muted ? <VolumeX className="w-3.5 h-3.5" /> : <Volume2 className="w-3.5 h-3.5" />}
            </button>
            <button
              onClick={onOpenTeams}
              aria-label="View Squads"
              className="h-9 px-2.5 rounded-full surface-card flex items-center gap-1.5 text-[11px] font-bold text-white ring-1 ring-white/[0.08] hover:ring-amber-400/60 active:scale-95 transition"
            >
              <Users className="w-3.5 h-3.5 text-amber-400" />
              <span>Squads</span>
              <span className="px-1 py-[1px] rounded-full bg-amber-500/20 text-amber-300 text-[9px] font-extrabold leading-none tabular-nums">
                {players.length}
              </span>
            </button>
          </div>
        </div>

        {/* Clean Round & Remaining Passes Status Strip */}
        <div className="flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="px-2 py-1 rounded-lg bg-white/[0.07] text-[10px] font-extrabold uppercase tracking-wider text-white shrink-0 tabular-nums">
              RD {roomState.round}/11
            </span>
            <span className="text-[10.5px] font-semibold text-slate-400 truncate">
              {gameMode}
            </span>
            {isMysteryRound && (
              <span className="inline-flex items-center gap-0.5 px-1.5 py-0.5 rounded-md bg-amber-500/20 text-amber-300 text-[8.5px] font-extrabold uppercase tracking-wider animate-pulse shrink-0">
                <Sparkles className="w-2.5 h-2.5" />
                R6
              </span>
            )}
          </div>

          {/* Crisp Remaining Pass Pills */}
          <div className="flex items-center gap-1.5 shrink-0">
            <div
              title="Remaining Single Passes"
              className={`h-[26px] pl-2 pr-1.5 rounded-lg inline-flex items-center gap-1.5 ring-1 transition ${
                (me?.singlePassesLeft ?? 0) > 0
                  ? 'bg-[#141A25] ring-white/15 text-slate-100'
                  : 'bg-white/[0.02] ring-white/[0.06] text-slate-600'
              }`}
            >
              <RotateCcw className={`w-3 h-3 ${(me?.singlePassesLeft ?? 0) > 0 ? 'text-sky-300' : 'text-slate-600'}`} />
              <span className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                Single
              </span>
              <span
                className={`min-w-[18px] h-[18px] px-1 rounded flex items-center justify-center font-display text-[13px] font-extrabold leading-none tabular-nums ${
                  (me?.singlePassesLeft ?? 0) > 0
                    ? 'bg-sky-500/20 text-sky-200'
                    : 'bg-white/[0.05] text-slate-600'
                }`}
              >
                {me?.singlePassesLeft ?? 0}
              </span>
            </div>

            <div
              title="Remaining Reroll Passes"
              className={`h-[26px] pl-2 pr-1.5 rounded-lg inline-flex items-center gap-1.5 ring-1 transition ${
                (me?.triplePassesLeft ?? 0) > 0
                  ? 'bg-amber-500/[0.08] ring-amber-400/40 text-amber-100'
                  : 'bg-white/[0.02] ring-white/[0.06] text-slate-600'
              }`}
            >
              <RefreshCw className={`w-3 h-3 ${(me?.triplePassesLeft ?? 0) > 0 ? 'text-amber-300' : 'text-slate-600'}`} />
              <span className="text-[9px] font-bold uppercase tracking-wider text-amber-200/75">
                Reroll
              </span>
              <span
                className={`min-w-[18px] h-[18px] px-1 rounded flex items-center justify-center font-display text-[13px] font-extrabold leading-none tabular-nums ${
                  (me?.triplePassesLeft ?? 0) > 0
                    ? 'bg-amber-400/25 text-amber-200'
                    : 'bg-white/[0.05] text-slate-600'
                }`}
              >
                {me?.triplePassesLeft ?? 0}
              </span>
            </div>
          </div>
        </div>

        {/* 3 Vertical Collector-Grade Player Cards (with 3D perspective for Single Pass flip & spread shuffle) */}
        <div className="grid grid-cols-3 gap-2 pt-1.5 shrink-0" style={{ perspective: '1000px' }}>
          {offeredCards.map((card, slotIndex) => (
            <PlayerMiniCard
              key={slotIndex}
              slotIndex={slotIndex}
              card={card}
              selected={selectedCardId === card.id}
              vetoed={vetoedIds.includes(card.id)}
              isMyTurn={isMyTurn}
              canSinglePass={(me?.singlePassesLeft ?? 0) > 0}
              canVeto={canVetoNow}
              isShuffling={isShuffling}
              isFlipping={flippingSlots[slotIndex]}
              flipKey={flipKeys[slotIndex]}
              shuffleKey={shuffleKey}
              onSelect={handleSelectCard}
              onSinglePass={handleSinglePass}
              onVeto={handleVeto}
            />
          ))}
        </div>

        {/* Action Bar: Reroll All 3 OR Opponent Hold Status */}
        <div className="shrink-0">
          {isMyTurn ? (
            <button
              type="button"
              disabled={(me?.triplePassesLeft ?? 0) <= 0 || isShuffling}
              onClick={handleTriplePass}
              className={`w-full h-[38px] rounded-xl flex items-center justify-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] transition ${
                (me?.triplePassesLeft ?? 0) > 0
                  ? 'surface-card ring-1 ring-amber-500/40 text-amber-300 hover:bg-amber-500/12 active:scale-[0.98]'
                  : 'surface-inner text-slate-600 cursor-not-allowed'
              }`}
            >
              <RefreshCw className={`w-3.5 h-3.5 ${isShuffling ? 'animate-spin' : ''}`} />
              Reroll All 3 ({me?.triplePassesLeft ?? 0} left) • +5s
            </button>
          ) : (
            <div
              className={`w-full h-[38px] rounded-xl flex items-center justify-center gap-2 text-[10.5px] font-bold tracking-wide transition ${
                canVetoNow
                  ? 'bg-rose-500/14 ring-1 ring-rose-400/50 text-rose-200'
                  : 'surface-card text-slate-400'
              }`}
            >
              <ShieldAlert className={`w-3.5 h-3.5 ${canVetoNow ? 'text-rose-400' : 'text-slate-500'}`} />
              {isResigned
                ? 'You resigned — spectating remaining managers'
                : canVetoNow
                ? 'Tap HOLD on any card to block it'
                : vetoedIds.length > 0
                ? 'Card held — opponent has 2 choices'
                : `Waiting for ${activePlayer?.name}`}
            </div>
          )}
        </div>

        {/* Your Playing XI Section Header */}
        <div className="flex items-center justify-between px-0.5 shrink-0 pt-0.5">
          <span className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-slate-200">
            Playing XI{' '}
            <span className="text-amber-300 tabular-nums">
              {me?.roster.filter(Boolean).length || 0}/11
            </span>
          </span>
          {selectedCard ? (
            <span className="text-[10px] font-bold text-amber-300 truncate max-w-[190px]">
              {selectedCard.isMystery ? 'Blind pick — tap any slot' : `Tap slot for ${selectedCard.name}`}
            </span>
          ) : (
            <span className="text-[9.5px] font-semibold uppercase tracking-wider text-slate-500">
              Lineup Sheet
            </span>
          )}
        </div>

        {/* Official Lineup Sheet (11 crisp numbered rows inside one card) */}
        <div className="shrink-0">
          <SlotGrid
            roster={me?.roster || []}
            selectedCard={selectedCard}
            isMyTurn={isMyTurn}
            onSlotPick={handleSlotPick}
            highlightIndices={recentPickSlot !== null ? [recentPickSlot] : []}
          />
        </div>

        {/* Docked Live Emoji Bar */}
        <div className="shrink-0 mt-auto pt-0.5">
          <EmojiReactions emojis={emojis} onSend={onSendEmoji} compact />
        </div>
      </div>

      {/* Round 6 Mystery Flip Reveal Overlay (tap to dismiss) */}
      <AnimatePresence>
        {mysteryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setMysteryModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md px-6 cursor-pointer"
          >
            <motion.div
              initial={{ rotateY: 90, scale: 0.72 }}
              animate={{ rotateY: 0, scale: 1 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={SPRING_CONFIG}
              className="w-full max-w-[310px] rounded-3xl p-6 text-center hero-panel ring-1 ring-amber-400/85 shadow-[0_0_55px_rgba(245,158,11,0.38)] card-shimmer relative overflow-hidden"
            >
              <div className="absolute inset-x-0 top-0 h-[3px] bg-white/10">
                <motion.div
                  initial={{ width: '100%' }}
                  animate={{ width: '0%' }}
                  transition={{ duration: 2.6, ease: 'linear' }}
                  className="h-full bg-gradient-to-r from-amber-500 to-yellow-300"
                />
              </div>

              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold uppercase tracking-[0.18em] mb-3">
                <Sparkles className="w-3 h-3" />
                Mystery Unmasked
              </div>
              <div className="text-xs text-slate-300 mb-3">
                {mysteryModal.playerName} locked into <strong className="text-white">{mysteryModal.slotName}</strong>
              </div>
              <div className="flex justify-center mb-2">
                <PlayerAvatar
                  player={mysteryModal.revealedPlayer}
                  roleHint={getRoleHint(mysteryModal.revealedPlayer.primaryRole)}
                  country={COUNTRY_META[mysteryModal.revealedPlayer.country] || COUNTRY_META.NZ}
                  size="lg"
                />
              </div>
              <div className="font-display text-4xl font-extrabold uppercase gold-metallic-text leading-none mt-1">
                {mysteryModal.revealedPlayer.name}
              </div>
              <div className="mt-2.5 text-xs font-semibold text-amber-200">
                {mysteryModal.revealedPlayer.country} •{' '}
                {getRoleHint(mysteryModal.revealedPlayer.primaryRole).label}
                {mysteryModal.revealedPlayer.handedness ? ` • ${mysteryModal.revealedPlayer.handedness}` : ''}
              </div>
              {mysteryModal.revealedPlayer.isDummy && (
                <div className="mt-2 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-rose-500/25 ring-1 ring-rose-400/60 text-rose-200 text-[10px] font-extrabold uppercase tracking-wider">
                  <AlertTriangle className="w-3 h-3" />
                  Trap Dummy • 9 pts!
                </div>
              )}
              <div className="mt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Tap anywhere to continue
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trap Dummy Bluff Reveal Overlay */}
      <AnimatePresence>
        {dummyModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setDummyModal(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/82 backdrop-blur-md px-6 cursor-pointer"
          >
            <motion.div
              initial={{ scale: 0.78, rotate: -3 }}
              animate={{ scale: 1, rotate: 0 }}
              exit={{ scale: 0.88, opacity: 0 }}
              transition={SPRING_CONFIG}
              className="w-full max-w-[310px] rounded-3xl p-6 text-center bg-[#181016] ring-2 ring-rose-500/75 shadow-[0_0_55px_rgba(244,63,94,0.38)] relative overflow-hidden"
            >
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-300 text-[10px] font-extrabold uppercase tracking-[0.18em] mb-3">
                <AlertTriangle className="w-3.5 h-3.5" />
                Trap Exposed!
              </div>
              <div className="text-xs text-slate-300 mb-2">
                {dummyModal.playerName} drafted a decoy into{' '}
                <strong className="text-white">{dummyModal.slotName}</strong>
              </div>
              <div className="font-display text-4xl font-extrabold uppercase text-rose-200 leading-none mt-2">
                {dummyModal.revealedPlayer?.name}
              </div>
              <div className="mt-3 px-4 py-2 rounded-2xl bg-rose-950/60 border border-dashed border-rose-400/50 inline-flex flex-col items-center">
                <span className="text-[9px] font-bold uppercase tracking-[0.2em] text-rose-300">
                  Dummy Card Rating
                </span>
                <span className="font-display text-5xl font-extrabold text-rose-400 leading-none mt-0.5">
                  9
                </span>
              </div>
              <div className="mt-4 text-[10px] font-medium uppercase tracking-[0.16em] text-slate-500">
                Tap anywhere to continue
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
