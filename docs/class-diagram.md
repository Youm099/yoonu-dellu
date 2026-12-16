# Class Diagram

The class diagram covers the **domain**, the **service** and the **storage** classes. The UI (`ConsoleUI`) and the wiring file (`app.ts`) are left out, as the brief asks.

```mermaid
classDiagram
    direction TB

    %% ===================== Services =====================
    class GameService {
        -dataSource: Chapter1DataSource
        -locations: Repository~Location~
        -students: Student[]
        -inventory: Inventory
        -progress: GameProgress
        -timer: Timer
        -world: World
        -coumba: Coumba
        -teacher: Teacher
        -ritual: Ritual
        -currentLocation: Location
        -hintLevels: Map~LocationId, number~
        -gameOver: boolean
        -chapterCompleted: boolean
        +reset() void
        +getIntroScenes() CutsceneBeat[]
        +getCulturalDisclaimer() string
        +start() string[]
        +getCurrentLocation() Location
        +getAvailableDestinations() Location[]
        +getStudentNames() string[]
        +getRemainingTime() number
        +getTimeLimit() number
        +getInventoryItems() Item[]
        +getRitualPlacements() Map~RitualPosition, string~
        +getOpenRitualPositions() RitualPosition[]
        +getMissingRitualItems() string[]
        +isGameOver() boolean
        +isChapterCompleted() boolean
        +travelTo(locationId: LocationId) ActionResult
        +pickUpItem(itemName: string) ActionResult
        +examineDocument(docId: string) ActionResult
        +askHint() ActionResult
        +placeRitualItem(position: RitualPosition, itemName: string) ActionResult
        -notifyStudents(event: GameEvent) string[]
        -completeCurrentChapter() void
        -spendTime(cost: number) string[]
        -accepted(messages: string[]) ActionResult
        -refused(message: string) ActionResult
        -inactiveResult() ActionResult
    }

    class ActionResult {
        <<interface>>
        +ok: boolean
        +messages: string[]
        +gameOver: boolean
        +chapterCompleted: boolean
    }

    %% ===================== Storage =====================
    class Repository~T~ {
        <<interface>>
        +add(item: T) void
        +findById(id: string) T
        +findAll() T[]
    }

    class InMemoryRepository~T~ {
        -items: Map~string, T~
        +add(item: T) void
        +findById(id: string) T
        +findAll() T[]
    }

    class Chapter1DataSource {
        +loadLocations() Repository~Location~
        +loadStudents() Repository~Student~
        +loadRitual() Ritual
    }

    %% ===================== Domain =====================
    class Identifiable {
        <<interface>>
        +getId() string
    }

    class GameEvent {
        <<interface>>
        +type: GameEventType
        +description: string
        +location: LocationId
    }

    class Character {
        <<abstract>>
        #name: string
        #description: string
        +speak()* string
        +getId() string
        +getName() string
        +getDescription() string
    }

    class Teacher {
        -inventory: Inventory
        +speak() string
        +moveTo(location: Location) string
        +collectItem(item: Item) string
    }

    class Coumba {
        +speak() string
        +narrateIntroduction() string
        +narrateLocation(location: Location) string
        +narrateEnding() string[]
        +giveHint(locationId: LocationId, level: number) string
        +warnTimer(threshold: WarningThreshold) string
        +mockTimeout() string[]
    }

    class Student {
        <<abstract>>
        #ability: string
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

    class Item {
        -name: string
        -description: string
        +getId() string
        +getName() string
        +isNamed(name: string) boolean
        +describe() string
    }

    class Inventory {
        -items: Map~string, Item~
        +add(item: Item) void
        +remove(name: string) Item
        +has(name: string) boolean
        +get(name: string) Item
        +list() Item[]
        +size() number
    }

    class HistoricalDocument {
        -id: string
        -title: string
        -content: string
        -ndiemeNote: string
        +getId() string
        +getTitle() string
        +read() string[]
    }

    class Location {
        -id: LocationId
        -name: string
        -description: string
        -items: Item[]
        -documents: HistoricalDocument[]
        -examinedDocumentIds: Set~string~
        +getId() LocationId
        +getName() string
        +describe() string
        +getAvailableItems() Item[]
        +takeItem(itemName: string) Item
        +getDocuments() HistoricalDocument[]
        +examineDocument(docId: string) HistoricalDocument
        +hasExaminedDocument(docId: string) boolean
    }

    class Chapter {
        -title: string
        -description: string
        -locations: Location[]
        -completed: boolean
        +getTitle() string
        +getLocations() Location[]
        +findLocation(id: LocationId) Location
        +isCompleted() boolean
        +complete() void
        +describe() string
    }

    class World {
        -chapters: Chapter[]
        +getChapter(index: number) Chapter
        +getChapterCount() number
        +getLocationInChapter(chapterIndex: number, locationId: LocationId) Location
    }

    class Ritual {
        -name: string
        -requiredItems: string[]
        -expectedPositions: Map~RitualPosition, string~
        -placements: Map~RitualPosition, string~
        -completed: boolean
        +getName() string
        +canPerform(inventory: Inventory) boolean
        +getMissingItems(inventory: Inventory) string[]
        +placeItem(position: RitualPosition, itemName: string, inventory: Inventory) PlacementOutcome
        +getPlacedItems() Map~RitualPosition, string~
        +getOpenPositions() RitualPosition[]
        +isCompleted() boolean
    }

    class Timer {
        -maxUnits: number
        -remaining: number
        -triggeredWarnings: Set~WarningThreshold~
        +getRemaining() number
        +getMaxUnits() number
        +isExpired() boolean
        +spend(units: number) WarningThreshold
    }

    class GameProgress {
        -currentChapterIndex: number
        -completedChapterIndexes: Set~number~
        -completedRitualNames: Set~string~
        +getCurrentChapterIndex() number
        +completeChapter(index: number) void
        +isChapterCompleted(index: number) boolean
        +completeRitual(name: string) void
        +isRitualCompleted(name: string) boolean
        +advanceChapter(totalChapters: number) boolean
    }

    class Puzzle {
        -id: string
        -prompt: string
        -solution: string
        -solved: boolean
        -attempts: number
        +getId() string
        +getPrompt() string
        +solve(answer: string) boolean
        +isSolved() boolean
        +getAttemptCount() number
    }

    %% ----- Generalization (inheritance) -----
    Character <|-- Teacher
    Character <|-- Coumba
    Character <|-- Student
    Student <|-- SmartStudent
    Student <|-- CuriousStudent
    Student <|-- Skeptic

    %% ----- Realization (interfaces) -----
    Identifiable <|.. Character
    Identifiable <|.. Item
    Identifiable <|.. Location
    Identifiable <|.. HistoricalDocument
    Repository <|.. InMemoryRepository

    %% ----- Service -----
    GameService "1" --> "1" Chapter1DataSource : dataSource
    GameService "1" --> "1" Repository : locations
    GameService "1" o-- "1..*" Student : students
    GameService "1" *-- "1" Teacher : teacher
    GameService "1" *-- "1" Coumba : coumba
    GameService "1" *-- "1" Inventory : inventory
    GameService "1" *-- "1" Timer : timer
    GameService "1" *-- "1" GameProgress : progress
    GameService "1" *-- "1" World : world
    GameService "1" --> "1" Ritual : ritual
    GameService "1" --> "1" Location : currentLocation
    GameService ..> GameEvent : sends
    GameService ..> ActionResult : returns

    %% ----- Storage -----
    Chapter1DataSource ..> InMemoryRepository : creates
    Chapter1DataSource ..> Location : creates
    Chapter1DataSource ..> Student : creates
    Chapter1DataSource ..> Ritual : creates
    InMemoryRepository "1" o-- "0..*" Identifiable : stores

    %% ----- Domain -----
    Teacher "1" --> "1" Inventory : carries
    Teacher ..> Location : moves to
    Inventory "1" o-- "0..*" Item : stores
    Location "1" o-- "0..*" Item : makes available
    Location "1" o-- "0..*" HistoricalDocument : displays
    World "1" o-- "1..*" Chapter : chapters
    Chapter "1" o-- "1..*" Location : locations
    Ritual ..> Inventory : checks
    Student ..> GameEvent : reacts to
    Coumba ..> Location : narrates
```

`LocationId`, `RitualPosition`, `WarningThreshold`, `GameEventType` and `PlacementOutcome` are TypeScript union types, not classes:

- `LocationId` = `"market" | "city_hall" | "xamb"`
- `RitualPosition` = `"center" | "seaward" | "entrance"`
- `WarningThreshold` = `10 | 5 | 2`
- `GameEventType` = `"arrive" | "pickup" | "examine" | "placed" | "wrong_placement"`
- `PlacementOutcome` is the result of `Ritual.placeItem()`: `placed`, `wrong_position`, `already_occupied` or `missing_from_inventory`.

Methods that may return nothing are typed `T | undefined` in the code (`findById`, `takeItem`, `assist`, `spend`…). Mermaid only shows the main type.

## Why each relationship

### Generalization (inheritance)

- **Character ◁— Teacher, Coumba, Student:** Mr. Ndoye, Coumba and every student *are* characters: each has a name, a description and its own voice (`speak()`).
- **Student ◁— SmartStudent, CuriousStudent, Skeptic:** each one *is a* student with an ability, and overrides `assist()` to react to different events.

### Realization (interfaces)

- **Character, Item, Location, HistoricalDocument ⋯▷ Identifiable:** all four can be found by id. A repository only needs `getId()`, whatever the object is.
- **InMemoryRepository ⋯▷ Repository:** the service depends on the `Repository<T>` interface, so the way objects are stored could change (a file, a database) without changing the service.

### Associations, aggregations and compositions

- **GameService → Chapter1DataSource (1 to 1), association:** the data source is created in `app.ts` and passed in. The service keeps it to reload fresh data on every restart.
- **GameService → Repository (1 to 1), association:** the service keeps the repository of locations to find them by id. It does not create it; the data source does.
- **GameService ◇— Student (1 to 1..\*), aggregation:** the service holds the list of students it notifies. They come from the student repository, so they are created elsewhere; there are three in Chapter 1, and at least one is needed.
- **GameService ◆— Teacher, Coumba, Inventory, Timer, GameProgress, World (1 to 1), composition:** `reset()` creates each of them, and they are replaced at the next restart. They do not exist outside the game.
- **GameService → Ritual (1 to 1), association:** the ritual comes from the data source; the service keeps it to send placements to it.
- **GameService → Location (1 to 1), association:** `currentLocation` is the one location where the group is now. It changes on every travel and the location is not owned by the service.
- **InMemoryRepository ◇— Identifiable (1 to 0..\*), aggregation:** the repository holds any number of objects in its `Map`. They exist independently of it.
- **Teacher → Inventory (1 to 1), association:** Mr. Ndoye carries the bag. The service creates the inventory and passes it to his constructor, so the service and the teacher share the same bag.
- **Inventory ◇— Item (1 to 0..\*), aggregation:** the bag holds zero or more items. An item exists before it is picked up and leaves the bag when placed in the ritual.
- **Location ◇— Item (1 to 0..\*), aggregation:** the Market starts with three items, the other locations with none. An item leaves the location when it is taken.
- **Location ◇— HistoricalDocument (1 to 0..\*), aggregation:** City Hall displays three documents, the other locations none. The documents are created by the data source.
- **World ◇— Chapter (1 to 1..\*), aggregation:** a world has at least one chapter (Chapter 1 for now). The chapter is created by the service and passed in.
- **Chapter ◇— Location (1 to 1..\*), aggregation:** a chapter has at least one location. The same location objects are also in the repository, so the chapter does not own them.

### Dependencies (temporary use)

- **GameService ⋯> GameEvent:** the service builds an event and passes it to `notifyStudents()`. It does not keep it.
- **GameService ⋯> ActionResult:** every use-case method returns an `ActionResult` to the UI.
- **Chapter1DataSource ⋯> InMemoryRepository, Location, Student, Ritual:** the data source creates these objects to build the sample data, then hands them over.
- **Teacher ⋯> Location:** `moveTo(location)` uses the location only during the call.
- **Ritual ⋯> Inventory:** `getMissingItems()` and `placeItem()` receive the bag as a parameter to check it and take items from it. The ritual does not keep it.
- **Student ⋯> GameEvent:** each student receives the event in `assist(event)` and decides whether to react.
- **Coumba ⋯> Location:** `narrateLocation(location)` reads the location's id to give its arrival line.

### No relationship

- **Puzzle** has no relationship because no class uses it yet: Chapter 1's challenge is the ritual. It is implemented and tested, ready for later chapters.
