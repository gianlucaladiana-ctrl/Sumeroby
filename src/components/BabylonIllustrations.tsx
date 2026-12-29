import React, { useState } from 'react';
import { User, CheckCircle2, Lock, ZoomIn } from 'lucide-react';
import { CHAMBER_SCENES, ROBY_PHOTOS } from '../data/rooms';
import { ChamberSceneId, CivilizationTag, RobyPhotoId } from '../types/game';

interface RobyAvatarProps {
  photo: RobyPhotoId;
  className?: string;
  aspectClass?: string;
  roundedClass?: string;
}

export const RobyAvatar: React.FC<RobyAvatarProps> = ({
  photo,
  className = '',
  aspectClass = 'aspect-[3/4]',
  roundedClass = 'rounded-xl',
}) => {
  const [failed, setFailed] = useState(false);
  const meta = ROBY_PHOTOS[photo];

  if (failed) {
    return (
      <div
        className={`${aspectClass} ${roundedClass} bg-gradient-to-br from-[#163d69] to-[#0e2847] flex flex-col items-center justify-center text-[#f9f1dc] border border-[#b88218]/40 ${className}`}
        aria-label={meta.alt}
      >
        <User className="w-8 h-8 text-[#e3b24c]" />
        <span className="mt-1 text-xs font-semibold">Roby</span>
      </div>
    );
  }

  return (
    <div
      className={`overflow-hidden bg-[#1e2430] ${aspectClass} ${roundedClass} ${className}`}
    >
      <img
        src={meta.src}
        alt={meta.alt}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="w-full h-full object-cover"
        style={{ objectPosition: meta.objectPosition }}
      />
    </div>
  );
};

interface ChamberViewportProps {
  scene: ChamberSceneId;
  roomNumber: number;
  civilization: CivilizationTag;
  totalStages: number;
  completedStages: number;
  isSolved: boolean;
  unlockedDigit?: number;
  onZoom?: () => void;
  className?: string;
}

/** Atmospheric 3D-style Ziggurat interior chamber viewer with glowing wall-niche gems and click-to-zoom */
export const ChamberViewport: React.FC<ChamberViewportProps> = ({
  scene,
  roomNumber,
  civilization,
  totalStages,
  completedStages,
  isSolved,
  unlockedDigit,
  onZoom,
  className = '',
}) => {
  const [failed, setFailed] = useState(false);
  const meta = CHAMBER_SCENES[scene];
  const gemCount = Math.max(2, totalStages + 1); // stages + final riddle

  const innerContent = (
    <>
      {!failed ? (
        <img
          src={meta.src}
          alt={meta.alt}
          referrerPolicy="no-referrer"
          onError={() => setFailed(true)}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          style={{
            objectPosition: meta.objectPosition,
            filter: meta.filter,
          }}
        />
      ) : (
        <div
          className="w-full h-full flex items-center justify-center text-[#f9f1dc]"
          style={{
            background: 'linear-gradient(135deg, #163d69 0%, #0e2847 100%)',
          }}
        >
          <span className="font-display text-lg">{meta.caption}</span>
        </div>
      )}

      {/* Subtle vignette + bottom readability scrim */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'linear-gradient(180deg, rgba(14,40,71,0.28) 0%, rgba(14,40,71,0) 38%, rgba(10,18,28,0.82) 100%)',
        }}
      />

      {/* Glowing stone gems on the left edge (echoing ancient escape-room alcove lights) */}
      <div
        className="absolute left-3 top-1/2 -translate-y-1/2 flex flex-col gap-2"
        aria-label={`Stato prove della stanza ${roomNumber}`}
      >
        {Array.from({ length: gemCount }).map((_, idx) => {
          const isRiddleGem = idx === gemCount - 1;
          const lit = isRiddleGem ? isSolved : idx < completedStages;
          return (
            <div
              key={idx}
              className="w-3.5 h-5 rounded-sm border transition-all duration-300"
              style={{
                backgroundColor: lit ? meta.accentGlow : 'rgba(14, 24, 38, 0.72)',
                borderColor: lit ? '#ffffff' : 'rgba(227, 178, 76, 0.45)',
                boxShadow: lit ? `0 0 10px ${meta.accentGlow}` : 'none',
              }}
              title={
                isRiddleGem
                  ? lit
                    ? 'Cifra sbloccata'
                    : 'Enigma cifra da risolvere'
                  : lit
                  ? `Prova ${idx + 1} completata`
                  : `Prova ${idx + 1} da completare`
              }
            />
          );
        })}
      </div>

      {/* Subtle zoom cue button badge in top-right when zoomable */}
      {onZoom && (
        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#0e2847]/80 text-[#f9f1dc] text-[11px] font-semibold border border-[#e3b24c]/45 group-hover:bg-[#e3b24c] group-hover:text-[#0e2847] transition-colors">
          <ZoomIn className="w-3.5 h-3.5" />
          <span>Ingrandisci</span>
        </span>
      )}

      {/* Bottom caption strip */}
      <div className="absolute inset-x-0 bottom-0 px-4 py-3 flex items-end justify-between gap-3 text-left">
        <div className="min-w-0">
          <p className="text-[11px] font-semibold text-[#e3b24c] truncate">
            Stanza {roomNumber} · {civilization}
          </p>
          <p className="text-xs sm:text-sm font-medium text-[#f9f1dc] truncate">
            {meta.caption}
          </p>
        </div>

        <div className="shrink-0">
          {isSolved && unlockedDigit !== undefined ? (
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#12613b]/95 text-white font-mono text-xs font-bold tabular-nums border border-white/25">
              <CheckCircle2 className="w-3.5 h-3.5" />
              Cifra {unlockedDigit}
            </span>
          ) : (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#0e2847]/85 text-[#f9f1dc] text-xs font-medium border border-[#e3b24c]/40">
              <Lock className="w-3 h-3 text-[#e3b24c]" />
              Sigillo attivo
            </span>
          )}
        </div>
      </div>
    </>
  );

  if (onZoom) {
    return (
      <button
        type="button"
        onClick={onZoom}
        aria-label={`Ingrandisci immagine: Stanza ${roomNumber}, ${meta.caption}`}
        className={`group relative overflow-hidden rounded-2xl border-2 border-[#b88218]/70 bg-[#0e2847] aspect-[16/9] w-full block cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69] ${className}`}
      >
        {innerContent}
      </button>
    );
  }

  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-[#b88218]/70 bg-[#0e2847] aspect-[16/9] w-full ${className}`}
    >
      {innerContent}
    </div>
  );
};

interface ZigguratDoorSvgProps {
  opened: boolean;
  className?: string;
}

/** Dramatic final Ishtar portal using the generated cobalt-lapis exit sanctuary art */
export const ZigguratDoorSvg: React.FC<ZigguratDoorSvgProps> = ({
  opened,
  className = '',
}) => {
  return (
    <div
      className={`relative overflow-hidden rounded-2xl border-2 border-[#b88218] bg-[#0e2847] aspect-[16/9] w-full ${className}`}
      role="img"
      aria-label={
        opened
          ? 'La porta della sala di Ishtar si è aperta rivelando la luce del mattino'
          : 'La grande porta sigillata in bronzo e lapislazzuli della sala di Ishtar'
      }
    >
      {/* Revealed bright dawn behind the portal */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-6"
        style={{
          background:
            'linear-gradient(180deg, #1b4f82 0%, #6ea8da 44%, #f7e3b7 100%)',
        }}
      >
        <p className="font-display text-3xl sm:text-4xl font-bold text-[#0e2847]">
          Libertà!
        </p>
        <p className="mt-2 text-sm sm:text-base font-semibold text-[#163d69]">
          Le 10 stanze dello Ziggurat si sono aperte per Roby
        </p>
      </div>

      {/* Left sliding door panel textured with the symmetrical Ishtar exit sanctuary */}
      <div
        className="absolute inset-y-0 left-0 w-1/2 overflow-hidden border-r-2 border-[#e3b24c] transition-transform duration-1000 ease-out"
        style={{
          transform: opened ? 'translateX(-100%)' : 'translateX(0%)',
        }}
      >
        <img
          src="/src/assets/images/ziggurat_chamber_ishtar_1798549195914.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="absolute top-0 left-0 h-full max-w-none w-[200%] object-cover object-left"
        />
      </div>

      {/* Right sliding door panel textured with the symmetrical Ishtar exit sanctuary */}
      <div
        className="absolute inset-y-0 right-0 w-1/2 overflow-hidden border-l-2 border-[#e3b24c] transition-transform duration-1000 ease-out"
        style={{
          transform: opened ? 'translateX(100%)' : 'translateX(0%)',
        }}
      >
        <img
          src="/src/assets/images/ziggurat_chamber_ishtar_1798549195914.jpg"
          alt=""
          referrerPolicy="no-referrer"
          className="absolute top-0 right-0 h-full max-w-none w-[200%] object-cover object-right"
        />
      </div>

      {/* Decorative top & bottom gold cornices */}
      <div className="absolute top-0 inset-x-0 h-2 bg-gradient-to-r from-[#8f6310] via-[#e3b24c] to-[#8f6310]" />
      <div className="absolute bottom-0 inset-x-0 h-2 bg-gradient-to-r from-[#8f6310] via-[#e3b24c] to-[#8f6310]" />
    </div>
  );
};
