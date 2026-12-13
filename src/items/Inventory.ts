
import { Item } from "./Item";

export class Inventory {

    private items: Item[];

    constructor() {
        this.items = [];
    }

    addItem(item: Item): void {
        if (this.hasItem(item.getId())) {
            console.log(`${item.getName()} is already in the inventory.`);
            return;
        }

        this.items.push(item);
        console.log(`${item.getName()} added to inventory!`);
    }

    removeItem(id: string): void {
        const index = this.items.findIndex(
            item => item.getId() === id
        );

        if (index === -1) {
            console.log("Item not found in inventory.");
            return;
        }

        const removedItem = this.items.splice(index, 1)[0];

        console.log(`${removedItem.getName()} removed from inventory.`);
    }

    hasItem(id: string): boolean {
        return this.items.some(
            item => item.getId() === id
        );
    }

    getItems(): Item[] {
        return [...this.items];
    }

    getItemCount(): number {
        return this.items.length;
    }
}
