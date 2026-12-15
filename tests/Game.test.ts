import { describe, expect, it } from "vitest";
import { Character } from "../src/characters/Character";
import { Coumba } from "../src/characters/Coumba";
import { Game } from "../src/Game";
import { Inventory } from "../src/items/Inventory";
import { Item } from "../src/items/Item";
import { Puzzle } from "../src/systems/Puzzle";
import { Ritual } from "../src/systems/Ritual";
import { Timer } from "../src/systems/Timer";

describe("Yoonu Dellu - Chapter 1", () => {
  it("starts Chapter 1 with Coumba, Mr. Ndoye, and the three students", () => {
    const game = new Game();
    const output = game.start();

    expect(output[0]).toContain("Yoonu Dellu");
    expect(output[2]).toContain("Mr. Ndoye");
    expect(game.skeptic.getName()).toBe("Yakhara");
    expect(game.curiousStudent.getName()).toBe("Lamine");
    expect(game.smartStudent.getName()).toBe("Ndieme");
    expect(game.getCurrentLocation().id).toBe("market");
    expect(game.timer.getRemaining()).toBe(20);
  });

  it("creates Coumba as a Character subclass", () => {
    const coumba = new Coumba();
    expect(coumba).toBeInstanceOf(Character);
    expect(coumba.getName()).toBe("Coumba");
  });

  it("stores and removes inventory items", () => {
    const inventory = new Inventory();
    inventory.add(new Item("Milk", "Fresh curdled milk (soow)"));

    expect(inventory.has("milk")).toBe(true);
    expect(inventory.remove("Milk")?.name).toBe("Milk");
    expect(inventory.size).toBe(0);
  });

  it("requires items and correct positions for the Xamb ritual", () => {
    const inventory = new Inventory();
    const ritual = new Ritual("Xamb", "Place offerings", ["Milk", "Millet", "Tam-tam"]);

    expect(ritual.canPerform(inventory)).toBe(false);

    inventory.add(new Item("Milk", "Soow"));
    inventory.add(new Item("Millet", "Dugub"));
    inventory.add(new Item("Tam-tam", "Drum"));

    expect(ritual.canPerform(inventory)).toBe(true);
    expect(ritual.placeItem("center", "Milk", inventory).status).toBe("wrong_position");
    expect(ritual.placeItem("center", "Tam-tam", inventory).status).toBe("placed");
    expect(ritual.placeItem("seaward", "Milk", inventory).status).toBe("placed");
    expect(ritual.placeItem("entrance", "Millet", inventory).status).toBe("placed");
    expect(ritual.isCompleted()).toBe(true);
  });

  it("normalizes puzzle answers", () => {
    const puzzle = new Puzzle("pages", "What has pages?", "Book");

    expect(puzzle.solve("  book ")).toBe(true);
    expect(puzzle.isSolved()).toBe(true);
  });

  it("triggers timer warnings at 10, 5, and 2 units left", () => {
    const timer = new Timer(20);

    expect(timer.spend(9)).toBeUndefined(); // 11 left
    expect(timer.spend(2)).toBe(10); // 9 left (crossed 10)
    expect(timer.spend(4)).toBe(5); // 5 left
    expect(timer.spend(3)).toBe(2); // 2 left
    expect(timer.spend(2)).toBeUndefined(); // 0 left
    expect(timer.isExpired()).toBe(true);
  });

  it("prevents ritual completion when items are missing without ending the game", () => {
    const game = new Game();
    game.travelTo("xamb");

    const res = game.placeRitualItem("center", "Tam-tam");
    expect(res.ok).toBe(false);
    expect(res.gameOver).toBe(false);
    expect(res.messages[0]).toContain("missing");
  });

  it("completes Chapter 1 when items are collected and placed correctly", () => {
    const game = new Game();

    expect(game.pickUpItem("Milk").ok).toBe(true);
    expect(game.pickUpItem("Millet").ok).toBe(true);
    expect(game.pickUpItem("Tam-tam").ok).toBe(true);

    expect(game.travelTo("city_hall").ok).toBe(true);
    expect(game.examineDocument("ritual_account").ok).toBe(true);

    expect(game.travelTo("xamb").ok).toBe(true);
    expect(game.placeRitualItem("center", "Tam-tam").ok).toBe(true);
    expect(game.placeRitualItem("seaward", "Milk").ok).toBe(true);

    const finalRes = game.placeRitualItem("entrance", "Millet");
    expect(finalRes.ok).toBe(true);
    expect(finalRes.chapterCompleted).toBe(true);
    expect(finalRes.gameOver).toBe(false);
    expect(finalRes.messages.join("\n")).toContain("CHAPTER 1 COMPLETE");
  });

  it("ends in game over when the timer hits 0 and supports reset", () => {
    const game = new Game();

    // Spend all 20 units by traveling back and forth (10 travels * 2 units = 20)
    for (let i = 0; i < 5; i += 1) {
      game.travelTo("city_hall");
      game.travelTo("market");
    }

    expect(game.isGameOver()).toBe(true);
    expect(game.timer.getRemaining()).toBe(0);

    game.reset();
    expect(game.isGameOver()).toBe(false);
    expect(game.timer.getRemaining()).toBe(20);
    expect(game.getCurrentLocation().id).toBe("market");
  });
});
