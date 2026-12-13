
import { Character } from "./Character";

export interface GameEvent {
    type: string;
    description: string;
    location?: string;
}

export abstract class Student extends Character {
    protected ability: string;

    constructor(
        name: string,
        description: string,
        ability: string
    ) {
        super(name, description);
        this.ability = ability;
    }

    getAbility(): string {
        return this.ability;
    }

    abstract assist(event: GameEvent): string;
}
