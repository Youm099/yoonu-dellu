import type { Location, LocationId } from "./Location";

export class Chapter {
  private title: string;
  private description: string;
  private locations: Location[];
  private completed: boolean;

  constructor(title: string, description: string, locations: Location[]) {
    this.title = title;
    this.description = description;
    this.locations = [...locations];
    this.completed = false;
  }

  getTitle(): string {
    return this.title;
  }

  getLocations(): readonly Location[] {
    return this.locations;
  }

  findLocation(id: LocationId): Location | undefined {
    return this.locations.find((location) => location.getId() === id);
  }

  isCompleted(): boolean {
    return this.completed;
  }

  complete(): void {
    this.completed = true;
  }

  describe(): string {
    return `${this.title}\n${this.description}`;
  }
}
