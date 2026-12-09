import { Character } from "./Character";

export class Teacher extends Character {
  constructor(
    name: string,
    public readonly subject: string,
  ) {
    super(name, "Teacher");
  }

  introduce(): string {
    return `${this.name}, ${this.role} of ${this.subject}`;
  }

  teach(lesson: string): string {
    return this.speak(`Today's lesson: ${lesson}`);
  }
}
