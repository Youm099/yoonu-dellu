import * as readline from "node:readline";
import { RITUAL_MESSAGES } from "../data/chapter1Text";
import { RITUAL_POSITIONS } from "../domain/Ritual";
import { ACTION_COSTS } from "../domain/Timer";
import type { ActionResult } from "../services/ActionResult";
import type { GameService } from "../services/GameService";

interface MenuAction {
  readonly label: string;
  readonly run: () => Promise<void>;
}

/**
 * The terminal screens. It shows data and sends the player's choices to the GameService.
 * It never changes a domain object itself.
 */
export class ConsoleUI {
  private game: GameService;
  private rl: readline.Interface;
  private running: boolean;

  constructor(game: GameService) {
    this.game = game;
    this.rl = readline.createInterface({ input: process.stdin, output: process.stdout });
    this.running = true;
  }

  async run(): Promise<void> {
    try {
      await this.playOpening();
      while (this.running) {
        if (this.game.isChapterCompleted()) {
          break;
        }
        if (this.game.isGameOver()) {
          await this.showGameOverMenu();
          continue;
        }
        await this.showMainMenu();
      }
    } finally {
      this.rl.close();
    }
  }

  private ask(question: string): Promise<string> {
    return new Promise((resolve) => {
      this.rl.question(question, (answer) => resolve(answer.trim()));
    });
  }

  private print(lines: readonly string[]): void {
    console.log("");
    for (const line of lines) {
      console.log(line);
    }
  }

  private show(result: ActionResult): void {
    this.print(result.messages);
  }

  private async playOpening(): Promise<void> {
    console.log("\n==========================================");
    console.log("   YOONU DELLU: THE FORGOTTEN PATH");
    console.log("==========================================");
    console.log(this.game.getCulturalDisclaimer());

    for (const scene of this.game.getIntroScenes()) {
      this.print([`--- ${scene.title} ---`, ...scene.lines]);
      await this.ask("\n[Press Enter to continue...] ");
    }
    this.print(this.game.start());
    console.log(`\n${this.game.getCurrentLocation().describe()}`);
  }

  private async showGameOverMenu(): Promise<void> {
    console.log("\n1. Restart Chapter 1");
    console.log("2. Quit");
    const choice = await this.ask("Choose an option: ");
    if (choice === "1") {
      this.game.reset();
      await this.playOpening();
    } else {
      this.running = false;
    }
  }

  private async showMainMenu(): Promise<void> {
    const loc = this.game.getCurrentLocation();
    console.log("\n------------------------------------------");
    console.log(`Location: ${loc.getName()} | Time remaining: ${this.game.getRemainingTime()}/${this.game.getTimeLimit()}`);
    console.log("------------------------------------------");

    const actions = this.buildActions();
    actions.forEach((action, idx) => console.log(`${idx + 1}. ${action.label}`));

    const selected = Number.parseInt(await this.ask("Choose an option: "), 10);
    const chosen = actions[selected - 1];
    if (Number.isNaN(selected) || !chosen) {
      console.log("\nPlease enter a valid menu number.");
      return;
    }
    await chosen.run();
  }

  private buildActions(): MenuAction[] {
    const loc = this.game.getCurrentLocation();
    const actions: MenuAction[] = [];

    for (const item of loc.getAvailableItems()) {
      actions.push({
        label: `Pick up ${item.getName()} (cost: ${ACTION_COSTS.pickup})`,
        run: async () => this.show(this.game.pickUpItem(item.getName())),
      });
    }

    for (const doc of loc.getDocuments()) {
      const tag = loc.hasExaminedDocument(doc.getId()) ? " [read]" : "";
      actions.push({
        label: `Examine "${doc.getTitle()}"${tag} (cost: ${ACTION_COSTS.examine})`,
        run: async () => this.show(this.game.examineDocument(doc.getId())),
      });
    }

    if (loc.getId() === "xamb") {
      actions.push({
        label: `Reconstruct the ritual (cost: ${ACTION_COSTS.place} per placement)`,
        run: async () => this.showRitualMenu(),
      });
    }

    for (const dest of this.game.getAvailableDestinations()) {
      actions.push({
        label: `Travel to ${dest.getName()} (cost: ${ACTION_COSTS.travel})`,
        run: async () => this.show(this.game.travelTo(dest.getId())),
      });
    }

    actions.push({ label: "Check inventory (free)", run: async () => this.showInventory() });
    actions.push({
      label: `Ask Coumba for a hint (cost: ${ACTION_COSTS.hint})`,
      run: async () => this.show(this.game.askHint()),
    });
    actions.push({
      label: "Quit",
      run: async () => {
        this.running = false;
      },
    });
    return actions;
  }

  private showInventory(): void {
    const items = this.game.getInventoryItems();
    if (items.length === 0) {
      this.print(["Mr. Ndoye's bag is empty."]);
      return;
    }
    this.print(["Mr. Ndoye's bag:", ...items.map((item) => `  - ${item.describe()}`)]);
  }

  private async showRitualMenu(): Promise<void> {
    const missing = this.game.getMissingRitualItems();
    if (missing.length > 0) {
      this.print([RITUAL_MESSAGES.missingItems(missing)]);
      return;
    }

    const placed = this.game.getRitualPlacements();
    this.print([
      "--- Xamb Ritual Arrangement ---",
      ...RITUAL_POSITIONS.map((pos) => `  - ${RITUAL_MESSAGES.positionLabels[pos]}: ${placed.get(pos) ?? "[Empty]"}`),
    ]);

    const open = this.game.getOpenRitualPositions();
    if (open.length === 0) {
      return;
    }

    console.log("\nChoose a position to place an offering (0 to cancel):");
    open.forEach((pos, idx) => console.log(`  ${idx + 1}. ${RITUAL_MESSAGES.positionLabels[pos]}`));
    const position = open[Number.parseInt(await this.ask("Position number: "), 10) - 1];
    if (!position) {
      console.log("Cancelled placement.");
      return;
    }

    const items = this.game.getInventoryItems();
    console.log("\nChoose an offering from Mr. Ndoye's bag (0 to cancel):");
    items.forEach((item, idx) => console.log(`  ${idx + 1}. ${item.getName()}`));
    const item = items[Number.parseInt(await this.ask("Offering number: "), 10) - 1];
    if (!item) {
      console.log("Cancelled placement.");
      return;
    }

    this.show(this.game.placeRitualItem(position, item.getName()));
  }
}
