import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { EMOJIS } from '../utils/constants';

export default function EmojiReactions({ emojis = [], onSend, compact = false }) {
  return (
    <>
      {/* Floating Emoji Overlay */}
      <div className="fixed inset-x-0 bottom-20 z-40 pointer-events-none flex justify-center">
        <div className="w-full max-w-[440px] relative h-44 overflow-hidden">
          <AnimatePresence>
            {emojis.map((item, idx) => {
              const offset = ((idx % 4) - 1.5) * 42;
              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 40, x: offset, scale: 0.6 }}
                  animate={{ opacity: 1, y: -110, x: offset + (idx % 2 === 0 ? 12 : -12), scale: 1.15 }}
                  exit={{ opacity: 0, y: -150, scale: 0.9 }}
                  transition={{ duration: 1.6, ease: 'easeOut' }}
                  className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center"
                >
                  <span className="text-4xl drop-shadow-[0_4px_16px_rgba(0,0,0,0.65)]">
                    {item.emoji}
                  </span>
                  <span className="px-1.5 py-0.5 rounded-full bg-black/75 text-[9px] font-bold text-slate-200 whitespace-nowrap">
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
        <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full surface-card ring-1 ring-white/[0.06]">
          {EMOJIS.map((emoji) => (
            <motion.button
              key={emoji}
              type="button"
              whileHover={{ scale: 1.14, y: -2 }}
              whileTap={{ scale: 0.86 }}
              transition={{ type: 'spring', stiffness: 450, damping: 18 }}
              onClick={() => onSend?.(emoji)}
              className="w-11 h-9 rounded-full bg-white/[0.03] hover:bg-white/[0.09] transition-colors flex items-center justify-center text-lg"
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
