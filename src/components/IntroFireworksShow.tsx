import { useEffect, useRef, useState } from 'react';
import {
  BurstShape,
  ROMANTIC_PALETTES,
  generateBurstVectors,
  pickBurstShape,
} from '../utils/fireworksEngine';
import {
  INTRO_DURATION_MS,
  IntroStage,
  getIntroStage,
} from '../utils/introSequence';

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  alpha: number;
}

interface IntroRocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  palette: string[];
  shape: BurstShape;
  isGrand: boolean;
  trail: Array<{ x: number; y: number }>;
}

interface IntroSpark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  gravity: number;
  drag: number;
  trail: Array<{ x: number; y: number }>;
  twinkle: boolean;
}

interface FlashWave {
  x: number;
  y: number;
  radius: number;
  maxRadius: number;
  alpha: number;
  color: string;
}

interface IntroFireworksShowProps {
  targetYear: number;
  onBeginReveal: () => void;
  onComplete: () => void;
}

export function IntroFireworksShow({
  targetYear,
  onBeginReveal,
  onComplete,
}: IntroFireworksShowProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [stage, setStage] = useState<IntroStage>('launch');
  const [isExiting, setIsExiting] = useState(false);
  const finishedRef = useRef(false);
  const revealTriggeredRef = useRef(false);
  const onBeginRevealRef = useRef(onBeginReveal);
  const onCompleteRef = useRef(onComplete);

  useEffect(() => {
    onBeginRevealRef.current = onBeginReveal;
    onCompleteRef.current = onComplete;
  }, [onBeginReveal, onComplete]);

  const finishImmediately = () => {
    if (finishedRef.current) return;
    finishedRef.current = true;
    if (!revealTriggeredRef.current) {
      revealTriggeredRef.current = true;
      onBeginRevealRef.current();
    }
    setIsExiting(true);
    window.setTimeout(() => {
      onCompleteRef.current();
    }, 380);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setStage('greeting');
      revealTriggeredRef.current = true;
      onBeginRevealRef.current();
      const t = window.setTimeout(() => {
        finishImmediately();
      }, 1500);
      return () => window.clearTimeout(t);
    }

    let width = window.innerWidth;
    let height = window.innerHeight;
    let stars: Star[] = [];
    const rockets: IntroRocket[] = [];
    const sparks: IntroSpark[] = [];
    const flashes: FlashWave[] = [];
    let skyGlow = 0;
    let shapeIdx = 0;
    let burstCount = 0;

    const seedStars = () => {
      const count = Math.min(160, Math.max(70, Math.floor((width * height) / 9500)));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        r: 0.6 + Math.random() * 1.45,
        phase: Math.random() * Math.PI * 2,
        alpha: 0.22 + Math.random() * 0.6,
      }));
    };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedStars();
    };

    resize();
    window.addEventListener('resize', resize);

    const spawnBurst = (
      x: number,
      y: number,
      palette: string[],
      shape: BurstShape,
      scale = 1,
      isGrand = false
    ) => {
      const count = isGrand ? 70 : shape === 'heart' ? 42 : 34;
      const baseSpeed = isGrand
        ? Math.min(width, height) * 0.0115
        : (3.8 + Math.random() * 2.0) * scale;
      const vectors = generateBurstVectors(shape, count, baseSpeed);
      const gravity = shape === 'willow' || isGrand ? 0.048 : 0.038;

      for (let i = 0; i < vectors.length; i++) {
        const pt = vectors[i];
        sparks.push({
          x,
          y,
          vx: pt.vx,
          vy: pt.vy,
          alpha: 1,
          decay: 1 / (55 * (isGrand ? pt.life * 1.55 : pt.life * 1.1)),
          size: isGrand ? pt.size * 1.85 : pt.size * (1.15 + scale * 0.2),
          color: palette[i % palette.length],
          gravity,
          drag: isGrand ? 0.968 : 0.972,
          trail: [{ x, y }],
          twinkle: isGrand || shape === 'willow' || i % 3 === 0,
        });
      }

      if (isGrand) {
        // Inner contrasting rose-gold ring + shimmering willow crown
        const inner = generateBurstVectors('ring', 30, baseSpeed * 0.56);
        for (let i = 0; i < inner.length; i++) {
          const pt = inner[i];
          sparks.push({
            x,
            y,
            vx: pt.vx,
            vy: pt.vy,
            alpha: 1,
            decay: 1 / (55 * 1.35),
            size: 3.1,
            color: i % 2 === 0 ? '#FFF7E8' : '#F2B5C2',
            gravity: 0.025,
            drag: 0.966,
            trail: [{ x, y }],
            twinkle: true,
          });
        }
        const outer = generateBurstVectors('willow', 34, baseSpeed * 1.25);
        for (let i = 0; i < outer.length; i++) {
          const pt = outer[i];
          sparks.push({
            x,
            y,
            vx: pt.vx,
            vy: pt.vy,
            alpha: 1,
            decay: 1 / (55 * 1.9),
            size: 2.6,
            color: i % 3 === 0 ? '#FFF4D6' : '#E8C170',
            gravity: 0.056,
            drag: 0.974,
            trail: [{ x, y }],
            twinkle: true,
          });
        }
      }

      if (flashes.length < 3 || isGrand) {
        flashes.push({
          x,
          y,
          radius: 16,
          maxRadius: isGrand ? Math.min(width, height) * 0.42 : 125 * scale,
          alpha: isGrand ? 0.52 : 0.24,
          color: palette[0],
        });
      }

      skyGlow = Math.min(0.42, skyGlow + (isGrand ? 0.34 : 0.06));
      burstCount += 1;
      canvas.dataset.bursts = String(burstCount);
    };

    const launchRocket = (
      x: number,
      targetY: number,
      shape: BurstShape,
      palette: string[],
      isGrand = false
    ) => {
      const startY = height + 18;
      const dist = Math.max(160, startY - targetY);
      const accel = isGrand ? 0.145 : 0.125;
      const vy = -Math.sqrt(2 * accel * dist);
      rockets.push({
        x,
        y: startY,
        vx: (Math.random() - 0.5) * (isGrand ? 0.12 : 0.9),
        vy,
        targetY,
        palette,
        shape,
        isGrand,
        trail: [],
      });
    };

    // Choreographed cinematic opening wave timeline (ms)
    const startTime = performance.now();
    const timers: number[] = [];

    const schedule = (delayMs: number, fn: () => void) => {
      timers.push(window.setTimeout(fn, delayMs));
    };

    // t=0ms: ONE giant hero rocket climbs straight up the center sky
    launchRocket(width * 0.5, height * 0.38, 'chrysanthemum', ROMANTIC_PALETTES[0], true);

    // Quick supporting duo climbing on both sides
    schedule(260, () => {
      launchRocket(width * 0.22, height * 0.32, 'willow', ROMANTIC_PALETTES[1]);
      launchRocket(width * 0.78, height * 0.3, 'willow', ROMANTIC_PALETTES[2]);
    });

    // t=1150ms–5400ms: Escalating waves of surrounding firecrackers blooming bigger & fuller
    schedule(1050, () => {
      launchRocket(width * 0.34, height * 0.22, 'heart', ROMANTIC_PALETTES[1]);
      launchRocket(width * 0.66, height * 0.22, 'heart', ROMANTIC_PALETTES[1]);
    });

    const waveDelays = [1450, 1850, 2250, 2650, 3100, 3550, 4100, 4700];
    waveDelays.forEach((delay, idx) => {
      schedule(delay, () => {
        if (finishedRef.current) return;
        const count = idx < 4 ? 2 : 1;
        for (let k = 0; k < count; k++) {
          const x = width * (0.1 + Math.random() * 0.8);
          const y = height * (0.14 + Math.random() * 0.42);
          const pal = ROMANTIC_PALETTES[(shapeIdx + k) % ROMANTIC_PALETTES.length];
          const shp = pickBurstShape(shapeIdx++);
          // Mix instant aerial blooms with rising rockets for nonstop crescendo
          if (idx % 2 === 0 || k === 0) {
            spawnBurst(x, y, pal, shp, idx >= 1 && idx <= 5 ? 1.28 : 1.08, false);
          } else {
            launchRocket(x, y, shp, pal, false);
          }
        }
      });
    });

    // Second grand golden crown around the greeting reveal
    schedule(2600, () => {
      if (finishedRef.current) return;
      spawnBurst(width * 0.5, height * 0.44, ROMANTIC_PALETTES[2], 'chrysanthemum', 1.4, true);
    });

    // Frame loop
    let rafId = 0;
    let lastStage: IntroStage = 'launch';

    const frame = (now: number) => {
      const elapsed = now - startTime;
      const nextStage = getIntroStage(elapsed);
      if (nextStage !== lastStage) {
        lastStage = nextStage;
        setStage(nextStage);
        if (nextStage === 'fadeOut' && !revealTriggeredRef.current) {
          revealTriggeredRef.current = true;
          onBeginRevealRef.current();
          setIsExiting(true);
        }
        if (nextStage === 'done') {
          if (!finishedRef.current) {
            finishedRef.current = true;
            onCompleteRef.current();
          }
          return;
        }
      }

      // Soft persistence fade creates lush glowing rocket & firework trails
      ctx.fillStyle = 'rgba(6, 8, 18, 0.24)';
      ctx.fillRect(0, 0, width, height);

      // Ambient warm sky illumination during grand explosions
      if (skyGlow > 0.005) {
        const g = ctx.createRadialGradient(
          width * 0.5,
          height * 0.4,
          0,
          width * 0.5,
          height * 0.4,
          Math.max(width, height) * 0.65
        );
        g.addColorStop(0, `rgba(244, 196, 134, ${(skyGlow * 0.35).toFixed(3)})`);
        g.addColorStop(0.5, `rgba(182, 88, 122, ${(skyGlow * 0.22).toFixed(3)})`);
        g.addColorStop(1, 'rgba(6, 8, 18, 0)');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, width, height);
        skyGlow *= 0.945;
      }

      // Twinkling stars
      const t = now / 1000;
      for (let i = 0; i < stars.length; i++) {
        const st = stars[i];
        const tw = 0.55 + 0.45 * Math.sin(t * 1.4 + st.phase);
        ctx.fillStyle = `rgba(255, 246, 234, ${(st.alpha * tw).toFixed(3)})`;
        ctx.beginPath();
        ctx.arc(st.x, st.y, st.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Shockwave / light bloom halos
      ctx.save();
      ctx.globalCompositeOperation = 'lighter';
      for (let i = flashes.length - 1; i >= 0; i--) {
        const f = flashes[i];
        f.radius += (f.maxRadius - f.radius) * 0.11;
        f.alpha *= 0.89;
        if (f.alpha < 0.01) {
          flashes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.radius);
        grad.addColorStop(0, `rgba(255, 240, 210, ${(f.alpha * 0.55).toFixed(3)})`);
        grad.addColorStop(0.45, `rgba(232, 193, 112, ${(f.alpha * 0.22).toFixed(3)})`);
        grad.addColorStop(1, 'rgba(232, 193, 112, 0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.radius, 0, Math.PI * 2);
        ctx.fill();
      }

      // Rockets
      for (let i = rockets.length - 1; i >= 0; i--) {
        const r = rockets[i];
        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > (r.isGrand ? 15 : 10)) r.trail.shift();

        r.x += r.vx;
        r.y += r.vy;
        r.vy += r.isGrand ? 0.145 : 0.125;

        for (let j = 0; j < r.trail.length; j++) {
          const p = r.trail[j];
          const ratio = (j + 1) / r.trail.length;
          ctx.fillStyle = `rgba(250, 216, 138, ${(ratio * 0.85).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(p.x, p.y, (r.isGrand ? 2.2 : 1.3) + ratio * (r.isGrand ? 2.8 : 1.6), 0, Math.PI * 2);
          ctx.fill();
        }

        ctx.fillStyle = '#FFFDF7';
        ctx.beginPath();
        ctx.arc(r.x, r.y, r.isGrand ? 4.4 : 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (r.vy >= 0 || r.y <= r.targetY) {
          spawnBurst(r.x, r.y, r.palette, r.shape, r.isGrand ? 1.5 : 1.08, r.isGrand);
          rockets.splice(i, 1);
        }
      }

      // Safety cap keeps framerates silky across all devices
      if (sparks.length > 420) {
        sparks.splice(0, sparks.length - 420);
      }

      // Sparks
      for (let i = sparks.length - 1; i >= 0; i--) {
        const sp = sparks[i];
        sp.alpha -= sp.decay;
        if (sp.alpha <= 0.015) {
          sparks.splice(i, 1);
          continue;
        }
        sp.trail.push({ x: sp.x, y: sp.y });
        if (sp.trail.length > 4) sp.trail.shift();

        sp.vx *= sp.drag;
        sp.vy *= sp.drag;
        sp.vy += sp.gravity;
        sp.x += sp.vx;
        sp.y += sp.vy;

        const twinkle = sp.twinkle && Math.random() > 0.72 ? 0.5 : 1;
        const alpha = Math.max(0, Math.min(1, sp.alpha * twinkle));

        if (sp.trail.length > 1) {
          ctx.strokeStyle = sp.color;
          ctx.globalAlpha = alpha * 0.42;
          ctx.lineWidth = Math.max(0.9, sp.size * 0.72);
          ctx.beginPath();
          ctx.moveTo(sp.trail[0].x, sp.trail[0].y);
          for (let j = 1; j < sp.trail.length; j++) {
            ctx.lineTo(sp.trail[j].x, sp.trail[j].y);
          }
          ctx.lineTo(sp.x, sp.y);
          ctx.stroke();
        }

        ctx.globalAlpha = alpha;
        ctx.fillStyle = sp.color;
        ctx.beginPath();
        ctx.arc(sp.x, sp.y, sp.size * (0.55 + sp.alpha * 0.5), 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.restore();

      if (elapsed < INTRO_DURATION_MS + 100) {
        rafId = window.requestAnimationFrame(frame);
      }
    };

    // Paint initial pitch midnight sky before first animation frame
    ctx.fillStyle = '#060812';
    ctx.fillRect(0, 0, width, height);
    rafId = window.requestAnimationFrame(frame);

    // Guarantee completion even if tab was briefly backgrounded
    const fallbackTimer = window.setTimeout(() => {
      finishImmediately();
    }, INTRO_DURATION_MS + 600);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      timers.forEach((id) => window.clearTimeout(id));
      window.clearTimeout(fallbackTimer);
    };
  }, []);

  const showGreeting = stage === 'greeting' || stage === 'fadeOut';

  return (
    <div
      data-testid="intro-overlay"
      data-stage={stage}
      role="region"
      aria-label="New Year fireworks opening celebration"
      className={`fixed inset-0 z-50 flex items-center justify-center bg-[#060812] transition-opacity duration-700 ease-out ${
        isExiting ? 'pointer-events-none opacity-0' : 'opacity-100'
      }`}
    >
      <canvas
        ref={canvasRef}
        data-testid="intro-fireworks-canvas"
        data-bursts="0"
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
      />

      {/* Soft dark radial backing behind greeting text when fireworks bloom */}
      <div
        className={`pointer-events-none relative z-10 flex flex-col items-center px-6 text-center transition-all duration-1000 ease-out ${
          showGreeting
            ? 'translate-y-0 scale-100 opacity-100'
            : 'translate-y-4 scale-95 opacity-0'
        }`}
      >
        <p className="text-xs font-medium tracking-[0.28em] text-[#F5D68E] uppercase drop-shadow-[0_2px_16px_rgba(232,193,112,0.55)] sm:text-sm">
          Happy New Year {targetYear}
        </p>
        <h2 className="font-display mt-3 text-6xl leading-none font-medium italic tracking-tight text-[#FFF8EF] drop-shadow-[0_4px_28px_rgba(242,186,198,0.5)] sm:text-7xl md:text-8xl">
          For Nidhi
        </h2>
        <div
          aria-hidden="true"
          className="mt-6 h-px w-28 bg-gradient-to-r from-transparent via-[#E8C170]/80 to-transparent"
        />
      </div>

      <button
        type="button"
        onClick={finishImmediately}
        className="absolute right-5 bottom-6 z-20 rounded-full border border-white/20 bg-[#0A0E1C]/55 px-4 py-2 text-xs font-medium tracking-wide text-[#E7DFD5] backdrop-blur-md transition-colors duration-200 hover:border-white/40 hover:bg-[#0A0E1C]/80 hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E8C170]"
      >
        Skip
      </button>
    </div>
  );
}
