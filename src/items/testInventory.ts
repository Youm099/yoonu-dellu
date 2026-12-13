
import { Item } from "./Item";
import { Inventory } from "./Inventory";

const inventory = new Inventory();

const milk = new Item(
    "special-milk",
    "Special Milk",
    "A special milk requested for the ritual.",
    true
);

const tamTam = new Item(
    "tam-tam",
    "Tam-tam",
    "A traditional percussion instrument.",
    true
);

inventory.addItem(milk);
inventory.addItem(tamTam);

console.log("Number of items:", inventory.getItemCount());

console.log("Has milk:", inventory.hasItem("special-milk"));

inventory.removeItem("tam-tam");

console.log("Final inventory:", inventory.getItemCount());
