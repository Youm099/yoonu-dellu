# Yoonu Dellu: The Forgotten Path

A text-based adventure game written in TypeScript, built as a final project for an Object-Oriented Programming course.

Mr. Ndoye, a teacher who knows Lébou history, and three of his students are pulled into a supernatural reflection of Rufisque, Senegal. Guided (and sometimes mocked) by Coumba, a mysterious narrator tied to the city, they have to gather offerings, read old records and rebuild a ritual at the Xamb before time runs out.

> **Cultural note:** Yoonu Dellu draws inspiration from Lébou heritage and Senegalese spiritual traditions, but the ritual arrangement, puzzle logic and supernatural events in the game are fictional mechanics. They are not documented traditional Xamb or Ndëpp practices.

## Gameplay

The game runs in the terminal through a numbered menu. Chapter 1 takes place across three locations:

| Location | What you do there |
| --- | --- |
| **The Market** | Collect the offerings needed for the ritual |
| **City Hall** | Examine historical documents that hold the clues |
| **The Xamb** | Reconstruct the ritual by placing each offering in the right position |

Every action costs time, and the chapter has a budget of **20 time units**:

| Action | Cost |
| --- | --- |
| Travel to another location | 2 |
| Pick up an item | 1 |
| Examine a document | 1 |
| Place an offering at the Xamb | 1 |
| Ask Coumba for a hint | 2 |
| Check inventory | free |

Coumba warns you when 10, 5 and 2 units remain. If the timer reaches 0 the game is over and you can restart the chapter. Placing all offerings correctly completes Chapter 1.

### Characters

- **Mr. Ndoye**, the teacher you control. He carries the inventory.
- **Coumba**, narrator, guide and hint-giver. Her hints get more specific the more you ask at one location.
- **Ndieme**, the analytical student, who connects clues from documents.
- **Lamine**, the curious student, who reacts to the items you find.
- **Yakhara**, the skeptic, who has something to say when you get things wrong.

## Getting started

### Requirements

- [Node.js](https://nodejs.org/) (a current LTS release)
- npm

### Install and run

```bash
git clone https://github.com/Youm099/yoonu-dellu.git
cd yoonu-dellu
npm install
npm run dev
```

### Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Run the game directly from source with `tsx` |
| `npm run build` | Compile TypeScript to `dist/` |
| `npm test` | Run the test suite with Vitest |

## Project structure

```
src/
├── main.ts              # Terminal interface: menus, input loop, cutscenes
├── Game.ts              # Central coordinator for all game actions and state
├── characters/          # Character hierarchy
│   ├── Character.ts     #   abstract base class
│   ├── Teacher.ts       #   Mr. Ndoye (player)
│   ├── Coumba.ts        #   narrator and hint system
│   ├── Student.ts       #   abstract student with assist()
│   ├── SmartStudent.ts
│   ├── CuriousStudent.ts
│   └── Skeptic.ts
├── items/
│   ├── Item.ts
│   └── Inventory.ts
├── world/
│   ├── World.ts         # Builds the chapters and locations
│   ├── Chapter.ts
│   └── Location.ts
├── systems/
│   ├── Ritual.ts        # Offering placement and completion logic
│   ├── Timer.ts         # Time budget, action costs, warnings
│   ├── GameProgress.ts  # Completed chapters, rituals and puzzles
│   └── Puzzle.ts
└── data/
    └── chapter1Text.ts  # Story text, descriptions, hints and documents
tests/
└── Game.test.ts
```

## Object-oriented design

The project is organised around core OOP principles:

- **Inheritance:** `Teacher`, `Coumba` and `Student` extend the abstract `Character` class, and `SmartStudent`, `CuriousStudent` and `Skeptic` extend the abstract `Student` class.
- **Abstraction:** `Character` declares `speak()` and `Student` declares `assist(event)`. Each subclass supplies its own behaviour.
- **Polymorphism:** `Game` sends a `GameEvent` to a student through the same `assist()` call, and each student type responds in its own way.
- **Encapsulation:** state such as the timer's remaining units, ritual placements and inventory contents is kept private and changed only through methods.
- **Composition:** `Game` owns the `World`, `Inventory`, `Timer`, `Ritual` and `GameProgress`. A `World` is made of `Chapter`s, and each `Chapter` is made of `Location`s.
- **Separation of concerns:** game logic in `Game.ts` returns plain `ActionResult` objects and never prints. All input and output lives in `main.ts`, and all story text lives in `data/`. This keeps the logic testable without a terminal.

The full UML class diagram is in [ClassDiagram.md](ClassDiagram.md).

## Testing

```bash
npm test
```

The tests in `tests/Game.test.ts` cover game setup, the character hierarchy, the inventory, ritual requirements and placement, puzzle answer checking, timer warnings, chapter completion, and game over with reset.

## Tech stack

- TypeScript (strict mode, ES modules)
- Node.js `readline` for terminal input
- [tsx](https://github.com/privatenumber/tsx) to run TypeScript directly
- [Vitest](https://vitest.dev/) for testing
