export type IntroStage = 'launch' | 'finale' | 'greeting' | 'fadeOut' | 'done';

export const INTRO_DURATION_MS = 6800;

export function getIntroStage(elapsedMs: number): IntroStage {
  if (elapsedMs < 0) return 'launch';
  if (elapsedMs < 1350) return 'launch';
  if (elapsedMs < 3150) return 'finale';
  if (elapsedMs < 5700) return 'greeting';
  if (elapsedMs < INTRO_DURATION_MS) return 'fadeOut';
  return 'done';
}

export function shouldSkipIntroByUrl(search: string): boolean {
  const params = new URLSearchParams(search);
  return params.get('autostart') === '1' || params.get('skipIntro') === '1';
}

export function getIntroTextOpacity(elapsedMs: number): number {
  if (elapsedMs < 3050) return 0;
  if (elapsedMs < 4000) {
    return (elapsedMs - 3050) / 950;
  }
  if (elapsedMs < 5650) return 1;
  if (elapsedMs < INTRO_DURATION_MS) {
    return Math.max(0, 1 - (elapsedMs - 5650) / (INTRO_DURATION_MS - 5650));
  }
  return 0;
}
