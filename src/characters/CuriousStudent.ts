
import { Student, type GameEvent } from "./Student";

export class CuriousStudent extends Student {
    constructor(name: string) {
        super(
            name,
            "An observant student who is always interested in discovering new things.",
            "Observation"
        );
    }

    speak(): string {
        return "Wait! Did anyone notice that shadow just now?";
    }

    assist(event: GameEvent): string {
        return `The curious student carefully observes ${event.description} and notices a looming shadow.`;
    }
}
