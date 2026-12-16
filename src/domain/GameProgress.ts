export class GameProgress {
  private currentChapterIndex: number;
  private completedChapterIndexes: Set<number>;
  private completedRitualNames: Set<string>;

  constructor() {
    this.currentChapterIndex = 0;
    this.completedChapterIndexes = new Set<number>();
    this.completedRitualNames = new Set<string>();
  }

  getCurrentChapterIndex(): number {
    return this.currentChapterIndex;
  }

  completeChapter(index: number): void {
    this.completedChapterIndexes.add(index);
  }

  isChapterCompleted(index: number): boolean {
    return this.completedChapterIndexes.has(index);
  }

  completeRitual(name: string): void {
    this.completedRitualNames.add(name);
  }

  isRitualCompleted(name: string): boolean {
    return this.completedRitualNames.has(name);
  }

  /** Moves to the next chapter if there is one. */
  advanceChapter(totalChapters: number): boolean {
    if (this.currentChapterIndex + 1 >= totalChapters) {
      return false;
    }
    this.currentChapterIndex += 1;
    return true;
  }
}
