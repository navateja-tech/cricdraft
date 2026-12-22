import React from 'react';
import { Zap } from 'lucide-react';

export default function ShowdownScorebug({
  players = [],
  wins = [],
  totals = [],
  banks = [],
  standings = [],
  myIndex = 0,
  isMulti = false
}) {
  if (isMulti) {
    return (
      <div className="rounded-2xl bg-[#111722] border border-white/[0.08] p-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] relative z-10">
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {standings.map((s, rank) => {
            const isMe = s.playerIndex === myIndex;
            const bankVal = banks[s.playerIndex] ?? s.momentumBank ?? 0;
            const totalVal = totals[s.playerIndex] ?? s.total ?? 0;
            return (
              <div
                key={s.playerIndex}
                className={`shrink-0 min-w-[132px] rounded-xl px-3 py-2 transition ${
                  isMe
                    ? 'bg-amber-500/[0.11] border border-amber-400/45'
                    : 'bg-[#0C121C] border border-white/[0.07]'
                } ${s.resigned ? 'opacity-45' : ''}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1 min-w-0">
                    <span className="font-display text-xs font-bold text-slate-400 tabular-nums">
                      #{rank + 1}
                    </span>
                    <span
                      className={`font-display text-sm font-extrabold uppercase truncate leading-none ${
                        isMe ? 'text-amber-300' : 'text-white'
                      }`}
                    >
                      {s.name}
                    </span>
                  </div>
                  <span className="font-display text-lg font-extrabold text-white leading-none tabular-nums">
                    {s.wins}
                  </span>
                </div>

                <div className="mt-1.5 flex items-center justify-between gap-2 rounded-lg bg-[#090D14] border border-white/[0.06] px-2 py-1">
                  <span className="inline-flex items-center gap-0.5 text-[8.5px] font-bold uppercase tracking-wider text-slate-400">
                    <Zap className="w-2.5 h-2.5 text-amber-400 fill-amber-400" />
                    Clutch
                  </span>
                  <span
                    className={`font-display text-lg font-extrabold leading-none tabular-nums ${
                      isMe ? 'text-amber-300' : 'text-emerald-300'
                    }`}
                  >
                    {bankVal}
                  </span>
                </div>

                <div className="mt-1 text-center text-[9.5px] font-semibold text-slate-400 tabular-nums">
                  {totalVal.toLocaleString()} pts
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }

  const leftBank = banks[0] ?? 0;
  const rightBank = banks[1] ?? 0;
  const leftTotal = totals[0] ?? 0;
  const rightTotal = totals[1] ?? 0;

  return (
    <div className="rounded-2xl bg-[#111722] border border-white/[0.08] px-3.5 py-3 space-y-2.5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] relative z-10">
      {/* Row 1: Manager Names + Center Wins Scorebox */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2">
        <div className="flex items-center gap-1.5 min-w-0">
          <span
            className={`font-display text-[20px] font-extrabold uppercase truncate leading-none ${
              myIndex === 0 ? 'text-amber-300' : 'text-white'
            }`}
          >
            {players[0]?.name}
          </span>
          {myIndex === 0 && (
            <span className="px-1.5 py-[2px] rounded-md bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[8px] font-extrabold uppercase tracking-wider shrink-0 leading-none">
              YOU
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 px-3 py-1 rounded-xl bg-[#0A0E16] border border-white/[0.09] tabular-nums">
          <span className="font-display text-[26px] font-extrabold text-amber-300 leading-none">
            {wins[0] ?? 0}
          </span>
          <span className="text-xs font-bold text-slate-600">–</span>
          <span className="font-display text-[26px] font-extrabold text-emerald-300 leading-none">
            {wins[1] ?? 0}
          </span>
        </div>

        <div className="flex items-center justify-end gap-1.5 min-w-0">
          {myIndex === 1 && (
            <span className="px-1.5 py-[2px] rounded-md bg-amber-400/20 border border-amber-400/40 text-amber-300 text-[8px] font-extrabold uppercase tracking-wider shrink-0 leading-none">
              YOU
            </span>
          )}
          <span
            className={`font-display text-[20px] font-extrabold uppercase truncate leading-none ${
              myIndex === 1 ? 'text-amber-300' : 'text-white'
            }`}
          >
            {players[1]?.name}
          </span>
        </div>
      </div>

      {/* Row 2: Prominent Side-by-Side Bank Points Boxes */}
      <div className="grid grid-cols-2 gap-2">
        <div className="rounded-xl bg-[#0B1019] border border-white/[0.07] px-3 py-2 flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
            <Zap className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
            Clutch Pts
          </span>
          <span className="font-display text-[26px] font-extrabold text-amber-300 leading-none tabular-nums">
            {leftBank}
          </span>
        </div>

        <div className="rounded-xl bg-[#0B1019] border border-white/[0.07] px-3 py-2 flex items-center justify-between gap-2">
          <span className="font-display text-[26px] font-extrabold text-emerald-300 leading-none tabular-nums">
            {rightBank}
          </span>
          <span className="inline-flex items-center gap-1 text-[9.5px] font-bold uppercase tracking-[0.12em] text-slate-400">
            Clutch Pts
            <Zap className="w-3 h-3 text-emerald-400 fill-emerald-400 shrink-0" />
          </span>
        </div>
      </div>

      {/* Row 3: Total Team Points Directly Beneath Bank Points */}
      <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 pt-0.5 tabular-nums">
        <div className="text-[12px] font-bold text-amber-300 leading-none">
          {leftTotal.toLocaleString()}{' '}
          <span className="text-[9.5px] font-semibold text-slate-500">pts</span>
        </div>
        <div className="text-[8.5px] font-bold uppercase tracking-[0.16em] text-slate-500">
          Total Team Pts
        </div>
        <div className="text-right text-[12px] font-bold text-emerald-300 leading-none">
          {rightTotal.toLocaleString()}{' '}
          <span className="text-[9.5px] font-semibold text-slate-500">pts</span>
        </div>
      </div>
    </div>
  );
}
