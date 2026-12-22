import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldAlert } from 'lucide-react';
import { SPRING_CONFIG } from '../utils/constants';

export default function MomentumBoostBar({
  phase,
  isEligible,
  eligibleName,
  bankAvailable = 0,
  alreadySpent = 0,
  deficit = 0,
  timerEndsAt = 0,
  isWorstXI = false,
  onSpend,
  onSkip
}) {
  const maxSpend = Math.max(0, Math.min(bankAvailable, 150 - alreadySpent));
  const canUse50 = maxSpend >= 50;
  const canUse100 = maxSpend >= 100;
  const [remainingMs, setRemainingMs] = useState(6000);

  const isCounter = phase === 'COUNTER';
  const totalWindowMs = isCounter ? 5000 : 6000;

  useEffect(() => {
    const update = () => setRemainingMs(Math.max(0, timerEndsAt - Date.now()));
    update();
    const id = setInterval(update, 80);
    return () => clearInterval(id);
  }, [timerEndsAt]);

  const pct = Math.max(0, Math.min(100, (remainingMs / totalWindowMs) * 100));
  const sec = Math.ceil(remainingMs / 1000);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 8, scale: 0.985 }}
      transition={SPRING_CONFIG}
      className={`rounded-xl bg-[#0D131D] border overflow-hidden relative ${
        isCounter ? 'border-rose-400/45' : 'border-amber-400/40'
      }`}
    >
      {/* Slim Top Countdown Rail */}
      <div className="w-full h-[3px] bg-white/[0.06]">
        <div
          className={`h-full transition-[width] duration-75 ease-linear ${
            isCounter ? 'bg-rose-400' : 'bg-amber-400'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>

      {/* Header Band */}
      <div className="px-3.5 py-2.5 flex items-center justify-between gap-2 border-b border-white/[0.06]">
        <div className="flex items-center gap-2 min-w-0">
          <span
            className={`w-6 h-6 rounded-lg flex items-center justify-center shrink-0 ${
              isCounter ? 'bg-rose-500/15 text-rose-300' : 'bg-amber-400/15 text-amber-300'
            }`}
          >
            {isCounter ? (
              <ShieldAlert className="w-3.5 h-3.5" />
            ) : (
              <Zap className="w-3.5 h-3.5 fill-amber-300" />
            )}
          </span>
          <div className="min-w-0">
            <div className="font-display text-[17px] font-extrabold uppercase tracking-wide text-white leading-none">
              {isCounter ? 'Counter-Boost' : 'Clutch Window'}
            </div>
            <div className="text-[9.5px] font-medium text-slate-400 mt-0.5 leading-none truncate tabular-nums">
              {isEligible
                ? `${bankAvailable} pts banked${deficit > 0 ? ` • behind by ${deficit}` : ''}`
                : `${eligibleName} deciding...`}
            </div>
          </div>
        </div>

        <span
          className={`px-2 py-1 rounded-lg bg-[#090D14] border border-white/[0.08] font-display text-base font-extrabold tabular-nums leading-none shrink-0 ${
            isCounter ? 'text-rose-300' : 'text-amber-300'
          }`}
        >
          {sec}s
        </span>
      </div>

      {/* Body Controls */}
      <div className="p-3">
        {isEligible ? (
          <div className="space-y-2">
            <div className="grid grid-cols-2 gap-2">
              {[50, 100].map((tier) => {
                const allowed = tier === 50 ? canUse50 : canUse100;
                return (
                  <button
                    key={tier}
                    type="button"
                    disabled={!allowed}
                    onClick={() => onSpend?.(tier)}
                    className={`min-h-[44px] rounded-xl font-display text-[22px] font-extrabold uppercase tracking-wider flex flex-col items-center justify-center transition active:scale-[0.98] ${
                      allowed
                        ? isCounter
                          ? 'bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-[0_6px_18px_rgba(244,63,94,0.28)]'
                          : 'gold-metallic-btn'
                        : 'bg-white/[0.04] border border-white/[0.06] text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span className="leading-none">{isWorstXI ? `-${tier}` : `+${tier}`}</span>
                    {!allowed && (
                      <span className="font-sans text-[8.5px] font-semibold tracking-normal text-slate-500 mt-0.5 leading-none">
                        Need {tier} pts
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <button
              type="button"
              onClick={onSkip}
              className="w-full min-h-[36px] rounded-xl bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.07] text-[10.5px] font-bold uppercase tracking-[0.14em] text-slate-300 hover:text-white transition active:scale-[0.98]"
            >
              Hold Bank
            </button>
          </div>
        ) : (
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.05] px-3 py-2 text-[11px] text-slate-300 text-center leading-snug">
            <strong className="text-white">{eligibleName}</strong> is choosing between{' '}
            <span className="text-amber-300 font-semibold">
              {isWorstXI ? '-50 / -100' : '+50 / +100'}
            </span>{' '}
            Momentum ({bankAvailable} pts available)
          </div>
        )}
      </div>
    </motion.div>
  );
}
