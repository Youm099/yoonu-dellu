import { Location } from "./Location";

export class Chapter {
  private completed = false;

  constructor(
    public readonly title: string,
    public readonly description: string,
    public readonly locations: Location[] = [],
  ) {}

  isCompleted(): boolean {
    return this.completed;
  }

  complete(): void {
    this.completed = true;
  }

  describe(): string {
    const locationText = this.locations.map((location) => location.describe()).join("\n");
    return `${this.title}\n${this.description}${locationText ? `\n${locationText}` : ""}`;
  }
}
