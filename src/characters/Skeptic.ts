import { Student, type GameEvent } from "./Student";

export class Skeptic extends Student {
  constructor(name: string = "Yakhara") {
    super(
      name,
      "A skeptical student who questions suspicious details and demands logical explanations.",
      "Critical questioning",
    );
  }

  speak(): string {
    return `${this.name}: "There has to be a rational explanation for all of this... right?"`;
  }

  assist(event: GameEvent): string {
    if (event.type === "wrong_placement") {
      return `${this.name}: "Wait—that didn't feel right at all! Are we sure we didn't misread the clue?"`;
    }
    if (event.type === "arrive" && event.location === "xamb") {
      return `${this.name}: "So this is the Xamb... Even if I don't buy all the legends, those three markers look deliberate."`;
    }
    return `${this.name} frowns at ${event.description} and questions whether everything is truly as it seems.`;
  }
}
