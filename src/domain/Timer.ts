export const ACTION_COSTS = {
  travel: 2,
  pickup: 1,
  examine: 1,
  place: 1,
  hint: 2,
} as const;

export type WarningThreshold = 10 | 5 | 2;

const WARNING_THRESHOLDS: readonly WarningThreshold[] = [2, 5, 10];

export class Timer {
  private maxUnits: number;
  private remaining: number;
  private triggeredWarnings: Set<WarningThreshold>;

  constructor(maxUnits: number) {
    this.maxUnits = maxUnits;
    this.remaining = maxUnits;
    this.triggeredWarnings = new Set<WarningThreshold>();
  }

  getRemaining(): number {
    return this.remaining;
  }

  getMaxUnits(): number {
    return this.maxUnits;
  }

  isExpired(): boolean {
    return this.remaining <= 0;
  }

  /**
   * Rule: time never goes below 0, and nothing more can be spent once it is expired.
   * Returns a warning threshold the first time the remaining time drops to or below it.
   */
  spend(units: number): WarningThreshold | undefined {
    if (units <= 0 || this.isExpired()) {
      return undefined;
    }

    this.remaining = Math.max(0, this.remaining - units);
    if (this.remaining <= 0) {
      return undefined;
    }

    for (const threshold of WARNING_THRESHOLDS) {
      if (this.remaining <= threshold && !this.triggeredWarnings.has(threshold)) {
        this.triggeredWarnings.add(threshold);
        return threshold;
      }
    }
    return undefined;
  }
}
