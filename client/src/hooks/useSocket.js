import { useEffect, useRef, useState, useCallback } from 'react';
import { io } from 'socket.io-client';

const SERVER_URL = import.meta.env.VITE_SERVER_URL || 'http://localhost:3001';
const TOKEN_KEY = 'xi_draft_session_token';
const ROOM_KEY = 'xi_draft_room_code';
const NAME_KEY = 'xi_draft_player_name';

function getOrCreateToken() {
  try {
    let token = localStorage.getItem(TOKEN_KEY);
    if (!token) {
      token =
        typeof crypto !== 'undefined' && crypto.randomUUID
          ? crypto.randomUUID()
          : `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
      localStorage.setItem(TOKEN_KEY, token);
    }
    return token;
  } catch {
    return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
  }
}

export function useSocket() {
  const socketRef = useRef(null);
  const [connected, setConnected] = useState(false);
  const [socketId, setSocketId] = useState(null);
  const [roomState, setRoomState] = useState(null);
  const [revealState, setRevealState] = useState(null);
  const [emojis, setEmojis] = useState([]);
  const [toast, setToast] = useState(null);
  const toastTimerRef = useRef(null);

  const showToast = useCallback((message, tone = 'amber') => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast({ id: Date.now(), message, tone });
    toastTimerRef.current = setTimeout(() => setToast(null), 2600);
  }, []);

  useEffect(() => {
    const socket = io(SERVER_URL, {
      transports: ['websocket', 'polling'],
      reconnection: true,
      reconnectionAttempts: 12,
      reconnectionDelay: 900
    });
    socketRef.current = socket;

    socket.on('connect', () => {
      setConnected(true);
      setSocketId(socket.id);

      // Attempt seamless reconnect if player had an active room
      try {
        const savedRoom = localStorage.getItem(ROOM_KEY);
        const savedName = localStorage.getItem(NAME_KEY);
        const token = getOrCreateToken();
        if (savedRoom && savedName) {
          socket.emit(
            'join_room',
            { roomCode: savedRoom, playerName: savedName, sessionToken: token },
            (res) => {
              if (!res?.ok) {
                localStorage.removeItem(ROOM_KEY);
              } else if (res.reconnected) {
                showToast(`Reconnected to ${savedRoom}`, 'emerald');
              }
            }
          );
        }
      } catch {
        // ignore storage errors
      }
    });

    socket.on('disconnect', () => {
      setConnected(false);
    });

    socket.on('room_state', (state) => {
      setRoomState(state);
      if (state?.status === 'LOBBY') {
        setRevealState(null);
      }
    });

    socket.on('reveal_update', (payload) => {
      setRevealState(payload);
    });

    socket.on('veto_toast', ({ vetoedBy }) => {
      showToast(`${vetoedBy} used HOLD!`, 'rose');
    });

    socket.on('resign_toast', ({ resignedBy, winnerName, matchEnded }) => {
      showToast(
        matchEnded && winnerName
          ? `${resignedBy} resigned — ${winnerName} wins!`
          : `${resignedBy} resigned from the match.`,
        'rose'
      );
    });

    socket.on('emoji_reaction', (reaction) => {
      setEmojis((prev) => [...prev.slice(-6), reaction]);
      setTimeout(() => {
        setEmojis((prev) => prev.filter((item) => item.id !== reaction.id));
      }, 2400);
    });

    return () => {
      socket.disconnect();
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [showToast]);

  const emitWithAck = useCallback((event, payload = {}) => {
    return new Promise((resolve) => {
      const socket = socketRef.current;
      if (!socket || !socket.connected) {
        resolve({ ok: false, error: 'Not connected to server.' });
        return;
      }
      socket.emit(event, payload, (res) => resolve(res || { ok: true }));
    });
  }, []);

  const createRoom = useCallback(
    async ({ playerName, settings }) => {
      const token = getOrCreateToken();
      const res = await emitWithAck('create_room', { playerName, sessionToken: token, settings });
      if (res?.ok) {
        try {
          localStorage.setItem(ROOM_KEY, res.roomCode);
          localStorage.setItem(NAME_KEY, playerName);
          if (res.sessionToken) localStorage.setItem(TOKEN_KEY, res.sessionToken);
        } catch {
          // ignore
        }
      }
      return res;
    },
    [emitWithAck]
  );

  const joinRoom = useCallback(
    async ({ roomCode, playerName }) => {
      const token = getOrCreateToken();
      const cleanCode = roomCode.trim().toUpperCase();
      const res = await emitWithAck('join_room', {
        roomCode: cleanCode,
        playerName,
        sessionToken: token
      });
      if (res?.ok) {
        try {
          localStorage.setItem(ROOM_KEY, res.roomCode);
          localStorage.setItem(NAME_KEY, playerName);
          if (res.sessionToken) localStorage.setItem(TOKEN_KEY, res.sessionToken);
        } catch {
          // ignore
        }
      }
      return res;
    },
    [emitWithAck]
  );

  const leaveLocalRoom = useCallback(() => {
    try {
      localStorage.removeItem(ROOM_KEY);
    } catch {
      // ignore
    }
    setRoomState(null);
    setRevealState(null);
    window.location.reload();
  }, []);

  const sendEmoji = useCallback((emoji) => {
    socketRef.current?.emit('send_emoji', { emoji });
  }, []);

  return {
    connected,
    socketId,
    roomState,
    revealState,
    emojis,
    toast,
    showToast,
    createRoom,
    joinRoom,
    leaveLocalRoom,
    updateSettings: (settings) => emitWithAck('update_settings', settings),
    startGame: () => emitWithAck('start_game'),
    pickCardSlot: (cardId, slotIndex) => emitWithAck('pick_card_slot', { cardId, slotIndex }),
    singlePass: (cardId) => emitWithAck('single_pass', { cardId }),
    triplePass: () => emitWithAck('triple_pass'),
    vetoCard: (cardId) => emitWithAck('veto_card', { cardId }),
    stageTactical: (payload) => emitWithAck('stage_tactical', payload),
    submitTactical: (payload) => emitWithAck('submit_tactical', payload),
    spendMomentum: (slotIndex, amount) => emitWithAck('spend_momentum', { slotIndex, amount }),
    sendEmoji,
    resignMatch: () => emitWithAck('resign_match'),
    rematch: () => emitWithAck('rematch')
  };
}
