import React, { useMemo, useState } from 'react';
import { CheckCircle2, Link2, Lightbulb, ArrowRight, XCircle } from 'lucide-react';
import { MatchingPair } from '../../types/game';
import { playClick, playCorrect, playWrong } from '../../utils/sound';

interface MatchingChallengeProps {
  title: string;
  instructions: string;
  leftHeading: string;
  rightHeading: string;
  pairs: MatchingPair[];
  hint: string;
  alreadyCompleted: boolean;
  muted: boolean;
  onCorrectAnswer?: () => void;
  onMistake: () => void;
  onHintUsed: () => void;
  onProgressChange?: (ratio: number) => void;
  onComplete: () => void;
}

/** Deterministic scramble so pairs don't sit straight across from each other */
function deterministicOrder(items: MatchingPair[]): MatchingPair[] {
  const result = [...items];
  if (result.length === 3) {
    return [result[1], result[2], result[0]];
  }
  if (result.length === 4) {
    return [result[2], result[0], result[3], result[1]];
  }
  if (result.length === 5) {
    return [result[2], result[0], result[4], result[1], result[3]];
  }
  return result.reverse();
}

export const MatchingChallenge: React.FC<MatchingChallengeProps> = ({
  title,
  instructions,
  leftHeading,
  rightHeading,
  pairs,
  hint,
  alreadyCompleted,
  muted,
  onCorrectAnswer,
  onMistake,
  onHintUsed,
  onProgressChange,
  onComplete,
}) => {
  const rightOptions = useMemo(() => deterministicOrder(pairs), [pairs]);

  const [selectedLeft, setSelectedLeft] = useState<string | null>(null);
  const [matchedIds, setMatchedIds] = useState<string[]>(
    alreadyCompleted ? pairs.map((p) => p.id) : []
  );
  const [wrongPair, setWrongPair] = useState<{ left: string; right: string } | null>(null);
  const [lastExplanation, setLastExplanation] = useState<string | null>(null);
  const [showHint, setShowHint] = useState(false);

  const allMatched = matchedIds.length === pairs.length;

  const handleLeftClick = (id: string) => {
    if (matchedIds.includes(id)) return;
    playClick(muted);
    setWrongPair(null);
    setSelectedLeft((prev) => (prev === id ? null : id));
  };

  const handleRightClick = (rightId: string) => {
    if (matchedIds.includes(rightId)) return;
    if (!selectedLeft) {
      playClick(muted);
      return;
    }

    if (selectedLeft === rightId) {
      playCorrect(muted);
      onCorrectAnswer?.();
      const next = [...matchedIds, rightId];
      setMatchedIds(next);
      const matchedItem = pairs.find((p) => p.id === rightId);
      setLastExplanation(matchedItem ? `${matchedItem.left}: ${matchedItem.explanation}` : null);
      setSelectedLeft(null);
      setWrongPair(null);
      onProgressChange?.(next.length / pairs.length);
    } else {
      playWrong(muted);
      setWrongPair({ left: selectedLeft, right: rightId });
      setLastExplanation(null);
      onMistake();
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
            Coppie {matchedIds.length} / {pairs.length}
          </span>
        </div>
        <p className="text-sm text-[#525b66]">{instructions}</p>
      </div>

      {/* Two columns for accessible click-to-match */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
        {/* Left column */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#163d69] px-1">{leftHeading}</p>
          {pairs.map((pair, idx) => {
            const isMatched = matchedIds.includes(pair.id);
            const isSelected = selectedLeft === pair.id;
            const isWrong = wrongPair?.left === pair.id;

            let classes =
              'bg-white border-[#d8ceb8] text-[#1c2430] hover:border-[#163d69]';
            if (isMatched) {
              classes = 'bg-[#e6f4ec] border-[#12613b] text-[#0e4429]';
            } else if (isWrong) {
              classes = 'bg-[#fbeae8] border-[#a6261d] text-[#7a1c15] animate-shake';
            } else if (isSelected) {
              classes = 'bg-[#e6eef7] border-[#163d69] text-[#0e2847] ring-2 ring-[#163d69]/25';
            }

            return (
              <button
                key={pair.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleLeftClick(pair.id)}
                className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left transition-all duration-150 flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69] ${classes}`}
              >
                <span className="flex items-center gap-2.5 min-w-0">
                  <span className="w-6 h-6 shrink-0 rounded-md bg-[#ede6d6] text-[#163d69] font-mono text-xs font-bold flex items-center justify-center tabular-nums">
                    {idx + 1}
                  </span>
                  <span className="text-sm font-semibold leading-snug">{pair.left}</span>
                </span>
                {isMatched && <CheckCircle2 className="w-4 h-4 shrink-0 text-[#12613b]" />}
                {!isMatched && isSelected && <Link2 className="w-4 h-4 shrink-0 text-[#163d69]" />}
              </button>
            );
          })}
        </div>

        {/* Right column */}
        <div className="space-y-2.5">
          <p className="text-xs font-semibold text-[#163d69] px-1">{rightHeading}</p>
          {rightOptions.map((opt) => {
            const isMatched = matchedIds.includes(opt.id);
            const isWrong = wrongPair?.right === opt.id;
            const pairIndex = pairs.findIndex((p) => p.id === opt.id) + 1;

            let classes =
              'bg-white border-[#d8ceb8] text-[#1c2430] hover:border-[#163d69]';
            if (isMatched) {
              classes = 'bg-[#e6f4ec] border-[#12613b] text-[#0e4429]';
            } else if (isWrong) {
              classes = 'bg-[#fbeae8] border-[#a6261d] text-[#7a1c15] animate-shake';
            } else if (selectedLeft) {
              classes =
                'bg-white border-[#163d69]/50 text-[#1c2430] hover:bg-[#e6eef7] hover:border-[#163d69]';
            }

            return (
              <button
                key={opt.id}
                type="button"
                disabled={isMatched}
                onClick={() => handleRightClick(opt.id)}
                className={`w-full min-h-[52px] px-4 py-3 rounded-xl border text-left transition-all duration-150 flex items-center justify-between gap-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69] ${classes}`}
              >
                <span className="text-sm leading-snug">{opt.right}</span>
                {isMatched && (
                  <span className="inline-flex items-center gap-1 shrink-0 font-mono text-xs font-bold text-[#12613b] tabular-nums">
                    #{pairIndex}
                    <CheckCircle2 className="w-4 h-4" />
                  </span>
                )}
                {isWrong && <XCircle className="w-4 h-4 shrink-0 text-[#a6261d]" />}
              </button>
            );
          })}
        </div>
      </div>

      {/* Contextual feedback */}
      {!allMatched && !wrongPair && !lastExplanation && (
        <p className="text-xs text-[#525b66]">
          {selectedLeft
            ? 'Ora scegli la descrizione corretta nella colonna di destra.'
            : 'Seleziona una parola nella colonna di sinistra per iniziare un collegamento.'}
        </p>
      )}

      {wrongPair && (
        <div className="p-3.5 rounded-xl bg-[#fbeae8] border border-[#a6261d]/25 text-sm text-[#7a1c15] flex items-start gap-2.5 animate-fade-up">
          <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#a6261d]" />
          <span>Queste due tessere non corrispondono. Riprova!</span>
        </div>
      )}

      {lastExplanation && !wrongPair && (
        <div className="p-3.5 rounded-xl bg-[#e6f4ec] border border-[#12613b]/25 text-sm text-[#0e4429] flex items-start gap-2.5 animate-fade-up">
          <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-[#12613b]" />
          <span>{lastExplanation}</span>
        </div>
      )}

      {showHint && !allMatched && (
        <div className="p-3.5 rounded-xl bg-[#f9f1dc] border border-[#b88218]/35 text-sm text-[#5a3f09] flex items-start gap-2.5 animate-fade-up">
          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#b88218]" />
          <span>
            <strong className="font-semibold">Indizio:</strong> {hint}
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {!allMatched ? (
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
          <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#12613b]">
            <CheckCircle2 className="w-4 h-4" />
            Tutti i collegamenti completati
          </span>
        )}

        {allMatched && (
          <button
            type="button"
            onClick={() => {
              playClick(muted);
              onComplete();
            }}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#163d69] text-white text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69]"
          >
            Continua
            <ArrowRight className="w-4 h-4" />
          </button>
        )}
      </div>
    </div>
  );
};
