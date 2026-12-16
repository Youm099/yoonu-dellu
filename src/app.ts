import { GameService } from "./services/GameService";
import { Chapter1DataSource } from "./storage/Chapter1DataSource";

export interface App {
  readonly gameService: GameService;
}

/** Creates the storage and the services, and connects them. */
export function createApp(): App {
  const dataSource = new Chapter1DataSource();
  const gameService = new GameService(dataSource);
  return { gameService };
}
