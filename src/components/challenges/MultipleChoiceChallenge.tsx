import React, { useState } from 'react';
import { CheckCircle2, XCircle, Lightbulb, ArrowRight } from 'lucide-react';
import { MultipleChoiceQuestion } from '../../types/game';
import { playCorrect, playWrong, playClick } from '../../utils/sound';

interface MultipleChoiceChallengeProps {
  title: string;
  instructions: string;
  questions: MultipleChoiceQuestion[];
  alreadyCompleted: boolean;
  muted: boolean;
  onCorrectAnswer?: () => void;
  onMistake: () => void;
  onHintUsed: () => void;
  onProgressChange?: (ratio: number) => void;
  onComplete: () => void;
}

export const MultipleChoiceChallenge: React.FC<MultipleChoiceChallengeProps> = ({
  title,
  instructions,
  questions,
  alreadyCompleted,
  muted,
  onCorrectAnswer,
  onMistake,
  onHintUsed,
  onProgressChange,
  onComplete,
}) => {
  const [currentIdx, setCurrentIdx] = useState(0);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [isCorrect, setIsCorrect] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  if (alreadyCompleted) {
    return (
      <div className="space-y-4 animate-fade-up">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-[#e6f4ec] border border-[#12613b]/25 text-[#12613b]">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-sm">Prova superata</p>
            <p className="text-sm text-[#1c2430] mt-0.5">
              Hai già risposto correttamente a tutte le domande di «{title}».
            </p>
          </div>
        </div>
        <div className="space-y-2 pt-2 border-t border-[#d8ceb8]">
          {questions.map((q, i) => {
            const correctOpt = q.options.find((o) => o.id === q.correctOptionId);
            return (
              <div key={q.id} className="text-sm text-[#1c2430] py-1">
                <span className="font-semibold text-[#163d69] tabular-nums">{i + 1}.</span>{' '}
                <span>{q.prompt}</span>{' '}
                <span className="font-semibold text-[#12613b]">— {correctOpt?.text}</span>
              </div>
            );
          })}
        </div>
        <button
          type="button"
          onClick={() => {
            playClick(muted);
            onComplete();
          }}
          className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#163d69] text-white text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69]"
        >
          Prosegui
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    );
  }

  const question = questions[currentIdx];

  const handleSelect = (optionId: string) => {
    if (isCorrect === true) return;
    setSelectedId(optionId);
    const correct = optionId === question.correctOptionId;
    setIsCorrect(correct);

    if (correct) {
      playCorrect(muted);
      onCorrectAnswer?.();
      onProgressChange?.((currentIdx + 1) / questions.length);
    } else {
      playWrong(muted);
      setShakeKey((k) => k + 1);
      onMistake();
    }
  };

  const handleNext = () => {
    playClick(muted);
    if (currentIdx + 1 < questions.length) {
      setCurrentIdx((i) => i + 1);
      setSelectedId(null);
      setIsCorrect(null);
      setShowHint(false);
    } else {
      onComplete();
    }
  };

  const handleShowHint = () => {
    if (!showHint) {
      playClick(muted);
      setShowHint(true);
      onHintUsed();
    }
  };

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-4 text-xs text-[#525b66]">
          <span>{title}</span>
          <span className="font-mono font-semibold tabular-nums">
            Domanda {currentIdx + 1} / {questions.length}
          </span>
        </div>
        <p className="text-sm text-[#525b66]">{instructions}</p>
      </div>

      {/* Progress segments */}
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {questions.map((q, i) => (
          <div
            key={q.id}
            className={`h-1.5 flex-1 rounded-full transition-colors duration-200 ${
              i < currentIdx
                ? 'bg-[#12613b]'
                : i === currentIdx
                ? isCorrect === true
                  ? 'bg-[#12613b]'
                  : 'bg-[#163d69]'
                : 'bg-[#d8ceb8]'
            }`}
          />
        ))}
      </div>

      <h3 className="text-lg sm:text-xl font-semibold text-[#1c2430] leading-snug">
        {question.prompt}
      </h3>

      <div key={`${question.id}-${shakeKey}`} className={`grid gap-2.5 ${isCorrect === false ? 'animate-shake' : ''}`}>
        {question.options.map((opt, idx) => {
          const isSelected = selectedId === opt.id;
          const isRightAnswer = isCorrect === true && opt.id === question.correctOptionId;
          const isWrongChoice = isSelected && isCorrect === false;

          let cardClass =
            'bg-white border-[#d8ceb8] text-[#1c2430] hover:border-[#163d69] hover:bg-[#f9f6f0]';
          if (isRightAnswer) {
            cardClass = 'bg-[#e6f4ec] border-[#12613b] text-[#0e4429]';
          } else if (isWrongChoice) {
            cardClass = 'bg-[#fbeae8] border-[#a6261d] text-[#7a1c15]';
          } else if (isCorrect === true) {
            cardClass = 'bg-[#f7f3ea] border-[#e2dac8] text-[#6d737a] opacity-75';
          }

          return (
            <button
              key={opt.id}
              type="button"
              disabled={isCorrect === true}
              onClick={() => handleSelect(opt.id)}
              className={`w-full min-h-[48px] text-left px-4 py-3 rounded-xl border transition-all duration-150 flex items-center justify-between gap-3 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69] ${cardClass}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <span className="w-7 h-7 shrink-0 rounded-lg bg-[#ede6d6] text-[#163d69] font-mono text-xs font-bold flex items-center justify-center">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span className="text-sm sm:text-base font-medium leading-snug">
                  {opt.text}
                </span>
              </div>
              {isRightAnswer && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#12613b] shrink-0">
                  <CheckCircle2 className="w-4 h-4" />
                  Esatta
                </span>
              )}
              {isWrongChoice && (
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#a6261d] shrink-0">
                  <XCircle className="w-4 h-4" />
                  Riprova
                </span>
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback box */}
      {isCorrect === true && (
        <div className="p-4 rounded-xl bg-[#e6f4ec] border border-[#12613b]/25 animate-fade-up">
          <div className="flex items-start gap-2.5 text-[#0e4429]">
            <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#12613b]" />
            <div className="text-sm leading-relaxed">
              <strong className="font-semibold">Risposta corretta!</strong> {question.explanation}
            </div>
          </div>
        </div>
      )}

      {isCorrect === false && (
        <div className="p-4 rounded-xl bg-[#fbeae8] border border-[#a6261d]/25 animate-fade-up">
          <div className="flex items-start gap-2.5 text-[#7a1c15]">
            <XCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#a6261d]" />
            <div className="text-sm leading-relaxed">
              <strong className="font-semibold">Non è quella giusta.</strong> Rileggi bene e prova un’altra risposta!
            </div>
          </div>
        </div>
      )}

      {showHint && (
        <div className="p-3.5 rounded-xl bg-[#f9f1dc] border border-[#b88218]/35 text-sm text-[#5a3f09] flex items-start gap-2.5 animate-fade-up">
          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#b88218]" />
          <span>
            <strong className="font-semibold">Indizio:</strong> {question.hint}
          </span>
        </div>
      )}

      {/* Action footer */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {isCorrect !== true ? (
          <button
            type="button"
            onClick={handleShowHint}
            disabled={showHint}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-[#d8ceb8] bg-white text-sm font-medium text-[#525b66] hover:border-[#b88218] hover:text-[#1c2430] disabled:opacity-60 transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#b88218]"
          >
            <Lightbulb className="w-4 h-4 text-[#b88218]" />
            {showHint ? 'Indizio mostrato' : 'Chiedi un indizio'}
          </button>
        ) : (
          <span className="text-xs text-[#525b66]">
            {currentIdx + 1 < questions.length
              ? 'Passa alla prossima domanda'
              : 'Tutte le domande completate'}
          </span>
        )}

        {isCorrect === true && (
          <button
            type="button"
            onClick={handleNext}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#163d69] text-white text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69]"
          >
            {currentIdx + 1 < questions.length ? 'Domanda successiva' : 'Continua'}
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
