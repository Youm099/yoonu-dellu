
import { Item } from "../items/Item";
import { Inventory } from "../items/Inventory";
import { Location } from "./Location";
import { Chapter } from "./Chapter";
import { World } from "./World";

// 1. Create the market items
const milk = new Item(
    "special-milk",
    "Special Milk",
    "Special milk needed for the ritual.",
    true
);

const bouillon = new Item(
    "bouillon-de-mil",
    "Bouillon de mil",
    "A traditional millet preparation.",
    true
);

const tamTam = new Item(
    "tam-tam",
    "Tam-tam",
    "A traditional percussion instrument.",
    true
);

// 2. Create the three locations
const market = new Location(
    "market",
    "Marché traditionnel de Rufisque",
    "A lively traditional Senegalese market. Food sellers and instrument vendors occupy nearby stalls.",
    [milk, bouillon, tamTam],
    ["city-hall"]
);

const cityHall = new Location(
    "city-hall",
    "City Hall",
    "A historical building containing documents about Coumba and the rituals.",
    [],
    ["market", "ndepp-room"]
);

const ndeppRoom = new Location(
    "ndepp-room",
    "Ndëpp Room",
    "A mysterious ceremonial room connected to the forgotten ritual.",
    [],
    ["city-hall"]
);

// 3. Create Chapter 1
const chapter1 = new Chapter(
    "chapter-1",
    "The Forgotten Path",
    "The students and their teacher must uncover the mystery behind the ritual.",
    [market, cityHall, ndeppRoom],
    true
);

// 4. Create a future chapter (locked)
const chapter2 = new Chapter(
    "chapter-2",
    "The Next Journey",
    "A new mystery awaits.",
    [],
    false
);

// 5. Create the World
const world = new World();

world.addChapter(chapter1);
world.addChapter(chapter2);

// 6. Create the group inventory
const inventory = new Inventory();

// 7. Display the current chapter
console.log("Current chapter:", world.getCurrentChapter()?.getTitle());

// 8. Explore the market
const currentLocation = world.getLocation("market");

if (currentLocation) {
    console.log("\nLocation:", currentLocation.getName());
    console.log(currentLocation.describe());

    console.log("\nAvailable items:");

    for (const item of currentLocation.getItems()) {
        console.log("-", item.getName());
    }
}

// 9. Simulate finding an item
if (currentLocation) {
    const foundMilk = currentLocation.getItemById("special-milk");

    if (foundMilk) {
        inventory.addItem(foundMilk);
        currentLocation.removeItem("special-milk");
    }
}

console.log("\nInventory:", inventory.getItemCount());

// 10. Try entering Chapter 2
console.log(
    "\nCan enter Chapter 2?",
    world.setCurrentChapter("chapter-2")
);

// 11. Unlock Chapter 2
world.unlockChapter("chapter-2");

console.log(
    "Can enter Chapter 2 now?",
    world.setCurrentChapter("chapter-2")
);
