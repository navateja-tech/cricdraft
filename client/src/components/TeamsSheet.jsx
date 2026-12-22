import React, { useEffect, useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users, Columns2, Crown, Shield, RotateCcw, RefreshCw, Ban, Eye } from 'lucide-react';
import {
  SLOTS,
  SLOT_ACCENT,
  COUNTRY_META,
  getRoleHint,
  getShortName,
  SPRING_CONFIG
} from '../utils/constants';
import PlayerAvatar from './PlayerAvatar';

export default function TeamsSheet({
  open,
  onClose,
  players = [],
  mySocketId,
  activePlayerIndex = -1,
  status = 'DRAFTING',
  enableVeto = true
}) {
  const myIndex = useMemo(
    () => Math.max(0, players.findIndex((p) => p.id === mySocketId)),
    [players, mySocketId]
  );

  // Pick a sensible default opponent index to watch right away
  const defaultOpponentIdx = useMemo(() => {
    if (players.length <= 1) return 0;
    if (activePlayerIndex >= 0 && activePlayerIndex < players.length && activePlayerIndex !== myIndex) {
      return activePlayerIndex;
    }
    const next = players.findIndex((_, idx) => idx !== myIndex);
    return next !== -1 ? next : 0;
  }, [players, myIndex, activePlayerIndex]);

  const [viewMode, setViewMode] = useState('squad'); // 'squad' | 'compare'
  const [selectedIdx, setSelectedIdx] = useState(defaultOpponentIdx);
  const [compareIdx, setCompareIdx] = useState(defaultOpponentIdx);

  // When opened, default to watching the active opponent (or first opponent)
  useEffect(() => {
    if (open) {
      setSelectedIdx(defaultOpponentIdx);
      setCompareIdx(defaultOpponentIdx);
    }
  }, [open, defaultOpponentIdx]);

  // Escape key closes the sheet cleanly
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose?.();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const safeSelectedIdx = selectedIdx < players.length ? selectedIdx : 0;
  const safeCompareIdx =
    compareIdx < players.length && compareIdx !== myIndex ? compareIdx : defaultOpponentIdx;

  const selectedPlayer = players[safeSelectedIdx];
  const myPlayer = players[myIndex];
  const comparePlayer = players[safeCompareIdx];
  const isDrafting = status === 'DRAFTING';
  const showLeadership = status === 'REVEAL' || status === 'RESULTS';
  const opponents = players
    .map((p, idx) => ({ p, idx }))
    .filter(({ idx }) => idx !== myIndex);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={SPRING_CONFIG}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] max-h-[86dvh] flex flex-col rounded-t-[28px] bg-[#0D121B] ring-1 ring-white/[0.10] shadow-[0_-20px_60px_rgba(0,0,0,0.75)] overflow-hidden"
          >
            {/* Top Grab Handle */}
            <div className="pt-2.5 pb-1 flex justify-center shrink-0">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header + Segmented View Switch */}
            <div className="px-4 pt-1 pb-2.5 flex items-center justify-between gap-2 border-b border-white/[0.06] shrink-0">
              <div className="flex items-center gap-2 min-w-0">
                <div className="w-8 h-8 rounded-xl bg-amber-500/15 ring-1 ring-amber-400/35 flex items-center justify-center shrink-0">
                  <Eye className="w-4 h-4 text-amber-300" />
                </div>
                <div className="min-w-0">
                  <h2 className="font-display text-2xl font-extrabold tracking-wide text-white uppercase leading-none">
                    Live Squads
                  </h2>
                  <p className="text-[10px] font-medium text-slate-400 mt-0.5 leading-none">
                    {players.length} manager{players.length === 1 ? '' : 's'} • tap to inspect
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close Teams"
                className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Mode Switch (Squad Inspector vs Side-by-Side Compare) */}
            {players.length >= 2 && (
              <div className="px-4 pt-2.5 shrink-0">
                <div className="grid grid-cols-2 gap-1 p-1 rounded-2xl bg-[#090D14] ring-1 ring-white/[0.06]">
                  {[
                    { id: 'squad', label: 'Inspect Squad', icon: Users },
                    { id: 'compare', label: 'Compare vs You', icon: Columns2 }
                  ].map(({ id, label, icon: Icon }) => {
                    const active = viewMode === id;
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setViewMode(id)}
                        className={`min-h-[36px] rounded-xl text-[11px] font-bold uppercase tracking-wider inline-flex items-center justify-center gap-1.5 transition active:scale-[0.98] ${
                          active
                            ? 'bg-amber-500/20 text-amber-200 ring-1 ring-amber-400/60 shadow-[0_0_14px_rgba(245,158,11,0.14)]'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        <Icon className="w-3.5 h-3.5" />
                        {label}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* ── TAB 1: SINGLE SQUAD INSPECTOR ── */}
            {viewMode === 'squad' ? (
              <>
                {/* Horizontal Scrollable Manager Pills */}
                <div className="px-4 pt-2.5 pb-2 flex items-center gap-1.5 overflow-x-auto shrink-0 no-scrollbar">
                  {players.map((p, idx) => {
                    const isSelected = idx === safeSelectedIdx;
                    const isMe = p.id === mySocketId;
                    const isTurn = isDrafting && idx === activePlayerIndex && !p.resigned;
                    const filled = p.roster.filter(Boolean).length;

                    return (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedIdx(idx)}
                        className={`shrink-0 px-3 py-1.5 rounded-xl flex items-center gap-2 transition active:scale-95 ${
                          isSelected
                            ? 'bg-amber-500/18 ring-1 ring-amber-400/75 text-white shadow-[0_0_16px_rgba(245,158,11,0.16)]'
                            : 'surface-inner text-slate-300 hover:bg-white/[0.06]'
                        } ${p.resigned ? 'opacity-50' : ''}`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                            p.resigned
                              ? 'bg-rose-500'
                              : isTurn
                              ? 'bg-amber-400 animate-pulse'
                              : p.connected
                              ? 'bg-emerald-400/80'
                              : 'bg-slate-500'
                          }`}
                        />
                        <span className="font-display text-sm font-extrabold uppercase tracking-wide whitespace-nowrap leading-none">
                          {p.name}
                        </span>
                        {isMe && (
                          <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7px] font-extrabold uppercase leading-none">
                            YOU
                          </span>
                        )}
                        <span className="text-[10px] font-bold text-amber-300 tabular-nums leading-none">
                          {p.resigned ? 'OUT' : `${filled}/11`}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Selected Manager Summary + 01–11 Lineup Sheet */}
                <div className="flex-1 overflow-y-auto px-4 pb-5 space-y-2.5">
                  <AnimatePresence mode="wait">
                    {selectedPlayer && (
                      <motion.div
                        key={selectedPlayer.id}
                        initial={{ opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.16 }}
                        className="space-y-2.5"
                      >
                        {/* Compact Status / Token Bar */}
                        <div className="flex items-center justify-between gap-2 px-3 py-2 rounded-xl surface-inner">
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5">
                              <span className="font-display text-lg font-extrabold uppercase text-white truncate leading-none">
                                {selectedPlayer.name}
                              </span>
                              {selectedPlayer.id === mySocketId && (
                                <span className="px-1.5 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[8px] font-extrabold uppercase leading-none">
                                  YOU
                                </span>
                              )}
                              {selectedPlayer.resigned && (
                                <span className="px-1.5 py-[1px] rounded bg-rose-500/20 text-rose-300 text-[8px] font-extrabold uppercase leading-none">
                                  Resigned
                                </span>
                              )}
                            </div>
                            <div className="text-[9.5px] text-slate-400 font-medium mt-0.5">
                              {selectedPlayer.roster.filter(Boolean).length} of 11 slots drafted
                            </div>
                          </div>

                          {isDrafting && (
                            <div className="flex items-center gap-1.5 shrink-0 text-[9.5px] font-bold">
                              <span
                                title="Single Passes left"
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-white/[0.05] text-slate-200 tabular-nums"
                              >
                                <RotateCcw className="w-2.5 h-2.5 text-slate-400" />
                                {selectedPlayer.singlePassesLeft ?? 0}
                              </span>
                              <span
                                title="Reroll Passes left"
                                className="inline-flex items-center gap-1 px-2 py-1 rounded-lg bg-amber-500/12 text-amber-300 tabular-nums"
                              >
                                <RefreshCw className="w-2.5 h-2.5" />
                                {selectedPlayer.triplePassesLeft ?? 0}
                              </span>
                              {enableVeto && (
                                <span
                                  title="Hold Token"
                                  className={`inline-flex items-center gap-1 px-2 py-1 rounded-lg ${
                                    selectedPlayer.vetoAvailable
                                      ? 'bg-rose-500/15 text-rose-300'
                                      : 'bg-white/[0.03] text-slate-500 line-through'
                                  }`}
                                >
                                  <Ban className="w-2.5 h-2.5" />
                                  {selectedPlayer.vetoAvailable ? 'Hold' : 'Used'}
                                </span>
                              )}
                            </div>
                          )}
                        </div>

                        {/* Crisp Official 01–11 Lineup Sheet with Real Portraits */}
                        <div className="hero-panel rounded-2xl overflow-hidden divide-y divide-white/[0.055]">
                          {SLOTS.map((slotName, idx) => {
                            const card = selectedPlayer.roster[idx];
                            const roleHint = card ? getRoleHint(card.primaryRole) : null;
                            const country = card ? COUNTRY_META[card.country] || COUNTRY_META.NZ : null;
                            const canSeeC = showLeadership || selectedPlayer.id === mySocketId;
                            const isC = canSeeC && selectedPlayer.captainIndex === idx;
                            const isVC = canSeeC && selectedPlayer.viceCaptainIndex === idx;

                            return (
                              <div
                                key={slotName}
                                className={`min-h-[48px] px-3 py-1.5 flex items-center justify-between gap-2.5 ${
                                  card ? 'bg-white/[0.015]' : ''
                                }`}
                              >
                                {/* Left: Number + Dot + Slot */}
                                <div className="flex items-center gap-2 shrink-0 w-[124px]">
                                  <span className="font-display text-xs font-bold text-slate-500 tabular-nums w-4 text-right">
                                    {String(idx + 1).padStart(2, '0')}
                                  </span>
                                  <span
                                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                                      card ? SLOT_ACCENT[idx] : 'bg-white/15'
                                    }`}
                                  />
                                  <span
                                    className={`text-[10px] font-semibold uppercase tracking-[0.06em] truncate ${
                                      card ? 'text-slate-300' : 'text-slate-600'
                                    }`}
                                  >
                                    {slotName}
                                  </span>
                                </div>

                                {/* Right: Player Portrait + Name + Role + Flag */}
                                {card ? (
                                  <div className="flex items-center gap-2 min-w-0 flex-1 justify-end">
                                    <div className="min-w-0 text-right">
                                      <div className="flex items-center justify-end gap-1">
                                        {card.isDummy && (
                                          <span className="px-1 py-[1px] rounded bg-rose-500/20 text-rose-300 text-[7px] font-extrabold uppercase leading-none shrink-0">
                                            DUMMY
                                          </span>
                                        )}
                                        {!card.isDummy && card.cardType === 'rare' && (
                                          <span className="px-1 py-[1px] rounded bg-amber-400/25 text-amber-200 text-[7px] font-extrabold uppercase leading-none shrink-0">
                                            RARE
                                          </span>
                                        )}
                                        {isC && (
                                          <span className="px-1 py-[1px] rounded bg-amber-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase inline-flex items-center gap-0.5 shrink-0 leading-none">
                                            <Crown className="w-2 h-2" /> C
                                          </span>
                                        )}
                                        {isVC && (
                                          <span className="px-1 py-[1px] rounded bg-emerald-400 text-[#0B0E14] text-[7.5px] font-extrabold uppercase inline-flex items-center gap-0.5 shrink-0 leading-none">
                                            <Shield className="w-2 h-2" /> VC
                                          </span>
                                        )}
                                        <span className="font-display text-[15px] font-extrabold uppercase tracking-wide text-white truncate leading-none">
                                          {card.name}
                                        </span>
                                      </div>
                                      <div className="flex items-center justify-end gap-1.5 mt-0.5">
                                        <span className="text-[9px] text-slate-400 font-medium truncate">
                                          {roleHint.label} • {card.handedness}
                                        </span>
                                        {card.countryImageUrl ? (
                                          <img
                                            src={card.countryImageUrl}
                                            alt={card.country}
                                            referrerPolicy="no-referrer"
                                            className="w-3.5 h-2.5 rounded-[1px] object-cover shrink-0"
                                          />
                                        ) : (
                                          <span className="text-[9px] font-bold text-amber-300/85">
                                            {card.country}
                                          </span>
                                        )}
                                      </div>
                                    </div>
                                    <PlayerAvatar
                                      player={card}
                                      roleHint={roleHint}
                                      country={country}
                                      size="sm"
                                      className="shrink-0"
                                    />
                                  </div>
                                ) : (
                                  <span className="text-[10px] font-medium text-slate-600 italic pr-1">
                                    Open slot
                                  </span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </>
            ) : (
              /* ── TAB 2: SIDE-BY-SIDE COMPARE (YOU vs CHOSEN RIVAL) ── */
              <>
                {/* Opponent Picker Row (shown when 3–6 players so user chooses whom to compare against) */}
                {opponents.length > 1 && (
                  <div className="px-4 pt-2.5 pb-1 flex items-center gap-1.5 overflow-x-auto shrink-0 no-scrollbar">
                    <span className="text-[9.5px] font-bold uppercase tracking-wider text-slate-500 shrink-0 mr-1">
                      vs
                    </span>
                    {opponents.map(({ p, idx }) => {
                      const active = idx === safeCompareIdx;
                      return (
                        <button
                          key={p.id}
                          type="button"
                          onClick={() => setCompareIdx(idx)}
                          className={`shrink-0 px-2.5 py-1 rounded-xl text-[11px] font-display font-bold uppercase tracking-wide transition active:scale-95 ${
                            active
                              ? 'bg-amber-500/18 ring-1 ring-amber-400/75 text-amber-200'
                              : 'surface-inner text-slate-300 hover:bg-white/[0.06]'
                          }`}
                        >
                          {p.name}
                        </button>
                      );
                    })}
                  </div>
                )}

                {/* Sticky Column Headers */}
                <div className="px-4 pt-2.5 pb-2 grid grid-cols-2 gap-2 shrink-0">
                  <div className="rounded-xl px-2.5 py-1.5 bg-amber-500/14 ring-1 ring-amber-400/45 flex items-center justify-between gap-1">
                    <span className="font-display text-sm font-extrabold uppercase text-amber-200 truncate">
                      {myPlayer?.name || 'You'}
                    </span>
                    <span className="text-[9.5px] font-bold text-amber-300 shrink-0 tabular-nums">
                      {myPlayer?.roster.filter(Boolean).length || 0}/11
                    </span>
                  </div>
                  <div className="rounded-xl px-2.5 py-1.5 surface-card flex items-center justify-between gap-1">
                    <span className="font-display text-sm font-extrabold uppercase text-white truncate">
                      {comparePlayer?.name || 'Rival'}
                    </span>
                    <span className="text-[9.5px] font-bold text-slate-300 shrink-0 tabular-nums">
                      {comparePlayer?.roster.filter(Boolean).length || 0}/11
                    </span>
                  </div>
                </div>

                {/* Vertical Row-by-Row Comparison */}
                <div className="flex-1 overflow-y-auto px-4 pb-5 space-y-1.5">
                  {SLOTS.map((slotName, idx) => {
                    const left = myPlayer?.roster[idx];
                    const right = comparePlayer?.roster[idx];

                    return (
                      <div key={slotName} className="hero-panel rounded-xl px-2.5 py-2">
                        <div className="flex items-center justify-center gap-1.5 mb-1.5">
                          <span className={`w-1.5 h-1.5 rounded-full ${left || right ? SLOT_ACCENT[idx] : 'bg-white/15'}`} />
                          <span className="text-[9px] font-bold uppercase tracking-[0.14em] text-slate-400">
                            {slotName}
                          </span>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {[left, right].map((card, side) => {
                            const roleHint = card ? getRoleHint(card.primaryRole) : null;
                            const country = card ? COUNTRY_META[card.country] || COUNTRY_META.NZ : null;
                            return (
                              <div
                                key={side}
                                className={`rounded-lg px-2 py-1.5 flex items-center gap-2 min-w-0 ${
                                  card
                                    ? side === 0
                                      ? 'bg-amber-500/[0.08] ring-1 ring-amber-400/20'
                                      : 'bg-white/[0.04]'
                                    : 'bg-black/20 justify-center min-h-[44px]'
                                }`}
                              >
                                {card ? (
                                  <>
                                    <PlayerAvatar
                                      player={card}
                                      roleHint={roleHint}
                                      country={country}
                                      size="sm"
                                      className="shrink-0 w-8 h-8 rounded-lg"
                                    />
                                    <div className="min-w-0 flex-1">
                                      <div className="font-display text-[13.5px] font-extrabold uppercase text-white truncate leading-tight">
                                        {getShortName(card.name)}
                                      </div>
                                      <div className="text-[8.5px] text-slate-400 font-semibold truncate">
                                        {card.country} • {roleHint.short}
                                      </div>
                                    </div>
                                  </>
                                ) : (
                                  <span className="text-[10px] text-slate-600">—</span>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
