export interface CountdownSnapshot {
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
  isNewYear: boolean;
  yearProgress: number;
}

/**
 * Returns the local midnight timestamp for the upcoming January 1st.
 * If the current date is already January 1st–2nd, treats that year as the active celebration year.
 */
export function getTargetYear(now: Date): number {
  const month = now.getMonth();
  const day = now.getDate();
  if (month === 0 && day <= 2) {
    return now.getFullYear();
  }
  return now.getFullYear() + 1;
}

export function getTargetMidnight(targetYear: number): Date {
  return new Date(targetYear, 0, 1, 0, 0, 0, 0);
}

export function calculateCountdown(now: Date, overrideYear?: number): CountdownSnapshot {
  const targetYear = overrideYear ?? getTargetYear(now);
  const target = getTargetMidnight(targetYear);
  const prevNewYear = new Date(targetYear - 1, 0, 1, 0, 0, 0, 0);
  const yearSpanMs = Math.max(1, target.getTime() - prevNewYear.getTime());

  const diffMs = target.getTime() - now.getTime();
  if (diffMs <= 0) {
    return {
      targetYear,
      days: 0,
      hours: 0,
      minutes: 0,
      seconds: 0,
      totalRemainingMs: 0,
      isNewYear: true,
      yearProgress: 100,
    };
  }

  const totalSeconds = Math.floor(diffMs / 1000);
  const days = Math.floor(totalSeconds / 86400);
  const hours = Math.floor((totalSeconds % 86400) / 3600);
  const minutes = Math.floor((totalSeconds % 3600) / 60);
  const seconds = totalSeconds % 60;
  const elapsedMs = now.getTime() - prevNewYear.getTime();
  const rawProgress = (elapsedMs / yearSpanMs) * 100;
  const yearProgress = Math.min(100, Math.max(0, Number(rawProgress.toFixed(2))));

  return {
    targetYear,
    days,
    hours,
    minutes,
    seconds,
    totalRemainingMs: diffMs,
    isNewYear: false,
    yearProgress,
  };
}

export function padUnit(value: number): string {
  return String(Math.max(0, Math.floor(value))).padStart(2, '0');
}

export function formatCountdownLabel(snapshot: CountdownSnapshot): string {
  if (snapshot.isNewYear) {
    return `Welcome ${snapshot.targetYear}`;
  }
  if (snapshot.days === 0 && snapshot.hours === 0) {
    return `${padUnit(snapshot.minutes)}m ${padUnit(snapshot.seconds)}s left`;
  }
  if (snapshot.days === 0) {
    return `${snapshot.hours}h ${padUnit(snapshot.minutes)}m left`;
  }
  return `${snapshot.days}d ${padUnit(snapshot.hours)}h left`;
}
