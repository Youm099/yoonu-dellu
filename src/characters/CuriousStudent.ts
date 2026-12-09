import { Student } from "./Student";

export class CuriousStudent extends Student {
  constructor(name: string, group: string = "General") {
    super(name, group);
  }

  override introduce(): string {
    return `${super.introduce()} and always curious`;
  }

  explore(subject: string): string {
    return this.speak(`I want to learn more about ${subject}.`);
  }
}
