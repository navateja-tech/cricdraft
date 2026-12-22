import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Users } from 'lucide-react';
import { SLOTS, getRoleHint, getShortName, SPRING_CONFIG } from '../utils/constants';

export default function TeamsSheet({ open, onClose, players = [], mySocketId }) {
  const isMulti = players.length > 2;

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 backdrop-blur-sm"
          onClick={onClose}
        >
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={SPRING_CONFIG}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[440px] max-h-[82dvh] flex flex-col rounded-t-3xl bg-[#0E131D] border-t border-x border-white/15 overflow-hidden"
          >
            {/* Drag handle */}
            <div className="pt-2.5 pb-1 flex justify-center">
              <div className="w-10 h-1 rounded-full bg-white/20" />
            </div>

            {/* Header */}
            <div className="px-4 py-2 flex items-center justify-between border-b border-white/10">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-amber-400" />
                <h2 className="font-display text-2xl font-bold tracking-wide text-white uppercase">
                  Live Squads ({players.length})
                </h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-300 hover:text-white"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Squads Comparison: 2-col for 2P, horizontally scrollable for 3–6P */}
            {isMulti ? (
              <div className="overflow-auto p-3">
                <table className="border-separate border-spacing-x-1.5 border-spacing-y-1.5 min-w-max">
                  <thead>
                    <tr>
                      <th className="sticky left-0 z-20 bg-[#0E131D] text-left text-[9px] font-bold uppercase tracking-widest text-slate-500 pr-2 py-1 min-w-[78px]">
                        Slot
                      </th>
                      {players.map((p, idx) => {
                        const filled = p.roster.filter(Boolean).length;
                        const isMe = p.id === mySocketId;
                        return (
                          <th key={p.id} className="min-w-[112px] text-left font-normal">
                            <div
                              className={`rounded-xl px-2.5 py-1.5 flex items-center justify-between gap-1 ${
                                isMe
                                  ? 'bg-amber-500/18 ring-1 ring-amber-400/55'
                                  : 'surface-card'
                              }`}
                            >
                              <span className="font-display text-sm font-bold text-white truncate max-w-[72px] uppercase">
                                {p.name}
                              </span>
                              <span className="text-[9px] font-bold text-amber-300 shrink-0">
                                {p.resigned ? 'OUT' : `${filled}/11`}
                              </span>
                            </div>
                          </th>
                        );
                      })}
                    </tr>
                  </thead>
                  <tbody>
                    {SLOTS.map((slotName, idx) => (
                      <tr key={slotName}>
                        <td className="sticky left-0 z-10 bg-[#0E131D] pr-2 text-[9px] font-bold uppercase tracking-wider text-slate-400 whitespace-nowrap">
                          {slotName}
                        </td>
                        {players.map((p) => {
                          const card = p.roster[idx];
                          return (
                            <td key={p.id}>
                              <div
                                className={`rounded-lg px-2 py-1.5 text-center border min-w-[112px] ${
                                  card
                                    ? 'bg-white/[0.05] border-white/10'
                                    : 'bg-black/20 border-dashed border-white/8'
                                } ${p.resigned ? 'opacity-50' : ''}`}
                              >
                                {card ? (
                                  <>
                                    <div className="font-display text-sm font-bold text-white truncate leading-tight">
                                      {getShortName(card.name)}
                                    </div>
                                    <div className="text-[9px] text-amber-300/90 font-semibold">
                                      {card.country} • {getRoleHint(card.primaryRole).short}
                                    </div>
                                  </>
                                ) : (
                                  <span className="text-[10px] text-slate-600">—</span>
                                )}
                              </div>
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="overflow-y-auto p-3 space-y-2">
                <div className="grid grid-cols-2 gap-2 px-1 pb-1 sticky top-0 bg-[#0E131D]/95 z-10">
                  {players.map((p) => {
                    const filled = p.roster.filter(Boolean).length;
                    const isMe = p.id === mySocketId;
                    return (
                      <div key={p.id} className="surface-card rounded-xl px-2.5 py-1.5 flex items-center justify-between">
                        <span className="font-display text-base font-bold text-white truncate">
                          {p.name} {isMe ? '(You)' : ''}
                        </span>
                        <span className="text-[10px] font-bold text-amber-300">{filled}/11</span>
                      </div>
                    );
                  })}
                </div>

                {SLOTS.map((slotName, idx) => (
                  <div key={slotName} className="rounded-xl bg-white/[0.025] border border-white/8 p-2">
                    <div className="text-[9px] uppercase tracking-[0.14em] text-slate-400 font-bold text-center mb-1.5">
                      {slotName}
                    </div>
                    <div className="grid grid-cols-2 gap-2">
                      {players.map((p) => {
                        const card = p.roster[idx];
                        return (
                          <div
                            key={p.id}
                            className={`rounded-lg px-2 py-1.5 text-center border ${
                              card
                                ? 'bg-white/[0.05] border-white/12'
                                : 'bg-black/20 border-dashed border-white/8'
                            }`}
                          >
                            {card ? (
                              <>
                                <div className="font-display text-sm font-bold text-white truncate leading-tight">
                                  {getShortName(card.name)}
                                </div>
                                <div className="text-[9px] text-amber-300/90 font-semibold">
                                  {card.country} • {getRoleHint(card.primaryRole).short}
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
                ))}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
