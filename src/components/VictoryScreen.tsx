import React, { useLayoutEffect, useRef } from 'react';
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
  const nameBoxRef = useRef<HTMLDivElement | null>(null);
  const nameTextRef = useRef<HTMLHeadingElement | null>(null);

  useLayoutEffect(() => {
    const fitName = () => {
      const container = nameBoxRef.current;
      const textEl = nameTextRef.current;
      if (!container || !textEl) return;

      const style = window.getComputedStyle(container);
      const padX = parseFloat(style.paddingLeft) + parseFloat(style.paddingRight);
      const maxWidth = Math.max(0, container.clientWidth - padX);
      const boxHeight = container.clientHeight;
      if (maxWidth <= 0 || boxHeight <= 0) return;

      const maxPx = Math.min(68, Math.max(18, Math.floor(boxHeight * 0.68)));
      const minPx = 10;

      textEl.style.fontSize = `${maxPx}px`;
      const naturalWidth = textEl.scrollWidth;

      let targetPx = maxPx;
      if (naturalWidth > maxWidth && naturalWidth > 0) {
        targetPx = Math.max(minPx, Math.floor(maxPx * (maxWidth / naturalWidth) * 0.96));
        textEl.style.fontSize = `${targetPx}px`;
        while (textEl.scrollWidth > maxWidth && targetPx > minPx) {
          targetPx -= 1;
          textEl.style.fontSize = `${targetPx}px`;
        }
      }
    };

    fitName();

    const container = nameBoxRef.current;
    const resizeObserver =
      typeof ResizeObserver !== 'undefined' && container
        ? new ResizeObserver(() => fitName())
        : null;
    if (resizeObserver && container) {
      resizeObserver.observe(container);
    }

    let cancelled = false;
    if (typeof document !== 'undefined' && 'fonts' in document) {
      document.fonts.ready.then(() => {
        if (!cancelled) fitName();
      });
    }

    window.addEventListener('beforeprint', fitName);
    window.addEventListener('afterprint', fitName);

    return () => {
      cancelled = true;
      resizeObserver?.disconnect();
      window.removeEventListener('beforeprint', fitName);
      window.removeEventListener('afterprint', fitName);
    };
  }, [displayName]);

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

      {/* ANCIENT MESOPOTAMIAN STONE TABLET — CARVED NAME (SINGLE LINE) + 4 STATS */}
      <section
        id="printable-tablet"
        className="relative mx-auto w-full max-w-3xl aspect-[4/3] rounded-2xl overflow-hidden border-2 border-[#b88218] shadow-xl bg-[#d6b37d]"
        aria-label={`Antica tavoletta di pietra scolpita con il nome ${displayName} e i risultati finali`}
      >
        <img
          src={TABLET_BG_SRC}
          alt="Antica tavoletta mesopotamica di pietra incisa con segni cuneiformi e stelle di Ishtar"
          referrerPolicy="no-referrer"
          className="absolute inset-0 w-full h-full object-cover"
        />

        {/* Inner smooth stone panel */}
        <div className="absolute inset-x-[22%] inset-y-[26%] flex flex-col items-center justify-between text-center px-2 sm:px-4 py-1 sm:py-2">
          {/* Single-line auto-fitted carved player name */}
          <div
            ref={nameBoxRef}
            className="w-full flex-1 flex items-center justify-center overflow-hidden px-1 min-h-0"
          >
            <h2
              ref={nameTextRef}
              className="font-display font-bold uppercase whitespace-nowrap shrink-0 leading-none select-text stone-carved-text"
            >
              {displayName}
            </h2>
          </div>

          {/* Subtle engraved divider */}
          <div className="w-4/5 stone-carved-divider my-1 sm:my-2" aria-hidden="true" />

          {/* 4 Carved Metrics */}
          <div className="w-full grid grid-cols-2 gap-x-2 sm:gap-x-6 gap-y-1.5 sm:gap-y-2.5 pb-1 sm:pb-2">
            <div>
              <p className="text-[8px] sm:text-xs font-semibold uppercase tracking-[0.06em] stone-carved-subtle">
                Risposte esatte
              </p>
              <p className="font-mono text-sm sm:text-2xl font-bold tabular-nums leading-tight stone-carved-subtle">
                {progress.correctAnswers}
              </p>
            </div>
            <div>
              <p className="text-[8px] sm:text-xs font-semibold uppercase tracking-[0.06em] stone-carved-subtle">
                Errori
              </p>
              <p className="font-mono text-sm sm:text-2xl font-bold tabular-nums leading-tight stone-carved-subtle">
                {progress.mistakes}
              </p>
            </div>
            <div>
              <p className="text-[8px] sm:text-xs font-semibold uppercase tracking-[0.06em] stone-carved-subtle">
                Tempo utilizzato
              </p>
              <p className="font-mono text-[11px] sm:text-lg font-bold tabular-nums leading-tight whitespace-nowrap stone-carved-subtle">
                {formatDuration(progress.elapsedSeconds)}
              </p>
            </div>
            <div>
              <p className="text-[8px] sm:text-xs font-semibold uppercase tracking-[0.06em] stone-carved-subtle">
                Indizi usati
              </p>
              <p className="font-mono text-sm sm:text-2xl font-bold tabular-nums leading-tight stone-carved-subtle">
                {progress.hintsUsed}
              </p>
            </div>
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
              Personalizza il nome scolpito sulla tavoletta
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
          <div className="rounded-2xl bg-[#e6f4ec] border border-[#12613b]/25 p-5 flex flex-col justify-center gap-3">
            <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#12613b]">
              <CheckCircle2 className="w-4 h-4" />
              Impresa completata
            </p>
            <p className="text-xs sm:text-sm text-[#1c2430] leading-relaxed">
              Tutte le <strong>{rooms.length} stanze</strong> sui Sumeri e sui Babilonesi sono state esplorate con successo!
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
