import { Coumba } from "./characters/Coumba";
import { CuriousStudent } from "./characters/CuriousStudent";
import { Skeptic } from "./characters/Skeptic";
import { SmartStudent } from "./characters/SmartStudent";
import { Teacher } from "./characters/Teacher";
import {
  CHAPTER_COMPLETE_SCENE_7,
  CULTURAL_DISCLAIMER,
  INTRO_SCENES,
  RITUAL_MESSAGES,
  type CutsceneBeat,
} from "./data/chapter1Text";
import { Inventory } from "./items/Inventory";
import { Item } from "./items/Item";
import { GameProgress } from "./systems/GameProgress";
import { Ritual, type RitualPosition } from "./systems/Ritual";
import { ACTION_COSTS, Timer } from "./systems/Timer";
import type { Location, LocationId } from "./world/Location";
import { World } from "./world/World";

export interface ActionResult {
  readonly ok: boolean;
  readonly messages: string[];
  readonly gameOver: boolean;
  readonly chapterCompleted: boolean;
}

export class Game {
  inventory!: Inventory;
  progress!: GameProgress;
  timer!: Timer;
  world!: World;
  coumba!: Coumba;
  teacher!: Teacher;
  skeptic!: Skeptic;
  curiousStudent!: CuriousStudent;
  smartStudent!: SmartStudent;
  ritual!: Ritual;

  private currentLocation!: Location;
  private hintLevels = new Map<LocationId, number>();
  private gameOver = false;
  private chapterCompleted = false;

  constructor() {
    this.reset();
  }

  reset(): void {
    this.inventory = new Inventory();
    this.progress = new GameProgress();
    this.timer = new Timer(20);
    this.world = World.createYoonuDelluWorld();
    this.coumba = new Coumba("Coumba");
    this.teacher = new Teacher(
      "Mr. Ndoye",
      "A teacher familiar with Lébou history and traditions.",
      this.inventory,
    );
    this.skeptic = new Skeptic("Yakhara");
    this.curiousStudent = new CuriousStudent("Lamine");
    this.smartStudent = new SmartStudent("Ndieme");
    this.ritual = new Ritual(
      "Xamb Reconstruction",
      "Place the tam-tam at the center, milk on the seaward side, and millet on the entrance side.",
      ["Milk", "Millet", "Tam-tam"],
      {
        center: "Tam-tam",
        seaward: "Milk",
        entrance: "Millet",
      },
    );

    const startLocation = this.world.getLocationInChapter(0, "market");
    if (!startLocation) {
      throw new Error("Chapter 1 starting location (market) is missing.");
    }
    this.currentLocation = startLocation;
    this.hintLevels = new Map<LocationId, number>();
    this.gameOver = false;
    this.chapterCompleted = false;
  }

  getIntroScenes(): readonly CutsceneBeat[] {
    return INTRO_SCENES;
  }

  getCulturalDisclaimer(): string {
    return CULTURAL_DISCLAIMER;
  }

  start(): string[] {
    const firstChapter = this.world.getChapter(this.progress.currentChapterIndex);
    return [
      "Welcome to Yoonu Dellu: The Forgotten Path",
      this.coumba.narrateIntroduction(),
      this.teacher.introduce(),
      firstChapter?.describe() ?? "The world is empty.",
    ];
  }

  getCurrentLocation(): Location {
    return this.currentLocation;
  }

  getAllLocations(): readonly Location[] {
    return this.world.getChapter(this.progress.currentChapterIndex)?.locations ?? [];
  }

  getAvailableDestinations(): Location[] {
    return this.getAllLocations().filter((loc) => loc.id !== this.currentLocation.id);
  }

  isGameOver(): boolean {
    return this.gameOver;
  }

  isChapterCompleted(): boolean {
    return this.chapterCompleted;
  }

  getInventoryItems(): Item[] {
    return this.inventory.list();
  }

  travelTo(locationId: LocationId): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    if (locationId === this.currentLocation.id) {
      return {
        ok: false,
        messages: [`You are already at ${this.currentLocation.getName()}.`],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    const destination = this.world.getLocationInChapter(
      this.progress.currentChapterIndex,
      locationId,
    );
    if (!destination) {
      return {
        ok: false,
        messages: ["That location does not exist in Chapter 1."],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    this.currentLocation = destination;
    const messages: string[] = [
      this.teacher.moveTo(destination),
      destination.describe(),
      this.coumba.narrateLocation(destination),
      this.getArrivalStudentComment(destination.id),
    ];

    messages.push(...this.spendTime(ACTION_COSTS.travel));

    return {
      ok: true,
      messages,
      gameOver: this.gameOver,
      chapterCompleted: this.chapterCompleted,
    };
  }

  pickUpItem(itemName: string): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    const item = this.currentLocation.takeItem(itemName);
    if (!item) {
      return {
        ok: false,
        messages: [`There is no "${itemName}" here to pick up.`],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    this.teacher.collectItem(item);
    const messages: string[] = [
      `Mr. Ndoye picks up ${item.name} and stores it in the bag.`,
      item.describe(),
      this.curiousStudent.assist({
        type: "pickup",
        description: item.name,
        location: this.currentLocation.id,
      }),
    ];

    messages.push(...this.spendTime(ACTION_COSTS.pickup));

    return {
      ok: true,
      messages,
      gameOver: this.gameOver,
      chapterCompleted: this.chapterCompleted,
    };
  }

  examineDocument(docId: string): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    const doc = this.currentLocation.examineDocument(docId);
    if (!doc) {
      return {
        ok: false,
        messages: ["That document is not available at this location."],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    const messages: string[] = [
      `--- ${doc.title} ---`,
      doc.content,
      doc.ndiemeNote,
      this.smartStudent.assist({
        type: "examine",
        description: doc.title,
        location: this.currentLocation.id,
      }),
    ];

    messages.push(...this.spendTime(ACTION_COSTS.examine));

    return {
      ok: true,
      messages,
      gameOver: this.gameOver,
      chapterCompleted: this.chapterCompleted,
    };
  }

  askHint(): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    const locId = this.currentLocation.id;
    const currentLevel = this.hintLevels.get(locId) ?? 0;
    const hint = this.coumba.giveHint(locId, currentLevel);
    this.hintLevels.set(locId, Math.min(currentLevel + 1, 2));

    const messages: string[] = [hint];
    messages.push(...this.spendTime(ACTION_COSTS.hint));

    return {
      ok: true,
      messages,
      gameOver: this.gameOver,
      chapterCompleted: this.chapterCompleted,
    };
  }

  getMissingRitualItems(): string[] {
    return this.ritual.getMissingItems(this.inventory);
  }

  placeRitualItem(position: RitualPosition, itemName: string): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    if (this.currentLocation.id !== "xamb") {
      return {
        ok: false,
        messages: ["You must be at The Xamb to reconstruct the ritual."],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    const missing = this.ritual.getMissingItems(this.inventory);
    if (missing.length > 0) {
      return {
        ok: false,
        messages: [RITUAL_MESSAGES.missingItems(missing)],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    const outcome = this.ritual.placeItem(position, itemName, this.inventory);
    const posLabel = RITUAL_MESSAGES.positionLabels[position];

    if (outcome.status === "already_occupied") {
      return {
        ok: false,
        messages: [RITUAL_MESSAGES.alreadyPlacedAtPosition(posLabel)],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    if (outcome.status === "missing_from_inventory") {
      return {
        ok: false,
        messages: [RITUAL_MESSAGES.itemNotInInventory(itemName)],
        gameOver: false,
        chapterCompleted: false,
      };
    }

    if (outcome.status === "wrong_position") {
      const messages: string[] = [
        RITUAL_MESSAGES.wrongPlacement(outcome.itemName, posLabel),
        this.skeptic.assist({
          type: "wrong_placement",
          description: `${outcome.itemName} at ${posLabel}`,
          location: "xamb",
        }),
      ];
      messages.push(...this.spendTime(ACTION_COSTS.place));
      return {
        ok: false,
        messages,
        gameOver: this.gameOver,
        chapterCompleted: this.chapterCompleted,
      };
    }

    // Correct placement
    const messages: string[] = [
      RITUAL_MESSAGES.correctPlacement(outcome.itemName, posLabel),
      this.smartStudent.assist({
        type: "placed",
        description: `${outcome.itemName} at ${posLabel}`,
        location: "xamb",
      }),
    ];

    if (this.ritual.isCompleted()) {
      this.chapterCompleted = true;
      this.progress.completeRitual(this.ritual.name);
      this.completeCurrentChapter();
      this.timer.spend(ACTION_COSTS.place);
      messages.push("", ...CHAPTER_COMPLETE_SCENE_7);
      return {
        ok: true,
        messages,
        gameOver: false,
        chapterCompleted: true,
      };
    }

    messages.push(...this.spendTime(ACTION_COSTS.place));

    return {
      ok: true,
      messages,
      gameOver: this.gameOver,
      chapterCompleted: this.chapterCompleted,
    };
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

  private spendTime(cost: number): string[] {
    const messages: string[] = [];
    const warning = this.timer.spend(cost);
    if (warning !== undefined) {
      messages.push(this.coumba.warnTimer(warning));
    }
    if (this.timer.isExpired()) {
      this.gameOver = true;
      messages.push("", ...this.coumba.mockTimeout());
    }
    return messages;
  }

  private getArrivalStudentComment(locationId: LocationId): string {
    if (locationId === "market") {
      return this.curiousStudent.assist({
        type: "arrive",
        description: "The Market",
        location: "market",
      });
    }
    if (locationId === "city_hall") {
      return this.smartStudent.assist({
        type: "examine",
        description: "City Hall's archives",
        location: "city_hall",
      });
    }
    return this.skeptic.assist({
      type: "arrive",
      description: "The Xamb",
      location: "xamb",
    });
  }

  private inactiveResult(): ActionResult {
    return {
      ok: false,
      messages: [
        this.chapterCompleted
          ? "Chapter 1 is already complete."
          : "Game over. Please restart Chapter 1 or quit.",
      ],
      gameOver: this.gameOver,
      chapterCompleted: this.chapterCompleted,
    };
  }
}
