
import { Chapter } from "./Chapter";
import { Location } from "./Location";

export class World {
    private chapters: Chapter[];
    private currentChapterId: string | null;

    constructor() {
        this.chapters = [];
        this.currentChapterId = null;
    }

    addChapter(chapter: Chapter): void {
        const alreadyExists = this.getChapter(chapter.getId());

        if (alreadyExists) {
            return;
        }

        this.chapters.push(chapter);

        // The first unlocked chapter becomes the current chapter.
        if (
            this.currentChapterId === null &&
            chapter.isUnlocked()
        ) {
            this.currentChapterId = chapter.getId();
        }
    }

    getChapter(id: string): Chapter | undefined {
        return this.chapters.find(
            chapter => chapter.getId() === id
        );
    }

    getChapters(): Chapter[] {
        return [...this.chapters];
    }

    getCurrentChapter(): Chapter | undefined {
        if (this.currentChapterId === null) {
            return undefined;
        }

        return this.getChapter(this.currentChapterId);
    }

    setCurrentChapter(id: string): boolean {
        const chapter = this.getChapter(id);

        if (!chapter || !chapter.isUnlocked()) {
            return false;
        }

        this.currentChapterId = id;
        return true;
    }

    unlockChapter(id: string): boolean {
        const chapter = this.getChapter(id);

        if (!chapter) {
            return false;
        }

        chapter.unlock();
        return true;
    }

    getLocation(id: string): Location | undefined {
        for (const chapter of this.chapters) {
            const location = chapter.getLocation(id);

            if (location) {
                return location;
            }
        }

        return undefined;
    }
}
