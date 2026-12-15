import { Inventory } from "../items/Inventory";

export type RitualPosition = "center" | "seaward" | "entrance";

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
  private completed = false;
  private readonly placements = new Map<RitualPosition, string>();
  private readonly expectedPositions: Record<RitualPosition, string>;

  constructor(
    public readonly name: string,
    public readonly instructions: string,
    public readonly requiredItems: readonly string[] = [],
    expectedPositions?: Partial<Record<RitualPosition, string>>,
  ) {
    this.expectedPositions = {
      center: expectedPositions?.center ?? "Tam-tam",
      seaward: expectedPositions?.seaward ?? "Milk",
      entrance: expectedPositions?.entrance ?? "Millet",
    };
  }

  canPerform(inventory: Inventory): boolean {
    return this.getMissingItems(inventory).length === 0;
  }

  getMissingItems(inventory: Inventory): string[] {
    const placedLower = new Set(
      Array.from(this.placements.values()).map((item) => item.toLowerCase()),
    );
    return this.requiredItems.filter(
      (itemName) => !inventory.has(itemName) && !placedLower.has(itemName.toLowerCase()),
    );
  }

  placeItem(position: RitualPosition, itemName: string, inventory: Inventory): PlacementOutcome {
    if (this.placements.has(position)) {
      return { status: "already_occupied", position };
    }

    const item = inventory.get(itemName);
    if (!item) {
      return { status: "missing_from_inventory", itemName };
    }

    const expected = this.expectedPositions[position];
    if (item.name.toLowerCase() !== expected.toLowerCase()) {
      return { status: "wrong_position", position, itemName: item.name };
    }

    inventory.remove(item.name);
    this.placements.set(position, item.name);

    if (this.placements.size === Object.keys(this.expectedPositions).length) {
      this.completed = true;
    }

    return { status: "placed", position, itemName: item.name };
  }

  perform(inventory: Inventory): boolean {
    if (!this.canPerform(inventory)) {
      return false;
    }
    this.completed = true;
    return true;
  }

  getPlacedItems(): ReadonlyMap<RitualPosition, string> {
    return this.placements;
  }

  getOpenPositions(): RitualPosition[] {
    const all: readonly RitualPosition[] = ["center", "seaward", "entrance"];
    return all.filter((pos) => !this.placements.has(pos));
  }

  isCompleted(): boolean {
    return this.completed;
  }

  reset(): void {
    this.completed = false;
    this.placements.clear();
  }
}
