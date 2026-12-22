import 'dotenv/config';
import express from 'express';
import http from 'http';
import cors from 'cors';
import { Server } from 'socket.io';
import {
  rooms,
  GAME_MODES,
  createRoom,
  joinRoom,
  updateSettings,
  startGame,
  pickCardSlot,
  singlePass,
  triplePass,
  vetoCard,
  stageTactical,
  submitTactical,
  spendMomentum,
  resignMatch,
  rematchRoom,
  emitRoomState,
  findRoomBySocketId,
  markDisconnected,
  getSanitizedRoom,
  getSanitizedRevealPayload
} from './rooms.js';
import { PLAYERS } from './players.js';
import { SLOT_DEFS, MAX_RARE_PER_DEAL, MAX_RARE_PER_SQUAD } from './ratingEngine.js';

const PORT = process.env.PORT || 3001;
const CLIENT_URL = process.env.CLIENT_URL || '*';

const allowedOrigins =
  CLIENT_URL === '*'
    ? '*'
    : CLIENT_URL.split(',').map((o) => o.trim()).filter(Boolean);

const app = express();
app.use(cors({ origin: allowedOrigins }));
app.use(express.json());

app.get('/health', (_req, res) => {
  const realCount = PLAYERS.filter((p) => !p.isDummy).length;
  const rareCount = PLAYERS.filter((p) => p.cardType === 'rare').length;
  const dummyCount = PLAYERS.filter((p) => p.isDummy).length;
  res.json({
    ok: true,
    service: 'xi-draft-server',
    activeRooms: rooms.size,
    playersInPool: PLAYERS.length,
    realPlayers: realCount,
    rareCards: rareCount,
    dummyCards: dummyCount,
    modes: GAME_MODES
  });
});

// Clean API exposing mode-filtered players & exact CSV positional ratings
app.get('/api/players/modes', (_req, res) => {
  const modes = GAME_MODES.map((mode) => {
    const rows = PLAYERS.filter((p) => p.mode === mode);
    return {
      mode,
      total: rows.length,
      standard: rows.filter((p) => p.cardType === 'standard').length,
      rare: rows.filter((p) => p.cardType === 'rare').length,
      dummy: rows.filter((p) => p.cardType === 'dummy').length
    };
  });
  res.json({
    ok: true,
    slots: SLOT_DEFS,
    rareCaps: { maxPerDeal: MAX_RARE_PER_DEAL, maxPerSquad: MAX_RARE_PER_SQUAD },
    modes
  });
});

app.get('/api/players', (req, res) => {
  const { mode, role, cardType, includeDummy } = req.query;
  let result = PLAYERS;

  if (mode) {
    if (!GAME_MODES.includes(mode)) {
      return res.status(400).json({ ok: false, error: `Unknown mode "${mode}".`, validModes: GAME_MODES });
    }
    result = result.filter((p) => p.mode === mode);
  }
  if (role) {
    const normalized = String(role).toUpperCase();
    result = result.filter((p) => p.primaryRoleCode === normalized || p.primaryRole === role);
  }
  if (cardType && ['standard', 'rare', 'dummy'].includes(cardType)) {
    result = result.filter((p) => p.cardType === cardType);
  } else if (includeDummy !== '1' && includeDummy !== 'true') {
    result = result.filter((p) => !p.isDummy);
  }

  res.json({
    ok: true,
    count: result.length,
    slots: SLOT_DEFS,
    players: result.map((p) => ({
      id: p.id,
      mode: p.mode,
      name: p.name,
      country: p.country,
      handedness: p.handedness,
      primaryRoleCode: p.primaryRoleCode,
      primaryRole: p.primaryRole,
      positionRatings: p.positionRatings,
      baseRating: p.baseRating,
      cardType: p.cardType,
      isRare: p.isRare,
      rareTitle: p.rareTitle,
      rarityBadge: p.rarityBadge,
      rarityMultiplier: p.rarityMultiplier,
      isDummy: p.isDummy,
      imageUrl: p.imageUrl
    }))
  });
});

const server = http.createServer(app);
const io = new Server(server, {
  cors: {
    origin: allowedOrigins,
    methods: ['GET', 'POST']
  }
});

function getPlayerBySocket(socketId) {
  const room = findRoomBySocketId(socketId);
  if (!room) return { room: null, player: null };
  const player = room.players.find((p) => p.id === socketId) || null;
  return { room, player };
}

io.on('connection', (socket) => {
  socket.on('create_room', (payload = {}, ack) => {
    try {
      const { playerName, sessionToken, settings } = payload;
      const { room, sessionToken: finalToken } = createRoom({
        hostId: socket.id,
        playerName,
        sessionToken,
        settings
      });
      socket.join(room.roomCode);
      const state = getSanitizedRoom(room, finalToken);
      socket.emit('room_state', state);
      if (typeof ack === 'function') {
        ack({ ok: true, roomCode: room.roomCode, sessionToken: finalToken, state });
      }
    } catch (err) {
      if (typeof ack === 'function') ack({ ok: false, error: 'Failed to create room.' });
    }
  });

  socket.on('join_room', (payload = {}, ack) => {
    try {
      const { roomCode, playerName, sessionToken } = payload;
      const result = joinRoom({
        socketId: socket.id,
        roomCode,
        playerName,
        sessionToken
      });
      if (result.error) {
        if (typeof ack === 'function') ack({ ok: false, error: result.error });
        return;
      }
      socket.join(result.room.roomCode);
      emitRoomState(io, result.room);
      if (result.room.revealState && (result.room.status === 'REVEAL' || result.room.status === 'RESULTS')) {
        const revealPayload = getSanitizedRevealPayload(result.room);
        if (revealPayload) socket.emit('reveal_update', revealPayload);
      }
      if (typeof ack === 'function') {
        ack({
          ok: true,
          roomCode: result.room.roomCode,
          sessionToken: result.sessionToken,
          reconnected: result.reconnected
        });
      }
    } catch (err) {
      if (typeof ack === 'function') ack({ ok: false, error: 'Failed to join room.' });
    }
  });

  socket.on('update_settings', (settings = {}, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const ok = updateSettings(room, socket.id, settings);
    if (ok) emitRoomState(io, room);
    if (typeof ack === 'function') ack({ ok });
  });

  socket.on('start_game', (_payload, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return typeof ack === 'function' && ack({ ok: false, error: 'Room not found.' });
    const result = startGame(io, room, socket.id);
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true });
  });

  socket.on('pick_card_slot', (payload = {}, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const result = pickCardSlot(io, room, socket.id, payload.cardId, Number(payload.slotIndex));
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true });
  });

  socket.on('single_pass', (payload = {}, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const result = singlePass(io, room, socket.id, payload.cardId);
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true });
  });

  socket.on('triple_pass', (_payload, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const result = triplePass(io, room, socket.id);
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true });
  });

  socket.on('veto_card', (payload = {}, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const result = vetoCard(io, room, socket.id, payload.cardId);
    if (result.ok) {
      io.to(room.roomCode).emit('veto_toast', { vetoedBy: result.vetoedBy, cardId: payload.cardId });
    }
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true });
  });

  socket.on('stage_tactical', (payload = {}, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const result = stageTactical(io, room, socket.id, payload);
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true, ...result });
  });

  socket.on('submit_tactical', (payload = {}, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const result = submitTactical(io, room, socket.id, payload);
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true });
  });

  socket.on('spend_momentum', (payload = {}, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    const result = spendMomentum(io, room, socket.id, Number(payload.slotIndex), Number(payload.amount));
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true, ...result });
  });

  socket.on('send_emoji', (payload = {}) => {
    const allowed = ['🔥', '💀', '😂', '👏'];
    if (!allowed.includes(payload.emoji)) return;
    const { room, player } = getPlayerBySocket(socket.id);
    if (!room || !player) return;
    io.to(room.roomCode).emit('emoji_reaction', {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      emoji: payload.emoji,
      senderName: player.name
    });
  });

  socket.on('rematch', (_payload, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return;
    rematchRoom(io, room);
    if (typeof ack === 'function') ack({ ok: true });
  });

  socket.on('resign_match', (_payload, ack) => {
    const { room } = getPlayerBySocket(socket.id);
    if (!room) return typeof ack === 'function' && ack({ ok: false, error: 'Room not found.' });
    const result = resignMatch(io, room, socket.id);
    if (result.ok && !result.leftLobby && !result.alreadyResigned) {
      io.to(room.roomCode).emit('resign_toast', {
        resignedBy: result.resignedBy,
        winnerName: result.winnerName,
        matchEnded: result.matchEnded
      });
    }
    if (typeof ack === 'function') ack(result.error ? { ok: false, error: result.error } : { ok: true, ...result });
  });

  socket.on('disconnect', () => {
    markDisconnected(io, socket.id);
  });
});

server.listen(PORT, () => {
  console.log(`XI Draft server listening on http://localhost:${PORT}`);
});
