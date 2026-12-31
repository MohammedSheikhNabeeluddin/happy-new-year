import { forwardRef, useEffect, useImperativeHandle, useRef } from 'react';
import {
  BurstShape,
  ROMANTIC_PALETTES,
  generateBurstVectors,
  pickBurstShape,
} from '../utils/fireworksEngine';

interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  speed: number;
  alpha: number;
}

interface Rocket {
  x: number;
  y: number;
  vx: number;
  vy: number;
  targetY: number;
  palette: string[];
  shape: BurstShape;
  trail: Array<{ x: number; y: number }>;
}

interface Spark {
  x: number;
  y: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
  trail: Array<{ x: number; y: number }>;
  gravity: number;
  twinkle: boolean;
}

export interface FireworksHandle {
  launchVolley: (count?: number) => void;
  launchBurstAt: (x: number, y: number, shape?: BurstShape) => void;
}

interface FireworksCanvasProps {
  celebrationMode: boolean;
  onBurstCountChange?: (count: number) => void;
}

export const FireworksCanvas = forwardRef<FireworksHandle, FireworksCanvasProps>(
  function FireworksCanvas({ celebrationMode, onBurstCountChange }, ref) {
    const canvasRef = useRef<HTMLCanvasElement | null>(null);
    const celebrationRef = useRef(celebrationMode);
    const onBurstRef = useRef(onBurstCountChange);
    const stateRef = useRef<{
      rockets: Rocket[];
      sparks: Spark[];
      stars: Star[];
      width: number;
      height: number;
      shapeIndex: number;
      burstTotal: number;
      spawnTimer: number;
      reducedMotion: boolean;
    }>({
      rockets: [],
      sparks: [],
      stars: [],
      width: 1440,
      height: 900,
      shapeIndex: 0,
      burstTotal: 0,
      spawnTimer: 0.4,
      reducedMotion: false,
    });

    useEffect(() => {
      celebrationRef.current = celebrationMode;
    }, [celebrationMode]);

    useEffect(() => {
      onBurstRef.current = onBurstCountChange;
    }, [onBurstCountChange]);

    const explodeAt = (x: number, y: number, palette: string[], shape: BurstShape) => {
      const s = stateRef.current;
      const count = shape === 'heart' ? 58 : shape === 'willow' ? 68 : 54;
      const baseSpeed = shape === 'willow' ? 3.8 : shape === 'heart' ? 3.2 : 4.2;
      const vectors = generateBurstVectors(shape, count, baseSpeed);
      const gravity = shape === 'willow' ? 0.055 : 0.042;

      for (let i = 0; i < vectors.length; i++) {
        const pt = vectors[i];
        s.sparks.push({
          x,
          y,
          vx: pt.vx,
          vy: pt.vy,
          alpha: 1,
          decay: 1 / (60 * pt.life),
          size: pt.size,
          color: palette[i % palette.length],
          trail: [{ x, y }],
          gravity,
          twinkle: shape === 'willow' || i % 4 === 0,
        });
      }

      // Soft warm flash glow particle
      s.sparks.push({
        x,
        y,
        vx: 0,
        vy: 0,
        alpha: 0.5,
        decay: 0.045,
        size: 38,
        color: palette[0],
        trail: [],
        gravity: 0,
        twinkle: false,
      });

      s.burstTotal += 1;
      const canvasEl = canvasRef.current;
      if (canvasEl) {
        canvasEl.dataset.bursts = String(s.burstTotal);
      }
      onBurstRef.current?.(s.burstTotal);
    };

    const launchRocket = (targetX?: number, targetY?: number, forcedShape?: BurstShape) => {
      const s = stateRef.current;
      const startX =
        targetX !== undefined
          ? Math.max(40, Math.min(s.width - 40, targetX))
          : s.width * (0.14 + Math.random() * 0.72);
      const goalY =
        targetY !== undefined
          ? Math.max(70, Math.min(s.height * 0.65, targetY))
          : s.height * (0.14 + Math.random() * 0.3);
      const startY = s.height + 12;
      const distance = Math.max(180, startY - goalY);
      const initialVy = -Math.sqrt(2 * 0.11 * distance);
      const palette = ROMANTIC_PALETTES[s.shapeIndex % ROMANTIC_PALETTES.length];
      const shape = forcedShape ?? pickBurstShape(s.shapeIndex);
      s.shapeIndex += 1;

      s.rockets.push({
        x: startX,
        y: startY,
        vx: (Math.random() - 0.5) * 0.75,
        vy: initialVy,
        targetY: goalY,
        palette,
        shape,
        trail: [],
      });
    };

    useImperativeHandle(ref, () => ({
      launchVolley(count = 4) {
        const s = stateRef.current;
        for (let i = 0; i < count; i++) {
          const spreadX =
            s.width * (0.18 + (i / Math.max(1, count - 1)) * 0.64) +
            (Math.random() - 0.5) * 60;
          const spreadY = s.height * (0.16 + Math.random() * 0.24);
          window.setTimeout(() => {
            if (s.reducedMotion) {
              const palette = ROMANTIC_PALETTES[s.shapeIndex % ROMANTIC_PALETTES.length];
              explodeAt(spreadX, spreadY, palette, pickBurstShape(s.shapeIndex++));
            } else {
              launchRocket(spreadX, spreadY);
            }
          }, i * 160);
        }
      },
      launchBurstAt(x: number, y: number, shape?: BurstShape) {
        const s = stateRef.current;
        const palette = ROMANTIC_PALETTES[s.shapeIndex % ROMANTIC_PALETTES.length];
        const chosen = shape ?? pickBurstShape(s.shapeIndex++);
        explodeAt(x, y, palette, chosen);
      },
    }));

    useEffect(() => {
      const canvas = canvasRef.current;
      if (!canvas) return;
      const ctx = canvas.getContext('2d');
      if (!ctx) return;

      const s = stateRef.current;
      const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
      s.reducedMotion = mediaQuery.matches;

      const seedStars = (width: number, height: number) => {
        const count = Math.min(130, Math.max(55, Math.floor((width * height) / 11500)));
        s.stars = Array.from({ length: count }, () => ({
          x: Math.random() * width,
          y: Math.random() * height,
          r: 0.6 + Math.random() * 1.4,
          phase: Math.random() * Math.PI * 2,
          speed: 0.4 + Math.random() * 1.1,
          alpha: 0.2 + Math.random() * 0.55,
        }));
      };

      const resize = () => {
        const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
        const w = window.innerWidth;
        const h = window.innerHeight;
        s.width = w;
        s.height = h;
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
        canvas.style.width = `${w}px`;
        canvas.style.height = `${h}px`;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        seedStars(w, h);
      };

      resize();
      window.addEventListener('resize', resize);

      // Frame opening bursts visibly around the outer sky edges & behind glass
      if (!s.reducedMotion) {
        explodeAt(s.width * 0.09, s.height * 0.19, ROMANTIC_PALETTES[0], 'chrysanthemum');
        explodeAt(s.width * 0.91, s.height * 0.24, ROMANTIC_PALETTES[1], 'heart');
        explodeAt(s.width * 0.14, s.height * 0.72, ROMANTIC_PALETTES[2], 'willow');
        launchRocket(s.width * 0.86, s.height * 0.62, 'ring');
      }

      const handleMediaChange = (event: MediaQueryListEvent) => {
        s.reducedMotion = event.matches;
      };
      mediaQuery.addEventListener('change', handleMediaChange);

      let rafId = 0;
      let lastTime = performance.now();

      const frame = (now: number) => {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;
        const t = now / 1000;

        ctx.clearRect(0, 0, s.width, s.height);

        // Draw delicate twinkling stars
        for (let i = 0; i < s.stars.length; i++) {
          const star = s.stars[i];
          const twinkle = s.reducedMotion
            ? 1
            : 0.55 + 0.45 * Math.sin(t * star.speed + star.phase);
          ctx.fillStyle = `rgba(255, 245, 232, ${(star.alpha * twinkle).toFixed(3)})`;
          ctx.beginPath();
          ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
          ctx.fill();
        }

        // Periodic ambient launches
        if (!s.reducedMotion) {
          s.spawnTimer -= dt;
          if (s.spawnTimer <= 0) {
            const isCelebrating = celebrationRef.current;
            launchRocket();
            if (isCelebrating && Math.random() > 0.35) {
              launchRocket();
            }
            s.spawnTimer = isCelebrating
              ? 0.65 + Math.random() * 0.55
              : 1.7 + Math.random() * 1.1;
          }
        }

        // Update rockets
        for (let i = s.rockets.length - 1; i >= 0; i--) {
          const r = s.rockets[i];
          r.trail.push({ x: r.x, y: r.y });
          if (r.trail.length > 9) r.trail.shift();

          r.x += r.vx;
          r.y += r.vy;
          r.vy += 0.11;

          // Draw trail
          for (let j = 0; j < r.trail.length; j++) {
            const p = r.trail[j];
            const ratio = (j + 1) / r.trail.length;
            ctx.fillStyle = `rgba(246, 215, 139, ${(ratio * 0.65).toFixed(3)})`;
            ctx.beginPath();
            ctx.arc(p.x, p.y, 1.1 + ratio * 1.2, 0, Math.PI * 2);
            ctx.fill();
          }

          // Head spark
          ctx.fillStyle = '#FFF9EB';
          ctx.beginPath();
          ctx.arc(r.x, r.y, 2.2, 0, Math.PI * 2);
          ctx.fill();

          if (r.vy >= 0 || r.y <= r.targetY) {
            explodeAt(r.x, r.y, r.palette, r.shape);
            s.rockets.splice(i, 1);
          }
        }

        // Cap spark array so prolonged sessions remain silky smooth
        if (s.sparks.length > 480) {
          s.sparks.splice(0, s.sparks.length - 480);
        }

        // Update sparks
        ctx.save();
        ctx.globalCompositeOperation = 'lighter';
        for (let i = s.sparks.length - 1; i >= 0; i--) {
          const sp = s.sparks[i];
          sp.alpha -= sp.decay;
          if (sp.alpha <= 0.01) {
            s.sparks.splice(i, 1);
            continue;
          }

          if (sp.gravity === 0 && sp.size > 12) {
            // Soft ambient flash halo
            const grad = ctx.createRadialGradient(sp.x, sp.y, 0, sp.x, sp.y, sp.size * 2.1);
            grad.addColorStop(0, `rgba(248, 219, 152, ${(sp.alpha * 0.35).toFixed(3)})`);
            grad.addColorStop(1, 'rgba(248, 219, 152, 0)');
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.arc(sp.x, sp.y, sp.size * 2.1, 0, Math.PI * 2);
            ctx.fill();
            continue;
          }

          sp.trail.push({ x: sp.x, y: sp.y });
          if (sp.trail.length > 5) sp.trail.shift();

          sp.vx *= 0.972;
          sp.vy *= 0.972;
          sp.vy += sp.gravity;
          sp.x += sp.vx;
          sp.y += sp.vy;

          const shimmer = sp.twinkle && Math.random() > 0.7 ? 0.55 : 1;
          const alpha = Math.max(0, Math.min(1, sp.alpha * shimmer));

          // Delicate trailing streak
          if (sp.trail.length > 1) {
            ctx.strokeStyle = sp.color;
            ctx.globalAlpha = alpha * 0.36;
            ctx.lineWidth = Math.max(0.8, sp.size * 0.65);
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

        rafId = window.requestAnimationFrame(frame);
      };

      rafId = window.requestAnimationFrame(frame);

      return () => {
        window.cancelAnimationFrame(rafId);
        window.removeEventListener('resize', resize);
        mediaQuery.removeEventListener('change', handleMediaChange);
      };
    }, []);

    return (
      <canvas
        ref={canvasRef}
        data-testid="fireworks-canvas"
        data-bursts="0"
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0 h-full w-full"
      />
    );
  }
);
