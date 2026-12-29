import React from 'react';
import { ArrowRight, CheckCircle2, Lock, Unlock } from 'lucide-react';
import { GameProgress, RoomData } from '../types/game';
import { RobyAvatar } from './BabylonIllustrations';
import { playClick } from '../utils/sound';

interface NotebookViewProps {
  rooms: RoomData[];
  progress: GameProgress;
  muted: boolean;
  onSelectRoom: (roomId: number) => void;
  onGoToDoor: () => void;
}

export const NotebookView: React.FC<NotebookViewProps> = ({
  rooms,
  progress,
  muted,
  onSelectRoom,
  onGoToDoor,
}) => {
  const solvedCount = progress.solvedRoomIds.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 animate-fade-up">
      {/* Header strip */}
      <div className="rounded-2xl border border-[#d8ceb8] bg-white p-6 flex flex-col lg:flex-row lg:items-center gap-6">
        <RobyAvatar
          photo="babylonianScribe"
          aspectClass="aspect-[3/4]"
          roundedClass="rounded-2xl"
          className="w-24 sm:w-28 shrink-0 border border-[#b88218]/45"
        />
        <div className="space-y-2 flex-1 min-w-0">
          <p className="text-xs font-semibold text-[#b88218]">
            Taccuino dello scriba · {solvedCount} / {rooms.length} cifre trovate
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-[#0e2847]">
            Il Taccuino di Roby
          </h1>
          <p className="text-sm text-[#525b66] leading-relaxed max-w-2xl">
            Qui trovi tutte le 10 cifre segrete e gli appunti raccolti nelle stanze dei Sumeri e dei Babilonesi.
          </p>
        </div>

        {/* Collected 10-digit code display */}
        <div className="shrink-0">
          <p className="text-xs text-[#525b66] mb-2">Codice raccolto (10 cifre)</p>
          <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5">
            {rooms.map((r) => {
              const digit = progress.unlockedDigits[r.id];
              return (
                <div
                  key={r.id}
                  title={`Stanza ${r.id}: ${r.shortTitle}`}
                  className={`w-9 h-11 rounded-lg border font-mono text-lg font-bold flex items-center justify-center tabular-nums ${
                    digit !== undefined
                      ? 'bg-[#f9f1dc] border-[#b88218] text-[#0e2847]'
                      : 'bg-[#f7f3ea] border-[#d8ceb8] text-[#878e96]'
                  }`}
                >
                  {digit !== undefined ? digit : '?'}
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 10 Room summaries */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {rooms.map((room) => {
          const solved = progress.solvedRoomIds.includes(room.id);
          return (
            <div
              key={room.id}
              className={`rounded-2xl border p-5 flex flex-col justify-between gap-4 ${
                solved ? 'bg-white border-[#12613b]/35' : 'bg-[#fbfaf6] border-[#d8ceb8]'
              }`}
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#163d69]">
                    {room.numberLabel} · {room.civilization}
                  </span>
                  {solved ? (
                    <span className="inline-flex items-center gap-1 text-xs font-bold text-[#12613b] tabular-nums">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Cifra {progress.unlockedDigits[room.id]}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1 text-xs text-[#525b66]">
                      <Lock className="w-3.5 h-3.5" />
                      Chiusa
                    </span>
                  )}
                </div>

                <h2 className="font-display text-xl font-bold text-[#0e2847]">
                  {room.title}
                </h2>

                {solved ? (
                  <>
                    <p className="text-sm text-[#1c2430] leading-relaxed">
                      {room.notebookSummary}
                    </p>
                    <ul className="space-y-1.5 pt-2 border-t border-[#ede6d6] text-xs text-[#525b66]">
                      {room.notebookKeyFacts.map((fact) => (
                        <li key={fact} className="flex items-start gap-2">
                          <span className="text-[#b88218] font-bold">•</span>
                          <span>{fact}</span>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : (
                  <p className="text-sm text-[#525b66] leading-relaxed">
                    Completa le prove in questa stanza per sbloccare gli appunti storici e scoprire la cifra n° {room.id}.
                  </p>
                )}
              </div>

              <div className="pt-2">
                <button
                  type="button"
                  onClick={() => {
                    playClick(muted);
                    onSelectRoom(room.id);
                  }}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#e6eef7] text-[#163d69] text-xs font-semibold hover:bg-[#d3e2f2] transition-colors whitespace-nowrap shrink-0"
                >
                  {solved ? 'Rivedi stanza' : 'Entra nella stanza'}
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="flex justify-center pt-2">
        <button
          type="button"
          onClick={() => {
            playClick(muted);
            onGoToDoor();
          }}
          className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#163d69] text-white text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0"
        >
          <Unlock className="w-4 h-4" />
          Vai alla Porta Finale
        </button>
      </div>
    </div>
  );
};
