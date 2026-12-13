
import { Student, type GameEvent } from "./Student";

export class Skeptic extends Student {
    constructor(name: string) {
        super(
            name,
            "A student who questions everything and prefers logical explanations.",
            "Critical thinking"
        );
    }

    speak(): string {
        return "There has to be a logical explanation, this is impossible...";
    }

    assist(event: GameEvent): string {
        return `The skeptic examines ${event.description} and questions whether everything is as it seems.`;
    }
}

