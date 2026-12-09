import { Student } from "./Student";

export class Coumba extends Student {
  constructor(group: string = "The Seekers") {
    super("Coumba", group);
  }

  override introduce(): string {
    return "Coumba, a determined student following Yoonu Dellu";
  }

  beginAdventure(): string {
    return this.speak("Let us follow the path and discover the truth.");
  }
}
