import {
  CHAPTER_COMPLETE_SCENE_7,
  COUMBA_HINTS,
  GAME_OVER_TEXT,
  LOCATION_DESCRIPTIONS,
  TIMER_WARNINGS,
} from "../data/chapter1Text";
import { Character } from "./Character";
import type { Location, LocationId } from "./Location";
import type { WarningThreshold } from "./Timer";

export class Coumba extends Character {
  constructor(name: string = "Coumba") {
    super(name, "A mysterious narrator, guide, and supernatural presence tied to Rufisque.");
  }

  speak(): string {
    return `${this.name}: "Walk carefully through the forgotten Rufisque, teacher. Every step costs time."`;
  }

  narrateIntroduction(): string {
    return "Some paths are forgotten, but they are never truly lost. Welcome to Yoonu Dellu...";
  }

  narrateLocation(location: Location): string {
    return LOCATION_DESCRIPTIONS[location.getId()].arrival;
  }

  narrateEnding(): readonly string[] {
    return CHAPTER_COMPLETE_SCENE_7;
  }

  /** Hints get more precise with the level: 0, 1, then 2. */
  giveHint(locationId: LocationId, level: number): string {
    const hints = COUMBA_HINTS[locationId];
    const index = Math.max(0, Math.min(level, hints.length - 1));
    return hints[index] ?? "Look carefully at your surroundings.";
  }

  warnTimer(threshold: WarningThreshold): string {
    return TIMER_WARNINGS[threshold];
  }

  mockTimeout(): readonly string[] {
    return GAME_OVER_TEXT;
  }
}
