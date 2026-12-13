import { Item } from "./Item";

export class Inventory {
  private readonly items = new Map<string, Item>();

  add(item: Item): void {
    this.items.set(item.name.toLowerCase(), item);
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

  get size(): number {
    return this.items.size;
  }
}
