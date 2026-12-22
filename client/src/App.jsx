import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useSocket } from './hooks/useSocket';
import { useSound } from './hooks/useSound';
import LobbyScreen from './components/LobbyScreen';
import DraftCardScreen from './components/DraftCardScreen';
import TacticalPhaseScreen from './components/TacticalPhaseScreen';
import RevealScreen from './components/RevealScreen';
import ResignModal from './components/ResignModal';

export default function App() {
  const socket = useSocket();
  const sound = useSound();
  const { roomState, revealState, toast } = socket;
  const [resignOpen, setResignOpen] = useState(false);
  const [resigning, setResigning] = useState(false);

  const status = roomState?.status || 'LOBBY';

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
            <motion.div
              key="lobby"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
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
            <motion.div
              key="draft"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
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
                onLeaveRoom={socket.leaveLocalRoom}
                showToast={socket.showToast}
                muted={sound.muted}
                onToggleMute={sound.toggleMute}
                sound={sound}
              />
            </motion.div>
          ) : status === 'TACTICAL' ? (
            <motion.div
              key="tactical"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              <TacticalPhaseScreen
                roomState={roomState}
                socketId={socket.socketId}
                onSubmitTactical={socket.submitTactical}
                onRequestResign={() => {
                  sound.playTap();
                  setResignOpen(true);
                }}
                onLeaveRoom={socket.leaveLocalRoom}
                showToast={socket.showToast}
                sound={sound}
              />
            </motion.div>
          ) : (
            <motion.div
              key="reveal"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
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
                onLeaveRoom={socket.leaveLocalRoom}
                showToast={socket.showToast}
                muted={sound.muted}
                onToggleMute={sound.toggleMute}
                sound={sound}
              />
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Resign Confirmation Modal */}
        <ResignModal
          open={resignOpen}
          loading={resigning}
          playerCount={roomState?.players?.filter((p) => !p.resigned).length || 2}
          onCancel={() => setResignOpen(false)}
          onConfirm={handleConfirmResign}
        />

        {/* Global Floating Toast */}
        <AnimatePresence>
          {toast && (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, y: -18, scale: 0.94 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.94 }}
              className="fixed top-4 left-1/2 -translate-x-1/2 z-[100] max-w-[380px] w-[calc(100%-32px)] pointer-events-none"
            >
              <div
                className={`px-4 py-2.5 rounded-2xl text-center text-xs font-bold shadow-glassCard backdrop-blur-xl border ${
                  toast.tone === 'rose'
                    ? 'bg-rose-950/90 border-rose-400/60 text-rose-200'
                    : toast.tone === 'emerald'
                    ? 'bg-emerald-950/90 border-emerald-400/60 text-emerald-200'
                    : 'bg-[#171C26]/95 border-amber-400/60 text-amber-200'
                }`}
              >
                {toast.message}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
