export interface CountdownSnapshot {
  targetYear: number;
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  totalRemainingMs: number;
  isNewYear: boolean;
  yearProgress: number;
  timezoneLabel: string;
}

/** Bangladesh Standard Time (Asia/Dhaka) is always UTC+06:00 (no DST). */
export const BANGLADESH_UTC_OFFSET_HOURS = 6;
export const BANGLADESH_TIMEZONE_LABEL = 'Bangladesh Time (GMT+6)';

/**
 * Returns the calendar date parts (year, month 1-12, day 1-31) in Bangladesh (GMT+6).
 */
export function getBangladeshDateParts(now: Date): {
  year: number;
  month: number;
  day: number;
} {
  const shifted = new Date(now.getTime() + BANGLADESH_UTC_OFFSET_HOURS * 3600_000);
  return {
    year: shifted.getUTCFullYear(),
    month: shifted.getUTCMonth() + 1,
    day: shifted.getUTCDate(),
  };
}

/**
 * Returns the upcoming January 1st year in Bangladesh Standard Time (GMT+6).
 * Stays on the arrived year through January 1st and 2nd in Bangladesh.
 */
export function getTargetYear(now: Date): number {
  const { year, month, day } = getBangladeshDateParts(now);
  if (month === 1 && day <= 2) {
    return year;
  }
  return year + 1;
}

/**
 * Returns the exact UTC instant corresponding to 00:00:00 January 1st
 * in Bangladesh Standard Time (GMT+06:00), which is Dec 31st 18:00:00 UTC.
 */
export function getTargetMidnight(targetYear: number): Date {
  return new Date(Date.UTC(targetYear, 0, 1, -BANGLADESH_UTC_OFFSET_HOURS, 0, 0, 0));
}

export function calculateCountdown(now: Date, overrideYear?: number): CountdownSnapshot {
  const targetYear = overrideYear ?? getTargetYear(now);
  const target = getTargetMidnight(targetYear);
  const prevNewYear = getTargetMidnight(targetYear - 1);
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
      timezoneLabel: BANGLADESH_TIMEZONE_LABEL,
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
    timezoneLabel: BANGLADESH_TIMEZONE_LABEL,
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
