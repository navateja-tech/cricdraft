// Exact 11-slot mapping aligned 1-to-1 with xi_draft_players_database_v9.csv columns
export const SLOT_DEFS = [
  { key: 'OP1', label: 'Opener 1' },
  { key: 'OP2', label: 'Opener 2' },
  { key: 'TP', label: 'Top Order' },
  { key: 'MD1', label: 'Middle Order' },
  { key: 'MD2', label: 'Finisher' },
  { key: 'WK', label: 'Wicket Keeper' },
  { key: 'AR1', label: 'All-Rounder 1' },
  { key: 'AR2', label: 'All-Rounder 2' },
  { key: 'BOWL1', label: 'Fast Bowler 1' },
  { key: 'BOWL2', label: 'Fast Bowler 2' },
  { key: 'BOWL3', label: 'Spinner' }
];

export const SLOT_KEYS = SLOT_DEFS.map((s) => s.key);
export const SLOTS = SLOT_DEFS.map((s) => s.label);

export const SLOT_LABEL_TO_KEY = Object.fromEntries(SLOT_DEFS.map((s) => [s.label, s.key]));
export const SLOT_KEY_TO_LABEL = Object.fromEntries(SLOT_DEFS.map((s) => [s.key, s.label]));

export const RARE_CARD_MULTIPLIER = 1.15;
export const MAX_RARE_PER_DEAL = 1;
export const MAX_RARE_PER_SQUAD = 3;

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

export function getSlotKey(targetSlot) {
  if (!targetSlot) return null;
  if (SLOT_KEY_TO_LABEL[targetSlot]) return targetSlot;
  return SLOT_LABEL_TO_KEY[targetSlot] || null;
}

export function createEmptyDummyCard(slotIndex = 0, mode = 'Classic') {
  const def = SLOT_DEFS[slotIndex] || SLOT_DEFS[0];
  return {
    id: `dummy-empty-${def.key.toLowerCase()}-${Date.now()}`,
    mode,
    name: 'DUMMY SLOT',
    country: '—',
    countryImageUrl: null,
    handedness: null,
    primaryRoleCode: def.key,
    primaryRole: def.label,
    positionRatings: Object.fromEntries(SLOT_KEYS.map((k) => [k, 0])),
    baseRating: 0,
    rating: 0,
    points: 0,
    imageUrl: null,
    cardType: 'dummy',
    isRare: false,
    rareTitle: null,
    rarityBadge: null,
    rarityMultiplier: 1.0,
    isDummy: true,
    isTrap: false,
    rareTrapChance: 0
  };
}

export function getPositionalRating(player, targetSlot) {
  if (!player) return 0;
  if (player.isDummy && !player.isTrap) return 0;
  const key = getSlotKey(targetSlot);
  if (player.positionRatings && key && Number.isFinite(player.positionRatings[key])) {
    return player.positionRatings[key];
  }
  return Number.isFinite(player.baseRating) ? player.baseRating : 0;
}

export function getFitInfo(player, targetSlot) {
  if (!player) return { fitRatio: 0, fitType: 'empty', fitLabel: 'Empty' };
  if (player.isDummy) {
    return {
      fitRatio: 0,
      fitType: 'dummy',
      fitLabel: player.isTrap ? 'Trap Dummy' : 'Empty Dummy'
    };
  }
  const key = getSlotKey(targetSlot);
  const posRating = getPositionalRating(player, targetSlot);
  const bestRating = Math.max(1, Number(player.baseRating) || posRating || 1);
  const ratio = Math.min(1, posRating / bestRating);

  if (player.primaryRole === targetSlot || player.primaryRoleCode === key || ratio >= 0.99) {
    return { fitRatio: Number(ratio.toFixed(2)), fitType: 'perfect', fitLabel: 'Natural Fit' };
  }
  if (ratio >= 0.88) {
    return { fitRatio: Number(ratio.toFixed(2)), fitType: 'secondary', fitLabel: 'Strong Fit' };
  }
  if (ratio >= 0.7) {
    return { fitRatio: Number(ratio.toFixed(2)), fitType: 'emergency', fitLabel: 'Out of Role' };
  }
  return { fitRatio: Number(ratio.toFixed(2)), fitType: 'panic', fitLabel: 'Panic Pick' };
}

export function calculateSlotBreakdown({
  player,
  targetSlot,
  isCaptain = false,
  isViceCaptain = false,
  isWorstXI = false,
  roster = []
}) {
  if (!player || (player.isDummy && !player.isTrap)) {
    return {
      slotKey: getSlotKey(targetSlot),
      positionalRating: 0,
      rawBase: 0,
      fitRatio: 0,
      fitType: player?.isDummy ? 'dummy' : 'empty',
      fitLabel: player?.isDummy ? 'Dummy Slot' : 'Empty',
      rarityMultiplier: 1.0,
      isRare: false,
      isDummy: Boolean(player?.isDummy),
      isTrap: false,
      countryChemBonus: 0,
      openerHandBonus: 0,
      adjustedBeforeCaptain: 0,
      leadershipMultiplier: 1,
      finalScore: 0
    };
  }

  // Trap Dummy cards always score their CSV rating (9) with zero chemistry or rarity bonuses
  if (player.isDummy && player.isTrap) {
    const trapRating = getPositionalRating(player, targetSlot);
    let score = trapRating;
    let leadershipMultiplier = 1;
    if (isCaptain) {
      leadershipMultiplier = 1.15;
      score = Math.round(score * 1.15);
    } else if (isViceCaptain) {
      leadershipMultiplier = 1.10;
      score = Math.round(score * 1.10);
    }
    return {
      slotKey: getSlotKey(targetSlot),
      positionalRating: trapRating,
      rawBase: trapRating,
      fitRatio: 0,
      fitType: 'dummy',
      fitLabel: 'Trap Dummy',
      rarityMultiplier: 1.0,
      isRare: false,
      isDummy: true,
      isTrap: true,
      countryChemBonus: 0,
      openerHandBonus: 0,
      adjustedBeforeCaptain: trapRating,
      leadershipMultiplier,
      finalScore: score
    };
  }

  const slotKey = getSlotKey(targetSlot);
  const positionalRating = getPositionalRating(player, targetSlot);
  const { fitRatio, fitType, fitLabel } = getFitInfo(player, targetSlot);

  let score = positionalRating;

  // Optional Rare card impact multiplier (disabled in Worst XI so rare cards aren't punished)
  const rarityMultiplier =
    player.cardType === 'rare' && !isWorstXI
      ? Number(player.rarityMultiplier) || RARE_CARD_MULTIPLIER
      : 1.0;
  if (rarityMultiplier > 1) {
    score *= rarityMultiplier;
  }

  // Chemistry: 3+ non-dummy teammates from the same country (+20)
  const sameCountryCount = roster.filter(
    (p) => p && !p.isDummy && p.country === player.country
  ).length;
  const countryChemBonus = sameCountryCount >= 3 && !isWorstXI ? 20 : 0;
  score += countryChemBonus;

  // Chemistry: LHB / RHB opening pair (+20) when both openers have verified handedness
  let openerHandBonus = 0;
  if (
    !isWorstXI &&
    (targetSlot === 'Opener 1' || targetSlot === 'Opener 2') &&
    roster[0] &&
    roster[1] &&
    !roster[0].isDummy &&
    !roster[1].isDummy &&
    roster[0].handedness &&
    roster[1].handedness &&
    roster[0].handedness !== roster[1].handedness
  ) {
    openerHandBonus = 20;
    score += openerHandBonus;
  }

  const adjustedBeforeCaptain = Math.round(Math.min(score, 1250));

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
    slotKey,
    positionalRating,
    rawBase: positionalRating,
    fitRatio,
    fitType,
    fitLabel,
    rarityMultiplier,
    isRare: player.cardType === 'rare',
    isDummy: false,
    isTrap: false,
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
  if (!player) return null;
  if (fitType === 'dummy') {
    return player.isTrap
      ? `BLUFF EXPOSED! That ${player.name} card was a DUMMY TRAP worth just 9 pts!`
      : `Empty dummy slot fielded at ${targetSlot} — 0 points.`;
  }
  if (fitType !== 'panic') return null;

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
