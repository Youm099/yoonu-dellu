import { Item } from "../items/Item";

export class Location {
    private id: string;
    private name: string;
    private description: string;
    private items: Item[];
    private connectedLocations: string[];

    constructor(
        id: string,
        name: string,
        description: string,
        items: Item[] = [],
        connectedLocations: string[] = []
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.items = [...items];
        this.connectedLocations = [...connectedLocations];
    }

    getId(): string {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    describe(): string {
        return this.description;
    }

    getItems(): Item[] {
        return [...this.items];
    }

    addItem(item: Item): void {
        if (this.items.some(existingItem => existingItem.getId() === item.getId())) {
            return;
        }

        this.items.push(item);
    }

    getItemById(id: string): Item | undefined {
        return this.items.find(item => item.getId() === id);
    }

    removeItem(id: string): boolean {
        const index = this.items.findIndex(item => item.getId() === id);

        if (index === -1) {
            return false;
        }

        this.items.splice(index, 1);
        return true;
    }

    getConnectedLocations(): string[] {
        return [...this.connectedLocations];
    }
}