import React from 'react';
import { getShortName } from '../utils/constants';

export default function ScorecardTable({
  players = [],
  slotResults = [],
  totals = [],
  myIndex = 0,
  isMulti = false,
  expanded = false
}) {
  if (slotResults.length === 0) return null;

  return (
    <div className="rounded-2xl bg-[#111722] border border-white/[0.08] overflow-hidden relative z-10">
      {/* Header */}
      {!isMulti ? (
        <div className="px-3.5 py-2 bg-[#0C121C] border-b border-white/[0.06] grid grid-cols-[1fr_auto_1fr] items-center text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
          <span className={`truncate ${myIndex === 0 ? 'text-amber-300' : ''}`}>
            {players[0]?.name}
          </span>
          <span className="text-slate-500 px-2 tabular-nums">
            Scorecard {slotResults.length}/11
          </span>
          <span className={`truncate text-right ${myIndex === 1 ? 'text-amber-300' : ''}`}>
            {players[1]?.name}
          </span>
        </div>
      ) : (
        <div className="px-3.5 py-2 bg-[#0C121C] border-b border-white/[0.06] flex items-center justify-between text-[9.5px] font-bold uppercase tracking-[0.14em] text-slate-400">
          <span>Match Scorecard</span>
          <span className="text-slate-500 tabular-nums">{slotResults.length}/11</span>
        </div>
      )}

      {/* Rows */}
      <div className={`${expanded ? '' : 'max-h-[216px] overflow-y-auto'} divide-y divide-white/[0.045]`}>
        {slotResults.map((r, i) => {
          const isLatest = i === slotResults.length - 1;
          if (isMulti) {
            const winnerName = r.winnerIndex !== -1 ? players[r.winnerIndex]?.name : 'Tie';
            const winnerScore = r.winnerIndex !== -1 ? r.finalScore[r.winnerIndex] : null;
            const wonByMe = r.winnerIndex === myIndex;
            return (
              <div
                key={r.slotIndex}
                className={`px-3.5 py-2 flex items-center justify-between gap-2 text-[11px] ${
                  isLatest ? 'bg-white/[0.03]' : ''
                }`}
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <span className="text-[9px] font-semibold uppercase tracking-wider text-slate-500 w-[78px] truncate shrink-0">
                    {r.slotName}
                  </span>
                  <span
                    className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                      wonByMe ? 'bg-amber-400' : 'bg-emerald-400/70'
                    }`}
                  />
                  <span className={`font-semibold truncate ${wonByMe ? 'text-amber-200' : 'text-slate-100'}`}>
                    {winnerName}
                  </span>
                </div>
                <span className="font-display text-base font-extrabold text-emerald-300 tabular-nums shrink-0">
                  {winnerScore ?? '—'}
                </span>
              </div>
            );
          }

          const leftWon = r.winnerIndex === 0;
          const rightWon = r.winnerIndex === 1;
          return (
            <div
              key={r.slotIndex}
              className={`px-3 py-2 grid grid-cols-[1fr_auto_1fr] items-center gap-1.5 ${
                isLatest ? 'bg-white/[0.03]' : ''
              }`}
            >
              {/* Left */}
              <div className="flex items-center gap-1.5 min-w-0">
                <span
                  className={`font-display text-[16px] font-extrabold tabular-nums w-[32px] shrink-0 leading-none ${
                    leftWon ? 'text-emerald-300' : 'text-slate-500'
                  }`}
                >
                  {r.finalScore[0]}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    leftWon ? 'bg-emerald-400' : 'bg-transparent'
                  }`}
                />
                <span
                  className={`text-[11px] truncate leading-none ${
                    leftWon ? 'text-white font-semibold' : 'text-slate-400 font-medium'
                  }`}
                >
                  {getShortName(r.cards[0]?.name)}
                </span>
              </div>

              {/* Center Slot */}
              <div className="text-[8px] font-bold uppercase tracking-[0.1em] text-slate-500 text-center min-w-[68px] whitespace-nowrap">
                {r.slotName}
              </div>

              {/* Right */}
              <div className="flex items-center justify-end gap-1.5 min-w-0">
                <span
                  className={`text-[11px] truncate leading-none text-right ${
                    rightWon ? 'text-white font-semibold' : 'text-slate-400 font-medium'
                  }`}
                >
                  {getShortName(r.cards[1]?.name)}
                </span>
                <span
                  className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                    rightWon ? 'bg-emerald-400' : 'bg-transparent'
                  }`}
                />
                <span
                  className={`font-display text-[16px] font-extrabold tabular-nums w-[32px] text-right shrink-0 leading-none ${
                    rightWon ? 'text-emerald-300' : 'text-slate-500'
                  }`}
                >
                  {r.finalScore[1]}
                </span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Footer Totals */}
      {!isMulti && (
        <div className="px-3.5 py-2 bg-[#0C121C] border-t border-white/[0.06] grid grid-cols-[1fr_auto_1fr] items-center tabular-nums">
          <span className="font-display text-lg font-extrabold text-amber-300 leading-none">
            {(totals[0] ?? 0).toLocaleString()}
          </span>
          <span className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
            Total Pts
          </span>
          <span className="font-display text-lg font-extrabold text-emerald-300 text-right leading-none">
            {(totals[1] ?? 0).toLocaleString()}
          </span>
        </div>
      )}
    </div>
  );
}
