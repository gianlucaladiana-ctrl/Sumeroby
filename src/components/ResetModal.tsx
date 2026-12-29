import React from 'react';
import { RotateCcw, X } from 'lucide-react';

interface ResetModalProps {
  open: boolean;
  onCancel: () => void;
  onConfirm: () => void;
}

export const ResetModal: React.FC<ResetModalProps> = ({
  open,
  onCancel,
  onConfirm,
}) => {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#0e2847]/60 flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="reset-dialog-title"
    >
      <div className="w-full max-w-md rounded-2xl bg-white border border-[#d8ceb8] p-6 space-y-5 animate-fade-up">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <h2
              id="reset-dialog-title"
              className="font-display text-xl font-bold text-[#0e2847]"
            >
              Ricominciare da capo?
            </h2>
            <p className="text-sm text-[#525b66] leading-relaxed">
              Tutte le cifre salvate nel Taccuino di Roby verranno azzerate e potrai rigiocare tutte e 10 le stanze dall’inizio.
            </p>
          </div>
          <button
            type="button"
            onClick={onCancel}
            aria-label="Chiudi finestra"
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[#525b66] hover:bg-[#ede6d6] transition-colors shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex items-center justify-end gap-2.5 pt-2">
          <button
            type="button"
            onClick={onCancel}
            className="px-4 py-2 rounded-lg border border-[#d8ceb8] bg-white text-sm font-medium text-[#1c2430] hover:bg-[#f7f3ea] transition-colors whitespace-nowrap shrink-0"
          >
            Annulla
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#a6261d] text-white text-sm font-semibold hover:bg-[#891e17] transition-colors whitespace-nowrap shrink-0"
          >
            <RotateCcw className="w-4 h-4" />
            Ricomincia
          </button>
        </div>
      </div>
    </div>
  );
};
