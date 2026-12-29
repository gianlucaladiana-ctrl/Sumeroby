import React from 'react';
import { ArrowRight, CheckCircle2, Lock, ZoomIn } from 'lucide-react';
import { GameProgress, RoomData } from '../types/game';
import { CHAMBER_SCENES } from '../data/rooms';
import { RobyAvatar } from './BabylonIllustrations';
import { LightboxImage } from './ImageLightboxModal';
import { playClick } from '../utils/sound';

interface TitleScreenProps {
  rooms: RoomData[];
  progress: GameProgress;
  muted: boolean;
  onPlayerNameChange: (name: string) => void;
  onStart: () => void;
  onSelectRoom: (roomId: number) => void;
  onGoToDoor: () => void;
  onZoomImage: (image: LightboxImage) => void;
}

export const TitleScreen: React.FC<TitleScreenProps> = ({
  rooms,
  progress,
  muted,
  onPlayerNameChange,
  onStart,
  onSelectRoom,
  onGoToDoor,
  onZoomImage,
}) => {
  const hasProgress =
    progress.solvedRoomIds.length > 0 || progress.completedStages.length > 0;

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12 animate-fade-up">
      {/* Balanced 2-Column Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
        <div className="lg:col-span-6 flex flex-col justify-between gap-6 py-2">
          <div className="space-y-4">
            <p className="text-xs font-semibold text-[#b88218]">
              Quarta elementare · Storia · Sumeri e Babilonesi
            </p>
            <h1 className="font-display text-3xl sm:text-5xl font-bold text-[#0e2847] leading-[1.12]">
              Aiuta Roby a uscire dalle 10 stanze dello Ziggurat
            </h1>
            <p className="text-base sm:text-lg text-[#525b66] leading-relaxed max-w-xl">
              Roby è entrato in un antico Ziggurat della Mesopotamia con la sua tunica da scriba ed esploratore. Attraversa tutte le{' '}
              <strong className="font-semibold text-[#1c2430]">10 stanze dei Sumeri e dei Babilonesi</strong>{' '}
              per scoprire le 10 cifre segrete e aprire la Porta di Ishtar.
            </p>

            {/* Clean Player Name Input for final Mesopotamian Tablet Diploma */}
            <div className="max-w-xs pt-1">
              <label
                htmlFor="player-name-input"
                className="block text-xs font-semibold text-[#163d69] mb-1.5"
              >
                Nome del giocatore (per la tavoletta finale)
              </label>
              <input
                id="player-name-input"
                type="text"
                maxLength={28}
                value={progress.playerName}
                onChange={(e) => onPlayerNameChange(e.target.value)}
                placeholder="Roby"
                className="w-full px-3.5 py-2.5 rounded-xl border border-[#d8ceb8] bg-white text-sm font-semibold text-[#0e2847] focus:outline-none focus:border-[#163d69] focus:ring-2 focus:ring-[#163d69]/20"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                onStart();
              }}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-[#163d69] text-white text-base font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69]"
            >
              {hasProgress ? 'Continua avventura' : 'Inizia avventura'}
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => {
                playClick(muted);
                onGoToDoor();
              }}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl border border-[#d8ceb8] bg-white text-[#163d69] text-base font-semibold hover:border-[#163d69] transition-colors whitespace-nowrap shrink-0"
            >
              <Lock className="w-4 h-4" />
              Porta finale
            </button>
          </div>

          {/* Unboxed metadata line */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#525b66] pt-2 border-t border-[#d8ceb8]">
            <span>10 camere illustrate dello Ziggurat</span>
            <span aria-hidden="true">·</span>
            <span>Sumeri e Babilonesi</span>
            <span aria-hidden="true">·</span>
            <span>Scelta multipla, collegamenti e ordinamenti</span>
          </div>
        </div>

        {/* Hero Visual Showcase: Attached Ishtar Sanctuary + Dressed Roby + Observatory */}
        <div className="lg:col-span-6 grid grid-cols-12 gap-3 items-stretch">
          <div className="col-span-7 flex">
            <RobyAvatar
              photo="sumerianHero"
              aspectClass="aspect-[3/4] lg:aspect-auto lg:h-full"
              roundedClass="rounded-2xl"
              className="w-full border border-[#b88218]/60"
            />
          </div>
          <div className="col-span-5 flex flex-col gap-3">
            {(['ishtar', 'astronomy', 'rivers'] as const).map((key, idx) => {
              const scene = CHAMBER_SCENES[key];
              return (
                <button
                  key={key}
                  type="button"
                  onClick={() =>
                    onZoomImage({
                      src: scene.src,
                      alt: scene.alt,
                      title: scene.caption,
                      subtitle: 'Interno dello Ziggurat',
                    })
                  }
                  aria-label={`Ingrandisci: ${scene.caption}`}
                  className={`group relative overflow-hidden rounded-2xl border bg-[#0e2847] aspect-[16/9] cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69] ${
                    idx === 0 ? 'border-[#b88218]/60 flex-1' : 'border-[#d8ceb8]'
                  }`}
                >
                  <img
                    src={scene.src}
                    alt={scene.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <span className="absolute top-2 right-2 w-7 h-7 rounded-lg bg-[#0e2847]/75 text-[#f9f1dc] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                    <ZoomIn className="w-3.5 h-3.5" />
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* Babylonian frieze divider */}
      <div className="babylon-frieze rounded-full opacity-90" aria-hidden="true" />

      {/* 10-Room Expedition Grid with miniature Ziggurat interior previews */}
      <section className="space-y-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-[#0e2847]">
            Le 10 stanze dello Ziggurat
          </h2>
          <p className="text-xs text-[#525b66] font-mono tabular-nums">
            Cifre sbloccate: {progress.solvedRoomIds.length} / {rooms.length}
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3.5">
          {rooms.map((room) => {
            const solved = progress.solvedRoomIds.includes(room.id);
            const scene = CHAMBER_SCENES[room.scene];
            return (
              <button
                key={room.id}
                type="button"
                onClick={() => {
                  playClick(muted);
                  onSelectRoom(room.id);
                }}
                className={`group text-left rounded-2xl border overflow-hidden flex flex-col justify-between transition-all duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69] ${
                  solved
                    ? 'bg-white border-[#12613b]/45 hover:border-[#12613b]'
                    : 'bg-white border-[#d8ceb8] hover:border-[#163d69]'
                }`}
              >
                <div className="relative overflow-hidden aspect-[16/9] w-full bg-[#0e2847]">
                  <img
                    src={scene.src}
                    alt={scene.alt}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                    style={{
                      objectPosition: scene.objectPosition,
                      filter: scene.filter,
                    }}
                  />
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{
                      background:
                        'linear-gradient(180deg, rgba(14,40,71,0.08) 0%, rgba(10,18,28,0.68) 100%)',
                    }}
                  />
                  <div className="absolute bottom-2 inset-x-2.5 flex items-center justify-between text-xs font-mono font-bold text-[#f9f1dc]">
                    <span className="tabular-nums">
                      {String(room.id).padStart(2, '0')}.
                    </span>
                    {solved ? (
                      <span className="inline-flex items-center gap-1 text-[#7be0a7] tabular-nums">
                        <CheckCircle2 className="w-3.5 h-3.5" />
                        {progress.unlockedDigits[room.id]}
                      </span>
                    ) : (
                      <span className="text-[#e3b24c]">?</span>
                    )}
                  </div>
                </div>

                <div className="p-3.5 space-y-1 flex-1 flex flex-col justify-between">
                  <h3 className="font-semibold text-sm text-[#0e2847] leading-snug">
                    {room.title}
                  </h3>
                  <p className="text-[11px] text-[#525b66] leading-snug pt-1">
                    {room.civilization}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
};
