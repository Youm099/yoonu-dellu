import { Student, type GameEvent } from "./Student";

export class SmartStudent extends Student {
  constructor(name: string = "Ndieme") {
    super(
      name,
      "An analytical student who connects clues and interprets historical patterns.",
      "Analytical reasoning",
    );
  }

  speak(): string {
    return `${this.name}: "Let's slow down and analyze the clues. There has to be a clear pattern."`;
  }

  assist(event: GameEvent): string {
    if (event.type === "examine" && event.location === "city_hall") {
      return `${this.name} connects ${event.description} with the layout of Rufisque and notes how the pieces fit together.`;
    }
    if (event.type === "placed") {
      return `${this.name}: "That matches the City Hall records! We're one step closer to restoring the arrangement."`;
    }
    return `${this.name} carefully analyzes ${event.description} and looks for relationships with earlier clues.`;
  }
}
