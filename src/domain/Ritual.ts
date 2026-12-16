import type { Inventory } from "./Inventory";

export type RitualPosition = "center" | "seaward" | "entrance";

export const RITUAL_POSITIONS: readonly RitualPosition[] = ["center", "seaward", "entrance"];

export type PlacementOutcome =
  | { readonly status: "placed"; readonly position: RitualPosition; readonly itemName: string }
  | { readonly status: "wrong_position"; readonly position: RitualPosition; readonly itemName: string }
  | { readonly status: "already_occupied"; readonly position: RitualPosition }
  | { readonly status: "missing_from_inventory"; readonly itemName: string };

/**
 * Fictionalized Xamb ritual reconstruction mechanic for Chapter 1.
 * Not a representation of documented traditional Xamb or Ndëpp practices.
 */
export class Ritual {
  private name: string;
  private requiredItems: string[];
  private expectedPositions: Map<RitualPosition, string>;
  private placements: Map<RitualPosition, string>;
  private completed: boolean;

  constructor(name: string, expectedPositions: Map<RitualPosition, string>) {
    this.name = name;
    this.expectedPositions = new Map(expectedPositions);
    this.requiredItems = Array.from(expectedPositions.values());
    this.placements = new Map<RitualPosition, string>();
    this.completed = false;
  }

  getName(): string {
    return this.name;
  }

  canPerform(inventory: Inventory): boolean {
    return this.getMissingItems(inventory).length === 0;
  }

  /** Required items that are neither in the bag nor already placed. */
  getMissingItems(inventory: Inventory): string[] {
    const placed = new Set(Array.from(this.placements.values()).map((item) => item.toLowerCase()));
    return this.requiredItems.filter(
      (itemName) => !inventory.has(itemName) && !placed.has(itemName.toLowerCase()),
    );
  }

  /**
   * Rules enforced here, whatever the UI does:
   * - a position holds only one offering,
   * - only an item that is in the bag can be placed,
   * - an offering is accepted only at its correct position.
   */
  placeItem(position: RitualPosition, itemName: string, inventory: Inventory): PlacementOutcome {
    if (this.placements.has(position)) {
      return { status: "already_occupied", position };
    }

    const item = inventory.get(itemName);
    if (!item) {
      return { status: "missing_from_inventory", itemName };
    }

    const expected = this.expectedPositions.get(position);
    if (expected === undefined || !item.isNamed(expected)) {
      return { status: "wrong_position", position, itemName: item.getName() };
    }

    inventory.remove(item.getName());
    this.placements.set(position, item.getName());
    if (this.placements.size === this.expectedPositions.size) {
      this.completed = true;
    }
    return { status: "placed", position, itemName: item.getName() };
  }

  getPlacedItems(): ReadonlyMap<RitualPosition, string> {
    return this.placements;
  }

  getOpenPositions(): RitualPosition[] {
    return RITUAL_POSITIONS.filter((pos) => !this.placements.has(pos));
  }

  isCompleted(): boolean {
    return this.completed;
  }
}
