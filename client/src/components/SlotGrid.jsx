import React from 'react';
import { Lock } from 'lucide-react';
import { SLOTS, getShortName } from '../utils/constants';

// Balanced 3-section mini pitch layout (3 + 4 + 4 = 11 slots, zero awkward dangling box!)
const PITCH_SECTIONS = [
  { label: 'Top Order', indices: [0, 1, 2], cols: 'grid-cols-3' },
  { label: 'Middle & All-Rounders', indices: [3, 4, 5, 6], cols: 'grid-cols-2' },
  { label: 'Keeper & Bowling', indices: [7, 8, 9, 10], cols: 'grid-cols-2' }
];

export default function SlotGrid({
  roster = [],
  selectedCard = null,
  isMyTurn = false,
  onSlotPick,
  highlightIndices = []
}) {
  return (
    <div className="space-y-2">
      {PITCH_SECTIONS.map((section) => (
        <div key={section.label} className="space-y-1">
          <div className="flex items-center gap-2 px-0.5">
            <span className="text-[8.5px] font-bold uppercase tracking-[0.18em] text-slate-500">
              {section.label}
            </span>
            <div className="h-[1px] flex-1 bg-white/[0.05]" />
          </div>

          <div className={`grid ${section.cols} gap-1.5`}>
            {section.indices.map((idx) => {
              const slotName = SLOTS[idx];
              const assigned = roster[idx];
              const isFilled = Boolean(assigned);
              const canPlace = isMyTurn && selectedCard && !isFilled;
              const isHighlighted = highlightIndices.includes(idx);

              let slotClasses = 'surface-inner';
              if (isFilled) {
                slotClasses = 'bg-[#171D28]/95 ring-1 ring-white/[0.08]';
              } else if (isHighlighted) {
                slotClasses = 'bg-amber-500/18 ring-1 ring-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.22)]';
              } else if (canPlace) {
                slotClasses =
                  'bg-amber-500/[0.09] hover:bg-amber-500/[0.18] slot-pulse cursor-pointer active:scale-[0.96]';
              }

              return (
                <button
                  key={slotName}
                  type="button"
                  disabled={!canPlace}
                  onClick={() => canPlace && onSlotPick?.(idx)}
                  className={`min-h-[48px] px-2.5 py-1.5 rounded-xl text-left transition flex items-center justify-between gap-1 ${slotClasses} ${
                    canPlace ? '' : 'cursor-default'
                  }`}
                >
                  <div className="min-w-0 flex-1">
                    <div className="text-[8.5px] font-bold uppercase tracking-wider text-slate-400 truncate leading-tight">
                      {slotName}
                    </div>
                    {isFilled ? (
                      <div className="font-display text-[14px] font-extrabold uppercase tracking-wide text-white leading-tight truncate mt-0.5">
                        {getShortName(assigned.name)}
                      </div>
                    ) : (
                      <div
                        className={`text-[10px] font-semibold leading-tight mt-0.5 ${
                          canPlace ? 'text-amber-300' : 'text-slate-600'
                        }`}
                      >
                        {canPlace ? 'Tap slot' : 'Empty'}
                      </div>
                    )}
                  </div>

                  {isFilled && (
                    <div className="flex items-center gap-0.5 shrink-0">
                      <span className="font-display text-[11px] font-bold text-amber-300/90">
                        {assigned.country}
                      </span>
                      <Lock className="w-2.5 h-2.5 text-slate-500" />
                    </div>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      ))}
    </div>
  );
}
