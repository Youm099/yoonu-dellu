
## UML Class Diagram Yoonu Dellu

```mermaid
classDiagram
    direction TB

    class Game {
        -Teacher teacher
        -Student[] students
        -World world
        -Ritual ritual
        -GameProgress progress
        +start() void
        +handleAction(action: string) void
        +triggerStudentAssistance(event: GameEvent) void
        +checkProgress() void
        +endGame() void
    }

    class Character {
        <<abstract>>
        #string name
        #string description
        +speak() string
    }

    class Teacher {
        -Inventory inventory
        +speak() string
        +moveTo(location: Location) void
        +collectItem(item: Item) void
        +inspect(location: Location) void
    }

    class Student {
        <<abstract>>
        #string ability
        +speak() string
        +assist(event: GameEvent) string
    }

    class SmartStudent {
        +speak() string
        +assist(event: GameEvent) string
    }

    class CuriousStudent {
        +speak() string
        +assist(event: GameEvent) string
    }

    class Skeptic {
        +speak() string
        +assist(event: GameEvent) string
    }

    class Ritual {
        -string[] requiredItems
        -string[] requiredClues
        -boolean interrupted
        +checkRequirements(inventory: Inventory, progress: GameProgress) boolean
        +evaluate(inventory: Inventory, progress: GameProgress) RitualResult
    }

    class Puzzle {
        <<abstract>>
        #string id
        #string description
        #boolean isSolved
        +solve(input: string) boolean
        +getHint() string
    }

    class World {
        -Map~string, Chapter~ chapters
        -Chapter currentChapter
        +getCurrentChapter() Chapter
        +getLocation(id: string) Location
        +unlockChapter(id: string) void
        +isChapterUnlocked(id: string) boolean
    }

    class GameProgress {
        -Set~string~ discoveredClues
        -Set~string~ solvedPuzzles
        -Set~string~ completedObjectives
        +addClue(clue: Clue) void
        +hasClue(id: string) boolean
        +markPuzzleSolved(id: string) void
        +completeObjective(id: string) void
    }

    class Inventory {
        +Item[] items
        +addItem(item: Item) void
        +removeItem(id: string) void
        +hasItem(id: string) boolean
        +getItems() Item[]
    }

    class Chapter {
        -string id
        -string title
        -Map~string, Location~ locations
        -boolean isUnlocked
        -boolean isCompleted
        +getLocations() Location[]
        +unlock() void
        +complete() void
    }

    class Location {
        -string id
        -string name
        -string description
        -Item[] items
        -HistoricalDocument[] documents
        -string[] connectedLocations
        +describe() string
        +getItems() Item[]
        +getDocuments() HistoricalDocument[]
        +removeItem(id: string) void
        +getAvailableExits() string[]
    }

    class Item {
        -string id
        -string name
        -string description
        -boolean isUsable
        +getDescription() string
        +use() void
    }

    class HistoricalDocument {
        -string id
        -string title
        -string content
        -Coumba relatedFigure
        +read() string
        +extractClue() Clue
    }

    class Coumba {
        -string name
        -string storySummary
        +getStory() string
    }

    class Clue {
        -string id
        -string description
        -string source
        +getDescription() string
    }

    %% Inheritance
    Character <|-- Teacher
    Character <|-- Student
    Student <|-- SmartStudent
    Student <|-- CuriousStudent
    Student <|-- Skeptic

    %% Game coordination and ownership
    Game "1" --> "1" Teacher : controls
    Game "1" --> "0..*" Student : coordinates
    Game "1" *-- "1" World : owns
    Game "1" --> "1" Ritual : coordinates
    Game "1" ..> "0..*" Puzzle : coordinates
    Game "1" *-- "1" GameProgress : tracks

    %% Inventory and ritual
    Teacher "1" *-- "1" Inventory : owns
    Inventory "1" o-- "0..*" Item : stores
    Ritual ..> Inventory : checks
    Ritual ..> GameProgress : checks
    Ritual ..> Clue : requires

    %% World structure
    World "1" *-- "1..*" Chapter : manages
    Chapter "1" *-- "1..*" Location : contains
    Location "1" o-- "0..*" Item : makes available
    Location "1" o-- "0..*" HistoricalDocument : displays

    %% Historical information and clues
    HistoricalDocument "0..*" --> "1" Coumba : documents story of
    HistoricalDocument ..> Clue : reveals
    GameProgress ..> Clue : tracks
```

