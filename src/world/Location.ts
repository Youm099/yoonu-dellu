export class Location {
  constructor(
    public readonly name: string,
    public readonly description: string,
  ) {}

  describe(): string {
    return `${this.name}: ${this.description}`;
  }
}
