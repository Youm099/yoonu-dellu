import type { Identifiable } from "./Identifiable";

export class Item implements Identifiable {
  private name: string;
  private description: string;

  constructor(name: string, description: string) {
    this.name = name;
    this.description = description;
  }

  getId(): string {
    return this.name.toLowerCase();
  }

  getName(): string {
    return this.name;
  }

  /** True when the given name refers to this item, ignoring upper/lower case. */
  isNamed(name: string): boolean {
    return this.getId() === name.toLowerCase();
  }

  describe(): string {
    return `${this.name}: ${this.description}`;
  }
}
