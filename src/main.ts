import * as readline from "node:readline";
import { Game } from "./Game";
import { RITUAL_MESSAGES } from "./data/chapter1Text";
import type { RitualPosition } from "./systems/Ritual";
import { ACTION_COSTS } from "./systems/Timer";

function createPrompt(rl: readline.Interface): (question: string) => Promise<string> {
  return (question: string) =>
    new Promise((resolve) => {
      rl.question(question, (answer) => resolve(answer.trim()));
    });
}

async function playCutscenes(
  game: Game,
  ask: (question: string) => Promise<string>,
): Promise<void> {
  console.log("\n==========================================");
  console.log("   YOONU DELLU: THE FORGOTTEN PATH");
  console.log("==========================================");
  console.log(game.getCulturalDisclaimer());

  for (const scene of game.getIntroScenes()) {
    console.log(`\n--- ${scene.title} ---`);
    for (const line of scene.lines) {
      console.log(line);
    }
    await ask("\n[Press Enter to continue...] ");
  }
}

function printMessages(messages: readonly string[]): void {
  console.log("");
  for (const msg of messages) {
    console.log(msg);
  }
}

async function handleRitualMenu(
  game: Game,
  ask: (question: string) => Promise<string>,
): Promise<void> {
  const missing = game.getMissingRitualItems();
  if (missing.length > 0) {
    console.log(`\n${RITUAL_MESSAGES.missingItems(missing)}`);
    return;
  }

  const placed = game.ritual.getPlacedItems();
  console.log("\n--- Xamb Ritual Arrangement ---");
  const allPositions: readonly RitualPosition[] = ["center", "seaward", "entrance"];
  for (const pos of allPositions) {
    const label = RITUAL_MESSAGES.positionLabels[pos];
    const current = placed.get(pos);
    console.log(`  - ${label}: ${current ?? "[Empty]"}`);
  }

  const openPositions = game.ritual.getOpenPositions();
  if (openPositions.length === 0) {
    return;
  }

  console.log("\nChoose a position to place an offering (0 to cancel):");
  openPositions.forEach((pos, idx) => {
    console.log(`  ${idx + 1}. ${RITUAL_MESSAGES.positionLabels[pos]}`);
  });

  const posChoiceRaw = await ask("Position number: ");
  const posChoice = Number.parseInt(posChoiceRaw, 10);
  if (posChoice === 0 || Number.isNaN(posChoice) || posChoice < 1 || posChoice > openPositions.length) {
    console.log("Cancelled placement.");
    return;
  }

  const chosenPosition = openPositions[posChoice - 1];
  if (!chosenPosition) {
    return;
  }

  const items = game.getInventoryItems();
  if (items.length === 0) {
    console.log("\nYour inventory is empty.");
    return;
  }

  console.log("\nChoose an offering from Mr. Ndoye's bag (0 to cancel):");
  items.forEach((item, idx) => {
    console.log(`  ${idx + 1}. ${item.name}`);
  });

  const itemChoiceRaw = await ask("Offering number: ");
  const itemChoice = Number.parseInt(itemChoiceRaw, 10);
  if (itemChoice === 0 || Number.isNaN(itemChoice) || itemChoice < 1 || itemChoice > items.length) {
    console.log("Cancelled placement.");
    return;
  }

  const chosenItem = items[itemChoice - 1];
  if (!chosenItem) {
    return;
  }

  const result = game.placeRitualItem(chosenPosition, chosenItem.name);
  printMessages(result.messages);
}

async function main(): Promise<void> {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });
  const ask = createPrompt(rl);

  const game = new Game();
  let running = true;

  try {
    await playCutscenes(game, ask);
    console.log(`\n${game.getCurrentLocation().describe()}`);

    while (running) {
      if (game.isChapterCompleted()) {
        running = false;
        break;
      }

      if (game.isGameOver()) {
        console.log("\n1. Restart Chapter 1");
        console.log("2. Quit");
        const choice = await ask("Choose an option: ");
        if (choice === "1") {
          game.reset();
          await playCutscenes(game, ask);
          console.log(`\n${game.getCurrentLocation().describe()}`);
          continue;
        }
        running = false;
        break;
      }

      const loc = game.getCurrentLocation();
      console.log("\n------------------------------------------");
      console.log(`Location: ${loc.getName()} | Time remaining: ${game.timer.getRemaining()}/${game.timer.maxUnits}`);
      console.log("------------------------------------------");

      interface MenuAction {
        label: string;
        run: () => Promise<void>;
      }

      const actions: MenuAction[] = [];

      // Location-specific actions
      for (const item of loc.getAvailableItems()) {
        actions.push({
          label: `Pick up ${item.name} (cost: ${ACTION_COSTS.pickup})`,
          run: async () => {
            const res = game.pickUpItem(item.name);
            printMessages(res.messages);
          },
        });
      }

      for (const doc of loc.getDocuments()) {
        const tag = loc.hasExaminedDocument(doc.id) ? " [read]" : "";
        actions.push({
          label: `Examine "${doc.title}"${tag} (cost: ${ACTION_COSTS.examine})`,
          run: async () => {
            const res = game.examineDocument(doc.id);
            printMessages(res.messages);
          },
        });
      }

      if (loc.id === "xamb") {
        actions.push({
          label: `Reconstruct the ritual (cost: ${ACTION_COSTS.place} per placement)`,
          run: async () => {
            await handleRitualMenu(game, ask);
          },
        });
      }

      // Travel actions
      for (const dest of game.getAvailableDestinations()) {
        actions.push({
          label: `Travel to ${dest.getName()} (cost: ${ACTION_COSTS.travel})`,
          run: async () => {
            const res = game.travelTo(dest.id);
            printMessages(res.messages);
          },
        });
      }

      // Utility actions
      actions.push({
        label: "Check inventory (free)",
        run: async () => {
          const items = game.getInventoryItems();
          if (items.length === 0) {
            console.log("\nMr. Ndoye's bag is empty.");
          } else {
            console.log("\nMr. Ndoye's bag:");
            for (const item of items) {
              console.log(`  - ${item.describe()}`);
            }
          }
        },
      });

      actions.push({
        label: `Ask Coumba for a hint (cost: ${ACTION_COSTS.hint})`,
        run: async () => {
          const res = game.askHint();
          printMessages(res.messages);
        },
      });

      actions.push({
        label: "Quit",
        run: async () => {
          running = false;
        },
      });

      actions.forEach((action, idx) => {
        console.log(`${idx + 1}. ${action.label}`);
      });

      const raw = await ask("Choose an option: ");
      const selected = Number.parseInt(raw, 10);
      if (Number.isNaN(selected) || selected < 1 || selected > actions.length) {
        console.log("\nPlease enter a valid menu number.");
        continue;
      }

      const chosenAction = actions[selected - 1];
      if (chosenAction) {
        await chosenAction.run();
      }
    }
  } finally {
    rl.close();
  }
}

void main();
