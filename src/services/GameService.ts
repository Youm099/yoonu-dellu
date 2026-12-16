import {
  CHAPTER_1_DESCRIPTION,
  CHAPTER_1_TITLE,
  CULTURAL_DISCLAIMER,
  INTRO_SCENES,
  RITUAL_MESSAGES,
  type CutsceneBeat,
} from "../data/chapter1Text";
import { Chapter } from "../domain/Chapter";
import type { Character } from "../domain/Character";
import { Coumba } from "../domain/Coumba";
import type { GameEvent } from "../domain/GameEvent";
import { GameProgress } from "../domain/GameProgress";
import { Inventory } from "../domain/Inventory";
import type { Item } from "../domain/Item";
import type { Location, LocationId } from "../domain/Location";
import type { Ritual, RitualPosition } from "../domain/Ritual";
import type { Student } from "../domain/Student";
import { Teacher } from "../domain/Teacher";
import { ACTION_COSTS, Timer } from "../domain/Timer";
import { World } from "../domain/World";
import type { Chapter1DataSource } from "../storage/Chapter1DataSource";
import type { Repository } from "../storage/Repository";
import type { ActionResult } from "./ActionResult";

const TIME_LIMIT = 20;

/** Runs every use case of Chapter 1, step by step, and returns what the player should see. */
export class GameService {
  private dataSource: Chapter1DataSource;
  private locations!: Repository<Location>;
  private students!: Student[];
  private inventory!: Inventory;
  private progress!: GameProgress;
  private timer!: Timer;
  private world!: World;
  private coumba!: Coumba;
  private teacher!: Teacher;
  private ritual!: Ritual;
  private currentLocation!: Location;
  private hintLevels!: Map<LocationId, number>;
  private gameOver!: boolean;
  private chapterCompleted!: boolean;

  constructor(dataSource: Chapter1DataSource) {
    this.dataSource = dataSource;
    this.reset();
  }

  /** Starts Chapter 1 from the beginning with fresh sample data. */
  reset(): void {
    this.locations = this.dataSource.loadLocations();
    this.students = this.dataSource.loadStudents().findAll();
    this.ritual = this.dataSource.loadRitual();
    this.inventory = new Inventory();
    this.progress = new GameProgress();
    this.timer = new Timer(TIME_LIMIT);
    this.world = new World([new Chapter(CHAPTER_1_TITLE, CHAPTER_1_DESCRIPTION, this.locations.findAll())]);
    this.coumba = new Coumba("Coumba");
    this.teacher = new Teacher(
      "Mr. Ndoye",
      "A teacher familiar with Lébou history and traditions.",
      this.inventory,
    );

    const start = this.locations.findById("market");
    if (!start) {
      throw new Error("Chapter 1 starting location (market) is missing.");
    }
    this.currentLocation = start;
    this.hintLevels = new Map<LocationId, number>();
    this.gameOver = false;
    this.chapterCompleted = false;
  }

  // ---------- Reading the state (for the UI) ----------

  getIntroScenes(): readonly CutsceneBeat[] {
    return INTRO_SCENES;
  }

  getCulturalDisclaimer(): string {
    return CULTURAL_DISCLAIMER;
  }

  /** Opening lines: Coumba's welcome, then every character introduces itself in its own voice. */
  start(): string[] {
    const party: Character[] = [this.teacher, ...this.students, this.coumba];
    return [
      "Welcome to Yoonu Dellu: The Forgotten Path",
      this.coumba.narrateIntroduction(),
      ...party.map((character) => character.speak()),
    ];
  }

  getCurrentLocation(): Location {
    return this.currentLocation;
  }

  getAvailableDestinations(): Location[] {
    return this.locations.findAll().filter((loc) => loc.getId() !== this.currentLocation.getId());
  }

  getStudentNames(): string[] {
    return this.students.map((student) => student.getName());
  }

  getRemainingTime(): number {
    return this.timer.getRemaining();
  }

  getTimeLimit(): number {
    return this.timer.getMaxUnits();
  }

  getInventoryItems(): Item[] {
    return this.inventory.list();
  }

  getRitualPlacements(): ReadonlyMap<RitualPosition, string> {
    return this.ritual.getPlacedItems();
  }

  getOpenRitualPositions(): RitualPosition[] {
    return this.ritual.getOpenPositions();
  }

  getMissingRitualItems(): string[] {
    return this.ritual.getMissingItems(this.inventory);
  }

  isGameOver(): boolean {
    return this.gameOver;
  }

  isChapterCompleted(): boolean {
    return this.chapterCompleted;
  }

  // ---------- Use cases ----------

  travelTo(locationId: LocationId): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }
    if (locationId === this.currentLocation.getId()) {
      return this.refused(`You are already at ${this.currentLocation.getName()}.`);
    }

    const destination = this.world.getLocationInChapter(this.progress.getCurrentChapterIndex(), locationId);
    if (!destination) {
      return this.refused("That location does not exist in Chapter 1.");
    }

    this.currentLocation = destination;
    const messages: string[] = [
      this.teacher.moveTo(destination),
      destination.describe(),
      this.coumba.narrateLocation(destination),
      ...this.notifyStudents({ type: "arrive", description: destination.getName(), location: destination.getId() }),
    ];
    messages.push(...this.spendTime(ACTION_COSTS.travel));
    return this.accepted(messages);
  }

  pickUpItem(itemName: string): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    const item = this.currentLocation.takeItem(itemName);
    if (!item) {
      return this.refused(`There is no "${itemName}" here to pick up.`);
    }

    const messages: string[] = [
      this.teacher.collectItem(item),
      item.describe(),
      ...this.notifyStudents({ type: "pickup", description: item.getName(), location: this.currentLocation.getId() }),
    ];
    messages.push(...this.spendTime(ACTION_COSTS.pickup));
    return this.accepted(messages);
  }

  examineDocument(docId: string): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    const doc = this.currentLocation.examineDocument(docId);
    if (!doc) {
      return this.refused("That document is not available at this location.");
    }

    const messages: string[] = [
      ...doc.read(),
      ...this.notifyStudents({ type: "examine", description: doc.getTitle(), location: this.currentLocation.getId() }),
    ];
    messages.push(...this.spendTime(ACTION_COSTS.examine));
    return this.accepted(messages);
  }

  askHint(): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }

    const locationId = this.currentLocation.getId();
    const level = this.hintLevels.get(locationId) ?? 0;
    const messages: string[] = [this.coumba.giveHint(locationId, level)];
    this.hintLevels.set(locationId, Math.min(level + 1, 2));

    messages.push(...this.spendTime(ACTION_COSTS.hint));
    return this.accepted(messages);
  }

  placeRitualItem(position: RitualPosition, itemName: string): ActionResult {
    if (this.gameOver || this.chapterCompleted) {
      return this.inactiveResult();
    }
    if (this.currentLocation.getId() !== "xamb") {
      return this.refused("You must be at The Xamb to reconstruct the ritual.");
    }

    const missing = this.ritual.getMissingItems(this.inventory);
    if (missing.length > 0) {
      return this.refused(RITUAL_MESSAGES.missingItems(missing));
    }

    const outcome = this.ritual.placeItem(position, itemName, this.inventory);
    const label = RITUAL_MESSAGES.positionLabels[position];

    if (outcome.status === "already_occupied") {
      return this.refused(RITUAL_MESSAGES.alreadyPlacedAtPosition(label));
    }
    if (outcome.status === "missing_from_inventory") {
      return this.refused(RITUAL_MESSAGES.itemNotInInventory(itemName));
    }
    if (outcome.status === "wrong_position") {
      const messages: string[] = [
        RITUAL_MESSAGES.wrongPlacement(outcome.itemName, label),
        ...this.notifyStudents({ type: "wrong_placement", description: `${outcome.itemName} at ${label}`, location: "xamb" }),
      ];
      messages.push(...this.spendTime(ACTION_COSTS.place));
      return { ok: false, messages, gameOver: this.gameOver, chapterCompleted: this.chapterCompleted };
    }

    const messages: string[] = [
      RITUAL_MESSAGES.correctPlacement(outcome.itemName, label),
      ...this.notifyStudents({ type: "placed", description: `${outcome.itemName} at ${label}`, location: "xamb" }),
    ];

    if (this.ritual.isCompleted()) {
      this.completeCurrentChapter();
      this.timer.spend(ACTION_COSTS.place);
      messages.push("", ...this.coumba.narrateEnding());
      return this.accepted(messages);
    }

    messages.push(...this.spendTime(ACTION_COSTS.place));
    return this.accepted(messages);
  }

  // ---------- Internal steps ----------

  /**
   * Sends the event to every student. Each kind of student answers in its own way
   * (or not at all): no check on the student's type is needed here.
   */
  private notifyStudents(event: GameEvent): string[] {
    const reactions: string[] = [];
    for (const student of this.students) {
      const reaction = student.assist(event);
      if (reaction !== undefined) {
        reactions.push(reaction);
      }
    }
    return reactions;
  }

  private completeCurrentChapter(): void {
    const index = this.progress.getCurrentChapterIndex();
    this.world.getChapter(index)?.complete();
    this.progress.completeChapter(index);
    this.progress.completeRitual(this.ritual.getName());
    this.progress.advanceChapter(this.world.getChapterCount());
    this.chapterCompleted = true;
  }

  /** Spends time; adds Coumba's warning, and ends the game when time runs out. */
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

  private accepted(messages: string[]): ActionResult {
    return { ok: true, messages, gameOver: this.gameOver, chapterCompleted: this.chapterCompleted };
  }

  private refused(message: string): ActionResult {
    return { ok: false, messages: [message], gameOver: this.gameOver, chapterCompleted: this.chapterCompleted };
  }

  /** Rule: no action is possible once the game is over or the chapter is complete. */
  private inactiveResult(): ActionResult {
    return this.refused(
      this.chapterCompleted ? "Chapter 1 is already complete." : "Game over. Please restart Chapter 1 or quit.",
    );
  }
}
