import type { Identifiable } from "../domain/Identifiable";
import type { Repository } from "./Repository";

/** Keeps objects in memory, in a Map keyed by id (insertion order is kept). */
export class InMemoryRepository<T extends Identifiable> implements Repository<T> {
  private items: Map<string, T>;

  constructor() {
    this.items = new Map<string, T>();
  }

  /** Rule: two objects never share the same id. */
  add(item: T): void {
    if (this.items.has(item.getId())) {
      throw new Error(`An object with id "${item.getId()}" is already stored.`);
    }
    this.items.set(item.getId(), item);
  }

  findById(id: string): T | undefined {
    return this.items.get(id);
  }

  findAll(): T[] {
    return Array.from(this.items.values());
  }
}
