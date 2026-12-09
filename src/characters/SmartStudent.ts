import { Student } from "./Student";

export class SmartStudent extends Student {
  constructor(name: string, group: string = "General") {
    super(name, group);
  }

  override introduce(): string {
    return `${super.introduce()} and known for sharp solutions`;
  }

  solve(problem: string): string {
    return this.speak(`I can solve ${problem} step by step.`);
  }
}
