import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Copy,
  Check,
  Play,
  Users,
  Sparkles,
  Shield,
  ShieldAlert,
  LogOut,
  Trophy,
  Flame,
  Ticket,
  Minus,
  Plus,
  ChevronDown,
  User,
  Pencil,
  Star,
  Crown,
  AlertTriangle,
  ArrowLeftRight
} from 'lucide-react';
import { FORMATS, GAME_MODES, SPRING_CONFIG } from '../utils/constants';
import AudioControls from './AudioControls';

function CricketBatIcon({ className = 'w-4 h-4' }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.9"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M14.5 4.5l5 5-8.6 8.6a2.4 2.4 0 01-3.4 0l-1.6-1.6a2.4 2.4 0 010-3.4L14.5 4.5z" />
      <path d="M17 7l3-3" />
      <circle cx="7" cy="6.5" r="2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function SectionDivider({ title }) {
  return (
    <div className="flex items-center gap-2.5 pt-1">
      <span className="font-display text-[14px] font-bold uppercase tracking-[0.06em] text-white whitespace-nowrap">
        {title}
      </span>
      <div className="h-[1px] flex-1 bg-gradient-to-r from-white/15 to-transparent" />
    </div>
  );
}

function getModeIcon(modeId, className = 'w-4 h-4') {
  switch (modeId) {
    case 'Classic':
      return <Trophy className={className} />;
    case 'Rising Stars':
      return <Star className={className} />;
    case 'Legends':
      return <Crown className={className} />;
    case 'Worst XI':
      return <AlertTriangle className={className} />;
    case 'IPL':
      return <CricketBatIcon className={className} />;
    default:
      return <Trophy className={className} />;
  }
}

function RichDropdown({ label, subtitle, value, options, disabled = false, onChange }) {
  const [open, setOpen] = useState(false);
  const wrapperRef = useRef(null);
  const current = options.find((opt) => opt.id === value) || options[0];

  useEffect(() => {
    if (!open) return;
    const onOutside = (e) => {
      if (wrapperRef.current && !wrapperRef.current.contains(e.target)) {
        setOpen(false);
      }
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('pointerdown', onOutside);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('pointerdown', onOutside);
      document.removeEventListener('keydown', onKey);
    };
  }, [open]);

  return (
    <div ref={wrapperRef} className={`min-w-0 relative ${open ? 'z-50' : 'z-10'}`}>
      <div className="mb-1.5">
        <label className="block text-[10px] uppercase tracking-[0.14em] text-slate-300 font-bold leading-tight">
          {label}
        </label>
        {subtitle && (
          <div className="text-[10.5px] text-slate-400 leading-tight mt-0.5">
            {subtitle}
          </div>
        )}
      </div>

      <button
        type="button"
        disabled={disabled}
        aria-haspopup="listbox"
        aria-expanded={open}
        onClick={() => !disabled && setOpen((prev) => !prev)}
        className={`w-full rounded-xl min-h-[48px] px-3.5 py-2 flex items-center justify-between gap-2.5 text-left transition ${
          open
            ? 'bg-[#1A2130] ring-1 ring-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.18)]'
            : 'field-recess hover:border-white/20'
        } ${disabled ? 'cursor-default opacity-80' : 'cursor-pointer active:scale-[0.995]'}`}
      >
        <div className="flex items-center gap-2.5 min-w-0">
          <span className="text-amber-300 shrink-0">{getModeIcon(current?.id, 'w-4 h-4')}</span>
          <span className="text-[13.5px] font-semibold text-white truncate leading-tight">
            {current?.display || current?.id}
          </span>
        </div>
        <ChevronDown
          className={`w-4 h-4 text-slate-300 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180 text-amber-300' : ''
          }`}
        />
      </button>

      <AnimatePresence>
        {open && (
          <motion.ul
            role="listbox"
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -4, scale: 0.98 }}
            transition={{ duration: 0.14 }}
            className="absolute left-0 right-0 mt-1.5 rounded-xl overflow-hidden divide-y divide-white/[0.08] z-50"
            style={{
              backgroundColor: '#1E2736',
              border: '1px solid rgba(255, 255, 255, 0.14)',
              boxShadow: '0 20px 44px rgba(0, 0, 0, 0.78)'
            }}
          >
            {options.map((opt) => {
              const selected = opt.id === value;
              return (
                <li key={opt.id} role="option" aria-selected={selected}>
                  <button
                    type="button"
                    onClick={() => {
                      onChange(opt.id);
                      setOpen(false);
                    }}
                    className={`w-full px-3.5 py-2.5 flex items-center justify-between gap-2.5 text-left transition ${
                      selected
                        ? 'bg-amber-500/[0.16] text-amber-200'
                        : 'text-slate-100 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className={selected ? 'text-amber-300 shrink-0' : 'text-slate-300 shrink-0'}>
                        {getModeIcon(opt.id, 'w-4 h-4')}
                      </span>
                      <div className="min-w-0">
                        <div className={`text-[13px] font-semibold truncate leading-tight ${selected ? 'text-amber-200' : 'text-white'}`}>
                          {opt.display || opt.id}
                        </div>
                        {opt.hint && (
                          <div className="text-[9.5px] text-slate-400 truncate leading-tight mt-0.5">
                            {opt.hint}
                          </div>
                        )}
                      </div>
                    </div>
                    {selected && <Check className="w-4 h-4 text-amber-300 shrink-0" />}
                  </button>
                </li>
              );
            })}
          </motion.ul>
        )}
      </AnimatePresence>
    </div>
  );
}

function PassStepper({ label, value, min = 0, max = 5, step = 1, suffix = '', disabled = false, onChange }) {
  return (
    <div className="min-h-[46px] rounded-xl px-3.5 py-1.5 field-recess flex items-center justify-between gap-2">
      <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-slate-200 truncate">
        {label}
      </span>

      <div className="flex items-center gap-2.5 shrink-0">
        <button
          type="button"
          disabled={disabled || value <= min}
          onClick={() => onChange(Math.max(min, value - step))}
          aria-label={`Decrease ${label}`}
          className="w-7 h-7 rounded-full border border-white/25 hover:border-amber-400/70 hover:bg-white/[0.06] flex items-center justify-center text-slate-200 active:scale-90 transition disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Minus className="w-3.5 h-3.5" />
        </button>

        <span className="font-display text-2xl font-extrabold text-amber-300 leading-none min-w-[34px] text-center tabular-nums">
          {value}{suffix}
        </span>

        <button
          type="button"
          disabled={disabled || value >= max}
          onClick={() => onChange(Math.min(max, value + step))}
          aria-label={`Increase ${label}`}
          className="w-7 h-7 rounded-full border border-white/25 hover:border-amber-400/70 hover:bg-white/[0.06] flex items-center justify-center text-slate-200 active:scale-90 transition disabled:opacity-30 disabled:cursor-not-allowed"
        >
          <Plus className="w-3.5 h-3.5" />
        </button>
      </div>
    </div>
  );
}

export default function LobbyScreen({
  connected,
  socketId,
  roomState,
  onCreateRoom,
  onJoinRoom,
  onUpdateSettings,
  onStartGame,
  onLeaveRoom,
  showToast,
  muted,
  onToggleMute,
  sound
}) {
  const [tab, setTab] = useState('create');
  const [playerName, setPlayerName] = useState(() => {
    try {
      return localStorage.getItem('xi_draft_player_name') || '';
    } catch {
      return '';
    }
  });
  const [roomCodeInput, setRoomCodeInput] = useState('');
  const [copied, setCopied] = useState(false);
  const [loading, setLoading] = useState(false);
  const nameInputRef = useRef(null);
  const [draftSettings, setDraftSettings] = useState({
    format: 'T20',
    gameMode: 'Classic',
    turnDurationSec: 25,
    singlePasses: 2,
    triplePasses: 1,
    enableVeto: true,
    enableMysteryRound: true,
    enableSwap: true
  });

  const handleCreate = async () => {
    const name = playerName.trim() || 'Captain 1';
    sound.playTap();
    setLoading(true);
    const res = await onCreateRoom({ playerName: name, settings: draftSettings });
    setLoading(false);
    if (!res?.ok) showToast(res?.error || 'Could not create room', 'rose');
    else sound.playLock();
  };

  const handleJoin = async () => {
    const code = roomCodeInput.trim().toUpperCase();
    if (code.length !== 5) {
      showToast('Enter a 5-character room code', 'rose');
      return;
    }
    const name = playerName.trim() || 'Captain 2';
    sound.playTap();
    setLoading(true);
    const res = await onJoinRoom({ roomCode: code, playerName: name });
    setLoading(false);
    if (!res?.ok) showToast(res?.error || 'Could not join room', 'rose');
    else sound.playLock();
  };

  const handleCopyCode = async () => {
    if (!roomState?.roomCode) return;
    try {
      await navigator.clipboard.writeText(roomState.roomCode);
      setCopied(true);
      sound.playTap();
      setTimeout(() => setCopied(false), 1800);
    } catch {
      showToast(`Code: ${roomState.roomCode}`, 'amber');
    }
  };

  const handleSettingChange = async (patch) => {
    sound.playTap();
    if (roomState) {
      const next = { ...roomState.settings, ...patch };
      await onUpdateSettings(next);
    } else {
      setDraftSettings((prev) => ({ ...prev, ...patch }));
    }
  };

  const handleStart = async () => {
    sound.playLock();
    const res = await onStartGame();
    if (!res?.ok) showToast(res?.error || 'Need 2 players to start', 'rose');
  };

  // ── WAITING LOBBY (VIP Ticket aesthetic, 2–6 Players) ────────────────────
  if (roomState) {
    const isHost = roomState.hostId === socketId;
    const settings = roomState.settings;
    const maxPlayers = roomState.maxPlayers || 6;
    const minPlayers = roomState.minPlayers || 2;
    const count = roomState.players.length;
    const readyToStart = count >= minPlayers;
    const seatSlots = count < maxPlayers ? count + 1 : maxPlayers;

    return (
      <div className="min-h-[100dvh] flex flex-col px-4 py-4 pb-6 gap-3.5 relative">
        <div
          className="absolute inset-x-0 top-0 h-56 pointer-events-none bg-cover bg-top opacity-45"
          style={{
            backgroundImage: 'url(/stadium-hero.jpg)',
            maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 100%)',
            WebkitMaskImage: 'linear-gradient(180deg, rgba(0,0,0,0.9) 0%, transparent 100%)'
          }}
        />

        {/* Header */}
        <div className="flex items-center justify-between relative z-10">
          <div className="flex items-center gap-2">
            <span className="font-display text-2xl font-extrabold tracking-wide leading-none">
              <span className="text-white">CRICKET</span>
              <span className="gold-metallic-text">XI</span>
            </span>
            <span className="px-2 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-widest bg-white/[0.06] text-slate-300 border border-white/10">
              Lobby
            </span>
          </div>
          <div className="flex items-center gap-2">
            <AudioControls audio={sound} variant="recess" />
            <button
              onClick={onLeaveRoom}
              aria-label="Leave Room"
              className="w-9 h-9 rounded-full field-recess flex items-center justify-center text-slate-300 hover:text-rose-400 active:scale-95 transition"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* VIP Room Ticket Card */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={SPRING_CONFIG}
          className="hero-panel rounded-3xl overflow-hidden relative z-10"
        >
          <div className="absolute inset-x-0 top-0 h-28 pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.16),transparent_68%)]" />

          <div className="px-5 pt-5 pb-4 text-center relative">
            <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300/90">
              <Ticket className="w-3.5 h-3.5" />
              VIP Match Pass
            </div>

            <button
              onClick={handleCopyCode}
              className="mt-2 inline-flex flex-col items-center group px-5 py-2 rounded-2xl hover:bg-white/[0.03] active:scale-[0.98] transition"
            >
              <span className="font-display text-6xl font-extrabold tracking-[0.24em] text-white leading-none pl-[0.24em]">
                {roomState.roomCode}
              </span>
              <div className="mt-2.5 w-40 h-[2px] rounded-full bg-gradient-to-r from-transparent via-amber-400 to-transparent shadow-[0_0_14px_rgba(245,158,11,0.65)]" />
            </button>

            <div className="mt-3 flex items-center justify-center">
              <button
                onClick={handleCopyCode}
                className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-[11px] font-bold transition active:scale-95 ${
                  copied
                    ? 'bg-emerald-500/18 text-emerald-300 ring-1 ring-emerald-400/50'
                    : 'bg-white/[0.05] text-slate-200 hover:bg-white/[0.09] border border-white/10'
                }`}
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" /> Code Copied
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-amber-400" /> Tap to Copy Code
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="relative h-4 flex items-center">
            <div className="absolute -left-2.5 w-5 h-5 rounded-full bg-[#0B0E14]" />
            <div className="w-full h-[1px] ticket-dash mx-4" />
            <div className="absolute -right-2.5 w-5 h-5 rounded-full bg-[#0B0E14]" />
          </div>

          <div className="px-4 pt-2 pb-4">
            <div className="flex items-center justify-between mb-2.5 px-1">
              <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
                <Users className="w-3.5 h-3.5 text-amber-400" />
                Managers ({count}/{maxPlayers})
              </span>
              <span
                className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${
                  count >= maxPlayers
                    ? 'bg-emerald-500/20 text-emerald-300'
                    : readyToStart
                    ? 'bg-emerald-500/15 text-emerald-300'
                    : 'bg-amber-500/15 text-amber-300'
                }`}
              >
                {count >= maxPlayers ? 'Lobby Full' : readyToStart ? `Ready (${count}/${maxPlayers})` : 'Need 2+'}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              {Array.from({ length: seatSlots }).map((_, idx) => {
                const p = roomState.players[idx];
                return (
                  <div
                    key={p ? p.id : `open-${idx}`}
                    className={`rounded-2xl p-2.5 min-h-[58px] flex flex-col justify-center transition ${
                      p
                        ? 'field-recess'
                        : 'bg-white/[0.015] items-center text-slate-500 border border-dashed border-white/10'
                    }`}
                  >
                    {p ? (
                      <>
                        <div className="flex items-center justify-between gap-1.5">
                          <span className="font-display text-lg font-bold tracking-wide text-white uppercase truncate leading-none">
                            {p.name}
                          </span>
                          <span
                            className={`w-2 h-2 rounded-full shrink-0 ${
                              p.connected
                                ? 'bg-emerald-400 shadow-[0_0_8px_#10B981]'
                                : 'bg-rose-400'
                            }`}
                          />
                        </div>
                        <span className="text-[9.5px] font-semibold uppercase tracking-wider text-amber-400/90 mt-1">
                          {p.id === roomState.hostId ? `Host • P${idx + 1}` : `Player ${idx + 1}`}
                        </span>
                      </>
                    ) : (
                      <span className="text-[10.5px] font-semibold uppercase tracking-wider">
                        + Open Seat
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          </div>
        </motion.div>

        {/* Match Conditions */}
        <div className="hero-panel rounded-3xl p-4 space-y-3 relative z-10">
          <div className="flex items-center justify-between">
            <SectionDivider title="Match Configuration" />
            {!isHost && (
              <span className="text-[10px] text-slate-500 font-semibold uppercase tracking-wider ml-2 shrink-0">
                Host Only
              </span>
            )}
          </div>

          {/* 3-segment Format Bar */}
          <div className="grid grid-cols-3 rounded-xl overflow-hidden field-recess p-0">
            {FORMATS.map((fmt, i) => {
              const active = settings.format === fmt;
              return (
                <button
                  key={fmt}
                  disabled={!isHost}
                  onClick={() => handleSettingChange({ format: fmt })}
                  className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 font-display text-[15px] font-bold tracking-wider uppercase transition ${
                    active
                      ? 'bg-amber-500/18 text-amber-200 ring-1 ring-inset ring-amber-400/80 rounded-xl shadow-[0_0_14px_rgba(245,158,11,0.18)]'
                      : `text-slate-300 hover:text-white ${i === 1 ? 'border-x border-white/[0.08]' : ''}`
                  } ${!isHost ? 'cursor-default' : 'active:scale-[0.97]'}`}
                >
                  <CricketBatIcon className={`w-3.5 h-3.5 ${active ? 'text-amber-300' : 'text-slate-400'}`} />
                  {fmt}
                </button>
              );
            })}
          </div>

          <div className="space-y-2.5">
            <RichDropdown
              label="Game Mode"
              subtitle="Different players in every mode"
              value={settings.gameMode}
              options={GAME_MODES}
              disabled={!isHost}
              onChange={(val) => handleSettingChange({ gameMode: val })}
            />
          </div>

          <SectionDivider title="Rules & Tokens" />

          <div className="space-y-2">
            <PassStepper
              label="Turn Clock"
              value={settings.turnDurationSec || 25}
              min={10}
              max={60}
              step={5}
              suffix="s"
              disabled={!isHost}
              onChange={(val) => handleSettingChange({ turnDurationSec: val })}
            />
            <PassStepper
              label="Single Pass"
              value={settings.singlePasses}
              min={0}
              max={5}
              disabled={!isHost}
              onChange={(val) => handleSettingChange({ singlePasses: val })}
            />
            <PassStepper
              label="Reroll Pass"
              value={settings.triplePasses}
              min={0}
              max={3}
              disabled={!isHost}
              onChange={(val) => handleSettingChange({ triplePasses: val })}
            />
          </div>

          <div className="grid grid-cols-[1fr_1.45fr_1fr] gap-2 pt-0.5">
            <button
              disabled={!isHost}
              onClick={() => handleSettingChange({ enableVeto: !settings.enableVeto })}
              className={`min-h-[42px] px-2 rounded-xl inline-flex items-center justify-center gap-1 text-[9.5px] font-bold uppercase tracking-wider whitespace-nowrap transition active:scale-[0.97] ${
                settings.enableVeto
                  ? 'bg-gradient-to-b from-amber-500/28 to-amber-700/22 text-amber-200 ring-1 ring-inset ring-amber-400/75 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                  : 'bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] text-slate-500'
              }`}
            >
              <Shield className={`w-3 h-3 shrink-0 ${settings.enableVeto ? 'text-amber-300' : 'text-slate-500'}`} />
              Hold {settings.enableVeto ? 'ON' : 'OFF'}
            </button>
            <button
              disabled={!isHost}
              onClick={() => handleSettingChange({ enableMysteryRound: !settings.enableMysteryRound })}
              title="Mystery Card"
              className={`min-h-[42px] px-2 rounded-xl inline-flex items-center justify-center gap-1 text-[9px] font-bold uppercase tracking-wide whitespace-nowrap transition active:scale-[0.97] ${
                settings.enableMysteryRound
                  ? 'bg-gradient-to-b from-amber-500/28 to-amber-700/22 text-amber-200 ring-1 ring-inset ring-amber-400/75 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                  : 'bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] text-slate-500'
              }`}
            >
              <Sparkles className={`w-3 h-3 shrink-0 ${settings.enableMysteryRound ? 'text-amber-300' : 'text-slate-500'}`} />
              Mystery Card {settings.enableMysteryRound ? 'ON' : 'OFF'}
            </button>
            <button
              disabled={!isHost}
              onClick={() => handleSettingChange({ enableSwap: settings.enableSwap === false })}
              className={`min-h-[42px] px-2 rounded-xl inline-flex items-center justify-center gap-1 text-[9.5px] font-bold uppercase tracking-wider whitespace-nowrap transition active:scale-[0.97] ${
                settings.enableSwap !== false
                  ? 'bg-gradient-to-b from-amber-500/28 to-amber-700/22 text-amber-200 ring-1 ring-inset ring-amber-400/75 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                  : 'bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] text-slate-500'
              }`}
            >
              <ArrowLeftRight className={`w-3 h-3 shrink-0 ${settings.enableSwap !== false ? 'text-amber-300' : 'text-slate-500'}`} />
              Swap {settings.enableSwap !== false ? 'ON' : 'OFF'}
            </button>
          </div>
        </div>

        {/* Start CTA */}
        <div className="mt-auto pt-1 relative z-10">
          {isHost ? (
            <button
              onClick={handleStart}
              disabled={!readyToStart}
              className={`w-full min-h-[58px] rounded-2xl flex flex-col items-center justify-center transition ${
                readyToStart
                  ? 'gold-metallic-btn cursor-pointer'
                  : 'hero-panel text-slate-500 cursor-not-allowed'
              }`}
            >
              <span className="font-display text-2xl font-extrabold tracking-wider uppercase flex items-center gap-2 leading-none">
                <Play className="w-5 h-5 fill-current" />
                {readyToStart ? `Start Draft (${count} Players)` : 'Need 2+ Players...'}
              </span>
            </button>
          ) : (
            <div className="w-full min-h-[54px] rounded-2xl hero-panel flex items-center justify-center text-sm font-semibold text-amber-300">
              Waiting for host to start the draft...
            </div>
          )}
        </div>
      </div>
    );
  }

  // ── HOME / CREATE / JOIN LANDING PAGE ───────────────────────────────────
  return (
    <div className="min-h-[100dvh] flex flex-col px-3.5 pt-3 pb-4 relative overflow-hidden">
      {/* Dramatic Night Stadium Hero Image */}
      <div
        className="absolute inset-x-0 -top-6 h-[470px] pointer-events-none bg-cover bg-[center_36%]"
        style={{
          backgroundImage: 'url(/stadium-hero.jpg)',
          maskImage: 'linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.82) 50%, transparent 94%)',
          WebkitMaskImage:
            'linear-gradient(180deg, rgba(0,0,0,0.98) 0%, rgba(0,0,0,0.82) 50%, transparent 94%)'
        }}
      />
      {/* Subtle top spotlight */}
      <div className="absolute inset-x-0 top-0 h-[320px] pointer-events-none bg-[radial-gradient(ellipse_at_top,rgba(245,158,11,0.14),transparent_62%)]" />

      {/* Top Status Bar */}
      <div className="flex items-center justify-between relative z-10 mb-3">
        <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-black/50 backdrop-blur-md border border-white/10">
          <span
            className={`w-2 h-2 rounded-full ${
              connected
                ? 'bg-emerald-400 shadow-[0_0_8px_#10B981]'
                : 'bg-amber-400 animate-pulse'
            }`}
          />
          <span className="text-[10px] font-bold uppercase tracking-[0.14em] text-white">
            {connected ? 'Live Arena' : 'Connecting'}
          </span>
          <span className="w-[1px] h-3 bg-white/20" />
          <span className="text-[10px] font-medium uppercase tracking-[0.1em] text-slate-300">
            2–6P Match
          </span>
        </div>

        <AudioControls audio={sound} variant="hero" />
      </div>

      {/* Hero Title Block */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={SPRING_CONFIG}
        className="text-center mb-3.5 relative z-10 pt-1"
      >
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#12161E]/85 backdrop-blur-md border border-amber-400/35 text-amber-200 text-[9.5px] font-bold uppercase tracking-[0.18em] mb-1.5 shadow-[0_0_16px_rgba(245,158,11,0.16)]">
          <Flame className="w-3 h-3 text-amber-300 fill-amber-400/40" />
          Blind Slot-Draft Duel
        </div>

        <div className="flex items-center justify-center gap-3">
          <h1 className="font-display text-[56px] font-extrabold tracking-[0.04em] leading-[0.94] uppercase drop-shadow-[0_6px_18px_rgba(0,0,0,0.65)]">
            <span className="text-white">CRICKET</span>
            <span className="gold-metallic-text">XI</span>
          </h1>
        </div>

        <p className="text-[11.5px] text-slate-200/90 mt-1.5 max-w-[295px] mx-auto leading-snug drop-shadow-[0_2px_6px_rgba(0,0,0,0.9)]">
          Blind 3-card cricket drafts. Outsmart with Holds, Captains &amp; Momentum.
        </p>
      </motion.div>

      {/* Main Frosted Glass Container */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ ...SPRING_CONFIG, delay: 0.05 }}
        className="hero-panel rounded-2xl p-3.5 space-y-3 relative z-10"
      >
        {/* Inner Subtle Frame Tab Switch */}
        <div className="grid grid-cols-2 p-1 rounded-xl bg-[#0B0F16]/80 border border-white/[0.08]">
          {['create', 'join'].map((item) => {
            const active = tab === item;
            return (
              <button
                key={item}
                onClick={() => {
                  sound.playTap();
                  setTab(item);
                }}
                className={`min-h-[40px] rounded-lg font-display text-[17px] font-extrabold tracking-[0.06em] uppercase transition active:scale-[0.98] ${
                  active
                    ? 'gold-metallic-btn'
                    : 'text-slate-200 hover:text-white'
                }`}
              >
                {item === 'create' ? 'Create Room' : 'Join Room'}
              </button>
            );
          })}
        </div>

        {/* Manager Name Input */}
        <div>
          <label className="flex items-center gap-1.5 text-[10px] uppercase tracking-[0.14em] text-slate-300 font-semibold mb-1.5">
            <User className="w-3 h-3 text-slate-400" />
            Manager Name
          </label>
          <div className="relative flex items-center field-recess rounded-xl px-3 min-h-[44px] focus-within:border-amber-400/60 focus-within:ring-1 focus-within:ring-amber-400/35 transition">
            <User className="w-4 h-4 text-slate-400 shrink-0 mr-2.5" />
            <input
              ref={nameInputRef}
              type="text"
              maxLength={16}
              value={playerName}
              onChange={(e) => setPlayerName(e.target.value)}
              placeholder={tab === 'create' ? 'Enter your name' : 'Enter your name'}
              className="w-full bg-transparent text-white placeholder-slate-500 text-sm font-semibold focus:outline-none pr-6"
            />
            <button
              type="button"
              onClick={() => nameInputRef.current?.focus()}
              aria-label="Edit Manager Name"
              className="text-slate-400 hover:text-amber-300 shrink-0"
            >
              <Pencil className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {tab === 'create' ? (
            <motion.div
              key="create-tab"
              initial={{ opacity: 0, x: -6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 6 }}
              transition={{ duration: 0.14 }}
              className="space-y-2.5"
            >
              <SectionDivider title="Match Configuration" />

              {/* Match Format Joined Segmented Control */}
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-slate-400 font-semibold mb-1.5">
                  Match Format
                </label>
                <div className="grid grid-cols-3 rounded-xl overflow-hidden field-recess">
                  {FORMATS.map((fmt, i) => {
                    const active = draftSettings.format === fmt;
                    return (
                      <button
                        key={fmt}
                        onClick={() => handleSettingChange({ format: fmt })}
                        className={`min-h-[42px] inline-flex items-center justify-center gap-1.5 font-display text-[15px] font-bold tracking-[0.06em] uppercase transition active:scale-[0.97] ${
                          active
                            ? 'bg-amber-500/18 text-amber-200 ring-1 ring-inset ring-amber-400/85 rounded-xl shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                            : `text-slate-200 hover:text-white ${i === 1 ? 'border-x border-white/[0.08]' : ''}`
                        }`}
                      >
                        <CricketBatIcon className={`w-3.5 h-3.5 ${active ? 'text-amber-300' : 'text-slate-300'}`} />
                        {fmt}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Game Mode Dropdown */}
              <RichDropdown
                label="Game Mode"
                subtitle="Different players in every mode"
                value={draftSettings.gameMode}
                options={GAME_MODES}
                onChange={(val) => handleSettingChange({ gameMode: val })}
              />

              <SectionDivider title="Rules & Tokens" />

              {/* Turn Clock & Pass Steppers */}
              <div className="space-y-2">
                <PassStepper
                  label="Turn Clock"
                  value={draftSettings.turnDurationSec}
                  min={10}
                  max={60}
                  step={5}
                  suffix="s"
                  onChange={(val) => handleSettingChange({ turnDurationSec: val })}
                />
                <PassStepper
                  label="Single Pass"
                  value={draftSettings.singlePasses}
                  min={0}
                  max={5}
                  onChange={(val) => handleSettingChange({ singlePasses: val })}
                />
                <PassStepper
                  label="Reroll Pass"
                  value={draftSettings.triplePasses}
                  min={0}
                  max={3}
                  onChange={(val) => handleSettingChange({ triplePasses: val })}
                />
              </div>

              {/* Rounded Gold Hold, Mystery Card & Swap Toggles */}
              <div className="grid grid-cols-[1fr_1.45fr_1fr] gap-2 pt-0.5">
                <button
                  onClick={() => handleSettingChange({ enableVeto: !draftSettings.enableVeto })}
                  className={`min-h-[42px] px-2 rounded-xl inline-flex items-center justify-center gap-1 text-[9.5px] font-bold uppercase tracking-wider whitespace-nowrap transition active:scale-[0.97] ${
                    draftSettings.enableVeto
                      ? 'bg-gradient-to-b from-amber-500/28 to-amber-700/22 text-amber-200 ring-1 ring-inset ring-amber-400/75 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                      : 'bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] text-slate-500'
                  }`}
                >
                  <ShieldAlert className={`w-3 h-3 shrink-0 ${draftSettings.enableVeto ? 'text-amber-300' : 'text-slate-500'}`} />
                  Hold {draftSettings.enableVeto ? 'ON' : 'OFF'}
                </button>
                <button
                  onClick={() =>
                    handleSettingChange({ enableMysteryRound: !draftSettings.enableMysteryRound })
                  }
                  title="Mystery Card"
                  className={`min-h-[42px] px-2 rounded-xl inline-flex items-center justify-center gap-1 text-[9px] font-bold uppercase tracking-wide whitespace-nowrap transition active:scale-[0.97] ${
                    draftSettings.enableMysteryRound
                      ? 'bg-gradient-to-b from-amber-500/28 to-amber-700/22 text-amber-200 ring-1 ring-inset ring-amber-400/75 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                      : 'bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] text-slate-500'
                  }`}
                >
                  <Sparkles className={`w-3 h-3 shrink-0 ${draftSettings.enableMysteryRound ? 'text-amber-300' : 'text-slate-500'}`} />
                  Mystery Card {draftSettings.enableMysteryRound ? 'ON' : 'OFF'}
                </button>
                <button
                  onClick={() => handleSettingChange({ enableSwap: !draftSettings.enableSwap })}
                  className={`min-h-[42px] px-2 rounded-xl inline-flex items-center justify-center gap-1 text-[9.5px] font-bold uppercase tracking-wider whitespace-nowrap transition active:scale-[0.97] ${
                    draftSettings.enableSwap
                      ? 'bg-gradient-to-b from-amber-500/28 to-amber-700/22 text-amber-200 ring-1 ring-inset ring-amber-400/75 shadow-[0_0_16px_rgba(245,158,11,0.18)]'
                      : 'bg-white/[0.04] ring-1 ring-inset ring-white/[0.08] text-slate-500'
                  }`}
                >
                  <ArrowLeftRight className={`w-3 h-3 shrink-0 ${draftSettings.enableSwap ? 'text-amber-300' : 'text-slate-500'}`} />
                  Swap {draftSettings.enableSwap ? 'ON' : 'OFF'}
                </button>
              </div>

              {/* Brushed Metallic Gold Primary CTA */}
              <button
                onClick={handleCreate}
                disabled={loading || !connected}
                className="w-full min-h-[60px] rounded-2xl gold-metallic-btn flex flex-col items-center justify-center mt-1 disabled:opacity-50"
              >
                <span className="font-display text-[23px] font-extrabold tracking-[0.05em] uppercase flex items-center gap-2 leading-none">
                  <Trophy className="w-5 h-5" />
                  {loading ? 'Creating...' : 'Create Private Room'}
                </span>
                <span className="text-[10.5px] font-medium text-[#2A1F0A]/80 mt-0.5 leading-none">
                  Up to 6 managers • share room code
                </span>
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="join-tab"
              initial={{ opacity: 0, x: 6 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -6 }}
              transition={{ duration: 0.14 }}
              className="space-y-3.5 pt-1"
            >
              <div>
                <label className="block text-[10px] uppercase tracking-[0.14em] text-slate-300 font-semibold mb-1.5">
                  5-Character Room Code
                </label>
                <input
                  type="text"
                  maxLength={5}
                  value={roomCodeInput}
                  onChange={(e) => setRoomCodeInput(e.target.value.toUpperCase().replace(/[^A-Z0-9]/g, ''))}
                  placeholder="CRK82"
                  className="w-full min-h-[62px] px-4 rounded-xl field-recess text-center font-display text-4xl font-extrabold tracking-[0.28em] pl-[0.28em] text-amber-300 placeholder-slate-600 focus:outline-none focus:ring-1 focus:ring-amber-400/70 uppercase transition"
                />
              </div>

              <button
                onClick={handleJoin}
                disabled={loading || !connected}
                className="w-full min-h-[58px] rounded-2xl gold-metallic-btn flex flex-col items-center justify-center disabled:opacity-50"
              >
                <span className="font-display text-[23px] font-extrabold tracking-[0.05em] uppercase flex items-center gap-2 leading-none">
                  <Play className="w-5 h-5 fill-current" />
                  {loading ? 'Joining...' : 'Enter Match'}
                </span>
                <span className="text-[10.5px] font-medium text-[#2A1F0A]/80 mt-0.5 leading-none">
                  Join a 2–6 player private room
                </span>
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Bottom 3 Stat Badges */}
      <div className="mt-auto pt-3 grid grid-cols-3 gap-2 text-center relative z-10">
        <div className="hero-panel rounded-xl py-2.5 px-1.5">
          <div className="font-display text-[21px] font-extrabold text-amber-200 leading-none">
            {draftSettings.turnDurationSec}s
          </div>
          <div className="text-[9px] uppercase tracking-[0.12em] text-slate-400 mt-1 font-semibold">
            Turn Clock
          </div>
        </div>
        <div className="hero-panel rounded-xl py-2.5 px-1.5">
          <div className="font-display text-[21px] font-extrabold text-amber-200 leading-none">1.15× / 1.1×</div>
          <div className="text-[9px] uppercase tracking-[0.12em] text-slate-400 mt-1 font-semibold">
            Secret C / VC
          </div>
        </div>
        <div className="hero-panel rounded-xl py-2.5 px-1.5">
          <div className="font-display text-[21px] font-extrabold text-amber-200 leading-none">+130</div>
          <div className="text-[9px] uppercase tracking-[0.12em] text-slate-400 mt-1 font-semibold">
            Momentum Bank
          </div>
        </div>
      </div>
    </div>
  );
}
