import { describe, expect, it } from "vitest";
import { Coumba } from "../src/characters/Coumba";
import { Inventory } from "../src/items/Inventory";
import { Item } from "../src/items/Item";
import { Puzzle } from "../src/systems/Puzzle";
import { Ritual } from "../src/systems/Ritual";
import { Game } from "../src/Game";

describe("Yoonu Dellu", () => {
  it("starts with Coumba and the first chapter", () => {
    const game = new Game();
    const output = game.start();

    expect(output[0]).toBe("Welcome to Yoonu Dellu");
    expect(output[1]).toContain("Coumba");
  });

  it("stores and removes inventory items", () => {
    const inventory = new Inventory();
    inventory.add(new Item("Key", "A small key"));

    expect(inventory.has("key")).toBe(true);
    expect(inventory.remove("Key")?.name).toBe("Key");
    expect(inventory.size).toBe(0);
  });

  it("requires items for a ritual", () => {
    const inventory = new Inventory();
    const ritual = new Ritual("Opening", "Open the gate", ["Key"]);

    expect(ritual.perform(inventory)).toBe(false);
    inventory.add(new Item("Key", "A small key"));
    expect(ritual.perform(inventory)).toBe(true);
  });

  it("normalizes puzzle answers", () => {
    const puzzle = new Puzzle("pages", "What has pages?", "Book");

    expect(puzzle.solve("  book ")).toBe(true);
    expect(puzzle.isSolved()).toBe(true);
  });

  it("creates a named Coumba character", () => {
    expect(new Coumba().name).toBe("Coumba");
  });
});
