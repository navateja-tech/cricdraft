import React from 'react';
import { motion } from 'framer-motion';
import { RotateCcw, Ban, HelpCircle, Sparkles, UserX } from 'lucide-react';
import {
  COUNTRY_META,
  getRoleHint,
  SPRING_CONFIG
} from '../utils/constants';
import PlayerAvatar from './PlayerAvatar';

export default function PlayerMiniCard({
  card,
  slotIndex = 0,
  selected = false,
  vetoed = false,
  isMyTurn = false,
  canSinglePass = false,
  canVeto = false,
  isShuffling = false,
  isFlipping = false,
  flipKey = 0,
  shuffleKey = 0,
  onSelect,
  onSinglePass,
  onVeto
}) {
  const isMystery = Boolean(card?.isMystery);
  const isDummy = !isMystery && Boolean(card?.isDummy);
  const isRare = !isMystery && !isDummy && (card?.cardType === 'rare' || card?.isRare);
  const country = !isMystery ? COUNTRY_META[card.country] || COUNTRY_META.NZ : null;
  const roleHint = !isMystery ? getRoleHint(card.primaryRole) : null;

  const handleCardClick = () => {
    if (vetoed || isShuffling || isFlipping) return;
    if (isMyTurn && onSelect) onSelect(card.id);
  };

  // Compute spread/gather offset during Reroll Pass shuffle
  const gatherX = slotIndex === 0 ? '106%' : slotIndex === 2 ? '-106%' : '0%';
  const gatherRotate = slotIndex === 0 ? -9 : slotIndex === 2 ? 9 : 0;

  return (
    <motion.div
      key={`slot-${slotIndex}-s${shuffleKey}-f${flipKey}`}
      initial={
        shuffleKey > 0
          ? { x: gatherX, rotate: gatherRotate, scale: 0.86, opacity: 0.55 }
          : flipKey > 0
          ? { rotateY: -92, scale: 0.94, opacity: 0.6 }
          : { opacity: 0, y: 18, scale: 0.94 }
      }
      animate={
        isShuffling
          ? {
              x: gatherX,
              rotate: gatherRotate,
              scale: 0.86,
              opacity: 0.65,
              y: -4,
              zIndex: slotIndex === 1 ? 30 : 20 - slotIndex
            }
          : isFlipping
          ? {
              rotateY: 90,
              scale: 0.94,
              opacity: 0.55,
              x: 0,
              rotate: 0,
              y: 0
            }
          : {
              opacity: 1,
              x: 0,
              rotate: 0,
              rotateY: 0,
              y: selected && !vetoed ? -8 : 0,
              scale: selected && !vetoed ? 1.03 : 1
            }
      }
      transition={
        isShuffling
          ? { duration: 0.24, ease: 'easeInOut' }
          : isFlipping
          ? { duration: 0.18, ease: 'easeIn' }
          : flipKey > 0
          ? { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
          : shuffleKey > 0
          ? { ...SPRING_CONFIG, delay: slotIndex * 0.065 }
          : SPRING_CONFIG
      }
      style={{ transformStyle: 'preserve-3d', willChange: 'transform' }}
      onClick={handleCardClick}
      role="button"
      tabIndex={0}
      className={`relative rounded-[20px] p-2.5 flex flex-col justify-between h-[218px] select-none cursor-pointer overflow-hidden transition-shadow ${
        isDummy
          ? 'bg-[#101319]/80 border border-dashed border-white/20 opacity-85'
          : 'surface-card'
      } ${
        vetoed
          ? 'ring-1 ring-rose-500/45'
          : selected
          ? 'ring-2 ring-amber-400 shadow-[0_14px_32px_rgba(0,0,0,0.55),0_0_26px_rgba(245,158,11,0.34)]'
          : isRare
          ? 'ring-1 ring-amber-400/70 shadow-[0_10px_28px_rgba(0,0,0,0.5),0_0_22px_rgba(245,158,11,0.22)] card-shimmer'
          : isMystery
          ? 'ring-1 ring-amber-500/35 hover:ring-amber-400/60'
          : isDummy
          ? ''
          : 'ring-1 ring-white/[0.06] hover:ring-white/[0.14]'
      }`}
    >
      {/* Top-down subtle role / rare / dummy radial tint (never leaks numeric rating) */}
      <div
        className={`absolute inset-0 pointer-events-none ${vetoed ? 'opacity-20' : 'opacity-100'}`}
        style={{
          background: isMystery
            ? 'radial-gradient(ellipse at 50% -10%, rgba(245, 158, 11, 0.22), transparent 64%)'
            : isRare
            ? 'radial-gradient(ellipse at 50% -8%, rgba(251, 191, 36, 0.34), rgba(217, 119, 6, 0.08) 42%, transparent 72%)'
            : isDummy
            ? 'none'
            : roleHint.tint
        }}
      />

      {/* Subtle angled sports-card jersey sheen */}
      {!isDummy && (
        <div
          className={`absolute inset-0 pointer-events-none ${isRare ? 'opacity-[0.09]' : 'opacity-[0.045]'}`}
          style={{
            backgroundImage: isRare
              ? 'linear-gradient(125deg, transparent 25%, rgba(253,224,71,0.8) 32%, transparent 39%, rgba(255,255,255,0.7) 58%, transparent 65%)'
              : 'linear-gradient(125deg, transparent 32%, rgba(255,255,255,0.9) 32.5%, rgba(255,255,255,0.9) 38%, transparent 38.5%)'
          }}
        />
      )}

      {/* Thin top accent bar */}
      <div
        className="absolute inset-x-3 top-0 h-[2px] rounded-b-full opacity-90"
        style={{
          background: selected || isRare
            ? 'linear-gradient(90deg, transparent, #FDE047, #F59E0B, transparent)'
            : isMystery
            ? 'linear-gradient(90deg, transparent, rgba(245,158,11,0.7), transparent)'
            : isDummy
            ? 'linear-gradient(90deg, transparent, rgba(148,163,184,0.35), transparent)'
            : `linear-gradient(90deg, transparent, ${roleHint.accentLine}, transparent)`
        }}
      />

      {/* Single Pass icon (28px frosted circle tucked top-right) */}
      {isMyTurn && canSinglePass && !vetoed && (
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onSinglePass?.(card.id, slotIndex);
          }}
          title="Single Pass (Flip this card)"
          aria-label="Single Pass"
          className="absolute top-1.5 right-1.5 z-20 w-[28px] h-[28px] rounded-full bg-black/55 backdrop-blur-md ring-1 ring-white/15 flex items-center justify-center text-amber-300 hover:bg-amber-500/25 hover:ring-amber-400/60 active:scale-90 transition"
        >
          <RotateCcw className={`w-3.5 h-3.5 ${isFlipping ? 'animate-spin' : ''}`} />
        </button>
      )}

      {/* Dimmed Card Content */}
      <div
        className={`relative z-10 flex flex-col justify-between h-full ${
          vetoed ? 'opacity-40 grayscale' : isDummy ? 'grayscale opacity-75' : ''
        }`}
      >
        {/* Top Row: Country Pill + RARE / DUMMY badge */}
        <div className="flex items-center justify-between gap-1 pr-7">
          {isMystery ? (
            <span className="px-1.5 py-0.5 rounded-md text-[8px] font-bold uppercase tracking-[0.14em] bg-amber-500/18 text-amber-200">
              Mystery
            </span>
          ) : isDummy ? (
            <span className="px-1.5 py-0.5 rounded-md text-[7.5px] font-extrabold uppercase tracking-[0.12em] bg-rose-500/20 text-rose-300 ring-1 ring-rose-400/40">
              Dummy
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-md bg-black/50 backdrop-blur-sm text-[8.5px] font-bold uppercase tracking-wider text-slate-100 shrink-0">
              {card.countryImageUrl ? (
                <img
                  src={card.countryImageUrl}
                  alt={country.label}
                  referrerPolicy="no-referrer"
                  className="w-3.5 h-2.5 rounded-[1px] object-cover shrink-0"
                />
              ) : (
                <span
                  className="w-1.5 h-2.5 rounded-[1px] shrink-0"
                  style={{
                    background: `linear-gradient(180deg, ${country.stripe} 50%, ${country.stripe2} 50%)`
                  }}
                />
              )}
              {country.label}
            </span>
          )}

          {isRare && (
            <span className="inline-flex items-center gap-0.5 px-1.5 py-[2px] rounded-md bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-500 text-[#1A1407] text-[7.5px] font-extrabold uppercase tracking-[0.1em] shadow shrink-0 leading-none">
              <Sparkles className="w-2 h-2" />
              Rare
            </span>
          )}
        </div>

        {/* Center Portrait / Mystery / Dummy Placeholder + Name + Single Role Pill */}
        <div className="flex flex-col items-center text-center my-auto pt-0.5">
          {isMystery ? (
            <>
              <div
                className="w-14 h-[60px] crest-hex bg-gradient-to-b from-amber-400/35 via-amber-500/15 to-[#0B0E14] flex items-center justify-center mb-2.5 relative"
                style={{ filter: 'drop-shadow(0 0 14px rgba(245,158,11,0.32))' }}
              >
                <HelpCircle className="w-7 h-7 text-amber-300" />
              </div>
              <div className="font-display text-2xl font-extrabold tracking-[0.2em] text-amber-300 leading-none pl-[0.2em]">
                ???
              </div>
              <div className="text-[9px] text-amber-200/75 mt-1.5 font-medium leading-tight">
                Trust your instinct
              </div>
            </>
          ) : isDummy ? (
            <>
              <div className="w-[62px] h-[64px] rounded-2xl bg-white/[0.04] border border-dashed border-white/20 flex items-center justify-center mb-1.5">
                <UserX className="w-6 h-6 text-slate-500" />
              </div>
              <div className="font-display text-[13.5px] font-extrabold uppercase tracking-[0.03em] text-slate-300 leading-[1.05] line-clamp-2 min-h-[28px] flex items-center justify-center px-0.5">
                {card.name}
              </div>
              <span className="mt-1 inline-block px-2 py-[2px] rounded-full text-[7.5px] font-extrabold uppercase tracking-[0.12em] bg-white/[0.06] text-slate-400">
                {card.isTrap ? 'TRAP • 9 PTS' : 'EMPTY SLOT'}
              </span>
            </>
          ) : (
            <>
              <div className="mb-1.5 relative">
                <PlayerAvatar player={card} roleHint={roleHint} country={country} size="card" />
              </div>

              <div
                className={`font-display text-[14.5px] font-extrabold uppercase tracking-[0.02em] leading-[1.0] line-clamp-2 min-h-[29px] flex items-center justify-center px-0.5 ${
                  isRare ? 'text-amber-100' : 'text-white'
                }`}
              >
                {card.name}
              </div>

              {isRare && card.rareTitle ? (
                <span className="mt-1 inline-block px-2 py-[2px] rounded-full text-[7.5px] font-extrabold uppercase tracking-[0.08em] bg-amber-400/20 text-amber-200 ring-1 ring-amber-400/45 max-w-full truncate">
                  {card.rareTitle}
                </span>
              ) : (
                <span
                  className={`mt-1.5 inline-block px-2 py-[2px] rounded-full text-[8px] font-extrabold uppercase tracking-[0.12em] ${roleHint.badge}`}
                >
                  {roleHint.short}
                </span>
              )}
            </>
          )}
        </div>

        {/* Clean Bottom Footer Row */}
        <div className="pt-1.5">
          {!isMyTurn && canVeto && !vetoed ? (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onVeto?.(card.id);
              }}
              className="w-full h-[26px] rounded-lg bg-rose-500/20 hover:bg-rose-500/35 ring-1 ring-rose-400/55 text-rose-200 text-[10px] font-extrabold uppercase tracking-wider flex items-center justify-center gap-1 active:scale-95 transition"
            >
              <Ban className="w-3 h-3" />
              Hold
            </button>
          ) : isMystery ? (
            <div className="text-center text-[8px] font-bold uppercase tracking-[0.2em] text-amber-300/75 border-t border-white/[0.06] pt-1.5">
              Blind Pick
            </div>
          ) : isDummy ? (
            <div className="text-center text-[8px] font-bold uppercase tracking-[0.16em] text-slate-500 border-t border-white/[0.06] pt-1.5">
              Decoy Card
            </div>
          ) : (
            <div className="flex items-center justify-between text-[8.5px] font-semibold border-t border-white/[0.06] pt-1.5 gap-1">
              <span className={`truncate ${isRare ? 'text-amber-300/90 font-bold' : 'text-slate-400'}`}>
                {isRare ? `${roleHint.short} • 1.15×` : roleHint.styleTag}
              </span>
              <span className="text-slate-100 font-bold tracking-wider shrink-0">
                {card.handedness || card.primaryRoleCode || country.label}
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Upgraded HELD Overlay */}
      {vetoed && (
        <div className="absolute inset-0 z-30 flex items-center justify-center bg-red-950/50 backdrop-blur-[1px] pointer-events-none">
          <div className="-rotate-12 px-3 py-1 rounded-lg bg-red-950/90 ring-2 ring-rose-500 shadow-[0_0_22px_rgba(244,63,94,0.45)] flex items-center gap-1.5">
            <Ban className="w-3.5 h-3.5 text-rose-400 shrink-0" />
            <span className="font-display text-lg font-extrabold tracking-[0.16em] uppercase text-rose-200 leading-none">
              HELD
            </span>
          </div>
        </div>
      )}
    </motion.div>
  );
}
