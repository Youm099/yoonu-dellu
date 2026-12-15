export const ACTION_COSTS = {
  travel: 2,
  pickup: 1,
  examine: 1,
  place: 1,
  hint: 2,
} as const;

export type WarningThreshold = 10 | 5 | 2;

export class Timer {
  private remaining: number;
  private readonly triggeredWarnings = new Set<WarningThreshold>();

  constructor(public readonly maxUnits: number = 20) {
    this.remaining = maxUnits;
  }

  getRemaining(): number {
    return this.remaining;
  }

  isExpired(): boolean {
    return this.remaining <= 0;
  }

  spend(units: number): WarningThreshold | undefined {
    if (units <= 0 || this.isExpired()) {
      return undefined;
    }

    this.remaining = Math.max(0, this.remaining - units);

    if (this.remaining <= 0) {
      return undefined;
    }

    const thresholds: readonly WarningThreshold[] = [2, 5, 10];
    for (const threshold of thresholds) {
      if (this.remaining <= threshold && !this.triggeredWarnings.has(threshold)) {
        this.triggeredWarnings.add(threshold);
        return threshold;
      }
    }

    return undefined;
  }

  reset(): void {
    this.remaining = this.maxUnits;
    this.triggeredWarnings.clear();
  }
}
