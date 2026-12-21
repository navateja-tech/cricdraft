import crypto from 'crypto';
import { PLAYERS } from './players.js';
import {
  SLOTS,
  calculateSlotBreakdown,
  calculateMomentumEarned,
  getOutOfPositionQuip
} from './ratingEngine.js';

const TURN_DURATION_MS = 25000;
const TACTICAL_DURATION_MS = 15000;
const PASS_TIME_BONUS_MS = 5000;
const CLUTCH_DURATION_MS = 6000;
const COUNTER_DURATION_MS = 5000;
const BASE_REVEAL_DELAY_MS = 1700;
const POST_SLOT_PAUSE_MS = 1900;
const MIN_BOOST_AMOUNT = 50;
const ALLOWED_BOOST_AMOUNTS = [50, 100];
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

function buildDeck(gameMode) {
  let pool = PLAYERS;
  if (gameMode === 'Modern Stars') {
    pool = PLAYERS.filter((p) => p.era === 'modern');
  } else if (gameMode === 'Legends') {
    pool = PLAYERS.filter((p) => p.era === 'legend');
  }
  // Ensure deck always has at least 24 cards
  if (pool.length < 24) {
    pool = PLAYERS;
  }
  return shuffle(pool);
}

function sanitizeSettings(raw = {}) {
  const validFormats = ['T20', 'ODI', 'Test'];
  const validPitches = ['Green Seamer', 'Turning Track', 'Batting Highway', 'Bouncy Track'];
  const validModes = ['Classic H2H', 'Modern Stars', 'Legends', 'Worst XI'];

  const singlePasses = Number.isInteger(Number(raw.singlePasses))
    ? Math.max(0, Math.min(5, Number(raw.singlePasses)))
    : 2;
  const triplePasses = Number.isInteger(Number(raw.triplePasses))
    ? Math.max(0, Math.min(3, Number(raw.triplePasses)))
    : 1;

  return {
    format: validFormats.includes(raw.format) ? raw.format : 'T20',
    pitchCondition: validPitches.includes(raw.pitchCondition) ? raw.pitchCondition : 'Batting Highway',
    gameMode: validModes.includes(raw.gameMode) ? raw.gameMode : 'Classic H2H',
    singlePasses,
    triplePasses,
    enableVeto: raw.enableVeto !== undefined ? Boolean(raw.enableVeto) : true,
    enableMysteryRound: raw.enableMysteryRound !== undefined ? Boolean(raw.enableMysteryRound) : true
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
    captainIndex: null,
    viceCaptainIndex: null,
    connected: true
  };
}

// Deal 3 distinct cards balanced across different primary roles whenever possible
function dealThreeCards(room, excludeIds = []) {
  const excluded = new Set(excludeIds);
  const picked = [];
  const usedRoles = new Set();

  // Pass 1: try to pick distinct primary roles excluding excludeIds
  for (let i = room.deck.length - 1; i >= 0 && picked.length < 3; i--) {
    const candidate = room.deck[i];
    if (excluded.has(candidate.id)) continue;
    if (!usedRoles.has(candidate.primaryRole)) {
      picked.push(candidate);
      usedRoles.add(candidate.primaryRole);
      room.deck.splice(i, 1);
    }
  }

  // Pass 2: fill remaining excluding excludeIds
  for (let i = room.deck.length - 1; i >= 0 && picked.length < 3; i--) {
    const candidate = room.deck[i];
    if (excluded.has(candidate.id)) continue;
    picked.push(candidate);
    room.deck.splice(i, 1);
  }

  // Pass 3: absolute fallback if deck was nearly empty
  while (picked.length < 3 && room.deck.length > 0) {
    picked.push(room.deck.pop());
  }

  // Apply Round 6 Mystery Mask server-side
  const isMysteryTurn = room.settings.enableMysteryRound && room.round === 6;
  room.mysteryCardReal = null;
  room.mysteryCardPublicId = null;

  if (isMysteryTurn && picked.length > 0) {
    const maskIdx = Math.floor(Math.random() * picked.length);
    const secretPlayer = picked[maskIdx];
    room.mysteryCardReal = secretPlayer;
    room.mysteryCardPublicId = `mystery-r6-p${room.activePlayerIndex}`;
    // Pure blind Mystery Card: send zero role, tier, country, or rating hints
    picked[maskIdx] = {
      id: room.mysteryCardPublicId,
      isMystery: true
    };
  }

  room.currentOfferedCards = picked;
  room.vetoedCardIds = [];
  room.turnExcludedIds = [];
}

function getRealCard(room, cardId) {
  if (room.mysteryCardPublicId && cardId === room.mysteryCardPublicId) {
    return room.mysteryCardReal;
  }
  return room.currentOfferedCards.find((c) => c.id === cardId && !c.isMystery) || null;
}

function returnCardToDeck(room, cardOrPublic) {
  const real = cardOrPublic.isMystery ? room.mysteryCardReal : cardOrPublic;
  if (real && !room.deck.some((d) => d.id === real.id)) {
    room.deck.push(real);
    room.deck = shuffle(room.deck);
  }
  if (cardOrPublic.isMystery) {
    room.mysteryCardReal = null;
    room.mysteryCardPublicId = null;
  }
}

function stripRatingFields(card) {
  if (!card || card.isMystery) return card;
  const { baseRating, formatModifiers, ...publicCard } = card;
  return publicCard;
}

export function getSanitizedRoom(room, viewerSessionToken = null) {
  const isRevealOrResults = room.status === 'REVEAL' || room.status === 'RESULTS';
  const sanitizeCard = isRevealOrResults ? (c) => c : stripRatingFields;
  return {
    roomCode: room.roomCode,
    status: room.status,
    hostId: room.hostId,
    settings: room.settings,
    round: room.round,
    activePlayerIndex: room.activePlayerIndex,
    timerEndsAt: room.timerEndsAt,
    currentOfferedCards: room.currentOfferedCards.map(sanitizeCard),
    vetoedCardIds: room.vetoedCardIds,
    lastMysteryReveal: room.lastMysteryReveal
      ? {
          ...room.lastMysteryReveal,
          revealedPlayer: sanitizeCard(room.lastMysteryReveal.revealedPlayer)
        }
      : null,
    lastPickEvent: room.lastPickEvent
      ? {
          ...room.lastPickEvent,
          playerCard: sanitizeCard(room.lastPickEvent.playerCard)
        }
      : null,
    players: room.players.map((p) => {
      const isSelf = viewerSessionToken && p.sessionToken === viewerSessionToken;
      return {
        id: p.id,
        name: p.name,
        roster: p.roster.map((c) => (c ? sanitizeCard(c) : null)),
        singlePassesLeft: p.singlePassesLeft,
        triplePassesLeft: p.triplePassesLeft,
        vetoAvailable: p.vetoAvailable,
        momentumBank: p.momentumBank,
        tacticalDone: p.tacticalDone,
        swapUsed: p.swapUsed,
        // Keep C/VC secret from opponent until Reveal/Results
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
    mysteryCardReal: null,
    mysteryCardPublicId: null,
    lastMysteryReveal: null,
    lastPickEvent: null,
    deck: [],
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
  if (room.players.length >= 2) {
    return { error: 'Room is full (2/2 players).' };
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
  if (room.players.length < 2) return { error: 'Need 2 players to start.' };
  if (room.status !== 'LOBBY') return { error: 'Game already started.' };

  room.status = 'DRAFTING';
  room.round = 1;
  room.activePlayerIndex = 0;
  room.lastMysteryReveal = null;
  room.lastPickEvent = null;
  room.deck = buildDeck(room.settings.gameMode);
  room.revealState = null;

  for (const p of room.players) {
    p.roster = new Array(11).fill(null);
    p.singlePassesLeft = room.settings.singlePasses;
    p.triplePassesLeft = room.settings.triplePasses;
    p.vetoAvailable = room.settings.enableVeto;
    p.momentumBank = 0;
    p.tacticalDone = false;
    p.swapUsed = false;
    p.captainIndex = null;
    p.viceCaptainIndex = null;
  }

  beginDraftTurn(io, room);
  return { ok: true };
}

function beginDraftTurn(io, room) {
  dealThreeCards(room);
  room.timerEndsAt = Date.now() + TURN_DURATION_MS;
  emitRoomState(io, room);

  scheduleRoomTimer(room.roomCode, TURN_DURATION_MS + 150, () => {
    handleTurnTimeout(io, room);
  });
}

function handleTurnTimeout(io, room) {
  if (room.status !== 'DRAFTING') return;
  const active = room.players[room.activePlayerIndex];
  if (!active) return;

  // Choose non-vetoed card with highest rating into open slot
  const availableCards = room.currentOfferedCards.filter(
    (c) => !room.vetoedCardIds.includes(c.id)
  );
  const openSlots = active.roster
    .map((p, idx) => (p === null ? idx : -1))
    .filter((idx) => idx !== -1);

  if (availableCards.length === 0 || openSlots.length === 0) return;

  let bestCard = availableCards[0];
  let bestSlot = openSlots[0];
  let bestScore = -1;

  for (const offered of availableCards) {
    const real = getRealCard(room, offered.id);
    if (!real) continue;
    for (const slotIdx of openSlots) {
      const score = calculateSlotBreakdown({
        player: real,
        targetSlot: SLOTS[slotIdx],
        format: room.settings.format,
        pitchCondition: room.settings.pitchCondition,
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
  if (!Number.isInteger(slotIndex) || slotIndex < 0 || slotIndex > 10) {
    return { error: 'Invalid slot.' };
  }
  if (active.roster[slotIndex] !== null) {
    return { error: 'Slot is already filled.' };
  }
  if (room.vetoedCardIds.includes(cardId)) {
    return { error: 'That card has been vetoed!' };
  }

  const offeredEntry = room.currentOfferedCards.find((c) => c.id === cardId);
  if (!offeredEntry) return { error: 'Card not offered.' };

  const realPlayer = getRealCard(room, cardId);
  if (!realPlayer) return { error: 'Invalid card.' };

  const wasMystery = Boolean(offeredEntry.isMystery);

  // Assign card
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
  }

  // Advance turn or move to tactical phase
  const totalPicked = room.players.reduce(
    (sum, p) => sum + p.roster.filter(Boolean).length,
    0
  );
  if (totalPicked >= room.players.length * 11) {
    clearRoomTimer(room.roomCode);
    beginTacticalPhase(io, room);
    return { ok: true };
  }

  // Flip active player; increment round when wrapping back to player 0
  room.activePlayerIndex = (room.activePlayerIndex + 1) % room.players.length;
  if (room.activePlayerIndex === 0) {
    room.round += 1;
  }

  beginDraftTurn(io, room);
  return { ok: true };
}

export function singlePass(io, room, socketId, cardId) {
  if (room.status !== 'DRAFTING') return { error: 'Not in drafting phase.' };
  const active = room.players[room.activePlayerIndex];
  if (!active || active.id !== socketId) return { error: 'Not your turn.' };
  if (active.singlePassesLeft <= 0) return { error: 'No Single Passes remaining.' };
  if (room.vetoedCardIds.includes(cardId)) return { error: 'Cannot swap a vetoed card.' };

  const idx = room.currentOfferedCards.findIndex((c) => c.id === cardId);
  if (idx === -1) return { error: 'Card not found.' };

  const oldEntry = room.currentOfferedCards[idx];
  const oldReal = getRealCard(room, cardId);
  const currentRealIds = room.currentOfferedCards
    .map((c) => (c.isMystery ? room.mysteryCardReal?.id : c.id))
    .filter(Boolean);

  if (oldReal) {
    room.turnExcludedIds.push(oldReal.id);
  }
  const excludedSet = new Set([...room.turnExcludedIds, ...currentRealIds]);

  const replacementIdx = room.deck.findIndex((p) => !excludedSet.has(p.id));
  if (replacementIdx === -1) {
    return { error: 'No fresh players left in the deck to swap.' };
  }

  const [newCard] = room.deck.splice(replacementIdx, 1);
  returnCardToDeck(room, oldEntry);
  room.currentOfferedCards[idx] = newCard;
  active.singlePassesLeft -= 1;

  // Add +5s capped at 25s
  const remaining = Math.max(0, room.timerEndsAt - Date.now());
  const nextRemaining = Math.min(TURN_DURATION_MS, remaining + PASS_TIME_BONUS_MS);
  room.timerEndsAt = Date.now() + nextRemaining;
  scheduleRoomTimer(room.roomCode, nextRemaining + 150, () => handleTurnTimeout(io, room));

  emitRoomState(io, room);
  return { ok: true };
}

export function triplePass(io, room, socketId) {
  if (room.status !== 'DRAFTING') return { error: 'Not in drafting phase.' };
  const active = room.players[room.activePlayerIndex];
  if (!active || active.id !== socketId) return { error: 'Not your turn.' };
  if (active.triplePassesLeft <= 0) return { error: 'No Triple Passes remaining.' };
  if (room.deck.length < 3) return { error: 'Not enough players left in deck for Triple Pass.' };

  const oldCards = [...room.currentOfferedCards];
  const oldRealIds = oldCards
    .map((c) => (c.isMystery ? room.mysteryCardReal?.id : c.id))
    .filter(Boolean);

  // Return old cards to deck first, then deal excluding oldRealIds
  for (const c of oldCards) {
    returnCardToDeck(room, c);
  }
  room.deck = shuffle(room.deck);

  // Temporarily avoid Mystery mask on Triple Pass reroll
  const savedRound = room.round;
  room.round = -1;
  dealThreeCards(room, oldRealIds);
  room.round = savedRound;

  active.triplePassesLeft -= 1;

  const remaining = Math.max(0, room.timerEndsAt - Date.now());
  const nextRemaining = Math.min(TURN_DURATION_MS, remaining + PASS_TIME_BONUS_MS);
  room.timerEndsAt = Date.now() + nextRemaining;
  scheduleRoomTimer(room.roomCode, nextRemaining + 150, () => handleTurnTimeout(io, room));

  emitRoomState(io, room);
  return { ok: true };
}

export function vetoCard(io, room, socketId, cardId) {
  if (room.status !== 'DRAFTING') return { error: 'Not in drafting phase.' };
  if (!room.settings.enableVeto) return { error: 'Veto token is disabled.' };

  const active = room.players[room.activePlayerIndex];
  if (!active) return { error: 'No active turn.' };
  if (active.id === socketId) return { error: 'You can only veto on your opponent’s turn.' };

  const opponent = room.players.find((p) => p.id === socketId);
  if (!opponent) return { error: 'Player not found.' };
  if (!opponent.vetoAvailable) return { error: 'You already used your Veto Token.' };
  if (room.vetoedCardIds.length >= 1) return { error: 'A card is already vetoed this turn.' };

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
  emitRoomState(io, room);

  scheduleRoomTimer(room.roomCode, TACTICAL_DURATION_MS + 200, () => {
    finalizeTacticalPhase(io, room);
  });
}

export function submitTactical(io, room, socketId, payload = {}) {
  if (room.status !== 'TACTICAL') return { error: 'Not in tactical phase.' };
  const player = room.players.find((p) => p.id === socketId);
  if (!player) return { error: 'Player not found.' };
  if (player.tacticalDone) return { ok: true };

  const { swapA, swapB, captainIndex, viceCaptainIndex } = payload;

  if (
    !player.swapUsed &&
    Number.isInteger(swapA) &&
    Number.isInteger(swapB) &&
    swapA >= 0 &&
    swapA <= 10 &&
    swapB >= 0 &&
    swapB <= 10 &&
    swapA !== swapB
  ) {
    const temp = player.roster[swapA];
    player.roster[swapA] = player.roster[swapB];
    player.roster[swapB] = temp;
    player.swapUsed = true;
  }

  if (Number.isInteger(captainIndex) && captainIndex >= 0 && captainIndex <= 10) {
    player.captainIndex = captainIndex;
  }
  if (
    Number.isInteger(viceCaptainIndex) &&
    viceCaptainIndex >= 0 &&
    viceCaptainIndex <= 10 &&
    viceCaptainIndex !== player.captainIndex
  ) {
    player.viceCaptainIndex = viceCaptainIndex;
  }

  player.tacticalDone = true;
  emitRoomState(io, room);

  if (room.players.every((p) => p.tacticalDone)) {
    finalizeTacticalPhase(io, room);
  }
  return { ok: true };
}

function finalizeTacticalPhase(io, room) {
  if (room.status !== 'TACTICAL') return;
  clearRoomTimer(room.roomCode);

  // Auto-assign C and VC if player didn't pick them
  for (const p of room.players) {
    const scores = p.roster.map((card, idx) => ({
      idx,
      score: calculateSlotBreakdown({
        player: card,
        targetSlot: SLOTS[idx],
        format: room.settings.format,
        pitchCondition: room.settings.pitchCondition,
        roster: p.roster
      }).adjustedBeforeCaptain
    }));
    scores.sort((a, b) =>
      room.settings.gameMode === 'Worst XI' ? a.score - b.score : b.score - a.score
    );
    if (p.captainIndex === null) p.captainIndex = scores[0]?.idx ?? 0;
    if (p.viceCaptainIndex === null || p.viceCaptainIndex === p.captainIndex) {
      p.viceCaptainIndex = scores.find((s) => s.idx !== p.captainIndex)?.idx ?? 1;
    }
    p.tacticalDone = true;
    p.momentumBank = 0;
  }

  room.status = 'REVEAL';
  room.revealState = {
    currentSlotIndex: -1,
    slotResults: [],
    activeMatchup: null,
    wins: [0, 0],
    totals: [0, 0],
    phase: 'INTRO'
  };
  emitRoomState(io, room);

  scheduleRoomTimer(room.roomCode, 1200, () => {
    revealNextSlot(io, room, 0);
  });
}

function computeWinProbability(revealState, isWorstXI) {
  const slotsDone = revealState.slotResults.length;
  const remaining = 11 - slotsDone;
  const winDiff = revealState.wins[0] - revealState.wins[1];
  const rawTotalDiff = isWorstXI
    ? revealState.totals[1] - revealState.totals[0]
    : revealState.totals[0] - revealState.totals[1];

  const scoreLead = winDiff * 1.1 + rawTotalDiff / 450;
  const scale = Math.max(0.9, Math.sqrt(remaining + 1) * 0.65);
  const prob0 = 1 / (1 + Math.exp(-scoreLead / scale));
  return Math.round(Math.max(4, Math.min(96, prob0 * 100)));
}

function getSlotWinner(score0, score1, isWorstXI) {
  if (score0 === score1) return -1;
  if (isWorstXI) return score0 < score1 ? 0 : 1;
  return score0 > score1 ? 0 : 1;
}

function buildEffectiveScores(m, isWorstXI) {
  // In normal modes, boost adds to your score; in Worst XI, boost subtracts from your score!
  const s0 = isWorstXI
    ? Math.max(0, m.baseScore[0] - m.boosts[0])
    : m.baseScore[0] + m.boosts[0];
  const s1 = isWorstXI
    ? Math.max(0, m.baseScore[1] - m.boosts[1])
    : m.baseScore[1] + m.boosts[1];
  return [Math.round(s0), Math.round(s1)];
}

export function getSanitizedRevealPayload(room) {
  if (!room.revealState) return null;
  const isWorstXI = room.settings.gameMode === 'Worst XI';
  return {
    phase: room.revealState.phase,
    currentSlotIndex: room.revealState.currentSlotIndex,
    slotName: SLOTS[room.revealState.currentSlotIndex] || null,
    activeMatchup: room.revealState.activeMatchup,
    slotResults: room.revealState.slotResults,
    wins: room.revealState.wins,
    totals: room.revealState.totals,
    momentumBanks: room.players.map((p) => p.momentumBank),
    winProbabilityP0: computeWinProbability(room.revealState, isWorstXI),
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

  const p0 = room.players[0];
  const p1 = room.players[1];
  const slotName = SLOTS[slotIndex];

  const b0 = calculateSlotBreakdown({
    player: p0.roster[slotIndex],
    targetSlot: slotName,
    format: room.settings.format,
    pitchCondition: room.settings.pitchCondition,
    isCaptain: p0.captainIndex === slotIndex,
    isViceCaptain: p0.viceCaptainIndex === slotIndex,
    roster: p0.roster
  });

  const b1 = calculateSlotBreakdown({
    player: p1.roster[slotIndex],
    targetSlot: slotName,
    format: room.settings.format,
    pitchCondition: room.settings.pitchCondition,
    isCaptain: p1.captainIndex === slotIndex,
    isViceCaptain: p1.viceCaptainIndex === slotIndex,
    roster: p1.roster
  });

  const isMarqueeClash = b0.adjustedBeforeCaptain >= 900 && b1.adjustedBeforeCaptain >= 900;
  const quips = [
    getOutOfPositionQuip(p0.roster[slotIndex], slotName, b0.fitType),
    getOutOfPositionQuip(p1.roster[slotIndex], slotName, b1.fitType)
  ];

  room.revealState.currentSlotIndex = slotIndex;
  room.revealState.phase = 'BASE_REVEAL';
  room.revealState.timerEndsAt = 0;
  room.revealState.activeMatchup = {
    slotIndex,
    slotName,
    cards: [p0.roster[slotIndex], p1.roster[slotIndex]],
    breakdowns: [b0, b1],
    isCaptain: [p0.captainIndex === slotIndex, p1.captainIndex === slotIndex],
    isViceCaptain: [p0.viceCaptainIndex === slotIndex, p1.viceCaptainIndex === slotIndex],
    baseScore: [b0.finalScore, b1.finalScore],
    boosts: [0, 0],
    finalScore: [b0.finalScore, b1.finalScore],
    isMarqueeClash,
    quips,
    eligibleBoosterIndex: null,
    counterUsed: false,
    stolenByIndex: null,
    momentumEarned: [0, 0]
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
  const [s0, s1] = buildEffectiveScores(m, isWorstXI);
  m.finalScore = [s0, s1];

  const winner = getSlotWinner(s0, s1, isWorstXI);
  const trailingIdx = winner === 0 ? 1 : winner === 1 ? 0 : -1;

  // Open 6s Clutch Window only if trailing player has at least 50 banked points
  if (
    trailingIdx !== -1 &&
    room.players[trailingIdx].momentumBank >= MIN_BOOST_AMOUNT &&
    m.boosts[trailingIdx] + MIN_BOOST_AMOUNT <= MAX_BOOST_PER_SLOT
  ) {
    room.revealState.phase = 'CLUTCH';
    m.eligibleBoosterIndex = trailingIdx;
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
    return { error: 'Boost must be exactly 50 or 100 points.' };
  }

  const remainingCap = MAX_BOOST_PER_SLOT - m.boosts[playerIdx];
  if (player.momentumBank < MIN_BOOST_AMOUNT || player.momentumBank < requested || requested > remainingCap) {
    return { error: `Need at least ${requested} Momentum Points to boost.` };
  }
  const spend = requested;

  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const prevScores = buildEffectiveScores(m, isWorstXI);
  const prevWinner = getSlotWinner(prevScores[0], prevScores[1], isWorstXI);

  player.momentumBank -= spend;
  m.boosts[playerIdx] += spend;

  const newScores = buildEffectiveScores(m, isWorstXI);
  m.finalScore = newScores;
  const newWinner = getSlotWinner(newScores[0], newScores[1], isWorstXI);

  const flippedLead = newWinner === playerIdx && prevWinner !== playerIdx;
  if (flippedLead) {
    m.stolenByIndex = playerIdx;
  }

  // If trailing player flipped into lead and opponent has bank + counter not yet used, open 5s counter window
  const opponentIdx = playerIdx === 0 ? 1 : 0;
  if (
    phase === 'CLUTCH' &&
    flippedLead &&
    !m.counterUsed &&
    room.players[opponentIdx].momentumBank >= MIN_BOOST_AMOUNT &&
    m.boosts[opponentIdx] + MIN_BOOST_AMOUNT <= MAX_BOOST_PER_SLOT
  ) {
    m.counterUsed = true;
    m.eligibleBoosterIndex = opponentIdx;
    room.revealState.phase = 'COUNTER';
    room.revealState.timerEndsAt = Date.now() + COUNTER_DURATION_MS;
    emitRevealUpdate(io, room);

    scheduleRoomTimer(room.roomCode, COUNTER_DURATION_MS + 150, () => {
      finalizeSlotMatchup(io, room);
    });
    return { ok: true, spend, counterOpened: true };
  }

  clearRoomTimer(room.roomCode);
  finalizeSlotMatchup(io, room);
  return { ok: true, spend };
}

function finalizeSlotMatchup(io, room) {
  if (room.status !== 'REVEAL' || !room.revealState.activeMatchup) return;
  const m = room.revealState.activeMatchup;
  const isWorstXI = room.settings.gameMode === 'Worst XI';
  const [s0, s1] = buildEffectiveScores(m, isWorstXI);
  m.finalScore = [s0, s1];

  const winnerIndex = getSlotWinner(s0, s1, isWorstXI);
  const margin = Math.abs(s0 - s1);
  m.winnerIndex = winnerIndex;
  m.margin = margin;
  m.eligibleBoosterIndex = null;
  m.momentumEarned = [0, 0];

  if (winnerIndex !== -1) {
    room.revealState.wins[winnerIndex] += 1;
    const earned = calculateMomentumEarned(s0, s1);
    if (earned > 0) {
      room.players[winnerIndex].momentumBank += earned;
      m.momentumEarned[winnerIndex] = earned;
    }
  }

  room.revealState.totals[0] += s0;
  room.revealState.totals[1] += s1;
  room.revealState.slotResults.push({ ...m, boosts: [...m.boosts], finalScore: [...m.finalScore] });
  room.revealState.phase = 'SLOT_RESULT';
  room.revealState.timerEndsAt = 0;

  emitRevealUpdate(io, room);

  scheduleRoomTimer(room.roomCode, POST_SLOT_PAUSE_MS, () => {
    revealNextSlot(io, room, m.slotIndex + 1);
  });
}

function computeAwards(room) {
  const results = room.revealState.slotResults;
  let biggestSteal = null;
  let heartbreaker = null;
  let worstPanicPick = null;

  for (const r of results) {
    // Biggest Steal (boost flip)
    if (r.stolenByIndex !== null && r.winnerIndex === r.stolenByIndex) {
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

    // Heartbreaker (closest loss < 15 pts)
    if (r.winnerIndex !== -1 && r.margin < 15) {
      const loserIdx = r.winnerIndex === 0 ? 1 : 0;
      if (!heartbreaker || r.margin < heartbreaker.margin) {
        heartbreaker = {
          slotName: r.slotName,
          loserName: room.players[loserIdx].name,
          cardName: r.cards[loserIdx]?.name || 'Unknown',
          margin: r.margin
        };
      }
    }

    // Worst Panic Pick (lowest slot score)
    for (let i = 0; i < 2; i++) {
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
  const [w0, w1] = room.revealState.wins;
  const [t0, t1] = room.revealState.totals;

  let overallWinnerIndex = -1;
  if (w0 !== w1) overallWinnerIndex = w0 > w1 ? 0 : 1;
  else if (t0 !== t1) {
    overallWinnerIndex = isWorstXI ? (t0 < t1 ? 0 : 1) : t0 > t1 ? 0 : 1;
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

  clearRoomTimer(room.roomCode);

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
  const winnerIdx = room.players.length >= 2 ? (playerIdx === 0 ? 1 : 0) : -1;

  if (!room.revealState) {
    room.revealState = {
      currentSlotIndex: -1,
      slotResults: [],
      activeMatchup: null,
      wins: [0, 0],
      totals: [0, 0],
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

  return { ok: true, resignedBy: resigning.name, winnerName: winnerIdx !== -1 ? room.players[winnerIdx]?.name : null };
}

export function rematchRoom(io, room) {
  clearRoomTimer(room.roomCode);
  room.status = 'LOBBY';
  room.round = 1;
  room.activePlayerIndex = 0;
  room.timerEndsAt = 0;
  room.currentOfferedCards = [];
  room.vetoedCardIds = [];
  room.mysteryCardReal = null;
  room.mysteryCardPublicId = null;
  room.lastMysteryReveal = null;
  room.lastPickEvent = null;
  room.deck = [];
  room.revealState = null;

  for (const p of room.players) {
    p.roster = new Array(11).fill(null);
    p.singlePassesLeft = room.settings.singlePasses;
    p.triplePassesLeft = room.settings.triplePasses;
    p.vetoAvailable = room.settings.enableVeto;
    p.momentumBank = 0;
    p.tacticalDone = false;
    p.swapUsed = false;
    p.captainIndex = null;
    p.viceCaptainIndex = null;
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
