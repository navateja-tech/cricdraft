import crypto from 'crypto';
import { PLAYERS } from './players.js';
import {
  SLOTS,
  MAX_RARE_PER_DEAL,
  MAX_RARE_PER_SQUAD,
  createEmptyDummyCard,
  calculateSlotBreakdown,
  calculateMomentumEarned,
  getOutOfPositionQuip
} from './ratingEngine.js';

export const GAME_MODES = ['Classic', 'Rising Stars', 'Legends', 'IPL', 'Worst XI'];

export const MIN_PLAYERS = 2;
export const MAX_PLAYERS = 6;
export const MIN_TURN_SEC = 10;
export const MAX_TURN_SEC = 60;
export const DEFAULT_TURN_SEC = 25;

const TACTICAL_DURATION_MS = 25000;

function getTurnDurationMs(room) {
  const sec = Number(room?.settings?.turnDurationSec);
  const clamped = Number.isFinite(sec)
    ? Math.max(MIN_TURN_SEC, Math.min(MAX_TURN_SEC, Math.round(sec)))
    : DEFAULT_TURN_SEC;
  return clamped * 1000;
}
const PASS_TIME_BONUS_MS = 5000;
const CLUTCH_DURATION_MS = 6000;
const COUNTER_DURATION_MS = 5000;
const BASE_REVEAL_DELAY_MS = 1700;
const POST_SLOT_PAUSE_MS = 1900;
const MIN_BOOST_AMOUNT = 30;
const ALLOWED_BOOST_AMOUNTS = [30, 50, 100, 150];
const MAX_BOOST_PER_SLOT = 150;

export const rooms = new Map();
const roomTimers = new Map();

function clearRoomTimer(roomCode) {
  const handle = roomTimers.get(roomCode);
  if (handle) {
    clearTimeout(handle);
    roomTimers.delete(roomCode);
  }
}

function scheduleRoomTimer(roomCode, delayMs, callback) {
  clearRoomTimer(roomCode);
  const handle = setTimeout(() => {
    roomTimers.delete(roomCode);
    callback();
  }, delayMs);
  roomTimers.set(roomCode, handle);
}

export function generateRoomCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let code = '';
  do {
    code = '';
    for (let i = 0; i < 5; i++) {
      code += chars[Math.floor(Math.random() * chars.length)];
    }
  } while (rooms.has(code));
  return code;
}

function shuffle(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Strict mode pool filtering: returns ONLY players from the selected mode (excluding dummy rows, which are kept separately for Rare_Trap_Chance bluffs).
function buildModePools(gameMode, playerCount = 2) {
  const safeMode = GAME_MODES.includes(gameMode) ? gameMode : 'Classic';
  const modeAll = PLAYERS.filter((p) => p.mode === safeMode);
  const realPool = modeAll.filter((p) => !p.isDummy);
  const dummyPool = modeAll.filter((p) => p.isDummy);

  const dummyTrapByName = new Map();
  for (const d of dummyPool) {
    dummyTrapByName.set(d.name, d);
  }

  const basePool = realPool.length > 0 ? realPool : PLAYERS.filter((p) => !p.isDummy);
  const needed = Math.max(24, playerCount * 11 + 10);
  const deck = shuffle(basePool);
  let wave = 2;

  while (deck.length < needed) {
    const extraWave = shuffle(basePool).map((p) => ({
      ...p,
      id: `${p.id}#w${wave}`
    }));
    deck.push(...extraWave);
    wave += 1;
  }

  return { deck, dummyTrapByName };
}

// If a dealt card has a Dummy trap twin in the active mode, roll its Rare_Trap_Chance (~0.10).
// When triggered, swap in the Dummy trap card disguised visually as its real twin until picked!
function maybeApplyDummyTrap(room, card) {
  if (!card || card.isDummy || !room.dummyTrapByName) return card;
  const trapBase = room.dummyTrapByName.get(card.name);
  if (!trapBase) return card;
  const chance = Number(trapBase.rareTrapChance) || 0;
  if (chance <= 0 || Math.random() >= chance) return card;

  const trapId = `${trapBase.id}#t${++room.trapSeq}`;
  return {
    ...trapBase,
    id: trapId,
    isTrap: true,
    isDummy: true,
    cardType: 'dummy',
    // Used ONLY server-side to disguise unrevealed bluff card during DRAFTING
    _disguiseAsRare: Boolean(card.isRare),
    _disguiseRareTitle: card.rareTitle || null,
    _disguiseRarityBadge: card.rarityBadge || null,
    _disguiseCardType: card.cardType || 'standard',
    _originalRealId: card.id
  };
}

function countSquadRares(player) {
  if (!player || !Array.isArray(player.roster)) return 0;
  return player.roster.filter((c) => c && !c.isDummy && c.cardType === 'rare').length;
}

function sanitizeSettings(raw = {}) {
  const validFormats = ['T20', 'ODI', 'Test'];
  const validModes = GAME_MODES;

  const singlePasses = Number.isInteger(Number(raw.singlePasses))
    ? Math.max(0, Math.min(5, Number(raw.singlePasses)))
    : 2;
  const triplePasses = Number.isInteger(Number(raw.triplePasses))
    ? Math.max(0, Math.min(3, Number(raw.triplePasses)))
    : 1;
  const rawTurnSec = Number(raw.turnDurationSec);
  const turnDurationSec = Number.isFinite(rawTurnSec)
    ? Math.max(MIN_TURN_SEC, Math.min(MAX_TURN_SEC, Math.round(rawTurnSec)))
    : DEFAULT_TURN_SEC;

  return {
    format: validFormats.includes(raw.format) ? raw.format : 'T20',
    gameMode: validModes.includes(raw.gameMode) ? raw.gameMode : 'Classic',
    turnDurationSec,
    singlePasses,
    triplePasses,
    enableVeto: raw.enableVeto !== undefined ? Boolean(raw.enableVeto) : true,
    enableMysteryRound: raw.enableMysteryRound !== undefined ? Boolean(raw.enableMysteryRound) : true,
    enableSwap: raw.enableSwap !== undefined ? Boolean(raw.enableSwap) : true
  };
}

function createPlayerState(socketId, name, sessionToken, settings) {
  return {
    id: socketId,
    sessionToken: sessionToken || crypto.randomUUID(),
    name: (name || 'Player').trim().slice(0, 16) || 'Player',
    roster: new Array(11).fill(null),
    singlePassesLeft: settings.singlePasses,
    triplePassesLeft: settings.triplePasses,
    vetoAvailable: settings.enableVeto,
    momentumBank: 0,
    tacticalDone: false,
    swapUsed: false,
    preSwapRoster: null,
    captainIndex: null,
    viceCaptainIndex: null,
    resigned: false,
    connected: true
  };
}

// Deal 3 distinct cricketers (unique names) balanced across primary roles.
// Enforces Rare caps: max 1 Rare card per deal, and skips Rare cards if active player already has 3 Rares.
function dealThreeCards(room, excludeIds = [], excludeNames = []) {
  const excludedIds = new Set(excludeIds);
  const excludedNames = new Set(excludeNames);
  const active = room.players[room.activePlayerIndex];
  const squadAtRareCap = countSquadRares(active) >= MAX_RARE_PER_SQUAD;
  const picked = [];
  const usedRoles = new Set();
  const usedNames = new Set();
  let raresInDeal = 0;

  const canTakeRare = (candidate) => {
    if (candidate.cardType !== 'rare') return true;
    if (squadAtRareCap) return false;
    return raresInDeal < MAX_RARE_PER_DEAL;
  };

  // Pass 1: distinct primary roles + unique names + Rare caps
  for (let i = room.deck.length - 1; i >= 0 && picked.length < 3; i--) {
    const candidate = room.deck[i];
    if (excludedIds.has(candidate.id) || excludedNames.has(candidate.name) || usedNames.has(candidate.name)) {
      continue;
    }
    if (!canTakeRare(candidate)) continue;
    if (!usedRoles.has(candidate.primaryRole)) {
      picked.push(candidate);
      usedRoles.add(candidate.primaryRole);
      usedNames.add(candidate.name);
      if (candidate.cardType === 'rare') raresInDeal += 1;
      room.deck.splice(i, 1);
    }
  }

  // Pass 2: fill remaining with unique names + Rare caps
  for (let i = room.deck.length - 1; i >= 0 && picked.length < 3; i--) {
    const candidate = room.deck[i];
    if (excludedIds.has(candidate.id) || excludedNames.has(candidate.name) || usedNames.has(candidate.name)) {
      continue;
    }
    if (!canTakeRare(candidate)) continue;
    picked.push(candidate);
    usedNames.add(candidate.name);
    if (candidate.cardType === 'rare') raresInDeal += 1;
    room.deck.splice(i, 1);
  }

  // Pass 3: relax excludedNames if deck is tight (still keep Rare cap per deal)
  for (let i = room.deck.length - 1; i >= 0 && picked.length < 3; i--) {
    const candidate = room.deck[i];
    if (excludedIds.has(candidate.id) || usedNames.has(candidate.name)) continue;
    if (candidate.cardType === 'rare' && raresInDeal >= MAX_RARE_PER_DEAL) continue;
    picked.push(candidate);
    usedNames.add(candidate.name);
    if (candidate.cardType === 'rare') raresInDeal += 1;
    room.deck.splice(i, 1);
  }

  // Pass 4: absolute fallback if deck nearly empty
  while (picked.length < 3 && room.deck.length > 0) {
    picked.push(room.deck.pop());
  }

  // Roll Rare_Trap_Chance bluffs for eligible marquee cards (only outside Mystery mask)
  const trapRolled = picked.map((c) => maybeApplyDummyTrap(room, c));

  // Apply Round 6 Mystery Mask server-side (zero leaks)
  const isMysteryTurn = room.settings.enableMysteryRound && room.round === 6;
  room.mysteryCardReal = null;
  room.mysteryCardPublicId = null;

  if (isMysteryTurn && trapRolled.length > 0) {
    const maskIdx = Math.floor(Math.random() * trapRolled.length);
    const secretPlayer = trapRolled[maskIdx];
    room.mysteryCardReal = secretPlayer;
    room.mysteryCardPublicId = `mystery-r6-p${room.activePlayerIndex}`;
    trapRolled[maskIdx] = {
      id: room.mysteryCardPublicId,
      isMystery: true
    };
  }

  room.currentOfferedCards = trapRolled;
  room.vetoedCardIds = [];
  room.turnExcludedIds = [];
  room.turnExcludedNames = [];
}

function getRealCard(room, cardId) {
  if (room.mysteryCardPublicId && cardId === room.mysteryCardPublicId) {
    return room.mysteryCardReal;
  }
  return room.currentOfferedCards.find((c) => c.id === cardId && !c.isMystery) || null;
}

function returnCardToDeck(room, cardOrPublic) {
  const real = cardOrPublic.isMystery ? room.mysteryCardReal : cardOrPublic;
  if (real) {
    // If a trap dummy card is returned unpicked, return its real counterpart to the deck (never pollute deck with trap clones)
    if (real.isDummy && real.isTrap) {
      const twin = room.modeBasePool?.find((p) => p.name === real.name && !p.isDummy);
      if (twin && !room.deck.some((d) => d.name === twin.name)) {
        room.deck.push({ ...twin });
        room.deck = shuffle(room.deck);
      }
    } else if (!room.deck.some((d) => d.id === real.id)) {
      room.deck.push(real);
      room.deck = shuffle(room.deck);
    }
  }
  if (cardOrPublic.isMystery) {
    room.mysteryCardReal = null;
    room.mysteryCardPublicId = null;
  }
}

// Strips private/blind fields during DRAFTING & TACTICAL.
// Also masks unrevealed trap dummy cards as their twin so clients cannot inspect DevTools to dodge traps!
function stripRatingFields(card, { maskTrap = false } = {}) {
  if (!card || card.isMystery) return card;
  const {
    positionRatings,
    baseRating,
    rareTrapChance,
    rarityMultiplier,
    _disguiseAsRare,
    _disguiseRareTitle,
    _disguiseRarityBadge,
    _disguiseCardType,
    _originalRealId,
    ...publicCard
  } = card;

  if (maskTrap && publicCard.isDummy && publicCard.isTrap) {
    return {
      ...publicCard,
      cardType: _disguiseCardType || 'standard',
      isRare: Boolean(_disguiseAsRare),
      rareTitle: _disguiseRareTitle || null,
      rarityBadge: _disguiseRarityBadge || null,
      isDummy: false,
      isTrap: false
    };
  }
  return publicCard;
}

export function getSanitizedRoom(room, viewerSessionToken = null) {
  const isRevealOrResults = room.status === 'REVEAL' || room.status === 'RESULTS';
  const sanitizeOffered = isRevealOrResults
    ? (c) => stripRatingFields(c, { maskTrap: false })
    : (c) => stripRatingFields(c, { maskTrap: true });
  const sanitizeRosterCard = (c) => {
    if (!c) return null;
    if (isRevealOrResults) {
      const {
        _disguiseAsRare,
        _disguiseRareTitle,
        _disguiseRarityBadge,
        _disguiseCardType,
        _originalRealId,
        ...clean
      } = c;
      return clean;
    }
    return stripRatingFields(c, { maskTrap: false });
  };

  return {
    roomCode: room.roomCode,
    status: room.status,
    hostId: room.hostId,
    minPlayers: MIN_PLAYERS,
    maxPlayers: MAX_PLAYERS,
    settings: room.settings,
    round: room.round,
    activePlayerIndex: room.activePlayerIndex,
    timerEndsAt: room.timerEndsAt,
    currentOfferedCards: room.currentOfferedCards.map(sanitizeOffered),
    vetoedCardIds: room.vetoedCardIds,
    lastMysteryReveal: room.lastMysteryReveal
      ? {
          ...room.lastMysteryReveal,
          revealedPlayer: sanitizeRosterCard(room.lastMysteryReveal.revealedPlayer)
        }
      : null,
    lastDummyReveal: room.lastDummyReveal
      ? {
          ...room.lastDummyReveal,
          revealedPlayer: sanitizeRosterCard(room.lastDummyReveal.revealedPlayer)
        }
      : null,
    lastPickEvent: room.lastPickEvent
      ? {
          ...room.lastPickEvent,
          playerCard: sanitizeRosterCard(room.lastPickEvent.playerCard)
        }
      : null,
    players: room.players.map((p) => {
      const isSelf = viewerSessionToken && p.sessionToken === viewerSessionToken;
      return {
        id: p.id,
        name: p.name,
        roster: p.roster.map(sanitizeRosterCard),
        singlePassesLeft: p.singlePassesLeft,
        triplePassesLeft: p.triplePassesLeft,
        vetoAvailable: p.vetoAvailable,
        momentumBank: p.momentumBank,
        tacticalDone: p.tacticalDone,
        swapUsed: p.swapUsed,
        resigned: Boolean(p.resigned),
        // Keep C/VC secret from opponents until Reveal/Results
        captainIndex: isSelf || isRevealOrResults ? p.captainIndex : null,
        viceCaptainIndex: isSelf || isRevealOrResults ? p.viceCaptainIndex : null,
        connected: p.connected
      };
    })
  };
}

export function emitRoomState(io, room) {
  for (const p of room.players) {
    if (p.connected && p.id) {
      io.to(p.id).emit('room_state', getSanitizedRoom(room, p.sessionToken));
    }
  }
}

export function createRoom({ hostId, playerName, sessionToken, settings }) {
  const roomCode = generateRoomCode();
  const cleanSettings = sanitizeSettings(settings);
  const host = createPlayerState(hostId, playerName, sessionToken, cleanSettings);

  const room = {
    roomCode,
    status: 'LOBBY',
    hostId,
    settings: cleanSettings,
    round: 1,
    activePlayerIndex: 0,
    timerEndsAt: 0,
    currentOfferedCards: [],
    vetoedCardIds: [],
    turnExcludedIds: [],
    turnExcludedNames: [],
    mysteryCardReal: null,
    mysteryCardPublicId: null,
    lastMysteryReveal: null,
    lastDummyReveal: null,
    lastPickEvent: null,
    deck: [],
    modeBasePool: [],
    dummyTrapByName: new Map(),
    trapSeq: 0,
    players: [host],
    revealState: null
  };

  rooms.set(roomCode, room);
  return { room, sessionToken: host.sessionToken };
}

export function joinRoom({ socketId, roomCode, playerName, sessionToken }) {
  const code = (roomCode || '').trim().toUpperCase();
  const room = rooms.get(code);
  if (!room) {
    return { error: `Room ${code || '?'} not found.` };
  }

  // Reconnect support via sessionToken
  if (sessionToken) {
    const existing = room.players.find((p) => p.sessionToken === sessionToken);
    if (existing) {
      const wasHost = room.hostId === existing.id;
      existing.id = socketId;
      existing.connected = true;
      if (wasHost) room.hostId = socketId;
      return { room, player: existing, reconnected: true, sessionToken: existing.sessionToken };
    }
  }

  if (room.status !== 'LOBBY') {
    return { error: 'Match already in progress.' };
  }
  if (room.players.length >= MAX_PLAYERS) {
    return { error: `Room is full (${MAX_PLAYERS}/${MAX_PLAYERS} players).` };
  }

  const newPlayer = createPlayerState(socketId, playerName, sessionToken, room.settings);
  room.players.push(newPlayer);
  return { room, player: newPlayer, reconnected: false, sessionToken: newPlayer.sessionToken };
}

export function updateSettings(room, socketId, settings) {
  if (room.hostId !== socketId || room.status !== 'LOBBY') return false;
  room.settings = sanitizeSettings(settings);
  for (const p of room.players) {
    p.singlePassesLeft = room.settings.singlePasses;
    p.triplePassesLeft = room.settings.triplePasses;
    p.vetoAvailable = room.settings.enableVeto;
  }
  return true;
}

export function startGame(io, room, socketId) {
  if (room.hostId !== socketId) return { error: 'Only host can start the draft.' };
  if (room.players.length < MIN_PLAYERS) {
    return { error: `Need at least ${MIN_PLAYERS} players to start.` };
  }
  if (room.status !== 'LOBBY') return { error: 'Game already started.' };

  room.status = 'DRAFTING';
  room.round = 1;
  room.activePlayerIndex = 0;
  room.lastMysteryReveal = null;
  room.lastDummyReveal = null;
  room.lastPickEvent = null;
  room.trapSeq = 0;
  const { deck, dummyTrapByName } = buildModePools(room.settings.gameMode, room.players.length);
  room.deck = deck;
  room.modeBasePool = PLAYERS.filter((p) => p.mode === room.settings.gameMode && !p.isDummy);
  room.dummyTrapByName = dummyTrapByName;
  room.revealState = null;

  for (const p of room.players) {
    p.roster = new Array(11).fill(null);
    p.singlePassesLeft = room.settings.singlePasses;
    p.triplePassesLeft = room.settings.triplePasses;
    p.vetoAvailable = room.settings.enableVeto;
    p.momentumBank = 0;
    p.tacticalDone = false;
    p.swapUsed = false;
    p.preSwapRoster = null;
    p.captainIndex = null;
    p.viceCaptainIndex = null;
    p.resigned = false;
  }

  beginDraftTurn(io, room);
  return { ok: true };
}

function beginDraftTurn(io, room) {
  const turnMs = getTurnDurationMs(room);
  dealThreeCards(room);
  room.timerEndsAt = Date.now() + turnMs;
  emitRoomState(io, room);

  scheduleRoomTimer(room.roomCode, turnMs + 150, () => {
    handleTurnTimeout(io, room);
  });
}

function advanceDraftTurn(io, room) {
  const activePlayers = room.players.filter((p) => !p.resigned);
  const allFilled = activePlayers.every((p) => p.roster.filter(Boolean).length >= 11);
  if (allFilled || activePlayers.length === 0) {
    clearRoomTimer(room.roomCode);
    beginTacticalPhase(io, room);
    return;
  }

  const count = room.players.length;
  const startIdx = room.activePlayerIndex;
  let nextIdx = startIdx;
  let wrapped = false;

  for (let step = 1; step <= count; step++) {
    const candidate = (startIdx + step) % count;
    if (candidate <= startIdx) wrapped = true;
    const p = room.players[candidate];
    if (!p.resigned && p.roster.filter(Boolean).length < 11) {
      nextIdx = candidate;
      break;
    }
  }

  room.activePlayerIndex = nextIdx;
  if (wrapped) {
    room.round = Math.min(11, room.round + 1);
  }

  beginDraftTurn(io, room);
}

function handleTurnTimeout(io, room) {
  if (room.status !== 'DRAFTING') return;
  const active = room.players[room.activePlayerIndex];
  if (!active || active.resigned) {
    advanceDraftTurn(io, room);
    return;
  }

  const availableCards = room.currentOfferedCards.filter(
    (c) => !room.vetoedCardIds.includes(c.id)
  );
  const openSlots = active.roster
    .map((p, idx) => (p === null ? idx : -1))
    .filter((idx) => idx !== -1);

  if (availableCards.length === 0 || openSlots.length === 0) {
    advanceDraftTurn(io, room);
    return;
  }

  let bestCard = availableCards[0];
  let bestSlot = openSlots[0];
  let bestScore = -1;

  const isWorstXI = room.settings.gameMode === 'Worst XI';
  for (const offered of availableCards) {
    const real = getRealCard(room, offered.id);
    if (!real) continue;
    for (const slotIdx of openSlots) {
      const score = calculateSlotBreakdown({
        player: real,
        targetSlot: SLOTS[slotIdx],
        isWorstXI,
        roster: active.roster
      }).finalScore;
      if (score > bestScore) {
        bestScore = score;
        bestCard = offered;
        bestSlot = slotIdx;
      }
    }
  }

  pickCardSlot(io, room, active.id, bestCard.id, bestSlot, true);
}

export function pickCardSlot(io, room, socketId, cardId, slotIndex, isAuto = false) {
  if (room.status !== 'DRAFTING') return { error: 'Not in drafting phase.' };
  const active = room.players[room.activePlayerIndex];
  if (!active || active.id !== socketId) return { error: 'Not your turn.' };
  if (active.resigned) return { error: 'You have resigned from this match.' };
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex > 10) {
    return { error: 'Invalid slot.' };
  }
  if (active.roster[slotIndex] !== null) {
    return { error: 'Slot is already filled.' };
  }
  if (room.vetoedCardIds.includes(cardId)) {
    return { error: 'That card is on HOLD!' };
  }

  const offeredEntry = room.currentOfferedCards.find((c) => c.id === cardId);
  if (!offeredEntry) return { error: 'Card not offered.' };

  const realPlayer = getRealCard(room, cardId);
  if (!realPlayer) return { error: 'Invalid card.' };

  const wasMystery = Boolean(offeredEntry.isMystery);

  active.roster[slotIndex] = realPlayer;

  // Return 2 unpicked cards to deck
  for (const c of room.currentOfferedCards) {
    if (c.id !== cardId) {
      returnCardToDeck(room, c);
    }
  }

  room.mysteryCardReal = null;
  room.mysteryCardPublicId = null;

  room.lastPickEvent = {
    seq: Date.now(),
    playerName: active.name,
    playerIndex: room.activePlayerIndex,
    slotIndex,
    slotName: SLOTS[slotIndex],
    playerCard: realPlayer,
    isAuto,
    wasMystery
  };

  if (wasMystery) {
    room.lastMysteryReveal = {
      seq: Date.now(),
      playerName: active.name,
      playerIndex: room.activePlayerIndex,
      slotIndex,
      slotName: SLOTS[slotIndex],
      revealedPlayer: realPlayer
    };
  } else if (realPlayer.isDummy && realPlayer.isTrap) {
    room.lastDummyReveal = {
      seq: Date.now(),
      playerName: active.name,
      playerIndex: room.activePlayerIndex,
      slotIndex,
      slotName: SLOTS[slotIndex],
      revealedPlayer: realPlayer
    };
  }

  advanceDraftTurn(io, room);
  return { ok: true };
}

export function singlePass(io, room, socketId, cardId) {
  if (room.status !== 'DRAFTING') return { error: 'Not in drafting phase.' };
  const active = room.players[room.activePlayerIndex];
  if (!active || active.id !== socketId) return { error: 'Not your turn.' };
  if (active.resigned) return { error: 'You have resigned.' };
  if (active.singlePassesLeft <= 0) return { error: 'No Single Passes remaining.' };
  if (room.vetoedCardIds.includes(cardId)) return { error: 'Cannot swap a held card.' };

  const idx = room.currentOfferedCards.findIndex((c) => c.id === cardId);
  if (idx === -1) return { error: 'Card not found.' };

  const oldEntry = room.currentOfferedCards[idx];
  const oldReal = getRealCard(room, cardId);
  const currentRealCards = room.currentOfferedCards
    .map((c) => (c.isMystery ? room.mysteryCardReal : c))
    .filter(Boolean);

  if (oldReal) {
    room.turnExcludedIds.push(oldReal.id);
    room.turnExcludedNames.push(oldReal.name);
  }
  const excludedIds = new Set([
    ...room.turnExcludedIds,
    ...currentRealCards.map((c) => c.id)
  ]);
  const excludedNames = new Set([
    ...room.turnExcludedNames,
    ...currentRealCards.map((c) => c.name)
  ]);

  const currentRaresInDeal = room.currentOfferedCards.filter(
    (c, i) => i !== idx && !c.isMystery && c.cardType === 'rare'
  ).length;
  const squadAtRareCap = countSquadRares(active) >= MAX_RARE_PER_SQUAD;

  let replacementIdx = room.deck.findIndex((p) => {
    if (excludedIds.has(p.id) || excludedNames.has(p.name)) return false;
    if (p.cardType === 'rare' && (squadAtRareCap || currentRaresInDeal >= MAX_RARE_PER_DEAL)) {
      return false;
    }
    return true;
  });
  if (replacementIdx === -1) {
    replacementIdx = room.deck.findIndex(
      (p) => !excludedIds.has(p.id) && !excludedNames.has(p.name)
    );
  }
  if (replacementIdx === -1) {
    replacementIdx = room.deck.findIndex((p) => !excludedIds.has(p.id));
  }
  if (replacementIdx === -1) {
    return { error: 'No fresh players left in the deck to swap.' };
  }

  const [rawNewCard] = room.deck.splice(replacementIdx, 1);
  const newCard = maybeApplyDummyTrap(room, rawNewCard);
  returnCardToDeck(room, oldEntry);
  room.currentOfferedCards[idx] = newCard;
  active.singlePassesLeft -= 1;

  const turnMs = getTurnDurationMs(room);
  const remaining = Math.max(0, room.timerEndsAt - Date.now());
  const nextRemaining = Math.min(turnMs, remaining + PASS_TIME_BONUS_MS);
  room.timerEndsAt = Date.now() + nextRemaining;
  scheduleRoomTimer(room.roomCode, nextRemaining + 150, () => handleTurnTimeout(io, room));

  emitRoomState(io, room);
  return { ok: true };
}

export function triplePass(io, room, socketId) {
  if (room.status !== 'DRAFTING') return { error: 'Not in drafting phase.' };
  const active = room.players[room.activePlayerIndex];
  if (!active || active.id !== socketId) return { error: 'Not your turn.' };
  if (active.resigned) return { error: 'You have resigned.' };
  if (active.triplePassesLeft <= 0) return { error: 'No Reroll Passes remaining.' };
  if (room.deck.length < 3) return { error: 'Not enough players left in deck for Reroll Pass.' };

  const oldCards = [...room.currentOfferedCards];
  const oldReals = oldCards
    .map((c) => (c.isMystery ? room.mysteryCardReal : c))
    .filter(Boolean);
  const oldRealIds = oldReals.map((c) => c.id);
  const oldRealNames = oldReals.map((c) => c.name);

  for (const c of oldCards) {
    returnCardToDeck(room, c);
  }
  room.deck = shuffle(room.deck);

  // Temporarily avoid Mystery mask on Reroll Pass
  const savedRound = room.round;
  room.round = -1;
  dealThreeCards(room, oldRealIds, oldRealNames);
  room.round = savedRound;

  active.triplePassesLeft -= 1;

  const turnMs = getTurnDurationMs(room);
  const remaining = Math.max(0, room.timerEndsAt - Date.now());
  const nextRemaining = Math.min(turnMs, remaining + PASS_TIME_BONUS_MS);
  room.timerEndsAt = Date.now() + nextRemaining;
  scheduleRoomTimer(room.roomCode, nextRemaining + 150, () => handleTurnTimeout(io, room));

  emitRoomState(io, room);
  return { ok: true };
}

export function vetoCard(io, room, socketId, cardId) {
  if (room.status !== 'DRAFTING') return { error: 'Not in drafting phase.' };
  if (!room.settings.enableVeto) return { error: 'Hold token is disabled.' };

  const active = room.players[room.activePlayerIndex];
  if (!active) return { error: 'No active turn.' };
  if (active.id === socketId) return { error: 'You can only Hold on an opponent’s turn.' };

  const opponent = room.players.find((p) => p.id === socketId);
  if (!opponent) return { error: 'Player not found.' };
  if (opponent.resigned) return { error: 'Resigned players cannot use Hold.' };
  if (!opponent.vetoAvailable) return { error: 'You already used your Hold Token.' };
  if (room.vetoedCardIds.length >= 1) return { error: 'A card is already held this turn.' };

  const exists = room.currentOfferedCards.some((c) => c.id === cardId);
  if (!exists) return { error: 'Card not found on current turn.' };

  room.vetoedCardIds.push(cardId);
  opponent.vetoAvailable = false;

  emitRoomState(io, room);
  return { ok: true, vetoedBy: opponent.name };
}

function beginTacticalPhase(io, room) {
  room.status = 'TACTICAL';
  room.currentOfferedCards = [];
  room.vetoedCardIds = [];
  room.timerEndsAt = Date.now() + TACTICAL_DURATION_MS;
  for (const p of room.players) {
    p.preSwapRoster = [...p.roster];
    p.swapUsed = false;
    p.tacticalDone = false;
    p.captainIndex = null;
    p.viceCaptainIndex = null;
  }
  emitRoomState(io, room);

  scheduleRoomTimer(room.roomCode, TACTICAL_DURATION_MS + 200, () => {
    finalizeTacticalPhase(io, room);
  });
}

function applyTacticalPayload(room, player, payload = {}) {
  const { swapA, swapB, captainIndex, viceCaptainIndex } = payload;
  const hasSwapKeys = Object.prototype.hasOwnProperty.call(payload, 'swapA') ||
    Object.prototype.hasOwnProperty.call(payload, 'swapB');

  // Recompute roster deterministically from preSwapRoster so staging + undo + resubmit always stay accurate
  if (hasSwapKeys && player.preSwapRoster) {
    if (!room.settings.enableSwap) {
      player.roster = [...player.preSwapRoster];
      player.swapUsed = false;
    } else if (
      Number.isInteger(swapA) &&
      Number.isInteger(swapB) &&
      swapA >= 0 &&
      swapA <= 10 &&
      swapB >= 0 &&
      swapB <= 10 &&
      swapA !== swapB
    ) {
      const next = [...player.preSwapRoster];
      const temp = next[swapA];
      next[swapA] = next[swapB];
      next[swapB] = temp;
      player.roster = next;
      player.swapUsed = true;
    } else {
      player.roster = [...player.preSwapRoster];
      player.swapUsed = false;
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'captainIndex')) {
    if (Number.isInteger(captainIndex) && captainIndex >= 0 && captainIndex <= 10) {
      player.captainIndex = captainIndex;
    } else if (captainIndex === null) {
      player.captainIndex = null;
    }
  }

  if (Object.prototype.hasOwnProperty.call(payload, 'viceCaptainIndex')) {
    if (
      Number.isInteger(viceCaptainIndex) &&
      viceCaptainIndex >= 0 &&
      viceCaptainIndex <= 10 &&
      viceCaptainIndex !== player.captainIndex
    ) {
      player.viceCaptainIndex = viceCaptainIndex;
    } else if (viceCaptainIndex === null) {
      player.viceCaptainIndex = null;
    }
  }
}

// Live-saves staged swap / C / VC on the server so timer expiry never loses player selections.
// Emits only to the acting player to keep tactics hidden from opponents until Showdown.
export function stageTactical(io, room, socketId, payload = {}) {
  if (room.status !== 'TACTICAL') return { error: 'Not in tactical phase.' };
  const player = room.players.find((p) => p.id === socketId);
  if (!player) return { error: 'Player not found.' };
  if (player.tacticalDone || player.resigned) return { error: 'Tactics already locked.' };

  if (
    !room.settings.enableSwap &&
    Number.isInteger(payload.swapA) &&
    Number.isInteger(payload.swapB)
  ) {
    return { error: 'Swapping is disabled for this match.' };
  }

  applyTacticalPayload(room, player, payload);

  if (player.connected && player.id) {
    io.to(player.id).emit('room_state', getSanitizedRoom(room, player.sessionToken));
  }
  return { ok: true, swapUsed: player.swapUsed };
}

export function submitTactical(io, room, socketId, payload = {}) {
  if (room.status !== 'TACTICAL') return { error: 'Not in tactical phase.' };
  const player = room.players.find((p) => p.id === socketId);
  if (!player) return { error: 'Player not found.' };
  if (player.tacticalDone || player.resigned) return { ok: true };

  applyTacticalPayload(room, player, payload);

  player.tacticalDone = true;
  emitRoomState(io, room);

  if (room.players.every((p) => p.tacticalDone || p.resigned)) {
    finalizeTacticalPhase(io, room);
  }
  return { ok: true };
}

function finalizeTacticalPhase(io, room) {
  if (room.status !== 'TACTICAL') return;
  clearRoomTimer(room.roomCode);

  const isWorstXI = room.settings.gameMode === 'Worst XI';
  for (const p of room.players) {
    if (!p.resigned) {
      // Defensive XI validation: pad any null/missing slot with an empty Dummy card (rating 0)
      for (let i = 0; i < 11; i++) {
        if (!p.roster[i]) {
          p.roster[i] = createEmptyDummyCard(i, room.settings.gameMode);
        }
      }
      const scores = p.roster.map((card, idx) => ({
        idx,
        isDummy: Boolean(card?.isDummy),
        score: calculateSlotBreakdown({
          player: card,
          targetSlot: SLOTS[idx],
          isWorstXI,
          roster: p.roster
        }).adjustedBeforeCaptain
      }));
      scores.sort((a, b) => {
        if (a.isDummy !== b.isDummy) return a.isDummy ? 1 : -1;
        return isWorstXI ? a.score - b.score : b.score - a.score;
      });
      if (p.captainIndex === null) p.captainIndex = scores[0]?.idx ?? 0;
      if (p.viceCaptainIndex === null || p.viceCaptainIndex === p.captainIndex) {
        p.viceCaptainIndex = scores.find((s) => s.idx !== p.captainIndex)?.idx ?? 1;
      }
    }
    p.tacticalDone = true;
    p.preSwapRoster = null;
    p.momentumBank = 0;
  }

  room.status = 'REVEAL';
  room.revealState = {
    currentSlotIndex: -1,
    slotResults: [],
    activeMatchup: null,
    wins: room.players.map(() => 0),
    totals: room.players.map(() => 0),
    phase: 'INTRO'
  };
  emitRoomState(io, room);

  scheduleRoomTimer(room.roomCode, 1200, () => {
    revealNextSlot(io, room, 0);
  });
}

function buildEffectiveScores(m, isWorstXI) {
  return m.baseScore.map((base, idx) => {
    const boost = m.boosts[idx] || 0;
    const score = isWorstXI ? Math.max(0, base - boost) : base + boost;
    return Math.round(score);
  });
}

function evaluateSlotRanking(scores, players, isWorstXI) {
  const activeEntries = players
    .map((p, idx) => ({ idx, score: scores[idx], resigned: Boolean(p.resigned) }))
    .filter((e) => !e.resigned);

  if (activeEntries.length === 0) {
    return {
      winnerIndex: -1,
      tiedWinnerIndices: [],
      winningScore: 0,
      runnerUpScore: 0,
      margin: 0
    };
  }

  activeEntries.sort((a, b) => (isWorstXI ? a.score - b.score : b.score - a.score));
  const bestScore = activeEntries[0].score;
  const tied = activeEntries.filter((e) => e.score === bestScore).map((e) => e.idx);
  const nextEntry = activeEntries.find((e) => e.score !== bestScore);
  const runnerUpScore = nextEntry ? nextEntry.score : bestScore;
  const margin = Math.abs(bestScore - runnerUpScore);

  return {
    winnerIndex: tied.length === 1 ? tied[0] : -1,
    tiedWinnerIndices: tied,
    winningScore: bestScore,
    runnerUpScore,
    margin,
    rankedActive: activeEntries
  };
}

function computeStandings(players, wins, totals, isWorstXI) {
  const entries = players.map((p, idx) => ({
    playerIndex: idx,
    name: p.name,
    wins: wins[idx] || 0,
    total: totals[idx] || 0,
    momentumBank: p.momentumBank || 0,
    resigned: Boolean(p.resigned)
  }));

  entries.sort((a, b) => {
    if (a.resigned !== b.resigned) return a.resigned ? 1 : -1;
    if (b.wins !== a.wins) return b.wins - a.wins;
    if (a.total !== b.total) {
      return isWorstXI ? a.total - b.total : b.total - a.total;
    }
    return a.playerIndex - b.playerIndex;
  });

  return entries;
}

function computeWinProbabilities(revealState, players, isWorstXI) {
  const n = players.length;
  if (n === 0) return [];
  const slotsDone = revealState.slotResults.length;
  const remaining = 11 - slotsDone;
  const scale = Math.max(0.85, Math.sqrt(remaining + 1) * 0.7);

  const weights = players.map((p, idx) => {
    if (p.resigned) return 0;
    const w = revealState.wins[idx] || 0;
    const t = revealState.totals[idx] || 0;
    const normTotal = isWorstXI ? -t / 500 : t / 500;
    return w * 1.15 + normTotal;
  });

  const activeWeights = weights.filter((_, i) => !players[i].resigned);
  if (activeWeights.length === 0) return players.map(() => 0);

  const maxW = Math.max(...activeWeights);
  const exps = weights.map((val, i) => (players[i].resigned ? 0 : Math.exp((val - maxW) / scale)));
  const sum = exps.reduce((a, b) => a + b, 0) || 1;

  return exps.map((e, i) => {
    if (players[i].resigned) return 0;
    return Math.round((e / sum) * 100);
  });
}

function computeWinProbabilityP0(probs) {
  if (!probs || probs.length === 0) return 50;
  return Math.max(4, Math.min(96, probs[0] ?? 50));
}

export function getSanitizedRevealPayload(room) {
  if (!room.revealState) return null;
  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const winProbabilities = computeWinProbabilities(room.revealState, room.players, isWorstXI);
  return {
    phase: room.revealState.phase,
    playerCount: room.players.length,
    currentSlotIndex: room.revealState.currentSlotIndex,
    slotName: SLOTS[room.revealState.currentSlotIndex] || null,
    activeMatchup: room.revealState.activeMatchup,
    slotResults: room.revealState.slotResults,
    wins: room.revealState.wins,
    totals: room.revealState.totals,
    momentumBanks: room.players.map((p) => p.momentumBank),
    standings: computeStandings(room.players, room.revealState.wins, room.revealState.totals, isWorstXI),
    winProbabilities,
    winProbabilityP0: computeWinProbabilityP0(winProbabilities),
    timerEndsAt: room.revealState.timerEndsAt || 0,
    isWorstXI,
    awards: room.revealState.awards || null,
    overallWinnerIndex: room.revealState.overallWinnerIndex ?? null,
    resignedByIndex: room.revealState.resignedByIndex ?? null,
    resignedByName: room.revealState.resignedByName || null
  };
}

function emitRevealUpdate(io, room) {
  const payload = getSanitizedRevealPayload(room);
  if (payload) {
    io.to(room.roomCode).emit('reveal_update', payload);
  }
}

function revealNextSlot(io, room, slotIndex) {
  if (room.status !== 'REVEAL') return;
  if (slotIndex >= 11) {
    finishShowdown(io, room);
    return;
  }

  const slotName = SLOTS[slotIndex];
  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const cards = room.players.map((p) => p.roster[slotIndex]);
  const breakdowns = room.players.map((p) =>
    calculateSlotBreakdown({
      player: p.roster[slotIndex],
      targetSlot: slotName,
      isCaptain: p.captainIndex === slotIndex,
      isViceCaptain: p.viceCaptainIndex === slotIndex,
      isWorstXI,
      roster: p.roster
    })
  );

  const marqueeCount = room.players.filter(
    (p, idx) => !p.resigned && breakdowns[idx].adjustedBeforeCaptain >= 900
  ).length;
  const isMarqueeClash = marqueeCount >= 2;

  const quips = room.players.map((p, idx) =>
    p.resigned ? null : getOutOfPositionQuip(cards[idx], slotName, breakdowns[idx].fitType)
  );
  const baseScore = breakdowns.map((b, idx) => (room.players[idx].resigned ? 0 : b.finalScore));

  room.revealState.currentSlotIndex = slotIndex;
  room.revealState.phase = 'BASE_REVEAL';
  room.revealState.timerEndsAt = 0;
  room.revealState.activeMatchup = {
    slotIndex,
    slotName,
    cards,
    breakdowns,
    isCaptain: room.players.map((p) => p.captainIndex === slotIndex),
    isViceCaptain: room.players.map((p) => p.viceCaptainIndex === slotIndex),
    resigned: room.players.map((p) => Boolean(p.resigned)),
    baseScore,
    boosts: room.players.map(() => 0),
    finalScore: [...baseScore],
    isMarqueeClash,
    quips,
    eligibleBoosterIndex: null,
    previousLeaderIndex: null,
    counterUsed: false,
    stolenByIndex: null,
    momentumEarned: room.players.map(() => 0),
    tiedWinnerIndices: []
  };

  emitRevealUpdate(io, room);

  scheduleRoomTimer(room.roomCode, BASE_REVEAL_DELAY_MS, () => {
    evaluateClutchWindow(io, room);
  });
}

function evaluateClutchWindow(io, room) {
  if (room.status !== 'REVEAL' || !room.revealState.activeMatchup) return;
  const m = room.revealState.activeMatchup;
  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const scores = buildEffectiveScores(m, isWorstXI);
  m.finalScore = scores;

  const ranking = evaluateSlotRanking(scores, room.players, isWorstXI);
  const rankedActive = ranking.rankedActive || [];

  // Open 6s Clutch Window for the closest trailing active player with >= 30 clutch points
  const eligible = rankedActive.find((entry) => {
    if (ranking.winnerIndex !== -1 && entry.idx === ranking.winnerIndex) return false;
    const p = room.players[entry.idx];
    return (
      !p.resigned &&
      p.momentumBank >= MIN_BOOST_AMOUNT &&
      (m.boosts[entry.idx] || 0) + MIN_BOOST_AMOUNT <= MAX_BOOST_PER_SLOT
    );
  });

  if (eligible) {
    room.revealState.phase = 'CLUTCH';
    m.eligibleBoosterIndex = eligible.idx;
    m.previousLeaderIndex = ranking.winnerIndex;
    room.revealState.timerEndsAt = Date.now() + CLUTCH_DURATION_MS;
    emitRevealUpdate(io, room);

    scheduleRoomTimer(room.roomCode, CLUTCH_DURATION_MS + 150, () => {
      finalizeSlotMatchup(io, room);
    });
    return;
  }

  finalizeSlotMatchup(io, room);
}

export function spendMomentum(io, room, socketId, slotIndex, amount) {
  if (room.status !== 'REVEAL' || !room.revealState?.activeMatchup) {
    return { error: 'No active Clutch Window.' };
  }
  const phase = room.revealState.phase;
  if (phase !== 'CLUTCH' && phase !== 'COUNTER') {
    return { error: 'Boost window is closed.' };
  }

  const m = room.revealState.activeMatchup;
  if (slotIndex !== m.slotIndex) {
    return { error: 'Slot mismatch.' };
  }

  const playerIdx = room.players.findIndex((p) => p.id === socketId);
  if (playerIdx === -1 || playerIdx !== m.eligibleBoosterIndex) {
    return { error: 'Not your boost window.' };
  }

  const player = room.players[playerIdx];
  const requested = Math.round(Number(amount));
  if (requested === 0) {
    clearRoomTimer(room.roomCode);
    finalizeSlotMatchup(io, room);
    return { ok: true, skipped: true };
  }
  if (!ALLOWED_BOOST_AMOUNTS.includes(requested)) {
    return { error: 'Boost must be exactly 30, 50, 100, or 150 points.' };
  }

  const remainingCap = MAX_BOOST_PER_SLOT - (m.boosts[playerIdx] || 0);
  if (
    player.momentumBank < MIN_BOOST_AMOUNT ||
    player.momentumBank < requested ||
    requested > remainingCap
  ) {
    return { error: `Need at least ${requested} Clutch Points to boost.` };
  }

  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const prevScores = buildEffectiveScores(m, isWorstXI);
  const prevRank = evaluateSlotRanking(prevScores, room.players, isWorstXI);

  player.momentumBank -= requested;
  m.boosts[playerIdx] = (m.boosts[playerIdx] || 0) + requested;

  const newScores = buildEffectiveScores(m, isWorstXI);
  m.finalScore = newScores;
  const newRank = evaluateSlotRanking(newScores, room.players, isWorstXI);

  const flippedLead = newRank.winnerIndex === playerIdx && prevRank.winnerIndex !== playerIdx;
  if (flippedLead) {
    m.stolenByIndex = playerIdx;
  }

  // Give the displaced previous leader 1 quick 5s counter-boost chance if eligible
  const prevLeaderIdx = prevRank.winnerIndex;
  if (
    phase === 'CLUTCH' &&
    flippedLead &&
    !m.counterUsed &&
    prevLeaderIdx !== -1 &&
    prevLeaderIdx !== playerIdx &&
    !room.players[prevLeaderIdx].resigned &&
    room.players[prevLeaderIdx].momentumBank >= MIN_BOOST_AMOUNT &&
    (m.boosts[prevLeaderIdx] || 0) + MIN_BOOST_AMOUNT <= MAX_BOOST_PER_SLOT
  ) {
    m.counterUsed = true;
    m.eligibleBoosterIndex = prevLeaderIdx;
    room.revealState.phase = 'COUNTER';
    room.revealState.timerEndsAt = Date.now() + COUNTER_DURATION_MS;
    emitRevealUpdate(io, room);

    scheduleRoomTimer(room.roomCode, COUNTER_DURATION_MS + 150, () => {
      finalizeSlotMatchup(io, room);
    });
    return { ok: true, spend: requested, counterOpened: true };
  }

  clearRoomTimer(room.roomCode);
  finalizeSlotMatchup(io, room);
  return { ok: true, spend: requested };
}

function finalizeSlotMatchup(io, room) {
  if (room.status !== 'REVEAL' || !room.revealState.activeMatchup) return;
  const m = room.revealState.activeMatchup;
  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const scores = buildEffectiveScores(m, isWorstXI);
  m.finalScore = scores;

  const ranking = evaluateSlotRanking(scores, room.players, isWorstXI);
  m.winnerIndex = ranking.winnerIndex;
  m.tiedWinnerIndices = ranking.tiedWinnerIndices;
  m.margin = ranking.margin;
  m.eligibleBoosterIndex = null;
  m.momentumEarned = room.players.map(() => 0);

  if (ranking.winnerIndex !== -1) {
    room.revealState.wins[ranking.winnerIndex] += 1;
    const earned = calculateMomentumEarned(ranking.winningScore, ranking.runnerUpScore);
    if (earned > 0) {
      room.players[ranking.winnerIndex].momentumBank += earned;
      m.momentumEarned[ranking.winnerIndex] = earned;
    }
  }

  for (let i = 0; i < room.players.length; i++) {
    if (!room.players[i].resigned) {
      room.revealState.totals[i] += scores[i];
    }
  }

  room.revealState.slotResults.push({
    ...m,
    boosts: [...m.boosts],
    finalScore: [...m.finalScore],
    momentumEarned: [...m.momentumEarned]
  });
  room.revealState.phase = 'SLOT_RESULT';
  room.revealState.timerEndsAt = 0;

  emitRevealUpdate(io, room);

  scheduleRoomTimer(room.roomCode, POST_SLOT_PAUSE_MS, () => {
    revealNextSlot(io, room, m.slotIndex + 1);
  });
}

function computeAwards(room) {
  const results = room.revealState.slotResults || [];
  let biggestSteal = null;
  let heartbreaker = null;
  let worstPanicPick = null;

  for (const r of results) {
    // Biggest Steal (boost flip)
    if (r.stolenByIndex !== null && r.winnerIndex === r.stolenByIndex && room.players[r.stolenByIndex]) {
      const boostUsed = r.boosts[r.stolenByIndex];
      if (!biggestSteal || boostUsed > biggestSteal.boostUsed) {
        biggestSteal = {
          slotName: r.slotName,
          ownerName: room.players[r.stolenByIndex].name,
          playerName: r.cards[r.stolenByIndex]?.name || 'Unknown',
          boostUsed,
          finalScore: r.finalScore[r.stolenByIndex]
        };
      }
    }

    // Heartbreaker (closest runner-up loss < 15 pts)
    if (r.winnerIndex !== -1 && r.margin < 15 && r.margin > 0) {
      const isWorstXI = room.settings.gameMode === 'Worst XI';
      const candidates = room.players
        .map((p, idx) => ({ idx, score: r.finalScore[idx], resigned: Boolean(p.resigned) }))
        .filter((e) => !e.resigned && e.idx !== r.winnerIndex)
        .sort((a, b) => (isWorstXI ? a.score - b.score : b.score - a.score));
      const runner = candidates[0];
      if (runner && (!heartbreaker || r.margin < heartbreaker.margin)) {
        heartbreaker = {
          slotName: r.slotName,
          loserName: room.players[runner.idx].name,
          cardName: r.cards[runner.idx]?.name || 'Unknown',
          margin: r.margin
        };
      }
    }

    // Worst Panic Pick (exclude Dummy cards from real-player leaderboards/awards)
    for (let i = 0; i < room.players.length; i++) {
      if (r.resigned?.[i] || !r.cards[i] || r.cards[i].isDummy) continue;
      const score = r.baseScore[i];
      if (!worstPanicPick || score < worstPanicPick.score) {
        worstPanicPick = {
          slotName: r.slotName,
          ownerName: room.players[i].name,
          cardName: r.cards[i]?.name || 'Unknown',
          score
        };
      }
    }
  }

  return { biggestSteal, heartbreaker, worstPanicPick };
}

function finishShowdown(io, room) {
  clearRoomTimer(room.roomCode);
  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const standings = computeStandings(room.players, room.revealState.wins, room.revealState.totals, isWorstXI);
  const activeStandings = standings.filter((s) => !s.resigned);

  let overallWinnerIndex = -1;
  if (activeStandings.length === 1) {
    overallWinnerIndex = activeStandings[0].playerIndex;
  } else if (activeStandings.length >= 2) {
    const first = activeStandings[0];
    const second = activeStandings[1];
    if (first.wins !== second.wins || first.total !== second.total) {
      overallWinnerIndex = first.playerIndex;
    }
  }

  room.revealState.overallWinnerIndex = overallWinnerIndex;
  room.revealState.awards = computeAwards(room);
  room.revealState.phase = 'FINISHED';
  room.status = 'RESULTS';

  emitRoomState(io, room);
  emitRevealUpdate(io, room);
}

export function resignMatch(io, room, socketId) {
  if (room.status === 'RESULTS') return { error: 'Match already finished.' };
  const playerIdx = room.players.findIndex((p) => p.id === socketId);
  if (playerIdx === -1) return { error: 'Player not found.' };

  if (room.status === 'LOBBY') {
    const leavingPlayer = room.players[playerIdx];
    room.players.splice(playerIdx, 1);
    if (room.players.length === 0) {
      rooms.delete(room.roomCode);
      return { ok: true, leftLobby: true, playerName: leavingPlayer.name };
    }
    if (room.hostId === socketId) {
      room.hostId = room.players[0].id;
    }
    emitRoomState(io, room);
    return { ok: true, leftLobby: true, playerName: leavingPlayer.name };
  }

  const resigning = room.players[playerIdx];
  if (resigning.resigned) return { ok: true, alreadyResigned: true };

  resigning.resigned = true;
  resigning.tacticalDone = true;

  // Reassign host if needed
  if (room.hostId === socketId) {
    const nextHost = room.players.find((p) => !p.resigned && p.connected) || room.players.find((p) => !p.resigned);
    if (nextHost) room.hostId = nextHost.id;
  }

  const remainingActive = room.players.filter((p) => !p.resigned);

  // If 1 or 0 active players remain, immediately end the match
  if (remainingActive.length <= 1) {
    clearRoomTimer(room.roomCode);
    const winnerIdx = remainingActive.length === 1 ? room.players.indexOf(remainingActive[0]) : -1;

    if (!room.revealState) {
      room.revealState = {
        currentSlotIndex: -1,
        slotResults: [],
        activeMatchup: null,
        wins: room.players.map(() => 0),
        totals: room.players.map(() => 0),
        phase: 'FINISHED'
      };
    }

    room.revealState.phase = 'FINISHED';
    room.revealState.timerEndsAt = 0;
    room.revealState.overallWinnerIndex = winnerIdx;
    room.revealState.resignedByIndex = playerIdx;
    room.revealState.resignedByName = resigning.name;
    room.revealState.awards = computeAwards(room);
    room.status = 'RESULTS';

    emitRoomState(io, room);
    emitRevealUpdate(io, room);

    return {
      ok: true,
      matchEnded: true,
      resignedBy: resigning.name,
      winnerName: winnerIdx !== -1 ? room.players[winnerIdx]?.name : null
    };
  }

  // Match continues for remaining 2-5 active managers
  if (room.status === 'DRAFTING' && room.activePlayerIndex === playerIdx) {
    clearRoomTimer(room.roomCode);
    for (const c of room.currentOfferedCards) {
      returnCardToDeck(room, c);
    }
    room.currentOfferedCards = [];
    advanceDraftTurn(io, room);
  } else if (room.status === 'TACTICAL' && room.players.every((p) => p.tacticalDone || p.resigned)) {
    finalizeTacticalPhase(io, room);
  } else if (
    room.status === 'REVEAL' &&
    room.revealState?.activeMatchup?.eligibleBoosterIndex === playerIdx
  ) {
    clearRoomTimer(room.roomCode);
    finalizeSlotMatchup(io, room);
  } else {
    emitRoomState(io, room);
    if (room.status === 'REVEAL') emitRevealUpdate(io, room);
  }

  return {
    ok: true,
    matchEnded: false,
    resignedBy: resigning.name,
    winnerName: null
  };
}

export function rematchRoom(io, room) {
  clearRoomTimer(room.roomCode);
  room.status = 'LOBBY';
  room.round = 1;
  room.activePlayerIndex = 0;
  room.timerEndsAt = 0;
  room.currentOfferedCards = [];
  room.vetoedCardIds = [];
  room.turnExcludedIds = [];
  room.turnExcludedNames = [];
  room.mysteryCardReal = null;
  room.mysteryCardPublicId = null;
  room.lastMysteryReveal = null;
  room.lastDummyReveal = null;
  room.lastPickEvent = null;
  room.deck = [];
  room.modeBasePool = [];
  room.dummyTrapByName = new Map();
  room.trapSeq = 0;
  room.revealState = null;

  for (const p of room.players) {
    p.roster = new Array(11).fill(null);
    p.singlePassesLeft = room.settings.singlePasses;
    p.triplePassesLeft = room.settings.triplePasses;
    p.vetoAvailable = room.settings.enableVeto;
    p.momentumBank = 0;
    p.tacticalDone = false;
    p.swapUsed = false;
    p.preSwapRoster = null;
    p.captainIndex = null;
    p.viceCaptainIndex = null;
    p.resigned = false;
  }

  emitRoomState(io, room);
}

export function findRoomBySocketId(socketId) {
  for (const room of rooms.values()) {
    if (room.players.some((p) => p.id === socketId)) {
      return room;
    }
  }
  return null;
}

export function markDisconnected(io, socketId) {
  const room = findRoomBySocketId(socketId);
  if (!room) return;
  const player = room.players.find((p) => p.id === socketId);
  if (player) {
    player.connected = false;
    emitRoomState(io, room);
  }
}
