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

export const TIER_BANDS = [
  { min: 900, max: 1000, label: 'Icon / Prime', short: 'ICON', color: 'amber' },
  { min: 820, max: 899, label: 'World Class', short: 'WORLD CLASS', color: 'emerald' },
  { min: 740, max: 819, label: 'Match Winner', short: 'MATCH WINNER', color: 'sky' },
  { min: 650, max: 739, label: 'Solid Starter', short: 'SOLID', color: 'slate' },
  { min: 500, max: 649, label: 'Out of Position', short: 'OUT OF POS', color: 'orange' },
  { min: 0, max: 499, label: 'Panic Pick', short: 'PANIC PICK', color: 'rose' }
];

export function getTierForRating(rating) {
  return TIER_BANDS.find((band) => rating >= band.min) || TIER_BANDS[TIER_BANDS.length - 1];
}

export function isEmergencySlot(role, slot) {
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

export function getFitInfo(player, targetSlot) {
  if (!player) return { fitMultiplier: 0, fitType: 'empty', fitLabel: 'Empty' };
  if (player.primaryRole === targetSlot) {
    return { fitMultiplier: 1.0, fitType: 'perfect', fitLabel: 'Perfect Fit' };
  }
  if (Array.isArray(player.secondaryRoles) && player.secondaryRoles.includes(targetSlot)) {
    return { fitMultiplier: 0.92, fitType: 'secondary', fitLabel: 'Secondary Fit' };
  }
  if (isEmergencySlot(player.primaryRole, targetSlot)) {
    return { fitMultiplier: 0.65, fitType: 'emergency', fitLabel: 'Emergency Shift' };
  }
  return { fitMultiplier: 0.35, fitType: 'panic', fitLabel: 'Out of Position' };
}

export function getPitchBonus(pitchCondition, targetSlot) {
  if (pitchCondition === 'Green Seamer' && ['Fast Bowler 1', 'Fast Bowler 2'].includes(targetSlot)) {
    return 35;
  }
  if (pitchCondition === 'Turning Track' && targetSlot === 'Spinner') {
    return 35;
  }
  if (pitchCondition === 'Batting Highway' && ['Opener 1', 'Opener 2', 'Top Order'].includes(targetSlot)) {
    return 30;
  }
  if (pitchCondition === 'Bouncy Track' && ['Wicket Keeper', 'Fast Bowler 1'].includes(targetSlot)) {
    return 20;
  }
  return 0;
}

export function getEffectiveBase(player, format = 'T20') {
  const mod = player?.formatModifiers?.[format] || 0;
  return Math.max(150, Math.min(1000, player.baseRating + mod));
}

export function calculateSlotBreakdown({
  player,
  targetSlot,
  format = 'T20',
  pitchCondition = 'Batting Highway',
  isCaptain = false,
  isViceCaptain = false,
  roster = []
}) {
  if (!player) {
    return {
      rawBase: 0,
      fitMultiplier: 0,
      fitType: 'empty',
      fitLabel: 'Empty',
      pitchBonus: 0,
      countryChemBonus: 0,
      openerHandBonus: 0,
      adjustedBeforeCaptain: 0,
      leadershipMultiplier: 1,
      finalScore: 0
    };
  }

  const rawBase = getEffectiveBase(player, format);
  const { fitMultiplier, fitType, fitLabel } = getFitInfo(player, targetSlot);

  let score = rawBase * fitMultiplier;

  const pitchBonus = getPitchBonus(pitchCondition, targetSlot);
  score += pitchBonus;

  const sameCountryCount = roster.filter((p) => p && p.country === player.country).length;
  const countryChemBonus = sameCountryCount >= 3 ? 20 : 0;
  score += countryChemBonus;

  let openerHandBonus = 0;
  if (
    (targetSlot === 'Opener 1' || targetSlot === 'Opener 2') &&
    roster[0] &&
    roster[1] &&
    roster[0].handedness !== roster[1].handedness
  ) {
    openerHandBonus = 20;
    score += openerHandBonus;
  }

  const adjustedBeforeCaptain = Math.round(Math.min(score, 1000));

  let leadershipMultiplier = 1;
  if (isCaptain) {
    leadershipMultiplier = 1.15;
    score *= 1.15;
  } else if (isViceCaptain) {
    leadershipMultiplier = 1.10;
    score *= 1.10;
  }

  const finalScore = Math.round(Math.min(score, 2000));

  return {
    rawBase,
    fitMultiplier,
    fitType,
    fitLabel,
    pitchBonus,
    countryChemBonus,
    openerHandBonus,
    adjustedBeforeCaptain,
    leadershipMultiplier,
    finalScore
  };
}

export function calculateSlotScore(params) {
  return calculateSlotBreakdown(params).finalScore;
}

export function calculateMomentumEarned(winnerScore, loserScore) {
  const margin = Math.abs(winnerScore - loserScore);
  if (margin < 200) return 0;
  return Math.min(130, Math.round(margin * 0.25));
}

export function getOutOfPositionQuip(player, targetSlot, fitType) {
  if (!player || fitType !== 'panic') return null;
  const quips = {
    opener: [
      `${player.name} walked out wearing pads backwards at ${targetSlot}.`,
      `Bold strategy sending ${player.name} to face the brand-new cherry!`,
      `Even the scoreboard operator blinked seeing ${player.name} at ${targetSlot}.`
    ],
    bowler: [
      `${player.name} is googling "how to hold a seam" right before the spell.`,
      `The skipper just handed ${player.name} the ball and prayed for rain.`,
      `${player.name} marked a 2-step run-up and asked for a helmet.`
    ],
    keeper: [
      `${player.name} borrowed wicket-keeping gloves two sizes too big.`,
      `Bye-balls are officially on the menu with ${player.name} behind the stumps.`
    ],
    generic: [
      `Pure panic energy putting ${player.name} at ${targetSlot}!`,
      `${player.name} was drafted strictly on vibes for ${targetSlot}.`,
      `Selectors have resigned after seeing ${player.name} at ${targetSlot}.`
    ]
  };
  let pool = quips.generic;
  if (['Opener 1', 'Opener 2', 'Top Order'].includes(targetSlot)) pool = quips.opener;
  else if (['Fast Bowler 1', 'Fast Bowler 2', 'Spinner'].includes(targetSlot)) pool = quips.bowler;
  else if (targetSlot === 'Wicket Keeper') pool = quips.keeper;

  const hash = (player.name.length + targetSlot.length) % pool.length;
  return pool[hash];
}
