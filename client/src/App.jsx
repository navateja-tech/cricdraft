import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertTriangle, Info } from 'lucide-react';
import { useSocket } from './hooks/useSocket';
import { useAudio } from './hooks/useAudio';
import LobbyScreen from './components/LobbyScreen';
import DraftCardScreen from './components/DraftCardScreen';
import TacticalPhaseScreen from './components/TacticalPhaseScreen';
import RevealScreen from './components/RevealScreen';
import ResignModal from './components/ResignModal';
import TeamsSheet from './components/TeamsSheet';

const PAGE_TRANSITION = {
  initial: { opacity: 0, y: 14, scale: 0.985 },
  animate: { opacity: 1, y: 0, scale: 1 },
  exit: { opacity: 0, y: -10, scale: 0.99 },
  transition: { type: 'spring', stiffness: 320, damping: 28, mass: 0.85 }
};

export default function App() {
  const socket = useSocket();
  const sound = useAudio();
  const { roomState, revealState, toast } = socket;
  const [resignOpen, setResignOpen] = useState(false);
  const [resigning, setResigning] = useState(false);
  const [teamsOpen, setTeamsOpen] = useState(false);
  const prevStatusRef = useRef(null);

  const status = roomState?.status || 'LOBBY';

  // Automatic BGM transitions & battle-start SFX across app phases
  useEffect(() => {
    const prevStatus = prevStatusRef.current;
    prevStatusRef.current = status;

    if (status === 'DRAFTING' || status === 'TACTICAL') {
      sound.playBgm('draft', { fadeMs: 900 });
    } else if (status === 'REVEAL' || status === 'RESULTS') {
      if (status === 'REVEAL' && prevStatus !== 'REVEAL' && prevStatus !== 'RESULTS') {
        sound.playBattleStart();
      }
      sound.playBgm('battle', { fadeMs: 1100 });
    } else if (status === 'LOBBY') {
      sound.stopBgm(500);
    }
  }, [status, sound.playBgm, sound.playBattleStart]);

  const handleConfirmResign = async () => {
    setResigning(true);
    sound.playVeto();
    const res = await socket.resignMatch();
    setResigning(false);
    setResignOpen(false);
    if (!res?.ok) {
      socket.showToast(res?.error || 'Could not resign match', 'rose');
    }
  };

  return (
    <div className="stadium-backdrop">
      <div className="app-shell">
        <AnimatePresence mode="wait">
          {!roomState || status === 'LOBBY' ? (
            <motion.div key="lobby" {...PAGE_TRANSITION}>
              <LobbyScreen
                connected={socket.connected}
                socketId={socket.socketId}
                roomState={roomState}
                onCreateRoom={socket.createRoom}
                onJoinRoom={socket.joinRoom}
                onUpdateSettings={socket.updateSettings}
                onStartGame={socket.startGame}
                onLeaveRoom={async () => {
                  if (roomState) await socket.resignMatch();
                  socket.leaveLocalRoom();
                }}
                showToast={socket.showToast}
                muted={sound.muted}
                onToggleMute={sound.toggleMute}
                sound={sound}
              />
            </motion.div>
          ) : status === 'DRAFTING' ? (
            <motion.div key="draft" {...PAGE_TRANSITION}>
              <DraftCardScreen
                roomState={roomState}
                socketId={socket.socketId}
                emojis={socket.emojis}
                onPickCardSlot={socket.pickCardSlot}
                onSinglePass={socket.singlePass}
                onTriplePass={socket.triplePass}
                onVetoCard={socket.vetoCard}
                onSendEmoji={socket.sendEmoji}
                onRequestResign={() => {
                  sound.playTap();
                  setResignOpen(true);
                }}
                onOpenTeams={() => {
                  sound.playTap();
                  setTeamsOpen(true);
                }}
                onLeaveRoom={socket.leaveLocalRoom}
                showToast={socket.showToast}
                muted={sound.muted}
                onToggleMute={sound.toggleMute}
                sound={sound}
              />
            </motion.div>
          ) : status === 'TACTICAL' ? (
            <motion.div key="tactical" {...PAGE_TRANSITION}>
              <TacticalPhaseScreen
                roomState={roomState}
                socketId={socket.socketId}
                onStageTactical={socket.stageTactical}
                onSubmitTactical={socket.submitTactical}
                onRequestResign={() => {
                  sound.playTap();
                  setResignOpen(true);
                }}
                onOpenTeams={() => {
                  sound.playTap();
                  setTeamsOpen(true);
                }}
                onLeaveRoom={socket.leaveLocalRoom}
                showToast={socket.showToast}
                sound={sound}
              />
            </motion.div>
          ) : (
            <motion.div key="reveal" {...PAGE_TRANSITION}>
              <RevealScreen
                roomState={roomState}
                revealState={revealState}
                socketId={socket.socketId}
                emojis={socket.emojis}
                onSpendMomentum={socket.spendMomentum}
                onSendEmoji={socket.sendEmoji}
                onRematch={socket.rematch}
                onRequestResign={() => {
                  sound.playTap();
                  setResignOpen(true);
                }}
                onOpenTeams={() => {
                  sound.playTap();
                  setTeamsOpen(true);
                }}
                onLeaveRoom={socket.leaveLocalRoom}
                showToast={socket.showToast}
                muted={sound.muted}
                onToggleMute={sound.toggleMute}
                sound={sound}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Live Squads Watcher Sheet (Draft, Tactical, Showdown, Results) */}
        <TeamsSheet
          open={teamsOpen && Boolean(roomState) && status !== 'LOBBY'}
          onClose={() => setTeamsOpen(false)}
          players={roomState?.players || []}
          mySocketId={socket.socketId}
          activePlayerIndex={roomState?.activePlayerIndex ?? -1}
          status={status}
          enableVeto={roomState?.settings?.enableVeto !== false}
        />

        {/* Global Resign Confirmation Modal */}
        <ResignModal
          open={resignOpen}
          loading={resigning}
          playerCount={roomState?.players?.filter((p) => !p.resigned).length || 2}
          onCancel={() => setResignOpen(false)}
          onConfirm={handleConfirmResign}
        />

        {/* Sleek Broadcast Toast Pill (non-blocking, sits safely below top timer) */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -22, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -16, scale: 0.94 }}
              transition={{ type: 'spring', stiffness: 420, damping: 28 }}
              className="fixed top-14 left-1/2 -translate-x-1/2 z-[100] max-w-[390px] w-[calc(100%-32px)] pointer-events-none flex justify-center"
            >
              <div
                className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-xs font-bold backdrop-blur-xl shadow-[0_12px_32px_rgba(0,0,0,0.55)] ring-1 ${
                  toast.tone === 'rose'
                    ? 'bg-[#2A0E15]/95 ring-rose-400/55 text-rose-100'
                    : toast.tone === 'emerald'
                    ? 'bg-[#0C261D]/95 ring-emerald-400/55 text-emerald-100'
                    : 'bg-[#171C26]/95 ring-amber-400/55 text-amber-100'
                }`}
              >
                {toast.tone === 'rose' ? (
                  <AlertTriangle className="w-3.5 h-3.5 text-rose-400 shrink-0" />
                ) : toast.tone === 'emerald' ? (
                  <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                ) : (
                  <Info className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                )}
                <span className="truncate">{toast.message}</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
