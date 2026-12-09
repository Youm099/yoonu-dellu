import { Chapter } from "./Chapter";
import { Location } from "./Location";

export class World {
  constructor(public readonly chapters: Chapter[] = []) {}

  addChapter(chapter: Chapter): void {
    this.chapters.push(chapter);
  }

  getChapter(index: number): Chapter | undefined {
    return this.chapters[index];
  }

  static createYoonuDelluWorld(): World {
    return new World([
      new Chapter(
        "Chapter 1 - The Awakening",
        "Coumba enters the school courtyard and discovers the first clues.",
        [
          new Location("Courtyard", "A quiet place where the first lesson begins."),
          new Location("Classroom", "The room where questions become knowledge."),
        ],
      ),
      new Chapter(
        "Chapter 2 - The Trial",
        "The group follows the clues and prepares for the ritual.",
        [
          new Location("Library", "Old books hold the secrets of Yoonu Dellu."),
          new Location("Baobab", "A meeting point under the great baobab tree."),
        ],
      ),
      new Chapter(
        "Chapter 3 - The Light",
        "Every answer leads to a final understanding.",
        [new Location("Sacred Clearing", "The last location on the path.")],
      ),
    ]);
  }
}
