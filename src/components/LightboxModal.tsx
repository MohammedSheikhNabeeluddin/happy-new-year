import { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import { MemoryPhoto } from '../data/memories';
import { UprightPhoto } from './UprightPhoto';

interface LightboxModalProps {
  photos: readonly MemoryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

export function LightboxModal({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}: LightboxModalProps) {
  const isOpen = activeIndex !== null;
  const photo = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      } else if (event.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (event.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  if (!isOpen || !photo || activeIndex === null) return null;

  const goPrev = () => onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % photos.length);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={photo.title}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#050711]/82 p-4 backdrop-blur-lg sm:p-8"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="animate-modal-in glass-panel relative w-full max-w-4xl overflow-hidden rounded-[2rem] p-4 sm:p-6"
      >
        <div className="mb-3 flex items-center justify-between gap-4 px-1">
          <div className="flex items-center gap-2 text-xs text-[#D5CDC2]">
            <span>{photo.dayLabel}</span>
            <span aria-hidden="true">·</span>
            <span className="numerals-lining">
              {activeIndex + 1} of {photos.length}
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close photo viewer"
            className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/[0.08] text-[#F7F3EE] transition-colors hover:bg-white/[0.16] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[1.25rem]">
          <UprightPhoto
            src={photo.src}
            alt={photo.alt}
            focalX={photo.focalX}
            priority
          />
        </div>

        <div className="mt-5 flex flex-col gap-4 px-1 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h3 className="font-display text-3xl font-medium text-[#FBF7F2]">
              {photo.title}
            </h3>
            <p className="mt-1 max-w-xl text-sm leading-relaxed text-[#D8D0C6]">
              {photo.note}
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={goPrev}
              aria-label="Previous photo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.07] text-[#F7F3EE] transition-colors hover:bg-white/[0.15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next photo"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.07] text-[#F7F3EE] transition-colors hover:bg-white/[0.15] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
