## UML Class Diagram Yoonu Dellu

This diagram reflects the implemented code for Chapter 1.

```mermaid
classDiagram
    direction TB

    class Game {
        +Inventory inventory
        +GameProgress progress
        +Timer timer
        +World world
        +Coumba coumba
        +Teacher teacher
        +Skeptic skeptic
        +CuriousStudent curiousStudent
        +SmartStudent smartStudent
        +Ritual ritual
        -Location currentLocation
        -Map~LocationId, number~ hintLevels
        -boolean gameOver
        -boolean chapterCompleted
        +reset() void
        +start() string[]
        +getCurrentLocation() Location
        +getAvailableDestinations() Location[]
        +travelTo(locationId: LocationId) ActionResult
        +pickUpItem(itemName: string) ActionResult
        +examineDocument(docId: string) ActionResult
        +askHint() ActionResult
        +placeRitualItem(position: RitualPosition, itemName: string) ActionResult
        +getMissingRitualItems() string[]
        +completeCurrentChapter() boolean
        +isGameOver() boolean
        +isChapterCompleted() boolean
        -spendTime(cost: number) string[]
    }

    class ActionResult {
        <<interface>>
        +boolean ok
        +string[] messages
        +boolean gameOver
        +boolean chapterCompleted
    }

    class Character {
        <<abstract>>
        #string name
        #string description
        +speak()* string
        +getName() string
        +getDescription() string
    }

    class Teacher {
        -Inventory inventory
        +introduce() string
        +speak() string
        +moveTo(location: Location) string
        +collectItem(item: Item) void
        +inspect(location: Location) string
        +getInventory() Inventory
    }

    class Coumba {
        +speak() string
        +narrateIntroduction() string
        +narrateLocation(location: Location) string
        +narrateEvent(eventDescription: string) string
        +narrateEnding() string
        +giveHint(locationId: LocationId, level: number) string
        +warnTimer(threshold: WarningThreshold) string
        +mockTimeout() string[]
    }

    class Student {
        <<abstract>>
        #string ability
        +getAbility() string
        +assist(event: GameEvent)* string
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

    class GameEvent {
        <<interface>>
        +string type
        +string description
        +string location
    }

    class Inventory {
        -Map~string, Item~ items
        +add(item: Item) void
        +remove(name: string) Item
        +has(name: string) boolean
        +get(name: string) Item
        +list() Item[]
        +size number
    }

    class Item {
        +string name
        +string description
        +describe() string
    }

    class World {
        +Chapter[] chapters
        +addChapter(chapter: Chapter) void
        +getChapter(index: number) Chapter
        +getLocationInChapter(chapterIndex: number, locationId: LocationId) Location
        +createYoonuDelluWorld()$ World
    }

    class Chapter {
        +string title
        +string description
        +Location[] locations
        -boolean completed
        +isCompleted() boolean
        +complete() void
        +describe() string
    }

    class Location {
        +LocationId id
        +string name
        +string description
        -Item[] items
        -LocationDocument[] documents
        -Set~string~ examinedDocumentIds
        +getName() string
        +describe() string
        +getAvailableItems() Item[]
        +takeItem(itemName: string) Item
        +getDocuments() LocationDocument[]
        +examineDocument(docId: string) LocationDocument
        +hasExaminedDocument(docId: string) boolean
    }

    class LocationDocument {
        <<interface>>
        +string id
        +string title
        +string content
        +string ndiemeNote
    }

    class Ritual {
        +string name
        +string instructions
        +string[] requiredItems
        -Map~RitualPosition, string~ placements
        -Record~RitualPosition, string~ expectedPositions
        -boolean completed
        +canPerform(inventory: Inventory) boolean
        +getMissingItems(inventory: Inventory) string[]
        +placeItem(position: RitualPosition, itemName: string, inventory: Inventory) PlacementOutcome
        +getPlacedItems() Map~RitualPosition, string~
        +getOpenPositions() RitualPosition[]
        +isCompleted() boolean
        +reset() void
    }

    class Timer {
        +number maxUnits
        -number remaining
        -Set~WarningThreshold~ triggeredWarnings
        +getRemaining() number
        +isExpired() boolean
        +spend(units: number) WarningThreshold
        +reset() void
    }

    class GameProgress {
        +number currentChapterIndex
        -Set~number~ completedChapterIndexes
        -Set~string~ completedRitualNames
        -Set~string~ completedPuzzleIds
        +completeChapter(index: number) void
        +isChapterCompleted(index: number) boolean
        +completeRitual(name: string) void
        +isRitualCompleted(name: string) boolean
        +completePuzzle(id: string) void
        +isPuzzleCompleted(id: string) boolean
        +advanceChapter(totalChapters: number) boolean
    }

    class Puzzle {
        +string id
        +string prompt
        +string solution
        -boolean solved
        -number attempts
        +solve(answer: string) boolean
        +isSolved() boolean
        +getAttemptCount() number
        +reset() void
    }

    %% Inheritance
    Character <|-- Teacher
    Character <|-- Coumba
    Character <|-- Student
    Student <|-- SmartStudent
    Student <|-- CuriousStudent
    Student <|-- Skeptic

    %% Game creates and owns everything in reset()
    Game "1" *-- "1" Teacher : player
    Game "1" *-- "1" Coumba : narrator
    Game "1" *-- "1" SmartStudent : Ndieme
    Game "1" *-- "1" CuriousStudent : Lamine
    Game "1" *-- "1" Skeptic : Yakhara
    Game "1" *-- "1" World : owns
    Game "1" *-- "1" Inventory : creates
    Game "1" *-- "1" Ritual : coordinates
    Game "1" *-- "1" Timer : tracks time
    Game "1" *-- "1" GameProgress : tracks
    Game ..> ActionResult : returns

    %% Characters
    Teacher "1" --> "1" Inventory : carries (shared with Game)
    Teacher ..> Location : moves to
    Teacher ..> Item : collects
    Student ..> GameEvent : reacts to
    Coumba ..> Location : narrates
    Coumba ..> Timer : warns about

    %% Items and ritual
    Inventory "1" o-- "0..*" Item : stores
    Ritual ..> Inventory : checks and removes from

    %% World structure
    World "1" *-- "1..*" Chapter : manages
    Chapter "1" *-- "1..*" Location : contains
    Location "1" o-- "0..*" Item : makes available
    Location "1" o-- "0..*" LocationDocument : displays
```

### Notes

- **Types:** `LocationId` is `"market" | "city_hall" | "xamb"`, `RitualPosition` is `"center" | "seaward" | "entrance"`, and `WarningThreshold` is `10 | 5 | 2`. `PlacementOutcome` is a union returned by `Ritual.placeItem()` with the statuses `placed`, `wrong_position`, `already_occupied` and `missing_from_inventory`.
- **Inventory sharing:** `Game` creates the `Inventory` and passes it into the `Teacher` constructor, so both hold the same object. `Game.reset()` recreates both together.
- **Students:** each student reacts to specific events through `assist()`. Lamine (curious) reacts to picking up items and arriving at the Market, Ndieme (smart) to examining documents and correct placements, and Yakhara (skeptic) to wrong placements and arriving at the Xamb.
- **Puzzle** is implemented and tested but not yet used in Chapter 1. It is ready for later chapters.
- **Planned for later chapters:** `Clue` and `HistoricalDocument` classes (City Hall documents are currently `LocationDocument` data objects), clue requirements for the ritual, usable items, and location-to-location connections (currently every location is reachable from every other).
