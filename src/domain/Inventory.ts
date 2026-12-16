import type { Item } from "./Item";

/** Mr. Ndoye's bag. Items are keyed by id, so the same item is never stored twice. */
export class Inventory {
  private items: Map<string, Item>;

  constructor() {
    this.items = new Map<string, Item>();
  }

  add(item: Item): void {
    this.items.set(item.getId(), item);
  }

  remove(name: string): Item | undefined {
    const key = name.toLowerCase();
    const item = this.items.get(key);
    if (item) {
      this.items.delete(key);
    }
    return item;
  }

  has(name: string): boolean {
    return this.items.has(name.toLowerCase());
  }

  get(name: string): Item | undefined {
    return this.items.get(name.toLowerCase());
  }

  list(): Item[] {
    return Array.from(this.items.values());
  }

  size(): number {
    return this.items.size;
  }
}
