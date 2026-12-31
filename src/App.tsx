import { useEffect, useRef, useState } from 'react';
import { CountdownSection } from './components/CountdownSection';
import { FireworksCanvas, FireworksHandle } from './components/FireworksCanvas';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { IntroFireworksShow } from './components/IntroFireworksShow';
import { LightboxModal } from './components/LightboxModal';
import { LoveLetterSection } from './components/LoveLetterSection';
import { NIDHI_PHOTOS } from './data/memories';
import { calculateCountdown } from './utils/countdown';
import { shouldSkipIntroByUrl } from './utils/introSequence';

export default function App() {
  const fireworksRef = useRef<FireworksHandle | null>(null);
  const [countdown, setCountdown] = useState(() => calculateCountdown(new Date()));
  const [celebrationMode, setCelebrationMode] = useState(false);
  const [selectedPhotoIndex, setSelectedPhotoIndex] = useState<number | null>(null);
  const [letterOpen, setLetterOpen] = useState(false);
  const [showIntro, setShowIntro] = useState(() =>
    typeof window !== 'undefined' ? !shouldSkipIntroByUrl(window.location.search) : false
  );
  const [appRevealed, setAppRevealed] = useState(() =>
    typeof window !== 'undefined' ? shouldSkipIntroByUrl(window.location.search) : true
  );
  const [introKey, setIntroKey] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setCountdown(calculateCountdown(new Date()));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const handleLaunchVolley = () => {
    fireworksRef.current?.launchVolley(5);
  };

  const handleToggleCelebration = () => {
    setCelebrationMode((prev) => {
      const next = !prev;
      if (next) {
        fireworksRef.current?.launchVolley(6);
      }
      return next;
    });
  };

  const handleSendHeartBurst = () => {
    const w = window.innerWidth;
    const h = window.innerHeight;
    fireworksRef.current?.launchBurstAt(w * 0.3, h * 0.28, 'heart');
    window.setTimeout(() => {
      fireworksRef.current?.launchBurstAt(w * 0.7, h * 0.24, 'heart');
    }, 180);
    window.setTimeout(() => {
      fireworksRef.current?.launchBurstAt(w * 0.5, h * 0.2, 'heart');
    }, 360);
  };

  const handleReplayIntro = () => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    setAppRevealed(false);
    setIntroKey((k) => k + 1);
    setShowIntro(true);
  };

  const handleSkyClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (showIntro) return;
    const target = event.target as HTMLElement;
    if (
      target.closest('button, a, article, [role="dialog"]') ||
      selectedPhotoIndex !== null
    ) {
      return;
    }
    fireworksRef.current?.launchBurstAt(event.clientX, event.clientY);
  };

  useEffect(() => {
    if (!showIntro) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [showIntro]);

  return (
    <div
      onClick={handleSkyClick}
      data-celebration={celebrationMode || countdown.isNewYear ? 'true' : 'false'}
      data-intro-active={showIntro ? 'true' : 'false'}
      className="relative min-h-[100svh] w-full overflow-x-clip"
    >
      {appRevealed && (
        <FireworksCanvas
          ref={fireworksRef}
          celebrationMode={celebrationMode || countdown.isNewYear}
        />
      )}

      <div
        aria-hidden={!appRevealed}
        className={`relative z-10 flex min-h-[100svh] flex-col transition-all duration-1000 ease-out ${
          appRevealed
            ? 'visible translate-y-0 opacity-100'
            : 'invisible pointer-events-none translate-y-3 opacity-0'
        }`}
      >
        <Header onLaunchFireworks={handleLaunchVolley} />

        <main className="flex-1">
          <CountdownSection
            countdown={countdown}
            celebrationMode={celebrationMode}
            onToggleCelebration={handleToggleCelebration}
            onLaunchVolley={handleLaunchVolley}
          />

          <GallerySection
            photos={NIDHI_PHOTOS}
            onSelectPhoto={setSelectedPhotoIndex}
          />

          <LoveLetterSection
            isOpen={letterOpen}
            onOpen={() => {
              setLetterOpen(true);
              handleSendHeartBurst();
            }}
            onClose={() => setLetterOpen(false)}
            onSendHeartBurst={handleSendHeartBurst}
          />
        </main>

        <footer className="relative z-10 mx-auto w-full max-w-6xl px-5 pt-6 pb-12 sm:px-8">
          <div className="flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#C7BFC0] sm:flex-row">
            <p>
              Made for Nidhi · Tap anywhere on the sky to launch a firework
            </p>
            <div className="flex items-center gap-5">
              <button
                type="button"
                onClick={handleReplayIntro}
                className="transition-colors hover:text-[#F7F3EE]"
              >
                Replay intro
              </button>
              <span aria-hidden="true">·</span>
              <a
                href="#countdown"
                className="transition-colors hover:text-[#F7F3EE]"
              >
                Back to top
              </a>
              <span aria-hidden="true">·</span>
              <button
                type="button"
                onClick={handleLaunchVolley}
                className="text-[#E8C170] transition-colors hover:text-[#FFF0CC]"
              >
                Encore
              </button>
            </div>
          </div>
        </footer>
      </div>

      <LightboxModal
        photos={NIDHI_PHOTOS}
        activeIndex={selectedPhotoIndex}
        onClose={() => setSelectedPhotoIndex(null)}
        onChangeIndex={setSelectedPhotoIndex}
      />

      {showIntro && (
        <IntroFireworksShow
          key={introKey}
          targetYear={countdown.targetYear}
          onBeginReveal={() => {
            setAppRevealed(true);
            fireworksRef.current?.launchVolley(4);
          }}
          onComplete={() => {
            setShowIntro(false);
            setAppRevealed(true);
          }}
        />
      )}
    </div>
  );
}
