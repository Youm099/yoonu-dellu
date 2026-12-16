import type { Chapter } from "./Chapter";
import type { Location, LocationId } from "./Location";

export class World {
  private chapters: Chapter[];

  constructor(chapters: Chapter[]) {
    this.chapters = [...chapters];
  }

  getChapter(index: number): Chapter | undefined {
    return this.chapters[index];
  }

  getChapterCount(): number {
    return this.chapters.length;
  }

  getLocationInChapter(chapterIndex: number, locationId: LocationId): Location | undefined {
    return this.getChapter(chapterIndex)?.findLocation(locationId);
  }
}
