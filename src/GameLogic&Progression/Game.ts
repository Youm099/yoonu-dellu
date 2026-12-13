
import { Teacher } from "./characters/Teacher";
import { Student } from "./characters/Students";
import { Coumba } from "./characters/Coumba";
import { Location } from "./world/Location";
import { GameProgress } from "./systems/GameProgress";
import { Puzzle } from "./systems/Puzzle";
import { Ritual, RitualResult } from "./systems/Ritual";

export class Game {
    private player: Teacher;
    private students: Student[];
    private coumba: Coumba;
    private progress: GameProgress;
    private puzzles: Puzzle[];
    private ritual: Ritual;
    private currentLocation: Location | null;
    private isRunning: boolean;

    constructor(
        player: Teacher,
        students: Student[],
        puzzles: Puzzle[],
        ritual: Ritual
    ) {
        this.player = player;
        this.students = students;
        this.coumba = new Coumba();
        this.progress = new GameProgress();
        this.puzzles = puzzles;
        this.ritual = ritual;
        this.currentLocation = null;
        this.isRunning = false;
    }

    start(): void {
        this.isRunning = true;

        console.log(this.coumba.narrateIntroduction());
        console.log(this.player.speak());

        console.log("Your journey through Yoonu Dellu begins.");
    }

    handleAction(action: string): string {
        if (!this.isRunning) {
            return "The game has not started yet.";
        }

        switch (action.toLowerCase()) {
            case "look":
                return this.currentLocation
                    ? this.player.inspect(this.currentLocation)
                    : "You are not currently in a location.";

            case "inventory":
                return "Check your inventory for collected items.";

            case "progress":
                return "Check your discovered clues, solved puzzles and completed objectives.";

            case "quit":
                this.isRunning = false;
                return "You have left the game.";

            default:
                return "Unknown action. Try look, inventory, progress or quit.";
        }
    }

    moveTo(location: Location): string {
        this.currentLocation = location;

        return this.coumba.narrateLocation(location);
    }

    discoverClue(id: string, description: string): string {
        this.progress.addClue(id);

        const event = {
            type: "discovery",
            description,
            location: this.currentLocation?.getName()
        };

        const reactions = this.students.map(
            student => student.assist(event)
        );

        return [
            this.coumba.narrateEvent(description),
            ...reactions
        ].join("\n");
    }

    solvePuzzle(id: string, input: string): string {
        const puzzle = this.puzzles.find(
            puzzle => puzzle["id"] === id
        );

        if (!puzzle) {
            return "Puzzle not found.";
        }

        if (this.progress.isPuzzleSolved(id)) {
            return "You have already solved this puzzle.";
        }

        const solved = puzzle.solve(input);

        if (solved) {
            this.progress.markPuzzleSolved(id);
            return "Congratulations! You solved the puzzle.";
        }

        return puzzle.getHint();
    }

    completeObjective(id: string): void {
        this.progress.completeObjective(id);
    }

    attemptRitual(): RitualResult {
        return this.ritual.evaluate(
            this.player.getInventory(),
            this.progress
        );
    }

    checkProgress(): GameProgress {
        return this.progress;
    }

    endGame(): string {
        this.isRunning = false;
        return this.coumba.narrateEnding();
    }

    getStudents(): Student[] {
        return this.students;
    }

    getCurrentLocation(): Location | null {
        return this.currentLocation;
    }

    isGameRunning(): boolean {
        return this.isRunning;
    }
}
