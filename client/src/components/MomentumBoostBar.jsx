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

  const totalWindowMs = phase === 'COUNTER' ? 5000 : 6000;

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
      initial={{ opacity: 0, y: 18, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{ opacity: 0, y: 12, scale: 0.96 }}
      transition={SPRING_CONFIG}
      className={`rounded-2xl p-3.5 relative overflow-hidden backdrop-blur-xl shadow-[0_14px_38px_rgba(0,0,0,0.65)] ${
        phase === 'COUNTER'
          ? 'bg-[#2A0E16]/95 ring-1 ring-rose-400/75 shadow-[0_0_30px_rgba(244,63,94,0.28)]'
          : 'bg-[#211A0C]/95 ring-1 ring-amber-400/80 shadow-[0_0_30px_rgba(245,158,11,0.28)]'
      }`}
    >
      {/* Window Countdown Bar */}
      <div className="absolute inset-x-0 top-0 h-[3px] bg-white/10">
        <div
          className={`h-full transition-[width] duration-75 ease-linear ${
            phase === 'COUNTER' ? 'bg-rose-400' : 'bg-amber-400'
          }`}
          style={{ width: `${pct}%` }}
        />
      </div>

      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-1.5">
          {phase === 'COUNTER' ? (
            <ShieldAlert className="w-4 h-4 text-rose-300" />
          ) : (
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          )}
          <span className="font-display text-xl font-extrabold uppercase tracking-wide text-white leading-none">
            {phase === 'COUNTER' ? 'Counter-Boost!' : 'Clutch Window!'}
          </span>
        </div>
        <span className="font-display text-xl font-extrabold tabular-nums text-amber-300 leading-none">
          {sec}s
        </span>
      </div>

      {isEligible ? (
        <div className="space-y-2">
          <div className="flex items-center justify-between text-[11px] text-slate-200">
            <span>
              Bank: <strong className="text-amber-300">{bankAvailable} pts</strong>
            </span>
            {deficit > 0 && (
              <span className="font-bold text-rose-300">
                Behind by {deficit} pts
              </span>
            )}
          </div>

          <div className="grid grid-cols-2 gap-2">
            {[50, 100].map((tier) => {
              const allowed = tier === 50 ? canUse50 : canUse100;
              return (
                <button
                  key={tier}
                  type="button"
                  disabled={!allowed}
                  onClick={() => onSpend?.(tier)}
                  className={`min-h-[48px] rounded-xl font-display text-2xl font-extrabold uppercase tracking-wider flex flex-col items-center justify-center transition ${
                    allowed
                      ? phase === 'COUNTER'
                        ? 'bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-[0_6px_18px_rgba(244,63,94,0.35)] active:scale-[0.97]'
                        : 'gold-metallic-btn'
                      : 'bg-white/[0.04] text-slate-500 cursor-not-allowed'
                  }`}
                >
                  <span className="leading-none">{isWorstXI ? `-${tier}` : `+${tier}`}</span>
                  {!allowed && (
                    <span className="font-sans text-[9px] font-semibold tracking-normal text-slate-500 mt-0.5">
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
            className="w-full min-h-[38px] rounded-xl bg-white/[0.06] hover:bg-white/[0.11] text-[11px] font-bold uppercase tracking-wider text-slate-300 hover:text-white transition active:scale-[0.98]"
          >
            Hold Bank
          </button>
        </div>
      ) : (
        <div className="text-xs text-slate-200 font-medium text-center py-1">
          <strong className="text-white">{eligibleName}</strong> is deciding between{' '}
          {isWorstXI ? '-50 / -100' : '+50 / +100'} Momentum ({bankAvailable} pts banked)...
        </div>
      )}
    </motion.div>
  );
}
