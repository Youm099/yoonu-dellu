
import { Location } from "./Location";

export class Chapter {
    private id: string;
    private title: string;
    private description: string;
    private locations: Location[];
    private unlocked: boolean;
    private completed: boolean;

    constructor(
        id: string,
        title: string,
        description: string,
        locations: Location[] = [],
        unlocked: boolean = false
    ) {
        this.id = id;
        this.title = title;
        this.description = description;
        this.locations = [...locations];
        this.unlocked = unlocked;
        this.completed = false;
    }

    getId(): string {
        return this.id;
    }

    getTitle(): string {
        return this.title;
    }

    getDescription(): string {
        return this.description;
    }

    addLocation(location: Location): void {
        const alreadyExists = this.getLocation(location.getId());

        if (alreadyExists) {
            return;
        }

        this.locations.push(location);
    }

    getLocation(id: string): Location | undefined {
        return this.locations.find(
            location => location.getId() === id
        );
    }

    getLocations(): Location[] {
        return [...this.locations];
    }

    unlock(): void {
        this.unlocked = true;
    }

    isUnlocked(): boolean {
        return this.unlocked;
    }

    complete(): void {
        if (this.unlocked) {
            this.completed = true;
        }
    }

    isCompleted(): boolean {
        return this.completed;
    }
}
