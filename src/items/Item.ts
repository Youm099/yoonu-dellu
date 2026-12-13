
export class Item {
    private id: string;
    private name: string;
    private description: string;
    private isUsable: boolean;

    constructor(
        id: string,
        name: string,
        description: string,
        isUsable: boolean
    ) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.isUsable = isUsable;
    }

    getId(): string {
        return this.id;
    }

    getName(): string {
        return this.name;
    }

    getDescription(): string {
        return this.description;
    }

    canBeUsed(): boolean {
        return this.isUsable;
    }
}
