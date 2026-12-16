import type { LocationId } from "./Location";

export type GameEventType = "arrive" | "pickup" | "examine" | "placed" | "wrong_placement";

/** Something that happened in the game, sent to every student so each can react in its own way. */
export interface GameEvent {
  readonly type: GameEventType;
  readonly description: string;
  readonly location: LocationId;
}
