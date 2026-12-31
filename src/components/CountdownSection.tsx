import { CountdownSnapshot, padUnit } from '../utils/countdown';
import { UprightPhoto } from './UprightPhoto';

interface CountdownSectionProps {
  countdown: CountdownSnapshot;
  celebrationMode: boolean;
  onToggleCelebration: () => void;
  onLaunchVolley: () => void;
}

export function CountdownSection({
  countdown,
  celebrationMode,
  onToggleCelebration,
  onLaunchVolley,
}: CountdownSectionProps) {
  const isCelebrating = celebrationMode || countdown.isNewYear;
  const units = [
    { label: 'Days', value: padUnit(countdown.days) },
    { label: 'Hours', value: padUnit(countdown.hours) },
    { label: 'Minutes', value: padUnit(countdown.minutes) },
    { label: 'Seconds', value: padUnit(countdown.seconds) },
  ];

  return (
    <section
      id="countdown"
      className="relative mx-auto flex min-h-[calc(100svh-4rem)] max-w-6xl flex-col justify-center px-5 py-12 sm:px-8 sm:py-16 lg:py-20"
    >
      <div className="glass-panel rounded-[2rem] p-6 sm:p-10 lg:p-14">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-7">
            <p className="mb-4 text-xs font-medium tracking-[0.2em] text-[#E8C170] uppercase">
              {isCelebrating
                ? `Welcome to ${countdown.targetYear}`
                : `Counting down to ${countdown.targetYear}`}
            </p>

            <h1 className="font-display text-balance text-5xl leading-[1.03] font-medium tracking-tight text-[#FBF7F2] sm:text-6xl lg:text-[4.35rem]">
              {isCelebrating ? (
                <>
                  Happy New Year, <em className="italic text-[#F2BAC6]">Nidhi</em>
                </>
              ) : (
                <>
                  Every second brings a new year with{' '}
                  <em className="italic text-[#F2BAC6]">Nidhi</em>
                </>
              )}
            </h1>

            <p className="mt-5 max-w-[54ch] text-[15px] leading-relaxed text-[#D8D0C6] sm:text-base">
              {isCelebrating
                ? 'Here is to softer mornings, louder laughter, and a sky full of wishes waiting for us together.'
                : 'Before midnight lights up the sky, I made a quiet little corner just for you — our countdown, my favorite photos of you, and a letter from my heart.'}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#letter"
                className="inline-flex min-h-11 items-center justify-center rounded-full bg-[#E8C170] px-6 py-2.5 text-sm font-semibold text-[#16120B] transition-all duration-200 hover:bg-[#F2CE82] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#FFF3D6]"
              >
                Read My Letter
              </a>
              <button
                type="button"
                onClick={onToggleCelebration}
                className="inline-flex min-h-11 items-center justify-center rounded-full border border-white/20 bg-white/[0.06] px-6 py-2.5 text-sm font-medium text-[#F7F3EE] backdrop-blur-md transition-all duration-200 hover:border-white/35 hover:bg-white/[0.12] active:scale-[0.98] whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
              >
                {celebrationMode ? 'Back to Countdown' : 'Preview Midnight'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="animate-float-slow glass-tile overflow-hidden rounded-[1.5rem] p-3">
              <div className="aspect-[16/10] w-full overflow-hidden rounded-[1.1rem]">
                <UprightPhoto
                  src="/assets/aistudio/image_e629d5e6.png"
                  alt="Nidhi smiling softly in her black embroidered outfit"
                  focalX="66%"
                  priority
                />
              </div>
              <div className="flex items-center justify-between gap-4 px-2 pt-3 pb-1 text-xs text-[#CFC7BC]">
                <span className="font-display text-base italic text-[#F7F3EE]">
                  To my favorite person
                </span>
                <span className="whitespace-nowrap">New Year&apos;s Eve</span>
              </div>
            </div>
          </div>
        </div>

        {/* Full-width glassmorphic countdown row */}
        <div
          aria-live="polite"
          aria-label={`Countdown to ${countdown.targetYear}`}
          className="mt-10 border-t border-white/12 pt-8 sm:mt-12 sm:pt-10"
        >
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
            {units.map((unit) => (
              <div
                key={unit.label}
                className="glass-tile flex flex-col items-center justify-center rounded-2xl px-4 py-5 text-center sm:py-6"
              >
                <span
                  data-testid={`countdown-${unit.label.toLowerCase()}`}
                  className="font-display numerals-lining text-4xl leading-none font-semibold text-[#FFF7E8] sm:text-5xl lg:text-6xl"
                >
                  {isCelebrating ? '00' : unit.value}
                </span>
                <span className="mt-2.5 text-xs font-medium tracking-[0.16em] text-[#D1C8BC] uppercase">
                  {unit.label}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex-1">
              <div className="h-1.5 w-full overflow-hidden rounded-full bg-white/10">
                <div
                  className="h-full rounded-full bg-gradient-to-r from-[#E598A8] via-[#E8C170] to-[#FFF2CF] transition-all duration-700"
                  style={{ width: `${isCelebrating ? 100 : countdown.yearProgress}%` }}
                />
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#D1C8BC] sm:whitespace-nowrap">
              <span className="numerals-lining">
                {isCelebrating
                  ? `${countdown.targetYear} has arrived`
                  : `${countdown.yearProgress.toFixed(2)}% of ${countdown.targetYear - 1} complete`}
              </span>
              <span aria-hidden="true">·</span>
              <span>{countdown.timezoneLabel}</span>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={onLaunchVolley}
                className="font-medium text-[#E8C170] underline-offset-4 transition-colors hover:text-[#FFF0CC] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
              >
                Light the sky
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
