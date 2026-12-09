import { Inventory } from "../items/Inventory";

export class Ritual {
  private completed = false;

  constructor(
    public readonly name: string,
    public readonly instructions: string,
    public readonly requiredItems: readonly string[] = [],
  ) {}

  canPerform(inventory: Inventory): boolean {
    return this.requiredItems.every((itemName) => inventory.has(itemName));
  }

  perform(inventory: Inventory): boolean {
    if (!this.canPerform(inventory)) {
      return false;
    }
    this.completed = true;
    return true;
  }

  isCompleted(): boolean {
    return this.completed;
  }

  reset(): void {
    this.completed = false;
  }
}
