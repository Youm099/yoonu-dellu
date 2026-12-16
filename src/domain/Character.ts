import type { Identifiable } from "./Identifiable";

export abstract class Character implements Identifiable {
  protected name: string;
  protected description: string;

  constructor(name: string, description: string) {
    this.name = name;
    this.description = description;
  }

  /** Every character has its own voice. */
  abstract speak(): string;

  getId(): string {
    return this.name.toLowerCase();
  }

  getName(): string {
    return this.name;
  }

  getDescription(): string {
    return this.description;
  }
}
