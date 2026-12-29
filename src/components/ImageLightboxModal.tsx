import React, { useEffect } from 'react';
import { X } from 'lucide-react';

export interface LightboxImage {
  src: string;
  alt: string;
  title: string;
  subtitle?: string;
}

interface ImageLightboxModalProps {
  image: LightboxImage | null;
  onClose: () => void;
}

export const ImageLightboxModal: React.FC<ImageLightboxModalProps> = ({
  image,
  onClose,
}) => {
  useEffect(() => {
    if (!image) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [image, onClose]);

  if (!image) return null;

  return (
    <div
      className="fixed inset-0 z-50 bg-[#071322]/92 flex items-center justify-center p-4 sm:p-8 cursor-zoom-out animate-fade-up"
      role="dialog"
      aria-modal="true"
      aria-label={`Immagine ingrandita: ${image.title}`}
      onClick={onClose}
    >
      {/* Top-right prominent X close button */}
      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onClose();
        }}
        aria-label="Chiudi immagine ingrandita"
        className="fixed top-4 right-4 sm:top-6 sm:right-6 z-10 w-12 h-12 rounded-full bg-white/95 text-[#0e2847] hover:bg-[#e3b24c] hover:text-[#0e2847] flex items-center justify-center shadow-lg transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
      >
        <X className="w-6 h-6" />
      </button>

      <div className="max-w-6xl w-full flex flex-col items-center gap-3">
        <img
          src={image.src}
          alt={image.alt}
          referrerPolicy="no-referrer"
          onClick={onClose}
          className="max-h-[80vh] w-auto max-w-full rounded-2xl border-2 border-[#b88218] shadow-2xl object-contain cursor-zoom-out"
        />
        <div className="text-center px-4">
          <p className="font-display text-lg sm:text-xl font-bold text-[#f9f1dc]">
            {image.title}
          </p>
          {image.subtitle && (
            <p className="text-xs sm:text-sm text-[#e3b24c] mt-0.5">
              {image.subtitle} · Clicca ovunque o sulla X per chiudere
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
