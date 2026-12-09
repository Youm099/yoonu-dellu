export class GameProgress {
  private completedChapterIndexes = new Set<number>();
  private completedRitualNames = new Set<string>();
  private completedPuzzleIds = new Set<string>();

  constructor(public currentChapterIndex: number = 0) {}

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

  completePuzzle(id: string): void {
    this.completedPuzzleIds.add(id);
  }

  isPuzzleCompleted(id: string): boolean {
    return this.completedPuzzleIds.has(id);
  }

  advanceChapter(totalChapters: number): boolean {
    if (this.currentChapterIndex + 1 >= totalChapters) {
      return false;
    }
    this.currentChapterIndex += 1;
    return true;
  }

  get chapterCount(): number {
    return this.completedChapterIndexes.size;
  }
}
