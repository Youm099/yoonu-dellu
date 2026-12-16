/** A question with one text answer. Implemented and tested, ready for later chapters. */
export class Puzzle {
  private id: string;
  private prompt: string;
  private solution: string;
  private solved: boolean;
  private attempts: number;

  constructor(id: string, prompt: string, solution: string) {
    this.id = id;
    this.prompt = prompt;
    this.solution = solution;
    this.solved = false;
    this.attempts = 0;
  }

  getId(): string {
    return this.id;
  }

  getPrompt(): string {
    return this.prompt;
  }

  /** Answers are compared without extra spaces and ignoring upper/lower case. */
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
}
