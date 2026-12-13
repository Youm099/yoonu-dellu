
import type { Location } from "../world/Location";

export class Coumba {
    private name: string;

    constructor(name: string = "Coumba") {
        this.name = name;
    }

    getName(): string {
        return this.name;
    }

    narrateIntroduction(): string {
        return "Some paths are forgotten, but they are never truly lost. Welcome to Yoonu Dellu...";
    }

    narrateLocation(location: Location): string {
        return `You have arrived at ${location.getName()}. Be careful. This place remembers more than you think.`;
    }

    narrateEvent(eventDescription: string): string {
        return `Something has changed... ${eventDescription}`;
    }

    narrateEnding(): string {
        return "You thought the journey was over. But the forgotten path has only just begun...";
    }

    giveHint(context: string): string {
        const hints: Record<string, string> = {
            market: "Listen carefully. Sometimes the answer is hidden in what people play, not what they say.",
            cityHall: "History leaves traces. Look closely at the documents and the names they contain.",
            ndepp: "A ritual requires more than courage. Think about what must be restored before it can be interrupted."
        };

        return hints[context] ?? "Look carefully at your surroundings. Something important may have escaped your attention.";
    }
}
