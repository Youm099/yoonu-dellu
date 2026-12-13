export class GameProgress{
    private discorvedClues: Set<string>;
    private solvedPuzzles: Set<string>;
    private completedObjectives: Set<string>;

    constructor(){
        this.discorvedClues =  new Set<string>();
        this.solvedPuzzles = new Set<string>();
        this completedObjectives = new Set<string>();
    }
}
addClue(id: string): void {
    this.discoveredClues.add(id);
}

hasClue(id: string): boolean {
    return this.discoveredClues.has(id);
}


export class GameProgress {
    private discoveredClues: Set<string>;
    private solvedPuzzles: Set<string>;
    private completedObjectives: Set<string>;

    constructor() {
        this.discoveredClues = new Set<string>();
        this.solvedPuzzles = new Set<string>();
        this.completedObjectives = new Set<string>();
    }

    addClue(id: string): void {
        this.discoveredClues.add(id);
    }

    hasClue(id: string): boolean {
        return this.discoveredClues.has(id);
    }
}

markPuzzleSolved(id: string): void {
    this.solvedPuzzles.add(id);
}

isPuzzleSolved(id: string): boolean {
    return this.solvedPuzzles.has(id);
}

completeObjective(id: string): void {
    this.completedObjectives.add(id);
}

isObjectiveCompleted(id: string): boolean {
    return this.completedObjectives.has(id);
}


export class GameProgress {
    private discoveredClues: Set<string>;
    private solvedPuzzles: Set<string>;
    private completedObjectives: Set<string>;

    constructor() {
        this.discoveredClues = new Set<string>();
        this.solvedPuzzles = new Set<string>();
        this.completedObjectives = new Set<string>();
    }

    addClue(id: string): void {
        this.discoveredClues.add(id);
    }

    hasClue(id: string): boolean {
        return this.discoveredClues.has(id);
    }

    markPuzzleSolved(id: string): void {
        this.solvedPuzzles.add(id);
    }

    isPuzzleSolved(id: string): boolean {
        return this.solvedPuzzles.has(id);
    }

    completeObjective(id: string): void {
        this.completedObjectives.add(id);
    }

    isObjectiveCompleted(id: string): boolean {
        return this.completedObjectives.has(id);
    }
}
