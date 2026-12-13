
export abstract class Character {
    protected name: string;
    protected description: string;

    constructor(name: string, description: string) {
        this.name = name;
        this.description = description;
    }

    abstract speak(): string;

    getName(): string {
        return this.name;
    }

    getDescription(): string {
        return this.description;
    }
}
