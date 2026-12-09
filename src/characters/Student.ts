import { Character } from "./Character";

export class Student extends Character {
  constructor(
    name: string,
    public readonly group: string = "General",
  ) {
    super(name, "Student");
  }

  introduce(): string {
    return `${this.name}, ${this.role} from the ${this.group} group`;
  }

  ask(question: string): string {
    return this.speak(question);
  }
}
