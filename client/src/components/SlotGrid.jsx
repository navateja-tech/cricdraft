import React from 'react';
import { Lock, Sparkles, AlertTriangle } from 'lucide-react';
import { SLOTS, SLOT_ACCENT, getShortName } from '../utils/constants';

export default function SlotGrid({
  roster = [],
  selectedCard = null,
  isMyTurn = false,
  onSlotPick,
  highlightIndices = []
}) {
  return (
    <div className="hero-panel rounded-2xl overflow-hidden divide-y divide-white/[0.055]">
      {SLOTS.map((slotName, idx) => {
        const assigned = roster[idx];
        const isFilled = Boolean(assigned);
        const isDummy = Boolean(assigned?.isDummy);
        const isRare = Boolean(assigned && !isDummy && assigned.cardType === 'rare');
        const canPlace = isMyTurn && selectedCard && !isFilled;
        const isHighlighted = highlightIndices.includes(idx);

        return (
          <button
            key={slotName}
            type="button"
            disabled={!canPlace}
            onClick={() => canPlace && onSlotPick?.(idx)}
            className={`w-full min-h-[34px] px-3 py-1.5 flex items-center justify-between gap-2 text-left transition ${
              isHighlighted
                ? 'bg-amber-500/22 ring-1 ring-inset ring-amber-400'
                : isDummy
                ? 'bg-rose-950/20'
                : isRare
                ? 'bg-amber-500/[0.06]'
                : isFilled
                ? 'bg-white/[0.02]'
                : canPlace
                ? 'bg-amber-500/[0.07] hover:bg-amber-500/[0.15] active:bg-amber-500/20 cursor-pointer'
                : 'bg-transparent cursor-default'
            }`}
          >
            {/* Left: Position Number + Role Accent Dot + Full Slot Name */}
            <div className="flex items-center gap-2 min-w-0 shrink-0">
              <span className="font-display text-[12px] font-bold text-slate-500 tabular-nums w-4 text-right">
                {String(idx + 1).padStart(2, '0')}
              </span>
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  isDummy ? 'bg-rose-400/70' : isFilled ? SLOT_ACCENT[idx] : 'bg-white/15'
                }`}
              />
              <span
                className={`text-[10.5px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap ${
                  isFilled ? 'text-slate-300' : canPlace ? 'text-amber-200' : 'text-slate-500'
                }`}
              >
                {slotName}
              </span>
            </div>

            {/* Right: Assigned Player + Rare/Dummy Badge + Country Flag/Code OR Subtle Place Action */}
            {isFilled ? (
              <div className="flex items-center gap-1.5 min-w-0">
                {isDummy && (
                  <span className="px-1.5 py-[1px] rounded bg-rose-500/20 ring-1 ring-rose-400/45 text-[7.5px] font-extrabold uppercase tracking-wider text-rose-300 inline-flex items-center gap-0.5 shrink-0 leading-none">
                    <AlertTriangle className="w-2 h-2" />
                    Dummy
                  </span>
                )}
                {isRare && (
                  <span className="px-1.5 py-[1px] rounded bg-amber-400/20 ring-1 ring-amber-400/55 text-[7.5px] font-extrabold uppercase tracking-wider text-amber-200 inline-flex items-center gap-0.5 shrink-0 leading-none">
                    <Sparkles className="w-2 h-2" />
                    Rare
                  </span>
                )}
                <span
                  className={`font-display text-[15px] font-extrabold uppercase tracking-wide truncate leading-none ${
                    isDummy ? 'text-slate-400 line-through decoration-rose-400/60' : 'text-white'
                  }`}
                >
                  {getShortName(assigned.name)}
                </span>
                {assigned.countryImageUrl ? (
                  <img
                    src={assigned.countryImageUrl}
                    alt={assigned.country}
                    referrerPolicy="no-referrer"
                    className={`w-3.5 h-2.5 rounded-[1px] object-cover shrink-0 ${
                      isDummy ? 'opacity-40 grayscale' : 'opacity-90'
                    }`}
                  />
                ) : (
                  <span className="font-display text-[10px] font-bold text-amber-300/85 shrink-0">
                    {assigned.country}
                  </span>
                )}
                <Lock className="w-2.5 h-2.5 text-slate-500 shrink-0" />
              </div>
            ) : canPlace ? (
              <span className="px-2 py-0.5 rounded-full bg-amber-500/18 ring-1 ring-amber-400/55 text-[9px] font-extrabold uppercase tracking-[0.12em] text-amber-300 shrink-0 slot-pulse">
                Place
              </span>
            ) : (
              <span className="text-[10px] text-slate-600 font-medium">—</span>
            )}
          </button>
        );
      })}
    </div>
  );
}
