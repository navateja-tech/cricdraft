import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Flag } from 'lucide-react';
import { SPRING_CONFIG } from '../utils/constants';

export default function ResignModal({ open, onCancel, onConfirm, loading = false, playerCount = 2 }) {
  const isMulti = playerCount > 2;
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onCancel}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-black/75 backdrop-blur-sm px-5"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 12 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 10 }}
            transition={SPRING_CONFIG}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[320px] rounded-3xl p-5 surface-card ring-1 ring-rose-500/40 shadow-[0_16px_48px_rgba(0,0,0,0.6),0_0_28px_rgba(244,63,94,0.18)] text-center"
          >
            <div className="w-12 h-12 mx-auto rounded-2xl bg-rose-500/15 ring-1 ring-rose-400/40 flex items-center justify-center mb-3">
              <Flag className="w-6 h-6 text-rose-400" />
            </div>

            <h3 className="font-display text-3xl font-extrabold uppercase tracking-wide text-white leading-none">
              Resign Match?
            </h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              {isMulti
                ? 'You will forfeit your seat and spectate while the remaining managers continue.'
                : 'Your opponent will immediately win this match by forfeit. You can rematch right after.'}
            </p>

            <div className="grid grid-cols-2 gap-2.5 mt-5">
              <button
                type="button"
                disabled={loading}
                onClick={onCancel}
                className="min-h-[46px] rounded-xl surface-inner hover:bg-white/[0.08] text-xs font-bold text-slate-200 transition active:scale-[0.97]"
              >
                Keep Playing
              </button>
              <button
                type="button"
                disabled={loading}
                onClick={onConfirm}
                className="min-h-[46px] rounded-xl bg-gradient-to-b from-rose-500 to-rose-600 text-white font-display text-lg font-extrabold uppercase tracking-wider shadow-[0_6px_18px_rgba(244,63,94,0.35)] active:scale-[0.97] transition disabled:opacity-50"
              >
                {loading ? 'Resigning...' : 'Resign'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
