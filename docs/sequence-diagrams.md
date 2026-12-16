# Sequence Diagrams

One diagram per member, each for a use case from that member's own use-case diagram (see [use-cases.md](use-cases.md)). Every diagram starts with the actor, goes through the UI (`ConsoleUI`), the service (`GameService`) and the domain objects, and comes back to the actor.

Fragments used: `break` (an early `return` in the code), `alt` (an `if / else`), `opt` (an `if` with no `else`) and `loop` (a `for`). The path where a rule is refused appears in all three diagrams.

---

## 1. Ask Coumba for a hint

**Owner:** Maryam Ba · **Use case:** Ask Coumba for a hint (Characters and Story)

```mermaid
sequenceDiagram
    actor P as Player
    participant ui as ui: ConsoleUI
    participant game as game: GameService
    participant loc as currentLocation: Location
    participant coumba as coumba: Coumba
    participant timer as timer: Timer

    P->>ui: chooses "Ask Coumba for a hint"
    ui->>game: askHint()

    break gameOver or chapterCompleted
        game->>game: inactiveResult()
        game-->>ui: ActionResult (ok = false)
        ui->>ui: show(result)
        ui-->>P: "Game over. Please restart Chapter 1 or quit."
    end

    game->>loc: getId()
    loc-->>game: locationId
    game->>coumba: giveHint(locationId, level)
    coumba-->>game: hint text
    game->>game: spendTime(2)
    game->>timer: spend(2)
    timer-->>game: warning or undefined

    opt warning !== undefined
        game->>coumba: warnTimer(warning)
        coumba-->>game: warning text
    end

    game->>timer: isExpired()
    timer-->>game: expired

    opt expired
        game->>coumba: mockTimeout()
        coumba-->>game: game-over text
    end

    game->>game: accepted(messages)
    game-->>ui: ActionResult (ok = true)
    ui->>ui: show(result)
    ui-->>P: Coumba's hint (and any time warning)
```

**Code:** `src/services/GameService.ts`: `askHint()`, `spendTime()`, `inactiveResult()` · `src/domain/Coumba.ts`: `giveHint()`, `warnTimer()`, `mockTimeout()` · `src/domain/Timer.ts`: `spend()`, `isExpired()` · `src/ui/ConsoleUI.ts`: `buildActions()`, `show()`

---

## 2. Pick up an offering

**Owner:** Rose Kinta Mendy · **Use case:** Pick up an offering (World and Items)

```mermaid
sequenceDiagram
    actor P as Player
    participant ui as ui: ConsoleUI
    participant game as game: GameService
    participant loc as currentLocation: Location
    participant teacher as teacher: Teacher
    participant inv as inventory: Inventory
    participant milk as milk: Item
    participant student as student: Student
    participant timer as timer: Timer

    P->>ui: chooses "Pick up Milk"
    ui->>game: pickUpItem("Milk")

    break gameOver or chapterCompleted
        game->>game: inactiveResult()
        game-->>ui: ActionResult (ok = false)
        ui-->>P: "Game over. Please restart Chapter 1 or quit."
    end

    game->>loc: takeItem("Milk")

    alt item is not at this location
        loc-->>game: undefined
        game->>game: refused(message)
        game-->>ui: ActionResult (ok = false)
        ui->>ui: show(result)
        ui-->>P: There is no "Milk" here to pick up.
    else item found
        loc-->>game: milk
        game->>teacher: collectItem(milk)
        teacher->>inv: add(milk)
        inv->>milk: getId()
        milk-->>inv: "milk"
        teacher-->>game: "Mr. Ndoye picks up Milk..."
        game->>milk: describe()
        milk-->>game: item description
        game->>game: notifyStudents(pickup event)
        loop for each student in students
            game->>student: assist(event)
            student-->>game: reaction or undefined
        end
        game->>game: spendTime(1)
        game->>timer: spend(1)
        timer-->>game: warning or undefined
        game->>game: accepted(messages)
        game-->>ui: ActionResult (ok = true)
        ui->>ui: show(result)
        ui-->>P: pickup text and Lamine's reaction
    end
```

**Code:** `src/services/GameService.ts`: `pickUpItem()`, `notifyStudents()`, `spendTime()` · `src/domain/Location.ts`: `takeItem()` · `src/domain/Teacher.ts`: `collectItem()` · `src/domain/Inventory.ts`: `add()` · `src/domain/Item.ts`: `getId()`, `describe()` · `src/domain/CuriousStudent.ts`, `SmartStudent.ts`, `Skeptic.ts`: `assist()`

Inside the loop, each student answers in its own way: only `CuriousStudent.assist()` reacts to a pickup, the others return `undefined`. The service never checks which kind of student it is talking to.

---

## 3. Place an offering at the Xamb

**Owner:** Safietou · **Use case:** Place an offering at the Xamb (Archives and Ritual)

```mermaid
sequenceDiagram
    actor P as Player
    participant ui as ui: ConsoleUI
    participant game as game: GameService
    participant ritual as ritual: Ritual
    participant inv as inventory: Inventory
    participant student as student: Student
    participant coumba as coumba: Coumba
    participant timer as timer: Timer

    P->>ui: chooses position "Center" and offering "Tam-tam"
    ui->>game: placeRitualItem("center", "Tam-tam")

    break not at the Xamb
        game->>game: refused(message)
        game-->>ui: ActionResult (ok = false)
        ui-->>P: "You must be at The Xamb to reconstruct the ritual."
    end

    game->>ritual: getMissingItems(inventory)
    loop for each required item
        ritual->>inv: has(itemName)
        inv-->>ritual: true or false
    end
    ritual-->>game: missing items

    break missing items
        game->>game: refused(message)
        game-->>ui: ActionResult (ok = false)
        ui-->>P: "You cannot complete the reconstruction yet..."
    end

    game->>ritual: placeItem("center", "Tam-tam", inventory)
    alt position already holds an offering
        ritual-->>game: status "already_occupied"
    else position is free
        ritual->>inv: get("Tam-tam")
        inv-->>ritual: item
        alt item is not in the bag
            ritual-->>game: status "missing_from_inventory"
        else item does not belong at this position
            ritual-->>game: status "wrong_position"
        else correct position
            ritual->>inv: remove("Tam-tam")
            ritual-->>game: status "placed"
        end
    end

    alt "already_occupied" or "missing_from_inventory"
        game->>game: refused(message)
        game-->>ui: ActionResult (ok = false)
        ui-->>P: the refusal message
    else "wrong_position"
        game->>game: notifyStudents(wrong_placement event)
        loop for each student in students
            game->>student: assist(event)
            student-->>game: reaction or undefined
        end
        game->>game: spendTime(1)
        game->>timer: spend(1)
        game-->>ui: ActionResult (ok = false)
        ui-->>P: "The stone rejects it" and Yakhara's reaction
    else "placed"
        game->>game: notifyStudents(placed event)
        loop for each student in students
            game->>student: assist(event)
            student-->>game: reaction or undefined
        end
        game->>ritual: isCompleted()
        ritual-->>game: completed
        alt completed
            game->>game: completeCurrentChapter()
            game->>timer: spend(1)
            game->>coumba: narrateEnding()
            coumba-->>game: Scene 7 text
        else not completed yet
            game->>game: spendTime(1)
            game->>timer: spend(1)
        end
        game->>game: accepted(messages)
        game-->>ui: ActionResult (ok = true)
        ui-->>P: placement text, Ndieme's reaction (and the ending)
    end
```

**Code:** `src/services/GameService.ts`: `placeRitualItem()`, `notifyStudents()`, `completeCurrentChapter()`, `spendTime()` · `src/domain/Ritual.ts`: `getMissingItems()`, `placeItem()`, `isCompleted()` · `src/domain/Inventory.ts`: `has()`, `get()`, `remove()` · `src/domain/Coumba.ts`: `narrateEnding()` · `src/ui/ConsoleUI.ts`: `showRitualMenu()`

The rules "a position holds only one offering", "only an item in the bag can be placed" and "an offering is accepted only at its correct position" are checked inside `Ritual.placeItem()`, so they hold even if the UI does not check them.
