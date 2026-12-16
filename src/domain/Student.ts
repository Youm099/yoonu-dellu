import { Character } from "./Character";
import type { GameEvent } from "./GameEvent";

export abstract class Student extends Character {
  protected ability: string;

  constructor(name: string, description: string, ability: string) {
    super(name, description);
    this.ability = ability;
  }

  getAbility(): string {
    return this.ability;
  }

  /**
   * Each kind of student decides for itself which events it reacts to.
   * Returns the student's reaction, or undefined when the event is not its concern.
   */
  abstract assist(event: GameEvent): string | undefined;
}
