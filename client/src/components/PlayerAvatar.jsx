import React, { useState, useEffect } from 'react';
import { getInitials } from '../utils/constants';

/**
 * Renders a crisp player portrait cutout with a smooth fade-in and automatic fallback
 * to the styled hex-shield jersey crest monogram when imageUrl is missing or fails.
 */
export default function PlayerAvatar({
  player,
  roleHint,
  country,
  size = 'card', // 'card' | 'md' | 'sm' | 'lg'
  className = ''
}) {
  const [imgFailed, setImgFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setImgFailed(false);
    setLoaded(false);
  }, [player?.imageUrl]);

  const showPhoto = Boolean(player?.imageUrl && !imgFailed);

  const dims =
    size === 'lg'
      ? { box: 'w-[86px] h-[86px]', crest: 'w-[72px] h-[78px]', text: 'text-3xl' }
      : size === 'card'
      ? { box: 'w-[68px] h-[70px]', crest: 'w-[52px] h-[56px]', text: 'text-[21px]' }
      : size === 'md'
      ? { box: 'w-14 h-14', crest: 'w-12 h-12', text: 'text-xl' }
      : { box: 'w-10 h-10', crest: 'w-10 h-10', text: 'text-base' };

  if (showPhoto) {
    return (
      <div
        className={`${dims.box} rounded-2xl relative overflow-hidden flex items-end justify-center bg-gradient-to-b ${
          roleHint?.crest || country?.bg || 'from-white/10 to-[#141923]'
        } ${className}`}
        style={{
          boxShadow: `0 8px 18px rgba(0,0,0,0.38), inset 0 1px 0 rgba(255,255,255,0.12)`
        }}
      >
        {/* Subtle inner glow behind portrait */}
        <div
          className="absolute inset-0 pointer-events-none opacity-45"
          style={{
            background: roleHint?.accentLine
              ? `radial-gradient(circle at 50% 35%, ${roleHint.accentLine}44, transparent 70%)`
              : 'radial-gradient(circle at 50% 35%, rgba(245,158,11,0.22), transparent 70%)'
          }}
        />
        {!loaded && (
          <span className={`font-display ${dims.text} font-extrabold text-white/40 absolute inset-0 flex items-center justify-center`}>
            {getInitials(player?.name)}
          </span>
        )}
        <img
          src={player.imageUrl}
          alt={player.name}
          loading="lazy"
          decoding="async"
          referrerPolicy="no-referrer"
          onLoad={() => setLoaded(true)}
          onError={() => setImgFailed(true)}
          className={`w-full h-full object-cover object-top relative z-10 transition-opacity duration-200 ${
            loaded ? 'opacity-100' : 'opacity-0'
          }`}
        />
      </div>
    );
  }

  return (
    <div
      className={`${dims.crest} crest-hex bg-gradient-to-b ${
        roleHint?.crest || country?.bg || 'from-slate-500/30 to-[#141923]'
      } flex items-center justify-center relative overflow-hidden ${className}`}
      style={{
        filter: roleHint?.crestGlow ? `drop-shadow(0 6px 14px ${roleHint.crestGlow})` : undefined
      }}
    >
      {country?.stripe && (
        <div
          className="absolute -inset-2 opacity-20 rotate-[32deg]"
          style={{
            background: `linear-gradient(90deg, transparent 42%, ${country.stripe} 42%, ${country.stripe} 54%, transparent 54%)`
          }}
        />
      )}
      <span className={`font-display ${dims.text} font-extrabold tracking-wide text-white leading-none relative z-10 drop-shadow`}>
        {getInitials(player?.name)}
      </span>
    </div>
  );
}
