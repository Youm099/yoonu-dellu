import { Game } from "./Game";

const game = new Game();

for (const line of game.start()) {
  console.log(line);
}
