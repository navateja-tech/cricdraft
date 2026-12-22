// Exact 11-slot mapping aligned 1-to-1 with xi_draft_players_database_v9.csv columns
export const SLOT_DEFS = [
  { key: 'OP1', label: 'Opener 1', short: 'OPN 1', accent: 'bg-amber-400' },
  { key: 'OP2', label: 'Opener 2', short: 'OPN 2', accent: 'bg-amber-400' },
  { key: 'TP', label: 'Top Order', short: 'TOP', accent: 'bg-amber-300' },
  { key: 'MD1', label: 'Middle Order', short: 'MID', accent: 'bg-amber-300' },
  { key: 'MD2', label: 'Finisher', short: 'FIN', accent: 'bg-orange-400' },
  { key: 'WK', label: 'Wicket Keeper', short: 'WK', accent: 'bg-cyan-400' },
  { key: 'AR1', label: 'All-Rounder 1', short: 'AR 1', accent: 'bg-emerald-400' },
  { key: 'AR2', label: 'All-Rounder 2', short: 'AR 2', accent: 'bg-emerald-400' },
  { key: 'BOWL1', label: 'Fast Bowler 1', short: 'PACE 1', accent: 'bg-rose-400' },
  { key: 'BOWL2', label: 'Fast Bowler 2', short: 'PACE 2', accent: 'bg-rose-400' },
  { key: 'BOWL3', label: 'Spinner', short: 'SPIN', accent: 'bg-cyan-300' }
];

export const SLOT_KEYS = SLOT_DEFS.map((s) => s.key);
export const SLOTS = SLOT_DEFS.map((s) => s.label);
export const SLOT_ACCENT = SLOT_DEFS.map((s) => s.accent);
export const SLOT_SHORT = Object.fromEntries(SLOT_DEFS.map((s) => [s.label, s.short]));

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

export const GAME_MODES = [
  { id: 'Classic', display: 'Classic (2000s–Present)', hint: '76 stars • 6 Rare • Trap bluffs' },
  { id: 'Rising Stars', display: 'Rising Stars', hint: '64 next-gen talents' },
  { id: 'Legends', display: 'Legends', hint: '64 icons • 9 Rare • Trap bluffs' },
  { id: 'Worst XI', display: 'Worst XI', hint: '60 cult flops • Lowest wins' },
  { id: 'IPL', display: 'IPL', hint: '64 franchise heroes • 3 Rare' }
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
  const cleaned = String(name || '')
    .replace(/\s*\([^)]*\)\s*/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
  const parts = cleaned.split(' ').filter(Boolean);
  if (parts.length === 0) return name || '—';
  if (parts.length === 1) return parts[0];
  if (parts.length === 2 && parts[0].length <= 2) return cleaned;
  if (parts.length >= 3 && /^(du|de|van|al|ul)$/i.test(parts[parts.length - 2])) {
    const surname = `${parts[parts.length - 2]} ${parts[parts.length - 1]}`;
    return parts[0].length <= 2 ? `${parts[0]} ${surname}` : `${parts[0][0]}. ${surname}`;
  }
  return `${parts[0][0]}. ${parts[parts.length - 1]}`;
}

export function getTierBadge(rating) {
  if (rating >= 900) return { label: 'ICON', cls: 'bg-amber-500/20 text-amber-300 border-amber-400/40' };
  if (rating >= 820) return { label: 'WORLD CLASS', cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-400/35' };
  if (rating >= 740) return { label: 'MATCH WINNER', cls: 'bg-sky-500/15 text-sky-300 border-sky-400/35' };
  if (rating >= 650) return { label: 'SOLID', cls: 'bg-white/10 text-slate-200 border-white/20' };
  if (rating >= 500) return { label: 'OUT OF POS', cls: 'bg-orange-500/15 text-orange-300 border-orange-400/35' };
  return { label: 'PANIC PICK', cls: 'bg-rose-500/15 text-rose-300 border-rose-400/35' };
}

export const SPRING_CONFIG = { type: 'spring', stiffness: 280, damping: 24 };
