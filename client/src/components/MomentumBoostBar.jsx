import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Zap, ShieldAlert } from 'lucide-react';
import { SPRING_CONFIG } from '../utils/constants';

const BOOST_TIERS = [30, 50, 100, 150];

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
        isCounter ? 'border-rose-400/50' : 'border-amber-400/45'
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

      <div className="p-3 space-y-2.5">
        {/* Title Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 min-w-0">
            {isCounter ? (
              <ShieldAlert className="w-4 h-4 text-rose-400 shrink-0" />
            ) : (
              <Zap className="w-4 h-4 text-amber-400 fill-amber-400 shrink-0" />
            )}
            <span className="font-display text-[19px] font-extrabold uppercase tracking-wide text-white leading-none truncate">
              {isCounter ? 'Counter-Boost!' : 'Clutch Window!'}
            </span>
          </div>
          <span
            className={`font-display text-[19px] font-extrabold tabular-nums leading-none shrink-0 ${
              isCounter ? 'text-rose-300' : 'text-amber-300'
            }`}
          >
            {sec}s
          </span>
        </div>

        {isEligible ? (
          <>
            <div className="flex items-center justify-between text-[11px] font-semibold tabular-nums">
              <span className="text-slate-300">
                Clutch Pts: <strong className="text-amber-300">{bankAvailable} pts</strong>
              </span>
              {deficit > 0 && (
                <span className="text-rose-400">
                  Behind by {deficit} pts
                </span>
              )}
            </div>

            {/* +30 / +50 / +100 / +150 Tier Buttons */}
            <div className="grid grid-cols-4 gap-1.5">
              {BOOST_TIERS.map((tier) => {
                const allowed = maxSpend >= tier;
                return (
                  <button
                    key={tier}
                    type="button"
                    disabled={!allowed}
                    onClick={() => onSpend?.(tier)}
                    className={`min-h-[50px] px-1 rounded-xl font-display text-[20px] font-extrabold uppercase tracking-wide flex flex-col items-center justify-center tabular-nums transition active:scale-[0.97] ${
                      allowed
                        ? isCounter
                          ? 'bg-gradient-to-b from-rose-500 to-rose-600 text-white shadow-[0_6px_18px_rgba(244,63,94,0.28)]'
                          : 'bg-[#F5C542] hover:bg-[#F7CF5B] text-[#141006] shadow-[0_6px_20px_rgba(245,197,66,0.24)]'
                        : 'bg-[#151C28] border border-white/[0.06] text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    <span className="leading-none">{isWorstXI ? `-${tier}` : `+${tier}`}</span>
                    {!allowed && (
                      <span className="font-sans text-[7.5px] font-bold uppercase tracking-wider text-slate-500 mt-1 leading-none whitespace-nowrap">
                        Need {tier}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            {/* Hold Clutch Points */}
            <button
              type="button"
              onClick={onSkip}
              className="w-full min-h-[38px] rounded-xl bg-[#1A2230] hover:bg-[#222C3D] border border-white/[0.07] text-[10.5px] font-extrabold uppercase tracking-[0.14em] text-slate-200 hover:text-white transition active:scale-[0.98]"
            >
              Hold Clutch Pts
            </button>
          </>
        ) : (
          <div className="rounded-lg bg-white/[0.03] border border-white/[0.05] px-3 py-2 text-[11px] text-slate-300 text-center leading-snug">
            <strong className="text-white">{eligibleName}</strong> is choosing between{' '}
            <span className="text-amber-300 font-semibold">
              {isWorstXI ? '-30 / -50 / -100 / -150' : '+30 / +50 / +100 / +150'}
            </span>{' '}
            Clutch Points ({bankAvailable} pts available)
          </div>
        )}
      </div>
    </motion.div>
  );
}
