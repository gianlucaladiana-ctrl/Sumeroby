import React, { useEffect, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  KeyRound,
  Lightbulb,
  Lock,
  Unlock,
  XCircle,
} from 'lucide-react';
import { GameProgress, RoomData } from '../types/game';
import { CHAMBER_SCENES } from '../data/rooms';
import { ChamberViewport, RobyAvatar } from './BabylonIllustrations';
import { LightboxImage } from './ImageLightboxModal';
import { MultipleChoiceChallenge } from './challenges/MultipleChoiceChallenge';
import { MatchingChallenge } from './challenges/MatchingChallenge';
import { OrderingChallenge } from './challenges/OrderingChallenge';
import { playClick, playDigitUnlock, playWrong } from '../utils/sound';

interface RoomViewProps {
  room: RoomData;
  allRooms: RoomData[];
  progress: GameProgress;
  muted: boolean;
  onSelectRoom: (roomId: number) => void;
  onGoToDoor: () => void;
  onStageComplete: (roomId: number, stageIndex: number) => void;
  onDigitSolved: (roomId: number, digit: number) => void;
  onCorrectAnswer: () => void;
  onMistake: () => void;
  onHintUsed: () => void;
  onZoomImage: (image: LightboxImage) => void;
}

export const RoomView: React.FC<RoomViewProps> = ({
  room,
  allRooms,
  progress,
  muted,
  onSelectRoom,
  onGoToDoor,
  onStageComplete,
  onDigitSolved,
  onCorrectAnswer,
  onMistake,
  onHintUsed,
  onZoomImage,
}) => {
  const isRoomSolved = progress.solvedRoomIds.includes(room.id);
  const completedStagesCount = room.stages.filter((_, idx) =>
    progress.completedStages.includes(`${room.id}-${idx}`)
  ).length;

  const [activeStageIdx, setActiveStageIdx] = useState<number>(() => {
    const firstPending = room.stages.findIndex(
      (_, idx) => !progress.completedStages.includes(`${room.id}-${idx}`)
    );
    return firstPending === -1 ? room.stages.length : firstPending;
  });

  // Riddle state
  const [riddleInput, setRiddleInput] = useState<string>(
    isRoomSolved ? String(room.riddle.correctDigit) : ''
  );
  const [riddleError, setRiddleError] = useState<string | null>(null);
  const [showRiddleHint, setShowRiddleHint] = useState(false);
  const [riddleShake, setRiddleShake] = useState(0);

  // Sync stage when switching room
  useEffect(() => {
    const firstPending = room.stages.findIndex(
      (_, idx) => !progress.completedStages.includes(`${room.id}-${idx}`)
    );
    setActiveStageIdx(firstPending === -1 ? room.stages.length : firstPending);
    setRiddleInput(
      progress.solvedRoomIds.includes(room.id)
        ? String(room.riddle.correctDigit)
        : ''
    );
    setRiddleError(null);
    setShowRiddleHint(false);
  }, [room.id]);

  const inRiddleStep = activeStageIdx >= room.stages.length;
  const activeStage = !inRiddleStep ? room.stages[activeStageIdx] : null;
  const nextRoom = allRooms.find((r) => r.id === room.id + 1);
  const allRoomsSolved = progress.solvedRoomIds.length === allRooms.length;

  const handleRiddleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isRoomSolved) return;
    const trimmed = riddleInput.trim();
    const numeric = Number(trimmed);
    if (trimmed === '' || Number.isNaN(numeric) || !Number.isInteger(numeric)) {
      playWrong(muted);
      setRiddleError('Scrivi una sola cifra da 0 a 9.');
      setRiddleShake((k) => k + 1);
      return;
    }

    if (numeric === room.riddle.correctDigit) {
      playDigitUnlock(muted);
      setRiddleError(null);
      onCorrectAnswer();
      onDigitSolved(room.id, numeric);
    } else {
      playWrong(muted);
      setRiddleError(
        'Non è questa la cifra esatta. Prova a rileggere l’enigma o chiedi un indizio!'
      );
      setRiddleShake((k) => k + 1);
      onMistake();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-6 animate-fade-up">
      {/* Compact 10-Room Selector Strip */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-4 border-b border-[#d8ceb8]">
        <div
          className="flex flex-wrap items-center gap-1 p-1 bg-[#ede6d6] rounded-xl"
          role="tablist"
          aria-label="Le 10 stanze dello Ziggurat"
        >
          {allRooms.map((r) => {
            const solved = progress.solvedRoomIds.includes(r.id);
            const active = r.id === room.id;
            return (
              <button
                key={r.id}
                type="button"
                role="tab"
                aria-selected={active}
                title={`Stanza ${r.id}: ${r.title} (${r.civilization})`}
                onClick={() => {
                  playClick(muted);
                  onSelectRoom(r.id);
                }}
                className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163d69] ${
                  active
                    ? 'bg-white text-[#0e2847] shadow-sm'
                    : solved
                    ? 'text-[#12613b] hover:bg-white/60'
                    : 'text-[#525b66] hover:text-[#1c2430]'
                }`}
              >
                <span className="font-mono tabular-nums">{r.id}</span>
                {solved && (
                  <span className="font-mono text-[10px] font-bold text-[#12613b] tabular-nums">
                    ({progress.unlockedDigits[r.id]})
                  </span>
                )}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() => {
              playClick(muted);
              onGoToDoor();
            }}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#163d69] hover:bg-white/70 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163d69]"
          >
            <Lock className="w-3.5 h-3.5" />
            <span>Porta</span>
          </button>
        </div>
      </div>

      {/* Room Heading */}
      <div className="space-y-1.5">
        <div className="flex flex-wrap items-center gap-2 text-xs text-[#525b66]">
          <span className="font-semibold text-[#163d69]">{room.numberLabel}</span>
          <span aria-hidden="true">·</span>
          <span className="font-medium text-[#b88218]">{room.civilization}</span>
          <span aria-hidden="true">·</span>
          <span>{room.eraLabel}</span>
          <span aria-hidden="true">·</span>
          <span>
            {isRoomSolved ? (
              <span className="font-semibold text-[#12613b]">
                Completata · cifra {progress.unlockedDigits[room.id]}
              </span>
            ) : (
              'In corso'
            )}
          </span>
        </div>
        <h1 className="font-display text-2xl sm:text-4xl font-bold text-[#0e2847] leading-tight">
          {room.title}
        </h1>
      </div>

      {/* Two-zone Escape Room Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Zone: Atmospheric Ziggurat Chamber + Dressed Roby Guide */}
        <div className="lg:col-span-5 space-y-4">
          <ChamberViewport
            scene={room.scene}
            roomNumber={room.id}
            civilization={room.civilization}
            totalStages={room.stages.length}
            completedStages={completedStagesCount}
            isSolved={isRoomSolved}
            unlockedDigit={progress.unlockedDigits[room.id]}
            onZoom={() => {
              const meta = CHAMBER_SCENES[room.scene];
              onZoomImage({
                src: meta.src,
                alt: meta.alt,
                title: `${room.numberLabel}: ${room.title}`,
                subtitle: `${room.civilization} · ${meta.caption}`,
              });
            }}
          />

          {/* Roby dressed in Sumerian/Babylonian garments */}
          <div className="rounded-2xl border border-[#d8ceb8] bg-white p-4 flex items-start gap-4">
            <RobyAvatar
              photo={room.robyPhoto}
              className="w-24 shrink-0 border border-[#b88218]/45"
              aspectClass="aspect-[3/4]"
              roundedClass="rounded-xl"
            />
            <div className="space-y-1.5 min-w-0">
              <p className="text-xs font-semibold text-[#b88218]">
                {room.robyPhoto === 'babylonianScribe'
                  ? 'Roby · Apprendista scriba'
                  : 'Roby · Esploratore dello Ziggurat'}
              </p>
              <p className="text-sm text-[#1c2430] leading-relaxed">
                {room.robySpeech}
              </p>
            </div>
          </div>

          <p className="text-sm text-[#525b66] leading-relaxed px-1">
            {room.introStory}
          </p>
        </div>

        {/* Right Zone: Active Challenge / Cipher Riddle */}
        <div className="lg:col-span-7">
          <div className="rounded-2xl border border-[#d8ceb8] bg-white p-5 sm:p-7 space-y-6">
            {/* Step indicator inside room */}
            <div className="flex flex-wrap items-center gap-2 pb-4 border-b border-[#ede6d6] text-xs">
              {room.stages.map((st, idx) => {
                const done = progress.completedStages.includes(`${room.id}-${idx}`);
                const active = activeStageIdx === idx;
                return (
                  <button
                    key={st.title}
                    type="button"
                    onClick={() => {
                      if (done || idx <= completedStagesCount) {
                        playClick(muted);
                        setActiveStageIdx(idx);
                      }
                    }}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-[#e6eef7] text-[#0e2847] font-semibold'
                        : done
                        ? 'text-[#12613b] hover:bg-[#e6f4ec]'
                        : 'text-[#878e96] cursor-default'
                    }`}
                  >
                    {done ? (
                      <CheckCircle2 className="w-3.5 h-3.5" />
                    ) : (
                      <span className="font-mono tabular-nums">{idx + 1}.</span>
                    )}
                    <span>
                      {st.type === 'multiple-choice'
                        ? 'Domande'
                        : st.type === 'matching'
                        ? 'Collegamenti'
                        : 'Ordine'}
                    </span>
                  </button>
                );
              })}

              <button
                type="button"
                disabled={completedStagesCount < room.stages.length}
                onClick={() => {
                  if (completedStagesCount >= room.stages.length) {
                    playClick(muted);
                    setActiveStageIdx(room.stages.length);
                  }
                }}
                className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-medium transition-colors whitespace-nowrap shrink-0 ${
                  inRiddleStep
                    ? 'bg-[#f9f1dc] text-[#7a5409] font-semibold'
                    : isRoomSolved
                    ? 'text-[#12613b] hover:bg-[#e6f4ec]'
                    : 'text-[#878e96] disabled:cursor-not-allowed'
                }`}
              >
                <KeyRound className="w-3.5 h-3.5" />
                <span>Cifra segreta</span>
              </button>
            </div>

            {/* Active challenge content */}
            {!inRiddleStep && activeStage && activeStage.type === 'multiple-choice' && (
              <MultipleChoiceChallenge
                key={`${room.id}-${activeStageIdx}`}
                title={activeStage.title}
                instructions={activeStage.instructions}
                questions={activeStage.questions}
                alreadyCompleted={progress.completedStages.includes(
                  `${room.id}-${activeStageIdx}`
                )}
                muted={muted}
                onCorrectAnswer={onCorrectAnswer}
                onMistake={onMistake}
                onHintUsed={onHintUsed}
                onComplete={() => {
                  onStageComplete(room.id, activeStageIdx);
                  setActiveStageIdx(activeStageIdx + 1);
                }}
              />
            )}

            {!inRiddleStep && activeStage && activeStage.type === 'matching' && (
              <MatchingChallenge
                key={`${room.id}-${activeStageIdx}`}
                title={activeStage.title}
                instructions={activeStage.instructions}
                leftHeading={activeStage.leftHeading}
                rightHeading={activeStage.rightHeading}
                pairs={activeStage.pairs}
                hint={activeStage.hint}
                alreadyCompleted={progress.completedStages.includes(
                  `${room.id}-${activeStageIdx}`
                )}
                muted={muted}
                onCorrectAnswer={onCorrectAnswer}
                onMistake={onMistake}
                onHintUsed={onHintUsed}
                onComplete={() => {
                  onStageComplete(room.id, activeStageIdx);
                  setActiveStageIdx(activeStageIdx + 1);
                }}
              />
            )}

            {!inRiddleStep && activeStage && activeStage.type === 'ordering' && (
              <OrderingChallenge
                key={`${room.id}-${activeStageIdx}`}
                title={activeStage.title}
                instructions={activeStage.instructions}
                startLabel={activeStage.startLabel}
                endLabel={activeStage.endLabel}
                correctOrder={activeStage.correctOrder}
                initialOrderIds={activeStage.initialOrderIds}
                hint={activeStage.hint}
                explanation={activeStage.explanation}
                alreadyCompleted={progress.completedStages.includes(
                  `${room.id}-${activeStageIdx}`
                )}
                muted={muted}
                onCorrectAnswer={onCorrectAnswer}
                onMistake={onMistake}
                onHintUsed={onHintUsed}
                onComplete={() => {
                  onStageComplete(room.id, activeStageIdx);
                  setActiveStageIdx(activeStageIdx + 1);
                }}
              />
            )}

            {/* Final Digit Riddle inside the room */}
            {inRiddleStep && (
              <div className="space-y-5 animate-fade-up">
                <div className="flex items-center gap-2 text-xs font-semibold text-[#b88218]">
                  <KeyRound className="w-4 h-4" />
                  <span>Enigma finale · {room.numberLabel}</span>
                </div>

                <h3 className="text-lg sm:text-xl font-semibold text-[#1c2430] leading-snug">
                  {room.riddle.question}
                </h3>

                {!isRoomSolved ? (
                  <form
                    key={riddleShake}
                    onSubmit={handleRiddleSubmit}
                    className={`space-y-4 ${riddleError ? 'animate-shake' : ''}`}
                  >
                    <div className="space-y-3">
                      <label
                        htmlFor={`riddle-input-${room.id}`}
                        className="block text-sm text-[#525b66]"
                      >
                        Scegli o scrivi la cifra da 0 a 9:
                      </label>
                      <div className="flex items-center gap-3">
                        <input
                          id={`riddle-input-${room.id}`}
                          type="text"
                          inputMode="numeric"
                          maxLength={1}
                          value={riddleInput}
                          onChange={(e) => {
                            const val = e.target.value.replace(/[^0-9]/g, '').slice(0, 1);
                            setRiddleInput(val);
                            setRiddleError(null);
                          }}
                          placeholder="?"
                          className="w-20 h-16 text-center font-mono text-3xl font-bold rounded-xl border-2 border-[#163d69] bg-[#f7f3ea] text-[#0e2847] focus:outline-none focus:ring-4 focus:ring-[#b88218]/25 tabular-nums"
                        />
                        <button
                          type="submit"
                          className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-[#b88218] text-white text-sm font-semibold hover:bg-[#996b12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b88218]"
                        >
                          <Unlock className="w-4 h-4" />
                          Sblocca cifra
                        </button>
                      </div>

                      <div className="grid grid-cols-5 sm:grid-cols-10 gap-1.5 pt-1">
                        {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((digit) => {
                          const selected = riddleInput === String(digit);
                          return (
                            <button
                              key={digit}
                              type="button"
                              onClick={() => {
                                playClick(muted);
                                setRiddleInput(String(digit));
                                setRiddleError(null);
                              }}
                              className={`h-11 rounded-lg border font-mono text-base font-bold transition-colors tabular-nums focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163d69] ${
                                selected
                                  ? 'bg-[#163d69] border-[#163d69] text-white'
                                  : 'bg-[#f7f3ea] border-[#d8ceb8] text-[#1c2430] hover:border-[#163d69]'
                              }`}
                            >
                              {digit}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    {riddleError && (
                      <div className="p-3.5 rounded-xl bg-[#fbeae8] border border-[#a6261d]/25 text-sm text-[#7a1c15] flex items-start gap-2.5">
                        <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#a6261d]" />
                        <span>{riddleError}</span>
                      </div>
                    )}

                    {showRiddleHint && (
                      <div className="p-3.5 rounded-xl bg-[#f9f1dc] border border-[#b88218]/35 text-sm text-[#5a3f09] flex items-start gap-2.5">
                        <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#b88218]" />
                        <span>
                          <strong className="font-semibold">Indizio:</strong> {room.riddle.hint}
                        </span>
                      </div>
                    )}

                    <button
                      type="button"
                      disabled={showRiddleHint}
                      onClick={() => {
                        if (!showRiddleHint) {
                          playClick(muted);
                          setShowRiddleHint(true);
                          onHintUsed();
                        }
                      }}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#d8ceb8] bg-white text-sm font-medium text-[#525b66] hover:border-[#b88218] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0"
                    >
                      <Lightbulb className="w-4 h-4 text-[#b88218]" />
                      {showRiddleHint ? 'Indizio mostrato' : 'Chiedi un indizio'}
                    </button>
                  </form>
                ) : (
                  <div className="space-y-5 animate-fade-up">
                    <div className="p-5 rounded-xl bg-[#e6f4ec] border border-[#12613b]/30 flex flex-col sm:flex-row sm:items-center gap-4">
                      <div className="w-16 h-16 shrink-0 rounded-xl bg-[#12613b] text-white font-mono text-4xl font-bold flex items-center justify-center tabular-nums">
                        {room.riddle.correctDigit}
                      </div>
                      <div className="space-y-1">
                        <p className="inline-flex items-center gap-1.5 text-sm font-bold text-[#12613b]">
                          <CheckCircle2 className="w-4 h-4" />
                          Cifra salvata nel Taccuino di Roby
                        </p>
                        <p className="text-sm text-[#1c2430] leading-relaxed">
                          {room.riddle.explanation}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-3">
                      {nextRoom && (
                        <button
                          type="button"
                          onClick={() => {
                            playClick(muted);
                            onSelectRoom(nextRoom.id);
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#163d69] text-white text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69]"
                        >
                          Vai alla {nextRoom.numberLabel}
                          <ArrowRight className="w-4 h-4" />
                        </button>
                      )}
                      {allRoomsSolved ? (
                        <button
                          type="button"
                          onClick={() => {
                            playClick(muted);
                            onGoToDoor();
                          }}
                          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#b88218] text-white text-sm font-semibold hover:bg-[#996b12] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b88218]"
                        >
                          <Unlock className="w-4 h-4" />
                          Apri la porta finale
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => {
                            playClick(muted);
                            onGoToDoor();
                          }}
                          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-[#d8ceb8] bg-white text-sm font-medium text-[#163d69] hover:border-[#163d69] transition-colors whitespace-nowrap shrink-0"
                        >
                          Guarda la porta finale
                        </button>
                      )}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
