import { Student } from "./Student";

export class Skeptic extends Student {
  constructor(name: string, group: string = "General") {
    super(name, group);
  }

  override introduce(): string {
    return `${super.introduce()} and a skeptic`;
  }

  challenge(claim: string): string {
    return this.speak(`How can we verify that ${claim}?`);
  }
}
