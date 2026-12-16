import { describe, expect, it } from "vitest";
import { createApp } from "../src/app";
import { Character } from "../src/domain/Character";
import { Coumba } from "../src/domain/Coumba";
import { CuriousStudent } from "../src/domain/CuriousStudent";
import { Inventory } from "../src/domain/Inventory";
import { Item } from "../src/domain/Item";
import { Location } from "../src/domain/Location";
import { Puzzle } from "../src/domain/Puzzle";
import { Ritual, type RitualPosition } from "../src/domain/Ritual";
import { Skeptic } from "../src/domain/Skeptic";
import { SmartStudent } from "../src/domain/SmartStudent";
import type { Student } from "../src/domain/Student";
import { Timer } from "../src/domain/Timer";
import { InMemoryRepository } from "../src/storage/InMemoryRepository";

function newGame() {
  return createApp().gameService;
}

function xambRitual(): Ritual {
  return new Ritual(
    "Xamb",
    new Map<RitualPosition, string>([
      ["center", "Tam-tam"],
      ["seaward", "Milk"],
      ["entrance", "Millet"],
    ]),
  );
}

describe("Yoonu Dellu - Chapter 1", () => {
  it("starts Chapter 1 with Coumba, Mr. Ndoye, and the three students", () => {
    const game = newGame();
    const output = game.start();

    expect(output[0]).toContain("Yoonu Dellu");
    expect(output[2]).toContain("Mr. Ndoye");
    expect(game.getStudentNames()).toEqual(["Yakhara", "Lamine", "Ndieme"]);
    expect(game.getCurrentLocation().getId()).toBe("market");
    expect(game.getRemainingTime()).toBe(20);
  });

  it("creates Coumba as a Character subclass", () => {
    const coumba = new Coumba();
    expect(coumba).toBeInstanceOf(Character);
    expect(coumba.getName()).toBe("Coumba");
  });

  it("lets each kind of student react to an event in its own way", () => {
    const students: Student[] = [new Skeptic(), new CuriousStudent(), new SmartStudent()];
    const pickup = { type: "pickup", description: "Milk", location: "market" } as const;

    const reactions = students.map((student) => student.assist(pickup));

    expect(reactions[0]).toBeUndefined();
    expect(reactions[1]).toContain("Lamine");
    expect(reactions[2]).toBeUndefined();
  });

  it("stores and removes inventory items", () => {
    const inventory = new Inventory();
    inventory.add(new Item("Milk", "Fresh curdled milk (soow)"));

    expect(inventory.has("milk")).toBe(true);
    expect(inventory.remove("Milk")?.getName()).toBe("Milk");
    expect(inventory.size()).toBe(0);
  });

  it("lets an item be taken from a location only once", () => {
    const market = new Location("market", "The Market", "Stalls", [new Item("Milk", "Soow")], []);

    expect(market.takeItem("milk")?.getName()).toBe("Milk");
    expect(market.takeItem("milk")).toBeUndefined();
  });

  it("stores two different kinds of objects in the generic repository and refuses duplicate ids", () => {
    const locations = new InMemoryRepository<Location>();
    const students = new InMemoryRepository<Student>();
    locations.add(new Location("xamb", "The Xamb", "Stones", [], []));
    students.add(new Skeptic("Yakhara"));

    expect(locations.findById("xamb")?.getName()).toBe("The Xamb");
    expect(students.findById("yakhara")?.getName()).toBe("Yakhara");
    expect(() => students.add(new Skeptic("Yakhara"))).toThrow();
  });

  it("requires items and correct positions for the Xamb ritual", () => {
    const inventory = new Inventory();
    const ritual = xambRitual();

    expect(ritual.canPerform(inventory)).toBe(false);

    inventory.add(new Item("Milk", "Soow"));
    inventory.add(new Item("Millet", "Dugub"));
    inventory.add(new Item("Tam-tam", "Drum"));

    expect(ritual.canPerform(inventory)).toBe(true);
    expect(ritual.placeItem("center", "Milk", inventory).status).toBe("wrong_position");
    expect(ritual.placeItem("center", "Tam-tam", inventory).status).toBe("placed");
    expect(ritual.placeItem("center", "Milk", inventory).status).toBe("already_occupied");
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
    const game = newGame();
    game.travelTo("xamb");

    const res = game.placeRitualItem("center", "Tam-tam");
    expect(res.ok).toBe(false);
    expect(res.gameOver).toBe(false);
    expect(res.messages[0]).toContain("missing");
  });

  it("refuses a wrong placement and lets the skeptic react", () => {
    const game = newGame();
    game.pickUpItem("Milk");
    game.pickUpItem("Millet");
    game.pickUpItem("Tam-tam");
    game.travelTo("xamb");

    const res = game.placeRitualItem("center", "Milk");
    expect(res.ok).toBe(false);
    expect(res.messages.join("\n")).toContain("Yakhara");
  });

  it("completes Chapter 1 when items are collected and placed correctly", () => {
    const game = newGame();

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
    const game = newGame();

    // Spend all 20 units by traveling back and forth (10 travels * 2 units = 20)
    for (let i = 0; i < 5; i += 1) {
      game.travelTo("city_hall");
      game.travelTo("market");
    }

    expect(game.isGameOver()).toBe(true);
    expect(game.getRemainingTime()).toBe(0);
    expect(game.askHint().ok).toBe(false);

    game.reset();
    expect(game.isGameOver()).toBe(false);
    expect(game.getRemainingTime()).toBe(20);
    expect(game.getCurrentLocation().getId()).toBe("market");
    expect(game.getCurrentLocation().getAvailableItems()).toHaveLength(3);
  });
});
