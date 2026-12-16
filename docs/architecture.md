# Architecture

Yoonu Dellu is a **command-line (CLI) game**: it runs in the terminal with Node.js instead of in a browser. Our UI layer is therefore a terminal menu (`ConsoleUI`) instead of web screens. Everything below the UI follows the layered architecture of the brief.

```mermaid
flowchart TB
    main["main.ts<br/>entry point"] --> app["app.ts<br/>creates the data source and the service, connects them"]
    main --> ui

    subgraph ui ["ui/  (terminal screens)"]
        ConsoleUI["ConsoleUI"]
    end

    subgraph services ["services/  (use cases)"]
        GameService["GameService"]
        ActionResult["ActionResult"]
    end

    subgraph domain ["domain/  (classes and rules, plain TypeScript)"]
        Characters["Character, Teacher, Coumba,<br/>Student, SmartStudent, CuriousStudent, Skeptic"]
        World["World, Chapter, Location,<br/>Item, Inventory, HistoricalDocument"]
        Systems["Ritual, Timer, GameProgress, Puzzle"]
        Interfaces["Identifiable, GameEvent"]
    end

    subgraph storage ["storage/  (sample data behind a repository interface)"]
        Repository["Repository&lt;T&gt; (interface)"]
        InMemoryRepository["InMemoryRepository&lt;T&gt;"]
        DataSource["Chapter1DataSource"]
    end

    data["data/chapter1Text.ts<br/>story text only, no logic"]

    ui -- calls --> services
    services -- uses --> domain
    services -- uses --> storage
    storage -- creates --> domain
    domain -. reads text .-> data
    storage -. reads text .-> data
```

## The job of each layer

| Folder | Job | Main files |
|---|---|---|
| `src/ui/` | Shows the menus and the game text in the terminal, reads the player's choice, and sends it to the service. It never changes a domain object; it only calls `GameService` methods and prints the `ActionResult`. | `ConsoleUI.ts` |
| `src/services/` | One class that runs each use case of Chapter 1 step by step (travel, pick up, examine, hint, place an offering, restart). It checks the rules that need several objects (game over, being at the Xamb) and returns what the player should see. | `GameService.ts`, `ActionResult.ts` |
| `src/domain/` | The classes of the game and their rules: characters, locations, items, the ritual, the timer. Plain TypeScript: no terminal, no `readline`, no storage. | one file per class |
| `src/storage/` | Creates the Chapter 1 sample data (3 locations, 3 items, 3 documents, 3 students, the ritual) and keeps it behind the `Repository<T>` interface. The data is in memory; a file-based repository could replace it without changing the service. | `Repository.ts`, `InMemoryRepository.ts`, `Chapter1DataSource.ts` |
| `src/data/` | The story text (cutscenes, descriptions, hints, documents). It is content, not logic, so it is kept apart and read by the domain and the storage. | `chapter1Text.ts` |
| `src/app.ts` | Creates the `Chapter1DataSource` and the `GameService`, and connects them. | |
| `src/main.ts` | The entry point run by `npm run dev`: creates the app and starts the `ConsoleUI`. | |

The three rules of the brief:

1. **`domain/` does not import** anything from `ui/`, `services/` or `storage/`. If the terminal menu were deleted, every rule would still hold, and the tests in `tests/Game.test.ts` run the domain and the service with no UI at all.
2. **A rule lives in one place.** Rules about one object's data live in that class (`Ritual.placeItem()`, `Location.takeItem()`, `Timer.spend()`, `InMemoryRepository.add()`). Rules that need several objects live in `GameService` (no action after game over, ritual only at the Xamb). The UI only *hides* options that make no sense (for example, it shows "Reconstruct the ritual" only at the Xamb), but the service and the domain refuse on their own.
3. **The UI never changes a domain object's fields.** It only calls `GameService` methods.

## The path of one user action: placing an offering

The player is at the Xamb with all three offerings and tries to put the **Milk** in the **Center**, which is wrong.

1. **UI:** `ConsoleUI.showMainMenu()` lists the actions. The player types the number for "Reconstruct the ritual", which runs `ConsoleUI.showRitualMenu()` (`src/ui/ConsoleUI.ts:163`). The player picks the position "Center" and the offering "Milk". The UI calls `this.game.placeRitualItem("center", "Milk")` (`src/ui/ConsoleUI.ts:198`).
2. **Service:** `GameService.placeRitualItem()` (`src/services/GameService.ts:217`) checks that the game is still running and that the player is at the Xamb. It asks `ritual.getMissingItems(inventory)` whether any offering is missing, then calls `ritual.placeItem("center", "Milk", inventory)` (`:230`).
3. **Domain rule:** `Ritual.placeItem()` (`src/domain/Ritual.ts:54`) sees that the Center is free and the Milk is in the bag, but that the Center expects the Tam-tam. It **refuses** and returns `{ status: "wrong_position" }` (`:66`). The Milk stays in the bag.
4. **Back in the service:** for a wrong position, the service sends a `wrong_placement` event to every student with `notifyStudents()`. Only Yakhara (the `Skeptic`) reacts. The service spends 1 time unit and returns an `ActionResult` with `ok: false`.
5. **Back to the screen:** `ConsoleUI.show(result)` prints "the stone rejects it with a cold tremor!" and Yakhara's reaction, and the menu shows the new remaining time.
