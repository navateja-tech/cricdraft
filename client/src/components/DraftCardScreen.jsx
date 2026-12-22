import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Users,
  RefreshCw,
  Volume2,
  VolumeX,
  ShieldAlert,
  Sparkles,
  Flag
} from 'lucide-react';
import PlayerMiniCard from './PlayerMiniCard';
import SlotGrid from './SlotGrid';
import TeamsSheet from './TeamsSheet';
import EmojiReactions from './EmojiReactions';
import { getRoleHint, SPRING_CONFIG } from '../utils/constants';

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
  onLeaveRoom,
  showToast,
  muted,
  onToggleMute,
  sound
}) {
  const [selectedCardId, setSelectedCardId] = useState(null);
  const [showTeams, setShowTeams] = useState(false);
  const [remainingMs, setRemainingMs] = useState(25000);
  const [mysteryModal, setMysteryModal] = useState(null);
  const lastMysterySeqRef = useRef(0);
  const lastTickSecRef = useRef(-1);

  const players = roomState.players || [];
  const activePlayer = players[roomState.activePlayerIndex];
  const me = players.find((p) => p.id === socketId) || players[0];
  const isResigned = Boolean(me?.resigned);
  const isMyTurn = !isResigned && activePlayer?.id === socketId;
  const offeredCards = roomState.currentOfferedCards || [];
  const vetoedIds = roomState.vetoedCardIds || [];
  const format = roomState.settings.format;
  const isMysteryRound = roomState.settings.enableMysteryRound && roomState.round === 6;

  const selectedCard = offeredCards.find((c) => c.id === selectedCardId && !vetoedIds.includes(c.id)) || null;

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

  // Clear selection when turn changes or card gets vetoed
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

  const timerPct = Math.max(0, Math.min(100, (remainingMs / 25000) * 100));
  const timerSec = Math.ceil(remainingMs / 1000);
  const timerDanger = timerSec <= 6;

  const handleSelectCard = (cardId) => {
    if (!isMyTurn) return;
    sound.playTap();
    setSelectedCardId((prev) => (prev === cardId ? null : cardId));
  };

  const handleSlotPick = async (slotIndex) => {
    if (!selectedCard) return;
    sound.playLock();
    const res = await onPickCardSlot(selectedCard.id, slotIndex);
    if (!res?.ok) showToast(res?.error || 'Could not assign slot', 'rose');
    else setSelectedCardId(null);
  };

  const handleSinglePass = async (cardId) => {
    sound.playPass();
    const res = await onSinglePass(cardId);
    if (!res?.ok) showToast(res?.error || 'Cannot swap card', 'rose');
    else if (selectedCardId === cardId) setSelectedCardId(null);
  };

  const handleTriplePass = async () => {
    sound.playPass();
    const res = await onTriplePass();
    if (!res?.ok) showToast(res?.error || 'Cannot reroll all', 'rose');
    else setSelectedCardId(null);
  };

  const handleVeto = async (cardId) => {
    sound.playVeto();
    const res = await onVetoCard(cardId);
    if (!res?.ok) showToast(res?.error || 'Cannot veto card', 'rose');
  };

  const canVetoNow =
    !isMyTurn &&
    !isResigned &&
    roomState.settings.enableVeto &&
    Boolean(me?.vetoAvailable) &&
    vetoedIds.length === 0;

  return (
    <div className="h-[100dvh] max-h-[844px] flex flex-col overflow-hidden relative">
      {/* Subtle stadium spotlight glow */}
      <div className="absolute inset-x-0 top-0 h-44 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.10),transparent_65%)]" />

      {/* Top Edge 25s Linear Timer Bar */}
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

      {/* Main Content — tuned for 390×844 zero-scroll fit */}
      <div className="flex-1 flex flex-col px-3 pt-2.5 pb-2 justify-between min-h-0 relative z-10 gap-2">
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
              onClick={() => {
                sound.playTap();
                setShowTeams(true);
              }}
              className="h-9 px-2.5 rounded-full surface-card flex items-center gap-1 text-[11px] font-bold text-white hover:ring-1 hover:ring-amber-500/50 active:scale-95 transition"
            >
              <Users className="w-3.5 h-3.5 text-amber-400" />
              Teams
            </button>
          </div>
        </div>

        {/* Readable Round, Conditions & Token Badges */}
        <div className="flex items-center justify-between gap-1.5 shrink-0">
          <div className="flex items-center gap-1.5 min-w-0">
            <span className="px-2 py-0.5 rounded-full bg-white/[0.06] text-[10px] font-extrabold uppercase tracking-wider text-white shrink-0">
              RD {roomState.round}/11
            </span>
            <span className="text-[10px] font-semibold text-slate-400 truncate">
              {format} • {roomState.settings.pitchCondition}
            </span>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            {isMysteryRound && (
              <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/18 text-amber-300 text-[9px] font-extrabold uppercase tracking-wider animate-pulse">
                <Sparkles className="w-2.5 h-2.5" />
                Wildcard
              </span>
            )}
            <span className="px-2 py-0.5 rounded-full surface-inner text-[9px] font-bold text-slate-200 whitespace-nowrap">
              {me?.singlePassesLeft ?? 0}× Single
            </span>
            <span className="px-2 py-0.5 rounded-full surface-inner text-[9px] font-bold text-amber-300 whitespace-nowrap">
              {me?.triplePassesLeft ?? 0}× Triple
            </span>
          </div>
        </div>

        {/* 3 Vertical Collector-Grade Player Cards */}
        <div className="grid grid-cols-3 gap-2 pt-1.5 shrink-0">
          <AnimatePresence mode="popLayout">
            {offeredCards.map((card) => (
              <PlayerMiniCard
                key={card.id}
                card={card}
                selected={selectedCardId === card.id}
                vetoed={vetoedIds.includes(card.id)}
                isMyTurn={isMyTurn}
                canSinglePass={(me?.singlePassesLeft ?? 0) > 0}
                canVeto={canVetoNow}
                onSelect={handleSelectCard}
                onSinglePass={handleSinglePass}
                onVeto={handleVeto}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Action Bar: Reroll All 3 OR Opponent Veto Status */}
        <div className="shrink-0">
          {isMyTurn ? (
            <button
              type="button"
              disabled={(me?.triplePassesLeft ?? 0) <= 0}
              onClick={handleTriplePass}
              className={`w-full h-[38px] rounded-xl flex items-center justify-center gap-2 text-[10.5px] font-extrabold uppercase tracking-[0.14em] transition ${
                (me?.triplePassesLeft ?? 0) > 0
                  ? 'surface-card ring-1 ring-amber-500/40 text-amber-300 hover:bg-amber-500/12 active:scale-[0.98]'
                  : 'surface-inner text-slate-600 cursor-not-allowed'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" />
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
                ? 'Tap VETO on any card to block it'
                : vetoedIds.length > 0
                ? 'Card vetoed — opponent has 2 choices'
                : `Waiting for ${activePlayer?.name}`}
            </div>
          )}
        </div>

        {/* Your Playing XI Section Header */}
        <div className="flex items-center justify-between px-0.5 shrink-0">
          <span className="font-display text-sm font-extrabold uppercase tracking-[0.14em] text-slate-300">
            Your Playing XI{' '}
            <span className="text-amber-300">{me?.roster.filter(Boolean).length || 0}/11</span>
          </span>
          {selectedCard && (
            <span className="text-[10px] font-bold text-amber-300 truncate max-w-[180px]">
              {selectedCard.isMystery ? 'Blind pick — trust your gut' : selectedCard.name}
            </span>
          )}
        </div>

        {/* Balanced 3-Section Mini Pitch Grid */}
        <div className="shrink-0">
          <SlotGrid
            roster={me?.roster || []}
            selectedCard={selectedCard}
            isMyTurn={isMyTurn}
            onSlotPick={handleSlotPick}
          />
        </div>

        {/* Docked Live Emoji Bar */}
        <div className="shrink-0 mt-auto pt-0.5">
          <EmojiReactions emojis={emojis} onSend={onSendEmoji} compact />
        </div>
      </div>

      {/* Round 6 Mystery Flip Reveal Overlay */}
      <AnimatePresence>
        {mysteryModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/78 backdrop-blur-sm px-6"
          >
            <motion.div
              initial={{ rotateY: 90, scale: 0.72 }}
              animate={{ rotateY: 0, scale: 1 }}
              exit={{ scale: 0.86, opacity: 0 }}
              transition={SPRING_CONFIG}
              className="w-full max-w-[300px] rounded-3xl p-6 text-center surface-card ring-1 ring-amber-400/80 shadow-[0_0_45px_rgba(245,158,11,0.35)]"
            >
              <div className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 text-[10px] font-extrabold uppercase tracking-[0.18em] mb-3">
                <Sparkles className="w-3 h-3" />
                Mystery Unmasked
              </div>
              <div className="text-xs text-slate-300 mb-1">
                {mysteryModal.playerName} locked into {mysteryModal.slotName}
              </div>
              <div className="font-display text-4xl font-extrabold uppercase text-white leading-none mt-2">
                {mysteryModal.revealedPlayer.name}
              </div>
              <div className="mt-2 text-xs font-semibold text-amber-300">
                {mysteryModal.revealedPlayer.country} •{' '}
                {getRoleHint(mysteryModal.revealedPlayer.primaryRole).label} •{' '}
                {mysteryModal.revealedPlayer.handedness}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* See Teams Bottom Sheet */}
      <TeamsSheet
        open={showTeams}
        onClose={() => setShowTeams(false)}
        players={players}
        mySocketId={socketId}
      />
    </div>
  );
}
