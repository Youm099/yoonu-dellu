import { createApp } from "./app";
import { ConsoleUI } from "./ui/ConsoleUI";

const app = createApp();
void new ConsoleUI(app.gameService).run();
