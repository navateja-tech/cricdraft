export const SLOTS = [
  'Opener 1',
  'Opener 2',
  'Top Order',
  'Middle Order',
  'All-Rounder 1',
  'All-Rounder 2',
  'Finisher',
  'Wicket Keeper',
  'Spinner',
  'Fast Bowler 1',
  'Fast Bowler 2'
];

export const SLOT_SHORT = {
  'Opener 1': 'OPN 1',
  'Opener 2': 'OPN 2',
  'Top Order': 'TOP',
  'Middle Order': 'MID',
  'All-Rounder 1': 'AR 1',
  'All-Rounder 2': 'AR 2',
  'Finisher': 'FIN',
  'Wicket Keeper': 'WK',
  'Spinner': 'SPIN',
  'Fast Bowler 1': 'PACE 1',
  'Fast Bowler 2': 'PACE 2'
};

export const ROLE_HINTS = {
  'Opener 1': {
    label: 'Opener',
    short: 'OPENER',
    styleTag: 'Top Order',
    badge: 'bg-amber-500/18 text-amber-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(245, 158, 11, 0.26), transparent 62%)',
    crest: 'from-amber-400/35 via-amber-500/20 to-[#141923]',
    crestGlow: 'rgba(245, 158, 11, 0.28)',
    accentLine: '#F59E0B'
  },
  'Opener 2': {
    label: 'Opener',
    short: 'OPENER',
    styleTag: 'Top Order',
    badge: 'bg-amber-500/18 text-amber-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(245, 158, 11, 0.26), transparent 62%)',
    crest: 'from-amber-400/35 via-amber-500/20 to-[#141923]',
    crestGlow: 'rgba(245, 158, 11, 0.28)',
    accentLine: '#F59E0B'
  },
  'Top Order': {
    label: 'Top-Order Batter',
    short: 'BATTER',
    styleTag: 'Anchor',
    badge: 'bg-amber-500/18 text-amber-200',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(251, 191, 36, 0.22), transparent 62%)',
    crest: 'from-amber-300/30 via-amber-600/20 to-[#141923]',
    crestGlow: 'rgba(251, 191, 36, 0.24)',
    accentLine: '#FBBF24'
  },
  'Middle Order': {
    label: 'Middle-Order Batter',
    short: 'BATTER',
    styleTag: 'Middle',
    badge: 'bg-amber-500/18 text-amber-200',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(251, 191, 36, 0.22), transparent 62%)',
    crest: 'from-amber-300/30 via-amber-600/20 to-[#141923]',
    crestGlow: 'rgba(251, 191, 36, 0.24)',
    accentLine: '#FBBF24'
  },
  'All-Rounder 1': {
    label: 'All-Rounder',
    short: 'ALL-ROUNDER',
    styleTag: 'Dual Threat',
    badge: 'bg-emerald-500/18 text-emerald-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(16, 185, 129, 0.26), transparent 62%)',
    crest: 'from-emerald-400/35 via-emerald-600/20 to-[#141923]',
    crestGlow: 'rgba(16, 185, 129, 0.28)',
    accentLine: '#10B981'
  },
  'All-Rounder 2': {
    label: 'All-Rounder',
    short: 'ALL-ROUNDER',
    styleTag: 'Dual Threat',
    badge: 'bg-emerald-500/18 text-emerald-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(16, 185, 129, 0.26), transparent 62%)',
    crest: 'from-emerald-400/35 via-emerald-600/20 to-[#141923]',
    crestGlow: 'rgba(16, 185, 129, 0.28)',
    accentLine: '#10B981'
  },
  'Finisher': {
    label: 'Finisher',
    short: 'FINISHER',
    styleTag: 'Death Hitter',
    badge: 'bg-orange-500/20 text-orange-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(249, 115, 22, 0.26), transparent 62%)',
    crest: 'from-orange-400/35 via-orange-600/20 to-[#141923]',
    crestGlow: 'rgba(249, 115, 22, 0.28)',
    accentLine: '#F97316'
  },
  'Wicket Keeper': {
    label: 'Wicket Keeper',
    short: 'KEEPER',
    styleTag: 'Gloveman',
    badge: 'bg-cyan-500/20 text-cyan-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(6, 182, 212, 0.26), transparent 62%)',
    crest: 'from-cyan-400/35 via-cyan-600/20 to-[#141923]',
    crestGlow: 'rgba(6, 182, 212, 0.28)',
    accentLine: '#06B6D4'
  },
  'Spinner': {
    label: 'Spinner',
    short: 'SPINNER',
    styleTag: 'Spin Attack',
    badge: 'bg-cyan-500/20 text-cyan-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(34, 211, 238, 0.25), transparent 62%)',
    crest: 'from-cyan-300/35 via-teal-600/20 to-[#141923]',
    crestGlow: 'rgba(34, 211, 238, 0.28)',
    accentLine: '#22D3EE'
  },
  'Fast Bowler 1': {
    label: 'Fast Bowler',
    short: 'PACER',
    styleTag: 'Pace Spearhead',
    badge: 'bg-rose-500/20 text-rose-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(244, 63, 94, 0.26), transparent 62%)',
    crest: 'from-rose-400/35 via-rose-600/20 to-[#141923]',
    crestGlow: 'rgba(244, 63, 94, 0.28)',
    accentLine: '#F43F5E'
  },
  'Fast Bowler 2': {
    label: 'Fast Bowler',
    short: 'PACER',
    styleTag: 'Strike Pacer',
    badge: 'bg-rose-500/20 text-rose-300',
    tint: 'radial-gradient(ellipse at 50% -10%, rgba(244, 63, 94, 0.26), transparent 62%)',
    crest: 'from-rose-400/35 via-rose-600/20 to-[#141923]',
    crestGlow: 'rgba(244, 63, 94, 0.28)',
    accentLine: '#F43F5E'
  }
};

export function getRoleHint(primaryRole) {
  return (
    ROLE_HINTS[primaryRole] || {
      label: primaryRole || 'Cricketer',
      short: (primaryRole || 'PLAYER').toUpperCase(),
      styleTag: 'Squad',
      badge: 'bg-white/10 text-slate-200',
      tint: 'radial-gradient(ellipse at 50% -10%, rgba(148, 163, 184, 0.2), transparent 62%)',
      crest: 'from-slate-400/30 via-slate-600/20 to-[#141923]',
      crestGlow: 'rgba(148, 163, 184, 0.2)',
      accentLine: '#94A3B8'
    }
  );
}

export const FORMATS = ['T20', 'ODI', 'Test'];

export const PITCH_CONDITIONS = [
  { id: 'Batting Highway', hint: '+30 Openers' },
  { id: 'Green Seamer', hint: '+35 Pacers' },
  { id: 'Turning Track', hint: '+35 Spinner' },
  { id: 'Bouncy Track', hint: '+20 WK & Pace' }
];

export const GAME_MODES = [
  { id: 'Classic H2H', hint: 'All 273 stars' },
  { id: 'Modern Stars', hint: '214 ICC & stars' },
  { id: 'Legends', hint: '59 all-time icons' },
  { id: 'Worst XI', hint: 'Lowest wins' }
];

export const EMOJIS = ['🔥', '💀', '😂', '👏'];

export const COUNTRY_META = {
  IND: { label: 'IND', stripe: '#38BDF8', stripe2: '#F59E0B', bg: 'from-sky-500/35 to-amber-500/25', ring: 'border-sky-400/35', text: 'text-sky-200' },
  AUS: { label: 'AUS', stripe: '#FBBF24', stripe2: '#10B981', bg: 'from-amber-400/35 to-emerald-500/25', ring: 'border-amber-400/40', text: 'text-amber-200' },
  ENG: { label: 'ENG', stripe: '#F43F5E', stripe2: '#E2E8F0', bg: 'from-rose-500/30 to-slate-400/25', ring: 'border-rose-400/35', text: 'text-rose-200' },
  SA: { label: 'SA', stripe: '#10B981', stripe2: '#FBBF24', bg: 'from-emerald-500/35 to-amber-400/20', ring: 'border-emerald-400/35', text: 'text-emerald-200' },
  PAK: { label: 'PAK', stripe: '#10B981', stripe2: '#84CC16', bg: 'from-emerald-600/35 to-lime-500/20', ring: 'border-emerald-400/35', text: 'text-emerald-200' },
  NZ: { label: 'NZ', stripe: '#E2E8F0', stripe2: '#64748B', bg: 'from-slate-400/30 to-slate-700/40', ring: 'border-white/25', text: 'text-slate-100' },
  SL: { label: 'SL', stripe: '#3B82F6', stripe2: '#F59E0B', bg: 'from-blue-500/35 to-amber-500/25', ring: 'border-blue-400/35', text: 'text-blue-200' },
  WI: { label: 'WI', stripe: '#9F1239', stripe2: '#FBBF24', bg: 'from-rose-700/40 to-amber-500/20', ring: 'border-rose-400/35', text: 'text-rose-200' },
  BAN: { label: 'BAN', stripe: '#10B981', stripe2: '#F43F5E', bg: 'from-emerald-600/35 to-rose-500/25', ring: 'border-emerald-400/35', text: 'text-emerald-200' },
  AFG: { label: 'AFG', stripe: '#3B82F6', stripe2: '#F43F5E', bg: 'from-blue-600/35 to-rose-500/25', ring: 'border-blue-400/35', text: 'text-blue-200' },
  ZIM: { label: 'ZIM', stripe: '#EF4444', stripe2: '#FACC15', bg: 'from-rose-600/35 to-amber-500/25', ring: 'border-amber-400/35', text: 'text-amber-200' },
  IRE: { label: 'IRE', stripe: '#10B981', stripe2: '#F97316', bg: 'from-emerald-500/35 to-orange-400/20', ring: 'border-emerald-400/35', text: 'text-emerald-200' },
  SCO: { label: 'SCO', stripe: '#3B82F6', stripe2: '#E2E8F0', bg: 'from-blue-600/35 to-slate-400/25', ring: 'border-blue-400/35', text: 'text-blue-200' },
  NED: { label: 'NED', stripe: '#F97316', stripe2: '#3B82F6', bg: 'from-orange-500/35 to-blue-500/25', ring: 'border-orange-400/35', text: 'text-orange-200' },
  NEP: { label: 'NEP', stripe: '#EF4444', stripe2: '#2563EB', bg: 'from-rose-600/35 to-blue-600/25', ring: 'border-rose-400/35', text: 'text-rose-200' },
  NAM: { label: 'NAM', stripe: '#2563EB', stripe2: '#EF4444', bg: 'from-blue-600/35 to-rose-500/20', ring: 'border-blue-400/35', text: 'text-blue-200' },
  USA: { label: 'USA', stripe: '#2563EB', stripe2: '#EF4444', bg: 'from-blue-600/35 to-rose-500/25', ring: 'border-blue-400/35', text: 'text-blue-200' },
  UAE: { label: 'UAE', stripe: '#10B981', stripe2: '#EF4444', bg: 'from-emerald-600/35 to-rose-500/20', ring: 'border-emerald-400/35', text: 'text-emerald-200' },
  OMA: { label: 'OMA', stripe: '#EF4444', stripe2: '#10B981', bg: 'from-rose-600/35 to-emerald-500/20', ring: 'border-rose-400/35', text: 'text-rose-200' },
  CAN: { label: 'CAN', stripe: '#EF4444', stripe2: '#FFFFFF', bg: 'from-rose-600/35 to-slate-300/20', ring: 'border-rose-400/35', text: 'text-rose-200' },
  ITA: { label: 'ITA', stripe: '#10B981', stripe2: '#3B82F6', bg: 'from-emerald-500/35 to-blue-500/20', ring: 'border-sky-400/35', text: 'text-sky-200' }
};

export function getInitials(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return '?';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export function getShortName(name = '') {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length <= 1) return name;
  if (parts.length === 2 && parts[0].length <= 2) return name;
  return `${parts[0][0]}. ${parts[parts.length - 1]}`;
}

export function getEffectiveRating(player, format = 'T20') {
  if (!player) return 0;
  const mod = player.formatModifiers?.[format] || 0;
  return Math.max(150, Math.min(1000, player.baseRating + mod));
}

export function getTierBadge(rating) {
  if (rating >= 900) return { label: 'ICON', cls: 'bg-amber-500/20 text-amber-300 border-amber-400/40' };
  if (rating >= 820) return { label: 'WORLD CLASS', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35' };
  if (rating >= 740) return { label: 'MATCH WINNER', cls: 'bg-sky-500/15 text-sky-300 border-sky-400/35' };
  if (rating >= 650) return { label: 'SOLID', cls: 'bg-white/10 text-slate-200 border-white/20' };
  if (rating >= 500) return { label: 'OUT OF POS', cls: 'bg-orange-500/15 text-orange-300 border-orange-400/35' };
  return { label: 'PANIC PICK', cls: 'bg-rose-500/15 text-rose-300 border-rose-400/35' };
}

function isEmergencySlot(role, slot) {
  const map = {
    'Opener 1': ['Opener 2', 'Top Order'],
    'Opener 2': ['Opener 1', 'Top Order'],
    'Top Order': ['Opener 1', 'Opener 2', 'Middle Order'],
    'Middle Order': ['Top Order', 'Finisher'],
    'Finisher': ['Middle Order'],
    'All-Rounder 1': ['Middle Order', 'Finisher', 'Fast Bowler 2', 'Spinner'],
    'All-Rounder 2': ['Middle Order', 'Finisher', 'Fast Bowler 2', 'Spinner'],
    'Fast Bowler 1': ['Fast Bowler 2'],
    'Fast Bowler 2': ['Fast Bowler 1'],
    'Spinner': ['All-Rounder 2']
  };
  return Boolean(map[role]?.includes(slot));
}

export function previewSlotFit(player, targetSlot) {
  if (!player || player.isMystery) return 'unknown';
  if (player.primaryRole === targetSlot) return 'perfect';
  if (player.secondaryRoles?.includes(targetSlot)) return 'secondary';
  if (isEmergencySlot(player.primaryRole, targetSlot)) return 'emergency';
  return 'panic';
}

export function previewSlotScore(player, targetSlot, format, pitchCondition, roster, mult = 1) {
  if (!player) return 0;
  const base = getEffectiveRating(player, format);
  const fit = previewSlotFit(player, targetSlot);
  const fitMult =
    fit === 'perfect' ? 1.0 : fit === 'secondary' ? 0.92 : fit === 'emergency' ? 0.65 : 0.35;
  let score = base * fitMult;

  if (pitchCondition === 'Green Seamer' && ['Fast Bowler 1', 'Fast Bowler 2'].includes(targetSlot)) score += 35;
  else if (pitchCondition === 'Turning Track' && targetSlot === 'Spinner') score += 35;
  else if (pitchCondition === 'Batting Highway' && ['Opener 1', 'Opener 2', 'Top Order'].includes(targetSlot)) score += 30;
  else if (pitchCondition === 'Bouncy Track' && ['Wicket Keeper', 'Fast Bowler 1'].includes(targetSlot)) score += 20;

  if (roster) {
    const sameCountry = roster.filter((p) => p && p.country === player.country).length;
    if (sameCountry >= 3) score += 20;
    if ((targetSlot === 'Opener 1' || targetSlot === 'Opener 2') && roster[0] && roster[1]) {
      if (roster[0].handedness !== roster[1].handedness) score += 20;
    }
  }
  score = Math.min(score, 1000) * mult;
  return Math.round(Math.min(score, 2000));
}

export const SPRING_CONFIG = { type: 'spring', stiffness: 280, damping: 24 };
