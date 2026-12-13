import { Item } from "./Item";

const milk = new Item(
    "special-milk",
    "Special Milk",
    "A special milk requested for the ritual.",
    true
);

console.log(milk.getName());
console.log(milk.getDescription());
console.log(milk.canBeUsed());