import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EMOJIS } from '../utils/constants';

export default function EmojiReactions({ emojis = [], onSend, compact = false }) {
  return (
    <>
      {/* Floating Emoji Overlay — anchored along right edge so it never blocks draft cards or slots */}
      <div className="fixed inset-x-0 bottom-16 z-40 pointer-events-none flex justify-center">
        <div className="w-full max-w-[440px] relative h-52 overflow-hidden px-3">
          <AnimatePresence>
            {emojis.map((item, idx) => {
              const drift = (idx % 3) * 18;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 24, x: drift, scale: 0.55 }}
                  animate={{
                    opacity: [0, 1, 1, 0],
                    y: -150,
                    x: drift + (idx % 2 === 0 ? -10 : 8),
                    scale: [0.6, 1.15, 1.05, 0.9]
                  }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 2.0, ease: 'easeOut' }}
                  className="absolute bottom-0 right-4 flex flex-col items-center"
                >
                  <span className="text-3xl drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]">
                    {item.emoji}
                  </span>
                  <span className="mt-0.5 px-1.5 py-[1px] rounded-full bg-black/80 ring-1 ring-white/10 text-[8.5px] font-bold text-slate-200 whitespace-nowrap">
                    {item.senderName}
                  </span>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>
      </div>

      {/* Tactile Glass Reaction Dock */}
      <div className={`flex items-center justify-center ${compact ? 'pt-0.5' : 'py-1.5'}`}>
        <div className="inline-flex items-center gap-1 px-1.5 py-1 rounded-full hero-panel">
          {EMOJIS.map((emoji) => (
            <motion.button
              key={emoji}
              type="button"
              whileHover={{ scale: 1.16, y: -2 }}
              whileTap={{ scale: 0.84 }}
              transition={{ type: 'spring', stiffness: 460, damping: 18 }}
              onClick={() => onSend?.(emoji)}
              className="w-11 h-8 rounded-full bg-white/[0.03] hover:bg-white/[0.10] transition-colors flex items-center justify-center text-[17px]"
              aria-label={`React ${emoji}`}
            >
              {emoji}
            </motion.button>
          ))}
        </div>
      </div>
    </>
  );
}
