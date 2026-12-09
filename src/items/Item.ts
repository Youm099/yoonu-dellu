export class Item {
  constructor(
    public readonly name: string,
    public readonly description: string,
  ) {}

  describe(): string {
    return `${this.name}: ${this.description}`;
  }
}
