
import { Student, type GameEvent } from "./Student";

export class SmartStudent extends Student {
    constructor(name: string) {
        super(
            name,
            "An intelligent student who enjoys solving problems and connecting information.",
            "Logical reasoning"
        );
    }

    speak(): string {
        return "Let's do a reconstruciton. There must be a pattern.";
    }

    assist(event: GameEvent): string {
        return `The smart student analyzes ${event.description} and tries to connect it with previously discovered clues.`;
    }
}
