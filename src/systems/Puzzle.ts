export class Puzzle {
  private solved = false;
  private attempts = 0;

  constructor(
    public readonly id: string,
    public readonly prompt: string,
    public readonly solution: string,
  ) {}

  solve(answer: string): boolean {
    this.attempts += 1;
    this.solved = answer.trim().toLowerCase() === this.solution.trim().toLowerCase();
    return this.solved;
  }

  isSolved(): boolean {
    return this.solved;
  }

  getAttemptCount(): number {
    return this.attempts;
  }

  reset(): void {
    this.solved = false;
    this.attempts = 0;
  }
}
