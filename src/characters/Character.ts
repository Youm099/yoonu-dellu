export abstract class Character {
  constructor(
    public readonly name: string,
    public readonly role: string,
  ) {}

  abstract introduce(): string;

  speak(message: string): string {
    return `${this.name}: ${message}`;
  }
}
