import React, { useState } from 'react';
import {
  ArrowUp,
  ArrowDown,
  CheckCircle2,
  XCircle,
  Lightbulb,
  ArrowRight,
} from 'lucide-react';
import { OrderingItem } from '../../types/game';
import { playClick, playCorrect, playWrong } from '../../utils/sound';

interface OrderingChallengeProps {
  title: string;
  instructions: string;
  startLabel: string;
  endLabel: string;
  correctOrder: OrderingItem[];
  initialOrderIds: string[];
  hint: string;
  explanation: string;
  alreadyCompleted: boolean;
  muted: boolean;
  onCorrectAnswer?: () => void;
  onMistake: () => void;
  onHintUsed: () => void;
  onComplete: () => void;
}

export const OrderingChallenge: React.FC<OrderingChallengeProps> = ({
  title,
  instructions,
  startLabel,
  endLabel,
  correctOrder,
  initialOrderIds,
  hint,
  explanation,
  alreadyCompleted,
  muted,
  onCorrectAnswer,
  onMistake,
  onHintUsed,
  onComplete,
}) => {
  const [orderIds, setOrderIds] = useState<string[]>(() =>
    alreadyCompleted ? correctOrder.map((i) => i.id) : [...initialOrderIds]
  );
  const [checked, setChecked] = useState<boolean>(alreadyCompleted);
  const [solved, setSolved] = useState<boolean>(alreadyCompleted);
  const [showHint, setShowHint] = useState(false);
  const [shakeKey, setShakeKey] = useState(0);

  const itemMap = new Map(correctOrder.map((item) => [item.id, item]));

  const moveItem = (index: number, delta: -1 | 1) => {
    if (solved) return;
    const target = index + delta;
    if (target < 0 || target >= orderIds.length) return;
    playClick(muted);
    const next = [...orderIds];
    const tmp = next[index];
    next[index] = next[target];
    next[target] = tmp;
    setOrderIds(next);
    setChecked(false);
  };

  const handleVerify = () => {
    const isExact = orderIds.every((id, idx) => id === correctOrder[idx].id);
    setChecked(true);
    if (isExact) {
      playCorrect(muted);
      onCorrectAnswer?.();
      setSolved(true);
    } else {
      playWrong(muted);
      setShakeKey((k) => k + 1);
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

  const correctCount = orderIds.filter((id, idx) => id === correctOrder[idx].id).length;

  return (
    <div className="space-y-5">
      <div className="space-y-1">
        <div className="flex items-center justify-between gap-4 text-xs text-[#525b66]">
          <span>{title}</span>
          <span className="font-mono font-semibold tabular-nums">
            {startLabel} → {endLabel}
          </span>
        </div>
        <p className="text-sm text-[#525b66]">{instructions}</p>
      </div>

      <div key={shakeKey} className={`space-y-2.5 ${checked && !solved ? 'animate-shake' : ''}`}>
        {orderIds.map((id, idx) => {
          const item = itemMap.get(id);
          if (!item) return null;
          const isSlotCorrect = checked && id === correctOrder[idx].id;
          const isSlotWrong = checked && !isSlotCorrect;

          let cardClass = 'bg-white border-[#d8ceb8]';
          if (solved || isSlotCorrect) {
            cardClass = 'bg-[#e6f4ec] border-[#12613b]';
          } else if (isSlotWrong) {
            cardClass = 'bg-[#fbeae8] border-[#a6261d]';
          }

          return (
            <div
              key={id}
              className={`rounded-xl border px-3.5 py-3 flex items-center justify-between gap-3 transition-colors duration-150 ${cardClass}`}
            >
              <div className="flex items-start gap-3 min-w-0">
                <span
                  className={`w-7 h-7 shrink-0 rounded-lg font-mono text-xs font-bold flex items-center justify-center tabular-nums mt-0.5 ${
                    solved || isSlotCorrect
                      ? 'bg-[#12613b] text-white'
                      : isSlotWrong
                      ? 'bg-[#a6261d] text-white'
                      : 'bg-[#ede6d6] text-[#163d69]'
                  }`}
                >
                  {idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-[#1c2430] leading-snug">
                    {item.text}
                  </p>
                  {item.detail && (
                    <p className="text-xs text-[#525b66] mt-0.5 leading-snug">
                      {item.detail}
                    </p>
                  )}
                  {isSlotCorrect && !solved && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#12613b] mt-1">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      Posizione giusta
                    </span>
                  )}
                  {isSlotWrong && (
                    <span className="inline-flex items-center gap-1 text-xs font-semibold text-[#a6261d] mt-1">
                      <XCircle className="w-3.5 h-3.5" />
                      Da spostare
                    </span>
                  )}
                </div>
              </div>

              {!solved && (
                <div className="flex flex-col sm:flex-row items-center gap-1 shrink-0">
                  <button
                    type="button"
                    disabled={idx === 0}
                    onClick={() => moveItem(idx, -1)}
                    aria-label={`Sposta in alto: ${item.text}`}
                    className="w-10 h-10 rounded-lg border border-[#d8ceb8] bg-[#f7f3ea] text-[#163d69] flex items-center justify-center hover:bg-[#e6eef7] hover:border-[#163d69] disabled:opacity-35 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163d69]"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    disabled={idx === orderIds.length - 1}
                    onClick={() => moveItem(idx, 1)}
                    aria-label={`Sposta in basso: ${item.text}`}
                    className="w-10 h-10 rounded-lg border border-[#d8ceb8] bg-[#f7f3ea] text-[#163d69] flex items-center justify-center hover:bg-[#e6eef7] hover:border-[#163d69] disabled:opacity-35 transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#163d69]"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {checked && !solved && (
        <div className="p-3.5 rounded-xl bg-[#fbeae8] border border-[#a6261d]/25 text-sm text-[#7a1c15] flex items-start gap-2.5 animate-fade-up">
          <XCircle className="w-4 h-4 shrink-0 mt-0.5 text-[#a6261d]" />
          <span>
            Hai messo al posto giusto <strong className="tabular-nums">{correctCount}</strong> tessere su{' '}
            <strong className="tabular-nums">{correctOrder.length}</strong>. Sposta quelle segnate da sistemare e riprova!
          </span>
        </div>
      )}

      {solved && (
        <div className="p-4 rounded-xl bg-[#e6f4ec] border border-[#12613b]/25 text-sm text-[#0e4429] flex items-start gap-2.5 animate-fade-up">
          <CheckCircle2 className="w-5 h-5 shrink-0 mt-0.5 text-[#12613b]" />
          <span>
            <strong className="font-semibold">Ordine perfetto!</strong> {explanation}
          </span>
        </div>
      )}

      {showHint && !solved && (
        <div className="p-3.5 rounded-xl bg-[#f9f1dc] border border-[#b88218]/35 text-sm text-[#5a3f09] flex items-start gap-2.5 animate-fade-up">
          <Lightbulb className="w-4 h-4 shrink-0 mt-0.5 text-[#b88218]" />
          <span>
            <strong className="font-semibold">Indizio:</strong> {hint}
          </span>
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
        {!solved ? (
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
          <span className="text-xs text-[#525b66]">Sequenza confermata</span>
        )}

        {!solved ? (
          <button
            type="button"
            onClick={handleVerify}
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#163d69] text-white text-sm font-semibold hover:bg-[#0e2847] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#163d69]"
          >
            Controlla ordine
          </button>
        ) : (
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
