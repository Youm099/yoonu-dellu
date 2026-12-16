# Yoonu Dellu: The Forgotten Path

Yoonu Dellu is a text-based adventure game in TypeScript, played in the terminal, built as the final project of the DAUST Object-Oriented Programming course (Fall 2026). Mr. Ndoye, a teacher who knows Lébou history, and three of his students are pulled into a supernatural reflection of Rufisque by Coumba, a spirit who mocks and guides them. To get home, the player has to collect offerings at the Market, read the archives at City Hall, and rebuild a ritual at the Xamb before the 20 units of time run out.

> **Cultural note:** Yoonu Dellu draws inspiration from Lébou heritage and Senegalese spiritual traditions, but the ritual arrangement, puzzle logic and supernatural events in the game are fictional mechanics. They are not documented traditional Xamb or Ndëpp practices.

## Members

| Member | Area |
|---|---|
| Maryam Ba | Characters and Story: the character classes and their relationships, the Chapter 1 scenario and its implementation |
| Rose Kinta Mendy | World and Items: locations, items and the inventory |
| Safietou | Archives and Ritual: the City Hall documents, the ritual reconstruction, and the class diagram |

## How to install and run

You need [Node.js](https://nodejs.org/) (a current LTS release), which includes npm.

```bash
git clone https://github.com/Youm099/yoonu-dellu.git
cd yoonu-dellu
npm install
npm run dev
```

| Command | What it does |
|---|---|
| `npm run dev` | Starts the game in the terminal |
| `npm run build` | Type-checks and compiles the whole project with `tsc` (0 errors) |
| `npm test` | Runs the tests with Vitest |

The game is a **command-line application**: it runs in the terminal, not in a browser. Choose actions by typing the number of a menu option and pressing Enter.

## Screenshots

The menu at the Market, at the start of the chapter:

![The game menu at the Market](docs/images/screenshot-market.png)

A rule refused: the Milk does not belong at the center of the Xamb, so the stone rejects it and Yakhara reacts:

![A wrong ritual placement is refused](docs/images/screenshot-rule-refused.png)

## Gameplay

| Location | What you do there |
|---|---|
| **The Market** | Collect the three offerings: Milk, Millet and the Tam-tam |
| **City Hall** | Examine the archive documents that explain the ritual |
| **The Xamb** | Place each offering on its correct position to rebuild the ritual |

| Action | Time cost |
|---|---|
| Travel to another location | 2 |
| Pick up an item | 1 |
| Examine a document | 1 |
| Place an offering at the Xamb | 1 |
| Ask Coumba for a hint | 2 |
| Check inventory | free |

The chapter starts with **20 time units**. Coumba warns you at 10, 5 and 2 units left. At 0 the game is over, and you can restart the chapter.

**Rules the game enforces:**
- A ritual position holds only one offering.
- An offering is accepted only at its correct position.
- An item can be picked up only once.
- No action is possible once time has run out.
- The ritual can only be rebuilt at the Xamb, with all three offerings.

## Documentation

| Document | Contents |
|---|---|
| [docs/use-cases.md](docs/use-cases.md) | The use-case diagram of each member's area, and one use-case description per member |
| [docs/class-diagram.md](docs/class-diagram.md) | The class diagram, and why each relationship and multiplicity was chosen |
| [docs/sequence-diagrams.md](docs/sequence-diagrams.md) | One sequence diagram per member, with the code each one matches |
| [docs/architecture.md](docs/architecture.md) | The layers, the job of each one, and the path of one player action through them |
| [docs/oop-principles.md](docs/oop-principles.md) | Where each OOP principle (P1 to P7) is used in the code, and why |

## Project structure

```
src/
├── main.ts              # Entry point: creates the app and starts the terminal UI
├── app.ts               # Creates the data source and the service, and connects them
├── ui/
│   └── ConsoleUI.ts     # Terminal menus: shows data, sends the player's choices to the service
├── services/
│   ├── GameService.ts   # Runs each use case step by step
│   └── ActionResult.ts
├── domain/              # The game's classes and rules, one class per file
│   ├── Character.ts, Teacher.ts, Coumba.ts
│   ├── Student.ts, SmartStudent.ts, CuriousStudent.ts, Skeptic.ts
│   ├── Location.ts, Chapter.ts, World.ts, HistoricalDocument.ts
│   ├── Item.ts, Inventory.ts
│   ├── Ritual.ts, Timer.ts, GameProgress.ts, Puzzle.ts
│   └── Identifiable.ts, GameEvent.ts
├── storage/
│   ├── Repository.ts           # Generic repository interface
│   ├── InMemoryRepository.ts   # Generic in-memory implementation
│   └── Chapter1DataSource.ts   # Sample data for Chapter 1
└── data/
    └── chapter1Text.ts  # Story text: cutscenes, descriptions, hints, documents
tests/
└── Game.test.ts
docs/                    # Diagrams and design documents (see above)
```

## Tech stack

- TypeScript (strict mode, ES modules)
- Node.js `readline` for terminal input
- [tsx](https://github.com/privatenumber/tsx) to run TypeScript directly
- [Vitest](https://vitest.dev/) for testing
- [Mermaid](https://mermaid.js.org/) for the UML diagrams
