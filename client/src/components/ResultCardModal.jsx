import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toPng } from 'html-to-image';
import { X, Download, Trophy, Share2, Check } from 'lucide-react';
import { SPRING_CONFIG } from '../utils/constants';

export default function ResultCardModal({
  open,
  onClose,
  roomState,
  revealState
}) {
  const cardRef = useRef(null);
  const [exporting, setExporting] = useState(false);
  const [done, setDone] = useState(false);

  const players = roomState?.players || [];
  const isMulti = players.length > 2;
  const winnerIdx = revealState?.overallWinnerIndex ?? -1;
  const winner = winnerIdx !== -1 ? players[winnerIdx] : null;
  const wins = revealState?.wins || players.map(() => 0);
  const totals = revealState?.totals || players.map(() => 0);
  const standings =
    revealState?.standings ||
    players.map((p, idx) => ({
      playerIndex: idx,
      name: p.name,
      wins: wins[idx] || 0,
      total: totals[idx] || 0
    }));
  const awards = revealState?.awards || {};

  const handleDownload = async () => {
    if (!cardRef.current) return;
    setExporting(true);
    try {
      const dataUrl = await toPng(cardRef.current, {
        cacheBust: true,
        pixelRatio: 2,
        backgroundColor: '#0B0E14'
      });

      // Attempt native Web Share if available on mobile
      if (navigator.share && navigator.canShare) {
        try {
          const blob = await (await fetch(dataUrl)).blob();
          const file = new File([blob], `xi-draft-${roomState.roomCode}.png`, { type: 'image/png' });
          if (navigator.canShare({ files: [file] })) {
            await navigator.share({
              files: [file],
              title: 'CRICKETXI Match Result',
              text: winner ? `${winner.name} won our CRICKETXI battle!` : 'Epic draw in CRICKETXI!'
            });
            setDone(true);
            setTimeout(() => setDone(false), 2000);
            setExporting(false);
            return;
          }
        } catch {
          // fallback to download
        }
      }

      const link = document.createElement('a');
      link.download = `xi-draft-${roomState.roomCode}.png`;
      link.href = dataUrl;
      link.click();
      setDone(true);
      setTimeout(() => setDone(false), 2000);
    } catch {
      // silent fail handled in UI
    } finally {
      setExporting(false);
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm px-4"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 16 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.92, opacity: 0, y: 16 }}
            transition={SPRING_CONFIG}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[380px] space-y-3"
          >
            {/* Close Header */}
            <div className="flex items-center justify-between px-1">
              <span className="font-display text-xl font-bold uppercase tracking-wider text-white">
                Share Result Card
              </span>
              <button
                onClick={onClose}
                className="w-9 h-9 rounded-full surface-card flex items-center justify-center text-slate-300 hover:text-white active:scale-95 transition"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Exportable Card */}
            <div
              ref={cardRef}
              className="rounded-3xl p-5 border border-amber-400/50 bg-[#0B0E14] relative overflow-hidden"
              style={{
                background:
                  'radial-gradient(circle at 50% 0%, rgba(245,158,11,0.22), transparent 55%), linear-gradient(180deg, #101622 0%, #090C12 100%)'
              }}
            >
              <div className="flex items-center justify-between mb-4">
                <div>
                  <div className="font-display text-2xl font-extrabold leading-none">
                    <span className="text-white">CRICKET</span>
                    <span className="amber-text">XI</span>
                  </div>
                  <div className="text-[10px] uppercase tracking-[0.18em] text-slate-400 font-semibold mt-0.5">
                    {roomState.settings.format} • {roomState.settings.gameMode}
                  </div>
                </div>
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 text-[10px] font-bold tracking-widest text-amber-300">
                  #{roomState.roomCode}
                </span>
              </div>

              {/* Winner Banner */}
              <div className="text-center py-4 rounded-2xl bg-black/35 border border-white/10 mb-4">
                <Trophy className="w-9 h-9 text-amber-400 mx-auto mb-1.5" />
                <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-amber-300">
                  {winner ? 'Champion' : 'Stalemate'}
                </div>
                <div className="font-display text-4xl font-extrabold text-white leading-none mt-1">
                  {winner ? winner.name : 'MATCH DRAWN'}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  {roomState.settings.gameMode}
                </div>
              </div>

              {/* Scoreboard */}
              {isMulti ? (
                <div className="space-y-1.5 mb-3">
                  {standings.map((s, rank) => (
                    <div
                      key={s.playerIndex}
                      className={`rounded-xl px-3 py-2 flex items-center justify-between border ${
                        rank === 0 && !s.resigned
                          ? 'bg-amber-500/15 border-amber-400/70'
                          : 'bg-white/[0.04] border-white/10'
                      }`}
                    >
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="font-display text-lg font-extrabold text-amber-300 w-5 shrink-0">
                          #{rank + 1}
                        </span>
                        <div className="min-w-0">
                          <div className="font-display text-base font-bold text-white truncate uppercase leading-none">
                            {s.name}
                          </div>
                          <div className="text-[9px] text-slate-400 font-semibold">
                            {s.total.toLocaleString()} total pts
                          </div>
                        </div>
                      </div>
                      <span className="font-display text-xl font-extrabold amber-text shrink-0">
                        {s.wins}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2.5 mb-3">
                  {players.map((p, idx) => (
                    <div
                      key={p.id}
                      className={`rounded-xl p-3 text-center border ${
                        winnerIdx === idx
                          ? 'bg-amber-500/15 border-amber-400/70'
                          : 'bg-white/[0.04] border-white/10'
                      }`}
                    >
                      <div className="font-display text-lg font-bold text-white truncate">
                        {p.name}
                      </div>
                      <div className="font-display text-4xl font-extrabold amber-text leading-none my-1">
                        {wins[idx]}
                      </div>
                      <div className="text-[10px] text-slate-400 font-semibold">
                        {totals[idx].toLocaleString()} total pts
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Highlights */}
              {(awards.biggestSteal || awards.heartbreaker || awards.worstPanicPick) && (
                <div className="space-y-1.5 pt-2 border-t border-white/10 text-[10px]">
                  {awards.biggestSteal && (
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-amber-300 font-bold">⚡ Biggest Steal</span>
                      <span className="truncate ml-2">{awards.biggestSteal.playerName} (+{awards.biggestSteal.boostUsed})</span>
                    </div>
                  )}
                  {awards.heartbreaker && (
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-rose-300 font-bold">💔 Heartbreaker</span>
                      <span className="truncate ml-2">{awards.heartbreaker.slotName} ({awards.heartbreaker.margin} pts)</span>
                    </div>
                  )}
                  {awards.worstPanicPick && (
                    <div className="flex items-center justify-between text-slate-300">
                      <span className="text-slate-400 font-bold">😬 Panic Pick</span>
                      <span className="truncate ml-2">{awards.worstPanicPick.cardName} ({awards.worstPanicPick.score})</span>
                    </div>
                  )}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <button
              type="button"
              disabled={exporting}
              onClick={handleDownload}
              className="w-full min-h-[52px] rounded-2xl gold-metallic-btn font-display text-xl font-extrabold uppercase tracking-wider flex items-center justify-center gap-2"
            >
              {done ? (
                <>
                  <Check className="w-5 h-5" /> Saved!
                </>
              ) : exporting ? (
                'Rendering...'
              ) : (
                <>
                  {navigator.share ? <Share2 className="w-4 h-4" /> : <Download className="w-4 h-4" />}
                  Save / Share PNG
                </>
              )}
            </button>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
