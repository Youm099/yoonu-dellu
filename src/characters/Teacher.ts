
import { Character } from "./Character";
import type { Inventory } from "../items/Inventory";
import type { Item } from "../items/Item";
import type { Location } from "../world/Location";


export class Teacher extends Character {
    private inventory: Inventory;

    constructor(
        name: string,
        description: string,
        inventory: Inventory
    ) {
        super(name, description);
        this.inventory = inventory;
    }

    speak(): string {
        return "Kids! I finally found you! Do you realize what you've just done?";
    }

    moveTo(location: Location): string {
        return `You move to ${location.getName()}.`;
    }

    collectItem(item: Item): void {
        this.inventory.addItem(item);
    }

    inspect(location: Location): string {
        return location.describe();
    }

    getInventory(): Inventory {
        return this.inventory;
    }
}
