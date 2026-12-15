import { Student, type GameEvent } from "./Student";

export class CuriousStudent extends Student {
  constructor(name: string = "Lamine") {
    super(
      name,
      "A curious student who investigates objects and notices hidden details.",
      "Observation",
    );
  }

  speak(): string {
    return `${this.name}: "Wait! Did anyone else see that shadow move just now?"`;
  }

  assist(event: GameEvent): string {
    if (event.type === "pickup") {
      return `${this.name}: "Look closely at ${event.description}—there's something unusual about it, almost like it belongs to a set."`;
    }
    if (event.type === "arrive" && event.location === "market") {
      return `${this.name}: "Whoa, the market stalls are completely still... Wait, I see a drum and some food offerings over there!"`;
    }
    return `${this.name} leans in to investigate ${event.description}, eyes wide with curiosity.`;
  }
}
