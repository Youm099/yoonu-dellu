import type { Inventory } from "../items/Inventory";
import type { Item } from "../items/Item";
import type { Location } from "../world/Location";
import { Character } from "./Character";

export class Teacher extends Character {
  private readonly inventory: Inventory;

  constructor(name: string, description: string, inventory: Inventory) {
    super(name, description);
    this.inventory = inventory;
  }

  introduce(): string {
    return `${this.name}: "${this.description} Stay close, everyone—we will find a way back."`;
  }

  speak(): string {
    return `${this.name}: "Stay sharp and remember what we learned about Rufisque. Nothing here is by chance."`;
  }

  moveTo(location: Location): string {
    return `${this.name} leads the students to ${location.getName()}.`;
  }

  collectItem(item: Item): void {
    this.inventory.add(item);
  }

  inspect(location: Location): string {
    return location.describe();
  }

  getInventory(): Inventory {
    return this.inventory;
  }
}
