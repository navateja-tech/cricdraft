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
      exit={{ opacity: 0, y: 14, scale: 0.96 }}
      transition={SPRING_CONFIG}
      className={`rounded-2xl p-3 border relative overflow-hidden ${
        phase === 'COUNTER'
          ? 'bg-rose-950/55 border-rose-400/70 shadow-roseGlow'
          : 'bg-amber-950/45 border-amber-400/70 shadow-amberGlow'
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

      <div className="flex items-center justify-between gap-2 mb-2">
        <div className="flex items-center gap-1.5">
          {phase === 'COUNTER' ? (
            <ShieldAlert className="w-4 h-4 text-rose-300" />
          ) : (
            <Zap className="w-4 h-4 text-amber-300 fill-amber-300" />
          )}
          <span className="font-display text-lg font-extrabold uppercase tracking-wide text-white leading-none">
            {phase === 'COUNTER' ? 'Counter-Boost!' : 'Clutch Window!'}
          </span>
        </div>
        <span className="text-xs font-extrabold tabular-nums text-amber-300">{sec}s</span>
      </div>

      {isEligible ? (
        <div className="space-y-2.5">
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
                        ? 'bg-gradient-to-r from-rose-500 to-rose-400 text-white active:scale-[0.97]'
                        : 'amber-btn'
                      : 'bg-white/5 border border-white/10 text-slate-500 cursor-not-allowed'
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
            className="w-full min-h-[40px] rounded-xl bg-white/8 border border-white/15 text-xs font-bold text-slate-300 hover:text-white transition"
          >
            Hold Bank
          </button>
        </div>
      ) : (
        <div className="text-xs text-slate-200 font-medium text-center py-1">
          {eligibleName} is deciding between {isWorstXI ? '-50 / -100' : '+50 / +100'} Momentum ({bankAvailable} pts banked)...
        </div>
      )}
    </motion.div>
  );
}
