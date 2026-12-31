import { Heart, MailOpen } from 'lucide-react';
import { LOVE_LETTER } from '../data/memories';

interface LoveLetterSectionProps {
  isOpen: boolean;
  onOpen: () => void;
  onClose: () => void;
  onSendHeartBurst: () => void;
}

export function LoveLetterSection({
  isOpen,
  onOpen,
  onClose,
  onSendHeartBurst,
}: LoveLetterSectionProps) {
  return (
    <section
      id="letter"
      className="relative mx-auto max-w-4xl px-5 py-16 sm:px-8 sm:py-24"
    >
      <div className="mb-10 text-center">
        <p className="text-xs font-medium tracking-[0.2em] text-[#E8C170] uppercase">
          Love Letter
        </p>
        <h2 className="font-display mt-2 text-balance text-4xl font-medium tracking-tight text-[#FBF7F2] sm:text-5xl">
          A note sealed for midnight
        </h2>
      </div>

      {!isOpen ? (
        <div className="glass-panel relative overflow-hidden rounded-[2rem] px-6 py-14 text-center sm:px-12 sm:py-20">
          {/* Subtle glass envelope flap lines */}
          <svg
            aria-hidden="true"
            viewBox="0 0 800 180"
            preserveAspectRatio="none"
            className="pointer-events-none absolute inset-x-0 top-0 h-32 w-full opacity-35 sm:h-40"
          >
            <path
              d="M0 0 L400 155 L800 0"
              fill="none"
              stroke="rgba(232,193,112,0.55)"
              strokeWidth="1.2"
            />
          </svg>

          <div className="relative z-10 flex flex-col items-center">
            <button
              type="button"
              onClick={onOpen}
              aria-label="Break wax seal and open your letter"
              className="group mb-7 flex h-20 w-20 items-center justify-center rounded-full border border-[#F5CF86]/65 bg-gradient-to-br from-[#C85F78] to-[#8F354D] text-[#FFF7E8] shadow-[0_12px_32px_rgba(200,95,120,0.4)] transition-transform duration-300 hover:scale-105 active:scale-95 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8C170]"
            >
              <span className="font-display text-3xl italic font-semibold">N</span>
            </button>

            <p className="font-display text-3xl italic text-[#FBF7F2] sm:text-4xl">
              For Nidhi
            </p>
            <p className="mt-2 text-sm text-[#D1C8BC]">
              {LOVE_LETTER.dateLabel} · Open whenever you are ready
            </p>

            <button
              type="button"
              onClick={onOpen}
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E8C170] px-7 py-2.5 text-sm font-semibold text-[#16120B] transition-all duration-200 hover:bg-[#F2CE82] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF3D6]"
            >
              <MailOpen className="h-4 w-4" aria-hidden="true" />
              Open Your Letter
            </button>
          </div>
        </div>
      ) : (
        <article className="animate-letter-reveal glass-panel rounded-[2rem] p-7 sm:p-12 lg:p-14">
          <div className="mb-8 flex flex-wrap items-baseline justify-between gap-3 border-b border-white/12 pb-5">
            <h3 className="font-display text-3xl italic font-medium text-[#F2BAC6] sm:text-4xl">
              {LOVE_LETTER.salutation}
            </h3>
            <span className="text-xs tracking-[0.12em] text-[#CFC7BC]">
              {LOVE_LETTER.dateLabel}
            </span>
          </div>

          <div className="space-y-5 text-[15.5px] leading-[1.82] text-[#ECE4DA] sm:text-[17px]">
            <p className="font-display text-2xl leading-[1.45] text-[#FFF8EF] sm:text-[1.65rem]">
              {LOVE_LETTER.opening}
            </p>
            {LOVE_LETTER.paragraphs.map((paragraph, idx) => (
              <p key={idx}>{paragraph}</p>
            ))}
          </div>

          <div className="mt-10 border-t border-white/12 pt-7">
            <p className="text-sm text-[#D5CDC2]">{LOVE_LETTER.closing}</p>
            <p className="font-display mt-1 text-3xl italic text-[#E8C170] sm:text-4xl">
              {LOVE_LETTER.signature}
            </p>
            <p className="mt-5 text-xs leading-relaxed text-[#CFC7BC]">
              {LOVE_LETTER.postscript}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onSendHeartBurst}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#E598A8] px-6 py-2.5 text-sm font-semibold text-[#1D0C12] transition-all duration-200 hover:bg-[#F2B1BF] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFD7DF]"
            >
              <Heart className="h-4 w-4 fill-current" aria-hidden="true" />
              Send Heart Fireworks
            </button>
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-6 py-2.5 text-sm font-medium text-[#F7F3EE] transition-colors hover:bg-white/[0.12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
            >
              Fold Letter
            </button>
          </div>
        </article>
      )}
    </section>
  );
}
