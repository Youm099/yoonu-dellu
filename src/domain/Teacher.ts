import type { Inventory } from "./Inventory";
import type { Item } from "./Item";
import type { Location } from "./Location";
import { Character } from "./Character";

export class Teacher extends Character {
  private inventory: Inventory;

  constructor(name: string, description: string, inventory: Inventory) {
    super(name, description);
    this.inventory = inventory;
  }

  speak(): string {
    return `${this.name}: "Stay sharp and remember what we learned about Rufisque. Nothing here is by chance."`;
  }

  moveTo(location: Location): string {
    return `${this.name} leads the students to ${location.getName()}.`;
  }

  collectItem(item: Item): string {
    this.inventory.add(item);
    return `${this.name} picks up ${item.getName()} and stores it in the bag.`;
  }
}
