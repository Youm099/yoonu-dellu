import { Coumba } from "./characters/Coumba";
import { CuriousStudent } from "./characters/CuriousStudent";
import { Skeptic } from "./characters/Skeptic";
import { SmartStudent } from "./characters/SmartStudent";
import { Teacher } from "./characters/Teacher";
import { Item } from "./items/Item";
import { Inventory } from "./items/Inventory";
import { GameProgress } from "./systems/GameProgress";
import { Puzzle } from "./systems/Puzzle";
import { Ritual } from "./systems/Ritual";
import { World } from "./world/World";

export class Game {
  readonly inventory = new Inventory();
  readonly progress = new GameProgress();
  readonly world = World.createYoonuDelluWorld();
  readonly coumba = new Coumba();
  readonly teacher = new Teacher("Ms. Faye", "Cultural Studies");
  readonly skeptic = new Skeptic("Mamadou");
  readonly curiousStudent = new CuriousStudent("Awa");
  readonly smartStudent = new SmartStudent("Ibrahima");
  readonly puzzle = new Puzzle(
    "first-clue",
    "I am a source of knowledge, but I am made of many pages. What am I?",
    "book",
  );
  readonly ritual = new Ritual(
    "The Ritual of Light",
    "Carry the first clue and solve the puzzle.",
    ["Clue"],
  );

  constructor() {
    this.inventory.add(new Item("Clue", "A handwritten clue found in the library."));
  }

  start(): string[] {
    const firstChapter = this.world.getChapter(this.progress.currentChapterIndex);
    return [
      "Welcome to Yoonu Dellu",
      this.coumba.beginAdventure(),
      this.teacher.introduce(),
      firstChapter?.describe() ?? "The world is empty.",
    ];
  }

  completeCurrentChapter(): boolean {
    const chapter = this.world.getChapter(this.progress.currentChapterIndex);
    if (!chapter) {
      return false;
    }

    chapter.complete();
    this.progress.completeChapter(this.progress.currentChapterIndex);
    return this.progress.advanceChapter(this.world.chapters.length);
  }

  tryPuzzle(answer: string): boolean {
    const solved = this.puzzle.solve(answer);
    if (solved) {
      this.progress.completePuzzle(this.puzzle.id);
    }
    return solved;
  }

  tryRitual(): boolean {
    const completed = this.ritual.perform(this.inventory);
    if (completed) {
      this.progress.completeRitual(this.ritual.name);
    }
    return completed;
  }
}
