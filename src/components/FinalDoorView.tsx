import React, { useState } from 'react';
import {
  ChevronUp,
  ChevronDown,
  Unlock,
  CheckCircle2,
  XCircle,
  ArrowRight,
  Lock,
  BookOpen,
} from 'lucide-react';
import { GameProgress, RoomData } from '../types/game';
import { SECRET_CODE } from '../data/rooms';
import { ZigguratDoorSvg, RobyAvatar } from './BabylonIllustrations';
import { playClick, playDial, playVictory, playWrong } from '../utils/sound';

interface FinalDoorViewProps {
  rooms: RoomData[];
  progress: GameProgress;
  muted: boolean;
  onSelectRoom: (roomId: number) => void;
  onOpenNotebook: () => void;
  onDoorAttemptFail: () => void;
  onDoorUnlocked: () => void;
}

export const FinalDoorView: React.FC<FinalDoorViewProps> = ({
  rooms,
  progress,
  muted,
  onSelectRoom,
  onOpenNotebook,
  onDoorAttemptFail,
  onDoorUnlocked,
}) => {
  const [digits, setDigits] = useState<number[]>(() =>
    progress.doorUnlocked
      ? [...SECRET_CODE]
      : rooms.map((r) => progress.unlockedDigits[r.id] ?? 0)
  );
  const [feedback, setFeedback] = useState<string | null>(null);
  const [wrongPositions, setWrongPositions] = useState<number[]>([]);
  const [shakeKey, setShakeKey] = useState(0);
  const [opening, setOpening] = useState(progress.doorUnlocked);

  const changeDigit = (index: number, delta: 1 | -1) => {
    if (opening) return;
    playDial(muted);
    setDigits((prev) => {
      const next = [...prev];
      next[index] = (next[index] + delta + 10) % 10;
      return next;
    });
    setFeedback(null);
    setWrongPositions([]);
  };

  const handleTryUnlock = () => {
    if (opening) return;
    const mismatches: number[] = [];
    SECRET_CODE.forEach((expected, i) => {
      if (digits[i] !== expected) mismatches.push(i);
    });

    if (mismatches.length === 0) {
      playVictory(muted);
      setOpening(true);
      setFeedback(null);
      setWrongPositions([]);
      window.setTimeout(() => {
        onDoorUnlocked();
      }, 1250);
    } else {
      playWrong(muted);
      setWrongPositions(mismatches);
      setShakeKey((k) => k + 1);
      onDoorAttemptFail();
      const firstMissing = mismatches[0];
      const missingRoom = rooms[firstMissing];
      const hasSolvedRoom = progress.solvedRoomIds.includes(missingRoom.id);
      setFeedback(
        hasSolvedRoom
          ? `Quasi! Controlla il disco n° ${firstMissing + 1} (${missingRoom.shortTitle}): verifica nel Taccuino di Roby.`
          : `Il disco n° ${firstMissing + 1} non è ancora giusto: esplora la ${missingRoom.numberLabel} (${missingRoom.shortTitle}) per trovare la cifra!`
      );
    }
  };

  const fillFromNotebook = () => {
    playClick(muted);
    setDigits(rooms.map((r) => progress.unlockedDigits[r.id] ?? 0));
    setFeedback(null);
    setWrongPositions([]);
  };

  const collectedCount = progress.solvedRoomIds.length;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-10 space-y-8 animate-fade-up">
      <div className="text-center space-y-2 max-w-2xl mx-auto">
        <p className="text-xs font-semibold text-[#b88218]">
          Santuario della Porta di Ishtar · Cifre raccolte {collectedCount} / {rooms.length}
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e2847]">
          La Porta Finale dello Ziggurat
        </h1>
        <p className="text-sm sm:text-base text-[#525b66] leading-relaxed">
          Gira i 10 dischi di bronzo per comporre il codice segreto formato dalle cifre scoperte nelle stanze dei Sumeri e dei Babilonesi.
        </p>
      </div>

      {/* Sliding Door Stage */}
      <div className="max-w-4xl mx-auto space-y-6">
        <ZigguratDoorSvg opened={opening} />

        {/* Brass 10-dial Lock Panel */}
        <div
          key={shakeKey}
          className={`rounded-2xl lapis-mosaic-bg border border-[#b88218]/60 p-4 sm:p-7 space-y-6 ${
            wrongPositions.length > 0 ? 'animate-shake' : ''
          }`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3 text-xs text-[#f9f1dc]/85">
            <span className="inline-flex items-center gap-1.5 font-semibold text-[#e3b24c]">
              {opening ? <Unlock className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
              Serratura a 10 cifre (una per stanza)
            </span>
            {collectedCount > 0 && !opening && (
              <button
                type="button"
                onClick={fillFromNotebook}
                className="text-xs underline underline-offset-4 text-[#f9f1dc] hover:text-[#e3b24c] transition-colors whitespace-nowrap shrink-0"
              >
                Inserisci cifre trovate
              </button>
            )}
          </div>

          <div className="grid grid-cols-5 gap-2 sm:gap-3.5 max-w-2xl mx-auto">
            {rooms.map((room, i) => {
              const isSolved = progress.solvedRoomIds.includes(room.id);
              const isMismatch = wrongPositions.includes(i);
              return (
                <div key={room.id} className="flex flex-col items-center gap-1.5">
                  <button
                    type="button"
                    disabled={opening}
                    onClick={() => changeDigit(i, 1)}
                    aria-label={`Aumenta cifra ${i + 1} (${room.shortTitle})`}
                    className="w-full h-9 rounded-lg bg-[#1c4b80] text-[#f9f1dc] hover:bg-[#265f9e] disabled:opacity-40 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e3b24c]"
                  >
                    <ChevronUp className="w-4 h-4" />
                  </button>

                  <div
                    className={`w-full aspect-[4/5] rounded-xl border-2 flex items-center justify-center font-mono text-2xl sm:text-3xl font-bold tabular-nums transition-colors ${
                      opening
                        ? 'bg-[#e6f4ec] border-[#12613b] text-[#12613b]'
                        : isMismatch
                        ? 'bg-[#fbeae8] border-[#d9534f] text-[#7a1c15]'
                        : 'bg-[#f7f3ea] border-[#e3b24c] text-[#0e2847]'
                    }`}
                    aria-live="polite"
                  >
                    {digits[i]}
                  </div>

                  <button
                    type="button"
                    disabled={opening}
                    onClick={() => changeDigit(i, -1)}
                    aria-label={`Diminuisci cifra ${i + 1} (${room.shortTitle})`}
                    className="w-full h-9 rounded-lg bg-[#1c4b80] text-[#f9f1dc] hover:bg-[#265f9e] disabled:opacity-40 flex items-center justify-center transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#e3b24c]"
                  >
                    <ChevronDown className="w-4 h-4" />
                  </button>

                  <span className="text-[10px] font-medium text-[#f9f1dc]/85 text-center leading-tight">
                    {i + 1}. {room.shortTitle}
                    {isSolved && !opening ? ' ✓' : ''}
                  </span>
                </div>
              );
            })}
          </div>

          {feedback && (
            <div className="max-w-2xl mx-auto p-3.5 rounded-xl bg-[#fbeae8] border border-[#a6261d]/40 text-sm text-[#7a1c15] flex items-start gap-2.5 animate-fade-up">
              <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#a6261d]" />
              <span>{feedback}</span>
            </div>
          )}

          {opening && (
            <div className="max-w-2xl mx-auto p-4 rounded-xl bg-[#e6f4ec] border border-[#12613b]/40 text-sm text-[#0e4429] flex items-center justify-center gap-2 font-semibold animate-fade-up">
              <CheckCircle2 className="w-5 h-5 text-[#12613b]" />
              <span>Codice esatto! La porta dello Ziggurat si sta aprendo…</span>
            </div>
          )}

          <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
            {!opening ? (
              <button
                type="button"
                onClick={handleTryUnlock}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#e3b24c] text-[#0e2847] text-base font-bold hover:bg-[#ecc268] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
              >
                <Unlock className="w-5 h-5" />
                Apri la porta
              </button>
            ) : (
              <button
                type="button"
                onClick={() => onDoorUnlocked()}
                className="inline-flex items-center gap-2 px-7 py-3 rounded-xl bg-[#12613b] text-white text-base font-bold hover:bg-[#0e4d2f] transition-colors whitespace-nowrap shrink-0"
              >
                Vai al diploma finale
                <ArrowRight className="w-5 h-5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Clue Recap & Dressed Roby */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch pt-2">
        <div className="lg:col-span-2 rounded-2xl border border-[#d8ceb8] bg-white p-5 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg font-bold text-[#0e2847]">
              Riepilogo delle 10 stanze
            </h2>
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                onOpenNotebook();
              }}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#163d69] hover:underline whitespace-nowrap shrink-0"
            >
              <BookOpen className="w-3.5 h-3.5" />
              Apri Taccuino
            </button>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 divide-y sm:divide-y-0 divide-[#ede6d6]">
            {rooms.map((room) => {
              const solved = progress.solvedRoomIds.includes(room.id);
              return (
                <div
                  key={room.id}
                  className="py-2 flex items-center justify-between gap-2 text-sm border-b border-[#ede6d6]"
                >
                  <div className="min-w-0">
                    <span className="font-semibold text-[#1c2430] truncate block">
                      {room.id}. {room.shortTitle}
                    </span>
                    <span className="text-[11px] text-[#525b66]">
                      {room.civilization}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      playClick(muted);
                      onSelectRoom(room.id);
                    }}
                    className={`px-2.5 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors tabular-nums ${
                      solved
                        ? 'bg-[#e6f4ec] text-[#12613b] hover:bg-[#d5ebd9]'
                        : 'bg-[#e6eef7] text-[#163d69] hover:bg-[#d3e2f2]'
                    }`}
                  >
                    {solved ? `Cifra ${progress.unlockedDigits[room.id]}` : 'Apri'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        <div className="rounded-2xl border border-[#d8ceb8] bg-white p-5 flex flex-col justify-between gap-4">
          <RobyAvatar
            photo="sumerianHero"
            aspectClass="aspect-[3/4]"
            roundedClass="rounded-xl"
            className="w-full border border-[#ede6d6]"
          />
          <p className="text-sm text-[#1c2430] leading-relaxed">
            «Ogni stanza custodisce una cifra unica da 0 a 9. Mettendole tutte insieme apriremo la Porta di Ishtar!»
          </p>
        </div>
      </div>
    </div>
  );
};
