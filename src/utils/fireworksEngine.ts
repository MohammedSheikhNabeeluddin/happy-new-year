export type BurstShape = 'chrysanthemum' | 'willow' | 'ring' | 'heart';

export interface VectorPoint {
  vx: number;
  vy: number;
  life: number;
  size: number;
}

export const ROMANTIC_PALETTES: readonly string[][] = [
  ['#F6D78B', '#E8C170', '#FFF6DC', '#D99B52'],
  ['#F2B5C2', '#E598A8', '#FFF0F3', '#C96F86'],
  ['#F7E7CE', '#E8C170', '#F0B6C2', '#FFFFFF'],
  ['#D6DFF8', '#FFF3DA', '#E8C170', '#B9C8F0'],
];

/**
 * Generates initial velocity vectors for a firework burst shape.
 * Pure helper so particle distributions are deterministic and unit-testable.
 */
export function generateBurstVectors(
  shape: BurstShape,
  count: number,
  baseSpeed: number,
  rng: () => number = Math.random
): VectorPoint[] {
  const safeCount = Math.max(8, Math.floor(count));
  const points: VectorPoint[] = [];

  if (shape === 'heart') {
    for (let i = 0; i < safeCount; i++) {
      const t = (i / safeCount) * Math.PI * 2;
      const hx = 16 * Math.pow(Math.sin(t), 3);
      const hy = -(
        13 * Math.cos(t) -
        5 * Math.cos(2 * t) -
        2 * Math.cos(3 * t) -
        Math.cos(4 * t)
      );
      const scale = (baseSpeed / 16) * (0.94 + rng() * 0.12);
      points.push({
        vx: hx * scale,
        vy: hy * scale,
        life: 0.92 + rng() * 0.25,
        size: 1.9 + rng() * 1.1,
      });
    }
    return points;
  }

  if (shape === 'ring') {
    for (let i = 0; i < safeCount; i++) {
      const angle = (i / safeCount) * Math.PI * 2 + (rng() - 0.5) * 0.04;
      const speed = baseSpeed * (0.9 + rng() * 0.16);
      points.push({
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        life: 0.8 + rng() * 0.28,
        size: 1.8 + rng() * 1.2,
      });
    }
    return points;
  }

  if (shape === 'willow') {
    for (let i = 0; i < safeCount; i++) {
      const angle = rng() * Math.PI * 2;
      const speed = baseSpeed * (0.28 + rng() * 0.82);
      points.push({
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed * 0.9 - 0.4,
        life: 1.15 + rng() * 0.5,
        size: 1.6 + rng() * 1.2,
      });
    }
    return points;
  }

  // chrysanthemum
  for (let i = 0; i < safeCount; i++) {
    const angle = (i / safeCount) * Math.PI * 2 + (rng() - 0.5) * 0.12;
    const shell = i % 2 === 0 ? 1 : 0.62;
    const speed = baseSpeed * shell * (0.78 + rng() * 0.34);
    points.push({
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 0.78 + rng() * 0.42,
      size: 1.7 + rng() * 1.4,
    });
  }
  return points;
}

export function pickBurstShape(index: number): BurstShape {
  const order: BurstShape[] = ['chrysanthemum', 'heart', 'willow', 'ring'];
  return order[Math.abs(index) % order.length];
}
