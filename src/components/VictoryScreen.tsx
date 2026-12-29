import React from 'react';
import { Award, CheckCircle2, Printer, RotateCcw } from 'lucide-react';
import { GameProgress, RoomData } from '../types/game';
import { RobyAvatar } from './BabylonIllustrations';
import { playClick } from '../utils/sound';

const TABLET_BG_SRC = '/src/assets/images/mesopotamian_tablet_diploma_1798551017336.jpg';

interface VictoryScreenProps {
  rooms: RoomData[];
  progress: GameProgress;
  muted: boolean;
  onPlayerNameChange: (name: string) => void;
  onPlayAgain: () => void;
  onReviewNotebook: () => void;
}

function formatDuration(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${mins} min ${String(secs).padStart(2, '0')} s`;
}

export const VictoryScreen: React.FC<VictoryScreenProps> = ({
  rooms,
  progress,
  muted,
  onPlayerNameChange,
  onPlayAgain,
  onReviewNotebook,
}) => {
  const displayName = progress.playerName.trim() || 'Roby';

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8 animate-fade-up">
      {/* Celebratory Header */}
      <div className="text-center space-y-2 no-print">
        <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-[#e3b24c] text-[#0e2847]">
          <Award className="w-7 h-7" />
        </div>
        <p className="text-xs font-semibold text-[#b88218]">
          Missione compiuta · La Porta di Ishtar si è aperta
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#0e2847]">
          Bravissimo, {displayName}!
        </h1>
      </div>

      {/* ANCIENT MESOPOTAMIAN CLAY TABLET DIPLOMA */}
      <section
        id="printable-tablet"
        className="relative mx-auto w-full max-w-3xl aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#b88218] shadow-xl bg-[#d6b37d]"
        aria-label={`Antica tavoletta mesopotamica ufficiale per ${displayName}`}
      >
        <img
          src={TABLET_BG_SRC}
          alt="Antica tavoletta mesopotamica di argilla cotta incisa con segni cuneiformi e stelle di Ishtar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Engraved Diploma Content centered neatly inside the smooth inner clay rectangle */}
        <div className="absolute inset-x-[20%] inset-y-[23%] flex flex-col items-center justify-between text-center px-2 py-1 sm:py-2 text-[#2a1c0e]">
          <div className="space-y-0.5 sm:space-y-1">
            <p className="text-[9px] sm:text-xs font-bold tracking-[0.16em] carved-stone-label">
              TAVOLETTA UFFICIALE DELLO ZIGGURAT
            </p>
            <p className="text-[10px] sm:text-xs text-[#4a3216] font-semibold">
              Esploratore dei Sumeri e dei Babilonesi
            </p>
          </div>

          {/* 4 Inscribed Result Metrics */}
          <div className="w-full grid grid-cols-2 gap-x-3 gap-y-2 sm:gap-y-2.5 py-1.5 sm:py-2.5 border-y border-[#6e4c21]/45">
            <div>
              <p className="text-[9px] sm:text-[11px] font-semibold carved-stone-label">
                Risposte esatte
              </p>
              <p className="font-mono text-sm sm:text-2xl font-bold text-[#125534] tabular-nums drop-shadow-[0_1px_0_rgba(255,240,206,0.55)]">
                {progress.correctAnswers}
              </p>
            </div>
            <div>
              <p className="text-[9px] sm:text-[11px] font-semibold carved-stone-label">
                Risposte sbagliate
              </p>
              <p className="font-mono text-sm sm:text-2xl font-bold text-[#7d1f18] tabular-nums drop-shadow-[0_1px_0_rgba(255,240,206,0.55)]">
                {progress.mistakes}
              </p>
            </div>
            <div>
              <p className="text-[9px] sm:text-[11px] font-semibold carved-stone-label">
                Tempo porta finale
              </p>
              <p className="font-mono text-xs sm:text-lg font-bold text-[#261607] tabular-nums drop-shadow-[0_1px_0_rgba(255,240,206,0.55)]">
                {formatDuration(progress.elapsedSeconds)}
              </p>
            </div>
            <div>
              <p className="text-[9px] sm:text-[11px] font-semibold carved-stone-label">
                Indizi usati
              </p>
              <p className="font-mono text-xs sm:text-lg font-bold text-[#261607] tabular-nums drop-shadow-[0_1px_0_rgba(255,240,206,0.55)]">
                {progress.hintsUsed}
              </p>
            </div>
          </div>

          {/* Large, Crisp Stone-Carved Player Name (replaces the 10-digit code) */}
          <div className="w-full pt-0.5 sm:pt-1 space-y-0.5">
            <p className="text-[8px] sm:text-[10px] font-bold tracking-[0.2em] uppercase carved-stone-label">
              Nome inciso nella pietra
            </p>
            <h2
              className={`font-display font-black uppercase leading-none carved-stone-name break-words ${
                displayName.length > 16
                  ? 'text-lg sm:text-2xl md:text-3xl'
                  : displayName.length > 10
                    ? 'text-xl sm:text-3xl md:text-[2.35rem]'
                    : 'text-2xl sm:text-4xl md:text-[2.9rem]'
              }`}
            >
              {displayName}
            </h2>
          </div>
        </div>
      </section>

      {/* Optional name editor + print/replay actions */}
      <div className="max-w-3xl mx-auto space-y-5 no-print">
        <div className="rounded-2xl border border-[#d8ceb8] bg-white p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex-1 min-w-0">
            <label
              htmlFor="victory-player-name"
              className="block text-xs font-semibold text-[#163d69] mb-1"
            >
              Personalizza il nome inciso sulla tavoletta
            </label>
            <input
              id="victory-player-name"
              type="text"
              maxLength={28}
              value={progress.playerName}
              onChange={(e) => onPlayerNameChange(e.target.value)}
              placeholder="Roby"
              className="w-full max-w-xs px-3 py-2 rounded-lg border border-[#d8ceb8] bg-[#f7f3ea] text-sm font-semibold text-[#0e2847] focus:outline-none focus:border-[#163d69]"
            />
          </div>

          <button
            type="button"
            onClick={() => {
              playClick(muted);
              window.print();
            }}
            className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#b88218] text-white text-sm font-semibold hover:bg-[#996b12] transition-colors whitespace-nowrap shrink-0"
          >
            <Printer className="w-4 h-4" />
            Stampa tavoletta
          </button>
        </div>

        {/* Dressed Roby & Room 10 Recap */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-stretch">
          <RobyAvatar
            photo="babylonianScribe"
            aspectClass="aspect-[3/4]"
            roundedClass="rounded-2xl"
            className="border border-[#d8ceb8]"
          />
          <RobyAvatar
            photo="sumerianHero"
            aspectClass="aspect-[3/4]"
            roundedClass="rounded-2xl"
            className="border-2 border-[#b88218]"
          />
          <div className="rounded-2xl bg-[#e6f4ec] border border-[#12613b]/25 p-5 flex flex-col justify-between gap-3">
            <div className="space-y-2">
              <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#12613b]">
                <CheckCircle2 className="w-4 h-4" />
                Impresa completata
              </p>
              <p className="text-xs sm:text-sm text-[#1c2430] leading-relaxed">
                Tutte le <strong>{rooms.length} stanze</strong> sui Sumeri e sui Babilonesi sono state esplorate con successo!
              </p>
            </div>
            <p className="text-xs font-mono text-[#12613b] tabular-nums">
              Cifre trovate: {progress.solvedRoomIds.length} / {rooms.length}
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={() => {
              playClick(muted);
              onPlayAgain();
            }}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#163d69] text-white text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Gioca di nuovo
          </button>
          <button
            type="button"
            onClick={() => {
              playClick(muted);
              onReviewNotebook();
            }}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#d8ceb8] bg-white text-[#163d69] text-sm font-semibold hover:border-[#163d69] transition-colors whitespace-nowrap shrink-0"
          >
            Rivedi il Taccuino
          </button>
        </div>
      </div>
    </div>
  );
};
